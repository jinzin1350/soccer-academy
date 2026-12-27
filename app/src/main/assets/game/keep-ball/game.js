(()=>{var Qg=Object.defineProperty;var Wg=(i,e)=>{for(var t in e)Qg(i,t,{get:e[t],enumerable:!0})};var ol={};Wg(ol,{CONTACT:()=>Yi,DIVE_AT:()=>Hm,KICKLEN:()=>Pr,angle:()=>Ys,cheer:()=>wu,dive:()=>mu,holdBall:()=>gu,idle:()=>mn,key:()=>lt,lerpPose:()=>js,mix:()=>_e,poke:()=>al,run:()=>du,sat:()=>zi,slide:()=>vu,ss:()=>Re,stepover:()=>yu,strideRate:()=>pu,strike:()=>Vw,stumble:()=>xu,throwBall:()=>bu});var mp=0,pf=1,gp=2;var _r=1,bp=2,Ea=3,Qi=0,kt=1,Tt=2,ps=0,Ca=1,yi=2,mf=3,gf=4,vp=5;var Mr=100,xp=101,yp=102,wp=103,_p=104,Mp=200,Sp=201,Tp=202,Ep=203,bf=204,vf=205,Cp=206,Pp=207,Bp=208,Rp=209,Dp=210,Ip=211,Lp=212,Fp=213,kp=214,pc=0,mc=1,gc=2,Aa=3,bc=4,vc=5,xc=6,yc=7,Wc=0,zp=1,Up=2,Wi=0,No=1,Oo=2,Go=3,Ho=4,Vo=5,Qo=6,Sr=7,af="attached",Np="detached",xf=300,Tr=301,Pa=302,qc=303,Xc=304,Bn=1e3,gi=1001,wc=1002,cn=1003,Op=1004;var Wo=1005;var un=1006,Yc=1007;var Gn=1008;var Rn=1009,yf=1010,wf=1011,Ba=1012,jc=1013,Ii=1014,hi=1015,Zt=1016,Jc=1017,Kc=1018,Er=1020,_f=35902,Mf=35899,Sf=1021,Tf=1022,Jn=1023,us=1026,ms=1027,Zc=1028,$c=1029,Ws=1030,eh=1031;var th=1033,qo=33776,Xo=33777,Yo=33778,jo=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,lh=37496,ch=37488,hh=37489,Jo=37490,Ah=37491,fh=37808,uh=37809,dh=37810,ph=37811,mh=37812,gh=37813,bh=37814,vh=37815,xh=37816,yh=37817,wh=37818,_h=37819,Mh=37820,Sh=37821,Th=36492,Eh=36494,Ch=36495,Ph=36283,Bh=36284,Ko=36285,Rh=36286;var xo=2300,_c=2301,fc=2302,of=2303,lf=2400,cf=2401,hf=2402;var Gp=3200;var Zo=0,Hp=1,gs="",Rt="srgb",yo="srgb-linear",wo="linear",ot="srgb";var uc=7680;var Vp=519,Qp=512,Wp=513,qp=514,Ef=515,Xp=516,Yp=517,Cf=518,Pf=519,Bf=35044;var Rf="300 es",bi=2e3,fa=2001;function qg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){let i=ua("canvas");return i.style.display="block",i}var Rd={},da=null;function _o(...i){let e="THREE."+i.shift();da?da("log",e,...i):console.log(e,...i)}function Jp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=Jp(i);let e="THREE."+i.shift();if(da)da("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=Jp(i);let e="THREE."+i.shift();if(da)da("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function go(...i){let e=i.join(" ");e in Rd||(Rd[e]=!0,Le(...i))}function Kp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zp={[pc]:pc,[gc]:xc,[bc]:bc,[Aa]:vc,[mc]:mc,[xc]:gc,[yc]:yc,[vc]:Aa},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,bo=Math.PI/180,pa=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Df(i,e){return(i%e+e)%e}function Yg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jg(i,e,t){return i!==e?(t-i)/(e-i):0}function vo(i,e,t){return(1-t)*i+t*e}function Jg(i,e,t,n){return vo(i,e,1-Math.exp(-t*n))}function Kg(i,e=1){return e-Math.abs(Df(i,e*2)-e)}function Zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $g(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function eb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tb(i,e){return i+Math.random()*(e-i)}function nb(i){return i*(.5-Math.random())}function ib(i){i!==void 0&&(Dd=i);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sb(i){return i*bo}function rb(i){return i*pa}function ab(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ob(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function If(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),A=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*A,o*l);break;case"YZY":i.set(c*A,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*A,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(i,e){if(e.constructor===Float32Array)return i;let t=Dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ff(i,e){if(e.constructor===Float32Array)return i;let t=Dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ih={DEG2RAD:bo,RAD2DEG:pa,generateUUID:bs,clamp:$e,euclideanModulo:Df,mapLinear:Yg,inverseLerp:jg,lerp:vo,damp:Jg,pingpong:Kg,smoothstep:Zg,smootherstep:$g,randInt:eb,randFloat:tb,randFloatSpread:nb,seededRandom:ib,degToRad:sb,radToDeg:rb,isPowerOfTwo:ab,ceilPowerOfTwo:ob,floorPowerOfTwo:If,setQuaternionFromProperEuler:lb,normalize:Ff,denormalize:Lf},Gf=class Gf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gf.prototype.isVector2=!0;var Me=Gf,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],A=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(u!==m||c!==A||l!==f||h!==p){let g=c*A+l*f+h*p+u*m;g<0&&(A=-A,f=-f,p=-p,m=-m,g=-g);let d=1-o;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);d=Math.sin(d*y)/v,o=Math.sin(o*y)/v,c=c*d+A*o,l=l*d+f*o,h=h*d+p*o,u=u*d+m*o}else{c=c*d+A*o,l=l*d+f*o,h=h*d+p*o,u=u*d+m*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],A=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*A,e[t+1]=c*p+h*A+l*u-o*f,e[t+2]=l*p+h*f+o*A-c*u,e[t+3]=h*p-o*u-c*A-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),A=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=A*h*u+l*f*p,this._y=l*f*u-A*h*p,this._z=l*h*p+A*f*u,this._w=l*h*u-A*f*p;break;case"YXZ":this._x=A*h*u+l*f*p,this._y=l*f*u-A*h*p,this._z=l*h*p-A*f*u,this._w=l*h*u+A*f*p;break;case"ZXY":this._x=A*h*u-l*f*p,this._y=l*f*u+A*h*p,this._z=l*h*p+A*f*u,this._w=l*h*u-A*f*p;break;case"ZYX":this._x=A*h*u-l*f*p,this._y=l*f*u+A*h*p,this._z=l*h*p-A*f*u,this._w=l*h*u+A*f*p;break;case"YZX":this._x=A*h*u+l*f*p,this._y=l*f*u+A*h*p,this._z=l*h*p-A*f*u,this._w=l*h*u-A*f*p;break;case"XZY":this._x=A*h*u-l*f*p,this._y=l*f*u-A*h*p,this._z=l*h*p+A*f*u,this._w=l*h*u+A*f*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],A=n+o+u;if(A>0){let f=.5/Math.sqrt(A+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hf=class Hf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return IA.copy(this).projectOnVector(e),this.sub(IA)}reflect(e){return this.sub(IA.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hf.prototype.isVector3=!0;var z=Hf,IA=new z,Id=new Jt,Vf=class Vf{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],A=n[2],f=n[5],p=n[8],m=s[0],g=s[3],d=s[6],y=s[1],v=s[4],x=s[7],M=s[2],_=s[5],b=s[8];return r[0]=a*m+o*y+c*M,r[3]=a*g+o*v+c*_,r[6]=a*d+o*x+c*b,r[1]=l*m+h*y+u*M,r[4]=l*g+h*v+u*_,r[7]=l*d+h*x+u*b,r[2]=A*m+f*y+p*M,r[5]=A*g+f*v+p*_,r[8]=A*d+f*x+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,A=o*c-h*r,f=l*r-a*c,p=t*u+n*A+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(s*l-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=A*m,e[4]=(h*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(LA.makeScale(e,t)),this}rotate(e){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(LA.makeRotation(-e)),this}translate(e,t){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(LA.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vf.prototype.isMatrix3=!0;var Oe=Vf,LA=new Oe,Ld=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cb(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Ld,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Ld,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Ze=cb();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=ua("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hb=0,ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(FA(s[a].image)):r.push(FA(s[a]))}else r=FA(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function FA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Ab=0,kA=new z,Xt=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=un,a=Gn,o=Jn,c=Rn,l=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=bs(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kA).x}get height(){return this.source.getSize(kA).y}get depth(){return this.source.getSize(kA).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=xf;Xt.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],A=c[1],f=c[5],p=c[9],m=c[2],g=c[6],d=c[10];if(Math.abs(h-A)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+A)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(f+1)/2,M=(d+1)/2,_=(h+A)/4,b=(u+m)/4,E=(p+g)/4;return v>x&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=_/n,r=b/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=_/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(A-h)*(A-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-m)/y,this.z=(A-h)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var it=Qf,Sc=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qc=class Qc{constructor(e,t,n,s,r,a,o,c,l,h,u,A,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,A,f,p,m,g)}set(e,t,n,s,r,a,o,c,l,h,u,A,f,p,m,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=A,d[3]=f,d[7]=p,d[11]=m,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let A=a*h,f=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=A-m*l,t[9]=-o*c,t[2]=m-A*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let A=c*h,f=c*u,p=l*h,m=l*u;t[0]=A+m*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=m+A*o,t[10]=a*c}else if(e.order==="ZXY"){let A=c*h,f=c*u,p=l*h,m=l*u;t[0]=A-m*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=m-A*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let A=a*h,f=a*u,p=o*h,m=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=A*l+m,t[1]=c*u,t[5]=m*l+A,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let A=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=m-A*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=A-m*u}else if(e.order==="XZY"){let A=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=A*u+m,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=m*u+A}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,ub)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Rs.crossVectors(n,ai),Rs.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Rs.crossVectors(n,ai)),Rs.normalize(),Nl.crossVectors(ai,Rs),s[0]=Rs.x,s[4]=Nl.x,s[8]=ai.x,s[1]=Rs.y,s[5]=Nl.y,s[9]=ai.y,s[2]=Rs.z,s[6]=Nl.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],A=n[9],f=n[13],p=n[2],m=n[6],g=n[10],d=n[14],y=n[3],v=n[7],x=n[11],M=n[15],_=s[0],b=s[4],E=s[8],B=s[12],C=s[1],P=s[5],I=s[9],F=s[13],D=s[2],G=s[6],V=s[10],H=s[14],K=s[3],L=s[7],O=s[11],W=s[15];return r[0]=a*_+o*C+c*D+l*K,r[4]=a*b+o*P+c*G+l*L,r[8]=a*E+o*I+c*V+l*O,r[12]=a*B+o*F+c*H+l*W,r[1]=h*_+u*C+A*D+f*K,r[5]=h*b+u*P+A*G+f*L,r[9]=h*E+u*I+A*V+f*O,r[13]=h*B+u*F+A*H+f*W,r[2]=p*_+m*C+g*D+d*K,r[6]=p*b+m*P+g*G+d*L,r[10]=p*E+m*I+g*V+d*O,r[14]=p*B+m*F+g*H+d*W,r[3]=y*_+v*C+x*D+M*K,r[7]=y*b+v*P+x*G+M*L,r[11]=y*E+v*I+x*V+M*O,r[15]=y*B+v*F+x*H+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],A=e[10],f=e[14],p=e[3],m=e[7],g=e[11],d=e[15],y=c*f-l*A,v=o*f-l*u,x=o*A-c*u,M=a*f-l*h,_=a*A-c*h,b=a*u-o*h;return t*(m*y-g*v+d*x)-n*(p*y-g*M+d*_)+s*(p*v-m*M+d*b)-r*(p*x-m*_+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],A=e[10],f=e[11],p=e[12],m=e[13],g=e[14],d=e[15],y=t*o-n*a,v=t*c-s*a,x=t*l-r*a,M=n*c-s*o,_=n*l-r*o,b=s*l-r*c,E=h*m-u*p,B=h*g-A*p,C=h*d-f*p,P=u*g-A*m,I=u*d-f*m,F=A*d-f*g,D=y*F-v*I+x*P+M*C-_*B+b*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*F-c*I+l*P)*G,e[1]=(s*I-n*F-r*P)*G,e[2]=(m*b-g*_+d*M)*G,e[3]=(A*_-u*b-f*M)*G,e[4]=(c*C-a*F-l*B)*G,e[5]=(t*F-s*C+r*B)*G,e[6]=(g*x-p*b-d*v)*G,e[7]=(h*b-A*x+f*v)*G,e[8]=(a*I-o*C+l*E)*G,e[9]=(n*C-t*I-r*E)*G,e[10]=(p*_-m*x+d*y)*G,e[11]=(u*x-h*_-f*y)*G,e[12]=(o*B-a*P-c*E)*G,e[13]=(t*P-n*B+s*E)*G,e[14]=(m*v-p*M-g*y)*G,e[15]=(h*M-u*v+A*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,A=r*l,f=r*h,p=r*u,m=a*h,g=a*u,d=o*u,y=c*l,v=c*h,x=c*u,M=n.x,_=n.y,b=n.z;return s[0]=(1-(m+d))*M,s[1]=(f+x)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(f-x)*_,s[5]=(1-(A+d))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(p+v)*b,s[9]=(g-y)*b,s[10]=(1-(A+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),c=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let l=1/a,h=1/o,u=1/c;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=bi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),A=(t+e)/(t-e),f=(n+s)/(n-s),p,m;if(c)p=r/(a-r),m=a*r/(a-r);else if(o===bi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===fa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=A,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),A=-(t+e)/(t-e),f=-(n+s)/(n-s),p,m;if(c)p=1/(a-r),m=a/(a-r);else if(o===bi)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===fa)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=A,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qc.prototype.isMatrix4=!0;var ke=Qc,qr=new z,Ei=new ke,fb=new z(0,0,0),ub=new z(1,1,1),Rs=new z,Nl=new z,ai=new z,kd=new ke,zd=new Jt,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],A=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(A,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},db=0,Ud=new z,Xr=new Jt,as=new ke,Ol=new z,ao=new z,pb=new z,mb=new Jt,Nd=new z(1,0,0),Od=new z(0,1,0),Gd=new z(0,0,1),Hd={type:"added"},gb={type:"removed"},Yr={type:"childadded",child:null},zA={type:"childremoved",child:null},Ot=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new vi,n=new Jt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Oe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ol.copy(e):Ol.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(ao,Ol,this.up):as.lookAt(Ol,ao,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(as),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gb),zA.child=e,this.dispatchEvent(zA),zA.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),A=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),A.length>0&&(n.skeletons=A),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new z(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),d=this._getHandJoint(l,m);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],A=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&A>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&A<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function UA(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=Df(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=UA(a,r,e+1/3),this.g=UA(a,r,e),this.b=UA(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=$p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Ze.workingToColorSpace(Pn.copy(this),e),Math.round($e(Pn.r*255,0,255))*65536+Math.round($e(Pn.g*255,0,255))*256+Math.round($e(Pn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Rt){Ze.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Gl);let n=vo(Ds.h,Gl.h,t),s=vo(Ds.s,Gl.s,t),r=vo(Ds.l,Gl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new we;we.NAMES=$p;var ba=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new z,os=new z,NA=new z,ls=new z,jr=new z,Jr=new z,Vd=new z,OA=new z,GA=new z,HA=new z,VA=new it,QA=new it,WA=new it,As=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),os.subVectors(n,t),NA.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(os),c=Ci.dot(NA),l=os.dot(os),h=os.dot(NA),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let A=1/u,f=(l*c-o*h)*A,p=(a*h-o*c)*A;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ls.x),c.addScaledVector(a,ls.y),c.addScaledVector(o,ls.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return VA.setScalar(0),QA.setScalar(0),WA.setScalar(0),VA.fromBufferAttribute(e,t),QA.fromBufferAttribute(e,n),WA.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(VA,r.x),a.addScaledVector(QA,r.y),a.addScaledVector(WA,r.z),a}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),os.subVectors(e,t),Ci.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;jr.subVectors(s,n),Jr.subVectors(r,n),OA.subVectors(e,n);let c=jr.dot(OA),l=Jr.dot(OA);if(c<=0&&l<=0)return t.copy(n);GA.subVectors(e,s);let h=jr.dot(GA),u=Jr.dot(GA);if(h>=0&&u<=h)return t.copy(s);let A=c*u-h*l;if(A<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(jr,a);HA.subVectors(e,r);let f=jr.dot(HA),p=Jr.dot(HA);if(p>=0&&f<=p)return t.copy(r);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Jr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Vd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Vd,o);let d=1/(g+m+A);return a=m*d,o=A*d,t.copy(n).addScaledVector(jr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),Vl.subVectors(this.max,oo),Kr.subVectors(e.a,oo),Zr.subVectors(e.b,oo),$r.subVectors(e.c,oo),Is.subVectors(Zr,Kr),Ls.subVectors($r,Zr),ur.subVectors(Kr,$r);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-ur.z,ur.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,ur.z,0,-ur.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-ur.y,ur.x,0];return!qA(t,Kr,Zr,$r,Vl)||(t=[1,0,0,0,1,0,0,0,1],!qA(t,Kr,Zr,$r,Vl))?!1:(Ql.crossVectors(Is,Ls),t=[Ql.x,Ql.y,Ql.z],qA(t,Kr,Zr,$r,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new z,new z,new z,new z,new z,new z,new z,new z],Pi=new z,Hl=new Ri,Kr=new z,Zr=new z,$r=new z,Is=new z,Ls=new z,ur=new z,oo=new z,Vl=new z,Ql=new z,dr=new z;function qA(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=e.dot(dr),l=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var qt=new z,Wl=new Me,vb=0,He=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.array)}};var So=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends He{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends He{constructor(e,t,n){super(new Float32Array(e),t,n)}},xb=new Ri,lo=new z,XA=new z,On=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(XA.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(XA)),this.expandByPoint(lo.copy(e.center).sub(XA))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yb=0,mi=new ke,YA=new Ot,ea=new z,oi=new Ri,co=new Ri,ln=new z,st=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qg(e)?To:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return YA.lookAt(e),YA.updateMatrix(),this.applyMatrix4(YA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(oi.min,co.min),oi.expandByPoint(ln),ln.addVectors(oi.max,co.max),oi.expandByPoint(ln)):(oi.expandByPoint(co.min),oi.expandByPoint(co.max))}oi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ln.fromBufferAttribute(o,l),c&&(ea.fromBufferAttribute(e,l),ln.add(ea)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new z,c[B]=new z;let h=new z,u=new z,A=new z,f=new Me,p=new Me,m=new Me,g=new z,d=new z;function y(B,C,P){l[B]=l[C]=l[P]=1,h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,C),A.fromBufferAttribute(n,P),f.fromBufferAttribute(r,B),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,P),u.sub(h),A.sub(h),p.sub(f),m.sub(f);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(A,-p.y).multiplyScalar(I),d.copy(A).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(I),o[B].add(g),o[C].add(g),o[P].add(g),c[B].add(d),c[C].add(d),c[P].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let B=0,C=v.length;B<C;++B){let P=v[B],I=P.start,F=P.count;for(let D=I,G=I+F;D<G;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new z,M=new z,_=new z,b=new z;function E(B){_.fromBufferAttribute(s,B),b.copy(_);let C=o[B];x.copy(C),x.sub(_.multiplyScalar(_.dot(C))).normalize(),M.crossVectors(b,C);let I=M.dot(c[B])<0?-1:1;a.setXYZW(B,x.x,x.y,x.z,I)}for(let B=0,C=n.count;B<C;++B)l[B]&&E(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let A=0,f=n.count;A<f;A++)n.setXYZ(A,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let A=0,f=e.count;A<f;A+=3){let p=e.getX(A+0),m=e.getX(A+1),g=e.getX(A+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let A=0,f=t.count;A<f;A+=3)s.fromBufferAttribute(t,A+0),r.fromBufferAttribute(t,A+1),a.fromBufferAttribute(t,A+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(A+0,h.x,h.y,h.z),n.setXYZ(A+1,h.x,h.y,h.z),n.setXYZ(A+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,A=new l.constructor(c.length*h),f=0,p=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*h;for(let d=0;d<h;d++)A[p++]=l[f++]}return new He(A,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let A=l[h],f=e(A,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,A=l.length;u<A;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let A=0,f=u.length;A<f;A++)h.push(u[A].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new z,Yn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new He(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.data.array)}},jA=new z,wb=new z,_b=new Oe,Bi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jA.subVectors(n,t).cross(wb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_b.getNormalMatrix(e),s=this.coplanarPoint(jA).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mb=0,Di=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Ca,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=vf,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zs=class extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,ho=new z,na=new z,ia=new z,sa=new Me,Ao=new Me,em=new ke,ql=new z,fo=new z,Xl=new z,Wd=new Me,JA=new Me,qd=new Me,br=class extends Ot{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new li(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new Yn(n,3,0,!1)),ta.setAttribute("uv",new Yn(n,2,3,!1))}this.geometry=ta,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yl(ql.set(-.5,-.5,0),ia,a,na,s,r),Yl(fo.set(.5,-.5,0),ia,a,na,s,r),Yl(Xl.set(.5,.5,0),ia,a,na,s,r),Wd.set(0,0),JA.set(1,0),qd.set(1,1);let o=e.ray.intersectTriangle(ql,fo,Xl,!1,ho);if(o===null&&(Yl(fo.set(-.5,.5,0),ia,a,na,s,r),JA.set(0,1),o=e.ray.intersectTriangle(ql,Xl,fo,!1,ho),o===null))return;let c=e.ray.origin.distanceTo(ho);c<e.near||c>e.far||t.push({distance:c,point:ho.clone(),uv:As.getInterpolation(ho,ql,fo,Xl,Wd,JA,qd,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Yl(i,e,t,n,s,r){sa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ao.x=r*sa.x-s*sa.y,Ao.y=s*sa.x+r*sa.y):Ao.copy(sa),i.copy(e),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(em)}var hs=new z,KA=new z,jl=new z,Jl=new z,va=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){KA.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),Jl.copy(this.origin).sub(KA);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jl),o=Jl.dot(this.direction),c=-Jl.dot(jl),l=Jl.lengthSq(),h=Math.abs(1-a*a),u,A,f,p;if(h>0)if(u=a*c-o,A=a*o-c,p=r*h,u>=0)if(A>=-p)if(A<=p){let m=1/h;u*=m,A*=m,f=u*(u+a*A+2*o)+A*(a*u+A+2*c)+l}else A=r,u=Math.max(0,-(a*A+o)),f=-u*u+A*(A+2*c)+l;else A=-r,u=Math.max(0,-(a*A+o)),f=-u*u+A*(A+2*c)+l;else A<=-p?(u=Math.max(0,-(-a*r+o)),A=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+A*(A+2*c)+l):A<=p?(u=0,A=Math.min(Math.max(-r,-c),r),f=A*(A+2*c)+l):(u=Math.max(0,-(a*r+o)),A=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+A*(A+2*c)+l);else A=a>0?-r:r,u=Math.max(0,-(a*A+o)),f=-u*u+A*(A+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(KA).addScaledVector(jl,A),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,A=this.origin;return l>=0?(n=(e.min.x-A.x)*l,s=(e.max.x-A.x)*l):(n=(e.max.x-A.x)*l,s=(e.min.x-A.x)*l),h>=0?(r=(e.min.y-A.y)*h,a=(e.max.y-A.y)*h):(r=(e.max.y-A.y)*h,a=(e.min.y-A.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-A.z)*u,c=(e.max.z-A.z)*u):(o=(e.max.z-A.z)*u,c=(e.min.z-A.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,A=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,g=t.z-a.z,d=n.x-a.x,y=n.y-a.y,v=n.z-a.z,x=Math.abs(c),M=Math.abs(l),_=Math.abs(h),b,E,B,C,P,I,F,D,G,V,H,K;if(x>=M&&x>=_?(B=c,I=u,G=p,K=d,c>=0?(b=l,E=h,C=A,P=f,F=m,D=g,V=y,H=v):(b=h,E=l,C=f,P=A,F=g,D=m,V=v,H=y)):M>=_?(B=l,I=A,G=m,K=y,l>=0?(b=h,E=c,C=f,P=u,F=g,D=p,V=v,H=d):(b=c,E=h,C=u,P=f,F=p,D=g,V=d,H=v)):(B=h,I=f,G=g,K=v,h>=0?(b=c,E=l,C=u,P=A,F=p,D=m,V=d,H=y):(b=l,E=c,C=A,P=u,F=m,D=p,V=y,H=d)),B===0)return null;let L=b/B,O=E/B,W=1/B,ne=C-L*I,ge=P-O*I,Y=F-L*G,ie=D-O*G,ae=V-L*K,be=H-O*K,fe=ae*ie-be*Y,Fe=ne*be-ge*ae,wt=Y*ge-ie*ne;if(s){if(fe<0||Fe<0||wt<0)return null}else if((fe<0||Fe<0||wt<0)&&(fe>0||Fe>0||wt>0))return null;let Ce=fe+Fe+wt;if(Ce===0)return null;let Ye=W*(fe*I+Fe*G+wt*K);return(Ce>0?Ye<0:Ye>0)?null:this.at(Ye/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new ke,pr=new va,Kl=new On,Yd=new z,Zl=new z,$l=new z,ec=new z,ZA=new z,tc=new z,jd=new z,nc=new z,Qe=class extends Ot{constructor(e=new st,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(ZA.fromBufferAttribute(u,e),a?tc.addScaledVector(ZA,h):tc.addScaledVector(ZA.sub(t),h))}t.add(tc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Kl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Kl,Yd)===null||pr.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,A=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=A.length;p<m;p++){let g=A[p],d=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,M=v;x<M;x+=3){let _=o.getX(x),b=o.getX(x+1),E=o.getX(x+2);s=ic(this,d,e,n,l,h,u,_,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=p,d=m;g<d;g+=3){let y=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=ic(this,a,e,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,m=A.length;p<m;p++){let g=A[p],d=a[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=y,M=v;x<M;x+=3){let _=x,b=x+1,E=x+2;s=ic(this,d,e,n,l,h,u,_,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,d=m;g<d;g+=3){let y=g,v=g+1,x=g+2;s=ic(this,a,e,n,l,h,u,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Sb(i,e,t,n,s,r,a,o){let c;if(e.side===kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Qi,o),c===null)return null;nc.copy(o),nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nc);return l<t.near||l>t.far?null:{distance:l,point:nc.clone(),object:i}}function ic(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Zl),i.getVertexPosition(c,$l),i.getVertexPosition(l,ec);let h=Sb(i,e,t,n,Zl,$l,ec,jd);if(h){let u=new z;As.getBarycoord(jd,Zl,$l,ec,u),s&&(h.uv=As.getInterpolatedAttribute(s,o,c,l,u,new Me)),r&&(h.uv1=As.getInterpolatedAttribute(r,o,c,l,u,new Me)),a&&(h.normal=As.getInterpolatedAttribute(a,o,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let A={a:o,b:c,c:l,normal:new z,materialIndex:0};As.getNormal(Zl,$l,ec,A.normal),h.face=A,h.barycoord=u}return h}var uo=new it,Jd=new it,Kd=new it,Tb=new it,Zd=new ke,sc=new z,$A=new On,$d=new ke,ef=new va,Eo=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingBox.expandByPoint(sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sc),this.boundingSphere.expandByPoint(sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$A.copy(this.boundingSphere),$A.applyMatrix4(s),e.ray.intersectsSphere($A)!==!1&&($d.copy(s).invert(),ef.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&ef.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ef)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,e),Kd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(uo.copy(t),t.set(0,0,0,0)):(uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Kd.getComponent(r);if(a!==0){let o=Jd.getComponent(r);Zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Tb.copy(uo).applyMatrix4(Zd),a)}}return t.isVector4&&(t.w=uo.w),t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=cn,h=cn,u,A){super(null,a,o,c,l,h,s,r,u,A),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new ke,Eb=new ke,Co=class i{constructor(e=[],t=[]){this.uuid=bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Eb;ep.multiplyMatrices(o,t[r]),ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ya(t,e,e,Jn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new xa),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},dn=class extends He{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new ke,tp=new ke,rc=[],np=new Ri,Cb=new ke,po=new Qe,mo=new On,Po=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),np.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),mo.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),tp.multiplyMatrices(n,ra),po.matrixWorld=tp,po.raycast(e,rc);for(let a=0,o=rc.length;a<o;a++){let c=rc[a];c.instanceId=r,c.object=this,t.push(c)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Zc,hi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new On,Pb=new Me(.5,.5),ac=new z,Us=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],A=r[6],f=r[7],p=r[8],m=r[9],g=r[10],d=r[11],y=r[12],v=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,d-p,M-y).normalize(),s[1].setComponents(l+a,f+h,d+p,M+y).normalize(),s[2].setComponents(l+o,f+u,d+m,M+v).normalize(),s[3].setComponents(l-o,f-u,d-m,M-v).normalize(),n)s[4].setComponents(c,A,g,x).normalize(),s[5].setComponents(l-c,f-A,d-g,M-x).normalize();else if(s[4].setComponents(l-c,f-A,d-g,M-x).normalize(),t===bi)s[5].setComponents(l+c,f+A,d+g,M+x).normalize();else if(t===fa)s[5].setComponents(c,A,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=Pb.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new ke,Ec=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(ip,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cc=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sp=new ke,Af=new va,oc=new On,lc=new z,wa=class extends Ot{constructor(e=new st,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,e.ray.intersectsSphere(oc)===!1)return;sp.copy(s).invert(),Af.copy(e.ray).applyMatrix4(sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let A=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=A,m=f;p<m;p++){let g=l.getX(p);lc.fromBufferAttribute(u,g),rp(lc,g,c,s,e,t,this)}}else{let A=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=A,m=f;p<m;p++)lc.fromBufferAttribute(u,p),rp(lc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rp(i,e,t,n,s,r,a){let o=Af.distanceSqToPoint(i);if(o<t){let c=new z;Af.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bo=class extends Xt{constructor(e=[],t=Tr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Xt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends Xt{constructor(e,t,n=Ii,s,r,a,o=cn,c=cn,l,h=us,u=1){if(h!==us&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let A={width:e,height:t,depth:u};super(A,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ro=class extends ds{constructor(e,t=Ii,n=Tr,s,r,a=cn,o=cn,c,l=us){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Do=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],A=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(m,g,d,y,v,x,M,_,b,E,B){let C=x/b,P=M/E,I=x/2,F=M/2,D=_/2,G=b+1,V=E+1,H=0,K=0,L=new z;for(let O=0;O<V;O++){let W=O*P-F;for(let ne=0;ne<G;ne++){let ge=ne*C-I;L[m]=ge*y,L[g]=W*v,L[d]=D,l.push(L.x,L.y,L.z),L[m]=0,L[g]=0,L[d]=_>0?1:-1,h.push(L.x,L.y,L.z),u.push(ne/b),u.push(1-O/E),H+=1}}for(let O=0;O<E;O++)for(let W=0;W<b;W++){let ne=A+W+G*O,ge=A+W+G*(O+1),Y=A+(W+1)+G*(O+1),ie=A+(W+1)+G*O;c.push(ne,ge,ie),c.push(ge,Y,ie),K+=6}o.addGroup(f,K,B),f+=K,A+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Io=class i extends st{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,A=t,f=2*u+A,p=n*2+r,m=s+1,g=new z,d=new z;for(let y=0;y<=p;y++){let v=0,x=0,M=0,_=0;if(y<=n){let B=y/n,C=B*Math.PI/2;x=-h-e*Math.cos(C),M=e*Math.sin(C),_=-e*Math.cos(C),v=B*u}else if(y<=n+r){let B=(y-n)/r;x=-h+B*t,M=e,_=0,v=u+B*A}else{let B=(y-n-r)/n,C=B*Math.PI/2;x=h+e*Math.sin(C),M=e*Math.cos(C),_=e*Math.sin(C),v=u+A+B*u}let b=Math.max(0,Math.min(1,v/f)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let B=0;B<=s;B++){let C=B/s,P=C*Math.PI*2,I=Math.sin(P),F=Math.cos(P);d.x=-M*F,d.y=x,d.z=M*I,o.push(d.x,d.y,d.z),g.set(-M*F,_,M*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+E,b)}if(y>0){let B=(y-1)*m;for(let C=0;C<s;C++){let P=B+C,I=B+C+1,F=y*m+C,D=y*m+C+1;a.push(P,I,F),a.push(I,D,F)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ns=class i extends st{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new z,h=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,A=3;u<=t;u++,A+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[A]/e+1)/2,h.y=(a[A+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jn=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],A=[],f=[],p=0,m=[],g=n/2,d=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(A,3)),this.setAttribute("uv",new nt(f,2));function y(){let x=new z,M=new z,_=0,b=(t-e)/n;for(let E=0;E<=r;E++){let B=[],C=E/r,P=C*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,D=F*c+o,G=Math.sin(D),V=Math.cos(D);M.x=P*G,M.y=-C*n+g,M.z=P*V,u.push(M.x,M.y,M.z),x.set(G,b,V).normalize(),A.push(x.x,x.y,x.z),f.push(F,1-C),B.push(p++)}m.push(B)}for(let E=0;E<s;E++)for(let B=0;B<r;B++){let C=m[B][E],P=m[B+1][E],I=m[B+1][E+1],F=m[B][E+1];(e>0||B!==0)&&(h.push(C,P,F),_+=3),(t>0||B!==r-1)&&(h.push(P,I,F),_+=3)}l.addGroup(d,_,0),d+=_}function v(x){let M=p,_=new Me,b=new z,E=0,B=x===!0?e:t,C=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*C,0),A.push(0,C,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=s;I++){let D=I/s*c+o,G=Math.cos(D),V=Math.sin(D);b.x=B*V,b.y=g*C,b.z=B*G,u.push(b.x,b.y,b.z),A.push(0,C,0),_.x=G*.5+.5,_.y=V*.5*C+.5,f.push(_.x,_.y),p++}for(let I=0;I<s;I++){let F=M+I,D=P+I;x===!0?h.push(D,D+1,F):h.push(D+1,D,F),E+=3}l.addGroup(d,E,x===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],A=n[s+1]-h,f=(a-h)/A;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,c=new ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),A=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),A<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function kf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let A=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;A*=h,f*=h,s(a,o,A,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ap=new z,op=new z,tf=new kf,nf=new kf,sf=new kf,_a=class extends Pc{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(op.subVectors(s[0],s[1]).add(s[0]),l=op);let u=s[o%r],A=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ap),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(A),f),g=Math.pow(A.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),tf.initNonuniformCatmullRom(l.x,u.x,A.x,h.x,p,m,g),nf.initNonuniformCatmullRom(l.y,u.y,A.y,h.y,p,m,g),sf.initNonuniformCatmullRom(l.z,u.z,A.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(l.x,u.x,A.x,h.x,this.tension),nf.initCatmullRom(l.y,u.y,A.y,h.y,this.tension),sf.initCatmullRom(l.z,u.z,A.z,h.z,this.tension));return n.set(tf.calc(c),nf.calc(c),sf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var gt=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,A=t/c,f=[],p=[],m=[],g=[];for(let d=0;d<h;d++){let y=d*A-a;for(let v=0;v<l;v++){let x=v*u-r;p.push(x,-y,0),m.push(0,0,1),g.push(v/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let v=y+l*d,x=y+l*(d+1),M=y+1+l*(d+1),_=y+1+l*d;f.push(v,x,_),f.push(x,M,_)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(m,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class i extends st{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,A=(t-e)/s,f=new z,p=new Me;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){let d=r+g/n*a;f.x=u*Math.cos(d),f.y=u*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=A}for(let m=0;m<s;m++){let g=m*(n+1);for(let d=0;d<n;d++){let y=d+g,v=y,x=y+n+1,M=y+n+2,_=y+1;o.push(v,x,_),o.push(x,M,_)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xi=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new z,A=new z,f=[],p=[],m=[],g=[];for(let d=0;d<=n;d++){let y=[],v=d/n,x=a+v*o,M=e*Math.cos(x),_=Math.sqrt(e*e-M*M),b=0;d===0&&a===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let B=E/t,C=s+B*r;u.x=-_*Math.cos(C),u.y=M,u.z=_*Math.sin(C),p.push(u.x,u.y,u.z),A.copy(u).normalize(),m.push(A.x,A.y,A.z),g.push(B+b,1-v),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let v=h[d][y+1],x=h[d][y],M=h[d+1][y],_=h[d+1][y+1];(d!==0||a>0)&&f.push(v,x,_),(d!==n-1||c<Math.PI)&&f.push(x,M,_)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(m,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lp(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Cr(i[t]);for(let s in n)e[s]=n[s]}return e}function lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var vs={clone:Cr,merge:Dn},Rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rb,this.fragmentShader=Db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vr=class extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bc=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cf:r=e,o=2*t-n;break;case hf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cf:a=e,c=2*n-t;break;case hf:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,A=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),m=p*p,g=m*p,d=-A*g+2*A*m-A*p,y=(1+A)*g+(-1.5-2*A)*m+(-.5+A)*p+1,v=(-1-f)*g+(1.5+f)*m+.5*p,x=f*g-f*m;for(let M=0;M!==o;++M)r[M]=d*a[h+M]+y*a[l+M]+v*a[c+M]+x*a[u+M];return r}},Ic=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let A=0;A!==o;++A)r[A]=a[l+A]*u+a[c+A]*h;return r}},Lc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),m=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*m+a[c+g]*p;return r}let A=o*2,f=e-1;for(let p=0;p!==o;++p){let m=a[l+p],g=a[c+p],d=f*A+p*2,y=u[d],v=u[d+1],x=e*A+p*2,M=h[x],_=h[x+1],b=Lb(n,t,y,M,s);r[p]=tm(b,m,v,_,g)}return r}};function tm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ib(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=tm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ib(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cc(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break;case of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return fc;case this.InterpolantFactoryMethodBezier:return of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cc(this.settings)&&(cp(this.settings.inTangents,e),cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cc(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,A=u-n,f=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[A+p]||m!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,A=a*n;for(let f=0;f!==n;++f)t[A+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=_c;var Gs=class extends ci{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=xo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="color";var zc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};zc.prototype.ValueTypeName="number";var Uc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fo=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ci{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=xo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Nc.prototype.ValueTypeName="vector";var dc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ap(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ap(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ap(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,A=l.length;u<A;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new Oc,Sa=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new WeakMap,Gc=class extends Sa{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=dc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=oa.get(a);u===void 0&&(u=[],oa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ua("img");function c(){h(),t&&t(this);let u=oa.get(this)||[];for(let A=0;A<u.length;A++){let f=u[A];f.onLoad&&f.onLoad(this)}oa.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),dc.remove(`image:${e}`);let A=oa.get(this)||[];for(let f=0;f<A.length;f++){let p=A[f];p.onError&&p.onError(u)}oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Vs=class extends Sa{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,a=new Gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ko=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xr=class extends ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rf=new ke,fp=new z,up=new z,Hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=new z,Ac=new Jt,Gi=new z,zo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,Ac,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,Ac,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hc,Ac,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,Ac,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new z,dp=new Me,pp=new Me,Nn=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,dp,pp),t.subVectors(pp,dp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yr=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends Hc{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var la=-90,ca=1,Ta=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(la,ca,e,t);s.layers=this.layers,this.add(s);let r=new Nn(la,ca,e,t);r.layers=this.layers,this.add(r);let a=new Nn(la,ca,e,t);a.layers=this.layers,this.add(a);let o=new Nn(la,ca,e,t);o.layers=this.layers,this.add(o);let c=new Nn(la,ca,e,t);c.layers=this.layers,this.add(c);let l=new Nn(la,ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),A=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,A,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vc=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Fb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Fb(){this._document.hidden===!1&&this.reset()}var Uf="\\[\\]\\.:\\/",kb=new RegExp("["+Uf+"]","g"),Nf="[^"+Uf+"]",zb="[^"+Uf.replace("\\.","")+"]",Ub=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Nb=/(WCOD+)?/.source.replace("WCOD",zb),Ob=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Gb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),Hb=new RegExp("^"+Ub+Nb+Ob+Gb+"$"),Vb=["material","materials","bones","map"],uf=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kb,"")}static parseTrackName(e){let t=Hb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=uf;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var Wf=class Wf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Wf.prototype.isMatrix2=!0;var df=Wf;function Of(i,e,t,n){let s=Qb(n);switch(t){case Sf:return i*e;case Zc:return i*e/s.components*s.byteLength;case $c:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case Tf:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case th:return i*e*4/s.components*s.byteLength;case qo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(e,8)/2;case ah:case oh:case ch:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lh:case Jo:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Th:case Eh:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ph:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qb(i){switch(i){case Rn:case yf:return{byteLength:1,components:1};case Ba:case wf:case Zt:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Ii:case jc:case hi:return{byteLength:4,components:1};case _f:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $b(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,A=i.createBuffer();i.bindBuffer(c,A),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:A,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let A=0;for(let f=1;f<u.length;f++){let p=u[A],m=u[f];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++A,u[A]=m)}u.length=A+1;for(let f=0,p=u.length;f<p;f++){let m=u[f];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_v=`#define PI 3.141592653589793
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
} // validated`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Kv=`uniform sampler2D dfgLUT;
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
}`,Zv=`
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c1=`#if defined( USE_POINTS_UV )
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
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:av,aomap_pars_fragment:ov,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:hv,beginnormal_vertex:Av,bsdfs:fv,iridescence_fragment:uv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:bv,color_fragment:vv,color_pars_fragment:xv,color_pars_vertex:yv,color_vertex:wv,common:_v,defaultnormal_vertex:Mv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Tv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Cv,colorspace_fragment:Pv,colorspace_pars_fragment:Bv,envmap_fragment:Rv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Iv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Wv,envmap_vertex:Fv,fog_vertex:kv,fog_pars_vertex:zv,fog_fragment:Uv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Gv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Qv,lights_toon_fragment:qv,lights_toon_pars_fragment:Xv,lights_phong_fragment:Yv,lights_phong_pars_fragment:jv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Kv,lights_fragment_begin:Zv,lights_fragment_maps:$v,lights_fragment_end:e1,lightprobes_pars_fragment:t1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:s1,logdepthbuf_vertex:r1,map_fragment:a1,map_pars_fragment:o1,map_particle_fragment:l1,map_particle_pars_fragment:c1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:A1,morphinstance_vertex:f1,morphcolor_vertex:u1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:b1,normal_pars_fragment:v1,normal_pars_vertex:x1,normal_vertex:y1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:T1,opaque_fragment:E1,packing:C1,premultiplied_alpha_fragment:P1,project_vertex:B1,dithering_fragment:R1,dithering_pars_fragment:D1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:F1,shadowmap_pars_vertex:k1,shadowmap_vertex:z1,shadowmask_pars_fragment:U1,skinbase_vertex:N1,skinning_pars_vertex:O1,skinning_vertex:G1,skinnormal_vertex:H1,specularmap_fragment:V1,specularmap_pars_fragment:Q1,tonemapping_fragment:W1,tonemapping_pars_fragment:q1,transmission_fragment:X1,transmission_pars_fragment:Y1,uv_pars_fragment:j1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:Z1,background_vert:$1,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:Ax,linedashed_frag:fx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:bx,meshnormal_vert:vx,meshnormal_frag:xx,meshphong_vert:yx,meshphong_frag:wx,meshphysical_vert:_x,meshphysical_frag:Mx,meshtoon_vert:Sx,meshtoon_frag:Tx,points_vert:Ex,points_frag:Cx,shadow_vert:Px,shadow_frag:Bx,sprite_vert:Rx,sprite_frag:Dx},xe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Dn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Dn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Dn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new we(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Dn([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Dn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Dn([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Dn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Dn([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Dn([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Dn([xe.lights,xe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Lh={r:0,b:0,g:0},Ix=new ke,Sm=new Oe;Sm.set(-1,0,0,0,1,0,0,0,1);function Lx(i,e,t,n,s,r){let a=new we(0),o=s===!0?0:1,c,l,h=null,u=0,A=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let x=y.backgroundBlurriness>0;v=e.get(v,x)}return v}function p(y){let v=!1,x=f(y);x===null?g(a,o):x&&x.isColor&&(g(x,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let x=f(v);x&&x.isCubeTexture?(l===void 0&&(l=new Qe(new Kt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Cr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,_,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sm),l.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ot,(h!==x||u!==x.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,A=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qe(new gt(2,2),new At({name:"BackgroundMaterial",uniforms:Cr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,A=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(Lh,zf(i)),t.buffers.color.setClear(Lh.r,Lh.g,Lh.b,v,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:m,dispose:d}}function Fx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null),r=s,a=!1;function o(P,I,F,D,G){let V=!1,H=u(P,D,F,I);r!==H&&(r=H,l(r.object)),V=f(P,D,F,G),V&&p(P,D,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(P,I,F,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,I,F,D){let G=D.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let H=P.isInstancedMesh===!0?P.id:0,K=V[H];K===void 0&&(K={},V[H]=K);let L=K[F.id];L===void 0&&(L={},K[F.id]=L);let O=L[G];return O===void 0&&(O=A(c()),L[G]=O),O}function A(P){let I=[],F=[],D=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:D,object:P,attributes:{},index:null}}function f(P,I,F,D){let G=r.attributes,V=I.attributes,H=0,K=F.getAttributes();for(let L in K)if(K[L].location>=0){let W=G[L],ne=V[L];if(ne===void 0&&(L==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),L==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),W===void 0||W.attribute!==ne||ne&&W.data!==ne.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function p(P,I,F,D){let G={},V=I.attributes,H=0,K=F.getAttributes();for(let L in K)if(K[L].location>=0){let W=V[L];W===void 0&&(L==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),L==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let ne={};ne.attribute=W,W&&W.data&&(ne.data=W.data),G[L]=ne,H++}r.attributes=G,r.attributesNum=H,r.index=D}function m(){let P=r.newAttributes;for(let I=0,F=P.length;I<F;I++)P[I]=0}function g(P){d(P,0)}function d(P,I){let F=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;F[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),G[P]!==I&&(i.vertexAttribDivisor(P,I),G[P]=I)}function y(){let P=r.newAttributes,I=r.enabledAttributes;for(let F=0,D=I.length;F<D;F++)I[F]!==P[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function v(P,I,F,D,G,V,H){H===!0?i.vertexAttribIPointer(P,I,F,G,V):i.vertexAttribPointer(P,I,F,D,G,V)}function x(P,I,F,D){m();let G=D.attributes,V=F.getAttributes(),H=I.defaultAttributeValues;for(let K in V){let L=V[K];if(L.location>=0){let O=G[K];if(O===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){let W=O.normalized,ne=O.itemSize,ge=e.get(O);if(ge===void 0)continue;let Y=ge.buffer,ie=ge.type,ae=ge.bytesPerElement,be=ie===i.INT||ie===i.UNSIGNED_INT||O.gpuType===jc;if(O.isInterleavedBufferAttribute){let fe=O.data,Fe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,wt=O.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ce=0;Ce<L.locationSize;Ce++)d(L.location+Ce,fe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<L.locationSize;Ce++)g(L.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ce=0;Ce<L.locationSize;Ce++)v(L.location+Ce,ne/L.locationSize,ie,W,Fe*ae,(wt+ne/L.locationSize*Ce)*ae,be)}else{if(O.isInstancedBufferAttribute){for(let fe=0;fe<L.locationSize;fe++)d(L.location+fe,O.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let fe=0;fe<L.locationSize;fe++)g(L.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let fe=0;fe<L.locationSize;fe++)v(L.location+fe,ne/L.locationSize,ie,W,ne*ae,ne/L.locationSize*fe*ae,be)}}else if(H!==void 0){let W=H[K];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(L.location,W);break;case 3:i.vertexAttrib3fv(L.location,W);break;case 4:i.vertexAttrib4fv(L.location,W);break;default:i.vertexAttrib1fv(L.location,W)}}}}y()}function M(){B();for(let P in n){let I=n[P];for(let F in I){let D=I[F];for(let G in D){let V=D[G];for(let H in V)h(V[H].object),delete V[H];delete D[G]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let F in I){let D=I[F];for(let G in D){let V=D[G];for(let H in V)h(V[H].object),delete V[H];delete D[G]}}delete n[P.id]}function b(P){for(let I in n){let F=n[I];for(let D in F){let G=F[D];if(G[P.id]===void 0)continue;let V=G[P.id];for(let H in V)h(V[H].object),delete V[H];delete G[P.id]}}}function E(P){for(let I in n){let F=n[I],D=P.isInstancedMesh===!0?P.id:0,G=F[D];if(G!==void 0){for(let V in G){let H=G[V];for(let K in H)h(H[K].object),delete H[K];delete G[V]}delete F[D],Object.keys(F).length===0&&delete n[I]}}}function B(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function kx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let A=0;for(let f=0;f<h;f++)A+=l[f];t.update(A,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Rn&&b!==hi&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:A,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,maxSamples:M,samples:_}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bi,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,A){let f=u.length!==0||A||n!==0||s;return s=A,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,A){t=h(u,A,0)},this.setState=function(u,A,f){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,v=y*4,x=d.clippingState||null;c.value=x,x=h(p,A,v,f);for(let M=0;M!==v;++M)x[M]=t[M];d.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,A,f,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=c.value,p!==!0||g===null){let d=f+m*4,y=A.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,x=f;v!==m;++v,x+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}var tl=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:ps});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=un),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},im=256,Nx=3,Ox=20,Tm=256,Em=16,Gx=3,Hx=new z,Vx=new we,qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new Qe(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,A=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(Vx));let g=new Ta(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=A,c.autoClearDepth=f,c.autoClearStencil=p,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,If(e))}_fromTexture(e,t){e.mapping===Tr||e.mapping===Pa?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sm(e,!1,!1),n=Math.log2(e)-Nx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Tr||e.mapping===Pa?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=Wx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Em);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function sm(i,e,t){return new tl(i,{minFilter:Gn,generateMipmaps:e,type:Zt,colorSpace:yo,depthBuffer:t})}function nl(i,e,t){return new At({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:kt,blending:ps,depthTest:!1,depthWrite:!1})}function Qx(){return nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tm}u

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
	`)}function Wx(){return nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Em}},`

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
	`)}function qx(){return nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function rm(){return nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function am(){return nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(A,f=!1){return A==null?null:f?a(A):r(A)}function r(A){if(A&&A.isTexture){let f=A.mapping;if(f===qc||f===Xc)if(e.has(A)){let p=e.get(A).texture;return o(p,A.mapping)}else{let p=A.image;if(p&&p.height>0){let m=new tl(p.height);return m.fromEquirectangularTexture(i,A),e.set(A,m),A.addEventListener("dispose",l),o(m.texture,A.mapping)}else return null}}return A}function a(A){if(A&&A.isTexture&&A.isPMREMTexture!==!0){let f=A.mapping,p=f===qc||f===Xc,m=f===Tr||f===Pa;if(p||m){let g=t.get(A),d=g!==void 0?g.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==d)return n===null&&(n=new qs(i)),g=p?n.fromEquirectangular(A,g):n.fromCubemap(A,g),g.texture.pmremVersion=A.pmremVersion,t.set(A,g),g.texture;if(g!==void 0)return g.texture;{let y=A.image;return p&&y&&y.height>0||m&&y&&c(y)?(n===null&&(n=new qs(i)),g=p?n.fromEquirectangular(A):n.fromCubemap(A),g.texture.pmremVersion=A.pmremVersion,t.set(A,g),A.addEventListener("dispose",h),g.texture):null}}}return A}function o(A,f){return f===qc?A.mapping=Tr:f===Xc&&(A.mapping=Pa),A}function c(A){let f=0,p=6;for(let m=0;m<p;m++)A[m]!==void 0&&f++;return f===p}function l(A){let f=A.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(A){let f=A.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&go("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(p){let m=p.attributes;for(let g in m)e.update(m[g],i.ARRAY_BUFFER)}function u(p){let m=p.index,g=p.attributes.position,d=0;if(g===void 0)return;let y=m!==null?m.array.length:g.array.length/3-1,v=g.count>=65535?To:So,x=new v(Math.ceil(y/3)*6,1),M=x.array;if(m!==null){let b=m.array;d=m.version;for(let E=0,B=0;E<y;E+=3){let C=b[E+0],P=b[E+1],I=b[E+2];M[B++]=C,M[B++]=P,M[B++]=P,M[B++]=I,M[B++]=I,M[B++]=C}}else{d=g.version;for(let b=0,E=0;b<y;b+=3){let B=b+0,C=b+1,P=b+2;M[E++]=B,M[E++]=C,M[E++]=C,M[E++]=P,M[E++]=P,M[E++]=B}}x.version=d;let _=r.get(p);_&&e.remove(_),r.set(p,x)}function A(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let m=s[p].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:A,dispose:f}}function Jx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,A){i.drawElements(n,A,r,u*a),t.update(A,n,1)}function l(u,A,f){f!==0&&(i.drawElementsInstanced(n,A,r,u*a,f),t.update(A,n,f))}function h(u,A,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,u,0,f);let m=0;for(let g=0;g<f;g++)m+=A[g];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zx(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,A=n.get(o);if(A===void 0||A.count!==u){let B=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",B)};A!==void 0&&A.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=o.attributes.position.count*v,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*M*4*u),b=new gr(_,x,M,u);b.type=hi,b.needsUpdate=!0;let E=v*4;for(let C=0;C<u;C++){let P=g[C],I=d[C],F=y[C],D=x*M*4*C;for(let G=0;G<P.count;G++){let V=G*E;f===!0&&(s.fromBufferAttribute(P,G),_[D+V+0]=s.x,_[D+V+1]=s.y,_[D+V+2]=s.z,_[D+V+3]=0),p===!0&&(s.fromBufferAttribute(I,G),_[D+V+4]=s.x,_[D+V+5]=s.y,_[D+V+6]=s.z,_[D+V+7]=0),m===!0&&(s.fromBufferAttribute(F,G),_[D+V+8]=s.x,_[D+V+9]=s.y,_[D+V+10]=s.z,_[D+V+11]=F.itemSize===4?s.w:1)}}A={count:u,texture:b,size:new Me(x,M)},n.set(o,A),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",A.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function $x(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,A=e.get(l,u);if(r.get(A)!==h&&(e.update(A),r.set(A,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return A}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ey={[No]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Go]:"CINEON_TONE_MAPPING",[Ho]:"ACES_FILMIC_TONE_MAPPING",[Qo]:"AGX_TONE_MAPPING",[Sr]:"NEUTRAL_TONE_MAPPING",[Vo]:"CUSTOM_TONE_MAPPING"};function ty(i,e,t,n,s,r){let a=new Nt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new st;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new Qe(h,u),f=new yr(-1,1,1,-1,0,1),p=null,m=null,g=!1,d,y=null,v=[],x=!1;this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),c!==null&&c.setSize(M,_);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(M,_)}},this.setEffects=function(M){v=M,x=v.length>0&&v[0].isRenderPass===!0;let _=a.width,b=a.height;v.length>0&&o===null&&(o=new Nt(_,b,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(_,b,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(B=>B.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ds(_,b),r===!0&&(l.format=ms,l.type=Er)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let B=0;B<v.length;B++){let C=v[B];C.setSize&&C.setSize(_,b),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(M,_){if(g||M.toneMapping===Wi&&v.length===0)return!1;if(y=_,_!==null){let b=_.width,E=_.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return x===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=Wi,!0},this.hasRenderPass=function(){return x},this.end=function(M,_){M.toneMapping=d,g=!0;let b=a,E=o;for(let B=0;B<v.length;B++){let C=v[B];C.enabled!==!1&&(C.render(M,E,b,_),C.needsSwap!==!1&&(b=E,E=E===o?c:o))}if(p!==M.outputColorSpace||m!==M.toneMapping){p=M.outputColorSpace,m=M.toneMapping,u.defines={},Ze.getTransfer(p)===ot&&(u.defines.SRGB_TRANSFER="");let B=ey[m];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(A,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cm=new Xt,Pm=new ds(1,1),Bm=new Ro(1),Rm=new gr,Dm=new Tc,Im=new Bo,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),Am=new Float32Array(4);function Da(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zh(i,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;Am.set(n),i.uniformMatrix2fv(this.addr,!1,Am),en(t,n)}}function oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),en(t,n)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if($t(t,n))return;cm.set(n),i.uniformMatrix4fv(this.addr,!1,cm),en(t,n)}}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Uh(i){return i.version===0&&(i.compareFunction=Pf,i.needsUpdate=!0),i}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uh(Pm):r=Cm,t.setTexture2D(e||r,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dm,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uh(Bm):r=Im,t.setTextureCube(e||r,s)}function xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function yy(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return Ay;case 35669:case 35673:return fy;case 5125:return uy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return xy}}function wy(i,e){i.uniform1fv(this.addr,e)}function _y(i,e){let t=Da(e,this.size,2);i.uniform2fv(this.addr,t)}function My(i,e){let t=Da(e,this.size,3);i.uniform3fv(this.addr,t)}function Sy(i,e){let t=Da(e,this.size,4);i.uniform4fv(this.addr,t)}function Ty(i,e){let t=Da(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ey(i,e){let t=Da(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cy(i,e){let t=Da(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Py(i,e){i.uniform1iv(this.addr,e)}function By(i,e){i.uniform2iv(this.addr,e)}function Ry(i,e){i.uniform3iv(this.addr,e)}function Dy(i,e){i.uniform4iv(this.addr,e)}function Iy(i,e){i.uniform1uiv(this.addr,e)}function Ly(i,e){i.uniform2uiv(this.addr,e)}function Fy(i,e){i.uniform3uiv(this.addr,e)}function ky(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uh(Pm):a=Cm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Uy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dm,r[a])}function Ny(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uh(Bm):a=Im;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Oy(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rm,r[a])}function Gy(i){switch(i){case 5126:return wy;case 35664:return _y;case 35665:return My;case 35666:return Sy;case 35674:return Ty;case 35675:return Ey;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return By;case 35668:case 35672:return Ry;case 35669:case 35673:return Dy;case 5125:return Iy;case 36294:return Ly;case 36295:return Fy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Oy}}var Yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},Jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function fm(i,e){i.seq.push(e),i.map[e.id]=e}function Hy(i,e,t){let n=i.name,s=n.length;for(qf.lastIndex=0;;){let r=qf.exec(n),a=qf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fm(t,l===void 0?new Yf(o,i,e):new jf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jf(o),fm(t,u)),t=u}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Hy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vy=37297,Qy=0;function Wy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var dm=new Oe;function qy(i){Ze._getMatrix(dm,Ze.workingColorSpace,i);let e=`mat3( ${dm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wy(i.getShaderSource(e),o)}else return r}function Xy(i,e){let t=qy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[No]:"Linear",[Oo]:"Reinhard",[Go]:"Cineon",[Ho]:"ACESFilmic",[Qo]:"AgX",[Sr]:"Neutral",[Vo]:"Custom"};function jy(i,e){let t=Yy[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fh=new z;function Jy(){Ze.getLuminanceCoefficients(Fh);let i=Fh.x.toFixed(4),e=Fh.y.toFixed(4),t=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function Zy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function el(i){return i!==""}function mm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ew=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(i){return i.replace(ew,tw)}function tw(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kf(t)}var nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(i){return i.replace(nw,iw)}function iw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var sw={[_r]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function rw(i){return sw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var aw={[Pa]:"ENVMAP_MODE_REFRACTION"};function ow(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":aw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lw={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Up]:"ENVMAP_BLENDING_ADD"};function cw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lw[i.combine]||"ENVMAP_BLENDING_NONE"}function hw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=rw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ow(t),u=cw(t),A=Ky(t),f=Zy(r),p=s.createProgram(),m,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(el).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(el).join(`
`),g.length>0&&(g+=`
`)):(m=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),g=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?We.tonemapping_pars_fragment:"",t.toneMapping!==Wi?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),Jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),a=Kf(a),a=mm(a,t),a=gm(a,t),o=Kf(o),o=mm(o,t),o=gm(o,t),a=bm(a),o=bm(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,m=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=d+m+a,v=d+g+o,x=um(s,s.VERTEX_SHADER,y),M=um(s,s.FRAGMENT_SHADER,v);s.attachShader(p,x),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",D=P.trim(),G=I.trim(),V=F.trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,M);else{let L=pm(s,x,"vertex"),O=pm(s,M,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+L+`
`+O)}else D!==""?Le("WebGLProgram: Program Info Log:",D):(G===""||V==="")&&(K=!1);K&&(C.diagnostics={runnable:H,programLog:D,vertexShader:{log:G,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(x),s.deleteShader(M),b=new Ra(s,p),E=$y(s,p)}let b;this.getUniforms=function(){return b===void 0&&_(this),b};let E;this.getAttributes=function(){return E===void 0&&_(this),E};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Vy)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=M,this}var Aw=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $f(e),t.set(e,n)),n}},$f=class{constructor(e){this.id=Aw++,this.code=e,this.usedTimes=0}};function fw(i){return i===Ws||i===Jo||i===Ko}function uw(i,e,t,n,s,r){let a=new Mo,o=new Zf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,E,B,C,P,I){let F=C.fog,D=P.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||G,V),K=A[b.type],L=n.precision;b.precision!==null&&(L=n.getMaxPrecision(b.precision),L!==b.precision&&Le("WebGLProgram.getParameters:",b.precision,"not supported, using",L,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=O!==void 0?O.length:0,ne=0;D.morphAttributes.position!==void 0&&(ne=1),D.morphAttributes.normal!==void 0&&(ne=2),D.morphAttributes.color!==void 0&&(ne=3);let ge,Y,ie,ae;if(K){let ve=Xi[K];ge=ve.vertexShader,Y=ve.fragmentShader}else{ge=b.vertexShader,Y=b.fragmentShader;let ve=o.getVertexShaderStage(b),mt=o.getFragmentShaderStage(b);o.update(b,ve,mt),ie=ve.id,ae=mt.id}let be=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,wt=P.isBatchedMesh===!0,Ce=!!b.map,Ye=!!b.matcap,rt=!!H,qe=rt&&H.isPMREMTexture===!0,Bt=!!b.aoMap,xt=!!b.lightMap,Mn=!!b.bumpMap&&b.wireframe===!1,Mt=!!b.normalMap,ri=!!b.displacementMap,zt=!!b.emissiveMap,Sn=!!b.metalnessMap,Xn=!!b.roughnessMap,Yt=b.anisotropy>0,N=b.clearcoat>0,kn=b.diffuseRoughness>0,yt=b.dispersion>0,ft=b.retroreflectivity>0,ue=b.iridescence>0,jt=b.sheen>0,Ue=b.transmission>0,Ge=Yt&&!!b.anisotropyMap,R=N&&!!b.clearcoatMap,w=N&&!!b.clearcoatNormalMap,q=N&&!!b.clearcoatRoughnessMap,se=kn&&!!b.diffuseRoughnessMap,te=ue&&!!b.iridescenceMap,le=ue&&!!b.iridescenceThicknessMap,pe=jt&&!!b.sheenColorMap,Z=jt&&!!b.sheenRoughnessMap,$=!!b.specularMap,he=!!b.specularColorMap,k=!!b.specularIntensityMap,ee=Ue&&!!b.transmissionMap,J=Ue&&!!b.thicknessMap,Ae=!!b.gradientMap,oe=!!b.alphaMap,ce=b.alphaTest>0,Be=!!b.alphaHash,je=!!b.extensions,re=Wi;b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ie=qe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Xe={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:ge,fragmentShader:Y,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:L,batching:wt,batchingColor:wt&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ce,matcap:Ye,envMap:rt,envMapMode:rt&&H.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ie.length-1:null,envMapSize:qe?Ie[0].width:null,aoMap:Bt,lightMap:xt,bumpMap:Mn,normalMap:Mt,displacementMap:ri,emissiveMap:zt,normalMapObjectSpace:Mt&&b.normalMapType===Hp,normalMapTangentSpace:Mt&&b.normalMapType===Zo,packedNormalMap:Mt&&b.normalMapType===Zo&&fw(b.normalMap.format),metalnessMap:Sn,roughnessMap:Xn,anisotropy:Yt,anisotropyMap:Ge,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:kn,diffuseRoughnessMap:se,dispersion:yt,retroreflection:ft,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:le,sheen:jt,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:$,specularColorMap:he,specularIntensityMap:k,transmission:Ue,transmissionMap:ee,thicknessMap:J,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Ca&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Be,combine:b.combine,mapUv:Ce&&f(b.map.channel),aoMapUv:Bt&&f(b.aoMap.channel),lightMapUv:xt&&f(b.lightMap.channel),bumpMapUv:Mn&&f(b.bumpMap.channel),normalMapUv:Mt&&f(b.normalMap.channel),displacementMapUv:ri&&f(b.displacementMap.channel),emissiveMapUv:zt&&f(b.emissiveMap.channel),metalnessMapUv:Sn&&f(b.metalnessMap.channel),roughnessMapUv:Xn&&f(b.roughnessMap.channel),anisotropyMapUv:Ge&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(b.sheenRoughnessMap.channel),specularMapUv:$&&f(b.specularMap.channel),specularColorMapUv:he&&f(b.specularColorMap.channel),specularIntensityMapUv:k&&f(b.specularIntensityMap.channel),transmissionMapUv:ee&&f(b.transmissionMap.channel),thicknessMapUv:J&&f(b.thicknessMap.channel),alphaMapUv:oe&&f(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||Yt),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ce||oe),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ne,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:I.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ce&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)E.push(B),E.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(g(E,b),d(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function d(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let E=A[b.type],B;if(E){let C=Xi[E];B=vs.clone(C.uniforms)}else B=b.uniforms;return B}function v(b,E){let B=h.get(E);return B!==void 0?++B.usedTimes:(B=new hw(i,E,b,s),l.push(B),h.set(E,B)),B}function x(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:x,releaseShaderCache:M,programs:l,dispose:_}}function dw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ym(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(A){let f=0;return A.isInstancedMesh&&(f+=2),A.isSkinnedMesh&&(f+=1),f}function o(A,f,p,m,g,d){let y=i[e];return y===void 0?(y={id:A.id,object:A,geometry:f,material:p,materialVariant:a(A),groupOrder:m,renderOrder:A.renderOrder,z:g,group:d},i[e]=y):(y.id=A.id,y.object=A,y.geometry=f,y.material=p,y.materialVariant=a(A),y.groupOrder=m,y.renderOrder=A.renderOrder,y.z=g,y.group=d),e++,y}function c(A,f,p,m,g,d,y){y.reversedDepth===!0&&(g=-g);let v=o(A,f,p,m,g,d);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(A,f,p,m,g,d){let y=o(A,f,p,m,g,d);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(A,f){t.length>1&&t.sort(A||pw),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function u(){for(let A=e,f=i.length;A<f;A++){let p=i[A];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function mw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ym,i.set(n,[a])):s>=r.length?(a=new ym,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new we};break;case"SpotLight":t={position:new z,direction:new z,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function bw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vw=0;function xw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yw(i){let e=new gw,t=bw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new ke,a=new ke;function o(l){let h=0,u=0,A=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,m=0,g=0,d=0,y=0,v=0,x=0,M=0,_=0,b=0,E=0,B=0,C=0;l.sort(xw);for(let I=0,F=l.length;I<F;I++){let D=l[I],G=D.color,V=D.intensity,H=D.distance,K=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ws?K=D.shadow.map.texture:K=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,u+=G.g*V,A+=G.b*V;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],V);C++}else if(D.isSunLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,W=t.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=K;let ne=O.getViewportCount();for(let ge=0;ge<ne;ge++)n.sunShadowMatrix[m+ge]=O.getMatrix(ge),n.sunShadowCascade[m+ge]=O._cascadeData[ge];m+=ne,p++}n.sun[f]=L,f++}else if(D.isDirectionalLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,W=t.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=D.shadow.matrix,M++}n.directional[g]=L,g++}else if(D.isSpotLight){let L=e.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(G).multiplyScalar(V),L.distance=H,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[y]=L;let O=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,O.updateMatrices(D),D.castShadow&&B++),n.spotLightMatrix[y]=O.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=K,b++}y++}else if(D.isRectAreaLight){let L=e.get(D);L.color.copy(G).multiplyScalar(V),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=L,v++}else if(D.isPointLight){let L=e.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let O=D.shadow,W=t.get(D);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=D.shadow.matrix,_++}n.point[d]=L,d++}else if(D.isHemisphereLight){let L=e.get(D);L.skyColor.copy(D.color).multiplyScalar(V),L.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[x]=L,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=A;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==d||P.spotLength!==y||P.rectAreaLength!==v||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==b||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=d,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-B,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=C,P.sunLength=f,P.directionalLength=g,P.pointLength=d,P.spotLength=y,P.rectAreaLength=v,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=b,P.numSpotMaps=E,P.numLightProbes=C,n.version=vw++)}function c(l,h){let u=0,A=0,f=0,p=0,m=0,g=0,d=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let x=l[y];if(x.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),u++}else if(x.isDirectionalLight){let M=n.directional[A];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),A++}else if(x.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),p++}else if(x.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(x.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:o,setupView:c,state:n}}function wm(i){let e=new yw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,A)=>u.priority-A.priority||u.id-A.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ww(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wm(i),e.set(s,[o])):r>=a.length?(o=new wm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _w=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mw=`uniform sampler2D shadow_pass;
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
}`,Sw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Tw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],_m=new ke,$o=new z,Xf=new z;function Ew(i,e,t){let n=new Us,s=new Me,r=new Me,a=new it,o=new Bc,c=new Rc,l={},h=t.maxTextureSize,u={[Qi]:kt,[kt]:Qi,[Tt]:Tt},A=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:_w,fragmentShader:Mw}),f=A.clone();f.defines.HORIZONTAL_PASS=1;let p=new st;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Qe(p,A),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let d=this.type;this.render=function(_,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===bp&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let B=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ps),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=d!==this.type;F&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=_.length;D<G;D++){let V=_[D],H=V.shadow;if(H===void 0){Le("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=L,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ea){if(V.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Nt(s.x,s.y,{format:Ws,type:Zt,minFilter:un,magFilter:un,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new ds(s.x,s.y,hi),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=us,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else V.isPointLight?(H.map=new tl(s.x),H.map.depthTexture=new Ro(s.x,Ii)):(H.map=new Nt(s.x,s.y),H.map.depthTexture=new ds(s.x,s.y,Ii)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=us,this.type===_r?(H.map.depthTexture.compareFunction=L?Cf:Ef,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let O=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,E);let W=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let ne=0;ne<O;ne++){let ge=H.getCamera(ne);if(V.isPointLight){let Y=H.camera,ie=H.matrix,ae=V.distance||Y.far;ae!==Y.far&&(Y.far=ae,Y.updateProjectionMatrix()),$o.setFromMatrixPosition(V.matrixWorld),Y.position.copy($o),Xf.copy(Y.position),Xf.add(Sw[ne]),Y.up.copy(Tw[ne]),Y.lookAt(Xf),Y.updateMatrixWorld(),ie.makeTranslation(-$o.x,-$o.y,-$o.z),_m.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_m,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(ne);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}n=H.getFrustum(ne),x(b,E,ge,V,W,this.type)}H.isPointLightShadow!==!0&&this.type===Ea&&y(H,E),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(B,C,P)};function y(_,b){let E=e.update(m);A.defines.VSM_SAMPLES!==_.blurSamples&&(A.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,A.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Nt(s.x,s.y,{format:Ws,type:Zt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),A.uniforms.shadow_pass.value=_.map.depthTexture,A.uniforms.resolution.value.set(_.map.width,_.map.height),A.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(b,null,E,A,m,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(b,null,E,f,m,null)}function v(_,b,E,B){let C=null,P=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)C=P;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=C.uuid,F=b.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let G=D[F];G===void 0&&(G=C.clone(),D[F]=G,b.addEventListener("dispose",M)),C=G}if(C.visible=b.visible,C.wireframe=b.wireframe,B===Ea?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=E}return C}function x(_,b,E,B,C,P){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Ea)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let D=e.update(_),G=_.material;if(Array.isArray(G)){let V=D.groups;for(let H=0,K=V.length;H<K;H++){let L=V[H],O=G[L.materialIndex];if(O&&O.visible){let W=v(_,O,B,P);_.onBeforeShadow(i,_,b,E,D,W,L),i.renderBufferDirect(E,null,D,W,_,L),_.onAfterShadow(i,_,b,E,D,W,L)}}}else if(G.visible){let V=v(_,G,B,P);_.onBeforeShadow(i,_,b,E,D,V,null),i.renderBufferDirect(E,null,D,V,_,null),_.onAfterShadow(i,_,b,E,D,V,null)}}let F=_.children;for(let D=0,G=F.length;D<G;D++)x(F[D],b,E,B,C,P)}function M(_){_.target.removeEventListener("dispose",M);for(let E in l){let B=l[E],C=_.target.uuid;C in B&&(B[C].dispose(),delete B[C])}}}function Cw(i,e){function t(){let k=!1,ee=new it,J=null,Ae=new it(0,0,0,0);return{setMask:function(oe){J!==oe&&!k&&(i.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){k=oe},setClear:function(oe,ce,Be,je,re){re===!0&&(oe*=je,ce*=je,Be*=je),ee.set(oe,ce,Be,je),Ae.equals(ee)===!1&&(i.clearColor(oe,ce,Be,je),Ae.copy(ee))},reset:function(){k=!1,J=null,Ae.set(-1,0,0,0)}}}function n(){let k=!1,ee=!1,J=null,Ae=null,oe=null;return{setReversed:function(ce){if(ee!==ce){let Be=e.get("EXT_clip_control");ce?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ee=ce;let je=oe;oe=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(ce){ce?fe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(ce){J!==ce&&!k&&(i.depthMask(ce),J=ce)},setFunc:function(ce){if(ee&&(ce=Zp[ce]),Ae!==ce){switch(ce){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case Aa:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=ce}},setLocked:function(ce){k=ce},setClear:function(ce){oe!==ce&&(oe=ce,ee&&(ce=1-ce),i.clearDepth(ce))},reset:function(){k=!1,J=null,Ae=null,oe=null,ee=!1}}}function s(){let k=!1,ee=null,J=null,Ae=null,oe=null,ce=null,Be=null,je=null,re=null;return{setTest:function(Ie){k||(Ie?fe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ie){ee!==Ie&&!k&&(i.stencilMask(Ie),ee=Ie)},setFunc:function(Ie,Xe,ve){(J!==Ie||Ae!==Xe||oe!==ve)&&(i.stencilFunc(Ie,Xe,ve),J=Ie,Ae=Xe,oe=ve)},setOp:function(Ie,Xe,ve){(ce!==Ie||Be!==Xe||je!==ve)&&(i.stencilOp(Ie,Xe,ve),ce=Ie,Be=Xe,je=ve)},setLocked:function(Ie){k=Ie},setClear:function(Ie){re!==Ie&&(i.clearStencil(Ie),re=Ie)},reset:function(){k=!1,ee=null,J=null,Ae=null,oe=null,ce=null,Be=null,je=null,re=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},A={},f=new WeakMap,p=[],m=null,g=!1,d=null,y=null,v=null,x=null,M=null,_=null,b=null,E=new we(0,0,0),B=0,C=!1,P=null,I=null,F=null,D=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(L)[1]),H=K>=1):L.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),H=K>=2);let O=null,W={},ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Y=new it().fromArray(ne),ie=new it().fromArray(ge);function ae(k,ee,J,Ae){let oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(k,ce),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<J;Be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ee+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}let be={};be[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Aa),Mn(!1),Mt(pf),fe(i.CULL_FACE),Bt(ps);function fe(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Fe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function wt(k,ee){return A[k]!==ee?(i.bindFramebuffer(k,ee),A[k]=ee,k===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=ee),k===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ce(k,ee){let J=p,Ae=!1;if(k){J=f.get(ee),J===void 0&&(J=[],f.set(ee,J));let oe=k.textures;if(J.length!==oe.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Be=oe.length;ce<Be;ce++)J[ce]=i.COLOR_ATTACHMENT0+ce;J.length=oe.length,Ae=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(J)}function Ye(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let rt={[Mr]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[yp]:i.FUNC_REVERSE_SUBTRACT};rt[wp]=i.MIN,rt[_p]=i.MAX;let qe={[Mp]:i.ZERO,[Sp]:i.ONE,[Tp]:i.SRC_COLOR,[bf]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[vf]:i.ONE_MINUS_SRC_ALPHA,[Rp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(k,ee,J,Ae,oe,ce,Be,je,re,Ie){if(k===ps){g===!0&&(Fe(i.BLEND),g=!1);return}if(g===!1&&(fe(i.BLEND),g=!0),k!==vp){if(k!==d||Ie!==C){if((y!==Mr||M!==Mr)&&(i.blendEquation(i.FUNC_ADD),y=Mr,M=Mr),Ie)switch(k){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",k);break}else switch(k){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mf:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",k);break}v=null,x=null,_=null,b=null,E.set(0,0,0),B=0,d=k,C=Ie}return}oe=oe||ee,ce=ce||J,Be=Be||Ae,(ee!==y||oe!==M)&&(i.blendEquationSeparate(rt[ee],rt[oe]),y=ee,M=oe),(J!==v||Ae!==x||ce!==_||Be!==b)&&(i.blendFuncSeparate(qe[J],qe[Ae],qe[ce],qe[Be]),v=J,x=Ae,_=ce,b=Be),(je.equals(E)===!1||re!==B)&&(i.blendColor(je.r,je.g,je.b,re),E.copy(je),B=re),d=k,C=!1}function xt(k,ee){k.side===Tt?Fe(i.CULL_FACE):fe(i.CULL_FACE);let J=k.side===kt;ee&&(J=!J),Mn(J),k.blending===Ca&&k.transparent===!1?Bt(ps):Bt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ae=k.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mn(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Mt(k){k!==mp?(fe(i.CULL_FACE),k!==I&&(k===pf?i.cullFace(i.BACK):k===gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),I=k}function ri(k){k!==F&&(H&&i.lineWidth(k),F=k)}function zt(k,ee,J){k?(fe(i.POLYGON_OFFSET_FILL),(D!==ee||G!==J)&&(D=ee,G=J,a.getReversed()&&(ee=-ee,J=-J),i.polygonOffset(ee,J))):Fe(i.POLYGON_OFFSET_FILL)}function Sn(k){k?fe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Xn(k){k===void 0&&(k=i.TEXTURE0+V-1),O!==k&&(i.activeTexture(k),O=k)}function Yt(k,ee,J){J===void 0&&(O===null?J=i.TEXTURE0+V-1:J=O);let Ae=W[J];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[J]=Ae),(Ae.type!==k||Ae.texture!==ee)&&(O!==J&&(i.activeTexture(J),O=J),i.bindTexture(k,ee||be[k]),Ae.type=k,Ae.texture=ee)}function N(){let k=W[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function kn(){try{i.compressedTexImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function ft(){try{i.texSubImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function ue(){try{i.texSubImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function Ge(){try{i.texStorage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function w(){try{i.texImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function q(){try{i.texImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function se(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function te(k,ee){u[k]!==ee&&(i.pixelStorei(k,ee),u[k]=ee)}function le(k){Y.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function pe(k){ie.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function Z(k,ee){let J=l.get(ee);J===void 0&&(J=new WeakMap,l.set(ee,J));let Ae=J.get(k);Ae===void 0&&(Ae=i.getUniformBlockIndex(ee,k.name),i.uniformBlockBinding(ee,Ae,Ae),J.set(k,Ae))}function $(k,ee,J){let oe=l.get(ee).get(k);c[oe]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,J),c[oe]=J)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,W={},A={},c={},f=new WeakMap,p=[],m=null,g=!1,d=null,y=null,v=null,x=null,M=null,_=null,b=null,E=new we(0,0,0),B=0,C=!1,P=null,I=null,F=null,D=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Fe,bindFramebuffer:wt,drawBuffers:Ce,useProgram:Ye,setBlending:Bt,setMaterial:xt,setFlipSided:Mn,setCullFace:Mt,setLineWidth:ri,setPolygonOffset:zt,setScissorTest:Sn,activeTexture:Xn,bindTexture:Yt,unbindTexture:N,compressedTexImage2D:kn,compressedTexImage3D:yt,texImage2D:w,texImage3D:q,pixelStorei:te,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Ge,texStorage3D:R,texSubImage2D:ft,texSubImage3D:ue,compressedTexSubImage2D:jt,compressedTexSubImage3D:Ue,scissor:le,viewport:pe,reset:he}}function Pw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u=new Set,A,f=new WeakMap,p=new Set,m=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,w){return g?new OffscreenCanvas(R,w):ua("canvas")}function y(R,w,q){let se=1,te=Ge(R);if((te.width>q||te.height>q)&&(se=q/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(se*te.width),pe=Math.floor(se*te.height);A===void 0&&(A=d(le,pe));let Z=w?d(le,pe):A;return Z.width=le,Z.height=pe,Z.getContext("2d").drawImage(R,0,0,le,pe),Le("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+pe+")."),Z}else return"data"in R&&Le("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function v(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,q,se,te,le=!1){if(R!==null){if(i[R]!==void 0)return i[R];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(q===i.FLOAT&&(Z=i.R32F),q===i.HALF_FLOAT&&(Z=i.R16F),q===i.UNSIGNED_BYTE&&(Z=i.R8),q===i.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),q===i.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.R8UI),q===i.UNSIGNED_SHORT&&(Z=i.R16UI),q===i.UNSIGNED_INT&&(Z=i.R32UI),q===i.BYTE&&(Z=i.R8I),q===i.SHORT&&(Z=i.R16I),q===i.INT&&(Z=i.R32I)),w===i.RG&&(q===i.FLOAT&&(Z=i.RG32F),q===i.HALF_FLOAT&&(Z=i.RG16F),q===i.UNSIGNED_BYTE&&(Z=i.RG8),q===i.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),q===i.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RG8UI),q===i.UNSIGNED_SHORT&&(Z=i.RG16UI),q===i.UNSIGNED_INT&&(Z=i.RG32UI),q===i.BYTE&&(Z=i.RG8I),q===i.SHORT&&(Z=i.RG16I),q===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),q===i.UNSIGNED_INT&&(Z=i.RGB32UI),q===i.BYTE&&(Z=i.RGB8I),q===i.SHORT&&(Z=i.RGB16I),q===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),q===i.UNSIGNED_INT&&(Z=i.RGBA32UI),q===i.BYTE&&(Z=i.RGBA8I),q===i.SHORT&&(Z=i.RGBA16I),q===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),q===i.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let $=le?wo:Ze.getTransfer(te);q===i.FLOAT&&(Z=i.RGBA32F),q===i.HALF_FLOAT&&(Z=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Z=$===ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),q===i.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(R,w){let q;return R?w===null||w===Ii||w===Er?q=i.DEPTH24_STENCIL8:w===hi?q=i.DEPTH32F_STENCIL8:w===Ba&&(q=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===Er?q=i.DEPTH_COMPONENT24:w===hi?q=i.DEPTH_COMPONENT32F:w===Ba&&(q=i.DEPTH_COMPONENT16),q}function E(R,w){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function B(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),m.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),m.unregister(w))}function P(R){F(R.target)}function I(R){D(R.target)}function F(R){R.removeEventListener("dispose",P),C(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",I),C(R),K(R)}function G(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):F(w))}p.clear(),u.clear()}function V(R){let w=n.get(R);if(w.__webglInit===void 0)return;let q=R.source,se=f.get(q);if(se){let te=se[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(R),Object.keys(se).length===0&&f.delete(q)}n.remove(R)}function H(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let q=R.source,se=f.get(q);delete se[w.__cacheKey],a.memory.textures--}function K(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&F(q),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let le=0;le<w.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[te][le]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=R.textures;for(let te=0,le=se.length;te<le;te++){let pe=n.get(se[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(se[te])}n.remove(R)}let L=0;function O(){L=0}function W(){return L}function ne(R){L=R}function ge(){let R=L;return R>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ie(R,w){let q=n.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let se=R.image;if(se===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(q,R,w);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function ae(R,w){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){xt(q,R,w);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function be(R,w){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){xt(q,R,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function fe(R,w){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Mn(q,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Fe={[Bn]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[wc]:i.MIRRORED_REPEAT},wt={[cn]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Yc]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ce={[Qp]:i.NEVER,[Pf]:i.ALWAYS,[Wp]:i.LESS,[Ef]:i.LEQUAL,[qp]:i.EQUAL,[Cf]:i.GEQUAL,[Xp]:i.GREATER,[Yp]:i.NOTEQUAL};function Ye(R,w){if(w.type===hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===un||w.magFilter===Yc||w.magFilter===Wo||w.magFilter===Gn||w.minFilter===un||w.minFilter===Yc||w.minFilter===Wo||w.minFilter===Gn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,wt[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Wo&&w.minFilter!==Gn||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(R,w){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),B(w));let se=w.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let le=Y(w);if(le!==R.__cacheKey){te[le]===void 0&&(te[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),te[le].usedTimes++;let pe=te[R.__cacheKey];pe!==void 0&&(te[R.__cacheKey].usedTimes--,pe.usedTimes===0&&H(w)),R.__cacheKey=le,R.__webglTexture=te[le].texture}return q}function qe(R,w,q){return Math.floor(Math.floor(R/q)/w)}function Bt(R,w,q,se){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,se,w.data);else{le.sort((k,ee)=>k.start-ee.start);let pe=0;for(let k=1;k<le.length;k++){let ee=le[pe],J=le[k],Ae=ee.start+ee.count,oe=qe(J.start,w.width,4),ce=qe(ee.start,w.width,4);J.start<=Ae+1&&oe===ce&&qe(J.start+J.count-1,w.width,4)===oe?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++pe,le[pe]=J)}le.length=pe+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let k=0,ee=le.length;k<ee;k++){let J=le[k],Ae=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ce=Ae%w.width,Be=Math.floor(Ae/w.width),je=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,ce,Be,je,re,q,se,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function xt(R,w,q){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);let te=rt(R,w),le=w.source;t.bindTexture(se,R.__webglTexture,i.TEXTURE0+q);let pe=n.get(le);if(le.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=Ze.getPrimaries(Ze.workingColorSpace),Ie=w.colorSpace===gs?null:Ze.getPrimaries(w.colorSpace),Xe=w.colorSpace===gs||re===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=y(w.image,!1,s.maxTextureSize);$=Ue(w,$);let he=r.convert(w.format,w.colorSpace),k=r.convert(w.type),ee=_(w.internalFormat,he,k,w.normalized,w.colorSpace,w.isVideoTexture);Ye(se,w);let J,Ae=w.mipmaps,oe=w.isVideoTexture!==!0,ce=pe.__version===void 0||te===!0,Be=le.dataReady,je=E(w,$);if(w.isDepthTexture)ee=b(w.format===ms,w.type),ce&&(oe?t.texStorage2D(i.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,he,k,null));else if(w.isDataTexture)if(Ae.length>0){oe&&ce&&t.texStorage2D(i.TEXTURE_2D,je,ee,Ae[0].width,Ae[0].height);for(let re=0,Ie=Ae.length;re<Ie;re++)J=Ae[re],oe?Be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,k,J.data):t.texImage2D(i.TEXTURE_2D,re,ee,J.width,J.height,0,he,k,J.data);w.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(i.TEXTURE_2D,je,ee,$.width,$.height),Be&&Bt(w,$,he,k)):t.texImage2D(i.TEXTURE_2D,0,ee,$.width,$.height,0,he,k,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ee,Ae[0].width,Ae[0].height,$.depth);for(let re=0,Ie=Ae.length;re<Ie;re++)if(J=Ae[re],w.format!==Jn)if(he!==null)if(oe){if(Be)if(w.layerUpdates.size>0){let Xe=Of(J.width,J.height,w.format,w.type);for(let ve of w.layerUpdates){let mt=J.data.subarray(ve*Xe/J.data.BYTES_PER_ELEMENT,(ve+1)*Xe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ve,J.width,J.height,1,he,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,$.depth,he,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,$.depth,0,J.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,$.depth,he,k,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ee,J.width,J.height,$.depth,0,he,k,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(i.TEXTURE_2D,je,ee,Ae[0].width,Ae[0].height);for(let re=0,Ie=Ae.length;re<Ie;re++)J=Ae[re],w.format!==Jn?he!==null?oe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ee,J.width,J.height,0,J.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,J.width,J.height,he,k,J.data):t.texImage2D(i.TEXTURE_2D,re,ee,J.width,J.height,0,he,k,J.data)}else if(w.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ee,$.width,$.height,$.depth),Be)if(w.layerUpdates.size>0){let re=Of($.width,$.height,w.format,w.type);for(let Ie of w.layerUpdates){let Xe=$.data.subarray(Ie*re/$.data.BYTES_PER_ELEMENT,(Ie+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,$.width,$.height,1,he,k,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,k,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,he,k,$.data);else if(w.isData3DTexture)oe?(ce&&t.texStorage3D(i.TEXTURE_3D,je,ee,$.width,$.height,$.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,k,$.data)):t.texImage3D(i.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,he,k,$.data);else if(w.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(i.TEXTURE_2D,je,ee,$.width,$.height);else{let re=$.width,Ie=$.height;for(let Xe=0;Xe<je;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,ee,re,Ie,0,he,k,null),re>>=1,Ie>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),$.parentNode!==re){re.appendChild($),u.add(w),re.onpaint=Ie=>{let Xe=Ie.changedElements;for(let ve of u)Xe.includes(ve.image)&&(ve.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Xe=i.RGBA,ve=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,ve,mt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(oe&&ce){let re=Ge(Ae[0]);t.texStorage2D(i.TEXTURE_2D,je,ee,re.width,re.height)}for(let re=0,Ie=Ae.length;re<Ie;re++)J=Ae[re],oe?Be&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,k,J):t.texImage2D(i.TEXTURE_2D,re,ee,he,k,J);w.generateMipmaps=!1}else if(oe){if(ce){let re=Ge($);t.texStorage2D(i.TEXTURE_2D,je,ee,re.width,re.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,k,$)}else t.texImage2D(i.TEXTURE_2D,0,ee,he,k,$);v(w)&&w.mipmapsAutoUpdate===!0&&x(se),pe.__version=le.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mn(R,w,q){if(w.image.length!==6)return;let se=rt(R,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let le=n.get(te);if(te.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+q);let pe=Ze.getPrimaries(Ze.workingColorSpace),Z=w.colorSpace===gs?null:Ze.getPrimaries(w.colorSpace),$=w.colorSpace===gs||pe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,k=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ve=0;ve<6;ve++)!he&&!k?ee[ve]=y(w.image[ve],!0,s.maxCubemapSize):ee[ve]=k?w.image[ve].image:w.image[ve],ee[ve]=Ue(w,ee[ve]);let J=ee[0],Ae=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),ce=_(w.internalFormat,Ae,oe,w.normalized,w.colorSpace),Be=w.isVideoTexture!==!0,je=le.__version===void 0||se===!0,re=te.dataReady,Ie=E(w,J);Ye(i.TEXTURE_CUBE_MAP,w);let Xe;if(w.isDepthTexture){if(ce=b(w.format===ms,w.type),je)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,J.width,J.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,J.width,J.height,0,Ae,oe,null)}else if(he){Be&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ce,J.width,J.height);for(let ve=0;ve<6;ve++){Xe=ee[ve].mipmaps;for(let mt=0;mt<Xe.length;mt++){let an=Xe[mt];w.format!==Jn?Ae!==null?Be?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,0,0,an.width,an.height,Ae,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,ce,an.width,an.height,0,an.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,0,0,an.width,an.height,Ae,oe,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt,ce,an.width,an.height,0,Ae,oe,an.data)}}}else{if(Xe=w.mipmaps,Be&&je){Xe.length>0&&Ie++;let ve=Ge(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ce,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(k){Be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ee[ve].width,ee[ve].height,Ae,oe,ee[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,ee[ve].width,ee[ve].height,0,Ae,oe,ee[ve].data);for(let mt=0;mt<Xe.length;mt++){let Ps=Xe[mt].image[ve].image;Be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,0,0,Ps.width,Ps.height,Ae,oe,Ps.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,ce,Ps.width,Ps.height,0,Ae,oe,Ps.data)}}else{Be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ae,oe,ee[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,Ae,oe,ee[ve]);for(let mt=0;mt<Xe.length;mt++){let an=Xe[mt];Be?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,0,0,Ae,oe,an.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,mt+1,ce,Ae,oe,an.image[ve])}}}v(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),le.__version=te.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,q,se,te,le){let pe=r.convert(q.format,q.colorSpace),Z=r.convert(q.type),$=_(q.internalFormat,pe,Z,q.normalized,q.colorSpace),he=n.get(w),k=n.get(q);if(k.__renderTarget=w,!he.__hasExternalTextures){let ee=Math.max(1,w.width>>le),J=Math.max(1,w.height>>le);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,le,$,ee,J,w.depth,0,pe,Z,null):t.texImage2D(te,le,$,ee,J,0,pe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,te,k.__webglTexture,0,ft(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,te,k.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ri(R,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let se=w.depthTexture,te=se&&se.isDepthTexture?se.type:null,le=b(w.stencilBuffer,te),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(w),le,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(w),le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let se=w.textures;for(let te=0;te<se.length;te++){let le=se[te],pe=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),$=_(le.internalFormat,pe,Z,le.normalized,le.colorSpace);ue(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(w),$,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(R,w,q){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(w.depthTexture);te.__renderTarget=w;let le=se?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),se?fe(w.depthTexture,0):ie(w.depthTexture,0);let pe=te.__webglTexture,Z=ft(w),$=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,he=w.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===us)ue(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else if(w.depthTexture.format===ms)ue(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,$,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(R){let w=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=se}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let se=0;se<6;se++)zt(w.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],R,0):zt(w.__webglFramebuffer,R,0);else if(q){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),ri(w.__webglDepthbuffer[se],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ri(w.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(R,w,q){let se=n.get(R);w!==void 0&&Mt(se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Sn(R)}function Yt(R){let w=R.texture,q=n.get(R),se=n.get(w);R.addEventListener("dispose",I),B(R);let te=R.textures,le=R.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,a.memory.textures++),le){q.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){q.__webglFramebuffer[Z]=[];for(let $=0;$<w.mipmaps.length;$++)q.__webglFramebuffer[Z][$]=i.createFramebuffer()}else q.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)q.__webglFramebuffer[Z]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(pe)for(let Z=0,$=te.length;Z<$;Z++){let he=n.get(te[Z]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ue(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let $=te[Z];q.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Z]);let he=r.convert($.format,$.colorSpace),k=r.convert($.type),ee=_($.internalFormat,he,k,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),J=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,q.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ri(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Mt(q.__webglFramebuffer[Z][$],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Mt(q.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);v(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,$=te.length;Z<$;Z++){let he=te[Z],k=n.get(he),ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,k.__webglTexture),Ye(ee,he),Mt(q.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+Z,ee,0),v(he)&&x(ee)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),Ye(Z,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Mt(q.__webglFramebuffer[$],R,w,i.COLOR_ATTACHMENT0,Z,$);else Mt(q.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Z,0);v(w)?x(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Sn(R)}function N(R){let w=R.textures;for(let q=0,se=w.length;q<se;q++){let te=w[q];if(v(te)&&te.mipmapsAutoUpdate===!0){let le=M(R),pe=n.get(te).__webglTexture;t.bindTexture(le,pe),x(le),t.unbindTexture()}}}let kn=[];function yt(R){if(R.samples>0){if(ue(R)===!1){let w=R.textures,q=R.width,se=R.height,te=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),Z=w.length>1;if(Z)for(let he=0;he<w.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<w.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=n.get(w[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,q,se,0,0,q,se,te,i.NEAREST),c===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<w.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let k=n.get(w[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function jt(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ue(R,w){let q=R.colorSpace,se=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==yo&&q!==gs&&(Ze.getTransfer(q)===ot?(se!==Jn||te!==Rn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",q)),w}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=ne,this.setTexture2D=ie,this.setTexture2DArray=ae,this.setTexture3D=be,this.setTextureCube=fe,this.rebindTextures=Xn,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ue,this.dispose=G}function Bw(i,e){function t(n,s=gs){let r,a=Ze.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===wf)return i.SHORT;if(n===Ba)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===Jn)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===qo||n===Xo||n===Yo||n===jo)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ah||n===oh||n===lh||n===ch||n===hh||n===Jo||n===Ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ah||n===oh)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ch)return r.COMPRESSED_R11_EAC;if(n===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fh||n===uh||n===dh||n===ph||n===mh||n===gh||n===bh||n===vh||n===xh||n===yh||n===wh||n===_h||n===Mh||n===Sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Th||n===Eh||n===Ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Th)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Bh||n===Ko||n===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dw=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Rw,fragmentShader:Dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,A=null,f=null,p=null,m=typeof XRWebGLBinding<"u",g=new eu,d={},y=t.getContextAttributes(),v=null,x=null,M=[],_=[],b=new Me,E=null,B=null,C=new Nn;C.viewport=new it;let P=new Nn;P.viewport=new it;let I=[C,P],F=new Vc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=M[Y];return ie===void 0&&(ie=new ga,M[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=M[Y];return ie===void 0&&(ie=new ga,M[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=M[Y];return ie===void 0&&(ie=new ga,M[Y]=ie),ie.getHandSpace()};function V(Y){let ie=_.indexOf(Y.inputSource);if(ie===-1)return;let ae=M[ie];ae!==void 0&&(ae.update(Y.inputSource,Y.frame,l||a),ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<M.length;Y++){let ie=_[Y];ie!==null&&(_[Y]=null,M[Y].disconnect(ie))}D=null,G=null,g.reset();for(let Y in d)delete d[Y];if(e.setRenderTarget(v),f=null,A=null,u=null,s=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),B!==null){let Y=B.camera;Y.fov=B.fov,Y.zoom=B.zoom,Y.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return A!==null?A:f},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,be=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?ms:us,be=y.stencil?Er:Ii);let Fe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),A=u.createProjectionLayer(Fe),s.updateRenderState({layers:[A]}),e.setPixelRatio(1),e.setSize(A.textureWidth,A.textureHeight,!1),x=new Nt(A.textureWidth,A.textureHeight,{format:Jn,type:Rn,depthTexture:new ds(A.textureWidth,A.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Nt(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let ie=0;ie<Y.removed.length;ie++){let ae=Y.removed[ie],be=_.indexOf(ae);be>=0&&(_[be]=null,M[be].disconnect(ae))}for(let ie=0;ie<Y.added.length;ie++){let ae=Y.added[ie],be=_.indexOf(ae);if(be===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=_.length){_.push(ae),be=Fe;break}else if(_[Fe]===null){_[Fe]=ae,be=Fe;break}if(be===-1)break}let fe=M[be];fe&&fe.connect(ae)}}function L(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,ae=Y.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),F.near=P.near=C.near=ie,F.far=P.far=C.far=ae,(D!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,G=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let be=Y.parent,fe=F.cameras;L(F,be);for(let Fe=0;Fe<fe.length;Fe++)L(fe[Fe],be);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),B===null&&Y.isPerspectiveCamera&&(B={camera:Y,fov:Y.fov,zoom:Y.zoom}),O(Y,F,be)};function O(Y,ie,ae){ae===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=pa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(A===null&&f===null))return c},this.setFoveation=function(Y){c=Y,A!==null&&(A.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return d[Y]};let W=null;function ne(Y,ie){if(h=ie.getViewerPose(l||a),p=ie,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let be=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let Ce=0;Ce<ae.length;Ce++){let Ye=ae[Ce],rt=null;if(f!==null)rt=f.getViewport(Ye);else{let Bt=u.getViewSubImage(A,Ye);rt=Bt.viewport,Ce===0&&(e.setRenderTargetTextures(x,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(x))}let qe=I[Ce];qe===void 0&&(qe=new Nn,qe.layers.enable(Ce),qe.viewport=new it,I[Ce]=qe),qe.matrix.fromArray(Ye.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ye.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(rt.x,rt.y,rt.width,rt.height),Ce===0&&(F.matrix.copy(qe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(qe)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Ce=u.getDepthInformation(ae[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(fe&&fe.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<ae.length;Ce++){let Ye=ae[Ce].camera;if(Ye){let rt=d[Ye];rt||(rt=new Do,d[Ye]=rt);let qe=u.getCameraImage(Ye);rt.sourceTexture=qe}}}}for(let ae=0;ae<M.length;ae++){let be=_[ae],fe=M[ae];be!==null&&fe!==void 0&&fe.update(be,ie,l||a)}W&&W(Y,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let ge=new Mm;ge.setAnimationLoop(ne),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},Iw=new ke,Lm=new Oe;Lm.set(-1,0,0,0,1,0,0,0,1);function Lw(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,zf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,v,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),A(g,d),d.isMeshPhysicalMaterial&&f(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),m(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,y,v):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===kt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===kt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=e.get(d),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Iw.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lm),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=v*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function A(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,y){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function m(g,d){let y=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fw(i,e,t,n){let s={},r={};function a(y,v){let x=v.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,v){let x=s[y.id];x===void 0&&(p(y),x=c(y),s[y.id]=x,y.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(y,M);let _=e.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let v=i.createBuffer(),x=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],x=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,b=x.length;_<b;_++){let E=x[_];if(Array.isArray(E))for(let B=0,C=E.length;B<C;B++)h(E[B],_,B,M);else h(E,_,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,x,M){if(A(y,v,x,M)===!0){let _=y.__offset,b=y.value;if(Array.isArray(b)){let E=0;for(let B=0;B<b.length;B++){let C=b[B],P=m(C,!0);u(C,y.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,v,x){typeof y=="number"||typeof y=="boolean"?v[x]=y:y.isMatrix3?(v[x]=y.elements[0],v[x+1]=y.elements[1],v[x+2]=y.elements[2],v[x+3]=0,v[x+4]=y.elements[3],v[x+5]=y.elements[4],v[x+6]=y.elements[5],v[x+7]=0,v[x+8]=y.elements[6],v[x+9]=y.elements[7],v[x+10]=y.elements[8],v[x+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-x),x):y.toArray(v,x)}function A(y,v,x,M){let _=y.value,b=v+"_"+x;if(Array.isArray(_)){M[b]===void 0&&(M[b]=[]);let E=M[b],B=!1;for(let C=0;C<_.length;C++)f(_[C],E,C)===!0&&(B=!0);return B}return f(_,M,b)}function f(y,v,x){if(v[x]===void 0)return typeof y=="number"||typeof y=="boolean"?v[x]=y:ArrayBuffer.isView(y)?v[x]=y.slice():v[x]=y.clone(),!0;{let M=v[x];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return v[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){let v=y.uniforms,x=0,M=16;for(let b=0,E=v.length;b<E;b++){let B=Array.isArray(v[b])?v[b]:[v[b]];for(let C=0,P=B.length;C<P;C++){let I=B[C],F=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(v[b])||Array.isArray(I.value),G=x;for(let H=0,K=F.length;H<K;H++){let L=F[H],O=m(L,D),W=x%M,ne=W%O.boundary,ge=W+ne;x+=ne,ge!==0&&M-ge<O.storage&&(x+=M-ge),H===0&&(G=x),x+=O.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((x-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let _=x%M;return _>0&&(x+=M-_),y.__size=x,y.__cache={},this}function m(y,v){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){let v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}var kw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function zw(){return qi===null&&(qi=new ya(kw,16,16,Ws,Zt),qi.name="DFG_LUT",qi.minFilter=un,qi.magFilter=un,qi.wrapS=gi,qi.wrapT=gi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var kh=class{constructor(e={}){let{canvas:t=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:A=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=f,g=new Set([th,eh,$c]),d=new Set([Rn,Ii,Ba,Er,Jc,Kc]),y=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,_=null,b=[],E=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,I=null,F=null,D=null,G=null;this._outputColorSpace=Rt;let V=0,H=0,K=null,L=-1,O=null,W=new it,ne=new it,ge=null,Y=new we(0),ie=0,ae=t.width,be=t.height,fe=1,Fe=null,wt=null,Ce=new it(0,0,ae,be),Ye=new it(0,0,ae,be),rt=!1,qe=new Us,Bt=new Ec,xt=!1,Mn=!1,Mt=new ke,ri=new z,zt=new it,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function Yt(){return K===null?fe:1}let N=n;function kn(T,U){return t.getContext(T,U)}let yt,ft,ue,jt,Ue,Ge,R,w,q,se,te,le,pe,Z,$,he,k,ee,J,Ae,oe,ce,Be;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let U="webgl2";if(N=kn(U,T),N===null)throw kn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ne("WebGLRenderer: "+T.message),T}function je(){yt=new Yx(N),yt.init(),oe=new Bw(N,yt),ft=new zx(N,yt,e,oe),ue=new Cw(N,yt),ft.reversedDepthBuffer&&A&&ue.buffers.depth.setReversed(!0),F=N.createFramebuffer(),D=N.createFramebuffer(),G=N.createFramebuffer(),jt=new Kx(N),Ue=new dw,Ge=new Pw(N,yt,ue,Ue,ft,oe,jt),R=new Xx(C),w=new $b(N),ce=new Fx(N,w),q=new jx(N,w,jt,ce),se=new $x(N,q,w,ce,jt),ee=new Zx(N,ft,Ge),$=new Ux(Ue),te=new uw(C,R,yt,ft,ce,$),le=new Lw(C,Ue),pe=new mw,Z=new ww(yt),k=new Lx(C,R,ue,se,p,c),he=new Ew(C,se,ft),Be=new Fw(N,jt,ft,ue),J=new kx(N,yt,jt),Ae=new Jx(N,yt,jt),jt.programs=te.programs,C.capabilities=ft,C.extensions=yt,C.properties=Ue,C.renderLists=pe,C.shadowMap=he,C.state=ue,C.info=jt}m!==Rn&&(B=new ty(m,t.width,t.height,o,s,r));let re=new tu(C,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(T){T!==void 0&&(fe=T,this.setSize(ae,be,!1))},this.getSize=function(T){return T.set(ae,be)},this.setSize=function(T,U,j=!0){if(re.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=T,be=U,t.width=Math.floor(T*fe),t.height=Math.floor(U*fe),j===!0&&(t.style.width=T+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ae*fe,be*fe).floor()},this.setDrawingBufferSize=function(T,U,j){ae=T,be=U,fe=j,t.width=Math.floor(T*j),t.height=Math.floor(U*j),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(m===Rn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(Ce)},this.setViewport=function(T,U,j,Q){T.isVector4?Ce.set(T.x,T.y,T.z,T.w):Ce.set(T,U,j,Q),ue.viewport(W.copy(Ce).multiplyScalar(Yt()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,U,j,Q){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,U,j,Q),ue.scissor(ne.copy(Ye).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){ue.setScissorTest(rt=T)},this.setOpaqueSort=function(T){Fe=T},this.setTransparentSort=function(T){wt=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,j=!0){let Q=0;if(T){let X=!1;if(K!==null){let me=K.texture.format;X=g.has(me)}if(X){let me=K.texture.type,Se=d.has(me),de=k.getClearColor(),ye=k.getClearAlpha(),Pe=de.r,Ve=de.g,et=de.b;Se?(y[0]=Pe,y[1]=Ve,y[2]=et,y[3]=ye,N.clearBufferuiv(N.COLOR,0,y)):(v[0]=Pe,v[1]=Ve,v[2]=et,v[3]=ye,N.clearBufferiv(N.COLOR,0,v))}else Q|=N.COLOR_BUFFER_BIT}U&&(Q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),k.dispose(),pe.dispose(),Z.dispose(),Ge.dispose(),Ue.dispose(),R.dispose(),se.dispose(),q.dispose(),ce.dispose(),Be.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",yd),re.removeEventListener("sessionend",wd),hr.stop()};function Ie(T){T.preventDefault(),_o("WebGLRenderer: Context Lost."),P=!0}function Xe(){_o("WebGLRenderer: Context Restored."),P=!1;let T=jt.autoReset,U=he.enabled,j=he.autoUpdate,Q=he.needsUpdate,X=he.type;je(),jt.autoReset=T,he.enabled=U,he.autoUpdate=j,he.needsUpdate=Q,he.type=X}function ve(T){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function mt(T){let U=T.target;U.removeEventListener("dispose",mt),an(U)}function an(T){Ps(T),Ue.remove(T)}function Ps(T){let U=Ue.get(T).programs;U!==void 0&&(U.forEach(function(j){te.releaseProgram(j)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,j,Q,X,me){U===null&&(U=Sn);let Se=X.isMesh&&X.matrixWorld.determinantAffine()<0,de=Gg(T,U,j,Q,X);ue.setMaterial(Q,Se);let ye=j.index,Pe=1;if(Q.wireframe===!0){if(ye=q.getWireframeAttribute(j),ye===void 0)return;Pe=2}let Ve=j.drawRange,et=j.attributes.position,Te=Ve.start*Pe,tt=(Ve.start+Ve.count)*Pe;me!==null&&(Te=Math.max(Te,me.start*Pe),tt=Math.min(tt,(me.start+me.count)*Pe)),ye!==null?(Te=Math.max(Te,0),tt=Math.min(tt,ye.count)):et!=null&&(Te=Math.max(Te,0),tt=Math.min(tt,et.count));let Wt=tt-Te;if(Wt<0||Wt===1/0)return;ce.setup(X,Q,de,j,ye);let St,_t=J;if(ye!==null&&(St=w.get(ye),_t=Ae,_t.setIndex(St)),X.isMesh)Q.wireframe===!0?(ue.setLineWidth(Q.wireframeLinewidth*Yt()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(X.isLine){let Tn=Q.linewidth;Tn===void 0&&(Tn=1),ue.setLineWidth(Tn*Yt()),X.isLineSegments?_t.setMode(N.LINES):X.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else X.isPoints?_t.setMode(N.POINTS):X.isSprite&&_t.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))_t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Tn=X._multiDrawStarts,Ee=X._multiDrawCounts,zn=X._multiDrawCount,ht=ye?w.get(ye).bytesPerElement:1,Ar=Ue.get(Q).currentProgram.getUniforms();for(let En=0;En<zn;En++)Ar.setValue(N,"_gl_DrawID",En),_t.render(Tn[En]/ht,Ee[En])}else if(X.isInstancedMesh)_t.renderInstances(Te,Wt,X.count);else if(j.isInstancedBufferGeometry){let Tn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ee=Math.min(j.instanceCount,Tn);_t.renderInstances(Te,Wt,Ee)}else _t.render(Te,Wt)};function xd(T,U,j,Q){I!==null&&T.isNodeMaterial&&I.setObject(Q,T),xt===!0&&$.setState(T,j,!1),T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=kt,T.needsUpdate=!0,ro(T,U,Q),T.side=Qi,T.needsUpdate=!0,ro(T,U,Q),T.side=Tt):ro(T,U,Q)}this.compile=function(T,U,j=null){j===null&&(j=T),I!==null&&I.renderStart(T,U,j),_=Z.get(j),_.init(U),E.push(_),j.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),Mn=this.localClippingEnabled,xt=$.init(this.clippingPlanes,Mn),xt===!0&&$.setGlobalState(this.clippingPlanes,U),I!==null&&he.render(_.state.shadowsArray,j,U);let Q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){let de=me[Se];xd(de,j,U,X),Q.add(de)}else xd(me,j,U,X),Q.add(me)}),_=E.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(T,U,j=null){let Q=this.compile(T,U,j);return new Promise(X=>{function me(){if(Q.forEach(function(Se){let ye=Ue.get(Se).currentProgram;(ye===void 0||ye.isReady())&&Q.delete(Se)}),Q.size===0){X(T);return}setTimeout(me,10)}yt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let RA=null;function Ng(T){RA&&RA(T)}function yd(){hr.stop()}function wd(){hr.start()}let hr=new Mm;hr.setAnimationLoop(Ng),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(T){RA=T,re.setAnimationLoop(T),T===null?hr.stop():hr.start()},re.addEventListener("sessionstart",yd),re.addEventListener("sessionend",wd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,U);let j=re.enabled===!0&&re.isPresenting===!0,Q=B!==null&&(K===null||j)&&B.begin(C,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,U,K),_=Z.get(T,E.length),_.init(U),_.state.textureUnits=Ge.getTextureUnits(),E.push(_),Mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Bt.setFromArrayCamera(U):qe.setFromProjectionMatrix(Mt,bi,U.reversedDepth),Mn=this.localClippingEnabled,xt=$.init(this.clippingPlanes,Mn),M=pe.get(T,b.length),M.init(),b.push(M),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Se=C.xr.getDepthSensingMesh();Se!==null&&DA(Se,U,-1/0,C.sortObjects)}DA(T,U,0,C.sortObjects),M.finish(),I!==null&&I.updateLights(_.state.lightsArray),C.sortObjects===!0&&M.sort(Fe,wt),Xn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Xn&&k.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),xt===!0&&$.beginShadows();let X=_.state.shadowsArray;if(he.render(X,T,U),xt===!0&&$.endShadows(),(Q&&B.hasRenderPass())===!1){let Se=M.opaque,de=M.transmissive;if(_.setupLights(),U.isArrayCamera){let ye=U.cameras;if(de.length>0)for(let Pe=0,Ve=ye.length;Pe<Ve;Pe++){let et=ye[Pe];Md(Se,de,T,et)}Xn&&k.render(T);for(let Pe=0,Ve=ye.length;Pe<Ve;Pe++){let et=ye[Pe];_d(M,T,et,et.viewport)}}else de.length>0&&Md(Se,de,T,U),Xn&&k.render(T),_d(M,T,U)}K!==null&&H===0&&(Ge.updateMultisampleRenderTarget(K),Ge.updateRenderTargetMipmap(K)),Q&&B.end(C),T.isScene===!0&&T.onAfterRender(C,T,U),ce.resetDefaultState(),L=-1,O=null,E.pop(),E.length>0?(_=E[E.length-1],Ge.setTextureUnits(_.state.textureUnits),xt===!0&&$.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,I!==null&&I.renderEnd()};function DA(T,U,j,Q){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Se=U.isArrayCamera?Bt:qe;if(!T.frustumCulled||T.intersectsFrustum(Se)){Q&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let de=se.update(T),ye=T.material;ye.visible&&M.push(T,de,ye,j,zt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Se=U.isArrayCamera?Bt:qe;if(!T.frustumCulled||T.intersectsFrustum(Se)){let de=se.update(T),ye=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),zt.copy(de.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let Pe=de.groups;for(let Ve=0,et=Pe.length;Ve<et;Ve++){let Te=Pe[Ve],tt=ye[Te.materialIndex];tt&&tt.visible&&M.push(T,de,tt,j,zt.z,Te,U)}}else ye.visible&&M.push(T,de,ye,j,zt.z,null,U)}}}let me=T.children;for(let Se=0,de=me.length;Se<de;Se++)DA(me[Se],U,j,Q)}function _d(T,U,j,Q){let{opaque:X,transmissive:me,transparent:Se}=T;_.setupLightsView(j),xt===!0&&$.setGlobalState(C.clippingPlanes,j),Q&&ue.viewport(W.copy(Q)),X.length>0&&zl(X,U,j),me.length>0&&zl(me,U,j),Se.length>0&&zl(Se,U,j),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Md(T,U,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Q.id]===void 0){let Te=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Q.id]=new Nt(1,1,{generateMipmaps:!0,type:Te?Zt:Rn,minFilter:Gn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let me=_.state.transmissionRenderTarget[Q.id],Se=Q.viewport||W;me.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),ye=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(Y),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),Xn&&k.render(j);let Ve=C.toneMapping;C.toneMapping=Wi;let et=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),xt===!0&&$.setGlobalState(C.clippingPlanes,Q),zl(T,j,Q),Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let tt=0,Wt=U.length;tt<Wt;tt++){let St=U[tt],{object:_t,geometry:Tn,material:Ee,group:zn}=St;if(Ee.side===Tt&&_t.layers.test(Q.layers)){let ht=Ee.side;Ee.side=kt,Ee.needsUpdate=!0,Sd(_t,j,Q,Tn,Ee,zn),Ee.side=ht,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me))}C.setRenderTarget(de,ye,Pe),C.setClearColor(Y,ie),et!==void 0&&(Q.viewport=et),C.toneMapping=Ve}function zl(T,U,j){let Q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,me=T.length;X<me;X++){let Se=T[X],{object:de,geometry:ye,group:Pe}=Se,Ve=Se.material;Ve.allowOverride===!0&&Q!==null&&(Ve=Q),de.layers.test(j.layers)&&Sd(de,U,j,ye,Ve,Pe)}}function Sd(T,U,j,Q,X,me){I!==null&&X.isNodeMaterial&&I.setObject(T,X),T.onBeforeRender(C,U,j,Q,X,me),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(C,U,j,Q,T,me),X.transparent===!0&&X.side===Tt&&X.forceSinglePass===!1?(X.side=kt,X.needsUpdate=!0,C.renderBufferDirect(j,U,Q,X,T,me),X.side=Qi,X.needsUpdate=!0,C.renderBufferDirect(j,U,Q,X,T,me),X.side=Tt):C.renderBufferDirect(j,U,Q,X,T,me),T.onAfterRender(C,U,j,Q,X,me)}function Td(T){let U=0;for(let j of T)j.texture!==null&&U++;return U}function ro(T,U,j){U.isScene!==!0&&(U=Sn);let Q=Ue.get(T),X=_.state.lights,me=_.state.shadowsArray,Se=X.state.version,de=te.getParameters(T,X.state,me,U,j,_.state.lightProbeGridArray),ye=te.getProgramCacheKey(de),Pe=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Q.fog=U.fog;let Ve=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=R.get(T.envMap||Q.environment,Ve),Q.envMapRotation=Q.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",mt),Pe=new Map,Q.programs=Pe,Q.programVariants=new Map);let et=Pe.get(ye);if(et!==void 0){if(Q.currentProgram===et&&Q.lightsStateVersion===Se)return Cd(T,de),et}else de.uniforms=te.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,j,de),T.onBeforeCompile(de,C),et=te.acquireProgram(de,ye),Pe.set(ye,et),Q.uniforms=de.uniforms;let Te=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=$.uniform),Cd(T,de),Q.needsLights=Vg(T),Q.lightsStateVersion=Se,Q.needsLights&&(Te.ambientLightColor.value=X.state.ambient,Te.lightProbe.value=X.state.probe,Te.sunLights.value=X.state.sun,Te.sunLightShadows.value=X.state.sunShadow,Te.directionalLights.value=X.state.directional,Te.directionalLightShadows.value=X.state.directionalShadow,Te.spotLights.value=X.state.spot,Te.spotLightShadows.value=X.state.spotShadow,Te.rectAreaLights.value=X.state.rectArea,Te.ltc_1.value=X.state.rectAreaLTC1,Te.ltc_2.value=X.state.rectAreaLTC2,Te.pointLights.value=X.state.point,Te.pointLightShadows.value=X.state.pointShadow,Te.hemisphereLights.value=X.state.hemi,Te.sunShadowMatrix.value=X.state.sunShadowMatrix,Te.sunShadowCascade.value=X.state.sunShadowCascade,Te.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Te.spotLightMatrix.value=X.state.spotLightMatrix,Te.spotLightMap.value=X.state.spotLightMap,Te.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.numLightProbeGrids=Td(_.state.lightProbeGridArray),Q.currentProgram=et,Q.uniformsList=null,et}function Og(T,U,j,Q,X){let me=Ue.get(T),Se=me.currentProgram.id+","+Q+","+X,de=me.programVariants.get(Se);return de===void 0?(de=ro(T,U,j),me.programVariants.set(Se,de)):(me.currentProgram=de,me.uniformsList=null,me.outputColorSpace=Q,me.toneMapping=X),de}function Ed(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ra.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Cd(T,U){let j=Ue.get(T);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Gg(T,U,j,Q,X){U.isScene!==!0&&(U=Sn),Ge.resetTextureUnits();let me=U.fog,Se=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?U.environment:null,de=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ze.workingColorSpace,ye=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Pe=R.get(Q.envMap||Se,ye),Ve=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Te=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,Wt=!!j.morphAttributes.color,St=Wi;Q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(St=C.toneMapping);let _t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tn=_t!==void 0?_t.length:0,Ee=Ue.get(Q),zn=_.state.lights;if(xt===!0&&(Mn===!0||T!==O)){let It=T===O&&Q.id===L;$.setState(Q,T,It)}let ht=!1,Ar=!1;Q.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==zn.state.version||X.isBatchedMesh&&Ee.batching===!1||!X.isBatchedMesh&&Ee.batching===!0||X.isBatchedMesh&&Ee.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ee.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ee.instancing===!1||!X.isInstancedMesh&&Ee.instancing===!0||X.isSkinnedMesh&&Ee.skinning===!1||!X.isSkinnedMesh&&Ee.skinning===!0||X.isInstancedMesh&&Ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ee.instancingMorph===!1&&X.morphTexture!==null||Ee.envMap!==Pe||Q.fog===!0&&Ee.fog!==me||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==$.numPlanes||Ee.numIntersection!==$.numIntersection)||Ee.vertexAlphas!==Ve||Ee.vertexTangents!==et||Ee.morphTargets!==Te||Ee.morphNormals!==tt||Ee.morphColors!==Wt||Ee.morphTargetsCount!==Tn||Ee.numLightProbeGrids!==Td(_.state.lightProbeGridArray)?ht=!0:(Ee.outputColorSpace!==de||Ee.toneMapping!==St)&&(Ar=!0):(ht=!0,Ee.__version=Q.version);let En=Ee.currentProgram;(ht===!0||Ar===!0)&&(En=Ar===!0?Og(Q,U,X,de,St):ro(Q,U,X),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,En,Ee));let Ul=!1,Bs=!1,fr=!1,at=En.getUniforms(),fn=Ee.uniforms;if(ue.useProgram(En.program)&&(Ul=!0,Bs=!0,fr=!0),Q.id!==L&&(L=Q.id,Bs=!0),Ul||O!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(N,"projectionMatrix",T.projectionMatrix),at.setValue(N,"viewMatrix",T.matrixWorldInverse);let on=at.map.cameraPosition;on!==void 0&&on.setValue(N,ri.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&at.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&at.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,Bs=!0,fr=!0)}if(Ee.needsLights&&(zn.state.sunShadowMap.length>0&&at.setValue(N,"sunShadowMap",zn.state.sunShadowMap,Ge),zn.state.directionalShadowMap.length>0&&at.setValue(N,"directionalShadowMap",zn.state.directionalShadowMap,Ge),zn.state.spotShadowMap.length>0&&at.setValue(N,"spotShadowMap",zn.state.spotShadowMap,Ge),zn.state.pointShadowMap.length>0&&at.setValue(N,"pointShadowMap",zn.state.pointShadowMap,Ge)),X.isSkinnedMesh){at.setOptional(N,X,"bindMatrix"),at.setOptional(N,X,"bindMatrixInverse");let It=X.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),at.setValue(N,"boneTexture",It.boneTexture,Ge))}X.isBatchedMesh&&(at.setOptional(N,X,"batchingTexture"),at.setValue(N,"batchingTexture",X._matricesTexture,Ge),at.setOptional(N,X,"batchingIdTexture"),at.setValue(N,"batchingIdTexture",X._indirectTexture,Ge),at.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&at.setValue(N,"batchingColorTexture",X._colorsTexture,Ge));let Ti=j.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ee.update(X,j,En),(Bs||Ee.receiveShadow!==X.receiveShadow)&&(Ee.receiveShadow=X.receiveShadow,at.setValue(N,"receiveShadow",X.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=zw()),Bs){if(at.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&Hg(fn,fr),me&&Q.fog===!0&&le.refreshFogUniforms(fn,me),le.refreshMaterialUniforms(fn,Q,fe,be,_.state.transmissionRenderTarget[T.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let It=x,on=0;for(let rs of _.state.lightProbeGridArray)rs.texture!==null&&(It.textures[on]=rs.texture,It.min[on]=rs.boundingBox.min,It.max[on]=rs.boundingBox.max,It.resolution[on]=rs.resolution,on++);for(let rs in It)It[rs].length=on;fn.probesSH.value=It.textures,fn.probesMin.value=It.min,fn.probesMax.value=It.max,fn.probesResolution.value=It.resolution}Ra.upload(N,Ed(Ee),fn,Ge)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ra.upload(N,Ed(Ee),fn,Ge),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&at.setValue(N,"center",X.center),at.setValue(N,"modelViewMatrix",X.modelViewMatrix),at.setValue(N,"normalMatrix",X.normalMatrix),at.setValue(N,"modelMatrix",X.matrixWorld),Q.uniformsGroups!==void 0){let It=Q.uniformsGroups;for(let on=0,rs=It.length;on<rs;on++){let Bd=It[on];Be.update(Bd,En),Be.bind(Bd,En)}}return En}function Hg(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Vg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,U,j){let Q=Ue.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=U,Ue.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let j=Ue.get(T);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,j=0){K=T,V=U,H=j;let Q=null,X=!1,me=!1;if(T){let de=Ue.get(T);if(de.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),W.copy(T.viewport),ne.copy(T.scissor),ge=T.scissorTest,ue.viewport(W),ue.scissor(ne),ue.setScissorTest(ge),L=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(de.__hasExternalTextures)Ge.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ve=T.depthTexture;if(de.__boundDepthTexture!==Ve){if(Ve!==null&&Ue.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);let Pe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?Q=Pe[U][j]:Q=Pe[U],X=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?Q=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?Q=Pe[j]:Q=Pe,W.copy(T.viewport),ne.copy(T.scissor),ge=T.scissorTest}else W.copy(Ce).multiplyScalar(fe).floor(),ne.copy(Ye).multiplyScalar(fe).floor(),ge=rt;if(j!==0&&(Q=F),ue.bindFramebuffer(N.FRAMEBUFFER,Q)&&ue.drawBuffers(T,Q),ue.viewport(W),ue.scissor(ne),ue.setScissorTest(ge),X){let de=Ue.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,j)}else if(me){let de=U;for(let ye=0;ye<T.textures.length;ye++){let Pe=Ue.get(T.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,j,de)}}else if(T!==null&&j!==0){let de=Ue.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,j)}L=-1};function Pd(T){let U=Ue.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ft.textureFormatReadable(T.format),U.__typeReadable=ft.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,j,Q,X,me,Se,de=0){if(!(T&&T.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye){ue.bindFramebuffer(N.FRAMEBUFFER,ye);try{let Pe=T.textures[de],Ve=Pe.format,et=Pe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Te=Pd(Pe);if(Te.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Q&&j>=0&&j<=T.height-X&&N.readPixels(U,j,Q,X,oe.convert(Ve),oe.convert(et),me)}finally{let Pe=K!==null?Ue.get(K).__webglFramebuffer:null;ue.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,U,j,Q,X,me,Se,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=T.width-Q&&j>=0&&j<=T.height-X){ue.bindFramebuffer(N.FRAMEBUFFER,ye);let Pe=T.textures[de],Ve=Pe.format,et=Pe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Te=Pd(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(U,j,Q,X,oe.convert(Ve),oe.convert(et),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Wt=K!==null?Ue.get(K).__webglFramebuffer:null;ue.bindFramebuffer(N.FRAMEBUFFER,Wt);let St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kp(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(tt),N.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(T.image.width*Q),me=Math.floor(T.image.height*Q),Se=U!==null?U.x:0,de=U!==null?U.y:0;Ge.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Se,de,X,me),ue.unbindTexture()},this.copyTextureToTexture=function(T,U,j=null,Q=null,X=0,me=0){let Se,de,ye,Pe,Ve,et,Te,tt,Wt,St=T.isCompressedTexture?T.mipmaps[me]:T.image;if(j!==null)Se=j.max.x-j.min.x,de=j.max.y-j.min.y,ye=j.isBox3?j.max.z-j.min.z:1,Pe=j.min.x,Ve=j.min.y,et=j.isBox3?j.min.z:0;else{let at=Math.pow(2,-X);Se=Math.floor(St.width*at),de=Math.floor(St.height*at),T.isDataArrayTexture?ye=St.depth:T.isData3DTexture?ye=Math.floor(St.depth*at):ye=1,Pe=0,Ve=0,et=0}Q!==null?(Te=Q.x,tt=Q.y,Wt=Q.z):(Te=0,tt=0,Wt=0);let _t=oe.convert(U.format),Tn=oe.convert(U.type),Ee;U.isData3DTexture?(Ge.setTexture3D(U,0),Ee=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Ee=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Ee=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let zn=ue.getParameter(N.UNPACK_ROW_LENGTH),ht=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),Ar=ue.getParameter(N.UNPACK_SKIP_PIXELS),En=ue.getParameter(N.UNPACK_SKIP_ROWS),Ul=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,et);let Bs=T.isDataArrayTexture||T.isData3DTexture,fr=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let at=Ue.get(T),fn=Ue.get(U),Ti=Ue.get(at.__renderTarget),It=Ue.get(fn.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let on=0;on<ye;on++)Bs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,X,et+on),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,me,Wt+on)),N.blitFramebuffer(Pe,Ve,Pe+Se,Ve+de,Te,tt,Te+Se,tt+de,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ue.has(T)){let at=Ue.get(T),fn=Ue.get(U);ue.bindFramebuffer(N.READ_FRAMEBUFFER,D),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let Ti=0;Ti<ye;Ti++)Bs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.__webglTexture,X,et+Ti):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,at.__webglTexture,X),fr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,me,Wt+Ti):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,me),X!==0?N.blitFramebuffer(Pe,Ve,Pe+Se,Ve+de,Te,tt,Te+Se,tt+de,N.COLOR_BUFFER_BIT,N.NEAREST):fr?N.copyTexSubImage3D(Ee,me,Te,tt,Wt+Ti,Pe,Ve,Se,de):N.copyTexSubImage2D(Ee,me,Te,tt,Pe,Ve,Se,de);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fr?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ee,me,Te,tt,Wt,Se,de,ye,_t,Tn,St.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,me,Te,tt,Wt,Se,de,ye,_t,St.data):N.texSubImage3D(Ee,me,Te,tt,Wt,Se,de,ye,_t,Tn,St):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,Te,tt,Se,de,_t,Tn,St.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,Te,tt,St.width,St.height,_t,St.data):N.texSubImage2D(N.TEXTURE_2D,me,Te,tt,Se,de,_t,Tn,St);ue.pixelStorei(N.UNPACK_ROW_LENGTH,zn),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,Ar),ue.pixelStorei(N.UNPACK_SKIP_ROWS,En),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,Ul),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){V=0,H=0,K=null,ue.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var pn={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Pt=z,Ai=Jt,Nw=vi,S={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Dt=.085,ou=pn.names,Ow=["index","middle","ring","pinky"],tn=i=>ou.indexOf(i),Qh=new Pt(1,0,0),Fm=new Pt(0,1,0),_s=new Pt(0,0,1),Fi=35*Math.PI/180,za={};for(let i in pn.kinds){let e=ou.map(t=>new Pt(...pn.kinds[i].bones[t]));za[i]={rest:e,LEN:{th:e[tn("thighL")].distanceTo(e[tn("shinL")]),sh:e[tn("shinL")].distanceTo(e[tn("footL")]),ua:e[tn("armL")].distanceTo(e[tn("foreL")]),fa:e[tn("foreL")].distanceTo(e[tn("handL")])}}}var rl=i=>za[i],xs=new Pt,il=new Pt,Gw=new Pt,Nh=new Pt,nu=new Pt,Ht=new Ai,In=new Ai,Fa=new Ai,Oh=new Nw,km=new ke;function Gh(i,e,t){Nh.copy(e).negate(),nu.crossVectors(Nh,t).normalize();let n=Gw.crossVectors(nu,Nh).normalize();return km.makeBasis(nu,Nh,n),i.setFromRotationMatrix(km)}var hn=()=>{let i=new Float32Array(S.N);return i[S.L]=.095,i[S.R]=-.095,i[S.L+1]=i[S.R+1]=Dt,i};function Wh(i="M"){return ou.map((e,t)=>{let n=new xa;return n.name=e,n.position.copy(za[i].rest[t]),n})}var Um=(i="M")=>za[i].rest.map(e=>new ke().makeTranslation(-e.x,-e.y,-e.z)),sl=new Ai,ys=new Ai,iu=new Ai,su=new Ai,Ia=new Pt,Hh=new Pt,Xs=new Pt,Vh=new Ai,wi=new Pt,ws=new Pt;function qh(i,e,t="M"){let{rest:n,LEN:s}=za[t];sl.setFromEuler(Oh.set(e[S.ppitch],e[S.pyaw],e[S.proll],"YXZ")),ys.setFromEuler(Oh.set(e[S.cpitch],e[S.cyaw],e[S.croll],"YXZ")),iu.slerpQuaternions(sl,ys,.5);let r=i[0];r.position.copy(n[0]).add(xs.set(e[S.px],e[S.py],e[S.pz])),r.quaternion.copy(sl);let a=i[1];a.position.copy(n[1]).sub(n[0]).applyQuaternion(sl).add(r.position),a.quaternion.copy(iu);let o=i[2];o.position.copy(n[2]).sub(n[1]).applyQuaternion(iu).add(a.position),o.quaternion.copy(ys),su.setFromEuler(Oh.set(e[S.hpitch],e[S.hyaw],0,"YXZ"));let c=i[3];c.position.copy(n[3]).sub(n[2]).applyQuaternion(ys).add(o.position),c.quaternion.slerpQuaternions(ys,su,.45);let l=i[4];l.position.copy(n[4]).sub(n[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(su);for(let h=0;h<2;h++){let u=h?-1:1,A=h?S.R:S.L,f=h?"R":"L",p=h?ka.R:ka.L;Ia.copy(n[p]).sub(n[0]).applyQuaternion(sl).add(r.position),Xs.set(e[A],e[A+1],e[A+2]),wi.subVectors(Xs,Ia);let m=wi.length(),g=(s.th+s.sh)*.9995;m>g&&(wi.multiplyScalar(g/m),Xs.copy(Ia).add(wi),m=g),wi.divideScalar(m);let d=u*e[A+6];ws.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(Ht.setFromAxisAngle(Fm,e[S.pyaw]*.6)),ws.addScaledVector(wi,-ws.dot(wi)),ws.lengthSq()<.02&&ws.set(0,wi.z>0?1:-1,0).addScaledVector(wi,-wi.y*(wi.z>0?1:-1)),ws.normalize();let y=(s.th*s.th+m*m-s.sh*s.sh)/(2*m),v=Math.sqrt(Math.max(0,s.th*s.th-y*y));Hh.copy(Ia).addScaledVector(wi,y).addScaledVector(ws,v);let x=i[p],M=i[p+1],_=i[p+2],b=i[p+3];x.position.copy(Ia),Gh(x.quaternion,xs.subVectors(Hh,Ia).normalize(),ws),M.position.copy(Hh),Gh(M.quaternion,xs.subVectors(Xs,Hh).normalize(),ws),Vh.setFromEuler(Oh.set(e[A+3],u*e[A+4],u*e[A+5],"YXZ")),_.position.copy(Xs),_.quaternion.copy(Vh),b.position.copy(n[p+3]).sub(n[p+2]).applyQuaternion(Vh).add(Xs);let E=Xs.y<.24&&e[A+3]>0?Math.min(e[A+3],.75)*Ih.smoothstep(.26-Xs.y,0,.08):0;b.quaternion.copy(Vh).multiply(Ht.setFromAxisAngle(Qh,-E));let B=h?S.AR:S.AL,C=h?ka.AR:ka.AL,P=i[C],I=i[C+1],F=i[C+2],D=cu[f],G=i[D.clav],V=Nm[f],H=Math.max(0,Math.max(e[B+1],Math.abs(e[B]))-1.1);if(G.position.copy(n[D.clav]).sub(n[2]).applyQuaternion(ys).add(o.position),G.quaternion.copy(ys).multiply(Ht.setFromAxisAngle(_s,u*Math.min(.32,H*.24))),P.position.copy(n[C]).sub(n[D.clav]).applyQuaternion(G.quaternion).add(G.position),In.setFromAxisAngle(_s,u*e[B+1]).multiply(Ht.setFromAxisAngle(Qh,-e[B])).multiply(Ht.setFromAxisAngle(Fm,-u*e[B+2])),Fa.copy(ys).multiply(In),P.quaternion.copy(Fa).multiply(V),xs.set(0,-s.ua,0).applyQuaternion(Fa).add(P.position),I.position.copy(xs),In.copy(Fa).multiply(Ht.setFromAxisAngle(Qh,-e[B+3])),I.quaternion.copy(In).multiply(V),F.position.set(0,-s.fa,0).applyQuaternion(In).add(I.position),F.quaternion.copy(I.quaternion),e[S.hold]>.001){let K=e[S.hold];il.set(e[S.hx]+u*e[S.spread],e[S.hy],e[S.hz]).sub(P.position);let L=il.length(),O=(s.ua+s.fa)*.995;L>O&&(il.multiplyScalar(O/L),L=O);let W=il.clone().divideScalar(L),ne=new Pt(u*.75,-.55,-.35).applyQuaternion(ys);ne.addScaledVector(W,-ne.dot(W)).normalize();let ge=(s.ua**2+L*L-s.fa**2)/(2*L),Y=Math.sqrt(Math.max(0,s.ua**2-ge*ge)),ie=P.position.clone().addScaledVector(W,ge).addScaledVector(ne,Y),ae=P.position.clone().add(il),be=ne.clone().negate(),fe=Gh(new Ai,ie.clone().sub(P.position).normalize(),be).multiply(Ht.setFromAxisAngle(_s,-u*Fi)),Fe=Gh(new Ai,ae.clone().sub(ie).normalize(),be).multiply(Ht.setFromAxisAngle(_s,-u*Fi));P.quaternion.slerp(fe,K),xs.set(u*Math.sin(Fi),-Math.cos(Fi),0).applyQuaternion(P.quaternion),I.position.copy(P.position).addScaledVector(xs,s.ua),I.quaternion.slerp(Fe,K),xs.set(u*Math.sin(Fi),-Math.cos(Fi),0).applyQuaternion(I.quaternion),F.position.copy(I.position).addScaledVector(xs,s.fa),F.quaternion.copy(I.quaternion)}}lu(i,t,e[S.hold])}function lu(i,e="M",t=0){let{rest:n}=za[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?ka.AR:ka.AL,c=i[o+1],l=i[o+2],h=cu[a];Ht.copy(c.quaternion).invert().multiply(l.quaternion);let u=ru[a],A=Ht.x*u.x+Ht.y*u.y+Ht.z*u.z;In.set(u.x*A,u.y*A,u.z*A,Ht.w),In.lengthSq()<1e-6?In.identity():In.normalize(),In.w<0&&In.set(-In.x,-In.y,-In.z,-In.w),Fa.identity().slerp(In,.62),i[h.fore2].position.copy(n[h.fore2]).sub(n[o+1]).applyQuaternion(c.quaternion).add(c.position),i[h.fore2].quaternion.copy(c.quaternion).multiply(Fa);let f=l.scale.x,p=zm.a*(1-t)+.12*t,m=zm.b*(1-t)+.16*t,g=.3,d=Math.min(1,Math.max(0,(p+m-.5)/2.4)),y=(v,x,M,_)=>{v.position.copy(n[x]).sub(n[_]).applyQuaternion(M.quaternion).multiplyScalar(f).add(M.position),v.scale.setScalar(f)};for(let v=0;v<4;v++){let x=h.f[v],M=i[x],_=i[x+1],b=i[x+2];y(M,x,l,o+2),M.quaternion.copy(l.quaternion).multiply(Ht.setFromAxisAngle(_s,-r*(p*(1+.05*v)))).multiply(Ht.setFromAxisAngle(Qh,(v-1.5)*.03*d)),y(_,x+1,M,x),_.quaternion.copy(M.quaternion).multiply(Ht.setFromAxisAngle(_s,-r*m*1.08)),y(b,x+2,_,x+1),b.quaternion.copy(_.quaternion).multiply(Ht.setFromAxisAngle(_s,-r*m*.78))}{let v=h.thumb,x=i[v],M=i[v+1],_=i[v+2],b=Math.max(0,g-.25);y(x,v,l,o+2),x.quaternion.copy(l.quaternion).multiply(Ht.setFromAxisAngle(ru[a],r*La.a*b)).multiply(Ht.setFromAxisAngle(_s,r*(La.b+(La.f-La.b)*d))),y(M,v+1,x,v),M.quaternion.copy(x.quaternion).multiply(Ht.setFromAxisAngle(au[a],r*(La.c*b+.62*d))),y(_,v+2,M,v+1),_.quaternion.copy(M.quaternion).multiply(Ht.setFromAxisAngle(au[a],r*(La.e*b*.5+.55*d)))}}}var O3=new Pt,G3=new Pt,H3=new Pt,V3=new Pt,Q3=new Pt,W3=new Pt,q3=new Pt,X3=new Pt,Y3=new Ai,j3=new Ai,cu={},Nm={},ru={},au={};for(let i of"LR"){let e=i==="L"?1:-1;cu[i]={clav:tn("clav"+i),fore2:tn("fore2"+i),f:Ow.map(t=>tn(t+"1"+i)),thumb:tn("thumb1"+i)},Nm[i]=new Ai().setFromAxisAngle(_s,-e*Fi),au[i]=new Pt(e*Math.cos(Fi),Math.sin(Fi),0),ru[i]=new Pt(e*Math.sin(Fi),-Math.cos(Fi),0)}var zm={a:.62,b:.72},La={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},ka={L:tn("thighL"),R:tn("thighR"),AL:tn("armL"),AR:tn("armR")},Om=tn("head"),J3=tn("handL"),K3=tn("handR");var{sin:Kn,cos:Au,abs:fu,min:uu,max:Xh,PI:fi,exp:eT,sign:tT,hypot:nT,atan2:iT}=Math,Ua=fi*2,zi=i=>uu(1,Xh(0,i)),Re=(i,e,t)=>(t=zi((t-i)/(e-i)),t*t*(3-2*t)),_e=(i,e,t)=>i+(e-i)*t,hu=fi/180,Ys=(i,e)=>{let t=(e-i)%Ua;return t>fi&&(t-=Ua),t<-fi&&(t+=Ua),t},js=(i,e,t,n)=>{for(let s=0;s<S.N;s++)i[s]=e[s]+(t[s]-e[s])*n;return i};function lt(i,e){if(e<=i[0][0])return i[0][1];let t=i.length;if(e>=i[t-1][0])return i[t-1][1];let n=0;for(;e>i[n+1][0];)n++;let[s,r]=i[n],[a,o]=i[n+1],c=a-s,l=(e-s)/c,h=n?(o-i[n-1][1])/(a-i[n-1][0])*c:0,u=n<t-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*o-2*h-u+l*(2*r-2*o+h+u)))}function mn(i,e,t=0,n=0){let s=Kn(e*2.1+t*3);i.set(hn());let r=.03+n*.05;i[S.py]=-.035-n*.13+s*.004,i[S.px]=Kn(e*.9+t)*.012,i[S.cpitch]=.05+n*.42+s*.012,i[S.ppitch]=n*.22,i[S.hpitch]=-n*.05,i[S.pz]=-n*.05;for(let[a,o]of[[S.L,1],[S.R,-1]])i[a]=o*(.105+r),i[a+1]=Dt,i[a+2]=o*.03,i[a+4]=.22,i[a+6]=.2;for(let a of[S.AL,S.AR])i[a]=.12+n*.55+s*.02,i[a+1]=.16+n*.42,i[a+3]=.35+n*.55,i[a+2]=.3;return i}var Gm=[0,0],ki={y:0,d:0,t:0};function Hw(i,e,t,n,s){if(i<e){let r=i/e;ki.d=_e(t,-t,r);let a=Re(.62,1,r);ki.y=Dt+a*(.055+.045*s),ki.t=a*(.75+.25*s)-Re(.22,0,r)*(.28-.1*s)}else{let r=(i-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;ki.d=_e(-t,t*(1+.12*s*(1-r)),a);let o=Kn(fi*uu(1,r*1.18))*(1-r*.35);ki.y=Dt+.1*(1-Re(0,.25,r))*1+n*o,ki.t=_e(1,-.28,Re(.1,.75,r))+s*.55*o*(1-r)}}function du(i,e,t,n,s,r={}){let a=Re(1.2,5.2,e),o=.42+.17*e,c=_e(.6,.36,Re(.5,5,e)),l=o*c,h=_e(.07,.36,a);i.set(hn());let u=Au(Ua*2*s),A=r.low||0,f=0;for(let[m,g]of[[S.L,1],[S.R,-1]]){let d=(s+f++*.5)%1;Hw(d,c,l,h,a);let y=_e(.095,.052,a)+fu(t)*.05;i[m]=g*y+t*ki.d,i[m+2]=n*ki.d+.02*a,i[m+1]=ki.y,i[m+3]=ki.t*n,i[m+4]=.1,i[m+6]=.06,Gm[f-1]=ki.d/l}let p=Gm[0];i[S.py]=-.04-.035*a+.024*a*-u*-1+.008*u-A*.08,i[S.pz]=-.02*a,i[S.pyaw]=-p*.17*a*n,i[S.ppitch]=.1*a,i[S.proll]=.05*a*Kn(Ua*s+.6),i[S.cpitch]=_e(.05,.27,a)*Xh(.25,n)+A*.25,i[S.cyaw]=p*.24*(.3+.7*a)*n,i[S.croll]=-i[S.proll]*.7,i[S.hpitch]=.02,i[S.hyaw]=0;for(let[m,g]of[[S.AL,-1],[S.AR,1]]){let d=g*p;i[m]=.12*a+d*_e(.28,.92,a),i[m+1]=_e(.14,.2,a)+(d<0?.1*a:0),i[m+3]=_e(.35,1.55,a)+(d>0?.25*a:-.15*a),i[m+2]=.35*a+(d>0?.35*a:0)}return i}var pu=i=>i/(2*(.42+.17*i)),Yi={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},Pr={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function Vw(i,e,t){let n=Yi[e.style],s=e.foot,r=s>0?S.L:S.R,a=s>0?S.R:S.L,o=s>0?S.AR:S.AL,c=s>0?S.AL:S.AR,l=t/n,h=e.pow??.8,u=Kn(e.dir),A=Au(e.dir),f=A,p=-u,m=(G,V)=>[e.bx+u*G+f*V,e.bz+A*G+p*V],g=e.style,d=g==="curl"?1:g==="pass"?1.25:0,y=m(-.03,-s*.21);i[a]=y[0],i[a+2]=y[1]-(e.slip||0),i[a+1]=Dt+.05*(1-Re(.1,.5,l))+(l>1.5?.05*Re(1.5,2,l)*h:0),i[a+3]=-.18*(1-Re(.2,.55,l))+.5*Re(1.35,2,l)*h,i[a+4]=-s*-e.dir*1+0,i[a+6]=.1;let v,x,M,_,b,E=0;g==="pass"?(v=lt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),x=lt([[0,s*.06],[1,0],[2.9,s*.1]],l),M=lt([[0,Dt],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Dt]],l),_=-.12,b=Re(.2,.8,l)*(1-Re(1.8,2.8,l))*78*hu):g==="curl"?(v=lt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),x=lt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),M=lt([[0,Dt],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Dt]],l),_=lt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),b=Re(.3,.9,l)*(1-Re(1.3,2.4,l))*52*hu,E=-.18*Re(.6,1,l)*(1-Re(1.3,2,l))):g==="chip"?(v=lt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),x=0,M=lt([[0,Dt],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Dt]],l),_=lt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),b=.12):(v=lt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),x=lt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),M=lt([[0,Dt],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Dt]],l),_=lt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),b=Re(.4,.9,l)*(1-Re(1.2,2,l))*.24);let B=m(v,x);i[r]=B[0],i[r+2]=B[1],i[r+1]=Xh(Dt*.8,M),i[r+3]=_,i[r+4]=b+s*e.dir,i[r+5]=E,i[r+6]=b*.62+.12*Re(.2,.6,l)*(1-Re(.9,1.2,l));let C=g==="pass"?.45:g==="chip"?.6:1,P=lt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*C;i[S.pyaw]=e.dir*.8-s*-1*P*-1,i[S.cyaw]=e.dir*.7+s*lt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*C*1;let I=y[0]*.62,F=y[1]*.55;i[S.px]=_e(i[S.px],I,Re(0,.6,l)*(1-Re(2,3,l))),i[S.pz]=_e(i[S.pz],F-.13*Re(.1,.6,l)*C+.12*Re(1,1.7,l)*C,Re(0,.6,l)*(1-Re(2.2,3,l))),i[S.py]=-.075-.03*Re(0,.7,l)*(1-Re(1,1.6,l))+.03*Re(1.1,1.8,l)*(1-Re(2,2.8,l))*h,i[S.ppitch]=lt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*C],[3,.03]],l),i[S.proll]=s*lt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*C*(g==="curl"?1.35:1),i[S.cpitch]=lt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*Re(.6,1.2,l):0),i[S.croll]=s*lt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*C*(g==="curl"?1.5:1),i[S.hyaw]=e.dir*.5*Re(1.2,1.9,l),i[S.hpitch]=.42*Re(.1,.5,l)*(1-Re(1.25,1.7,l));let D=C;return i[o]=lt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[o+1]=lt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*D+(1-D)*.4,i[o+3]=lt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[o+2]=0,i[c]=lt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*D,i[c+1]=lt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*D,i[c+3]=.55,i[c+2]=0,i}var Hm=.34;function mu(i,e,t){let n=e.dir<0?-1:1,s=fu(e.dir),r=Re(0,.16,t),a=Re(.12,.36,t),o=Re(.42,.66,t),c=Re(1.25,1.8,t),l=s*(72+14*o)*hu*a*(1-c);mn(i,t,0,.9*(1-c));let h=e.high*.62*Kn(fi*zi((t-.12)/.62))*s+(1-s)*e.high*.35*Kn(fi*zi((t-.1)/.6)),u=s*(1-c);i[S.rroll]=-n*l,i[S.ry]=h+u*_e(0,.115,a)*1;let A=n>0?S.L:S.R,f=n>0?S.R:S.L;return i[S.py]=_e(i[S.py],-.05,a*u)-.08*r*(1-a),i[A+1]=_e(i[A+1],.16,a*u),i[A+2]=_e(i[A+2],-.18,a*u),i[A+3]=_e(0,.7,a*u),i[f+1]=_e(i[f+1],.34,a*u),i[f]=_e(i[f],n*-.12,a*u),i[f+2]=_e(i[f+2],.1,a*u),i[f+3]=_e(0,.5,a*u),i[S.cpitch]=_e(i[S.cpitch],.12,a),i[S.croll]=-n*.22*a*u,i[S.hpitch]=0,i[S.hold]=Re(.06,.28,t)*(1-c),i[S.hx]=_e(0,n*.05,s*a),i[S.hy]=_e(.95+e.high*.75,1.72,s*a),i[S.hz]=_e(.36,.2,a),i[S.spread]=.1,i}function gu(i,e=1){return i[S.hold]=e,i[S.hx]=0,i[S.hy]=1.02,i[S.hz]=.27,i[S.spread]=.105,i[S.cpitch]=Xh(i[S.cpitch],.1),i}function bu(i,e){let t=e/.5;return mn(i,e),i[S.AR]=lt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),t),i[S.AR]=lt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),i[S.AR+3]=lt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),i[S.AR+1]=.25,i[S.AL]=lt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),i[S.cyaw]=lt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),i[S.cpitch]=lt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),i[S.L+2]=.18,i[S.R+2]=-.16,i}function vu(i,e,t){let n=Re(0,.16,t),s=Re(.55,.95,t),r=n*(1-s),a=e.foot||1,o=a>0?S.L:S.R,c=a>0?S.R:S.L;return mn(i,t),i[S.py]=_e(i[S.py],-.6,r),i[S.pz]=-.28*r,i[S.ppitch]=-.85*r,i[S.cpitch]=_e(.05,-.52,r),i[S.hpitch]=.1,i[S.proll]=a*.25*r,i[o]=_e(i[o],a*.04,r),i[o+1]=_e(Dt,.13,r),i[o+2]=_e(0,.52,r),i[o+3]=_e(0,-.5,r),i[c]=_e(i[c],-a*.12,r),i[c+1]=_e(Dt,.1,r),i[c+2]=_e(0,.1,r),i[c+3]=_e(0,.5,r),i[c+6]=.9*r,i[S.AL]=_e(.1,-.7,r),i[S.AR]=_e(.1,-.7,r),i[S.AL+1]=i[S.AR+1]=_e(.2,.85,r),i[S.AL+3]=i[S.AR+3]=.35,i}function al(i,e,t){let n=Re(0,.1,t)*(1-Re(.22,.42,t)),s=e.foot>0?S.L:S.R;return i[s]=_e(i[s],e.bx,n),i[s+2]=_e(i[s+2],uu(.55,e.bz),n),i[s+1]=_e(i[s+1],.12,n),i[s+3]=_e(i[s+3],-.1,n),i[S.py]-=.1*n,i[S.pz]+=.1*n,i[S.cpitch]+=.2*n,i[S.AL+1]+=.5*n,i[S.AR+1]+=.5*n,i}function xu(i,e){let t=Kn(fi*zi(e/.75));return i[S.cpitch]+=.7*t,i[S.py]-=.1*t,i[S.AL]+=1.1*t,i[S.AR]+=.9*t,i[S.AL+1]+=.7*t,i[S.AR+1]+=.8*t,i[S.hpitch]+=.2*t,i}function yu(i,e,t){let n=zi(e/.42),s=Kn(fi*n),r=t>0?S.L:S.R,a=-fi*.75+n*Ua*.8;return i[r]=_e(i[r],t*(.02+.22*Au(a+fi*.5)),s),i[r+2]=_e(i[r+2],.36+.17*Kn(a+fi*.5),s),i[r+1]=_e(i[r+1],.27,s),i[r+3]=_e(i[r+3],.3,s),i[S.pyaw]+=-t*.35*s,i[S.cyaw]+=t*.45*s,i[S.croll]+=-t*.2*s,i[S.px]+=t*.06*s,i[S.py]-=.04*s,i[S.AL+1]+=.6*s,i[S.AR+1]+=.6*s,i}function wu(i,e,t,n=0){let s=t+n*.17;if(e==="jump"){let r=s*1.25%1,a=Kn(fi*zi((r-.22)/.6));mn(i,t);let o=Re(0,.18,r)*(1-Re(.2,.3,r))+Re(.82,.9,r)*(1-Re(.92,1,r));i[S.ry]=.34*a,i[S.py]-=.13*o;for(let l of[S.L,S.R])i[l+3]=.8*a,i[l+1]=Dt+.05*a,i[l+2]=-.14*a;let c=Re(.12,.3,r)*(1-Re(.85,1,r));i[S.AL]=_e(1.2,2.9,c),i[S.AR]=_e(1.2,2.9,c),i[S.AL+1]=i[S.AR+1]=.32,i[S.AL+3]=i[S.AR+3]=_e(1.3,.35,c),i[S.hpitch]=-.25*a,i[S.cpitch]=-.1*a}else if(e==="slide"){let r=Re(0,.3,t);mn(i,t),i[S.py]=_e(-.035,-.4,r),i[S.ppitch]=-.22*r,i[S.cpitch]=-.42*r,i[S.hpitch]=-.35*r;for(let[o,c]of[[S.L,1],[S.R,-1]])i[o]=c*_e(.1,.16,r),i[o+2]=_e(0,-.38,r),i[o+1]=_e(Dt,.07,r),i[o+3]=1.45*r,i[o+6]=.25;let a=Kn(t*9)*.08;i[S.AL]=i[S.AR]=_e(.2,.55+a,r),i[S.AL+1]=i[S.AR+1]=_e(.2,1.75+a,r),i[S.AL+3]=i[S.AR+3]=_e(.4,.35,r)}else if(e==="pump"){mn(i,t);let r=fu(Kn(s*5));i[S.py]-=.03*r,i[S.AR]=_e(1.9,2.6,r),i[S.AR+1]=.2,i[S.AR+3]=_e(1.7,1,r),i[S.AL]=.5,i[S.AL+3]=1.4,i[S.AL+1]=.3,i[S.cyaw]=-.25,i[S.hpitch]=-.15,i[S.croll]=.08*Kn(s*5)}else e==="sad"&&(mn(i,t),i[S.cpitch]=.22,i[S.hpitch]=.55,i[S.AL]=i[S.AR]=.5,i[S.AL+1]=i[S.AR+1]=.62,i[S.AL+3]=i[S.AR+3]=1.75,i[S.AL+2]=i[S.AR+2]=.9);return i}var{sin:rT,cos:aT,abs:oT,min:lT,max:cT,hypot:hT,atan2:AT,PI:fT,sign:uT,sqrt:dT,exp:pT}=Math,Vt=8,bt=14,Vm=(i,e)=>{Vt=i,bt=e},ji=2.05,Hn=2,Qm=4,Wm=(i,e)=>{ji=i,Hn=e},Yh=.115;var Js=1.05;var Zn=1.15;var Qw=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],qm=(i,e)=>{Qm=i,Qw=e};Vm(11,17);Wm(2.5,2.1);qm(5,[[0,-4.4],[4.8,2.4],[-4.8,2.4],[.8,-1.4]]);var Na={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ww=new yr(-1,1,1,-1,0,1),_u=class extends st{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},qw=new _u,Ks=class{constructor(e){this._mesh=new Qe(qw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ww)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var jh=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vs.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ll=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jh=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jh(Na),this.copyPass.material.blending=ps,this.timer=new Uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ll!==void 0&&(a instanceof ll?n=!0:a instanceof Jh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zh=class extends ui{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new we}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Xm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Oa=class i extends ui{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nt(r,a,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Nt(r,a,{type:Zt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let A=new Nt(r,a,{type:Zt,depthBuffer:!1});A.texture.name="UnrealBloomPass.v"+h,A.texture.generateMipmaps=!1,this.renderTargetsVertical.push(A),r=Math.round(r/2),a=Math.round(a/2)}let o=Xm;this.highPassUniforms=vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vs.clone(Na.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,premultipliedAlpha:!0,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new Lt,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new At({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Oa.BlurDirectionX=new Me(1,0);Oa.BlurDirectionY=new Me(0,1);var cl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $h=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=vs.clone(cl.uniforms),this.material=new Ma({name:cl.name,uniforms:this.uniforms,vertexShader:cl.vertexShader,fragmentShader:cl.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===No?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ji={},Km={},Br={},Ym=Promise.resolve(),Mu=i=>pn.names.indexOf(i);function Zm(i){for(let[e,t]of Object.entries(pn.meshes)){let n=new st,s=new Int16Array(i,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;n.setAttribute("position",new He(r,3)),n.setAttribute("normal",new Yn(new li(new Int8Array(i,t.nrm,t.n*4),4),3,0,!0)),n.setAttribute("za",new He(new Uint8Array(i,t.za,t.n*2),2)),n.setAttribute("skinIndex",new He(new Uint8Array(i,t.si,t.n*4),4)),n.setAttribute("skinWeight",new He(new Uint8Array(i,t.sw,t.n*4),4,!0)),t.uv!==void 0&&n.setAttribute("uv",new He(new Uint16Array(i,t.uv,t.n*2),2,!0)),n.setIndex(new He(new Uint16Array(i,t.idx,t.t*3),1)),n.boundingSphere=new On(new z(0,.8,0),2.2),Ji[e]=n;let a=pn.lod[e];if(a)for(let o in a)Km[e+o]=new He(new Uint16Array(i,a[o][0],a[o][1]*3),1)}return Ym=Promise.all(Object.entries(pn.tex).map(([e,[t,n]])=>{let s=Br[e]=new Xt,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Bn,/^(nrm|hn)/.test(e)||(s.colorSpace=Rt),s.minFilter=Gn,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(i,t,n)],{type:"image/webp"}))})})),Ym}var Xw=(i,e,t)=>{let n=Km[e+t];if(!n)return i;let s="_"+t;if(i[s])return i[s];let r=new st;for(let a in i.attributes)r.setAttribute(a,i.attributes[a]);return r.setIndex(n),r.boundingSphere=i.boundingSphere,i[s]=r};var $m=i=>Ji[i],{exp:Yw,abs:Tu,atan2:jw,cos:Jw,sin:Kw,max:e0,min:Zw,hypot:Al}=Math,Vn=(i,e,t)=>(t=Zw(1,e0(0,(t-i)/(e-i))),t*t*(3-2*t)),di=(i,e)=>Yw(-i*i/(e*e)),Su={},t0={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function $w(i,e,t,n){let s=pn.kinds[i],[r,a,o]=s.eye,c=t0[i],l=t[n],h=t[n+1],u=t[n+2],A=Tu(l),f=l<0?-1:1,p=Vn(-.03,.03,u-o+.06),m=l,g=h,d=u,y=Vn(a-.16,a-.1,h);if(e.jaw){let v=y*Vn(a-.02,a-.075,h)*Vn(a-.135,a-.1,h);m+=f*v*e.jaw*.01*Vn(0,.03,A)}if(e.wide&&(m+=l*y*e.wide*.07),e.chin){let v=di(h-(a-.112),.026)*di(l,.034)*Vn(o-.06,o-.01,u);g-=v*e.chin*.008,d+=v*e.chin*.004}if(e.nose){let v=di(h-(a+c.ny),.018)*di(l,.02)*Vn(o+.004,o+.018,u);m+=l*v*e.nose*.38,d+=v*e.nose*.004}if(e.tip){let v=di(h-(a+c.ny+.004),.012)*di(l,.013)*Vn(o+.01,o+.024,u);g+=v*e.tip*.005}if(e.lips){let v=h-(a+c.my),x=di(v,.012)*di(l,.026)*Vn(o-.01,o+.005,u);d+=x*e.lips*.004,g+=v*x*e.lips*.35}if(e.cheek){let v=di(h-(a-.03),.026)*di(A-.045,.022)*Vn(o-.05,o-.01,u);m+=f*v*e.cheek*.005,d+=v*e.cheek*.004}if(e.eye){let v=A-r,x=h-a,M=Al(v,x),_=di(M,.026)*Vn(o-.03,o,u);m+=f*v*_*e.eye*.26,g+=x*_*e.eye*.3}t[n]=m,t[n+1]=g,t[n+2]=d}function eA(i,e,t){let n=i+JSON.stringify(t||0);if(Su[n])return Su[n];let s=Ji[i].clone(),r=s.attributes.position=new He(new Float32Array(Ji[i].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)$w(e,t,a,c*3);if(i.startsWith("skin")||i.startsWith("brows")){let c=pn.kinds[e],[l,h,u]=c.eye,A=c.r,f=t0[e],p=new Float32Array(o*3),m=new Float32Array(o*3),g=.5,d=-.42;for(let y=0;y<o;y++){let v=y*3,x=a[v],M=a[v+1],_=a[v+2];if(M<h-.13||i[0]==="b"&&M>h+(e==="M"?.011:.0175))continue;let b=x<0?-1:1,E=Tu(x),B=(E-l)/A,C=M-h,P=_-u,I=Al(C,P),F=Al(E-l,C,P)/A;if(F<1.7&&P>-.2*A&&Tu(B)<1.25){let V=jw(C,P),H=e0(0,1-B*B*.62),K=g*H+.02,L=V>d*H-.02?1-Vn(K+.05,K+.62,V):0,O=V>K-.4?1:0,W=V-L*O*(K-d*H)*Vn(1.7,1.25,F);L*O>0&&(p[v+1]=I*Kw(W)-C,p[v+2]=I*Jw(W)-P+L*.0012)}let D=di(Al(E-f.mx-.003,(M-h-f.my)*1.1),.017)*Vn(u-.035,u-.005,_);m[v]=b*D*.0062,m[v+1]=D*.0075,m[v+2]=-D*.0028;let G=di(Al(E-.04,M-h+.04),.022)*Vn(u-.05,u-.01,_);m[v+1]+=G*.003,m[v+2]+=G*.0022}s.setAttribute("dB",new He(p,3)),s.setAttribute("dS",new He(m,3))}return Su[n]=s}var jm="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",e2="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function hl(i,e,t,n,s,r){let a=new Gt({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=i,a.onBeforeCompile=o=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${jm} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${n}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${jm} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+e2).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}var t2=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,n2=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,i2="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",s2="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",r2="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function a2(i){let t=i.tex||1,n=document.createElement("canvas");n.width=512*2*t,n.height=512*t;let s=n.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(i.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,u]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-h:h,u);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,i.a),h.addColorStop(1,i.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let o=String(i.number),c=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),i.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Vi(n);return r.colorSpace=Rt,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var Jm={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},o2=i=>{let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%9973;return e};function l2(i){if(i.kind)return i;let e=i.girl?"F":"M",t=o2((i.name||"")+(i.head||"")+i.skin+i.hairColor+(i.name?"":i.number||"")),n={},[s,r]=(i.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=Jm[s]||{};if(r){let[h,u]=r.split("*"),A=Jm[h]||{},f=+u||.5;for(let p of new Set([...Object.keys(a),...Object.keys(A)]))n[p]=(a[p]||0)*(1-f)+(A[p]||0)*f}else n={...a};let o=i.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[i.hair]||"long":{short:i.head==="kian"&&/e3ae85/i.test(i.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[i.hair]||"parted",c=new we(i.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...i,skin:c,kind:e,hair:o,face:Object.keys(n).length?n:null,beard:i.beard??(e==="M"&&!!i.name&&!i.hero&&t%7===3),headS:1.08}}var c2={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},tA=class{constructor(e){this.look=e;let t=l2(e),n=this.kind=t.kind,s=rl(n),r=(d,y)=>({value:new we(d||y)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[Mu("armL")].x},cuff:{value:n==="M"?.118:.103},arm0:{value:s.rest[Mu("armL")]},hand0:{value:s.rest[Mu("handL")]},eyeY:{value:pn.kinds[n].eye[1]-(n==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:a2(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Me}};this.bones=Wh(n),this.group=new Ut,this.tilt=new Ut,this.group.add(this.tilt),this.skel=new Co(this.bones,Um(n));for(let d of this.bones)this.tilt.add(d);let l=hl(c,"skin",{map:Br["skin"+n],normalMap:Br["nrm"+n],normalScale:new Me(.9,.9)},"transformed+=dB*blink+dS*smile;",t2),h=hl(c,"cloth",{},"",n2),u=d=>hl(c,"hair",{map:Br["hair"+d],normalMap:Br["hn"+d],side:d===2?Tt:Qi},"",i2),A=hl(c,"brow",{map:Br.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",s2),f=hl(c,"eye",{map:Br.eye},"",r2);this.mats=[l,h,A,f],this.parts=[];let p=(d,y,v,x)=>{let M=new Eo(y,v);return M.bind(this.skel,new ke),M.frustumCulled=!1,M.castShadow=!!x,M.receiveShadow=!x,this.tilt.add(M),x||this.parts.push([M,y,d]),M};if(this.body=p("skin"+n,eA("skin"+n,n,o),l),this.eyes=p("eyes"+n,eA("eyes"+n,n,o),f),this.brows=p("brows"+n,eA("brows"+n,n,o),A),p("kit"+n,Ji["kit"+n],h),a!=="none"){let d=u(c2[a]),y=`hair${n}_${a}`;this.mats.push(d),this.hair=p(y,Ji[y],d)}if(t.beard){let d=u(1);this.mats.push(d),p("beardM",eA("beardM",n,o),d)}t.band&&p("",Ji[`band${n}_${a}`]||Ji[`band${n}_buzz`],h);let m=new Lt({colorWrite:!1,depthWrite:!1});this.shadow=p("",Ji["low"+n],m,!0),this.mats.push(m),this.mat=l;let g=l.dispose.bind(l);l.dispose=()=>{g();for(let d of this.mats)d!==l&&d.dispose()},this.headS=t.headS||1,this.pose=hn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let n=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=n&&a?Xw(r,a,n):r;this.brows.visible=t>0,this.shadow.geometry=Ji[(t?"low":"tiny")+this.kind]}set(e,t,n,s){this.pose=e,this.group.position.set(t,0,n),this.group.rotation.y=s,this.tilt.position.y=e[S.ry],this.tilt.rotation.set(e[S.rpitch],0,e[S.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),qh(this.bones,e,this.kind),this.bones[Om].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let n=this.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};function gn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new st;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],A=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),A++}if(A!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let A=0;A<i.length;++A){let f=i[A].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[A].attributes.position.count}c.setIndex(u)}for(let h in r){let u=n0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let A=0;A<u;++A){let f=[];for(let m=0;m<a[h].length;++m)f.push(a[h][m][A]);let p=n0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function n0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new He(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let A=0,f=h.count;A<f;A++)for(let p=0;p<t;p++){let m=h.getComponent(A,p);o.setComponent(A+u,p,m)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ms=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Vi(s);return n&&(r.colorSpace=Rt),r.anisotropy=8,r};function fl(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var h2="Lilita One, Arial Black, sans-serif";var A2=()=>Ms(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function Eu(i,e){return Ms(2048,128,(t,n,s)=>{let r=0;i.forEach((a,o)=>{let c=n/i.length;t.fillStyle=e[o%e.length][0],t.fillRect(r,0,c+1,s),t.fillStyle=e[o%e.length][1],t.font="400 84px "+h2,t.textAlign="center",t.textBaseline="middle",t.fillText(a,r+c/2,s/2+4,c-30),r+=c}),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,0,n,10)})}var i0="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function f2(i){let e=$m("crowd"),t=e.attributes.position.count,n=Wh("C");qh(n,i,"C");for(let p of n)p.updateMatrix();let s=pn.names.map(p=>new z(...pn.kinds.C.bones[p])),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),c=new z,l=new z,h=new z,u=new z,A=new z;for(let p=0;p<t;p++){c.fromBufferAttribute(e.attributes.position,p),u.fromBufferAttribute(e.attributes.normal,p),h.set(0,0,0),A.set(0,0,0);for(let m=0;m<4;m++){let g=e.attributes.skinWeight.getComponent(p,m);if(!g)continue;let d=e.attributes.skinIndex.getComponent(p,m);l.copy(c).sub(s[d]).applyMatrix4(n[d].matrix),h.addScaledVector(l,g),l.copy(u).applyQuaternion(n[d].quaternion),A.addScaledVector(l,g)}h.toArray(r,p*3),A.normalize().toArray(a,p*3),o[p]=e.attributes.za.getX(p)}let f=new st;return f.setAttribute("position",new He(r,3)),f.setAttribute("normal",new He(a,3)),f.setAttribute("zone",new He(o,1)),f.setIndex(e.index),f}function s0(i,e,t){let n=fl(3),s=new Ut,r=t?t.slice():[];if(!t){let A=(f,p)=>{for(let m=0;m<f;m++)n()<.9&&r.push(p(m))};for(let f=0;f<3;f++)for(let p of[-1,1])A(26,m=>[p*(Vt+1.5+f*.95),.35+f*.5,-bt+1+m*1.07+(n()-.5)*.4,-p*Math.PI/2]);for(let f=0;f<3;f++)A(18,p=>[-Vt+.5+p*.93+(n()-.5)*.3,.35+f*.5,bt+2.6+f*.95,Math.PI])}for(let A=r.length-1;A>0;A--){let f=n()*(A+1)|0;[r[A],r[f]]=[r[f],r[A]]}r.length=Math.min(r.length,e);let a=[0,1,2].map(A=>{let f=hn();return f[S.py]=-.02,A===0&&(f[S.AL]=f[S.AR]=2.7,f[S.AL+1]=f[S.AR+1]=.35,f[S.AL+3]=f[S.AR+3]=.4),A===1&&(f[S.AL]=f[S.AR]=1,f[S.AL+3]=f[S.AR+3]=1.2,f[S.AL+2]=f[S.AR+2]=.7),A===2&&(f[S.AL]=.2,f[S.AR]=2.6,f[S.AR+1]=.3,f[S.AR+3]=.5,f[S.AL+3]=1),f2(f)}),o=new vr;o.onBeforeCompile=A=>{A.uniforms.uT=i.time,A.uniforms.uH=i.hype,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],h=["#1a2140","#3a2f55","#20303c","#4a3030"],u=new we;for(let A=0;A<3;A++){let f=r.filter((y,v)=>v%3===A),p=new Po(a[A],o,f.length),m=[new Float32Array(f.length*3),new Float32Array(f.length*3),new Float32Array(f.length*3)],g=new Float32Array(f.length),d=new Ot;f.forEach((y,v)=>{d.position.set(y[0],y[1],y[2]),d.rotation.y=y[3]+(n()-.5)*.6,d.scale.setScalar(.92+n()*.2),d.updateMatrix(),p.setMatrixAt(v,d.matrix),u.set(c[n()*c.length|0]).toArray(m[0],v*3),u.set(l[n()*l.length|0]).toArray(m[1],v*3),u.set(h[n()*h.length|0]).toArray(m[2],v*3),g[v]=n()}),p.geometry.setAttribute("iA",new dn(m[0],3)),p.geometry.setAttribute("iB",new dn(m[1],3)),p.geometry.setAttribute("iC",new dn(m[2],3)),p.geometry.setAttribute("iP",new dn(g,1)),p.frustumCulled=!1,s.add(p)}return s}function Cu(i,e){let t=r=>new Gt(r),n=[],s=A2();s.wrapS=s.wrapT=Bn;for(let r of[1,-1]){let a=[];for(let p of[-ji,ji]){let m=new jn(.06,.06,Hn,14);m.translate(p,Hn/2,0),a.push(m);let g=new jn(.03,.03,Zn,8);g.rotateX(Math.PI/2),g.translate(p,.03,r*Zn/2),a.push(g);let d=new jn(.03,.03,Hn,8);d.translate(p,Hn/2,r*Zn),a.push(d)}let o=new jn(.06,.06,ji*2+.12,14);o.rotateZ(Math.PI/2),o.translate(0,Hn,0),a.push(o);let c=e(gn(a),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*bt;let l={hit:{value:new z(0,1,0)},amp:{value:0},ht:{value:9}},h=(p,m,g,d)=>{let y=new gt(p,m,Math.ceil(p*6),Math.ceil(m*6)),v=y.attributes.uv;for(let x=0;x<v.count;x++)v.setXY(x,v.getX(x)*p/.13,v.getY(x)*m/.13);return y},u=gn([h(ji*2,Hn).translate(0,Hn/2,r*Zn),h(Zn,Hn).rotateY(Math.PI/2).translate(ji,Hn/2,r*Zn/2),h(Zn,Hn).rotateY(Math.PI/2).translate(-ji,Hn/2,r*Zn/2),h(ji*2,Zn).rotateX(Math.PI/2).translate(0,Hn,r*Zn/2)]),A=new Lt({map:s,transparent:!0,side:Tt,opacity:.72,depthWrite:!1});A.onBeforeCompile=p=>{Object.assign(p.uniforms,l),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let f=new Qe(u,A);f.position.z=r*bt,f.renderOrder=4,i.add(f),n.push({k:r,u:l})}return n}function r0(i){let e=(1+Math.sqrt(5))/2,t=new Gt({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new Qe(new xi(i,32,22),t);return n.castShadow=!0,n}function a0(){let e=new st,t=new Float32Array(156),n=new Float32Array(52),s=[];for(let u=0;u<25;u++)s.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);e.setIndex(s),e.setAttribute("position",new He(t,3)),e.setAttribute("al",new He(n,1)),e.setAttribute("sd",new He(new Float32Array(52).map((u,A)=>A%2?1:-1),1));let r=new At({transparent:!0,depthWrite:!1,side:Tt,blending:yi,uniforms:{c:{value:new we("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),a=new Qe(e,r);a.frustumCulled=!1,a.renderOrder=5;let o=[],c=new z,l=new z,h=new z;return a.push=(u,A,f,p)=>{for(let m of o)m[3]*=.95;if(o.length&&Math.hypot(o[0][0]-u,o[0][1]-A,o[0][2]-f)<.06){o[0][3]=Math.max(o[0][3],p*.5);return}o.unshift([u,A,f,p]),o.length>26&&o.pop()},a.clear=()=>{o.length=0},a.draw=u=>{for(let A=0;A<26;A++){let f=o[Math.min(A,o.length-1)]||[0,-9,0,0],p=o[Math.min(A+1,o.length-1)]||f;c.set(f[0]-p[0],f[1]-p[1],f[2]-p[2]),h.set(f[0],f[1],f[2]).sub(u.position),h.cross(c),h.lengthSq()>1e-7&&c.lengthSq()>1e-5?(h.normalize(),A&&h.dot(l)<0&&h.negate(),l.copy(h)):A||l.set(1,0,0);let m=1-A/25,g=.115*Math.pow(m,.7);t.set([f[0]+l.x*g,f[1]+l.y*g,f[2]+l.z*g,f[0]-l.x*g,f[1]-l.y*g,f[2]-l.z*g],A*6),n[A*2]=n[A*2+1]=A<o.length?f[3]*m*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},a}function o0(i=420){let e=new wr,t=new gt(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),a=Array.from({length:i},()=>({l:0})),o=0;e.setAttribute("iP",new dn(n,3)),e.setAttribute("iC",new dn(s,4)),e.setAttribute("iS",new dn(r,3));let c=new At({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new Qe(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=new we;return l.emit=(u,A,f,p,m)=>{for(let g=0;g<p;g++){let d=a[o];Object.assign(d,{x:u,y:A,z:f,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},m(g)),d.L=d.l,h.set(d.c),d.cr=h.r,d.cg=h.g,d.cb=h.b,o=(o+1)%i}},l.update=u=>{for(let A=0;A<i;A++){let f=a[A];if(f.l<=0){s[A*4+3]=0;continue}f.l-=u;let p=Math.exp(-u*f.d);f.vx*=p,f.vz*=p,f.vy=f.vy*p-f.g*u,f.x+=f.vx*u,f.y=Math.max(.02,f.y+f.vy*u),f.z+=f.vz*u,f.r+=f.w*u,n[A*3]=f.x,n[A*3+1]=f.y,n[A*3+2]=f.z,s[A*4]=f.cr,s[A*4+1]=f.cg,s[A*4+2]=f.cb,s[A*4+3]=Math.min(1,f.l/f.L*2)*(f.a||1),r[A*3]=f.s*(f.grow?1+f.grow*(1-f.l/f.L):1),r[A*3+1]=f.r,r[A*3+2]=f.q}for(let A of["iP","iC","iS"])e.attributes[A].needsUpdate=!0},e.instanceCount=i,l}var{sin:aE,cos:oE,abs:lE,min:u2,max:d2,PI:l0,exp:cE,sign:hE,hypot:AE,atan2:fE}=Math,uE=l0*2,Ln=i=>u2(1,d2(0,i)),De=(i,e,t)=>(t=Ln((t-i)/(e-i)),t*t*(3-2*t)),ut=(i,e,t)=>i+(e-i)*t,dE=l0/180;var c0=(i,e,t,n)=>{for(let s=0;s<S.N;s++)i[s]=e[s]+(t[s]-e[s])*n;return i};var h0={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}};var{sin:d0,cos:m2,max:Bu,min:g2,PI:p0}=Math,Pu=p0/180,Ru={};for(let[i,e]of Object.entries(h0)){let t=atob(e.d),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);Ru[i]={q0:e.q0,n:e.n,d:new Int16Array(n.buffer)}}var A0=44,b2={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function nA(i,e,t,n){let s=Bu(0,g2(e.n-1.001,(t-e.q0)*60)),r=s|0,a=s-r,o=r*A0,c=o+A0,l=e.d,h=A=>(l[o+A]+(l[c+A]-l[o+A])*a)/4e3,u=n>0;for(let A=0;A<41;A++)i[A]=0;for(let A=0;A<11;A++)i[A]=h(A);for(let A=0;A<7;A++)i[(u?S.L:S.R)+A]=h(11+A),i[(u?S.R:S.L)+A]=h(18+A);for(let A=0;A<4;A++)i[(u?S.AL:S.AR)+A]=h(25+A),i[(u?S.AR:S.AL)+A]=h(29+A);if(!u)for(let A of[S.px,S.pyaw,S.proll,S.cyaw,S.croll,S.hyaw,S.L,S.R])i[A]=-i[A];return[h(41)*n,h(42),h(43)*n]}function f0(i,e){let t=hn(),n=nA(t,i,0,e),s=e>0?S.R:S.L,r=m2(n[2]),a=d0(n[2]);return[-(n[0]+r*t[s]+a*t[s+2]),-(n[1]-a*t[s]+r*t[s+2])]}var u0=hn();function m0(i,e,t){let n=nA(t,i.c,e,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&e<-.12){let s=1-De(-.4,-.12,e),r=nA(u0,i.run,e,i.s);c0(t,t,u0,s),n[0]=ut(n[0],r[0]+i.ro[0],s),n[1]=ut(n[1],r[1]+i.ro[1],s),n[2]=ut(n[2],r[2],s)}return n}function g0(i,e){let t=b2[i],n=Ru[t.clip],s={type:i,W:t,c:n,s:e,run:t.run&&Ru[t.run]},r=hn(),a=nA(r,n,0,e),o=e>0?S.R:S.L;return s.fix={y:t.h-r[o+1],pitch:t.pitch*Pu-r[o+3],yaw:t.yaw*Pu-(r[o+4]+(e>0?-1:1)*a[2]),roll:t.roll*Pu-r[o+5]*.6,knee:t.knee},s.o=f0(n,e),s.run&&(s.ro=f0(s.run,e)),s}function b0(i,e,t){let{W:n,s}=i,r=i.fix,a=s>0?S.R:S.L,o=s>0?S.L:S.R,c=De(-.13,-.015,t)*(1-De(.05+(n.hold||0),.34+(n.hold||0),t)),l=De(-.075,-.005,t)*(1-De(0,.09,t)),h=De(-.13,-.015,t)*(1-De(.1,.46,t)),u=De(.01,.2,t)*(1-De(.34,.62,t));e[a+1]+=r.y*l+n.rise*u,e[a+3]+=r.pitch*h,e[a+4]+=r.yaw*c,e[a+5]=ut(e[a+5],n.roll*p0/180,c),e[a+6]+=r.knee*De(-.16,-.02,t)*(1-De(.1,.36,t)),e[a]+=s*n.across*u,e[a+1]=Bu(e[a+1],Dt*.95+Bu(0,d0(e[a+3]))*.105),i.type==="outside"&&(e[S.cyaw]+=s*.16*u,e[S.proll]+=0),i.type==="chip"&&(e[S.cpitch]-=.14*De(-.1,.02,t)*(1-De(.2,.5,t)),e[a+3]-=.5*De(0,.1,t)*(1-De(.3,.5,t)))}var{sin:vn,cos:sA,abs:Du,min:$n,max:xn,PI:Ki,atan2:v2,hypot:ME,sign:Lu}=Math,Zs=z,pl=Jt,x2=new Zs(1,0,0),y0=new Zs(0,1,0),y2=new Zs(0,0,1),v0=35*Ki/180,bn=rl("M").rest,dl=1.17,Ga=Object.fromEntries(pn.names.map((i,e)=>[i,e])),Ha=Dt*dl,rA=new ke,yn=i=>new pl().setFromAxisAngle(x2,i),Rr=i=>new pl().setFromAxisAngle(y0,i),Ui=i=>new pl().setFromAxisAngle(y2,i),Je=(i,e,t)=>new Zs(i,e,t);function iA(i,e){let t=i.clone().negate().normalize(),n=new Zs().crossVectors(t,e).normalize(),s=new Zs().crossVectors(n,t);return rA.makeBasis(n,t,s),new pl().setFromRotationMatrix(rA)}function ul(i,e){let t=i.length;if(e<=i[0][0])return i[0][1];if(e>=i[t-1][0])return i[t-1][1];let n=0;for(;e>i[n+1][0];)n++;let s=p=>(i[p+1][1]-i[p][1])/(i[p+1][0]-i[p][0]),r=p=>{if(p<=0)return 0;if(p>=t-1)return s(t-2);let m=s(p-1),g=s(p);return m*g<=0?0:2*m*g/(m+g)},a=i[n+1][0]-i[n][0],o=(e-i[n][0])/a,c=i[n][1],l=i[n+1][1],h=r(n)*a,u=r(n+1)*a,A=o*o,f=A*o;return c*(2*f-3*A+1)+h*(f-2*A+o)+l*(3*A-2*f)+u*(f-A)}function x0(i,e,t,n,s,r){let a=e.clone().sub(i),o=a.length(),c=(n+s)*.998,l=1;o>c&&(r&&(l=$n(r,o/c)),o=$n(o,c*l)),n*=l,s*=l,a.normalize();let h=(o*o+n*n-s*s)/(2*o),u=Math.sqrt(xn(0,n*n-h*h)),A=t.clone().addScaledVector(a,-t.dot(a));return A.lengthSq()<1e-4&&A.set(0,0,1).addScaledVector(a,-a.z),A.normalize(),{mid:i.clone().addScaledVector(a,h).addScaledVector(A,u),end:i.clone().addScaledVector(a,o),p:A}}function w2(i,e){let t=i.P,n=t.bones;bn=rl(t.kind||"M").rest,i.keeperSet||(t.set(hn(),0,0,0),i.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,a=s.clone().slerp(r,.5),o=(m,g,d,y)=>{n[m].position.copy(bn[m]).sub(bn[g]).applyQuaternion(d).add(n[g].position),n[m].quaternion.copy(y)};n[0].position.copy(e.hip).divideScalar(dl),n[0].quaternion.copy(s),o(1,0,s,a),o(2,1,a,r);let c=n[2].position.clone().add(Je(0,.36,0).applyQuaternion(r)),l=e.look.clone().divideScalar(dl).sub(c).normalize(),h=Je(0,1,0).applyQuaternion(r).lerp(y0,.35).normalize(),u=new Zs().crossVectors(h,l).normalize(),A=new Zs().crossVectors(l,u);rA.makeBasis(u,A,l);let f=new pl().setFromRotationMatrix(rA),p=r.angleTo(f);p>1.05&&(f=r.clone().slerp(f,1.05/p)),e.nod&&f.multiply(yn(e.nod)),o(3,2,r,r.clone().slerp(f,.45)),o(4,3,n[3].quaternion,f);for(let m of["L","R"]){let g=m==="L"?1:-1,d=Ga["arm"+m],y=e.hands[m],v=bn[d].clone().sub(bn[2]).applyQuaternion(r).add(n[2].position),x=y.p.clone().divideScalar(dl),M=x.clone().sub(v).normalize(),_=De(.4,.52,x.distanceTo(v));v.addScaledVector(M,.045*_),x.addScaledVector(M,-.055);let b=x0(v,x,y.pole,bn[Ga["fore"+m]].distanceTo(bn[d]),bn[Ga["hand"+m]].distanceTo(bn[Ga["fore"+m]]),1.07),E=b.p.clone().negate(),B=Ui(-g*v0);n[d].position.copy(v),n[d].quaternion.copy(iA(b.mid.clone().sub(v),E)).multiply(B),n[d+1].position.copy(b.mid),n[d+1].quaternion.copy(iA(b.end.clone().sub(b.mid),E)).multiply(B),n[d+2].position.copy(b.end),n[d+2].quaternion.copy(n[d+1].quaternion),n[d+2].scale.setScalar(1.26);let C=e.feet[m],P=Ga["thigh"+m],I=bn[P].clone().sub(bn[0]).applyQuaternion(s).add(n[0].position),F=x0(I,C.p.clone().divideScalar(dl),C.pole,bn[P].distanceTo(bn[P+1]),bn[P+1].distanceTo(bn[P+2]));F.mid.y<.075&&(F.mid.y=.075),F.end.y<.06&&(F.end.y=.06),n[P].position.copy(I),n[P].quaternion.copy(iA(F.mid.clone().sub(I),F.p)),n[P+1].position.copy(F.mid);let D=iA(F.end.clone().sub(F.mid),F.p);n[P+1].quaternion.copy(D);let G=C.q.clone().slerp(D.clone().multiply(yn(C.toe??.55)),C.free||0);n[P+2].position.copy(F.end),n[P+2].quaternion.copy(G),o(P+3,P+2,G,G),!C.free&&C.heel>0&&n[P+3].quaternion.multiply(yn(-$n(C.heel,.7)));let V=Ga["clav"+m];n[V].position.copy(bn[V]).sub(bn[2]).applyQuaternion(r).add(n[2].position),n[V].quaternion.copy(r).slerp(n[d].quaternion.clone().multiply(Ui(g*v0)),.12*_)}lu(n,t.kind||"M",1)}function oA(i){let{x:e,z:t,time:n,ball:s}=i,r=i.crouch||0,a=i.hop||0,o=vn(Ki*Ln(a/.8)),c=De(.72,1,a),l=(1-De(0,.3,a))*(i.calm??1),h=n*4.4,u=vn(h)*l,A={feet:{},hands:{}},f=.24+.07*c+.05*r,p=.8-.075*c-.1*r+.012*sA(h*2)*l;A.hip=Je(e+.045*u,p+.075*o,t-.1-.03*c);let m=.42+.1*c+.12*r;A.pq=Ui(-.035*u).multiply(yn(.34+.08*c+.1*r)),A.cq=Ui(.03*u).multiply(yn(m)),A.look=s||Je(e,1,t+9);for(let[g,d]of[["L",1],["R",-1]]){let y=xn(0,-d*u-.25)*.05*l,v=.16+.18*c+y*5;A.feet[g]={p:Je(e+d*(f+0),Ha+vn(v)*.115+y+.06*o,t),q:Rr(d*.26).multiply(yn(v)),heel:v,pole:Je(d*.32,0,1),free:0},A.hands[g]={p:Je(e+.03*u+d*(.33+.05*c),.8+.02*vn(h+d)*l-.03*c+.05*o,t+.42),pole:Je(d*.75,-.65,-.25)}}return A}var Iu=(i,e,t)=>({p:i.p.clone().lerp(e.p,t),q:i.q.clone().slerp(e.q,t),pole:i.pole.clone().lerp(e.pole,t),free:ut(i.free||0,e.free||0,t),heel:ut(i.heel||0,e.heel||0,t),toe:e.toe??i.toe});function _2(i){let{x:e,z:t,time:n,t:s,D:r,G:a,ball:o}=i,c=Lu(a.x-e)||1,l=s/r,h=xn(0,s-r),u=Du(a.x-e),A=xn(.16,$n(2.35,a.y)),f=c>0?"L":"R",p=c>0?"R":"L",m={feet:{},hands:{}},g=oA({...i,hop:1,crouch:.25}),d=xn(.32,$n(1.62,v2(u-.12,A-.52))),y=.99,v=Je(a.x-c*y*vn(d),xn(.24,A-y*sA(d)),a.z-.16),x=v.y,M=$n(.42,.1+.17*u),_=.72,b=Du(v.x-g.hip.x)*1.45/r,E=l<=0?0:l<_?1.0069*l*l:.522+1.707*(l-_),B=$n(.6,b*.17),C=ut(g.hip.x,v.x,$n(1,E))+c*B*(1-Math.exp(-h/.17)),P=g.hip.y,I=.185,F=l<1?ul([[0,P],[.3,$n(P,.66)-.03*(1-x)],[_,ut(.58,x,.6)],[1,x]],l):0,D=l<1?0:(x-ut(.58,x,.6))/(r*.28)*.16,G=x+D*h-4.9*h*h,V=(D+Math.sqrt(xn(0,D*D+19.6*xn(0,x-I))))/9.8;l>=1&&(F=h<V?xn(I,G):I+.035*vn(Ki*Ln((h-V)/.22))*Ln(x-.2)),m.hip=Je(C,F,ut(g.hip.z,v.z,De(.05,1,l))+.05*De(0,.4,h));let H=De(0,V+.05,h),K=De(V+.05,V+.55,h),L=1.5,O=d+(L-d)*H,W=ul([[0,0],[.18,.09],[.42,.36],[_,.73],[1,1]],l),ne=ul([[0,0],[.18,.2],[.42,.54],[_,.86],[1,1.03]],l),ge=c*(.42*De(.05,.5,l)*(1-.45*De(.6,1,l))+.3*H),Y=vn(Ki*Ln(l))*0;m.pq=Ui(-c*(l<1?d*W:ut(d,L+.03,H))).multiply(Rr(ge*.8)).multiply(yn(ut(.42,.1,De(.25,.9,l))+.1*H+.1*K)),m.cq=Ui(-c*(l<1?d*ne:ut(d*1.03,L-.1,H)-.16*K)).multiply(Rr(ge)).multiply(yn(ut(.52,-.04,De(.25,.95,l))+.12*H+.16*K));let ie=(Yt,...N)=>Je(...N).applyQuaternion(Yt).add(m.hip),ae=(Yt,...N)=>Je(...N).applyQuaternion(Yt),be=e+c*ut(.31,.31+M,De(0,.24,l)),fe=ul([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Fe=vn(Ki*Ln(l/.24))*.05,wt={p:Je(be+c*vn(fe)*.03,Ha+vn($n(fe,1.3))*.135+Fe,t+.04*De(0,.3,l)+(1-sA(fe))*.1),q:Rr(c*ut(.26,.72,De(0,.24,l))).multiply(yn(fe)),heel:fe,pole:Je(c*.75,.1,1),free:0},Ce={p:ie(m.pq,c*.07,-.86+.05*Ln(h/.3)+.1*K,-.13-.1*K),q:m.pq.clone(),pole:ae(m.pq,c*.15,0,1),free:1,toe:.85};m.feet[f]=Iu(wt,Ce,De(.76,1.02,l));let Ye=ul([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),rt={p:Je(e-c*.31+c*.03*De(.3,.6,l),Ha+vn($n(Ye,1.3))*.135,t+(1-sA(Ye))*.1),q:Rr(-c*.2+c*.35*De(.1,.5,l)).multiply(yn(Ye)),heel:Ye,pole:Je(-c*.1+c*.35*De(.1,.5,l),.05,1),free:0},qe=De(.62,1.05,l)*(1-.55*De(V*.4,V+.12,h)),Bt={p:ie(m.pq,-c*(.13+.1*qe-.1*H),-.8+.4*qe+.12*K,-.1+.24*qe+.16*H),q:m.pq.clone(),pole:ae(m.pq,-c*(.55-.35*H),.35,1),free:1,toe:.75};m.feet[p]=Iu(rt,Bt,De(.5,.86,l));let xt=De(.22,.97,l),Mn=De(.3,1,l),Mt=vn(Ki*Ln(l/.42))*.1,ri=ae(m.pq,1,0,0),zt=ie(m.cq,0,y,.16),Sn=l<1?a.clone().add(Je(m.hip.x-v.x,m.hip.y-v.y,m.hip.z-v.z).multiplyScalar(1-De(.75,1,l))):zt.clone(),Xn=De(0,.12,h);l>=1&&Sn.copy(a).add(Je(m.hip.x-v.x,m.hip.y-v.y,0)).lerp(zt,Xn);for(let[Yt,N,kn]of[[f,c,xt],[p,-c,Mn]]){let yt=g.hands[Yt].p.clone().sub(g.hip).applyQuaternion(Ui(-c*d*ne*.7)).add(m.hip);yt.y-=Mt,yt.z-=Mt*.4;let ft=Sn.clone().addScaledVector(ri,N*.095).addScaledVector(ae(m.cq,0,1,0),N===c?.02:-.02);if(i.held)ft.copy(Sn).addScaledVector(ri,N*.12).lerp(ie(m.cq,N*.12,.34,.36),De(.03,.4,h));else{let ue=ie(m.cq,N*.1,N===c?.88:.8,N===c?.2:.3);ue.y=xn(N===c?.1:.13,ue.y),ft.lerp(ue,K)}ft.y=xn(.105,ft.y),m.hands[Yt]={p:yt.lerp(ft,kn).addScaledVector(ae(m.cq,-N*.25*(N===c?0:1),.25,1),.24*vn(Ki*kn)),pole:Je(N*.6,-.6,-.35).lerp(ae(m.cq,N*.55,-.2,-.75),xt)}}return m.look=l<1?a.clone().lerp(o||a,.6):i.held?a.clone().lerp(Je(m.hip.x,1,t+8),De(.3,.6,h)):(o||a).clone(),m.nod=i.sad?.35*K:0,l>=1&&m.look.distanceTo(m.hip)>12&&m.look.copy(a),m}function M2(i){let{x:e,z:t,t:n,D:s,G:r,time:a}=i,o=n/s,c=oA({...i,hop:1,crouch:.1}),l=De(.15,1,o),h=xn(.14,$n(2.6,r.y)),u=xn(-.9,$n(.9,r.x-e)),A=Lu(u)||1,f=1-De(.35,.95,h),p=De(1.45,2,h),m={feet:{},hands:{}},g=xn(0,r.z-t-.5)*.85*l,d=i.held?0:De(.35,.9,n-s),y=De(.05,.8,o)*u*.72,v=p*xn(0,h-1.86)*vn(Ki*Ln((n-s*.45)/(s*1.1+.12))),x=vn(Ki*Ln(o/.55))*.07*p;m.hip=Je(c.hip.x+y,ut(ut(c.hip.y,.88,p*l),.47,f*l)-x+v,c.hip.z+.08*f*l+.06*p*l+g);let M=-u*.22*l;m.pq=Ui(M*.6).multiply(yn(ut(ut(.42,.12,p*l),.55,f*l))),m.cq=Ui(M).multiply(yn(ut(ut(.52,-.05,p*l),1.02,f*l)));for(let[_,b]of[["L",1],["R",-1]]){let E=b===A,B=E?De(.02,.34,o):De(.34,.72,o),C=vn(Ki*Ln(E?o/.34:(o-.34)/.38))*.05,P=f*l*(E?0:1),I=ut(.34,.15,l)+.9*P+.8*p*Ln(v*6),F=p*Ln(v*5)*(E?1:0);m.feet[_]={p:Je(e+b*ut(.31,.23,l)+y*B,Ha+vn($n(I,1.3))*.13+C+v+.22*F,t-.34*P+.08*F+g),q:Rr(b*.24).multiply(yn(I)),heel:I,pole:Je(b*ut(.32,.5,f*l),-.6*P,1),free:Ln(v*6)*.8,toe:.6};let D=(...H)=>Je(...H).applyQuaternion(m.cq).add(m.hip),G=m.hip.clone().add(Je(b*.31,.02,.5)),V=Je(r.x+b*(i.held?.12:.1),h,r.z-.02);V.y=xn(.11,V.y),i.held&&V.lerp(D(b*.12,.34,.36),De(.03,.35,n-s)),m.hands[_]={p:c.hands[_].p.clone().add(Je(y,0,0)).lerp(V,l).lerp(G,d),pole:Je(b*ut(.7,.45,p),-.65,-.25)}}return m.look=i.held?Je(m.hip.x,1,t+8):i.ball?Je(i.ball.x,i.ball.y,xn(i.ball.z,t+1.1)):r.clone(),m}function aA(i,e,t){if(t<=0)return i;if(t>=1)return e;let n={hip:i.hip.clone().lerp(e.hip,t),pq:i.pq.clone().slerp(e.pq,t),cq:i.cq.clone().slerp(e.cq,t),look:i.look.clone().lerp(e.look,t),nod:ut(i.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(e.hands[s].p,t),pole:i.hands[s].pole.clone().lerp(e.hands[s].pole,t)},n.feet[s]=Iu(i.feet[s],e.feet[s],t);return n}function S2(i,e,t){let n=Lu(e.go?.G.x-e.x)||1,s=i.hip,r=ut(s.x,e.upX??s.x,.4),a=s.z+.05,o={hip:Je(r-n*.12,.45,a),pq:Ui(-n*.42).multiply(yn(.62)),cq:Ui(-n*.34).multiply(yn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let h=l===n;o.hands[c]={p:Je(r+n*(h?.5:.12),.11,a+(h?.34:.46)),pole:Je(l*.6,.2,-.4)},o.feet[c]=h?{p:Je(r-n*.1,Ha+.1,a-.42),q:yn(1.2),heel:1.2,pole:Je(n*.4,-.5,1),free:0}:{p:Je(r-n*.42,Ha,a+.02),q:Rr(-n*.3).multiply(yn(.1)),heel:.1,pole:Je(-n*.5,.2,1),free:0}}return aA(aA(i,o,De(0,.52,t)),oA({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),De(.44,1,t))}function w0(i,e){let t=e.q===void 0?0:e.q<0?Ln((e.q+.3)/.3):1,n={...e,hop:t},s=oA(n);if(e.go&&e.go.t>0){let o={...e,...e.go},c=Du(o.G.x-e.x),l=e.go.dive??c>(o.G.y<.6?.55:.72)?_2(o):M2(o);s=aA(s,l,De(0,.07,o.t)),e.up>0&&(s=S2(s,e,e.up))}let r=i.last,a=r?e.time-r.time:9;if(a>0&&a<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:e.time}),i.last={time:e.time,hip:s.hip.clone()},i.fade){let o=De(0,.13,e.time-i.fade.at);o>=1||e.time<i.fade.at?i.fade=null:s=aA(i.fade.from,s,o)}if(e.grab&&e.go&&!e.held)for(let[o,c]of[["L",1],["R",-1]])s.hands[o].p.lerp(e.grab.p.clone().addScaledVector(Je(1,0,0).applyQuaternion(s.cq),c*.1),e.grab.w);w2(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(Je(0,0,.05).applyQuaternion(s.cq))}var{ss:ze,mix:Qn,angle:_0}=ol,{sin:Dr,cos:M0,max:_i,min:ei,PI:Ss,exp:T2,atan2:E2}=Math,ti={scene:null},S0=new z(0,1,0),ml=class{constructor(e){this.pl=new tA(e),ti.scene.add(this.pl.group),this.pose=hn(),this.t=hn(),this.b=hn(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(e,t){this.time+=t;let n=this.t,s=e.act,r=e.v,a=M0(e.yaw),o=Dr(e.yaw),c=e.vx*o+e.vz*a,l=e.vx*a-e.vz*o,h=_i(r,.01);e.ph=(e.ph+pu(r)*t*(r>.15?1:0))%1;let u=null,A=0,f=ze(.25,1.1,r),p=e.gk?1:ti.sim&&ti.sim.ball.owner&&ti.sim.ball.owner.team!==e.team?.35:.08;mn(n,this.time,e.id,p*(e.gk?.9:.8)),f>0&&(du(this.b,r,l/h,c/h,e.ph,{low:e.gk?.8:0}),js(n,n,this.b,f)),n[S.croll]-=e.lean*.2*f,n[S.proll]-=e.lean*.13*f,n[S.px]+=e.lean*.05*f;let m=30;if(this.sp=(this.sp||0)+((e.sprint?1:0)-(this.sp||0))*ei(1,t*7),this.sp>.02&&(n[S.cpitch]+=.13*this.sp*f,n[S.ppitch]+=.05*this.sp*f,n[S.hpitch]-=.12*this.sp*f,n[S.AL+3]+=.25*this.sp*f,n[S.AR+3]+=.25*this.sp*f),!s&&ti.sim){let v=ti.sim.ball,x=_0(e.yaw,E2(v.x-e.x,v.z-e.z));n[S.hyaw]+=_i(-1,ei(1,x))*.7,v.owner===e&&(n[S.hpitch]+=.16*f)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let v=Yi[s.style],x=Pr[s.style],M=s.t<v?(s.t-v)*1.25:s.t-v,_=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=g0({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=ti.sim.spot(e,s));let b=this.K,E=m0(b,M,this.b),B=E[0]-b.s*b.W.side,C=E[1]+b.W.fwd-.02,P=M0(_),I=Dr(_);if(b0(b,this.b,M),s.rise>.06){let F=ze(-.2,-.01,M)*(1-ze(.05,.32,M)),D=b.s>0?S.R:S.L,G=this.b;G[D+1]+=ei(.8,s.rise)*F,G[S.croll]+=(b.s>0?1:-1)*.42*ei(1,s.rise/.6)*F,G[S.proll]+=(b.s>0?1:-1)*.3*ei(1,s.rise/.6)*F,G[S.cpitch]-=.16*F,G[D+6]+=.35*F}A=ze(0,ei(.1,v*.55),s.t)*(1-ze(x-.24,x,s.t)),js(n,n,this.b,A),u=[this.hit[0]+P*B+I*C,this.hit[1]-I*B+P*C,_+E[2]],m=90;break}case"header":{let v=s.C,x=s.t,M=ze(v*.3,v,x)*(1-ze(v+.04,v+.34,x)),_=ze(v*.25,v*.8,x)*(1-ze(v*.86,v*1.12,x)),b=ze(v*.84,v*1.1,x)*(1-ze(v+.12,v+.42,x)),E=ze(0,v*.22,x)*(1-ze(v*.28,v*.55,x))+ze(v+.28,v+.36,x)*(1-ze(v+.38,s.len,x)),B=_i(0,s.lift),C=ei(1,B/.25);A=ze(0,.08,x)*(1-ze(s.len-.14,s.len,x));let P=this.b;mn(P,this.time,e.id,.1),P[S.ry]=B*M,P[S.py]-=.13*E*(.4+.6*C)+_i(0,-s.lift)*M,P[S.cpitch]+=-.42*_+.62*b,P[S.ppitch]+=.16*_-.18*b,P[S.hpitch]+=-.34*_+.34*b,P[S.pz]+=-.05*_+.05*b;let I=M*C;P[S.L+2]+=-.3*I*(1-.5*b),P[S.R+2]+=-.14*I+.26*b*C,P[S.L+1]+=.2*I,P[S.R+1]+=.1*I,P[S.L+3]=1.05*I,P[S.R+3]=.75*I;for(let[F,D]of[[S.AL,1],[S.AR,-1]])P[F]=Qn(P[F],.95-1.5*b,_i(_,b)*.9),P[F+1]=Qn(P[F+1],.95,_i(M,_)*.9),P[F+3]=Qn(P[F+3],1.25,_i(M,_));js(n,n,P,A),m=70;break}case"hop":{let v=s.t>0?Dr(Ss*ei(1,s.t/s.len)):0;mn(n,this.time,e.id,.05),n[S.ry]=.3*v,n[S.L+3]=n[S.R+3]=.8*v,n[S.AL]=n[S.AR]=.75,n[S.AL+1]=n[S.AR+1]=-.12,n[S.AL+3]=n[S.AR+3]=1.1,n[S.hpitch]-=.12*v,m=45;break}case"fall":{let v=s.t,x=ze(.04,.36,v),M=ze(s.len-.52,s.len-.06,v),_=x*(1-M),b=ze(.05,.24,v)*(1-ze(.55,.9,v));mn(n,this.time,e.id,0),n[S.rpitch]=1.42*_,n[S.ry]=.14*_+.1*Dr(Ss*ei(1,v/.36)),n[S.rroll]=s.side*.55*ze(.4,.75,v)*(1-M),n[S.AL]=Qn(n[S.AL],2.1,_i(b,_*.6)),n[S.AR]=Qn(n[S.AR],2.2,_i(b,_*.6)),n[S.AL+1]=Qn(n[S.AL+1],.55,_),n[S.AR+1]=Qn(n[S.AR+1],.45,_),n[S.AL+3]=n[S.AR+3]=Qn(.5,.9,_),n[S.L+2]-=.16*_,n[S.R+2]+=.1*_,n[S.L+1]+=.1*_,n[S.R+1]+=.05*_,n[S.L+3]=.9*_,n[S.R+3]=.7*_,n[S.hpitch]=-.45*_,n[S.py]-=.16*Dr(Ss*M),m=40;break}case"throwin":{let v=s.wait?0:s.t,x=s.C||.3,M=s.wait?0:ze(0,x*.6,v)*(1-ze(x*.66,x,v)),_=s.wait?0:ze(x*.66,x+.06,v)*(1-ze(x+.2,s.len||.72,v)),b=ze(0,.2,this.hands=ei(1,(this.hands||0)+t))*(s.wait?1:1-ze(x+.15,s.len,v));mn(n,this.time,e.id,.05),n[S.hold]=b,n[S.hx]=0,n[S.hy]=s.h[0],n[S.hz]=s.h[1],n[S.spread]=.105,n[S.cpitch]+=-.36*M+.5*_,n[S.ppitch]+=.14*M-.1*_,n[S.hpitch]+=.2*M-.25*_,n[S.L+2]+=.2,n[S.R+2]-=.2,n[S.R+3]+=.55*_i(M,_),n[S.R+1]+=.05*_i(M,_),m=60;break}case"claim":{let v=s.C,x=s.t,M=ze(v*.25,v,x)*(1-ze(v+.06,v+.36,x)),_=ze(v*.15,v*.85,x)*(1-ze(s.len-.2,s.len,x)),b=ze(0,v*.2,x)*(1-ze(v*.25,v*.5,x));mn(n,this.time,e.id,.35*(1-_)),n[S.ry]=s.lift*M,n[S.py]-=.12*b,n[S.hold]=_,n[S.hx]=0,n[S.hy]=Qn(1.25,s.by-s.lift*M,_),n[S.hz]=.24,n[S.spread]=.1,n[S.hpitch]=-.35*_,n[S.L+2]+=.2*M,n[S.L+1]+=.3*M,n[S.L+3]=.3*M,m=60;break}case"trap":al(n,{foot:-1,bx:-.05,bz:.34},.15),n[S.hpitch]+=.18,m=40;break;case"head":{let v=ei(1,s.t/s.len),x=Math.sin(Ss*v);n[S.py]+=.34*x,n[S.cpitch]+=(v<.42?-.34*ze(0,.4,v):-.34+.95*ze(.42,.58,v))*(1-ze(.75,1,v)),n[S.AL]+=.9*x,n[S.AR]+=.9*x,m=50;break}case"poke":al(n,{foot:-1,bx:-.06,bz:.55},s.t),m=45;break;case"slide":js(n,n,vu(this.b,s,s.t),1),m=40;break;case"stumble":xu(n,s.t);break;case"dive":mu(n,{dir:s.dir,high:s.high},s.t),m=60;break;case"hold":gu(n,ze(0,.12,s.t));break;case"throw":js(n,n,bu(this.b,s.t),ze(0,.08,s.t)),m=45;break;case"step":yu(n,s.t,s.side),m=50;break;case"drag":{let v=s.t/s.len,x=ze(.02,.18,v)*(1-ze(.36,.55,v));n[S.R+1]+=.17*x,n[S.R+2]=Qn(n[S.R+2],.34-.22*ze(.12,.4,v),x),n[S.R+3]=Qn(n[S.R+3],-.25,x),n[S.py]-=.07*x,n[S.cpitch]+=.16*x,n[S.hpitch]+=.22*x,n[S.AL+1]+=.7*x,n[S.AR+1]+=.7*x,m=45;break}case"meg":al(n,{foot:-1,bx:-.04,bz:.5},s.t),m=50;break;case"rain":{let v=s.t/s.len,x=ze(0,.22,v)*(1-ze(.45,.9,v)),M=ze(.18,.4,v)*(1-ze(.5,.8,v));n[S.cpitch]+=.42*x,n[S.hpitch]-=.25*x,n[S.ry]=.12*M,n[S.R+1]+=.42*M,n[S.R+2]-=.34*M,n[S.R+3]+=1*M,n[S.L+2]+=.1*x,n[S.AL+1]+=.9*x,n[S.AR+1]+=.9*x,n[S.AL]-=.5*x,n[S.AR]-=.5*x,m=50;break}case"spin":n[S.cpitch]+=.12,n[S.py]-=.05,n[S.AL+1]+=.6,n[S.AR+1]+=.6;break;case"look":n[S.hyaw]+=1.05*Dr(s.t/s.len*Ss*2),n[S.cyaw!==void 0?S.cyaw:S.hyaw]+=.12*Dr(s.t/s.len*Ss*2);break;case"call":{let v=ze(0,.18,s.t)*(1-ze(s.len-.2,s.len,s.t));n[S.AR]=Qn(n[S.AR],2.7,v),n[S.AR+3]=Qn(n[S.AR+3],.25,v),m=45;break}case"cheer":wu(n,s.kind,s.t,e.id),m=s.kind==="slide"?14:35;break}js(this.pose,this.pose,n,1-T2(-t*m));let g=this.pl.mat.userData.u,d=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;g.smile.value+=(d-g.smile.value)*ei(1,t*8),g.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-g.brow.value)*ei(1,t*10),this.pl.face(0,t);let y=this.at;y[0]=e.x,y[1]=e.z,y[2]=e.yaw,u&&(y[0]=Qn(e.x,u[0],A),y[1]=Qn(e.z,u[1],A),y[2]=e.yaw+_0(e.yaw,u[2])*A),this.pl.set(this.pose,y[0],y[1],y[2]),e.gk&&this.save(e,t)}save(e,t){let n=ti.sim.ball.shot,s=e.act&&e.act.type==="dive"?e.act:null,r=!s&&!e.act&&n&&n.keeper===e&&!n.met,a=s||r,o=this.pl.bones,c=1.17;if((a&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=a,this.kw=_i(0,ei(1,this.kw+t*(a?13:-7))),a){let l=e.team?-1:1,h=-l*bt,u=(v,x,M)=>new z(v*l*c,x*c,(M-h)*l*c),A=ti.sim.ball,f={x:(s?s.x0:e.x)*l*c,z:((s?s.z0:e.z)-h)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:u(A.x,A.y,A.z)};if(s){let v=u(...s.G);f.go={t:s.t,D:s.D,G:v},s.saved&&ti.sim.ball.shot&&(f.grab={p:f.ball.clone().setZ(v.z),w:ze(s.D-.1,s.D,s.t)*(1-ze(s.D+.02,s.D+.12,s.t))}),f.up=ze(1.02,1.72,s.t),f.upX=e.x*l*c,f.upZ=f.z}let p=o.map(v=>[v.position.clone(),v.quaternion.clone()]),m=this.pl.group,g=this.pl.tilt;m.updateMatrix(),g.updateMatrix();let d=new ke().makeRotationY(e.team?Ss:0).setPosition(0,0,h).invert().multiply(m.matrix).multiply(g.matrix),y=new Jt().setFromAxisAngle(S0,-(e.team?Ss:0)).multiply(m.quaternion).multiply(g.quaternion);w0(this.H,f),this.solved=o.map(v=>[v.position.clone(),v.quaternion.clone()]),this.frame=[0,h,e.team?Ss:0],this.mixBones(p,d,y)}else if(this.kw>0&&this.solved){let l=o.map(g=>[g.position.clone(),g.quaternion.clone()]),h=this.pl.group,u=this.pl.tilt;h.updateMatrix(),u.updateMatrix();let[A,f,p]=this.frame,m=new ke().makeRotationY(p).setPosition(A,0,f).invert().multiply(h.matrix).multiply(u.matrix);this.mixBones(l,m,new Jt().setFromAxisAngle(S0,-p).multiply(h.quaternion).multiply(u.quaternion))}}mixBones(e,t,n){let s=ze(0,1,this.kw),[r,a,o]=this.frame,c=this.pl.group;c.position.set(r,0,a),c.rotation.set(0,o,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,h)=>{let u=e[h][1].premultiply(n);l.position.copy(e[h][0].applyMatrix4(t).multiplyScalar(1/c.scale.x)).lerp(this.solved[h][0],s),l.quaternion.copy(u).slerp(this.solved[h][1],s)})}dispose(){ti.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var Uu="../sound/",Qt=null,cA=null,$s=null,hA=null,es=null,Fu=null,Va=new Map,xl=()=>Qt.currentTime,qa=Math.random,C2=(i,e)=>{try{let t=localStorage.getItem(i);return t===null?e:t==="1"}catch{return e}},P2=(i,e)=>{try{localStorage.setItem(i,e?"1":"0")}catch{}},Xa=C2("kickademy.voice",!0),Nu=!0,Ou=!0;function C0(i,e){if(Qt!==i){Qt=i,cA=e,$s=Qt.createGain(),$s.gain.value=0,$s.connect(cA),hA=Qt.createGain(),hA.gain.value=1.05,hA.connect(cA),D2(),fA(),er();for(let t of["pointerup","keydown"])addEventListener(t,ja,{passive:!0})}}var fA=()=>Fu=Fu||fetch(Uu+"voice.json?v=5").then(i=>i.ok?i.json():Promise.reject()).then(i=>es=i).catch(()=>{Fu=null,es=null}),B2=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],P0="floodlights",Qa=[],Ft=null,T0=null,Zi="",AA=!1,Gu=.3,vl=1,Ya=0,B0=!1,Wn="",R0=(i,e)=>{P0=i,Wn=e?i:"",e&&Qt&&$i&&$i!==i&&(clearTimeout(Ya),$s&&$s.gain.setTargetAtTime(0,xl(),.12),Ya=setTimeout(er,AA?900:380))},R2="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function D2(){Ft=new Audio,Ft.preload="auto",Ft.src=R2,T0=Qt.createMediaElementSource(Ft),T0.connect($s),Ft.addEventListener("ended",()=>{Zi&&(clearTimeout(Ya),Ya=setTimeout(er,Wn?60:1800))}),Ft.play().catch(()=>{})}var ku=()=>Nu&&!B0&&!document.hidden,ja=()=>{ku()&&Ft&&Zi&&Ft.paused&&!Ft.ended&&Ft.play().catch(()=>{})};async function er(){if(!Qt||AA||!ku())return;if(Wn&&Wn===$i&&Zi){Ft.currentTime=0,tr(!0),ja();return}AA=!0;let i=Wn;try{Wn?Qa=[Wn]:$i||(Qa=[P0]),Qa.length||(Qa=B2.filter(s=>s!==$i).sort(()=>qa()-.5));let e=Qa[0],t=await fetch(Uu+e+".mp3?v=5");if(!t.ok)throw 0;let n=await t.blob();Qa.shift(),$i=e,Zi&&URL.revokeObjectURL(Zi),Zi=URL.createObjectURL(new Blob([n],{type:"audio/mpeg"})),Ft.src=Zi,tr(!0),ja()}catch{clearTimeout(Ya),Ya=setTimeout(er,2e4)}finally{AA=!1,Wn&&Wn!==i&&ku()&&er()}}var $i="";function tr(i){$s&&$s.gain.setTargetAtTime(Nu?Gu*vl:0,xl(),i?.05:.4)}function Hu(i){Gu=i,tr()}function D0(i){Nu=i,tr(!0),Qt&&(i?Zi&&!Ft.ended&&!(Wn&&Wn!==$i)?ja():er():Ft.pause())}function I0(i){Ou=i,tr(!0),i||Ka()}function L0(i){B0=i,Qt&&(i?Ft.pause():Zi&&!Ft.ended&&!(Wn&&Wn!==$i)?ja():er())}document.addEventListener("visibilitychange",()=>{Ft&&(document.hidden?(Ft.pause(),Ka()):Zi&&!Ft.ended&&!(Wn&&Wn!==$i)?ja():er())});function F0(i){let e=es&&es[i];if(!e||!Qt)return null;let t=Va.get(e);return t||(t=fetch(Uu+"v/"+e+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>Qt.decodeAudioData(n,s,r))),Va.set(e,t),t.catch(()=>Va.delete(e)),Va.size>90&&Va.delete(Va.keys().next().value)),t}var Ja=i=>!!(es&&es[i]);var k0=[],bl=null,Wa=-1,gl=0,z0=0;function Ka(){if(gl++,bl){try{bl.stop()}catch{}bl=null}Wa=-1,vl=1,tr()}async function Ir(i,e=2,t=1){if(!Xa||!Ou||!Qt||document.hidden)return!1;await fA(),i=[].concat(i);for(let s of i)Ja(s)||k0.push(s);if(i=i.filter(Ja),!i.length||Wa>=0&&e<=Wa&&e<3)return!1;Ka();let n=gl;Wa=e;try{for(let s of i){let r=await F0(s);if(n!==gl)return!1;if(r&&(vl=.42,tr(),await new Promise(a=>{let o=Qt.createBufferSource(),c=Qt.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(hA),o.onended=a,setTimeout(a,r.duration*1e3+400),bl=o,o.start(),window.__snd&&window.__snd.said.push(s)}),n!==gl))return!1}}catch{}return n===gl&&(bl=null,Wa=-1,vl=1,tr(),z0=Qt?xl():0),!0}var I2={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},lA={};function E0(i){if(!es)return null;let e=lA[i];if(!e||!e.length){e=[];for(let n=0;Ja((i.includes(".")?i:"c."+i)+"."+n);n++)e.push(n);e.sort(()=>qa()-.5),e.length>1&&e[0]===lA[i+"!"]&&e.push(e.shift()),lA[i]=e}if(!e.length)return null;let t=e.shift();return lA[i+"!"]=t,(i.includes(".")?i:"c."+i)+"."+t}function zu(i,e=[]){let t=I2[i]||[2,1,0];if(!Xa||!Qt||!es){Qt&&fA();return}if(qa()>t[1]||t[0]<3&&xl()-z0<t[2])return;let n=[E0(i),...[].concat(e).map(s=>s&&(Ja(s)?s:E0(s)))].filter(Boolean);return Ir(n,t[0])}function L2(i,e,t,n){if(!i)return zu("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],a=[];return e&&Ja("n."+e+".0")&&qa()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&qa()<.6&&a.push("again"),qa()<.45&&a.push("emmagoal"),zu({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function Lr(i,e=1,t={}){if(!Qt||!Ou)return null;await fA();try{let n=await F0("x."+i);if(!n)return null;let s=Qt.createBufferSource(),r=Qt.createGain();return s.buffer=n,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||cA),s.start(xl()+(t.at||0)),{n:s,g:r}}catch{return null}}var Vu=i=>Ja("x."+i);function F2(i){Xa=i,P2("kickademy.voice",i),i||Ka()}document.addEventListener("click",i=>{let e=i.target.closest&&i.target.closest("[data-a=vox]");e&&(F2(!Xa),e.textContent="Voices "+(Xa?"on":"off"),e.setAttribute("aria-pressed",Xa))});var k2=()=>({song:$i,playing:!!Ft&&!Ft.paused,time:Ft?Ft.currentTime:0,prio:Wa,lvl:Gu,duck:vl,map:es?Object.keys(es).length:0});location.hash.startsWith("#test")&&(window.__snd={state:k2,say:Ir,call:zu,goalCall:L2,said:[],get missing(){return[...new Set(k0)]}});var Et=null,ii,Za,Fr,N0=!0,uA,dA,Qu=!1,Wu="menu",$a=()=>Et.currentTime;function O0(){if(!Et){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Et=new i}catch{return}ii=Et.createGain(),ii.gain.value=N0?.8:0;let e=Et.createDynamicsCompressor();ii.connect(e),e.connect(Et.destination),uA=Et.createBuffer(1,Et.sampleRate*3,Et.sampleRate);let t=uA.getChannelData(0),n=0;for(let r=0;r<t.length;r++){let a=Math.random()*2-1;n=.97*n+.03*a,t[r]=a*.35+n*3}let s=Et.createBufferSource();s.buffer=uA,s.loop=!0,Fr=Et.createBiquadFilter(),Fr.type="bandpass",Fr.frequency.value=620,Fr.Q.value=.6,Za=Et.createGain(),Za.gain.value=.05,s.connect(Fr),Fr.connect(Za),Za.connect(ii),s.start(),Hu(Q0[Wu]||.2),C0(Et,e),Lr("crowd",1,{loop:!0,out:dA=Et.createGain()}).then(r=>{r&&(Qu=!0,dA.connect(ii),dA.gain.value=.05)})}Et.state==="suspended"&&Et.resume().catch(()=>{})}function qu(i){N0=i,I0(i),ii&&ii.gain.setTargetAtTime(i?.8:0,$a(),.03)}function G0(i){L0(i),Et&&(i?Et.suspend():Et.resume()).catch(()=>{})}function H0(i){Za&&(Qu&&dA.gain.setTargetAtTime(.05+i*.55,$a(),.3),Za.gain.setTargetAtTime((.035+i*.26)*(Qu?.35:1),$a(),.25),Fr.frequency.setTargetAtTime(560+i*500,$a(),.3))}function wn(i,e,t,n=1,s="bandpass",r,a=0){if(!Et)return;let o=Et.createBufferSource(),c=Et.createBiquadFilter(),l=Et.createGain(),h=$a()+a;o.buffer=uA,c.type=s,c.frequency.setValueAtTime(t,h),r&&c.frequency.exponentialRampToValueAtTime(r,h+i),c.Q.value=n,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.004),l.gain.exponentialRampToValueAtTime(8e-4,h+i),o.connect(c),c.connect(l),l.connect(ii),o.start(h,Math.random()*2),o.stop(h+i+.02)}function ni(i,e,t,n="sine",s,r=0){if(!Et)return;let a=Et.createOscillator(),o=Et.createGain(),c=$a()+r;a.type=n,a.frequency.setValueAtTime(i,c),s&&a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(t,c+.005),o.gain.exponentialRampToValueAtTime(8e-4,c+e),a.connect(o),o.connect(ii),a.start(c),a.stop(c+e+.02)}var V0={step(i){wn(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let e=0;e<5;e++)wn(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][i]+e*.008)},chant(){for(let i=0;i<3;i++){for(let e of[0,.45,.9,1.125,1.35])Lr("claps",.5,{at:i*1.8+e,out:ii});Lr("hey",.55,{at:i*1.8+1.35,out:ii})}},call(){Math.random()<.22&&Lr("pal"+(Math.random()*8|0),.5,{out:ii})},kick(i=.7){ni(150,.13,.75*i+.2,"sine",48),wn(.06,.5*i+.15,1900,.8)},pass(){ni(170,.08,.4,"sine",70),wn(.04,.25,1500)},tap(){ni(190,.05,.13,"sine",110)},bounce(i=4){ni(125,.09,Math.min(.4,i*.06),"sine",60),wn(.03,Math.min(.2,i*.03),900)},wall(i=8){let e=Math.min(.6,i*.045);ni(92,.16,e,"triangle",58),wn(.12,e*.7,380,.8)},fence(i=6){let e=Math.min(.35,i*.04);wn(.5,e,3600,3),wn(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){ni(830,.7,.4,"triangle"),ni(1370,.5,.22),wn(.05,.5,2500)},net(){wn(.42,.5,2600,.7,"bandpass",900)},save(){wn(.1,.6,700,.8),ni(210,.1,.4,"sine",90)},tackle(){wn(.22,.32,1200,.6,"bandpass",500)},skill(){wn(.18,.2,1800,1.2,"bandpass",4200)},dive(){wn(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let e=0;e<i;e++)ni(2350,e===i-1&&i>1?.55:.22,.16,"square",2290,e*.3),ni(2480,e===i-1&&i>1?.55:.22,.12,"square",2410,e*.3)},goal(){let i=Vu("roar");i&&Lr("roar",1,{out:ii}),wn(2.8,i?.2:.75,760,.5,"bandpass",620),wn(2.2,i?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Vu("ooh")){Lr("ooh",.6,{out:ii});return}wn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,e)=>ni(i,.28,.22,"triangle",i,.12*e))},lose(){[440,392,330].forEach((i,e)=>ni(i,.35,.16,"triangle",i,.18*e))},ui(){ni(620,.06,.16,"triangle",900)},tick(){ni(1100,.05,.14,"square")}},Q0={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Xu(i){i!==Wu&&(Wu=i,Hu(Q0[i]||.2))}function yl(i){D0(i)}var{sin:kE,cos:zE,abs:UE,min:NE,max:OE,hypot:GE,atan2:HE,PI:VE,sign:QE,sqrt:WE,exp:qE}=Math;var W0=1.5,q0=2.1;var wl=[7.4,5.8],Yu=[4.2,2.1],ju=3.6;var pA=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var y=new Uint8Array(d.length),v=0;v<d.length;++v){var x=d.charCodeAt(v);y[v]=x>96?x-97:x>64?x-39:x+4}for(var M=0,v=0;v<d.length;++v)y[M++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,M)}function c(d,y,v,x,M,_,b){var E=d.exports.sbrk,B=x+3&-4,C=E(B*M),P=E(_.length),I=new Uint8Array(d.exports.memory.buffer);I.set(_,P);var F=y(C,x,M,P,_.length);if(F==0&&b&&b(C,B,M),v.set(I.subarray(C,C+x*M)),E(C-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],A=0;function f(d){var y={object:new Worker(d),pending:0,requests:{}};return y.object.onmessage=function(v){var x=v.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function p(d){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(v),M=u.length;M<d;++M)u[M]=f(x);for(var M=d;M<u.length;++M)u[M].object.postMessage({});u.length=d,URL.revokeObjectURL(x)}function m(d,y,v,x,M){for(var _=u[0],b=1;b<u.length;++b)u[b].pending<_.pending&&(_=u[b]);return new Promise(function(E,B){var C=new Uint8Array(v),P=++A;_.pending+=d,_.requests[P]={resolve:E,reject:B},_.object.postMessage({id:P,count:d,size:y,source:C,mode:x,filter:M},[C.buffer])})}function g(d){var y=d.data;self.ready.then(function(v){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);c(v,v.exports[y.mode],x,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:y.id,count:y.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(d){p(d)},decodeVertexBuffer:function(d,y,v,x,M){c(r,r.exports.meshopt_decodeVertexBuffer,d,y,v,x,r.exports[l[M]])},decodeIndexBuffer:function(d,y,v,x){c(r,r.exports.meshopt_decodeIndexBuffer,d,y,v,x)},decodeIndexSequence:function(d,y,v,x){c(r,r.exports.meshopt_decodeIndexSequence,d,y,v,x)},decodeGltfBuffer:function(d,y,v,x,M,_){c(r,r.exports[h[M]],d,y,v,x,r.exports[l[_]])},decodeGltfBufferAsync:function(d,y,v,x,M){return u.length>0?m(d,y,v,h[x],l[M]):a.then(function(){var _=new Uint8Array(d*y);return c(r,r.exports[h[x]],_,d,y,v,r.exports[l[M]]),_})}}})();async function X0(i,e){let t=await fetch(i),n=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],h=0;for(;;){let{done:A,value:f}=await c.read();if(A)break;l.push(f),h+=f.length,e(h,n)}s=new Uint8Array(h);let u=0;for(let A of l)s.set(A,u),u+=A.length}else s=new Uint8Array(await t.arrayBuffer());await pA.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function Y0(i,e){let n=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);pA.decodeVertexBuffer(n,e.n,24,i.data.subarray(i.base+e.o,i.base+e.o+e.vl)),pA.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,i.data.subarray(i.base+e.o+e.vl,i.base+e.o+e.vl+e.il));let r=new st,a=new Float32Array(e.n*2),o=new DataView(n.buffer),c=new Int16Array(n.buffer);for(let d=0;d<e.n;d++)a[d*2]=o.getUint16(d*24+12,!0)*e.us,a[d*2+1]=o.getUint16(d*24+14,!0)*e.us;let l=new li(c,24/2),h=new li(new Int8Array(n.buffer),24),u=new li(n,24);r.setAttribute("position",new Yn(l,3,0)),r.setAttribute("layer",new Yn(l,1,3));let A=new Int8Array(e.n*4),f=new Uint8Array(e.n*4),p=new Uint8Array(e.n*4),m=new Int16Array(e.n*4);for(let d=0;d<e.n;d++)for(let y=0;y<4;y++)m[d*4+y]=c[d*12+y],A[d*4+y]=o.getInt8(d*24+8+y),f[d*4+y]=n[d*24+16+y],p[d*4+y]=n[d*24+20+y];let g=new li(m,4);return r.setAttribute("position",new Yn(g,3,0)),r.setAttribute("layer",new Yn(g,1,3)),r.setAttribute("normal",new Yn(new li(A,4),3,0,!0)),r.setAttribute("uv",new He(a,2)),r.setAttribute("tint",new He(f,4,!0)),r.setAttribute("amb",new He(p,4,!0)),r.setIndex(new He(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new On(new z,e.r/e.sc),r}var j0=i=>{i.data=null};var kr={value:0},td=()=>window.BASE||"";{let i=We;i.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+i.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";i.lights_fragment_begin.includes(e)||console.error("light chunk"),i.lights_fragment_begin=i.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}var nd={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0},U2={pave:"cobble"},N2={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45},O2={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},G2={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3},J0=i=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=td()+"t/"+i+".webp?v="+(window.VER||1)});async function K0(i,e,t,n,s){let r=i.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let A=0;A<o.length;A+=4)o[A]=128,o[A+1]=128,o[A+2]=255,o[A+3]=255;let h=(A,f,p,m)=>{c.width=c.height=p,l.setTransform(1,0,0,-1,0,p),l.imageSmoothingQuality="high",l.drawImage(A,0,0,p,p),f.set(l.getImageData(0,0,p,p).data,p*p*4*m)};await Promise.all(i.map(async(A,f)=>{if(!(A in nd))return;let p=U2[A]||A,[m,g]=await Promise.all([J0(p),nd[A]?J0(p+"_n"):null]);m&&h(m,a,e,f),g&&h(g,o,t,f),s?.()}));let u=(A,f,p)=>{let m=new gr(A,f,f,r);return m.format=Jn,m.type=Rn,p&&(m.colorSpace=Rt),m.wrapS=m.wrapT=Bn,m.minFilter=Gn,m.magFilter=un,m.generateMipmaps=!0,m.anisotropy=n,m.needsUpdate=!0,m};return c.width=1,{A:u(a,e,!0),N:u(o,t,!1)}}var Ju="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",Ku="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",Zu=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,$u=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",We.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",We.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},_l=16,Z0=`uniform vec4 wR[${_l}],wC[${_l}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${_l};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;function $0(i){let e=[],t=[];for(let n=0;n<_l;n++)e.push(new it(0,0,0,1)),t.push(new it(0,0,0,9));return{y:i,wR:{value:e},wC:{value:t}}}function eg(i,e,t,n,s){for(let r of i){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,h=c[2]-t.z,u=Math.hypot(l,h)+.01,A=H2(.05,c[1]-r.y),f=a/(a+A),p=(l*s.x+h*s.z)/u;return{q:c,dx:l,dz:h,d:u,t:f,s:(c[3]+c[4]+c[5])/(6+u)*(p>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<_l;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let h=Math.hypot(l.d,a+l.q[1]-r.y),u=t.x+l.dx*l.t,A=t.z+l.dz*l.t,f=Math.min(1,h/3),p=l.q.v??1;if(n&&r.k===c%8){let g=1;for(let d=1;d<9;d++){let y=d/9;if(n.solid(u+(l.q[0]-u)*y,r.y+(l.q[1]-r.y)*y,A+(l.q[2]-A)*y)){g=0;break}}l.q.v=p=p+(g-p)*.5}r.wR.value[c].set(u,A,l.dx/l.d,l.dz/l.d);let m=p*f*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*m,l.q[4]*m,l.q[5]*m,h)}}}var H2=Math.max;function tg(i,e,t,n,s){let r=i.length,a=(m,g)=>i.map(d=>(m[d]??g).toFixed(3)).join(","),o=m=>{let g=new Gt({roughness:1,metalness:0});return g.onBeforeCompile=d=>{Object.assign(d.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new it(n[0],n[1],1/n[2],1/n[3])}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
`+Ju).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ku),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${Zu}
const int FOR=${i.indexOf("forest")};const int CLI=${i.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(N2,.88)});const float ME[${r}]=float[${r}](${a(O2,0)});const float GL[${r}]=float[${r}](${a(G2,0)});const float NO[${r}]=float[${r}](${i.map(y=>nd[y]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${m?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),m&&s.wet&&(Object.assign(d.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),d.fragmentShader=d.fragmentShader.replace("void main() {",Z0+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),$u(d)},g.customProgramCacheKey=()=>"city"+m+s.nrm+(s.wet?"w":"")+(s.mk||""),g},c,l=new Promise(m=>c=m),h=new Vs().load(td()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());h.colorSpace=Rt,h.anisotropy=4;let u=new Gt({map:h,alphaTest:.45,side:Tt,roughness:.75});u.onBeforeCompile=m=>{m.uniforms.tm=kr,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+Ju).replace("#include <begin_vertex>",`#include <begin_vertex>
${Ku}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
`+Zu+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),$u(m)},u.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let A=new Gt({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Tt}),f=new Vs().load(td()+"t/mesh.webp?v="+(window.VER||1));f.wrapS=f.wrapT=Bn,f.colorSpace=Rt,f.anisotropy=8;let p=new Gt({map:f,transparent:!0,depthWrite:!1,roughness:.6});return p.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+Ju).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Ku),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
`+Zu+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),$u(m)},p.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:u,glass:A,mesh:p,all:[h,f],ready:l}}var ed=null;function id(){if(ed)return ed;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createImageData(i,i),s=new Float32Array(i*i),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),h=a()*6.283;return[Math.round(Math.cos(h)*l),Math.round(Math.sin(h)*l),a()*6.283,1/(l+1)]});for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=0;for(let[A,f,p,m]of o)u+=m*Math.sin((A*h+f*l)/i*6.2832+p);s[l*i+h]=u}for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=(g,d)=>s[(d+i)%i*i+(g+i)%i],A=(u(h-1,l)-u(h+1,l))*2.2,f=(u(h,l-1)-u(h,l+1))*2.2,p=Math.hypot(A,f,1),m=(l*i+h)*4;n.data[m]=A/p*127+128,n.data[m+1]=f/p*127+128,n.data[m+2]=127/p+128,n.data[m+3]=255}t.putImageData(n,0,0);let c=new Vi(e);return c.wrapS=c.wrapT=Bn,c.anisotropy=8,ed=c,c.keep=1,c}function ng(i,e,t){let n=id(),s=new Gt({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",Z0+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:kr,nm:{value:n}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new Qe(new gt(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,i,-100),r}var{sin:tC,cos:nC,abs:iC,min:ig,max:sg,hypot:sC,atan2:rC,PI:V2,random:aC,floor:oC}=Math,Q2=(i,e,t)=>(t=ig(1,sg(0,(t-i)/(e-i))),t*t*(3-2*t));function W2(i){let e=new Gt({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:i?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:kr,nm:{value:id()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${i?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",i?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(i?1:0),e}function rg(i){let e=new Ut,t=W2(0),n=i.w*i.h,s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),o=[];for(let f=0;f<i.h;f++)for(let p=0;p<i.w;p++){let m=f*i.w+p;s[m*3]=i.x0+p*i.s,s[m*3+1]=i.y,s[m*3+2]=i.z0+f*i.s,a[m*3+1]=1;let g=ig(p,f,i.w-1-p,i.h-1-f)*i.s;if(r[m]=i.d[m]/20,r[m]>4&&(r[m]=r[m]+(9-r[m])*Q2(14,0,g)),p&&f){let d=m-i.w-1,y=m-i.w,v=m-1;sg(i.d[d],i.d[y],i.d[v],i.d[m])>-8&&o.push(d,v,y,y,v,m)}}let c=new st;c.setAttribute("position",new He(s,3)),c.setAttribute("normal",new He(a,3)),c.setAttribute("dep",new He(r,1)),c.setIndex(o);let l=new Qe(c,t);l.renderOrder=3,e.add(l);let h=i.x0+(i.w-1)*i.s,u=i.z0+(i.h-1)*i.s,A=2600;for(let[f,p,m,g]of[[h,-A,A,A],[i.x0,-A,h,i.z0],[i.x0,u,h,A],[-A,-A,i.x0,A]]){let d=new gt(m-f,g-p).rotateX(-V2/2).translate((f+m)/2,i.y,(p+g)/2);d.setAttribute("dep",new He(new Float32Array(4).fill(9),1));let y=new Qe(d,t);y.renderOrder=3,e.add(y)}return e}window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);var{PI:q2,sin:fC,cos:uC,min:dC,max:pC,abs:mC}=Math,sd=i=>window.BASE+i+"?v="+window.VER,X2=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Y2=new Vs,eo=(i,e=1)=>new Promise(t=>Y2.load(sd("t/"+i+".webp"),n=>{e&&(n.colorSpace=Rt),n.wrapS=n.wrapT=Bn,n.anisotropy=8,t(n)},void 0,()=>t(null)));function Ml(i,e){let t=new z(...i.sun).normalize(),n={m:{value:null},on:{value:0},s:{value:t},off:{value:i.off},hz:{value:new we().setRGB(...i.hz)},mo:{value:new we().setRGB(...i.mo||[1,.9,.7])},k:{value:i.k||1}},s=new At({side:kt,depthWrite:!1,fog:!1,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${i.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new Qe(new xi(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(n.m.value=e,n.on.value=1,r):i.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(eo(i.sky||"sky").then(a=>{a&&(Ml.last=a,n.m.value=a,n.on.value=1,r.userData.done?.())}),r)}function ag(i,e){let t=new ks,n=Ml(e,Ml.last);n.scale.setScalar(50),t.add(n);let s=new Qe(new Ns(60,24).rotateX(-q2/2),new Lt({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new qs(i),a=r.fromScene(t,.015,.1,120);return r.dispose(),n.geometry.dispose(),n.material.dispose(),a}function j2(i,e,t="#ffffff"){let n=i.length,s=new wr,r=new gt(.867,1.04).translate(0,.52,0);s.index=r.index;for(let f of["position","uv","normal"])s.setAttribute(f,r.attributes[f]);let a=new Float32Array(n*3),o=new Float32Array(n*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,h=i.slice();for(let f=n-1;f>0;f--){let p=l()*(f+1)|0;[h[f],h[p]]=[h[p],h[f]]}h.forEach((f,p)=>{a.set([f[0],f[1],f[2]],p*3),o.set([l()*24|0,l(),.94+l()*.16,f[3]],p*4)}),s.setAttribute("iP",new dn(a,3)),s.setAttribute("iS",new dn(o,4)),s.instanceCount=n;let u=new Lt({color:t,alphaTest:.42,side:Tt});u.onBeforeCompile=f=>{Object.assign(f.uniforms,{uT:e.time,uH:e.hype}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let A=new Qe(s,u);return A.frustumCulled=!1,eo("fans").then(f=>{f&&(f.wrapS=f.wrapT=gi,f.anisotropy=4,u.map=f,u.needsUpdate=!0,A.visible=!0)}),A.visible=!1,A.userData.n=n,A}async function og(i,e,t,n=0){let s=i,[r,a]=await Promise.all([X0(sd(i+".bin")),new Promise((m,g)=>{let d=new Image;d.onload=()=>m(d),d.onerror=g,d.src=sd("t/sun-"+i+".webp")})]),o=!X2&&n<2,c=await K0(r.lay,o?768:512,o?512:256,o?8:4),l=new Xt(a);l.generateMipmaps=!0,l.minFilter=Gn,l.needsUpdate=!0;let h=r.marks.lights?[$0(r.marks.wety??0)]:null,u=tg(r.lay,c,l,r.sun,{nrm:n<4,leaf:e.leaf,mk:e.mk,wet:h&&h[0]}),A=new Ut,f=[];await u.ready;for(let m of r.m){let g=u[{detail:"solid",far:"solid"}[m.b]||m.b],d=new Qe(Y0(r,m),g);d.position.set(...m.ce),d.scale.setScalar(m.sc),d.updateMatrix(),d.matrixAutoUpdate=!1,d.receiveShadow=m.b==="ground",(m.b==="glass"||m.b==="mesh")&&(d.renderOrder=m.b==="mesh"?4:5),m.b==="detail"&&f.push(d),A.add(d)}if(j0(r),r.marks.sea)A.add(rg(r.marks.sea));else if(r.marks.water!==void 0){let m=ng(r.marks.water,0);e.wcol&&m.material.color.set(e.wcol),e.wenv&&(m.material.envMapIntensity=e.wenv),A.add(m)}if(r.marks.beam?.length){let m=[],g=[];for(let[v,x,M,_,b,E,B,C,P]of r.marks.beam){let I=[_-v,b-x,E-M],F=Math.hypot(I[0],I[2])||1,D=-I[2]/F,G=I[0]/F;for(let[V,H,K]of[[D,0,G],[I[0]/F*.8,0,I[2]/F*.8]]){let L=[v-V*B,x,M-K*B],O=[v+V*B,x,M+K*B],W=[_+V*C,b,E+K*C],ne=[_-V*C,b,E-K*C],ge=[v,x,M],Y=[_,b,E];for(let[ie,ae]of[[[L,ge,Y,ne],[0,P,0,0]],[[ge,O,W,Y],[P,0,0,0]]])for(let be of[0,1,2,0,2,3])m.push(...ie[be]),g.push(ae[be],ae[be],ae[be])}}let d=new st;d.setAttribute("position",new nt(m,3)),d.setAttribute("color",new nt(g,3));let y=new Qe(d,new Lt({vertexColors:!0,color:e.beam||"#dfeaff",blending:yi,transparent:!0,depthWrite:!1,side:Tt,fog:!1}));y.renderOrder=7,A.add(y)}let p=null;return r.marks.seats?.length&&t&&(p=j2(r.marks.seats,t,e.fan),A.add(p)),{G:A,J:r,sm:l,det:f,fan:p,wet:h&&((m,g)=>eg(h,r.marks.lights,m,null,g)),own:[c.A,c.N,l,...u.all]}}function lg(i,e,t,n,s,r={}){let a={gA:{value:null},gN:{value:null},ln:{value:s},sm:{value:null},rc:{value:new it(0,0,1,1)},on:{value:0},a:{value:new we(i.grass[0])},b:{value:new we(i.grass[1])},sz:{value:new it(t,n,r.n||9,r.along?1:0)},wet:{value:i.wet||0},fr:{value:i.frost||0},lg:{value:i.lglow||0},sc:{value:i.tex?.34:.52}},o=new Gt({roughness:.94,envMapIntensity:.35});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D gA,gN,ln,sm;uniform vec4 rc,sz;uniform vec3 a,b;uniform float on,wet,fr,lg,sc;vec3 lnG=vec3(0.);float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float sunk=1.;
#define SUNK (sunk*${(e.tmk||1).toFixed(2)})`).replace("#include <map_fragment>",`{float dz=-vViewPosition.z;dz=length(vViewPosition);float q=(sz.w>.5?vW.x/sz.x:vW.z/sz.y)*sz.z,e=fwidth(q)*.7+.012,st=smoothstep(-e,e,sin(q*3.14159)*.3183);vec3 g=mix(a,b,st);vec3 t1=texture2D(gA,vW.xz*sc).rgb,t2=texture2D(gA,vW.zx*.17+.3).rgb;float lu=dot(t1,vec3(.35,.55,.1))*1.9+dot(t2,vec3(.35,.55,.1))*1.9;lu=mix(lu,1.,.0);float bl=nn(vW.xz*vec2(70.,24.))*.6+nn(vW.xz*vec2(150.,60.))*.4,fd=smoothstep(26.,3.,dz);g*=mix(1.,.42+lu*${i.tex?".353":"2.1"},on*${i.tex?".95":".55"});g*=1.+(bl-.5)*.75*fd+(nn(vW.xz*.55)-.5)*.16+(nn(vW.xz*3.1)-.5)*.10;float ed=fr*smoothstep(sz.x-3.4,sz.x+1.,abs(vW.x)+nn(vW.xz*.9)*2.6)+fr*smoothstep(sz.y-3.4,sz.y+1.,abs(vW.z)+nn(vW.xz*.8)*2.6);g=mix(g,vec3(.78,.84,.90),clamp(ed,0.,1.)*.75*(.45+.55*nn(vW.xz*7.)));vec4 L4=texture2D(ln,vec2(vW.x/(2.*(sz.x+3.))+.5,.5-vW.z/(2.*(sz.y+3.))));g=mix(g,L4.rgb,L4.a*(.90-.22*bl*fd));lnG=L4.rgb*L4.a*lg;diffuseColor.rgb=g;sunk=on>.5&&${e.open?"false":"true"}?texture2D(sm,vec2((vW.x-rc.x)*rc.z,1.-(vW.z-rc.y)*rc.w)).r:1.;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;if(wet>0.){float w=smoothstep(.45,.75,nn(vW.xz*.6)*.7+nn(vW.xz*2.2)*.3)*wet;roughnessFactor=mix(roughnessFactor,.16,w);diffuseColor.rgb*=1.-.35*w;}").replace("#include <normal_fragment_maps>",`if(on>.5){float fd=smoothstep(30.,4.,length(vViewPosition));vec2 n2=(texture2D(gN,vW.xz*sc).xy-.5)*.9*fd;${i.bump?"{vec2 q=vW.xz*1.15;float e=.22,h0=nn(q)*.7+nn(q*2.1)*.3;n2+=vec2(h0-(nn(q+vec2(e,0.))*.7+nn((q+vec2(e,0.))*2.1)*.3),-(h0-(nn(q+vec2(0.,e))*.7+nn((q+vec2(0.,e))*2.1)*.3)))*"+i.bump.toFixed(2)+"*smoothstep(60.,8.,length(vViewPosition));}":""}normal=normalize((viewMatrix*vec4(n2.x,1.,-n2.y,0.)).xyz);}`)},J2(o),o.customProgramCacheKey=()=>"turf"+(e.open||0)+(i.bump||0),Promise.all([eo(i.tex||"grass"),eo((i.tex||"grass")+"_n",0)]).then(([c,l])=>{a.gA.value=c,a.gN.value=l,o.userData.g=1,a.sm.value&&(a.on.value=1)}),o.userData.sun=(c,l)=>{a.sm.value=c,a.rc.value.set(l[0],l[1],1/l[2],1/l[3]),o.userData.g&&(a.on.value=1)},o}var J2=i=>{let e=i.onBeforeCompile;i.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lnG;")}};var dt=Vt+W0,vt=bt+q0,zr=[{id:"park",name:"Lakeside Ground",bl:.6,ex:1.02,env:.72,grass:["#4f8020","#6d9e2c"],hemi:["#ffe0bc","#54603a",.85],boards:0,pack:"pl_lake",l:{sky:"sky3",sun:[-.12,.42,-.9],off:.283,col:"#ffd49a",int:4.6,hz:[1,.72,.5],mo:[1,.72,.36],fog:"#e8c29a",near:90,far:900,leaf:"leaf",wcol:"#1d5674",wenv:.95}},{id:"city",name:"City Stadium",bl:.5,ex:1.06,env:2,grass:["#377a22","#4d962c"],hemi:["#c8d8ff","#4a7038",.95],night:1,pack:"pl_city",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#f4f7ff",int:3.4,mk:.01,open:1,hz:[.03,.055,.13],mo:[0,0,0],fog:"#20335a",near:90,far:700,leaf:"leaf",gnd:"#3a6a2c",fan:"#e4eaf8",k:1.2}},{id:"winter",name:"Northern Arena",bl:.12,ex:.94,env:.8,grass:["#437f2c","#5a9a38"],hemi:["#dfeaff","#8a9a86",1],snow:1,frost:1,pack:"pl_north",l:{sky:"sky",sun:[.36,.44,-.82],off:.197,col:"#fff0d8",int:3.7,hz:[.7,.83,.96],fog:"#d4e4f4",near:90,far:1300,leaf:"leaf-frost",gnd:"#8a9a90"}},{id:"beach",name:"Crab Beach",ex:.98,bl:.05,env:.55,grass:["#cfa766","#d3ac6c"],tex:"sand",bump:1.6,line:"#2f5fd0",lw:.14,hemi:["#eaf6ff","#c8a870",.62],boards:0,flag:"#e8402a",goal:{color:"#c08a4e",emissiveIntensity:.03},pack:"pl_beach",l:{sky:"sky",sun:[-.42,.78,-.46],off:.379,col:"#fff2d8",int:3,hz:[.62,.82,.95],fog:"#cfe6ee",near:120,far:1200,leaf:"leaf-bay",gnd:"#d8b884"}},{id:"neon",name:"Neon Dome",ex:1.08,bl:.7,env:1.7,grass:["#0d4a1e","#115624"],wet:.8,line:"#46f4ff",lglow:1.6,hemi:["#a8b4ff","#2a4a4a",.8],boards:0,flag:"#ff4ad0",goal:{color:"#ffffff",emissiveIntensity:1.5},night:1,pack:"pl_neon",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#e8e6ff",int:3,mk:.01,open:1,hz:[.06,.035,.15],mo:[0,0,0],fog:"#2a1c5a",near:80,far:620,leaf:"leaf",gnd:"#1a4a3a",fan:"#d8d4f4",k:1.25}},{id:"moon",name:"The Moon",ex:1.05,bl:.15,env:.6,grass:["#70727b","#74767f"],tex:"sand",bump:1.3,hemi:["#8a94b4","#6a6a70",.6],boards:0,flag:"#7b4dff",goal:{color:"#cfd6e0",metalness:.85,roughness:.22,emissiveIntensity:.02},night:1,pack:"pl_moon",l:{sky:"none",sun:[-.5,.52,-.62],off:.606,col:"#ffffff",int:3.4,hz:[.004,.005,.012],mo:[1,1,1],fog:"#05060c",near:300,far:2e3,leaf:"leaf",gnd:"#70727c",stars:1,earth:[.985,.165,.03,.075]}},{id:"academy",name:"Training Centre",ex:1.02,bl:.25,env:.7,grass:["#3a7420","#54922e"],hemi:["#e4f0ff","#54703a",.75],boards:0,pack:"pl_academy",l:{sky:"sky",sun:[-.4,.62,-.66],off:.349,col:"#fff0cc",int:3.5,hz:[.62,.78,.92],fog:"#cfe2ee",near:120,far:1200,leaf:"leaf",gnd:"#5a7a34"}}],rd=18.5,ad=28.1;function K2(i="#ffffff",e=.1){let n=rd+3,s=ad+3,r=Ms(n*2*40,s*2*40,(a,o,c)=>{a.clearRect(0,0,o,c),a.translate(o/2,c/2),a.scale(40,40),a.strokeStyle=a.fillStyle=i,a.lineWidth=e,a.strokeRect(-Vt,-bt,Vt*2,bt*2),a.beginPath(),a.moveTo(-Vt,0),a.lineTo(Vt,0),a.stroke(),a.beginPath(),a.arc(0,0,3.8,0,7),a.stroke(),a.beginPath(),a.arc(0,0,.15,0,7),a.fill();for(let l of[-1,1]){let h=(A,f)=>a.strokeRect(-A,l>0?bt-f:-bt,A*2,f);h(...wl),h(...Yu),a.beginPath(),a.arc(0,l*(bt-ju),.13,0,7),a.fill(),a.beginPath();let u=l>0?-Math.PI/2:Math.PI/2;a.arc(0,l*(bt-wl[1]),2,u-Math.PI/2,u+Math.PI/2),a.stroke();for(let A of[-1,1]){a.beginPath();let f=Math.atan2(-l,-A);a.arc(A*Vt,l*bt,.7,f-Math.PI/4,f+Math.PI/4),a.stroke()}}});return r.anisotropy=8,r}function Z2(i,e,t){let n=!1,s=e.l,r={time:{value:0},hype:{value:.1}},a=B=>new Gt(B),o=[],c=B=>(i.add(B),o.push(B),B),l=(B,C,P={})=>{let I=new Qe(B,C);return I.receiveShadow=P.rs!==!1,I.castShadow=!!P.cs,c(I)};i.fog=new ba(s.fog,s.near,s.far);let h=c(Ml(s));h.userData.done=()=>{if(n||!t.r)return;let B=ag(t.r,s);E.env=B,i.environment=B.texture};let u=K2(e.line,e.lw),A=lg(e,s,rd,ad,u,{n:9});l(new gt(rd*2+3,ad*2+3).rotateX(-Math.PI/2),A);let f=l(new gt(260,260).rotateX(-Math.PI/2).translate(0,-.35,0),a({color:e.grass[0],roughness:1,envMapIntensity:.3}),{rs:!1}),p=Cu({add:c},(B,C,P)=>(e.goal&&Object.assign(C,{...e.goal,color:new we(e.goal.color)}),l(B,C,P)));if(e.boards!==0){let B=Eu(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),C=I=>a({map:I,roughness:.42,emissive:"#ffffff",emissiveMap:I,emissiveIntensity:e.night?.45:.16}),P=(I,F,D,G,V)=>{let H=B.clone();H.repeat.set(V,1),H.needsUpdate=!0;let K=l(new gt(I,Js),C(H));K.position.set(F,Js/2,D),K.rotation.y=G;let L=l(new Kt(I,.07,.14),a({color:"#f4f7fb",roughness:.4}));L.position.set(F,Js+.02,D),L.rotation.y=G};P(vt*2,dt,0,-Math.PI/2,1.7),P(vt*2,-dt,0,Math.PI/2,1.7);for(let I of[1,-1])P(dt*2,0,I*vt,I>0?Math.PI:0,1.15)}{let B=[],C=[];for(let P of[-1,1])for(let I of[-1,1]){let F=new jn(.018,.018,1.05,6);F.translate(P*Vt,.525,I*bt),B.push(F);let D=new gt(.34,.24);D.translate(.17,.92,0),D.rotateY(I>0?.5:-.5),D.translate(P*Vt,0,I*bt),C.push(D)}l(gn(B),a({color:"#ffffff",roughness:.5}),{cs:!0}),l(gn(C),a({color:e.flag||"#ffd23f",roughness:.8,side:Tt}),{cs:!0})}let m=new z,g=new z(...s.sun).normalize(),d=new Qs(s.col,s.int);d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-19,right:19,top:17,bottom:-17,near:2,far:70}),d.shadow.normalBias=.03,d.shadow.bias=-4e-4,d.shadow.radius=3,c(d),c(d.target),c(new xr(...e.hemi));let y=null,v=1,x=null;if(t.cam&&(t.cam.far=1400,t.cam.updateProjectionMatrix()),e.snow){let C=new st,P=new Float32Array(700*3);for(let I=0;I<700;I++)P[I*3]=(Math.random()-.5)*44,P[I*3+1]=Math.random()*14,P[I*3+2]=(Math.random()-.5)*66;C.setAttribute("position",new He(P,3)),y=c(new wa(C,new At({transparent:!0,depthWrite:!1,uniforms:{t:r.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),y.frustumCulled=!1}if(s.earth){let[B,C,P,I]=s.earth,F=c(new Qe(new gt(1,1),new Lt({color:"#ffffff",transparent:!0,fog:!1,depthWrite:!1})));F.visible=!1,F.renderOrder=-8,F.frustumCulled=!1,eo("earth").then(G=>{G&&(F.material.map=G,F.material.needsUpdate=!0,F.visible=!0)});let D=new z(B,C,P).normalize().multiplyScalar(900);F.scale.setScalar(900*I*2),F.onBeforeRender=(G,V,H)=>{F.position.copy(H.position).add(D),F.quaternion.copy(H.quaternion),F.updateMatrixWorld(),F.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,F.matrixWorld)}}let M=og(e.pack,s,r,t.q||0).then(B=>{if(n){B.G.traverse(C=>C.geometry?.dispose());for(let C of B.own)C.dispose();return}x=B,c(B.G),f.visible=!1,A.userData.sun(B.sm,B.J.sun),E.crowdShare(v),B.J.marks.rail&&b(B.J.marks.rail);for(let C of B.J.marks.glow||[]){let P=new br(new zs({map:t.glow,color:C[4]||"#ffffff",blending:yi,depthWrite:!1,fog:!1,opacity:C[5]||1}));P.position.set(C[0],C[1],C[2]),P.scale.setScalar(C[3]),c(P)}}).catch(B=>console.warn("ground",B)),_=null,b=B=>{let C=B.map(H=>new z(...H)),P=new _a(C),I=P.getLength(),F=a({color:"#d8202c",roughness:.28,metalness:.2,envMapIntensity:1.4,emissive:"#5a0810"}),D=new Lt({color:new we(1.5,1.15,.7)}),G=new Io(1.35,6.4,6,14).rotateX(Math.PI/2),V=new Kt(2.76,.85,6.2);_=[];for(let H=0;H<3;H++){let K=new Ut,L=new Qe(G,F),O=new Qe(V,D);L.scale.y=1.12,O.position.y=.25,K.add(L,O),c(K),_.push(K)}_.step=H=>_.forEach((K,L)=>{let O=((H*9+L*-9.4)%I+I)%I/I;P.getPointAt(O,K.position);let W=P.getTangentAt(O);K.rotation.y=Math.atan2(W.x,W.z),K.position.y+=1.75,K.visible=O>.03&&O<.97}),_.step(0)},E={u:r,nets:p,key:d,near:[],place:e,far:1400,ready:Promise.race([M,new Promise(B=>setTimeout(B,2e4))]),crowdShare(B){if(v=B,x){x.fan&&(x.fan.geometry.instanceCount=Math.round(x.fan.userData.n*B));for(let C of x.det)C.visible=B>.5}},hitNet(B,C,P,I){let F=p.find(D=>D.k===B);F.u.hit.value.set(C,P,B*Zn),F.u.amp.value=I,F.u.ht.value=0},update(B,C){r.time.value+=B,kr.value=r.time.value,_&&_.step(r.time.value+8);for(let P of p)P.u.ht.value+=B;d.target.position.set(C.x*.5,0,C.z),d.position.copy(d.target.position).addScaledVector(g,34),d.target.updateMatrixWorld(),x&&x.wet&&t.cam&&(t.cam.getWorldDirection(m),x.wet(t.cam.position,m))},dispose(){n=!0;for(let B of o)i.remove(B),B.traverse&&B.traverse(C=>{C.geometry&&C.geometry.dispose();let P=C.material;if(P){for(let I of["map","emissiveMap"])P[I]&&P[I]!==t.glow&&P[I].dispose();P.dispose()}}),B.shadow&&B.shadow.map&&B.shadow.map.dispose();if(u.dispose(),x)for(let B of x.own)B.dispose();E.env&&(i.environment===E.env.texture&&(i.environment=t.env||null),E.env.dispose())}};return E}function $2(i){let e=Math.min(44,Math.floor(2040/(vt*2+3))),t=(dt*2+3)*e,n=(vt*2+3)*e,s=Ms(t,n,r=>{r.save(),r.translate(t/2,n/2),r.scale(e,e);for(let o=0;o<18;o++)r.fillStyle=i.grass[o%2],r.fillRect(-dt-2,-vt+o*vt/9,dt*2+4,vt/9+.02);r.fillStyle=i.grass[1],r.fillRect(-dt-2,-vt-2,dt*2+4,2),r.fillRect(-dt-2,vt,dt*2+4,2);let a=fl(9);for(let o=0;o<5200;o++)r.fillStyle=a()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-dt-1.5+a()*(dt*2+3),-vt-1.5+a()*(vt*2+3),.03,.1+a()*.1);if(i.snow)for(let o=0;o<500;o++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((a()<.5?-1:1)*(dt-.1+a()*1.4),-vt+a()*vt*2,.1+a()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-Vt,-bt,Vt*2,bt*2),r.beginPath(),r.moveTo(-Vt,0),r.lineTo(Vt,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let o of[-1,1]){let c=(h,u)=>r.strokeRect(-h,o>0?bt-u:-bt,h*2,u);c(...wl),c(...Yu),r.beginPath(),r.arc(0,o*(bt-ju),.12,0,7),r.fill(),r.beginPath();let l=o>0?-Math.PI/2:Math.PI/2;r.arc(0,o*(bt-wl[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let h of[-1,1]){r.beginPath();let u=Math.atan2(-o,-h);r.arc(h*Vt,o*bt,.7,u-Math.PI/4,u+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function e_(i,e){let t=fl(21),n=Ms(1024,512,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a);let o=8,c=26;for(let l=0;l<o;l++)for(let h=-1;h<r/c+1;h++){let u=h*c+l%2*13,A=l*a/o;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(u,A+54,c,10),t()<.1)continue;let f=t()<.42?i[t()*i.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][t()*8|0],p=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][t()*5|0],m=t()<.24;s.fillStyle=f,s.beginPath(),s.roundRect(u+4,A+27+(m?-3:0),18,36,7),s.fill(),s.strokeStyle=m?p:f,s.lineWidth=5,s.lineCap="round",s.beginPath(),m&&(s.moveTo(u+6,A+32),s.lineTo(u+2,A+12),s.moveTo(u+20,A+32),s.lineTo(u+24,A+12)),s.stroke(),s.fillStyle=p,s.beginPath(),s.arc(u+13,A+19+(m?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][t()*5|0],s.beginPath(),s.arc(u+13,A+16.5+(m?-3:0),7.6,Math.PI,0),s.fill()}});return n.wrapS=n.wrapT=Bn,n.anisotropy=4,n}function cg(i,e,t){let n=zr[e]||zr[0];if(n.pack)return Z2(i,n,t);t.cam&&(t.cam.far=260,t.cam.updateProjectionMatrix());let s={time:{value:0},hype:{value:.1}},r=L=>new Gt(L),a=[],o=L=>(i.add(L),a.push(L),L),c=(L,O,W={})=>{let ne=new Qe(L,O);return ne.receiveShadow=W.rs!==!1,ne.castShadow=!!W.cs,o(ne)};i.fog=new ba(n.fog,55,170),o(new Qe(new xi(150,32,20),new At({side:kt,depthWrite:!1,fog:!1,uniforms:{a:{value:new we(n.top)},b:{value:new we(n.mid)},c:{value:new we(n.low)},n:{value:n.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:$2(n),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new gt(dt*2+3,vt*2+3).rotateX(-Math.PI/2),l),c(new gt(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:n.snow?"#93a5b8":"#39424f",roughness:1}));let h=Cu({add:o},c),u=Eu(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),A=L=>r({map:L,roughness:.42,emissive:"#ffffff",emissiveMap:L,emissiveIntensity:n.night?.4:.16}),f=[],p=(L,O,W,ne,ge)=>{let Y=u.clone();Y.repeat.set(ge,1),Y.needsUpdate=!0;let ie=c(new gt(L,Js),A(Y));ie.position.set(O,Js/2,W),ie.rotation.y=ne;let ae=c(new Kt(L,.07,.14),r({color:"#f4f7fb",roughness:.4}));return ae.position.set(O,Js+.02,W),ae.rotation.y=ne,[ie,ae]};p(vt*2,dt,0,-Math.PI/2,1.7),p(vt*2,-dt,0,Math.PI/2,1.7);for(let L of[1,-1]){let O=p(dt*2,0,L*vt,L>0?Math.PI:0,1.15);L<0&&f.push(...O)}{let L=[],O=[];for(let W of[-1,1])for(let ne of[-1,1]){let ge=new jn(.018,.018,1.05,6);ge.translate(W*Vt,.525,ne*bt),L.push(ge);let Y=new gt(.34,.24);Y.translate(.17,.92,0),Y.rotateY(ne>0?.5:-.5),Y.translate(W*Vt,0,ne*bt),O.push(Y)}c(gn(L),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(gn(O),r({color:"#ffd23f",roughness:.8,side:Tt}),{cs:!0})}let m=e_(t.colors,n.seat),g=new vr({map:m,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:n.night?.1:.04});g.onBeforeCompile=L=>{L.uniforms.uT=s.time,L.uniforms.uH=s.hype,L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let d=[],y=[],v=[],x=[],M=(L,O,W,ne,ge,Y,ie)=>{let ae=ie*.92,be=ie*.62,fe=[];for(let Ce=0;Ce<ie;Ce++){let Ye=new gt(L,1.12,Math.ceil(L/3),1),rt=Ye.attributes.uv,qe=(ie-1-Ce)%8/8;for(let xt=0;xt<rt.count;xt++)rt.setXY(xt,rt.getX(xt)*L/21+Ce*.137,qe+rt.getY(xt)/8);Ye.translate(0,ge+Ce*.62+.4,-Y-Ce*.92-.3),Ye.rotateY(ne),Ye.translate(O,0,W),y.push(Ye);let Bt=new Kt(L,.12,.92);Bt.translate(0,ge+Ce*.62-.08,-Y-Ce*.92-.4),Bt.rotateY(ne),Bt.translate(O,0,W),d.push(Bt)}let Fe=new Kt(L,1.15,.25);Fe.translate(0,ge-.45,-Y+.05),Fe.rotateY(ne),Fe.translate(O,0,W),d.push(Fe);let wt=new Kt(L,be+ge+1.4,.3);return wt.translate(0,(be+ge+1.4)/2-.5,-Y-ae-.2),wt.rotateY(ne),wt.translate(O,0,W),d.push(wt),[Y+ae,ge+be]};for(let[L,O,W,ne]of[[vt*2+9,-dt-1.2,0,Math.PI/2],[vt*2+9,dt+1.2,0,-Math.PI/2],[dt*2+6,0,vt+2.4,Math.PI]]){let[ge,Y]=M(L,O,W,ne,1.75,2,8);if(n.tiers>1&&([ge,Y]=M(L,O,W,ne,Y+1.7,ge-1.4,9)),n.roof){let ie=new Kt(L+2,.35,8.5);ie.rotateX(.1),ie.translate(0,Y+3.6,-ge+3.2),ie.rotateY(ne),ie.translate(O,0,W),v.push(ie);for(let ae=-3;ae<=3;ae++){let be=new jn(.12,.12,4,6);be.translate(ae*L/6.6,Y+1.7,-ge-.05),be.rotateY(ne),be.translate(O,0,W),x.push(be)}}}c(gn(y),g,{rs:!1}),c(gn(d),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})),v.length&&(c(gn(v),r({color:n.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(gn(x),r({color:"#8a93b5",roughness:.5,metalness:.5})));{y.length=d.length=0;let[L,O]=M(dt*2+6,0,-vt-2.4,0,1.75,2,8);n.tiers>1&&M(dt*2+6,0,-vt-2.4,0,O+1.7,L-1.4,9),f.push(c(gn(y),g,{rs:!1}),c(gn(d),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let _=fl(5),b=[];for(let L of[-1,1])for(let O=0;O<2;O++)for(let W=0;W<46;W++)_()<.9&&b.push([L*(dt+1.6+O*.8),.35+O*.42,-vt+.8+W*1.2+(_()-.5)*.4,-L*Math.PI/2]);for(let L=0;L<2;L++)for(let O=0;O<32;O++)_()<.92&&b.push([-dt+.9+O*1.12,.35+L*.42,vt+2.5+L*.8,Math.PI]);let E=[];for(let L=0;L<2;L++){for(let W of[-1,1]){let ne=new Kt(.8,.35+L*.42,vt*2+2);ne.translate(W*(dt+1.6+L*.8),(.35+L*.42)/2,0),E.push(ne)}let O=new Kt(dt*2+2,.35+L*.42,.8);O.translate(0,(.35+L*.42)/2,vt+2.5+L*.8),E.push(O)}c(gn(E),r({color:n.seat,roughness:.8}));let B=o(s0(s,240,b)),C=[],P=[];for(let[L,O]of[[dt+13,vt+10],[-dt-13,vt+10],[dt+15,-4],[-dt-15,-4]]){let W=n.tiers>1?21:15,ne=new jn(.22,.34,W,10);ne.translate(L,W/2,O),C.push(ne);let ge=Math.atan2(-L,-O*.5),Y=new Kt(5,2.8,.4);Y.rotateX(.4),Y.rotateY(ge),Y.translate(L,W+1,O),C.push(Y);for(let ie=0;ie<6;ie++)for(let ae=0;ae<3;ae++){let be=new Ns(.33,12);be.translate((ie-2.5)*.8,(ae-1)*.84,.22),be.rotateX(.4),be.rotateY(ge),be.translate(L,W+1,O),P.push(be)}if(n.night){let ie=new br(new zs({map:t.glow,blending:yi,depthWrite:!1,fog:!1}));ie.position.set(L*.98,W+1,O*.98),ie.scale.setScalar(15),o(ie)}}c(gn(C),r({color:"#59628a",roughness:.5,metalness:.5})),c(gn(P),new Lt({color:n.night?new we(4.5,4.4,4.1):new we("#f2f4f8")}),{rs:!1});let I=null;if(n.snow){let O=new st,W=new Float32Array(700*3);for(let ne=0;ne<700;ne++)W[ne*3]=(_()-.5)*34,W[ne*3+1]=_()*14,W[ne*3+2]=(_()-.5)*46;O.setAttribute("position",new He(W,3)),I=o(new wa(O,new At({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),I.frustumCulled=!1}let F=new Qs(n.key,n.kp);F.castShadow=!0,F.shadow.mapSize.set(2048,2048),Object.assign(F.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),F.shadow.normalBias=.03,F.shadow.bias=-4e-4,F.shadow.radius=3,o(F),o(F.target),o(new xr(...n.hemi));let D=new Qs(n.night?"#8fb0ff":n.mid,.9);D.position.set(-8,6,14),o(D);let G=[];B.traverse(L=>{L.isInstancedMesh&&G.push([L,L.count])});let[V,H,K]=n.sun;return{u:s,nets:h,key:F,near:f,place:n,crowdShare(L){for(let[O,W]of G)O.count=Math.round(W*L)},hitNet(L,O,W,ne){let ge=h.find(Y=>Y.k===L);ge.u.hit.value.set(O,W,L*Zn),ge.u.amp.value=ne,ge.u.ht.value=0},update(L,O){s.time.value+=L;for(let W of h)W.u.ht.value+=L;F.position.set(O.x*.5+V,H+4,O.z+K),F.target.position.set(O.x*.5,0,O.z),F.target.updateMatrixWorld()},dispose(){for(let L of a)i.remove(L),L.traverse&&L.traverse(O=>{O.geometry&&O.geometry.dispose();let W=O.material;if(W){for(let ne of["map","emissiveMap"])W[ne]&&W[ne]!==t.glow&&W[ne].dispose();W.dispose()}}),L.shadow&&L.shadow.map&&L.shadow.map.dispose()}}}var ug=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],hg=null,mA=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},t_=()=>"kickademy.hero."+mA(),Ag={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},gA=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+mA())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function n_(i){let e=Sl(i),t=gA(),n={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in Ag.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Ag[e][s])+(a>0?Math.min(2,a):0))}return n}var Sl=(i="kian")=>{let e=hg;try{e=localStorage.getItem(t_())||hg}catch{}return ug.some(t=>t.id===e)?e:i};var od=i=>{let e=Sl(i);return ug.find(t=>t.id===e)},dg=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],fg=()=>"kickademy.spend."+mA(),i_=i=>{let e=gA(),t=e&&e.heroes[Sl(i)];return t&&t.free>0?+t.free:0};function s_(i,e){let t=gA(),n=Sl(e),s=t&&t.heroes[n];if(!s||!(s.free>0)||!dg.some(r=>r[0]===i)||!(s.skills[i]<(t.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(fg())||"[]");r.push([n,i]),localStorage.setItem(fg(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+mA(),JSON.stringify(t))}catch{return!1}return!0}function r_(i,e){let t=gA();if(!t)return"";let n=Sl(i),s=t.heroes[n];if(!s||!s.skills)return"";let r=t.max||8,a=n_(i),o=i_(i),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${dg.map(([l,h])=>{let u=+s.skills[l]||0,A=a[l]-u;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${a[l]} of ${r+2}">${Array.from({length:r+2},(f,p)=>`<i class="${p<u?"on":p<u+A?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${u>=r?"disabled":""} aria-label="Add a point to ${h}">${u>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let e=i.target.closest&&i.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");s_(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=r_(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var pg=[{id:1,name:"Scan before you receive",heading:"A pass is coming!",clue:"You\u2019re blue number 7. What should you do before the ball reaches you?",options:["Watch only the ball","Look over your shoulder","Run toward the defender","Stand still and look down"],key:1,why:"A quick look shows you the defender on the left. Look back at the ball and guide it into space on the right."},{id:2,name:"Shield the ball",heading:"Red is closing in!",clue:"You\u2019re number 7. How can you protect the ball while your teammate gets free?",options:["Kick the ball far ahead","Turn to face the defender","Keep the ball next to red","Put your body between red and the ball"],key:3,why:"Turn sideways and bend your knees. Use the foot farthest from the defender to keep the ball close. No pushing!"},{id:3,name:"Pass and move",heading:"You pass to number 4.",clue:"The defender blocks your path. What should you do right after you pass?",options:["Run into space past red","Stay where you are","Follow the ball to number 4","Stand next to the defender"],key:0,why:"Run around the defender so number 4 can see you. Call for the ball to complete a one-two."},{id:4,name:"Escape the pressure",heading:"Two defenders trap you!",clue:"You\u2019re number 7 by the sideline. Which move helps your team keep the ball?",options:["Dribble between both defenders","Kick it over the sideline","Pass back to number 4","Wait for red to get closer"],key:2,why:"Number 4 has room to turn and pass across to number 9. A short pass back can open up the whole pitch."},{id:5,name:"Cushion a fast pass",heading:"That pass is fast!",clue:"How do you stop the ball from bouncing away on your first touch?",options:["Hold your foot stiff","Swing hard at the ball","Let your foot move back a little","Jump over the ball"],key:2,why:"A soft foot takes speed off the pass. Keep the ball within one step so you can look up."},{id:6,name:"Meet the pass",heading:"A slow pass is coming.",clue:"Red is racing for the ball. How can you get there first?",options:["Step toward the pass","Wait where you are","Run away from the ball","Stand next to number 9"],key:0,why:"Meet a slow pass before the defender can reach it. Take your next touch into open grass."},{id:7,name:"Receive on the back foot",heading:"You have room to turn.",clue:"The pass is coming from your left. How can you face number 9 on your right quickly?",options:["Turn your back to nine","Stop it and face number 4","Kick it back without looking","Receive on the foot farther from four"],key:3,why:"Turn halfway before the ball arrives. Let it roll across your body to the foot farther from the passer."},{id:8,name:"Keep it in play",heading:"The ball might roll out!",clue:"You\u2019re close to the bottom sideline. Where should your next touch go?",options:["Along the line toward red","Back inside the field","Over the white line","Straight at the defender"],key:1,why:"A small touch toward the middle keeps the ball in play and gives you room to pass."},{id:9,name:"The pullback",heading:"Your path is blocked.",clue:"You have space behind you. How can you turn back with the ball?",options:["Roll it back with your sole","Take a long touch toward red","Step over it and leave it","Try to jump past red"],key:0,why:"Slow down, roll the ball back with the bottom of your foot and turn to find number 4."},{id:10,name:"The inside cut",heading:"Red is running beside you.",clue:"The defender is moving fast along the line. How can you get into the open middle?",options:["Race closer to the line","Push it straight ahead","Cut inside with your foot","Leave the ball behind"],key:2,why:"Touch the ball across your path with the inside of your foot. Red keeps going while you change direction."},{id:11,name:"Change your pace",heading:"There\u2019s a gap ahead!",clue:"You\u2019ve kept the ball close. How can you use the open grass before red catches you?",options:["Stop and wait for red","Push it a step ahead and speed up","Kick it as far as you can","Run back toward red"],key:1,why:"Use small touches in tight spaces. When you have room, take a slightly longer touch and catch up to it."},{id:12,name:"Fake one way",heading:"Can you fool red?",clue:"You want to go right past one defender. What could get red moving left?",options:["Keep staring right","Run straight at red","Kick the ball left and leave it","Lean left, then tap the ball right"],key:3,why:"A shoulder fake can make red step the wrong way. Keep the ball close until the gap opens."},{id:13,name:"Make a triangle",heading:"You\u2019re all in a line.",clue:"Red blocks the straight pass to number 9. Where can you move to help?",options:["Stand behind red","Move right next to four","Move out to form a triangle","Stay on the same line"],key:2,why:"Moving to one side opens two passing lanes. Four can pass to you, then you can find nine."},{id:14,name:"Give your team width",heading:"It\u2019s crowded here!",clue:"Your team has the ball. How can you give number 4 more space to play?",options:["Move wide into open grass","Run up to four","Stand between the defenders","Follow nine into the crowd"],key:0,why:"Spread out to make the pitch bigger for your team. Stay inside the line and call when you are free."},{id:15,name:"Support from behind",heading:"Four needs help!",clue:"Two defenders are closing in on your teammate. How can you offer a safe pass back?",options:["Hide behind a defender","Run farther ahead","Stand beside number 9","Drop back at an angle"],key:3,why:"Move behind the ball where four can see you. A diagonal pass back gives you room to switch sides."},{id:16,name:"Lose your marker",heading:"Red follows you everywhere.",clue:"How can you lose the defender and get a pass from number 4?",options:["Stay beside the defender","Move away, then dart back","Walk slowly in one direction","Wait for red to leave"],key:1,why:"Take your marker away from the ball. Change direction quickly and come back to meet the pass."},{id:17,name:"Two against one",heading:"Two blues against one red.",clue:"You\u2019re dribbling forward. When is the best time to pass to number 4?",options:["When red steps toward you","After red wins the ball","When red blocks four","When four stops running"],key:0,why:"Draw red toward you, then pass while your teammate is free. Keep moving to help again."},{id:18,name:"Lay it off",heading:"No room to turn!",clue:"Number 4 passes to you and stays free. Red is tight behind you. What\u2019s the safest move?",options:["Turn straight into red","Wait for red to come closer","Gently pass it back to four","Flick the ball up high"],key:2,why:"Meet the ball and lay it back into the path of your teammate. Then move sideways to get free."},{id:19,name:"Use a third player",heading:"Red blocks number 9.",clue:"Nine is making a run. Who can help the ball get there without forcing a pass through red?",options:["Pass straight at red","Play through number 4","Wait until nine turns back","Run toward the sideline"],key:1,why:"Use four as the link. While the ball moves to four, nine runs into a new passing lane."},{id:20,name:"Lead a runner",heading:"Nine is on the move!",clue:"Your teammate is running right into open space. Where should you aim your pass?",options:["Behind their heels","Right at the defender","At the spot nine just left","A few steps ahead of nine"],key:3,why:"Roll the ball into your teammate\u2019s path. A well-timed pass lets nine keep running without stopping."},{id:21,name:"A short corner",heading:"It\u2019s your corner kick.",clue:"Red is crowding the goal area. Number 4 is free nearby. How can you keep the ball?",options:["Kick straight at the crowd","Dribble away without a pass","Play a short corner to four","Wait until four is marked"],key:2,why:"A short corner uses the free player. Pass along the ground and move away from the flag to help again."},{id:22,name:"Help at a throw-in",heading:"Four has a throw-in.",clue:"You\u2019re marked. What should you do before your teammate throws the ball?",options:["Stand right beside red","Move into a gap and call","Step off the pitch","Turn away from the thrower"],key:1,why:"Move before the throw to give four a target. Control the ball, then look for the return pass."},{id:23,name:"Build from the back",heading:"Your keeper has the ball.",clue:"Red guards the middle. How can you help your keeper start a safe attack?",options:["Stand behind red","Run back into the goal","Join the crowd in the middle","Move wide to open a passing lane"],key:3,why:"Move out where your keeper can see you. Turn toward the field and look up the wing for number 9."},{id:24,name:"Keep a loose ball",heading:"You win a loose ball!",clue:"Red is rushing toward you. What should you do with your first touch?",options:["Take it away from red","Stop and wait for contact","Turn toward red","Kick it up in the air"],key:0,why:"A first touch away from pressure gives you time to find a teammate. Make the next pass simple."}];var o_={1:{y:[0,0],a:[-6,1.5],b:[6,-1],r:[[-2.8,3.4],[4,2.6]],ball:"a",pre:"a:-5.6,1.4~ r1:-2.2,2.4~",good:"y?;a>y r1:-1.2,1.2;y:2.6,-1.6! r1:0,-.2;y>b;b:8,-1",bad:"a>y r1:-.6,.7!;r1=y;r1:-3.5,-1.5!"},2:{y:[0,0],a:[-4,-2.5],b:[5,2],r:[[-2.6,1],[-3,-1.2]],ball:"y",pre:"r1:-1.6,.6~",good:"y:.8,-.3~ r1:-.5,.1~;y:1.3,-.6~ r1:.2,-.1~ a:-1.4,-3.6! r2:-2.8,-2.4;y>a;a:2,-3.7 y:3.4,0",bad:"y:-.5,.3~;r1=y;r1:-4,1.4!"},3:{y:[-3,0],a:[0,-3],b:[7,3],r:[[0,.3]],ball:"y",good:"y>a;y:3.4,1! r1:.9,-1~;a>y;y:6.4,1.2!",bad:"y>a;r1:.3,-2.1!;r1=a;r1:-3,-2!"},4:{o:[0,6.4],y:[3,3.4],a:[-1.8,2.2],b:[1,-4],r:[[4.8,2.4],[2.4,1.4]],ball:"y",good:"y>a r2:.8,1.4;a:-2.2,.2 r2:-.6,.9;a>b;b:5,-3.7!",bad:"y:4.4,3;r1=y;r1:0,2.4!"},5:{y:[0,0],a:[-6.5,0],b:[6,1],r:[[3.4,-2.6]],ball:"a",good:"a>>y;y:.7,.3~;y>b;b:8.4,1",bad:"a>>2.6,-1.6;r1=.;r1:0,-3.8!"},6:{y:[2,0],a:[-7,-.5],b:[6.4,1.5],r:[[-.4,4.2]],ball:"a",good:"a>-y y:-1.6,-.2! r1:-1,2.6;y:1.8,-2! r1:0,.2;y>b;b:8.2,1.4",bad:"a>-1,-.2 r1:-1.4,1.2;r1=.;r1:-3,3!"},7:{y:[0,0],a:[-6,1],b:[6.5,-1],r:[[3.2,3]],ball:"a",good:"a>y;y*turn;y:1.8,-.4;y>b;b:8.2,-1",bad:"a>y r1:1.8,1.4;y:-.9,.3~ r1:.4,.5!;r1=y;r1:-3,2!"},8:{o:[0,6.4],y:[-.4,3.2],a:[-3,-1],b:[4.4,-1],r:[[3.2,3.2]],ball:"y",pre:"y:.4,3.5~",good:"y:1.4,1.2! r1:2.4,2.6;y>b;b:6.4,-1",bad:"y:1.8,4.55!;.5"},9:{y:[0,0],a:[-5,-1],b:[6,2.5],r:[[1.8,0]],ball:"y",good:"y*roll;y:-1.6,-.4 r1:.7,0~;y>a;a:-3.6,-3",bad:"y:1,.1~;r1=y;r1:-2.4,2!"},10:{o:[0,6.4],y:[-6,3.2],a:[-5,-2],b:[6,-2],r:[[-4.4,3.8]],ball:"y",pre:"y:-2,3.2 r1:-.2,3.8",good:"y:-.2,.6! r1:2.8,3.8;y:2.6,-.6;y>b;b:8,-2",bad:"y:.6,3.8 r1:1.3,3.9~;r1=y;r1:-2.4,3!"},11:{y:[-4,0],a:[-2,-3.4],b:[7,2],r:[[-5.8,.9]],ball:"y",good:"y:3,.2!! r1:-.6,.6;y>b;b:8.8,1.6",bad:"y*trap r1:-4.7,.3;r1=y;r1:-7.4,1.4!"},12:{y:[-1.6,0],a:[-4,-2.8],b:[6,-2],r:[[1.4,0]],ball:"y",good:"y*step r1:1.4,1.2;y:1.6,-1.4!;y:4,-1.6!;y>b;b:8,-2",bad:"y:.8,0;r1=y;r1:-3,1!"},13:{y:[-2,0],a:[-6,0],b:[6,0],r:[[1.6,0]],ball:"a",good:"y:-.4,-3.2!;a>y r1:.8,-1~;y>b;b:8,0",bad:"a>y;y:.6,0;r1=y;r1:-3,2!"},14:{y:[-2.4,2.4],a:[-5,1],b:[-3,-1.8],r:[[-3.4,2.2],[-4,-.4],[-2,0]],ball:"a",good:"y:4.6,2.8! r1:-1,2.4;a^y;y:7.4,1.4!",bad:"y:-3.9,1.7~ r1:-3.4,1.9~;a>y;r1=y;r1:-1,3.4!"},15:{y:[6,1],a:[2,3],b:[7,-3],r:[[3.6,3.2],[2.9,1.6]],ball:"a",good:"y:-1.4,.8!;a>y r2:1,1.4;y>b;b:8.6,-2.6",bad:"y:8,2! r1:2.8,3.1~;r1=a;r1:0,0!"},16:{y:[0,1],a:[-6,-1],b:[6,-2],r:[[1,1.7]],ball:"a",good:"y:2.6,2.8 r1:3,3.2;y:-1.2,-.6!! r1:1.2,1.4;a>y;y>b;b:8,-2",bad:"a>y r1:.3,.9;r1=y;r1:-3,3!"},17:{y:[-4.6,1],a:[-4,-2.2],b:[-6,3.6],r:[[2,0]],ball:"y",good:"y:-.4,.7 a:-.2,-2.4 r1:1,.6;y>a;a:5.6,-1.6! y:4,1.4!",bad:"y:1,.5 a:.4,-2.4 r1:1.8,.5~;r1=y;r1:-2,2.6!"},18:{y:[0,0],a:[-5,0],b:[4,-3.2],r:[[1,.2]],ball:"a",good:"a>y;y>a;a:-3,-2.2 y:-1,1.6;a>b;b:6.6,-3",bad:"a>y;y:.5,.1~;r1=y;r1:-3,2!"},19:{y:[-4,0],a:[-1,-3.2],b:[4,.2],r:[[0,0]],ball:"y",good:"y>a b:5.4,-.6 r1:-.2,-1.1;a>b;b:8,-.5!",bad:"y>r1;r1:-3,2.4!"},20:{y:[-4,-1],a:[-6,2.4],b:[-1,2],r:[[-2,2.9]],ball:"y",good:"b:4.6,1.6!! y>>5.4,1.4 r1:2,2.2!;b=.;b:8.4,.6!",bad:"b:3,1.8! y>-1.4,2.1 r1:-1.5,2.4~;r1=.;r1:-4.6,3!"},21:{o:[9,6.4],y:[7,3.7],a:[4.2,3.3],b:[3.2,-.8],r:[[2.6,.4],[3.9,-1.4],[2.2,-2.2]],ball:"y",good:"y>a;y:5.4,1.4 a:3,3.4~;a>y;y:4.6,2.4",bad:"y^2.9,0;r1=.;r1:-1.4,1!"},22:{o:[0,6.4],throw:1,y:[0,1.4],a:[-2,4.25],b:[5,-2],r:[[.8,1.9]],ball:"a",good:"y*call;y:-3.6,1.2! r1:-1.6,1.7;a^y;y:-2,-.8;y>b;b:7,-2",bad:"a^y r1:.3,1.7~;r1=y;r1:-3,0!"},23:{o:[-8.6,0],y:[-3.4,-.4],k:[-7,0],a:[-3.6,3.6],r:[[-1.4,0]],ball:"k",good:"y:-2.6,-4! r1:-2,-1.2~;k>y;y:2.4,-3.6!",bad:"k>y r1:-2.4,-.2;r1=y;r1>H"},24:{y:[-3.4,-.6],a:[-5.4,1.8],b:[5.4,-3],r:[[4,2.8]],ball:[0,0],good:"y=. r1:1.8,1.1;y:1.2,-2.4! r1:.8,-.6;y>b;b:7.6,-3",bad:"y=. r1:1.4,.9;y*trap r1:.7,.3;r1=y;r1:-3,2!"},25:{o:[-6,0],y:[1.4,3],a:[-3,-3],k:[-9.6,0],r:[[5,0]],ball:"r1",good:"y:-1.4,.2! r1:2.4,0;r1:.2,0~ y:-2,0~;y=r1;y>a;a:2,-3",bad:"y:3.4,2.4~ r1:2,0;r1:-4.4,0!;r1>H"},26:{o:[-6,0],y:[-1,0],a:[-4.4,-3],k:[-9.6,0],r:[[4.6,.3]],ball:"r1",good:"y:-1.6,0~ r1:2,.2;y:-3.4,.4~ r1:-1,.6~ a:-3,-1.6!;y:-3.8,.4~ r1:-1.8,.4~ a:-2.4,-.4!;a=r1;a:1.4,-2",bad:"y:1.8,.2!! r1:3,.2~;r1:0,2!;r1:-4,1!;r1>H"},27:{o:[-6,0],y:[-3,-3],a:[0,1.6],k:[-9.6,0],r:[[3,1.8],[2.4,-2.6]],ball:"r1",good:"y:-2.2,.2! r1:1.4,1.7~;r1:0,.4! a:.9,1.8~;y=r1;y:0,-2!;y>4,-3.4;y=.",bad:"y:3.4,-3.4 r1:1.4,1.7~;r1:-.6,.2!;r1:-4.6,0!;r1>H"},28:{o:[-6,0],y:[-1.4,.4],a:[-5,2.6],k:[-9.6,0],r:[[1.4,.4]],ball:"r1",good:"r1*step y:-1.8,.4~;r1:-.6,.4~ y:-2.2,.4~;y=r1;y>a;a:0,3",bad:"r1*step y:1.2,1.2!!;r1:-1,-.6!;r1:-4.4,0!;r1>H"},29:{y:[1,0],a:[-4,2],b:[4.6,2.6],r:[[2.2,-.4],[-2,-2.8]],ball:"y",pre:"r1=y;r1:1.4,-1.2~",good:"y:1.2,-.7!!;y=r1;y:3,.6!;y>b;b:7,2.4",bad:"y*trap;r1>r2;r2:-6,-2!"},30:{o:[9,0],y:[-1.6,1.2],a:[-4,-3],b:[1.4,-3.6],g:[7,.2],r:[[-3.4,2.2]],ball:"y",pre:"y:1,.9",good:"y:2.6,.7~ g:5.8,.4~;y>GL",bad:"y:3.4,.6 g:4.6,.5;g=y;g:6,2"},31:{o:[9,0],y:[.6,-2],a:[-1.4,2],b:[-4,-3.4],g:[7.2,0],r:[[1.8,.8]],ball:"a",good:"y:3.4,-1!;a>>g y:4.6,-.8;g>5.6,-1.4 y:5.2,-1.2;y=.;y>G",bad:"a>>g y:.2,-2.2~;g>5,-1.4 r1:4,-.6!;r1=.;r1:0,-3.4!"},32:{o:[9,0],y:[1,2.4],a:[-3.4,2],b:[1.6,-2.4],g:[7,.6],r:[[4,1.9]],ball:"y",good:"y:2.4,2.4~ g:6.6,1.6 b:4.2,-1.4!;y>b;b>G",bad:"y:2.8,2.3~ g:6.4,1.7 r1:3.7,2.1~;y>r1;r1:-1,3.6!"},33:{o:[9,2],y:[1,3.6],a:[-1.6,0],b:[3.6,-2.6],g:[7,-1.6],r:[[3.6,-1.4],[4.6,.2]],ball:"y",pre:"y:4.6,4",good:"y:5.8,3.6 a:1.4,.4!;y>a r2:4,1.2~;a>G",bad:"y^6.2,-1.6;g=.;g:7,-3"},34:{o:[9,2],y:[0,3.8],a:[-3,-.4],b:[3,-1],g:[7.2,-1.8],r:[[4.4,-2],[2.2,.8]],ball:"y",pre:"y:3,4.2",good:"y?;b:5,-3.6! r1:4.6,-1.4~;y^b;b*head;b>G",bad:"y^4.3,-1.6;r1=.;r1:0,-2.4!"},35:{y:[-4,2.4],a:[-6,-.6],b:[4.6,-3.6],c:[-1.6,3.6],r:[[-2.6,2.2],[-3,.6],[-.8,2.2]],ball:"y",good:"y>a r2:-4.4,-.2~;a^b;b:8,-2.8!",bad:"y>c r1:-1.9,3!;r1=c;r1:-6.4,3!"},36:{y:[-3.4,0],a:[1.6,-2.6],b:[7,2.4],r:[[0,.2],[2.8,-2.2]],ball:"y",good:"y>>a;a>4.4,.6 y:3.8,.6!! r1:1.6,-.4~;y=.;y>b;b:8.6,1.6",bad:"y>>a;a:1.4,-2.4~;r2=a;r2:-2.6,-3!"},37:{y:[-3,0],a:[2,3],b:[2.4,-3],r:[[0,0]],ball:"y",good:"y*step r1:.2,1.8!;y>b;b:6.4,-2.4!",bad:"y>1,-1.6 r1:.8,-1.4!;r1=.;r1:-3,-2.6!"},38:{y:[-4,0],a:[-5.6,3],b:[3,0],r:[[3.4,1.1]],ball:"y",good:"y>3,-1.1 b:2.8,-.8~;b=. r1:3.4,.4~;b:6.4,-2!",bad:"y>3,.9 r1:3,.95~;r1=.;r1:-1,3!"},39:{y:[-4,0],a:[-5,-3],b:[0,2],r:[[1.4,1],[1.6,-1.6]],ball:"y",good:"b:5,.2!! y>>5.6,0 r1:3,.8!;b=.;b:8.6,0!",bad:"y>r1;r1:-3,2.6!"},40:{y:[2,-2.6],a:[-3,1],b:[-2,2.6],r:[[-2,1],[-3.4,2.2]],ball:"a",good:"y:4.6,-2.6 r1:-2.4,1.2~;a>y;y:8,-1.6!",bad:"y:-1.8,.2! ;a>y r1:-1.8,.6~;r1=y;r1:2.4,1!"},41:{o:[-3,0],y:[-1.6,-.4],a:[-1,3.2],b:[4,-2],k:[-12.6,0],r:[[3,.4]],ball:"a",good:"a:3.6,3.4! y:-2.4,2.2!;r1=a r1:3,2.4;r1>-1.6,2.6 y:-2,2.4~;y=.;y>b;b:6.6,-2",bad:"a:3.6,3.4! y:2.4,.2!;r1=a;r1:-3,2.8!;r1:-6.4,2!"},42:{o:[7,0],y:[-3.6,-1],a:[-5.4,2.6],b:[3,2],g:[9.2,0],r:[[3.2,.6],[3.2,-2.4]],ball:"y",good:"b:2.6,2~ y:-2.6,-.8~;y>>6.4,1.4 b:5.6,1.4!!;b=.;b>G",bad:"b:5.4,2!;y>>b;b*trap;.4"},43:{o:[-4,0],y:[-1.4,0],a:[-3,3.2],b:[4,2.6],k:[-11.6,0],r:[[1.8,2.4]],ball:"r1",good:"y:-4.4,.6! a:-4.6,2.6! r1:-.6,2;r1:-2.4,1.6~;y=r1;y>b;b:7,2.4",bad:"r1:-1.4,2! y:-.6,.6~;r1:-6,1!!;r1>H"},44:{y:[-1,-2.8],a:[-4,0],b:[2.6,0],r:[[2,1],[-2.4,2]],ball:"a",good:"b:-.8,1 r1:-.2,1.6;y:3.4,-.6!;a>y;y:7.4,0!",bad:"b:-.8,1 r1:-.2,1.6;y:-2,-.6;a>y r1:-1.6,-.2!;r1=y;r1:2.4,2.6!"},45:{y:[-4,0],a:[-6,2.6],b:[2.6,1.4],r:[[-2.6,-1.4],[4.6,-2.6]],ball:"y",good:"y?;y>>b r1:-3,-.6~;b:7.6,.8!!",bad:"y:-5.6,-.6~ r1:-4.6,-.6! r2:1,.4!;r1=y;r1:-7,-2!"},46:{y:[-4,0],a:[-4.6,-2.4],b:[-4.2,2.4],r:[[2.4,.7],[2.4,-.9]],ball:"y",good:"y:-.6,0 a:1.6,-3.6! b:1.6,3.6! r1:1.2,.7~;y>b;b:6,2.4! a:5.6,-2!;b>a;a:7.6,-1.4!",bad:"y:-.4,0 a:-.8,-1! b:-.8,1! r1:.8,.4~ r2:.8,-.4~;r1=y;r1:-3.4,1!"},47:{y:[-5,0],a:[-5.6,-3],b:[5,3],r:[[4.4,0],[5.8,2.4]],ball:"y",good:"y:1.8,0!! r1:3.4,.1~;y>b;b:8.2,2.2",bad:"y>1,1.4 r1:1.4,1.2!;r1=.;r1:-2.6,.6!"},48:{y:[0,1],a:[-4.4,-1],b:[4.6,2.4],k:[-8,1],r:[[2,1.4],[1,-1.6]],ball:"y",good:"y>a r1:.4,.4;a>k r2:-2.6,-1.2;k>-4.4,3.2 y:-4,3!;y=.",bad:"y^3.4,2 r1:3.2,2;r1=.;r1:-1.4,2!"},49:{o:[0,3],y:[-5,2.6],a:[-1.4,.6],b:[5,-2.6],r:[[.6,.8]],ball:"a",good:"y:1.6,4!! r1:-.2,.8~;a>y;y:6,3.6!;y>b;b:7.4,-2.4",bad:"y:-3,1~;a:-.4,.7~;r1=a;r1:-4,2.6!"},50:{y:[-4.6,-1.4],a:[1,0],b:[5,2.4],r:[[3.6,1.4]],ball:"y",good:"y>a r1:2.4,.6;y*call r1:1.7,.2~;a>y;y>4,-2.8 b:3.4,-2.4!;b=.",bad:"y>a r1:2.2,.5!;a:1.3,.1~;r1=a;r1:-2,2!"},51:{y:[-1,0],a:[-4.6,2.6],b:[5,-2],r:[[1.4,1]],ball:"y",pre:"y>.8,.6;r1=.",good:"y:-2.6,.6! r1:-.4,.9~;r1:-1.7,.7~;y=r1;y>a;a:-1,3.2",bad:"y*trap;r1:-3,1!;r1:-6.4,1!"},52:{o:[0,6.4],y:[.6,1.2],a:[-3.4,2.8],b:[5,-1],r:[[3,2]],ball:[2,3.9],good:"y=. r1:2.6,3.6~;y:3.8,1!;y>b;b:7.2,-1",bad:"y*call r1:2.2,3.7~;r1=.;r1:-2,2!"},53:{o:[9,0],y:[-1,-1.8],a:[-4,2],b:[2.4,3],g:[7.2,-.2],r:[[2.6,-.5]],ball:"y",good:"y:2,-2.2! r1:2.8,-1.1~;y>G",bad:"y:2,-1.2~ r1:2.3,-1.1~;r1=y;r1:-2,0!"},54:{o:[-9,0],y:[1,1],a:[-1,-3.4],k:[-6.4,0],r:[[2.6,1.2],[0,-1.4]],ball:"y",good:"k:-6,3 ;y>k r1:-.8,2~;k>a r2:-1,-1.6~;a:3,-3.4!",bad:"k:-5.4,2.6;y>>-7.8,.2;.4"}},pt=(i,e,t,n,s,r,a)=>({id:i,name:e,heading:t,clue:n,options:s,key:r,why:a}),l_=[pt(25,"Get goal side","Red is running at your goal!","Where should you run to stop the attack?",["Straight at red\u2019s back","Between red and your goal","To the sideline","Next to your goalkeeper"],1,"Goal side means you stand between the ball and your goal. From there you can block the way and win it."),pt(26,"Slow red down","You\u2019re the only defender.","Help is on the way. What should you do until it gets here?",["Sprint in and slide","Turn your back","Run off the pitch","Back off slowly and stay in front"],3,"Stay on your toes, move back with red and buy time. When number 4 arrives, you win the ball together."),pt(27,"Cover your teammate","Four is facing red one on one.","How can you help number 4 defend?",["Stand behind four at an angle","Press the same red together","Run up to attack","Wait on the other side"],0,"If red gets past number 4, you\u2019re already there. That is called cover."),pt(28,"Don\u2019t fall for the trick","Red is doing a step-over!","What should you watch?",["Red\u2019s eyes","Red\u2019s arms","The ball","The crowd"],2,"Feet and shoulders can lie, but the ball can\u2019t. Wait for the big touch, then take it."),pt(29,"Win it back fast","Oh no, you lost the ball!","What should you do in the first three seconds?",["Put your hands on your head","Chase it back right away","Walk back to your goal","Ask the referee for help"],1,"Red isn\u2019t ready yet. The first three seconds are the best time to win it back."),pt(30,"Finish low","Only the keeper to beat!","Where is it hardest for the keeper to save?",["Low in the corner","Right at the gloves","High over the goal","Back to number 4"],0,"Keepers need time to get down. Pass the ball low into the corner with the inside of your foot."),pt(31,"Follow the shot","Number 4 is going to shoot.","What should you do while the ball flies to the goal?",["Stop and watch","Start to celebrate","Run back to your half","Run in for the rebound"],3,"Many goals come from the second ball. Keep running in case the keeper drops it."),pt(32,"Pass or shoot?","The keeper is coming to you.","Red blocks your shot and nine is alone in front of goal. What now?",["Shoot at red\u2019s legs","Dribble back","Pass across to nine","Wait for the keeper"],2,"A teammate with an open goal has the better chance. That pass is as good as a goal."),pt(33,"The cutback","You\u2019re at the end of the pitch.","Red is running back to the goal. Where is your team free?",["Behind you, at the edge of the box","Right in the keeper\u2019s hands","Behind the goal","Next to the two defenders"],0,"Defenders run toward their own goal, so space opens behind them. Pull the ball back to number 4."),pt(34,"Look, then cross","You\u2019re out wide with the ball.","What should you do before you cross it?",["Close your eyes and kick","Lift your head and find a teammate","Kick it as hard as you can","Turn around"],1,"One quick look tells you where nine is running. Aim for the player, not just the box."),pt(35,"Switch the play","Three reds are on this side!","Where is the free space?",["Between the three reds","Down the same line","In your own goal","On the other side of the pitch"],3,"When one side is full, the other side is empty. Go back to four and switch it across."),pt(36,"The wall pass","Number 4 is marked too.","How can four help you get past red with only one touch?",["Turn and dribble","Keep the ball and wait","Bounce it straight back into your run","Kick it over the sideline"],2,"Four is like a wall. Pass, sprint, and the ball comes back behind the defender."),pt(37,"Fool them with your eyes","Red is reading your pass.","You want to pass to nine at the bottom. How can you trick red?",["Look at four first, then pass to nine","Point at nine","Shout \u201CI\u2019m passing to nine!\u201D","Look at nine the whole time"],0,"Defenders follow your eyes and your body. Look one way and pass the other."),pt(38,"Pass to the safe side","Red is close to number 9.","Where should your pass go?",["To the side near red","To the side away from red","Straight at red","Behind your own back"],1,"Put the ball on the side red can\u2019t reach. Now nine can keep it and turn."),pt(39,"The through ball","There\u2019s a gap between two reds!","Nine is ready to run. When do you pass?",["After nine stops","When red has closed the gap","Before nine sees you","Just as nine starts to run"],3,"Pass and run at the same moment. The ball meets nine behind the defenders."),pt(40,"Don\u2019t chase the ball","Everybody runs to the ball!","Your team has it. How can you help?",["Run into the crowd too","Shout and stand still","Stay in your open space","Take it from your teammate"],2,"If everybody runs to the ball, nobody is free. Stay wide and you get the pass."),pt(41,"Fill the hole","Four runs forward to attack.","Four leaves an empty space at the back. What do you do?",["Cover that space","Run forward too","Sit down for a rest","Follow four everywhere"],0,"When one goes, one stays. If red wins the ball, you\u2019re already in the right place."),pt(42,"Stay onside","Nine wants to run behind red.","When should nine start the run?",["Long before you pass","At the moment you pass","After the keeper has the ball","Nine should wait by the goal"],1,"If nine is behind the last defender too early, it\u2019s offside. Go when the ball goes."),pt(43,"Drop back together","Red has the ball in midfield.","Your team is far up the pitch. What should you do first?",["Watch from where you are","Run to the corner flag","Leave it to the keeper","Run back and get in front of your goal"],3,"First get back and close the middle. Then win the ball as a team."),pt(44,"Swap places","Nine comes short and red follows.","Where is the new free space?",["Next to nine","Behind your keeper","The place nine just left","Beside the referee"],2,"Nine pulled the defender away on purpose. Run into the empty space and ask for the ball."),pt(45,"Look forward first","You just won the ball!","Red is not ready. What is the first thing to look for?",["A long pass forward to nine","Your shoelaces","A pass back to red","The nearest sideline"],0,"Right after you win it, red is out of place. If nine is free up front, play it early."),pt(46,"Spread out on the break","Three against two!","Where should four and nine run?",["Right beside you","Wide, one on each side","Behind you","Into the two defenders"],1,"Two defenders can\u2019t cover three wide players. Somebody is always free."),pt(47,"Run with it","Nobody is in front of you.","There\u2019s a lot of grass and red is far away. What\u2019s best?",["Stop the ball","Pass before you look","Kick it out","Dribble into the space"],3,"Nobody is stopping you, so drive forward. Pass when red finally comes to you."),pt(48,"Keep calm in the lead","You\u2019re winning. One minute left!","How can your team keep the ball?",["Kick it high and far","Try to dribble past everybody","Make short, safe passes","Give it to red"],2,"Red can\u2019t score without the ball. Short passes and moving into space make them run."),pt(49,"The overlap","Four has the ball and red waits.","You\u2019re behind four on the outside. What run can you make?",["Around the outside and past four","Straight into four","Back to your goal","Across to the other team"],0,"Run around the outside. Red has to choose: stop you or stop four."),pt(50,"Be a good voice","Red is behind number 4!","Four can\u2019t see it. What should you do after your pass?",["Say nothing","Call \u201CMan on!\u201D","Laugh","Look at the bench"],1,"Your voice is your teammate\u2019s eyes. \u201CMan on\u201D tells four to play it back quickly."),pt(51,"After a mistake","Your pass went to red.","What do good players do now?",["Blame a teammate","Stand still and sigh","Leave the game","Help win it back"],3,"Everybody makes mistakes. The next action is the one that counts, so get back and help."),pt(52,"Play to the whistle","Did the ball go out?","You think so, but there\u2019s no whistle. What do you do?",["Stop and raise your hand","Wait for red to stop","Keep playing","Pick it up with your hands"],2,"Only the referee can stop the game. Keep going until you hear the whistle."),pt(53,"Use both feet","Red blocks your strong foot.","There is space on the other side. What can you do?",["Shoot with your other foot","Turn away from the goal","Wait for red to leave","Shoot into red"],0,"If you can use both feet, red can never guess. Practise with your other foot a little every day."),pt(54,"A safe pass back","You pass back to your keeper.","Where should the ball go?",["Straight at the goal","To the keeper\u2019s side, away from goal","High in the air","To the red player"],1,"If the keeper misses it, a ball beside the goal is not a goal. Pass it to the side and offer help.")],c_={8:{clue:"You\u2019re close to the sideline. Where should your next touch go?"},21:{clue:"Red is crowding the goal area. Number 4 is free nearby. How can you keep the ball?"}},to=Object.fromEntries([...pg.map(i=>({...i,...c_[i.id]})),...l_].map(i=>[i.id,{...i,...o_[i.id]}])),nr=[{t:"First touch",ids:[5,6,7,8],place:6},{t:"Dribble & turn",ids:[9,10,11,12],place:6},{t:"Get open",ids:[13,14,15,16],place:0},{t:"Team passing",ids:[17,18,19,20],place:0},{t:"Restarts & recovery",ids:[21,22,23,24],place:3},{t:"Original four",ids:[1,2,3,4],place:0},{t:"Smart defending",ids:[25,26,27,28,29],place:1,fresh:1},{t:"Near the goal",ids:[30,31,32,33,34],place:1,fresh:1},{t:"Clever passes",ids:[35,36,37,38,39],place:1,fresh:1},{t:"Team shape",ids:[40,41,42,43,44],place:2,fresh:1},{t:"Fast breaks",ids:[45,46,47,48,49],place:4,fresh:1},{t:"Game brain",ids:[50,51,52,53,54],place:5,fresh:1}];var{sin:Ts,cos:ir,abs:mg,min:Ur,max:Nr,hypot:Or,atan2:bA,PI:vA}=Math,sr=.115,h_=9.8,A_={step:.55,roll:.7,turn:.6,trap:.7,call:.8,head:.6},Tl=class{constructor(e){this.play=e,this.events=[],this.reset()}reset(){let e=this.play,t=e.o||[0,0];this.o=t,this.p=[],this.by={},this.t=0;let n=(r,a,o)=>{let c=this.w(a),l={key:r,id:this.p.length,team:o,x:c[0],z:c[1],vx:0,vz:0,v:0,yaw:o?vA/2:-vA/2,ph:this.p.length*.37%1,act:null,lean:0,near:0,go:null,home:null};this.p.push(l),this.by[r]=l};for(let r of["y","a","b","c","k"])e[r]&&n(r,e[r],0);(e.r||[]).forEach((r,a)=>n("r"+(a+1),r,1)),e.g&&n("g",e.g,1);let s=this.ball={x:0,y:sr,z:0,vx:0,vy:0,vz:0,owner:null,shot:null,fly:null,last:null};this.ends=null,Array.isArray(e.ball)?[s.x,s.z]=this.w(e.ball):(s.owner=this.by[e.ball],s.x=s.owner.x+Ts(s.owner.yaw)*.42,s.z=s.owner.z+ir(s.owner.yaw)*.42);for(let r of this.p)r!==s.owner&&(r.yaw=bA(s.x-r.x,s.z-r.z));this.steps=null,this.lines=[]}w([e,t]){return[-(e+this.o[0]),t+this.o[1]]}say(e,t={}){this.events.push({type:e,...t})}busy(e){return e.act&&e.act.type==="strike"}run(e){this.steps=(e||"").split(";").map(t=>t.trim().split(/\s+/).filter(Boolean)).filter(t=>t.length),this.i=-1,this.next()}get done(){return!this.steps}next(){if(this.i++,this.lines=[],this.i>=this.steps.length){this.steps=null;for(let e of this.p)e.go=null;return}this.now=this.steps[this.i].map(e=>this.begin(e)).filter(Boolean),this.st=0}begin(e){let t,n=s=>s.split(",").map(Number);if(/^\.?\d/.test(e))return{k:"wait",t:+e};if(t=e.match(/^(\w+):(-?[\d.]+,-?[\d.]+)(!!|!|~)?$/)){let s=this.by[t[1]],r=this.w(n(t[2]));return s.go={x:r[0],z:r[1],v:{"!!":6.3,"!":5.2,"~":1.7}[t[3]]||3.5},this.lines.push({p:s,q:r,run:1}),{k:"go",p:s}}if(t=e.match(/^(\w+)\?$/)){let s=this.by[t[1]];return s.act={type:"look",t:0,len:1.1},this.say("look"),{k:"act",p:s,a:s.act}}if(t=e.match(/^(\w+)\*(\w+)$/)){let s=this.by[t[1]],r=t[2];return s.act={type:r==="turn"?"spin":r==="roll"?"trap":r,kind:r,t:0,len:A_[r],side:1,yaw0:s.yaw},this.say(r==="call"?"call":"skill",{p:s}),{k:"act",p:s,a:s.act}}if(t=e.match(/^(\w+)=(\w+|\.)$/))return{k:"take",p:this.by[t[1]],from:t[2]==="."?null:this.by[t[2]],t:0};if(t=e.match(/^(\w+)(>>|>-|>|\^)(.+)$/)){let s=this.by[t[1]],r=t[3],a=this.by[r]||null,o=/^G|^H/.test(r)?r:null,c=t[2]==="^",l=a?null:o?[o[0]==="G"?-17.5:17.5,(o[1]==="L"?-1:1)*1.7,.4]:this.w(n(r)),h={k:"pass",p:s,to:a,spot:l,goal:o,loft:c,v:o?15:t[2]===">>"?11.5:t[2]===">-"?4.2:8,fired:!1},u=a||{x:l[0],z:l[1]},A=bA(u.x-s.x,u.z-s.z);if(this.play.throw&&s.key==="a"&&c)s.act={type:"throw",t:0,len:.5,f:h};else{let f=Ys(s.yaw,A)>0?-1:1,p=o?"laces":c?"chip":"pass";s.act={type:"strike",style:p,foot:f,pow:o?.8:.45,t:0,face:A-f*.3,shot:o?{yaw:A}:null,hit:!1,h:.2,f:h}}return this.lines.push({p:s,q:[u.x,u.z],to:a}),h}throw Error("Bad step "+e)}spot(e,t){let n=t.foot,s=n*.12,r=Nr(0,Yi[t.style]-t.t),a=.4+Ur(.5,r*_e(2.2,Ur(4,e.v||0),.35)),o=ir(e.yaw),c=Ts(e.yaw);return[e.x+s*o+a*c,e.z-s*c+a*o]}fire(e,t){let n=this.ball;t.fired=!0,n.owner=null,n.last=e;let s=t.to||{x:t.spot[0],z:t.spot[1]},r=Or(s.x-n.x,s.z-n.z);n.fly={...t,t:0,T:t.loft?Nr(.7,r/8.4):r/t.v,x0:n.x,y0:n.y,z0:n.z,h:t.loft?Ur(3,.8+r*.16):0},this.say(t.goal?"shot":"pass",{p:e});let a=t.goal&&t.goal[0]==="G"?this.by.g:t.goal?this.by.k:null;if(a){let o=t.spot[0]-a.x,c=t.spot[1]-a.z;a.act={type:"dive",dir:o*ir(a.yaw)-c*Ts(a.yaw)<0?-1:1,high:.1,t:-.12,len:1.3}}}gain(e){let t=this.ball,n=t.last;t.owner=e,t.fly=null,t.last=e,this.say(n&&n.team!==e.team?"steal":"trap",{p:e})}step(e){this.t+=e;let t=this.ball;for(let n of this.p){let s=n.act;if(s)if(s.t+=e,s.type==="strike"){let r=Yi[s.style];n.yaw+=Ys(n.yaw,s.face)*(1-no(-e*(s.t<r?17:2))),!s.hit&&s.t>=r&&(s.hit=!0,t.owner===n?this.fire(n,s.f):s.f.fired=!0),s.t>=Pr[s.style]&&(n.act=null)}else s.type==="throw"&&!s.hit&&s.t>=.33&&(s.hit=!0,t.y=1.9,this.fire(n,s.f)),s.t>=s.len&&(n.act=null)}if(this.steps){this.st+=e;let n=!0;for(let s of this.now)this.check(s,e)||(n=!1);(n||this.st>7)&&(n||this.say("stuck",{i:this.i}),this.next())}for(let n of this.p)this.move(n,e);for(let n=0;n<this.p.length;n++)for(let s=n+1;s<this.p.length;s++){let r=this.p[n],a=this.p[s],o=a.x-r.x,c=a.z-r.z,l=Or(o,c)||.01,h=.56-l;h>0&&(r.x-=o/l*h*.5,r.z-=c/l*h*.5,a.x+=o/l*h*.5,a.z+=c/l*h*.5)}this.moveBall(e)}check(e,t){let n=this.ball;if(e.k==="wait")return this.st>=e.t;if(e.k==="act")return e.p.act!==e.a;if(e.k==="go")return!e.p.go;if(e.k==="pass")return e.fired&&!n.fly;if(e.k==="take"){let s=e.p;if(n.owner===s)return!0;if(n.fly)return!1;let r=e.from||n,a=Or(n.x-s.x,n.z-s.z);return s.go={x:n.x+(r.vx||0)*.15,z:n.z+(r.vz||0)*.15,v:4.8,chase:1},a<.62?(e.from&&(s.act={type:"poke",t:0,foot:-1,len:.42},e.from.act||(e.from.act={type:"stumble",t:0,len:.6})),this.gain(s),s.go=null,!0):!1}return!0}move(e,t){let n=0,s=0,r=e.go,a=e.act,o=a&&["strike","throw","look","trap","call","head","spin","dive"].includes(a.type)&&a.type!=="head";if(r&&!o){let m=r.x-e.x,g=r.z-e.z,d=Or(m,g);if(d<.16&&!r.chase)e.go=null;else{let y=Ur(r.v,Nr(.9,d*4.2))*(a&&a.type==="stumble"?.25:1);n=m/d*y,s=g/d*y}}if(a&&a.type==="strike"){let m=a.t<Yi[a.style]?1.6:.7;n=Ts(a.face)*m,s=ir(a.face)*m}let c=e.vx,l=e.vz,h=n-e.vx,u=s-e.vz,A=Or(h,u),f=15*t;if(A>f?(e.vx+=h/A*f,e.vz+=u/A*f):(e.vx=n,e.vz=s),e.x+=e.vx*t,e.z+=e.vz*t,e.v=Or(e.vx,e.vz),a&&a.type==="spin")e.yaw=a.yaw0+Ys(a.yaw0,-vA/2)*Re(0,1,a.t/a.len);else if(!a||a.type!=="strike"){let m=this.ball,g=e.v>.5?bA(e.vx,e.vz):m.owner===e?e.yaw:bA(m.x-e.x,m.z-e.z);e.yaw+=Ys(e.yaw,g)*(1-no(-t*10))}let p=((e.vx-c)*ir(e.yaw)-(e.vz-l)*Ts(e.yaw))/Nr(t,.001);e.lean=_e(e.lean,Nr(-1,Ur(1,p/13)),1-no(-t*8))}moveBall(e){let t=this.ball,n=t.owner;if(n){let r,a,o=sr,c=n.act;if(c&&c.type==="strike")[r,a]=this.spot(n,c);else if(c&&c.type==="throw"||this.play.throw&&n.key==="a")r=n.x+Ts(n.yaw)*.15,a=n.z+ir(n.yaw)*.15,o=c?1.9:1.05;else{let A=zi(n.v/5),f=c&&c.kind==="roll"?_e(.42,-.45,Re(.15,.8,c.t/c.len)):c&&c.type==="trap"?.32:.4+.1*A+.28*A*Ts(vA*((n.ph*2+.15)%1));r=n.x+Ts(n.yaw)*f-ir(n.yaw)*.09,a=n.z+ir(n.yaw)*f+Ts(n.yaw)*.09}let l=1-no(-e*20),h=_e(t.x,r,l),u=_e(t.z,a,l);t.vx=(h-t.x)/e,t.vz=(u-t.z)/e,t.vy=0,t.x=h,t.z=u,t.y=_e(t.y,o,l);return}let s=t.fly;if(s){s.t+=e;let r=s.to||{x:s.spot[0],z:s.spot[1]};if(s.loft||s.goal){let h=Ur(1,s.t/s.T),u=t.x,A=t.z,f=s.goal?s.spot[2]:sr;t.x=_e(s.x0,r.x,h),t.z=_e(s.z0,r.z,h),t.y=_e(s.y0,f,h)+4*s.h*h*(1-h),t.vx=(t.x-u)/e,t.vz=(t.z-A)/e,h>=1&&(s.goal?(t.fly=null,t.vx*=.05,t.vz*=.05,t.y=Nr(sr,t.y),this.ends="goal",this.say("goal",{side:s.goal[0],z:t.z,y:.5})):s.to?this.gain(s.to):(t.fly=null,t.vx*=.12,t.vz*=.12));return}let a=r.x-t.x,o=r.z-t.z,c=Or(a,o),l=s.v*(1-.25*Ur(1,s.t));if(s.to?c<.5:c<Nr(.12,l*e)){s.to?this.gain(s.to):(t.fly=null,t.vx=a/(c||1)*.8,t.vz=o/(c||1)*.8);return}t.vx=a/c*l,t.vz=o/c*l,t.x+=t.vx*e,t.z+=t.vz*e,t.y=sr;return}t.x+=t.vx*e,t.z+=t.vz*e,t.vx*=no(-e*2),t.vz*=no(-e*2),t.y>sr&&(t.vy-=h_*e,t.y+=t.vy*e,t.y<sr&&(t.y=sr,t.vy*=-.4))}out(){return mg(this.ball.z)>10.7||mg(this.ball.x)>17.1}},no=Math.exp;R0("samba");var{sat:f_,mix:QC}=ol,{sin:Mg,cos:WC,abs:u_,min:ns,max:ts,PI:Es,hypot:fd,atan2:d_,exp:gg,tan:bg}=Math,ct=i=>document.querySelector(i),Fl=location.hash.includes("test"),si=V0,p_=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),Sg="kickademy.keep."+p_,sn={done:{},sound:!0};try{sn={...sn,...JSON.parse(localStorage.getItem(Sg)||"{}")}}catch{}var Tg=()=>{try{localStorage.setItem(Sg,JSON.stringify(sn))}catch{}},ss=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),xA={a:"#1557d6",b:"#ffffff",shorts:"#0e2f7a",socks:"#1557d6",style:"half"},ld={a:"#e2263c",b:"#ffffff",shorts:"#7a1020",socks:"#e2263c",style:"sash"},vg=i=>({a:i,b:"#10142e",shorts:"#10142e",socks:i,style:"plain",gloves:"#ffffff",sleeves:!0,number:1}),rr=(i,e,t,n,s)=>({head:i,skin:e,hair:t,hairColor:n,iris:"#4a2c17",girl:s}),Eg={y:()=>({...od("kian").look,...xA,a:"#1f7bff",number:7,boots:"#ffd23f",name:"YOU",band:od("kian").look.hair==="tail"?"#ffd23f":null}),a:()=>({...rr("zuri","#7a4a2c","puffs","#17100c",1),...xA,number:4,boots:"#ffffff",name:"Four"}),b:()=>({...rr("max","#f3cda9","short","#c98a3a",0),...xA,number:9,boots:"#19e0c5",name:"Nine"}),c:()=>({...rr("lina","#d9a273","tail","#2a1a10",1),...xA,number:10,boots:"#ff5a1f",name:"Ten",band:"#ffffff"}),k:()=>({...rr("ruby","#f5cdb0","tail","#a8481c",1),...vg("#22c7b8"),band:"#ffffff",boots:"#ffe600",name:"Keeper"}),r1:()=>({...rr("kofi","#5a3524","flat","#0d0a08",0),...ld,number:5,boots:"#ffffff",name:"Red"}),r2:()=>({...rr("mika","#e8b48c","side","#17130f",0),...ld,number:8,boots:"#ffe600",name:"Red"}),r3:()=>({...rr("max","#c98d5e","curly","#1b120c",0),...ld,number:6,boots:"#7b4dff",name:"Red"}),g:()=>({...rr("kian","#a36a40","mop","#17100c",0),...vg("#ff9d2e"),boots:"#ffffff",name:"Keeper"})},m_=ct("#c"),Oi=new kh({canvas:m_,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Fl});Oi.toneMapping=Sr;Oi.shadowMap.enabled=!0;Oi.shadowMap.type=_r;var or=new ks,Ni=new Ut,nn=new Nn(36,1,.1,280),bd=[{pr:1.75,bloom:1},{pr:1.35,bloom:1},{pr:1.2,bloom:0},{pr:.95,bloom:0},{pr:.75,bloom:0}],Mi=Fl?0:(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4?2:0,is,SA,ud=null,Fn,lr,Dl,TA,Cl,Gr,dd=[],Cg,pd=-1,rn="load",Ke=null,pi=new Map;ti.scene=Ni;Object.defineProperty(ti,"sim",{get:()=>Ke});function g_(){let i=new ks;i.add(new Qe(new xi(10,24,16),new At({side:kt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:i0+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.30,.32,.26),vec3(.10,.24,.14),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"})));for(let[n,s]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let r=new Qe(new gt(2.4,1.1),new Lt({color:new we(14,13,11.5),side:Tt}));r.position.set(n,5.2,s),r.lookAt(0,0,0),i.add(r)}let e=new qs(Oi),t=e.fromScene(i,.02).texture;return e.dispose(),t}function BA(i){pd!==i&&(Fn&&Fn.dispose(),pd=i,or.environment=ud,Fn=cg(or,i,{colors:["#1557d6","#ffffff"],glow:Cg,r:Oi,q:Mi,env:ud,cam:nn}),or.environmentIntensity=zr[i].env,SA&&(SA.strength=.28*(zr[i].bl??1)),Oi.toneMappingExposure=zr[i].ex,is&&Il())}var El=()=>innerWidth>=innerHeight,ar=0;function Il(){let i=innerWidth,e=innerHeight,t=bd[Mi];if(Oi.setPixelRatio(ns(devicePixelRatio||1,t.pr)),Oi.setSize(i,e,!1),is&&(is.setPixelRatio(ns(devicePixelRatio||1,t.pr)),is.setSize(i,e)),nn.aspect=i/e,Fn){Fn.crowdShare(Mi<2?1:Mi<4?.6:.4);let n=Mi<3?2048:1024;Fn.key.shadow.mapSize.x!==n&&(Fn.key.shadow.mapSize.set(n,n),Fn.key.shadow.map&&(Fn.key.shadow.map.dispose(),Fn.key.shadow.map=null))}for(let n of pi.values())n.pl.detail(Mi<2)}var Pg=()=>{bd[Mi].bloom&&is?is.render():Oi.render(or,nn)};async function b_(){let[i]=await Promise.all([fetch("../street-3v3/people.bin?v=1").then(n=>n.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await Zm(i),or.environment=ud=g_(),Ni.rotation.y=Es/2,or.add(Ni),Ni.add(nn),or.updateMatrixWorld(!0),Cg=Ms(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(235,242,255,.8)"),s.addColorStop(.25,"rgba(200,215,255,.2)"),s.addColorStop(1,"rgba(200,215,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}),BA(0),lr=r0(Yh),Ni.add(lr),Dl=a0(),Ni.add(Dl),TA=o0(),Ni.add(TA),Gr=new Qe(new Lo(.42,.56,44).rotateX(-Es/2),new Lt({color:"#ffd23f",transparent:!0,depthWrite:!1})),Gr.renderOrder=2,Ni.add(Gr);let e=Ms(64,64,n=>{let s=n.createRadialGradient(32,32,2,32,32,32);s.addColorStop(0,"rgba(5,20,12,.75)"),s.addColorStop(1,"rgba(5,20,12,0)"),n.fillStyle=s,n.fillRect(0,0,64,64)});Cl=Array.from({length:22},()=>{let n=new Qe(new gt(1,1).rotateX(-Es/2),new Lt({map:e,transparent:!0,depthWrite:!1}));return n.renderOrder=1,n.visible=!1,Ni.add(n),n});for(let n=0;n<5;n++){let s=new Qe(new gt(1,1).rotateX(-Es/2),new At({transparent:!0,depthWrite:!1,uniforms:{len:{value:1},run:{value:0},t:{value:0},o:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float len,run,t,o;void main(){float y=u.y*len,x=abs(u.x-.5)*.9,e=len-y;float line=step(x,.055)*step(.5,e);if(run<.5)line*=step(.42,fract((y-t*1.6)*1.5));float head=step(x,(e)*.62)*step(e,.55);float a=max(line,head)*o*smoothstep(0.,.5,y);vec3 c=run>.5?vec3(1.,.82,.25):vec3(1.);gl_FragColor=vec4(c*1.15,a);}"}));s.renderOrder=2,s.visible=!1,s.position.y=.02,Ni.add(s),dd.push(s)}let t=new Nt(4,4,{type:Zt,samples:4});is=new Kh(Oi,t),is.addPass(new Zh(or,nn)),SA=new Oa(new Me(256,256),.28*(zr[ts(0,pd)].bl??1),.5,.94),is.addPass(SA),is.addPass(new $h),qu(sn.sound),yl(sn.sound),I_(),Il(),addEventListener("resize",Il),PA(),await Fn.ready,ct("#load").remove(),Fl||requestAnimationFrame(Lg)}var An=null,Hr="",Pl=0,Bg=null;function Rg(){for(let i of pi.values())i.dispose();pi.clear(),ct("#tags").innerHTML="",Vr.clear(),Bg=null}var Vr=new Map;function vd(i){let e=to[i];An=e,Rg(),Ke=new Tl(e);for(let t of Ke.p){let n=new ml(Eg[t.key]());n.pl.detail(Mi<2),pi.set(t,n);let s=document.createElement("b");s.textContent={y:"YOU",a:"4",b:"9",c:"10",k:"Keeper"}[t.key]||"",t.key==="y"&&(s.className="you"),s.textContent&&ct("#tags").append(s),Vr.set(t,s)}Bg=Ke.p.map(t=>t.key),Dg()}function Dg(i){let e=Ke.p.slice();Ke.reset();let t=[...pi.values()],n=[...Vr.values()];pi.clear(),Vr.clear(),Ke.p.forEach((s,r)=>{pi.set(s,t[r]),Vr.set(s,n[r])}),Dl.clear(),Ke.run(An.pre||""),i||v_(),Bl=!0}function v_(){for(let i=0;i<480&&!Ke.done;i++)Ke.step(1/60);for(let i of Ke.p)i.go=null;Ke.events.length=0;for(let i of Ke.p)mn(pi.get(i).pose,0,i.id,.2)}var x_=new ke,_n={p:new z(0,9,-14),t:new z,off:0},io=new z,yA=new z,Bl=!0;function y_(i){let e=innerWidth,t=innerHeight,n=El()&&ar!==2,s=ar?n?ns(.46*e,470)/e:El()?ns(.55,ct("#ask").offsetHeight/t):.5:0;n!==_n.side&&(_n.side=n,_n.off=0),_n.off+=(s-_n.off)*(Bl?1:1-gg(-i*6));let r=El()?rn==="card"||rn==="end"?20:ar===2?40:58:ar?56:120,a=n?e*(1-_n.off):e,o=(n?t:t*(1-_n.off))-r;if(nn.aspect=e/t,rn==="menu"){let l=EA*.05;io.set(-3+Mg(l)*3,2.3,-7.2),yA.set(-1.2,1.5,2),nn.clearViewOffset(),nn.fov=n?42:56}else{let l=99,h=-99,u=99,A=-99,f=(C,P)=>{l=ns(l,C),h=ts(h,C),u=ns(u,P),A=ts(A,P)};for(let C of Ke.p)(ar===2||u_(C.x-Ke.ball.x)<(El()?10.5:5.8)||C.key==="y")&&f(C.x,C.z);f(Ke.ball.x,Ke.ball.z);let p=(l+h)/2,m=(u+A)/2,g=ts(El()?8.5:7,h-l+2.6),d=ts(5.5,A-u+2.4);nn.fov=36;let y=bg(18*Es/180),v=y*a/o,x=a/o<1.3,M=x?.74:.56,_=x?.67:.83,b=ts(g/2/v,d*M/2/y+(x?1:2.2))+1.2;io.set(p,b*M,m-b*_-.4),yA.set(p,.55,m+(x?0:.25));let E=r+o/2;nn.fov=2*Math.atan(y*t/o)*180/Es;let B=Math.atan2(M,_)+Math.atan((t-E)/(o/2)*y);if(B<Es/2-.05&&!ar){let C=io.z+io.y/bg(B),P=ns(4,ts(0,-10.6-C));io.z+=P,yA.z+=P}nn.setViewOffset(e,t,n?e*_n.off/2:0,t/2-E,e,t)}let c=Bl?1:1-gg(-i*3.2);_n.p.lerp(io,c),_n.t.lerp(yA,c),Bl=!1,nn.position.copy(_n.p),nn.quaternion.setFromRotationMatrix(x_.lookAt(_n.p,_n.t,nn.up)),nn.updateMatrixWorld(),nn.updateProjectionMatrix()}var cd=new z,xg=new z,yg=new Jt,hd=new z,EA=0,Cs=.12;function w_(){let i=Ke&&Ke.by.y;Gr.visible=!!i&&rn!=="menu",Gr.visible&&(Gr.position.set(i.x,.016,i.z),Gr.scale.setScalar(1.05+.07*Mg(EA*5)));let e=rn==="right"?Ke.lines:[];dd.forEach((a,o)=>{let c=e[o],l=a.material.uniforms;if(a.visible=!!c,!c)return;c.from||(c.from=c.run?[c.p.x,c.p.z]:[Ke.ball.x,Ke.ball.z]);let[h,u]=c.from,[A,f]=c.q,p=fd(A-h,f-u);if(p<.9||c.p.team){a.visible=!1;return}l.len.value=p,l.run.value=c.run?1:0,l.t.value=EA,l.o.value+=(.9-l.o.value)*.12,a.scale.set(.9,1,p),a.position.set((h+A)/2,.022,(u+f)/2),a.rotation.y=d_(A-h,f-u)+Es});for(let a=e.length;a<5;a++)dd[a].material.uniforms.o.value=0;let t=0;for(let[a,o]of pi){let c=Cl[t++],l=o.pl.group.position;c.visible=!0,c.position.set(l.x,.009,l.z),c.scale.set(.85,1,.7),c.material.opacity=.6}let n=Cl[t++];for(n.visible=rn!=="menu"||!!Ke,n.position.set(lr.position.x,.01,lr.position.z),n.scale.set(.42,1,.42),n.material.opacity=ts(0,.75-lr.position.y*.3);t<Cl.length;t++)Cl[t].visible=!1;let s=innerWidth,r=innerHeight;for(let[a,o]of Vr){if(!o.textContent)continue;let c=rn!=="menu";if(o.hidden=!c,!c)continue;let l=pi.get(a).pl.group.position;hd.set(l.x,1.72,l.z).applyMatrix4(Ni.matrixWorld).project(nn),o.style.transform=`translate(${((hd.x+1)/2*s).toFixed(1)}px,${((1-hd.y)/2*r).toFixed(1)}px) translate(-50%,-100%)`}}var __=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"],Ig=(i,e)=>TA.emit(0,0,0,110,()=>({x:i+(Math.random()-.5)*8,y:3+Math.random()*3,z:e+(Math.random()-.5)*5,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:__[Math.random()*6|0]}));function M_(i){let e=Ke.ball;cd.copy(lr.position),lr.position.set(e.x,e.y,e.z);let t=e.x-cd.x,n=e.z-cd.z,s=fd(t,n);s>1e-5&&s<2&&(xg.set(n/s,0,-t/s),yg.setFromAxisAngle(xg,s/Yh),lr.quaternion.premultiply(yg));let r=fd(e.vx,e.vz);Dl.push(e.x,e.y,e.z,!e.owner&&r>9.5?f_((r-9)/5):0)}function S_(){for(let i of Ke.events)switch(i.type){case"pass":si.pass();break;case"shot":si.kick(.8),Cs=.8;break;case"trap":si.tap();break;case"steal":si.tackle();break;case"skill":si.skill();break;case"call":si.call();break;case"goal":si.net(),Fn.hitNet(i.side==="G"?1:-1,Ke.ball.z,Ke.ball.y,.55),i.side==="G"?(si.goal(),Cs=1,Ig(-15,0)):si.ooh();break}Ke.events.length=0}var wg=0,wA=0,_A=0;function Lg(i){requestAnimationFrame(Lg);let e=ns(.5,(i-wg)/1e3||.016),t=ns(.05,e);if(wg=i,!document.hidden&&(Fg(t),Pg(),wA+=e,_A++,_A>=70||wA>1.6)){let n=wA/_A;wA=_A=0,n>.0265&&Mi<bd.length-1&&(Mi++,Il())}}var Ad=0;function Fg(i){if(rn!=="load"&&(EA+=i,!!ct("#film").hidden)){if(Ke){for(Ad+=i;Ad>=1/90;)(rn!=="menu"||!Ke.done)&&Ke.step(1/90),Ad-=1/90;for(let e of Ke.p)pi.get(e).update(e,i);M_(i),Ke.events.length&&S_()}if(Hr&&Ke.done&&(Pl+=i,Pl>{pre:.35,bad:1.25,good:1.15}[Hr])){Pl=0;let e=Hr;Hr="",P_(e)}y_(i),Ke&&w_(),Dl.draw(nn),TA.update(i),Cs=ts(.12,Cs-i*.22),Fn.u.hype.value+=(Cs-Fn.u.hype.value)*ns(1,i*6),Fn.update(i,{x:_n.t.z,z:-_n.t.x});for(let e of Fn.near)e.visible=!0;H0(Cs*.8)}}var Ll=0,qn=[],Si=0,Qr=[],md=!1,CA="",cr=!1,Rl=i=>Qr[i]===to[qn[i]].key,kl=i=>{document.body.dataset.ui=i,ct("#top").hidden=i==="menu",ct("#ask").hidden=i!=="ask",ct("#menu").hidden=i!=="menu",i!=="play"&&(ct("#cap").hidden=!0),ar=i==="ask"?1:0,ct("#ask").classList.remove("quiz")},kg=()=>{ct("#steps").innerHTML=qn.map((i,e)=>`<i class="${e<Qr.length?Rl(e)?"won":"lost":e===Si?"now":""}"></i>`).join(""),ct("#steps").setAttribute("aria-label",`Round ${Si+1} of ${qn.length}`)},zg=(i,e="")=>{let t=ct("#cap");t.hidden=!i,t.className=e,t.textContent=i};function T_(i){let e=ct("#pop");e.innerHTML=`<b>${i}</b>`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}function PA(){rn="menu",Ka(),Hr="",Xu("menu"),kl("menu"),BA(0),Rg(),An={...to[5],o:[3,0],y:[-1.2,-1.6],a:[1.8,.6],b:[-3.6,1.2],r:[[4.4,3]],ball:"y",pre:""},Ke=new Tl(An);for(let r of Ke.p){let a=new ml(Eg[r.key]());a.pl.detail(Mi<2),pi.set(r,a),Vr.set(r,document.createElement("b")),r.yaw=Es}Bl=!0;let e=r=>r.ids.filter(a=>sn.done[a]).length,t=nr.findIndex(r=>e(r)<r.ids.length),n=Object.keys(sn.done).length;ct("#menu").innerHTML=`<header><h1>KEEP <em>BALL</em></h1><span class="tot"><i>\u2605</i> ${n} / 54</span></header><div class="packs">${nr.map((r,a)=>`<button class="pack ${a===t?"next":""} ${e(r)===r.ids.length?"full":""}" data-c="${a}"><b>${ss(r.t)}</b><small>${r.ids.length} levels</small><span class="dots">${r.ids.map(o=>`<i class="${sn.done[o]?"on":""}"></i>`).join("")}</span>${r.fresh&&!e(r)?"<u>New</u>":""}</button>`).join("")}</div>`;let s=ct(".pack.next");if(s){let r=ct(".packs");r.scrollTop=ts(0,s.offsetTop-r.clientHeight/2)}E_("Levels")}var E_=()=>{};function MA(i){Ll=i,qn=nr[i].ids,Si=0,Qr=[],md=!1,CA="",cr=!1,BA(nr[i].place),Xu("walk"),Ug()}function Ug(){cr=!1,vd(qn[Si]),kg(),rn="ask",C_()}function C_(){kl("ask"),ar=2,ct("#ask").classList.add("quiz"),Ir("k."+An.id+".q",3),ct("#ask").innerHTML=`<div class="q"><h1 tabindex="-1">${ss(An.heading)}</h1><p id="clue">${ss(An.clue)}</p></div><div class="opts" role="group" aria-labelledby="clue">${An.options.map((i,e)=>`<button data-o="${e}">${ss(i)}</button>`).join("")}</div>`,ct("#ask").scrollTop=0,ct("#ask h1").focus({preventScroll:!0})}function gd(i){if(rn!=="ask"||Qr.length>Si)return;Qr.push(i);let e=i===An.key;e&&!sn.done[An.id]&&(sn.done[An.id]=1,Tg()),kg(),e?(si.win(),Ir("k.yes."+(Math.random()*3|0),3),T_("YES!"),so("good")):(si.tick(),so("bad"))}function so(i){kl("play"),Dg(),rn=i==="bad"?"wrong":"right",zg(i==="bad"?"Let\u2019s see what happens\u2026":An.options[An.key],i==="bad"?"":"yes"),Pl=0,Hr=i,Ke.run(An[i]),i==="good"&&(Cs=.5)}function P_(i){if(i==="bad"){si.ooh(),zg("Red says thank you! Now watch this.","no"),Ir("k.no.0",3),rn="wait",Pl=0,setTimeout(()=>{rn==="wait"&&so("good")},Fl?0:1500);return}i==="good"&&(Cs=.8,B_())}function B_(){rn="card",Ir("k."+An.id+".a",3);let i=Rl(Si),e=An;kl("ask"),ct("#ask").innerHTML=`<span class="tagl ${i?"":"no"}">${cr?"Watch again":i?"\u2605 You earned a star":"Good try!"}</span>${i||cr?"":`<p class="mine">You picked: ${ss(e.options[Qr[Si]])}</p>`}<h1 tabindex="-1" class="ans">${ss(e.options[e.key])}</h1><p>${ss(e.why)}</p><div class="row"><button data-a="replay">Replay</button>${e.id<25?'<button data-a="film">Coach video</button>':""}<button class="big" data-a="next">${cr?"Back":Si===qn.length-1?"Results":"Next"}</button></div>`,ct("#ask").scrollTop=0,ct("#ask h1").focus({preventScroll:!0})}function R_(){rn="end",kl("ask");let i=qn.filter((t,n)=>Rl(n)).length,e=Ll<nr.length-1;ct("#ask").innerHTML=`<h1 tabindex="-1" style="text-align:center">${i===qn.length?"Perfect set!":i>=qn.length/2?"Nice work!":"Keep practicing!"}</h1><div class="stars">${qn.map((t,n)=>`<i class="${n<i?"":"off"}">\u2605</i>`).join("")}</div><p class="pts" id="pts" role="status">${ss(CA)}</p><div class="revs">${qn.map((t,n)=>`<button data-r="${n}" class="${Rl(n)?"ok":""}"><i>${Rl(n)?"\u2605":"\u2715"}</i>${ss(to[t].name)}</button>`).join("")}</div><div class="row"><button data-a="again">Play again</button>${e?'<button class="big" data-a="more">Next set</button>':'<button class="big" data-a="menu">All levels</button>'}</div>`,ct("#ask").scrollTop=0,!md&&window.parent!==window&&(md=!0,window.parent.postMessage({type:"kb-result",game:"keep-ball",set:nr[Ll].t,picks:qn.map((t,n)=>({id:t,pick:Qr[n]}))},location.origin)),i===qn.length&&(si.win(),Cs=1,Ig(_n.t.x,_n.t.z))}window.addEventListener("message",i=>{if(i.origin!==location.origin||!i.data||i.data.type!=="kb-points")return;CA=String(i.data.text||"");let e=ct("#pts");e&&(e.textContent=CA)});var D_=i=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/>${i?'<path d="M16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>':'<path d="M17 9.500l5 5M22 9.500l-5 5"/>'}</svg>`;function _g(i){let e=ct("#film");if(e.hidden=!i,!i){e.innerHTML="",yl(sn.sound);return}yl(!1),e.innerHTML=`<video controls playsinline autoplay src="lesson${An.id}.mp4" aria-label="${ss(An.name)}, a 30 second lesson"></video><button data-a="unfilm">Back to the game</button>`,e.querySelector("video").muted=!sn.sound}function I_(){for(let e of["pointerdown","pointerup","touchend","keydown"])addEventListener(e,()=>O0(),{passive:!0});let i=()=>{ct("#snd").innerHTML=D_(sn.sound),ct("#snd").setAttribute("aria-label",sn.sound?"Turn sound off":"Turn sound on")};i(),document.addEventListener("click",e=>{let t=e.target.closest("button");if(!t)return;let n=t.dataset;if(si.ui(),n.c!==void 0)return MA(+n.c);if(n.o!==void 0)return gd(+n.o);if(n.r!==void 0)return Si=+n.r,cr=!0,vd(qn[Si]),so("good");if(t.id==="back")return PA();if(t.id==="snd")return sn.sound=!sn.sound,Tg(),qu(sn.sound),yl(sn.sound),i();let s=n.a;s==="replay"&&so("good"),s==="film"&&_g(!0),s==="unfilm"&&_g(!1),s==="next"&&(cr||Si===qn.length-1?(cr=!1,R_()):(Si++,Ug())),s==="again"&&MA(Ll),s==="more"&&MA(Ll+1),s==="menu"&&PA()}),addEventListener("keydown",e=>{let t="1234".indexOf(e.key);rn==="ask"&&t>=0&&!e.repeat&&gd(t)}),document.addEventListener("visibilitychange",()=>G0(document.hidden)),document.addEventListener("contextmenu",e=>e.preventDefault())}b_().catch(i=>{console.error(i),ct("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});Fl&&(window.__g={S:sn,PLAYS:to,CHAPTERS:nr,cam:nn,tick:Fg,draw:Pg,put:vd,play:so,start:MA,menu:PA,choose:gd,setLv(i){Mi=i,Il()},setPlace:BA,info:Oi.info,get board(){return Ke},get mode(){return rn},get flow(){return Hr},actors:pi});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
