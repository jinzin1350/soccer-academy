(()=>{var yg=Object.defineProperty;var _g=(n,e)=>{for(var t in e)yg(n,t,{get:e[t],enumerable:!0})};var jd=0,Qh=1,Kd=2;var $s=1,Yd=2,Jr=3,Ri=0,Ot=1,gt=2,Qs=0,Zr=1,er=2,ef=3,tf=4,Jd=5;var tr=100,Zd=101,$d=102,Qd=103,ep=104,tp=200,np=201,ip=202,sp=203,nf=204,sf=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,fp=212,up=213,dp=214,xl=0,vl=1,yl=2,Ur=3,_l=4,Sl=5,wl=6,Ml=7,Xl=0,pp=1,mp=2,Ci=0,rf=1,af=2,of=3,lf=4,cf=5,hf=6,oo=7,qh="attached",gp="detached",ff=300,nr=301,$r=302,jl=303,Kl=304,on=1e3,ei=1001,Tl=1002,en=1003,bp=1004;var lo=1005;var ln=1006,Yl=1007;var Tn=1008;var bn=1009,uf=1010,df=1011,Qr=1012,Jl=1013,mi=1014,Hn=1015,gi=1016,Zl=1017,$l=1018,ir=1020,pf=35902,mf=35899,gf=1021,bf=1022,kn=1023,Ki=1026,Ji=1027,Ql=1028,ec=1029,_s=1030,tc=1031;var nc=1033,co=33776,ho=33777,fo=33778,uo=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,fc=37489,po=37490,uc=37491,dc=37808,pc=37809,mc=37810,gc=37811,bc=37812,xc=37813,vc=37814,yc=37815,_c=37816,Sc=37817,wc=37818,Mc=37819,Tc=37820,Ac=37821,Ec=36492,Rc=36494,Cc=36495,Pc=36283,Lc=36284,mo=36285,Ic=36286;var Va=2300,Al=2301,ml=2302,Xh=2303,jh=2400,Kh=2401,Yh=2402;var xp=3200;var go=0,vp=1,Zi="",ft="srgb",Ha="srgb-linear",Wa="linear",ot="srgb";var gl=7680;var yp=519,_p=512,Sp=513,wp=514,xf=515,Mp=516,Tp=517,vf=518,yf=519,_f=35044;var Sf="300 es",ti=2e3,Or=2001;function Sg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ap(){let n=Br("canvas");return n.style.display="block",n}var pd={},Gr=null;function qa(...n){let e="THREE."+n.shift();Gr?Gr("log",e,...n):console.log(e,...n)}function Ep(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Ep(n);let e="THREE."+n.shift();if(Gr)Gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=Ep(n);let e="THREE."+n.shift();if(Gr)Gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oa(...n){let e=n.join(" ");e in pd||(pd[e]=!0,Le(...n))}function Rp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cp={[xl]:xl,[yl]:wl,[_l]:_l,[Ur]:Sl,[vl]:vl,[wl]:yl,[Ml]:Ml,[Sl]:Ur},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,Ba=Math.PI/180,Vr=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function wf(n,e){return(n%e+e)%e}function Mg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Tg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ga(n,e,t){return(1-t)*n+t*e}function Ag(n,e,t,i){return Ga(n,e,1-Math.exp(-t*i))}function Eg(n,e=1){return e-Math.abs(wf(n,e*2)-e)}function Rg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lg(n,e){return n+Math.random()*(e-n)}function Ig(n){return n*(.5-Math.random())}function kg(n){n!==void 0&&(md=n);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dg(n){return n*Ba}function Fg(n){return n*Vr}function Ng(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ug(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),u=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*f,o*c);break;case"XZX":n.set(o*f,l*m,l*u,o*c);break;case"YXY":n.set(l*u,o*f,l*m,o*c);break;case"ZYZ":n.set(l*m,l*u,o*f,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(n,e){if(e.constructor===Float32Array)return n;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Af(n,e){if(e.constructor===Float32Array)return n;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Dc={DEG2RAD:Ba,RAD2DEG:Vr,generateUUID:$i,clamp:et,euclideanModulo:wf,mapLinear:Mg,inverseLerp:Tg,lerp:Ga,damp:Ag,pingpong:Eg,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Lg,randFloatSpread:Ig,seededRandom:kg,degToRad:Dg,radToDeg:Fg,isPowerOfTwo:Ng,ceilPowerOfTwo:zg,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:Ug,normalize:Af,denormalize:Tf},Lf=class Lf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lf.prototype.isVector2=!0;var qe=Lf,cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==u||f!==m){let g=l*h+c*u+f*m+d*x;g<0&&(h=-h,u=-u,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);p=Math.sin(p*v)/A,o=Math.sin(o*v)/A,l=l*p+h*o,c=c*p+u*o,f=f*p+m*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+u*o,f=f*p+m*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=v,c*=v,f*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+f*d+l*u-c*h,e[t+1]=l*m+f*h+c*d-o*u,e[t+2]=c*m+f*u+o*h-l*d,e[t+3]=f*m-o*d-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),h=l(i/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=i+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},If=class If{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};If.prototype.isVector3=!0;var z=If,wh=new z,gd=new cn,kf=class kf{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],v=s[1],A=s[4],_=s[7],M=s[2],T=s[5],b=s[8];return r[0]=a*x+o*v+l*M,r[3]=a*g+o*A+l*T,r[6]=a*p+o*_+l*b,r[1]=c*x+f*v+d*M,r[4]=c*g+f*A+d*T,r[7]=c*p+f*_+d*b,r[2]=h*x+u*v+m*M,r[5]=h*g+u*A+m*T,r[8]=h*p+u*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,m=t*d+i*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-f*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kf.prototype.isMatrix3=!0;var Ue=kf,Mh=new Ue,bd=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Og(){let n={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ha]:{primaries:e,whitePoint:i,transfer:Wa,toXYZ:bd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:bd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var Qe=Og();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sr,El=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sr===void 0&&(Sr=Br("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bg=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Gg=0,Ah=new z,Ut=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=ln,a=Tn,o=kn,l=bn,c=n.DEFAULT_ANISOTROPY,f=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=$i(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=ff;Ut.DEFAULT_ANISOTROPY=1;var Df=class Df{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,_=(u+1)/2,M=(p+1)/2,T=(f+h)/4,b=(d+x)/4,S=(m+g)/4;return A>_&&A>M?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=b/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=b/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(h-f)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Df.prototype.isVector4=!0;var tt=Df,Rl=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ut({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ws=class extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Ut{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ql=class ql{constructor(e,t,i,s,r,a,o,l,c,f,d,h,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,h,u,m,x,g)}set(e,t,i,s,r,a,o,l,c,f,d,h,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,u=a*d,m=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=u+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,u=l*d,m=c*f,x=c*d;t[0]=h+x*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=u*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,u=l*d,m=c*f,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*f,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,u=a*d,m=o*f,x=o*d;t[0]=l*f,t[4]=m*c-u,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=x-h*d,t[8]=m*d+u,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+x,t[5]=a*f,t[9]=u*d-m,t[2]=m*d-u,t[6]=o*f,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vg,e,Hg)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),hs.crossVectors(i,zn),hs.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),hs.crossVectors(i,zn)),hs.normalize(),jo.crossVectors(zn,hs),s[0]=hs.x,s[4]=jo.x,s[8]=zn.x,s[1]=hs.y,s[5]=jo.y,s[9]=zn.y,s[2]=hs.z,s[6]=jo.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],A=i[7],_=i[11],M=i[15],T=s[0],b=s[4],S=s[8],I=s[12],E=s[1],P=s[5],D=s[9],U=s[13],L=s[2],G=s[6],X=s[10],W=s[14],ne=s[3],q=s[7],Q=s[11],te=s[15];return r[0]=a*T+o*E+l*L+c*ne,r[4]=a*b+o*P+l*G+c*q,r[8]=a*S+o*D+l*X+c*Q,r[12]=a*I+o*U+l*W+c*te,r[1]=f*T+d*E+h*L+u*ne,r[5]=f*b+d*P+h*G+u*q,r[9]=f*S+d*D+h*X+u*Q,r[13]=f*I+d*U+h*W+u*te,r[2]=m*T+x*E+g*L+p*ne,r[6]=m*b+x*P+g*G+p*q,r[10]=m*S+x*D+g*X+p*Q,r[14]=m*I+x*U+g*W+p*te,r[3]=v*T+A*E+_*L+M*ne,r[7]=v*b+A*P+_*G+M*q,r[11]=v*S+A*D+_*X+M*Q,r[15]=v*I+A*U+_*W+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*u-c*h,A=o*u-c*d,_=o*h-l*d,M=a*u-c*f,T=a*h-l*f,b=a*d-o*f;return t*(x*v-g*A+p*_)-i*(m*v-g*M+p*T)+s*(m*A-x*M+p*b)-r*(m*_-x*T+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*o-i*a,A=t*l-s*a,_=t*c-r*a,M=i*l-s*o,T=i*c-r*o,b=s*c-r*l,S=f*x-d*m,I=f*g-h*m,E=f*p-u*m,P=d*g-h*x,D=d*p-u*x,U=h*p-u*g,L=v*U-A*D+_*P+M*E-T*I+b*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*U-l*D+c*P)*G,e[1]=(s*D-i*U-r*P)*G,e[2]=(x*b-g*T+p*M)*G,e[3]=(h*T-d*b-u*M)*G,e[4]=(l*E-a*U-c*I)*G,e[5]=(t*U-s*E+r*I)*G,e[6]=(g*_-m*b-p*A)*G,e[7]=(f*b-h*_+u*A)*G,e[8]=(a*D-o*E+c*S)*G,e[9]=(i*E-t*D-r*S)*G,e[10]=(m*T-x*_+p*v)*G,e[11]=(d*_-f*T-u*v)*G,e[12]=(o*I-a*P-l*S)*G,e[13]=(t*P-i*I+s*S)*G,e[14]=(x*A-m*M-g*v)*G,e[15]=(f*M-d*A+h*v)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,m=r*d,x=a*f,g=a*d,p=o*d,v=l*c,A=l*f,_=l*d,M=i.x,T=i.y,b=i.z;return s[0]=(1-(x+p))*M,s[1]=(u+_)*M,s[2]=(m-A)*M,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(h+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+A)*b,s[9]=(g-v)*b,s[10]=(1-(h+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,f=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=f,hi.elements[5]*=f,hi.elements[6]*=f,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===ti)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Or)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ql.prototype.isMatrix4=!0;var Ge=ql,wr=new z,hi=new Ge,Vg=new z(0,0,0),Hg=new z(1,1,1),hs=new z,jo=new z,zn=new z,vd=new Ge,yd=new cn,ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wg=0,_d=new z,Mr=new cn,Vi=new Ge,Ko=new z,Ia=new z,qg=new z,Xg=new cn,Sd=new z(1,0,0),wd=new z(0,1,0),Md=new z(0,0,1),Td={type:"added"},jg={type:"removed"},Tr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ht=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new ni,i=new cn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ue}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ko.copy(e):Ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ia,Ko,this.up):Vi.lookAt(Ko,Ia,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Rh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=wf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Rh(a,r,e+1/3),this.g=Rh(a,r,e),this.b=Rh(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Qe.workingToColorSpace(gn.copy(this),e),Math.round(et(gn.r*255,0,255))*65536+Math.round(et(gn.g*255,0,255))*256+Math.round(et(gn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=ft){Qe.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Yo);let i=Ga(fs.h,Yo.h,t),s=Ga(fs.s,Yo.s,t),r=Ga(fs.l,Yo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ce;Ce.NAMES=Pp;var qs=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new z,Hi=new z,Ch=new z,Wi=new z,Ar=new z,Er=new z,Ad=new z,Ph=new z,Lh=new z,Ih=new z,kh=new tt,Dh=new tt,Fh=new tt,ms=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Hi.subVectors(i,t),Ch.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Hi),l=fi.dot(Ch),c=Hi.dot(Hi),f=Hi.dot(Ch),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,m=(a*f-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return kh.setScalar(0),Dh.setScalar(0),Fh.setScalar(0),kh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kh,r.x),a.addScaledVector(Dh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Hi.subVectors(e,t),fi.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),fi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,i),Er.subVectors(r,i),Ph.subVectors(e,i);let l=Ar.dot(Ph),c=Er.dot(Ph);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,s);let f=Ar.dot(Lh),d=Er.dot(Lh);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Ar,a);Ih.subVectors(e,r);let u=Ar.dot(Ih),m=Er.dot(Ih);if(m>=0&&u<=m)return t.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Er,o);let g=f*m-u*d;if(g<=0&&d-f>=0&&u-m>=0)return Ad.subVectors(r,s),o=(d-f)/(d-f+(u-m)),t.copy(s).addScaledVector(Ad,o);let p=1/(g+x+h);return a=x*p,o=h*p,t.copy(i).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),Zo.subVectors(this.max,ka),Rr.subVectors(e.a,ka),Cr.subVectors(e.b,ka),Pr.subVectors(e.c,ka),us.subVectors(Cr,Rr),ds.subVectors(Pr,Cr),Bs.subVectors(Rr,Pr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,us.z,0,-us.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return!Nh(t,Rr,Cr,Pr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Nh(t,Rr,Cr,Pr,Zo))?!1:($o.crossVectors(us,ds),t=[$o.x,$o.y,$o.z],Nh(t,Rr,Cr,Pr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new z,new z,new z,new z,new z,new z,new z,new z],ui=new z,Jo=new pi,Rr=new z,Cr=new z,Pr=new z,us=new z,ds=new z,Bs=new z,ka=new z,Zo=new z,$o=new z,Gs=new z;function Nh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gs.fromArray(n,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),f=i.dot(Gs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var zt=new z,Qo=new qe,Yg=0,je=class extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var ja=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ka=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jg=new pi,Da=new z,zh=new z,Ln=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(zh)),this.expandByPoint(Da.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zg=0,Qn=new Ge,Uh=new Ht,Lr=new z,Un=new pi,Fa=new pi,Qt=new z,pt=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sg(e)?Ka:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Un.min,Fa.min),Un.expandByPoint(Qt),Qt.addVectors(Un.max,Fa.max),Un.expandByPoint(Qt)):(Un.expandByPoint(Fa.min),Un.expandByPoint(Fa.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Qt.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Qt.add(Lr)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new z,l[I]=new z;let f=new z,d=new z,h=new z,u=new qe,m=new qe,x=new qe,g=new z,p=new z;function v(I,E,P){c[I]=c[E]=c[P]=1,f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,P),u.fromBufferAttribute(r,I),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,P),d.sub(f),h.sub(f),m.sub(u),x.sub(u);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(D),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(D),o[I].add(g),o[E].add(g),o[P].add(g),l[I].add(p),l[E].add(p),l[P].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,E=A.length;I<E;++I){let P=A[I],D=P.start,U=P.count;for(let L=D,G=D+U;L<G;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new z,M=new z,T=new z,b=new z;function S(I){T.fromBufferAttribute(s,I),b.copy(T);let E=o[I];_.copy(E),_.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(b,E);let D=M.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,E=i.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,f=new z,d=new z;if(e)for(let h=0,u=e.count;h<u;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let p=0;p<f;p++)h[m++]=c[u++]}return new je(h,f,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=e(h,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_f,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$i()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Sn=new z,si=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.data.array)}},Oh=new z,$g=new z,Qg=new Ue,di=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oh.subVectors(i,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qg.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eb=0,Ai=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Zr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new z,Bh=new z,el=new z,tl=new z,Ya=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),f=Math.abs(1-a*a),d,h,u,m;if(f>0)if(d=a*l-o,h=a*o-l,m=r*f,d>=0)if(h>=-m)if(h<=m){let x=1/f;d*=x,h*=x,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bh).addScaledVector(el,h),u}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,h=e.y-a.y,u=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=i.x-a.x,v=i.y-a.y,A=i.z-a.z,_=Math.abs(l),M=Math.abs(c),T=Math.abs(f),b,S,I,E,P,D,U,L,G,X,W,ne;if(_>=M&&_>=T?(I=l,D=d,G=m,ne=p,l>=0?(b=c,S=f,E=h,P=u,U=x,L=g,X=v,W=A):(b=f,S=c,E=u,P=h,U=g,L=x,X=A,W=v)):M>=T?(I=c,D=h,G=x,ne=v,c>=0?(b=f,S=l,E=u,P=d,U=g,L=m,X=A,W=p):(b=l,S=f,E=d,P=u,U=m,L=g,X=p,W=A)):(I=f,D=u,G=g,ne=A,f>=0?(b=l,S=c,E=d,P=h,U=m,L=x,X=p,W=v):(b=c,S=l,E=h,P=d,U=x,L=m,X=v,W=p)),I===0)return null;let q=b/I,Q=S/I,te=1/I,ye=E-q*D,De=P-Q*D,Y=U-q*G,de=L-Q*G,_e=X-q*ne,Ee=W-Q*ne,pe=_e*de-Ee*Y,Oe=ye*Ee-De*_e,Ft=Y*De-de*ye;if(s){if(pe<0||Oe<0||Ft<0)return null}else if((pe<0||Oe<0||Ft<0)&&(pe>0||Oe>0||Ft>0))return null;let Fe=pe+Oe+Ft;if(Fe===0)return null;let ct=te*(pe*D+Oe*G+Ft*ne);return(Fe>0?ct<0:ct>0)?null:this.at(ct/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new Ge,Vs=new Ya,nl=new Ln,Cd=new z,il=new z,sl=new z,rl=new z,Gh=new z,al=new z,Pd=new z,ol=new z,ze=class extends Ht{constructor(e=new pt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(Gh.fromBufferAttribute(d,e),a?al.addScaledVector(Gh,f):al.addScaledVector(Gh.sub(t),f))}t.add(al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(nl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(nl,Cd)===null||Vs.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,M=A;_<M;_+=3){let T=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=ll(this,p,e,i,c,f,d,T,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),A=o.getX(g+1),_=o.getX(g+2);s=ll(this,a,e,i,c,f,d,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=v,M=A;_<M;_+=3){let T=_,b=_+1,S=_+2;s=ll(this,p,e,i,c,f,d,T,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,A=g+1,_=g+2;s=ll(this,a,e,i,c,f,d,v,A,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function tb(n,e,t,i,s,r,a,o){let l;if(e.side===Ot?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ri,o),l===null)return null;ol.copy(o),ol.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:n}}function ll(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,il),n.getVertexPosition(l,sl),n.getVertexPosition(c,rl);let f=tb(n,e,t,i,il,sl,rl,Pd);if(f){let d=new z;ms.getBarycoord(Pd,il,sl,rl,d),s&&(f.uv=ms.getInterpolatedAttribute(s,o,l,c,d,new qe)),r&&(f.uv1=ms.getInterpolatedAttribute(r,o,l,c,d,new qe)),a&&(f.normal=ms.getInterpolatedAttribute(a,o,l,c,d,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};ms.getNormal(il,sl,rl,h.normal),f.face=h,f.barycoord=d}return f}var Na=new tt,Ld=new tt,Id=new tt,nb=new tt,kd=new Ge,cl=new z,Vh=new Ln,Dd=new Ge,Hh=new Ya,Ja=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,cl),this.boundingSphere.expandByPoint(cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Dd.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ld.fromBufferAttribute(s.attributes.skinIndex,e),Id.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Na.copy(t),t.set(0,0,0,0)):(Na.set(t.x,t.y,t.z,1),t.set(0,0,0)),Na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Id.getComponent(r);if(a!==0){let o=Ld.getComponent(r);kd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(nb.copy(Na).applyMatrix4(kd),a)}}return t.isVector4&&(t.w=Na.w),t.applyMatrix4(this.bindMatrixInverse)}},qr=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends Ut{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,f=en,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new Ge,ib=new Ge,Za=class n{constructor(e=[],t=[]){this.uuid=$i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ib;Fd.multiplyMatrices(o,t[r]),Fd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Xr(t,e,e,kn,Hn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new qr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Bn=class extends je{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new Ge,Nd=new Ge,hl=[],zd=new pi,sb=new Ge,za=new ze,Ua=new Ln,Xs=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),zd.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),Ua.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Nd.multiplyMatrices(i,Ir),za.matrixWorld=Nd,za.raycast(e,hl);for(let a=0,o=hl.length;a<o;a++){let l=hl[a];l.instanceId=r,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Ql,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new Ln,rb=new qe(.5,.5),fl=new z,bs=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],A=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-a,u-f,p-m,M-v).normalize(),s[1].setComponents(c+a,u+f,p+m,M+v).normalize(),s[2].setComponents(c+o,u+d,p+x,M+A).normalize(),s[3].setComponents(c-o,u-d,p-x,M-A).normalize(),i)s[4].setComponents(l,h,g,_).normalize(),s[5].setComponents(c-l,u-h,p-g,M-_).normalize();else if(s[4].setComponents(c-l,u-h,p-g,M-_).normalize(),t===ti)s[5].setComponents(c+l,u+h,p+g,M+_).normalize();else if(t===Or)s[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=rb.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new Ge,Pl=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(Ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $a=class extends Ut{constructor(e=[],t=nr,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mn=class extends Ut{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Ut{constructor(e,t,i=mi,s,r,a,o=en,l=en,c,f=Ki,d=1){if(f!==Ki&&f!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends Yi{constructor(e,t=mi,i=nr,s,r,a=en,o=en,l,c=Ki){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function m(x,g,p,v,A,_,M,T,b,S,I){let E=_/b,P=M/S,D=_/2,U=M/2,L=T/2,G=b+1,X=S+1,W=0,ne=0,q=new z;for(let Q=0;Q<X;Q++){let te=Q*P-U;for(let ye=0;ye<G;ye++){let De=ye*E-D;q[x]=De*v,q[g]=te*A,q[p]=L,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[p]=T>0?1:-1,f.push(q.x,q.y,q.z),d.push(ye/b),d.push(1-Q/S),W+=1}}for(let Q=0;Q<S;Q++)for(let te=0;te<b;te++){let ye=h+te+G*Q,De=h+te+G*(Q+1),Y=h+(te+1)+G*(Q+1),de=h+(te+1)+G*Q;l.push(ye,De,de),l.push(De,Y,de),ne+=6}o.addGroup(u,ne,I),u+=ne,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var js=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,f=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let u=i+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],m=0,x=[],g=i/2,p=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function v(){let _=new z,M=new z,T=0,b=(t-e)/i;for(let S=0;S<=r;S++){let I=[],E=S/r,P=E*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,L=U*l+o,G=Math.sin(L),X=Math.cos(L);M.x=P*G,M.y=-E*i+g,M.z=P*X,d.push(M.x,M.y,M.z),_.set(G,b,X).normalize(),h.push(_.x,_.y,_.z),u.push(U,1-E),I.push(m++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let E=x[I][S],P=x[I+1][S],D=x[I+1][S+1],U=x[I][S+1];(e>0||I!==0)&&(f.push(E,P,U),T+=3),(t>0||I!==r-1)&&(f.push(P,D,U),T+=3)}c.addGroup(p,T,0),p+=T}function A(_){let M=m,T=new qe,b=new z,S=0,I=_===!0?e:t,E=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*E,0),h.push(0,E,0),u.push(.5,.5),m++;let P=m;for(let D=0;D<=s;D++){let L=D/s*l+o,G=Math.cos(L),X=Math.sin(L);b.x=I*X,b.y=g*E,b.z=I*G,d.push(b.x,b.y,b.z),h.push(0,E,0),T.x=G*.5+.5,T.y=X*.5*E+.5,u.push(T.x,T.y),m++}for(let D=0;D<s;D++){let U=M+D,L=P+D;_===!0?f.push(L,L+1,U):f.push(L+1,L,U),S+=3}c.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yt=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,h=t/l,u=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let v=p*h-a;for(let A=0;A<c;A++){let _=A*d-r;m.push(_,-v,0),x.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let A=v+c*p,_=v+c*(p+1),M=v+1+c*(p+1),T=v+1+c*p;u.push(A,_,T),u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gn=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new z,h=new z,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let v=[],A=p/i,_=a+A*o,M=e*Math.cos(_),T=Math.sqrt(e*e-M*M),b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let I=S/t,E=s+I*r;d.x=-T*Math.cos(E),d.y=M,d.z=T*Math.sin(E),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(I+b,1-A),v.push(c++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let A=f[p][v+1],_=f[p][v],M=f[p+1][v],T=f[p+1][v+1];(p!==0||a>0)&&u.push(A,_,T),(p!==i-1||l<Math.PI)&&u.push(_,M,T)}this.setIndex(u),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class n extends pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],h=new z,u=new z,m=new z;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(u,h).normalize(),f.push(m.x,m.y,m.z),d.push(p/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(p,v,_),l.push(v,A,_)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var to=class extends Ai{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Od(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=sr(n[t]);for(let s in i)e[s]=i[s]}return e}function Od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ab(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ef(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Lp={clone:sr,merge:xn},ob=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ob,this.fragmentShader=lb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=ab(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ks=class extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},no=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,o=2*t-i;break;case Yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:a=e,l=2*i-t;break;case Yh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,A=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let M=0;M!==o;++M)r[M]=p*a[f+M]+v*a[c+M]+A*a[l+M]+_*a[d+M];return r}},Dl=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},Fl=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends xs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(i-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let h=o*2,u=e-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=u*h+m*2,v=d[p],A=d[p+1],_=e*h+m*2,M=f[_],T=f[_+1],b=hb(i,t,v,M,s);r[m]=Ip(b,x,A,T,g)}return r}};function Ip(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function cb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ip(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=cb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ul(e.settings)&&(i.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Al:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ul(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ul(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,u=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let u=0;u!==i;++u)t[h+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Al;var vs=class extends Vn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Va;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="color";var Ul=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Ul.prototype.ValueTypeName="number";var Ol=class extends xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Vn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Va;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Bl.prototype.ValueTypeName="vector";var bl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Vd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Vd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Gl,Kr=class{constructor(e){this.manager=e!==void 0?e:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,Vl=class extends Kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Dr.get(a);d===void 0&&(d=[],Dr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Br("img");function l(){f(),t&&t(this);let d=Dr.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onLoad&&u.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(d){f(),s&&s(d),bl.remove(`image:${e}`);let h=Dr.get(this)||[];for(let u=0;u<h.length;u++){let m=h[u];m.onError&&m.onError(d)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ei=class extends Kr{constructor(e){super(e)}load(e,t,i,s){let r=new Ut,a=new Vl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},so=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ys=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wh=new Ge,Hd=new z,Wd=new z,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dl=new z,pl=new cn,Mi=new z,ro=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(dl,pl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new z,qd=new qe,Xd=new qe,wn=class extends ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ao=class extends ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends Hl{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zs=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fr=-90,Nr=1,Yr=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Fr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new wn(Fr,Nr,e,t);r.layers=this.layers,this.add(r);let a=new wn(Fr,Nr,e,t);a.layers=this.layers,this.add(a);let o=new wn(Fr,Nr,e,t);o.layers=this.layers,this.add(o);let l=new wn(Fr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new wn(Fr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,h,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rf="\\[\\]\\.:\\/",fb=new RegExp("["+Rf+"]","g"),Cf="[^"+Rf+"]",ub="[^"+Rf.replace("\\.","")+"]",db=/((?:WC+[\/:])*)/.source.replace("WC",Cf),pb=/(WCOD+)?/.source.replace("WCOD",ub),mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),gb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),bb=new RegExp("^"+db+pb+mb+gb+"$"),xb=["material","materials","bones","map"],Zh=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fb,"")}static parseTrackName(e){let t=bb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Zh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bS=new Float32Array(1);var Ff=class Ff{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ff.prototype.isMatrix2=!0;var $h=Ff;function Pf(n,e,t,i){let s=vb(i);switch(t){case gf:return n*e;case Ql:return n*e/s.components*s.byteLength;case ec:return n*e/s.components*s.byteLength;case _s:return n*e*2/s.components*s.byteLength;case tc:return n*e*2/s.components*s.byteLength;case bf:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case nc:return n*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fo:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:case ac:return Math.max(n,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(e,8)/2;case oc:case lc:case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case po:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mo:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vb(n){switch(n){case bn:case uf:return{byteLength:1,components:1};case Qr:case df:case gi:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case mi:case Jl:case Hn:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function im(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Cb(n){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,f);else{d.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<d.length;u++){let m=d[h],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lb=`#ifdef USE_ALPHAHASH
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
#endif`,Ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nb=`#ifdef USE_AOMAP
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
#endif`,zb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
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
#endif`,Ob=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,S1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,E1=`uniform sampler2D dfgLUT;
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
}`,R1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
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
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Pb,alphahash_pars_fragment:Lb,alphamap_fragment:Ib,alphamap_pars_fragment:kb,alphatest_fragment:Db,alphatest_pars_fragment:Fb,aomap_fragment:Nb,aomap_pars_fragment:zb,batching_pars_vertex:Ub,batching_vertex:Ob,begin_vertex:Bb,beginnormal_vertex:Gb,bsdfs:Vb,iridescence_fragment:Hb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:qb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:jb,clipping_planes_vertex:Kb,color_fragment:Yb,color_pars_fragment:Jb,color_pars_vertex:Zb,color_vertex:$b,common:Qb,defaultnormal_vertex:e1,displacementmap_pars_vertex:t1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:a1,envmap_fragment:o1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:_1,envmap_vertex:f1,fog_vertex:u1,fog_pars_vertex:d1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:b1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:v1,lights_pars_begin:y1,lights_toon_fragment:S1,lights_toon_pars_fragment:w1,lights_phong_fragment:M1,lights_phong_pars_fragment:T1,lights_physical_fragment:A1,lights_physical_pars_fragment:E1,lights_fragment_begin:R1,lights_fragment_maps:C1,lights_fragment_end:P1,lightprobes_pars_fragment:L1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:k1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:F1,map_fragment:N1,map_pars_fragment:z1,map_particle_fragment:U1,map_particle_pars_fragment:O1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:G1,morphinstance_vertex:V1,morphcolor_vertex:H1,morphnormal_vertex:W1,morphtarget_pars_vertex:q1,morphtarget_vertex:X1,normal_fragment_begin:j1,normal_fragment_maps:K1,normal_pars_fragment:Y1,normal_pars_vertex:J1,normal_vertex:Z1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:bx,skinnormal_vertex:xx,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:_x,tonemapping_pars_fragment:Sx,transmission_fragment:wx,transmission_pars_fragment:Mx,uv_pars_fragment:Tx,uv_pars_vertex:Ax,uv_vertex:Ex,worldpos_vertex:Rx,background_vert:Cx,background_frag:Px,backgroundCube_vert:Lx,backgroundCube_frag:Ix,cube_vert:kx,cube_frag:Dx,depth_vert:Fx,depth_frag:Nx,distance_vert:zx,distance_frag:Ux,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:Gx,linedashed_frag:Vx,meshbasic_vert:Hx,meshbasic_frag:Wx,meshlambert_vert:qx,meshlambert_frag:Xx,meshmatcap_vert:jx,meshmatcap_frag:Kx,meshnormal_vert:Yx,meshnormal_frag:Jx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Qx,meshphysical_frag:ev,meshtoon_vert:tv,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:av,sprite_vert:ov,sprite_frag:lv},be={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Li={basic:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:xn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:xn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ce(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:xn([be.points,be.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:xn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:xn([be.common,be.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:xn([be.sprite,be.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:xn([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:xn([be.lights,be.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Li.physical={uniforms:xn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Fc={r:0,b:0,g:0},cv=new Ge,sm=new Ue;sm.set(-1,0,0,0,1,0,0,0,1);function hv(n,e,t,i,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,f=null,d=0,h=null;function u(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let _=v.backgroundBlurriness>0;A=e.get(A,_)}return A}function m(v){let A=!1,_=u(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),A=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,A){let _=u(A);_&&_.isCubeTexture?(c===void 0&&(c=new ze(new In(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:sr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==ot,(f!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ze(new yt(2,2),new tn({name:"BackgroundMaterial",uniforms:sr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==ot,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,A){v.getRGB(Fc,Ef(n)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function fv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,D,U,L,G){let X=!1,W=d(P,L,U,D);r!==W&&(r=W,c(r.object)),X=u(P,L,U,G),X&&m(P,L,U,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(P,D,U,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function f(P){return n.deleteVertexArray(P)}function d(P,D,U,L){let G=L.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let W=P.isInstancedMesh===!0?P.id:0,ne=X[W];ne===void 0&&(ne={},X[W]=ne);let q=ne[U.id];q===void 0&&(q={},ne[U.id]=q);let Q=q[G];return Q===void 0&&(Q=h(l()),q[G]=Q),Q}function h(P){let D=[],U=[],L=[];for(let G=0;G<t;G++)D[G]=0,U[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:L,object:P,attributes:{},index:null}}function u(P,D,U,L){let G=r.attributes,X=D.attributes,W=0,ne=U.getAttributes();for(let q in ne)if(ne[q].location>=0){let te=G[q],ye=X[q];if(ye===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),te===void 0||te.attribute!==ye||ye&&te.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function m(P,D,U,L){let G={},X=D.attributes,W=0,ne=U.getAttributes();for(let q in ne)if(ne[q].location>=0){let te=X[q];te===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));let ye={};ye.attribute=te,te&&te.data&&(ye.data=te.data),G[q]=ye,W++}r.attributes=G,r.attributesNum=W,r.index=L}function x(){let P=r.newAttributes;for(let D=0,U=P.length;D<U;D++)P[D]=0}function g(P){p(P,0)}function p(P,D){let U=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;U[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),G[P]!==D&&(n.vertexAttribDivisor(P,D),G[P]=D)}function v(){let P=r.newAttributes,D=r.enabledAttributes;for(let U=0,L=D.length;U<L;U++)D[U]!==P[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function A(P,D,U,L,G,X,W){W===!0?n.vertexAttribIPointer(P,D,U,G,X):n.vertexAttribPointer(P,D,U,L,G,X)}function _(P,D,U,L){x();let G=L.attributes,X=U.getAttributes(),W=D.defaultAttributeValues;for(let ne in X){let q=X[ne];if(q.location>=0){let Q=G[ne];if(Q===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let te=Q.normalized,ye=Q.itemSize,De=e.get(Q);if(De===void 0)continue;let Y=De.buffer,de=De.type,_e=De.bytesPerElement,Ee=de===n.INT||de===n.UNSIGNED_INT||Q.gpuType===Jl;if(Q.isInterleavedBufferAttribute){let pe=Q.data,Oe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Ft=Q.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Fe=0;Fe<q.locationSize;Fe++)p(q.location+Fe,pe.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)g(q.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Fe=0;Fe<q.locationSize;Fe++)A(q.location+Fe,ye/q.locationSize,de,te,Oe*_e,(Ft+ye/q.locationSize*Fe)*_e,Ee)}else{if(Q.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe,Q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<q.locationSize;pe++)g(q.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let pe=0;pe<q.locationSize;pe++)A(q.location+pe,ye/q.locationSize,de,te,ye*_e,ye/q.locationSize*pe*_e,Ee)}}else if(W!==void 0){let te=W[ne];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(q.location,te);break;case 3:n.vertexAttrib3fv(q.location,te);break;case 4:n.vertexAttrib4fv(q.location,te);break;default:n.vertexAttrib1fv(q.location,te)}}}}v()}function M(){I();for(let P in i){let D=i[P];for(let U in D){let L=D[U];for(let G in L){let X=L[G];for(let W in X)f(X[W].object),delete X[W];delete L[G]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let U in D){let L=D[U];for(let G in L){let X=L[G];for(let W in X)f(X[W].object),delete X[W];delete L[G]}}delete i[P.id]}function b(P){for(let D in i){let U=i[D];for(let L in U){let G=U[L];if(G[P.id]===void 0)continue;let X=G[P.id];for(let W in X)f(X[W].object),delete X[W];delete G[P.id]}}}function S(P){for(let D in i){let U=i[D],L=P.isInstancedMesh===!0?P.id:0,G=U[L];if(G!==void 0){for(let X in G){let W=G[X];for(let ne in W)f(W[ne].object),delete W[ne];delete G[X]}delete U[L],Object.keys(U).length===0&&delete i[D]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function uv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==kn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==bn&&b!==Hn&&!S&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Le("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:_,maxSamples:M,samples:T}}function pv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new di,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||i!==0||s;return s=h,i=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let v=r?0:i,A=v*4,_=p.clippingState||null;l.value=_,_=f(m,h,A,u);for(let M=0;M!==A;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,_=u;A!==x;++A,_+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var vo=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Qs});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===Tn&&(t.minFilter=ln),new Yr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Dp=256,mv=3,gv=20,rm=256,am=16,bv=3,xv=new z,vv=new Ce,Ss=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new ze(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(vv));let g=new Yr(i,s,f);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=m,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dp,Mf(e))}_fromTexture(e,t){e.mapping===nr||e.mapping===$r?this._setSize(e.image.length===0?Dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fp(e,!1,!1),i=Math.log2(e)-mv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===nr||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yv(),this._integrationMaterial=_v());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Fp(n,e,t){return new vo(n,{minFilter:Tn,generateMipmaps:e,type:gi,colorSpace:Ha,depthBuffer:t})}function yo(n,e,t){return new tn({name:n,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Ot,blending:Qs,depthTest:!1,depthWrite:!1})}function yv(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function _v(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function Sv(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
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
	`)}function Np(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===jl||u===Kl)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new vo(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,m=u===jl||u===Kl,x=u===nr||u===$r;if(m||x){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Ss(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Ss(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,u){return u===jl?h.mapping=nr:u===Kl&&(h.mapping=$r),h}function l(h){let u=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&u++;return u===m}function c(h){let u=h.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oa("WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function f(m){let x=m.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,A=g.count>=65535?Ka:ja,_=new A(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let b=x.array;p=x.version;for(let S=0,I=0;S<v;S+=3){let E=b[S+0],P=b[S+1],D=b[S+2];M[I++]=E,M[I++]=P,M[I++]=P,M[I++]=D,M[I++]=D,M[I++]=E}}else{p=g.version;for(let b=0,S=0;b<v;b+=3){let I=b+0,E=b+1,P=b+2;M[S++]=I,M[S++]=E,M[S++]=E,M[S++]=P,M[S++]=P,M[S++]=I}}_.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function h(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Av(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,u){u!==0&&(n.drawElementsInstanced(i,h,r,d*a,u),t.update(h,i,u))}function f(d,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rv(n,e,t){let i=new WeakMap,s=new tt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==d){let I=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;u===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let _=o.attributes.position.count*A,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*M*4*d),b=new Ws(T,_,M,d);b.type=Hn,b.needsUpdate=!0;let S=A*4;for(let E=0;E<d;E++){let P=g[E],D=p[E],U=v[E],L=_*M*4*E;for(let G=0;G<P.count;G++){let X=G*S;u===!0&&(s.fromBufferAttribute(P,G),T[L+X+0]=s.x,T[L+X+1]=s.y,T[L+X+2]=s.z,T[L+X+3]=0),m===!0&&(s.fromBufferAttribute(D,G),T[L+X+4]=s.x,T[L+X+5]=s.y,T[L+X+6]=s.z,T[L+X+7]=0),x===!0&&(s.fromBufferAttribute(U,G),T[L+X+8]=s.x,T[L+X+9]=s.y,T[L+X+10]=s.z,T[L+X+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new qe(_,M)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Cv(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Pv={[rf]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function Lv(n,e,t,i,s,r){let a=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new pt;f.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new lt([0,2,0,0,2,0],2));let d=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(f,d),u=new ao(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,v=null,A=[],_=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),l!==null&&l.setSize(M,T);for(let b=0;b<A.length;b++){let S=A[b];S.setSize&&S.setSize(M,T)}},this.setEffects=function(M){A=M,_=A.length>0&&A[0].isRenderPass===!0;let T=a.width,b=a.height;A.length>0&&o===null&&(o=new On(T,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new On(T,b,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&A.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Yi(T,b),r===!0&&(c.format=Ji,c.type=ir)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<A.length;I++){let E=A[I];E.setSize&&E.setSize(T,b),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,T){if(g||M.toneMapping===Ci&&A.length===0)return!1;if(v=T,T!==null){let b=T.width,S=T.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return _===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Ci,!0},this.hasRenderPass=function(){return _},this.end=function(M,T){M.toneMapping=p,g=!0;let b=a,S=o;for(let I=0;I<A.length;I++){let E=A[I];E.enabled!==!1&&(E.render(M,S,b,T),E.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,d.defines={},Qe.getTransfer(m)===ot&&(d.defines.SRGB_TRANSFER="");let I=Pv[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(h,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}var om=new Ut,lm=new Yi(1,1),cm=new Qa(1),hm=new Ws,fm=new Cl,um=new $a,Up=[],Op=[],Bp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);function ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uc(n,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,i))return;Vp.set(i),n.uniformMatrix2fv(this.addr,!1,Vp),qt(t,i)}}function zv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,i))return;Gp.set(i),n.uniformMatrix3fv(this.addr,!1,Gp),qt(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,i))return;Bp.set(i),n.uniformMatrix4fv(this.addr,!1,Bp),qt(t,i)}}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Oc(n){return n.version===0&&(n.compareFunction=yf,n.needsUpdate=!0),n}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oc(lm):r=om,t.setTexture2D(e||r,s)}function Kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oc(cm):r=um,t.setTextureCube(e||r,s)}function Jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hm,s)}function Zv(n){switch(n){case 5126:return Iv;case 35664:return kv;case 35665:return Dv;case 35666:return Fv;case 35674:return Nv;case 35675:return zv;case 35676:return Uv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Hv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Jv}}function $v(n,e){n.uniform1fv(this.addr,e)}function Qv(n,e){let t=ta(e,this.size,2);n.uniform2fv(this.addr,t)}function ey(n,e){let t=ta(e,this.size,3);n.uniform3fv(this.addr,t)}function ty(n,e){let t=ta(e,this.size,4);n.uniform4fv(this.addr,t)}function ny(n,e){let t=ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iy(n,e){let t=ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sy(n,e){let t=ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ry(n,e){n.uniform1iv(this.addr,e)}function ay(n,e){n.uniform2iv(this.addr,e)}function oy(n,e){n.uniform3iv(this.addr,e)}function ly(n,e){n.uniform4iv(this.addr,e)}function cy(n,e){n.uniform1uiv(this.addr,e)}function hy(n,e){n.uniform2uiv(this.addr,e)}function fy(n,e){n.uniform3uiv(this.addr,e)}function uy(n,e){n.uniform4uiv(this.addr,e)}function dy(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Oc(lm):a=om;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function py(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fm,r[a])}function my(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Oc(cm):a=um;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gy(n,e,t){let i=this.cache,s=e.length,r=Uc(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hm,r[a])}function by(n){switch(n){case 5126:return $v;case 35664:return Qv;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return fy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var Uf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=by(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function Hp(n,e){n.seq.push(e),n.map[e.id]=e}function xy(n,e,t){let i=n.name,s=i.length;for(Nf.lastIndex=0;;){let r=Nf.exec(i),a=Nf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hp(t,c===void 0?new Uf(o,n,e):new Of(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Bf(o),Hp(t,d)),t=d}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vy=37297,yy=0;function _y(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var qp=new Ue;function Sy(n){Qe._getMatrix(qp,Qe.workingColorSpace,n);let e=`mat3( ${qp.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_y(n.getShaderSource(e),o)}else return r}function wy(n,e){let t=Sy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var My={[rf]:"Linear",[af]:"Reinhard",[of]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[oo]:"Neutral",[cf]:"Custom"};function Ty(n,e){let t=My[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new z;function Ay(){Qe.getLuminanceCoefficients(Nc);let n=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Ry(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xo(n){return n!==""}function jp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(Py,Ly)}function Ly(n,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gf(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(n){return n.replace(Iy,ky)}function ky(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Dy={[$s]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function Fy(n){return Dy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[$r]:"ENVMAP_MODE_REFRACTION"};function zy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function Oy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[n.combine]||"ENVMAP_BLENDING_NONE"}function By(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=zy(t),d=Oy(t),h=Ey(t),u=Ry(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(xo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(x=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?He.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,wy("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=Gf(a),a=jp(a,t),a=Kp(a,t),o=Gf(o),o=jp(o,t),o=Kp(o,t),a=Yp(a),o=Yp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+x+a,A=p+g+o,_=Wp(s,s.VERTEX_SHADER,v),M=Wp(s,s.FRAGMENT_SHADER,A);s.attachShader(m,_),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(E){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",L=P.trim(),G=D.trim(),X=U.trim(),W=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,M);else{let q=Xp(s,_,"vertex"),Q=Xp(s,M,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+q+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(G===""||X==="")&&(ne=!1);ne&&(E.diagnostics={runnable:W,programLog:L,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(_),s.deleteShader(M),b=new ea(s,m),S=Cy(s,m)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,vy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}var Gy=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hf(e),t.set(e,i)),i}},Hf=class{constructor(e){this.id=Gy++,this.code=e,this.usedTimes=0}};function Vy(n){return n===_s||n===po||n===mo}function Hy(n,e,t,i,s,r){let a=new Xa,o=new Vf,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,E,P,D){let U=E.fog,L=P.geometry,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=e.get(b.envMap||G,X),ne=h[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Le("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0,ye=0;L.morphAttributes.position!==void 0&&(ye=1),L.morphAttributes.normal!==void 0&&(ye=2),L.morphAttributes.color!==void 0&&(ye=3);let De,Y,de,_e;if(ne){let ge=Li[ne];De=ge.vertexShader,Y=ge.fragmentShader}else{De=b.vertexShader,Y=b.fragmentShader;let ge=o.getVertexShaderStage(b),ht=o.getFragmentShaderStage(b);o.update(b,ge,ht),de=ge.id,_e=ht.id}let Ee=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,Ft=P.isBatchedMesh===!0,Fe=!!b.map,ct=!!b.matcap,ut=!!W,Je=ut&&W.isPMREMTexture===!0,rn=!!b.aoMap,Gt=!!b.lightMap,Pn=!!b.bumpMap&&b.wireframe===!1,At=!!b.normalMap,wi=!!b.displacementMap,Jt=!!b.emissiveMap,Yn=!!b.metalnessMap,Jn=!!b.roughnessMap,Zn=b.anisotropy>0,N=b.clearcoat>0,$n=b.diffuseRoughness>0,St=b.dispersion>0,wt=b.retroreflectivity>0,me=b.iridescence>0,Vt=b.sheen>0,ke=b.transmission>0,Be=Zn&&!!b.anisotropyMap,R=N&&!!b.clearcoatMap,y=N&&!!b.clearcoatNormalMap,B=N&&!!b.clearcoatRoughnessMap,ie=$n&&!!b.diffuseRoughnessMap,ee=me&&!!b.iridescenceMap,ae=me&&!!b.iridescenceThicknessMap,fe=Vt&&!!b.sheenColorMap,J=Vt&&!!b.sheenRoughnessMap,Z=!!b.specularMap,le=!!b.specularColorMap,k=!!b.specularIntensityMap,$=ke&&!!b.transmissionMap,K=ke&&!!b.thicknessMap,ce=!!b.gradientMap,re=!!b.alphaMap,oe=b.alphaTest>0,Re=!!b.alphaHash,Ke=!!b.extensions,se=Ci;b.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=n.toneMapping);let Pe=Je?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Xe={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:Y,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:_e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:Ft,batchingColor:Ft&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:ct,envMap:ut,envMapMode:ut&&W.mapping,envMapPMREM:Je,envMapMaxLod:Je?Pe.length-1:null,envMapSize:Je?Pe[0].width:null,aoMap:rn,lightMap:Gt,bumpMap:Pn,normalMap:At,displacementMap:wi,emissiveMap:Jt,normalMapObjectSpace:At&&b.normalMapType===vp,normalMapTangentSpace:At&&b.normalMapType===go,packedNormalMap:At&&b.normalMapType===go&&Vy(b.normalMap.format),metalnessMap:Yn,roughnessMap:Jn,anisotropy:Zn,anisotropyMap:Be,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:$n,diffuseRoughnessMap:ie,dispersion:St,retroreflection:wt,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:ae,sheen:Vt,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:Z,specularColorMap:le,specularIntensityMap:k,transmission:ke,transmissionMap:$,thicknessMap:K,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Zr&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Re,combine:b.combine,mapUv:Fe&&u(b.map.channel),aoMapUv:rn&&u(b.aoMap.channel),lightMapUv:Gt&&u(b.lightMap.channel),bumpMapUv:Pn&&u(b.bumpMap.channel),normalMapUv:At&&u(b.normalMap.channel),displacementMapUv:wi&&u(b.displacementMap.channel),emissiveMapUv:Jt&&u(b.emissiveMap.channel),metalnessMapUv:Yn&&u(b.metalnessMap.channel),roughnessMapUv:Jn&&u(b.roughnessMap.channel),anisotropyMapUv:Be&&u(b.anisotropyMap.channel),clearcoatMapUv:R&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(b.sheenRoughnessMap.channel),specularMapUv:Z&&u(b.specularMap.channel),specularColorMapUv:le&&u(b.specularColorMap.channel),specularIntensityMapUv:k&&u(b.specularIntensityMap.channel),transmissionMapUv:$&&u(b.transmissionMap.channel),thicknessMapUv:K&&u(b.thicknessMap.channel),alphaMapUv:re&&u(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(At||Zn),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Fe||re),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&At===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ye,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:Jt&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gt,flipSided:b.side===Ot,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ke&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&b.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(g(S,b),p(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=h[b.type],I;if(S){let E=Li[S];I=Lp.clone(E.uniforms)}else I=b.uniforms;return I}function A(b,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new By(n,S,b,s),c.push(I),f.set(S,I)),I}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),f.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:T}}function Wy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $p(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,x,g,p){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:u,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[e]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=m,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=p),e++,v}function l(h,u,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let A=o(h,u,m,x,g,p);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(h,u,m,x,g,p){let v=o(h,u,m,x,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function f(h,u){t.length>1&&t.sort(h||qy),i.length>1&&i.sort(u||Zp),s.length>1&&s.sort(u||Zp)}function d(){for(let h=e,u=n.length;h<u;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Xy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new $p,n.set(i,[a])):s>=r.length?(a=new $p,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function jy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ce};break;case"SpotLight":t={position:new z,direction:new z,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Ky(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Yy=0;function Jy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zy(n){let e=new jy,t=Ky(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Ge,a=new Ge;function o(c){let f=0,d=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,A=0,_=0,M=0,T=0,b=0,S=0,I=0,E=0;c.sort(Jy);for(let D=0,U=c.length;D<U;D++){let L=c[D],G=L.color,X=L.intensity,W=L.distance,ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_s?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=G.r*X,d+=G.g*X,h+=G.b*X;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],X);E++}else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=ne;let ye=Q.getViewportCount();for(let De=0;De<ye;De++)i.sunShadowMatrix[x+De]=Q.getMatrix(De),i.sunShadowCascade[x+De]=Q._cascadeData[De];x+=ye,m++}i.sun[u]=q,u++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[g]=te,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=q,g++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(G).multiplyScalar(X),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[v]=q;let Q=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,Q.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=ne,b++}v++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(G).multiplyScalar(X),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=q,A++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=ne,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=q,p++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(X),q.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[_]=q,_++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let P=i.hash;(P.sunLength!==u||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==A||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==M||P.numPointShadows!==T||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=A,i.point.length=p,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=E,P.sunLength=u,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=A,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=M,P.numPointShadows=T,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=E,i.version=Yy++)}function l(c,f){let d=0,h=0,u=0,m=0,x=0,g=0,p=f.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let _=c[v];if(_.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(_.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Qp(n){let e=new Zy(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $y(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qp(n),e.set(s,[o])):r>=a.length?(o=new Qp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,t_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],n_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],em=new Ge,bo=new z,zf=new z;function i_(n,e,t){let i=new bs,s=new qe,r=new qe,a=new tt,o=new no,l=new Il,c={},f=t.maxTextureSize,d={[Ri]:Ot,[Ot]:Ri,[gt]:gt},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Qy,fragmentShader:e_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let p=this.type;this.render=function(T,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Yd&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let I=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==this.type;U&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=T.length;L<G;L++){let X=T[L],W=X.shadow;if(W===void 0){Le("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Jr){if(X.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new On(s.x,s.y,{format:_s,type:gi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Yi(s.x,s.y,Hn),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Ki,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en}else X.isPointLight?(W.map=new vo(s.x),W.map.depthTexture=new Qa(s.x,mi)):(W.map=new On(s.x,s.y),W.map.depthTexture=new Yi(s.x,s.y,mi)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Ki,this.type===$s?(W.map.depthTexture.compareFunction=q?vf:xf,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,S);let te=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let ye=0;ye<Q;ye++){let De=W.getCamera(ye);if(X.isPointLight){let Y=W.camera,de=W.matrix,_e=X.distance||Y.far;_e!==Y.far&&(Y.far=_e,Y.updateProjectionMatrix()),bo.setFromMatrixPosition(X.matrixWorld),Y.position.copy(bo),zf.copy(Y.position),zf.add(t_[ye]),Y.up.copy(n_[ye]),Y.lookAt(zf),Y.updateMatrixWorld(),de.makeTranslation(-bo.x,-bo.y,-bo.z),em.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W._frustum.setFromProjectionMatrix(em,Y.coordinateSystem,Y.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(W.map),n.clear());let Y=W.getViewport(ye);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=W.getFrustum(ye),_(b,S,De,X,te,this.type)}W.isPointLightShadow!==!0&&this.type===Jr&&v(W,S),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(I,E,P)};function v(T,b){let S=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(s.x,s.y,{format:_s,type:gi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,S,h,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,S,u,x,null)}function A(T,b,S,I){let E=null,P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=E.uuid,U=b.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let G=L[U];G===void 0&&(G=E.clone(),L[U]=G,b.addEventListener("dispose",M)),E=G}if(E.visible=b.visible,E.wireframe=b.wireframe,I===Jr?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:d[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=S}return E}function _(T,b,S,I,E,P){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Jr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let L=e.update(T),G=T.material;if(Array.isArray(G)){let X=L.groups;for(let W=0,ne=X.length;W<ne;W++){let q=X[W],Q=G[q.materialIndex];if(Q&&Q.visible){let te=A(T,Q,I,P);T.onBeforeShadow(n,T,b,S,L,te,q),n.renderBufferDirect(S,null,L,te,T,q),T.onAfterShadow(n,T,b,S,L,te,q)}}}else if(G.visible){let X=A(T,G,I,P);T.onBeforeShadow(n,T,b,S,L,X,null),n.renderBufferDirect(S,null,L,X,T,null),T.onAfterShadow(n,T,b,S,L,X,null)}}let U=T.children;for(let L=0,G=U.length;L<G;L++)_(U[L],b,S,I,E,P)}function M(T){T.target.removeEventListener("dispose",M);for(let S in c){let I=c[S],E=T.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function s_(n,e){function t(){let k=!1,$=new tt,K=null,ce=new tt(0,0,0,0);return{setMask:function(re){K!==re&&!k&&(n.colorMask(re,re,re,re),K=re)},setLocked:function(re){k=re},setClear:function(re,oe,Re,Ke,se){se===!0&&(re*=Ke,oe*=Ke,Re*=Ke),$.set(re,oe,Re,Ke),ce.equals($)===!1&&(n.clearColor(re,oe,Re,Ke),ce.copy($))},reset:function(){k=!1,K=null,ce.set(-1,0,0,0)}}}function i(){let k=!1,$=!1,K=null,ce=null,re=null;return{setReversed:function(oe){if($!==oe){let Re=e.get("EXT_clip_control");oe?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let Ke=re;re=null,this.setClear(Ke)}},getReversed:function(){return $},setTest:function(oe){oe?pe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(oe){K!==oe&&!k&&(n.depthMask(oe),K=oe)},setFunc:function(oe){if($&&(oe=Cp[oe]),ce!==oe){switch(oe){case xl:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=oe}},setLocked:function(oe){k=oe},setClear:function(oe){re!==oe&&(re=oe,$&&(oe=1-oe),n.clearDepth(oe))},reset:function(){k=!1,K=null,ce=null,re=null,$=!1}}}function s(){let k=!1,$=null,K=null,ce=null,re=null,oe=null,Re=null,Ke=null,se=null;return{setTest:function(Pe){k||(Pe?pe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Pe){$!==Pe&&!k&&(n.stencilMask(Pe),$=Pe)},setFunc:function(Pe,Xe,ge){(K!==Pe||ce!==Xe||re!==ge)&&(n.stencilFunc(Pe,Xe,ge),K=Pe,ce=Xe,re=ge)},setOp:function(Pe,Xe,ge){(oe!==Pe||Re!==Xe||Ke!==ge)&&(n.stencilOp(Pe,Xe,ge),oe=Pe,Re=Xe,Ke=ge)},setLocked:function(Pe){k=Pe},setClear:function(Pe){se!==Pe&&(n.clearStencil(Pe),se=Pe)},reset:function(){k=!1,$=null,K=null,ce=null,re=null,oe=null,Re=null,Ke=null,se=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,A=null,_=null,M=null,T=null,b=null,S=new Ce(0,0,0),I=0,E=!1,P=null,D=null,U=null,L=null,G=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ne>=2);let Q=null,te={},ye=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Y=new tt().fromArray(ye),de=new tt().fromArray(De);function _e(k,$,K,ce){let re=new Uint8Array(4),oe=n.createTexture();n.bindTexture(k,oe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<K;Re++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D($+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return oe}let Ee={};Ee[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(Ur),Pn(!1),At(Qh),pe(n.CULL_FACE),rn(Qs);function pe(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function Oe(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Ft(k,$){return h[k]!==$?(n.bindFramebuffer(k,$),h[k]=$,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Fe(k,$){let K=m,ce=!1;if(k){K=u.get($),K===void 0&&(K=[],u.set($,K));let re=k.textures;if(K.length!==re.length||K[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Re=re.length;oe<Re;oe++)K[oe]=n.COLOR_ATTACHMENT0+oe;K.length=re.length,ce=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ce=!0);ce&&n.drawBuffers(K)}function ct(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ut={[tr]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[$d]:n.FUNC_REVERSE_SUBTRACT};ut[Qd]=n.MIN,ut[ep]=n.MAX;let Je={[tp]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[nf]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[sf]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[ap]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[fp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(k,$,K,ce,re,oe,Re,Ke,se,Pe){if(k===Qs){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(pe(n.BLEND),g=!0),k!==Jd){if(k!==p||Pe!==E){if((v!==tr||M!==tr)&&(n.blendEquation(n.FUNC_ADD),v=tr,M=tr),Pe)switch(k){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",k);break}else switch(k){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ef:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",k);break}A=null,_=null,T=null,b=null,S.set(0,0,0),I=0,p=k,E=Pe}return}re=re||$,oe=oe||K,Re=Re||ce,($!==v||re!==M)&&(n.blendEquationSeparate(ut[$],ut[re]),v=$,M=re),(K!==A||ce!==_||oe!==T||Re!==b)&&(n.blendFuncSeparate(Je[K],Je[ce],Je[oe],Je[Re]),A=K,_=ce,T=oe,b=Re),(Ke.equals(S)===!1||se!==I)&&(n.blendColor(Ke.r,Ke.g,Ke.b,se),S.copy(Ke),I=se),p=k,E=!1}function Gt(k,$){k.side===gt?Oe(n.CULL_FACE):pe(n.CULL_FACE);let K=k.side===Ot;$&&(K=!K),Pn(K),k.blending===Zr&&k.transparent===!1?rn(Qs):rn(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ce=k.stencilWrite;o.setTest(ce),ce&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Jt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pn(k){P!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),P=k)}function At(k){k!==jd?(pe(n.CULL_FACE),k!==D&&(k===Qh?n.cullFace(n.BACK):k===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),D=k}function wi(k){k!==U&&(W&&n.lineWidth(k),U=k)}function Jt(k,$,K){k?(pe(n.POLYGON_OFFSET_FILL),(L!==$||G!==K)&&(L=$,G=K,a.getReversed()&&($=-$,K=-K),n.polygonOffset($,K))):Oe(n.POLYGON_OFFSET_FILL)}function Yn(k){k?pe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Jn(k){k===void 0&&(k=n.TEXTURE0+X-1),Q!==k&&(n.activeTexture(k),Q=k)}function Zn(k,$,K){K===void 0&&(Q===null?K=n.TEXTURE0+X-1:K=Q);let ce=te[K];ce===void 0&&(ce={type:void 0,texture:void 0},te[K]=ce),(ce.type!==k||ce.texture!==$)&&(Q!==K&&(n.activeTexture(K),Q=K),n.bindTexture(k,$||Ee[k]),ce.type=k,ce.texture=$)}function N(){let k=te[Q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $n(){try{n.compressedTexImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function wt(){try{n.texSubImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function me(){try{n.texSubImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function Be(){try{n.texStorage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function R(){try{n.texStorage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function y(){try{n.texImage2D(...arguments)}catch(k){Ne("WebGLState:",k)}}function B(){try{n.texImage3D(...arguments)}catch(k){Ne("WebGLState:",k)}}function ie(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function ee(k,$){d[k]!==$&&(n.pixelStorei(k,$),d[k]=$)}function ae(k){Y.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function fe(k){de.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),de.copy(k))}function J(k,$){let K=c.get($);K===void 0&&(K=new WeakMap,c.set($,K));let ce=K.get(k);ce===void 0&&(ce=n.getUniformBlockIndex($,k.name),n.uniformBlockBinding($,ce,ce),K.set(k,ce))}function Z(k,$,K){let re=c.get($).get(k);l[re]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,K),l[re]=K)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},Q=null,te={},h={},l={},u=new WeakMap,m=[],x=null,g=!1,p=null,v=null,A=null,_=null,M=null,T=null,b=null,S=new Ce(0,0,0),I=0,E=!1,P=null,D=null,U=null,L=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Oe,bindFramebuffer:Ft,drawBuffers:Fe,useProgram:ct,setBlending:rn,setMaterial:Gt,setFlipSided:Pn,setCullFace:At,setLineWidth:wi,setPolygonOffset:Jt,setScissorTest:Yn,activeTexture:Jn,bindTexture:Zn,unbindTexture:N,compressedTexImage2D:$n,compressedTexImage3D:St,texImage2D:y,texImage3D:B,pixelStorei:ee,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Be,texStorage3D:R,texSubImage2D:wt,texSubImage3D:me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ke,scissor:ae,viewport:fe,reset:le}}function r_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,f=new WeakMap,d=new Set,h,u=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return g?new OffscreenCanvas(R,y):Br("canvas")}function v(R,y,B){let ie=1,ee=Be(R);if((ee.width>B||ee.height>B)&&(ie=B/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);h===void 0&&(h=p(ae,fe));let J=y?p(ae,fe):h;return J.width=ae,J.height=fe,J.getContext("2d").drawImage(R,0,0,ae,fe),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ae+"x"+fe+")."),J}else return"data"in R&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function A(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,y,B,ie,ee,ae=!1){if(R!==null){if(n[R]!==void 0)return n[R];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8),B===n.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),B===n.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),y===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8),B===n.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),B===n.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(B===n.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),B===n.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let Z=ae?Wa:Qe.getTransfer(ee);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=Z===ot?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),B===n.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(R,y){let B;return R?y===null||y===mi||y===ir?B=n.DEPTH24_STENCIL8:y===Hn?B=n.DEPTH32F_STENCIL8:y===Qr&&(B=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mi||y===ir?B=n.DEPTH_COMPONENT24:y===Hn?B=n.DEPTH_COMPONENT32F:y===Qr&&(B=n.DEPTH_COMPONENT16),B}function S(R,y){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){let y=new WeakRef(R);i.get(R).__ref=y,m.add(y),x.register(R,y,y)}function E(R){let y=i.get(R).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function P(R){U(R.target)}function D(R){L(R.target)}function U(R){R.removeEventListener("dispose",P),E(R),X(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",D),E(R),ne(R)}function G(){for(let R of m){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):U(y))}m.clear(),d.clear()}function X(R){let y=i.get(R);if(y.__webglInit===void 0)return;let B=R.source,ie=u.get(B);if(ie){let ee=ie[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(R),Object.keys(ie).length===0&&u.delete(B)}i.remove(R)}function W(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let B=R.source,ie=u.get(B);delete ie[y.__cacheKey],a.memory.textures--}function ne(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&U(B),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ae=0;ae<y.__webglFramebuffer[ee].length;ae++)n.deleteFramebuffer(y.__webglFramebuffer[ee][ae]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ie=R.textures;for(let ee=0,ae=ie.length;ee<ae;ee++){let fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(R)}let q=0;function Q(){q=0}function te(){return q}function ye(R){q=R}function De(){let R=q;return R>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Y(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function de(R,y){let B=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let ie=R.image;if(ie===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(B,R,y);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function _e(R,y){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Gt(B,R,y);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function Ee(R,y){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Gt(B,R,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function pe(R,y){let B=i.get(R);if(R.version>0&&B.__version!==R.version){Pn(B,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let Oe={[on]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},Ft={[en]:n.NEAREST,[bp]:n.NEAREST_MIPMAP_NEAREST,[lo]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[Tn]:n.LINEAR_MIPMAP_LINEAR},Fe={[_p]:n.NEVER,[yf]:n.ALWAYS,[Sp]:n.LESS,[xf]:n.LEQUAL,[wp]:n.EQUAL,[vf]:n.GEQUAL,[Mp]:n.GREATER,[Tp]:n.NOTEQUAL};function ct(R,y){if(y.type===Hn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ln||y.magFilter===Yl||y.magFilter===lo||y.magFilter===Tn||y.minFilter===ln||y.minFilter===Yl||y.minFilter===lo||y.minFilter===Tn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Oe[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Oe[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Oe[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ft[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ft[y.minFilter]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===en||y.minFilter!==lo&&y.minFilter!==Tn||y.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ut(R,y){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",P),I(y));let ie=y.source,ee=u.get(ie);ee===void 0&&(ee={},u.set(ie,ee));let ae=Y(y);if(ae!==R.__cacheKey){ee[ae]===void 0&&(ee[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[ae].usedTimes++;let fe=ee[R.__cacheKey];fe!==void 0&&(ee[R.__cacheKey].usedTimes--,fe.usedTimes===0&&W(y)),R.__cacheKey=ae,R.__webglTexture=ee[ae].texture}return B}function Je(R,y,B){return Math.floor(Math.floor(R/B)/y)}function rn(R,y,B,ie){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,B,ie,y.data);else{ae.sort((k,$)=>k.start-$.start);let fe=0;for(let k=1;k<ae.length;k++){let $=ae[fe],K=ae[k],ce=$.start+$.count,re=Je(K.start,y.width,4),oe=Je($.start,y.width,4);K.start<=ce+1&&re===oe&&Je(K.start+K.count-1,y.width,4)===re?$.count=Math.max($.count,K.start+K.count-$.start):(++fe,ae[fe]=K)}ae.length=fe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let k=0,$=ae.length;k<$;k++){let K=ae[k],ce=Math.floor(K.start/4),re=Math.ceil(K.count/4),oe=ce%y.width,Re=Math.floor(ce/y.width),Ke=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,oe,Re,Ke,se,B,ie,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Gt(R,y,B){let ie=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=ut(R,y),ae=y.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+B);let fe=i.get(ae);if(ae.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let se=Qe.getPrimaries(Qe.workingColorSpace),Pe=y.colorSpace===Zi?null:Qe.getPrimaries(y.colorSpace),Xe=y.colorSpace===Zi||se===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=v(y.image,!1,s.maxTextureSize);Z=ke(y,Z);let le=r.convert(y.format,y.colorSpace),k=r.convert(y.type),$=T(y.internalFormat,le,k,y.normalized,y.colorSpace,y.isVideoTexture);ct(ie,y);let K,ce=y.mipmaps,re=y.isVideoTexture!==!0,oe=fe.__version===void 0||ee===!0,Re=ae.dataReady,Ke=S(y,Z);if(y.isDepthTexture)$=b(y.format===Ji,y.type),oe&&(re?t.texStorage2D(n.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,$,Z.width,Z.height,0,le,k,null));else if(y.isDataTexture)if(ce.length>0){re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ke,$,ce[0].width,ce[0].height);for(let se=0,Pe=ce.length;se<Pe;se++)K=ce[se],re?Re&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,K.width,K.height,le,k,K.data):t.texImage2D(n.TEXTURE_2D,se,$,K.width,K.height,0,le,k,K.data);y.generateMipmaps=!1}else re?(oe&&t.texStorage2D(n.TEXTURE_2D,Ke,$,Z.width,Z.height),Re&&rn(y,Z,le,k)):t.texImage2D(n.TEXTURE_2D,0,$,Z.width,Z.height,0,le,k,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){re&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,$,ce[0].width,ce[0].height,Z.depth);for(let se=0,Pe=ce.length;se<Pe;se++)if(K=ce[se],y.format!==kn)if(le!==null)if(re){if(Re)if(y.layerUpdates.size>0){let Xe=Pf(K.width,K.height,y.format,y.type);for(let ge of y.layerUpdates){let ht=K.data.subarray(ge*Xe/K.data.BYTES_PER_ELEMENT,(ge+1)*Xe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ge,K.width,K.height,1,le,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,le,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,$,K.width,K.height,Z.depth,0,K.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,Z.depth,le,k,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,$,K.width,K.height,Z.depth,0,le,k,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(n.TEXTURE_2D,Ke,$,ce[0].width,ce[0].height);for(let se=0,Pe=ce.length;se<Pe;se++)K=ce[se],y.format!==kn?le!==null?re?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,K.width,K.height,le,K.data):t.compressedTexImage2D(n.TEXTURE_2D,se,$,K.width,K.height,0,K.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Re&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,K.width,K.height,le,k,K.data):t.texImage2D(n.TEXTURE_2D,se,$,K.width,K.height,0,le,k,K.data)}else if(y.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,$,Z.width,Z.height,Z.depth),Re)if(y.layerUpdates.size>0){let se=Pf(Z.width,Z.height,y.format,y.type);for(let Pe of y.layerUpdates){let Xe=Z.data.subarray(Pe*se/Z.data.BYTES_PER_ELEMENT,(Pe+1)*se/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,Z.width,Z.height,1,le,k,Xe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,k,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,le,k,Z.data);else if(y.isData3DTexture)re?(oe&&t.texStorage3D(n.TEXTURE_3D,Ke,$,Z.width,Z.height,Z.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,k,Z.data)):t.texImage3D(n.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,le,k,Z.data);else if(y.isFramebufferTexture){if(oe)if(re)t.texStorage2D(n.TEXTURE_2D,Ke,$,Z.width,Z.height);else{let se=Z.width,Pe=Z.height;for(let Xe=0;Xe<Ke;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,$,se,Pe,0,le,k,null),se>>=1,Pe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Z.parentNode!==se){se.appendChild(Z),d.add(y),se.onpaint=Pe=>{let Xe=Pe.changedElements;for(let ge of d)Xe.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let Xe=n.RGBA,ge=n.RGBA,ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ge,ht,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&oe){let se=Be(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ke,$,se.width,se.height)}for(let se=0,Pe=ce.length;se<Pe;se++)K=ce[se],re?Re&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,le,k,K):t.texImage2D(n.TEXTURE_2D,se,$,le,k,K);y.generateMipmaps=!1}else if(re){if(oe){let se=Be(Z);t.texStorage2D(n.TEXTURE_2D,Ke,$,se.width,se.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,k,Z)}else t.texImage2D(n.TEXTURE_2D,0,$,le,k,Z);A(y)&&y.mipmapsAutoUpdate===!0&&_(ie),fe.__version=ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Pn(R,y,B){if(y.image.length!==6)return;let ie=ut(R,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let ae=i.get(ee);if(ee.version!==ae.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);let fe=Qe.getPrimaries(Qe.workingColorSpace),J=y.colorSpace===Zi?null:Qe.getPrimaries(y.colorSpace),Z=y.colorSpace===Zi||fe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let le=y.isCompressedTexture||y.image[0].isCompressedTexture,k=y.image[0]&&y.image[0].isDataTexture,$=[];for(let ge=0;ge<6;ge++)!le&&!k?$[ge]=v(y.image[ge],!0,s.maxCubemapSize):$[ge]=k?y.image[ge].image:y.image[ge],$[ge]=ke(y,$[ge]);let K=$[0],ce=r.convert(y.format,y.colorSpace),re=r.convert(y.type),oe=T(y.internalFormat,ce,re,y.normalized,y.colorSpace),Re=y.isVideoTexture!==!0,Ke=ae.__version===void 0||ie===!0,se=ee.dataReady,Pe=S(y,K);ct(n.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(oe=b(y.format===Ji,y.type),Ke)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,K.width,K.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,K.width,K.height,0,ce,re,null)}else if(le){Re&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,oe,K.width,K.height);for(let ge=0;ge<6;ge++){Xe=$[ge].mipmaps;for(let ht=0;ht<Xe.length;ht++){let Zt=Xe[ht];y.format!==kn?ce!==null?Re?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht,0,0,Zt.width,Zt.height,ce,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht,oe,Zt.width,Zt.height,0,Zt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht,0,0,Zt.width,Zt.height,ce,re,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht,oe,Zt.width,Zt.height,0,ce,re,Zt.data)}}}else{if(Xe=y.mipmaps,Re&&Ke){Xe.length>0&&Pe++;let ge=Be($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(k){Re?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$[ge].width,$[ge].height,ce,re,$[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,$[ge].width,$[ge].height,0,ce,re,$[ge].data);for(let ht=0;ht<Xe.length;ht++){let ls=Xe[ht].image[ge].image;Re?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht+1,0,0,ls.width,ls.height,ce,re,ls.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht+1,oe,ls.width,ls.height,0,ce,re,ls.data)}}else{Re?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ce,re,$[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,ce,re,$[ge]);for(let ht=0;ht<Xe.length;ht++){let Zt=Xe[ht];Re?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht+1,0,0,ce,re,Zt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ht+1,oe,ce,re,Zt.image[ge])}}}A(y)&&y.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ae.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function At(R,y,B,ie,ee,ae){let fe=r.convert(B.format,B.colorSpace),J=r.convert(B.type),Z=T(B.internalFormat,fe,J,B.normalized,B.colorSpace),le=i.get(y),k=i.get(B);if(k.__renderTarget=y,!le.__hasExternalTextures){let $=Math.max(1,y.width>>ae),K=Math.max(1,y.height>>ae);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ae,Z,$,K,y.depth,0,fe,J,null):t.texImage2D(ee,ae,Z,$,K,0,fe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,k.__webglTexture,0,wt(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,k.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function wi(R,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let ie=y.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ae=b(y.stencilBuffer,ee),fe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(y),ae,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(y),ae,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ae,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let ie=y.textures;for(let ee=0;ee<ie.length;ee++){let ae=ie[ee],fe=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),Z=T(ae.internalFormat,fe,J,ae.normalized,ae.colorSpace);me(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(y),Z,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(y),Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(R,y,B){let ie=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);ee.__renderTarget=y;let ae=ie?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||ae.width!==y.width||ae.height!==y.height)&&(ae.width=y.width,ae.height=y.height,y.depthTexture.needsUpdate=!0),ie?pe(y.depthTexture,0):de(y.depthTexture,0);let fe=ee.__webglTexture,J=wt(y),Z=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,le=y.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ki)me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,fe,0);else if(y.depthTexture.format===Ji)me(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Z,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,le,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yn(R){let y=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ie){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ie}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)Jt(y.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Jt(y.__webglFramebuffer[0],R,0):Jt(y.__webglFramebuffer,R,0);else if(B){y.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ie]),y.__webglDepthbuffer[ie]===void 0)y.__webglDepthbuffer[ie]=n.createRenderbuffer(),wi(y.__webglDepthbuffer[ie],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),wi(y.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(R,y,B){let ie=i.get(R);y!==void 0&&At(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Yn(R)}function Zn(R){let y=R.texture,B=i.get(R),ie=i.get(y);R.addEventListener("dispose",D),I(R);let ee=R.textures,ae=R.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=y.version,a.memory.textures++),ae){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let Z=0;Z<y.mipmaps.length;Z++)B.__webglFramebuffer[J][Z]=n.createFramebuffer()}else B.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)B.__webglFramebuffer[J]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(fe)for(let J=0,Z=ee.length;J<Z;J++){let le=i.get(ee[J]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Z=ee[J];B.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let le=r.convert(Z.format,Z.colorSpace),k=r.convert(Z.type),$=T(Z.internalFormat,le,k,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),K=wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,B.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),wi(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ct(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)At(B.__webglFramebuffer[J][Z],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else At(B.__webglFramebuffer[J],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(y)?_(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,Z=ee.length;J<Z;J++){let le=ee[J],k=i.get(le),$=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,k.__webglTexture),ct($,le),At(B.__webglFramebuffer,R,le,n.COLOR_ATTACHMENT0+J,$,0),A(le)&&_($)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),ct(J,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)At(B.__webglFramebuffer[Z],R,y,n.COLOR_ATTACHMENT0,J,Z);else At(B.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,J,0);A(y)?_(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Yn(R)}function N(R){let y=R.textures;for(let B=0,ie=y.length;B<ie;B++){let ee=y[B];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let ae=M(R),fe=i.get(ee).__webglTexture;t.bindTexture(ae,fe),_(ae),t.unbindTexture()}}}let $n=[];function St(R){if(R.samples>0){if(me(R)===!1){let y=R.textures,B=R.width,ie=R.height,ee=n.COLOR_BUFFER_BIT,ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),J=y.length>1;if(J)for(let le=0;le<y.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let le=0;le<y.length;le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);let k=i.get(y[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,B,ie,0,0,B,ie,ee,n.NEAREST),l===!0&&($n.length=0,$n.push(n.COLOR_ATTACHMENT0+le),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&$n.push(ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let le=0;le<y.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);let k=i.get(y[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function me(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Vt(R){let y=a.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function ke(R,y){let B=R.colorSpace,ie=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ha&&B!==Zi&&(Qe.getTransfer(B)===ot?(ie!==kn||ee!==bn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",B)),y}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ye,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=Ee,this.setTextureCube=pe,this.rebindTextures=Jn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Yn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=me,this.dispose=G}function a_(n,e){function t(i,s=Zi){let r,a=Qe.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uf)return n.BYTE;if(i===df)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===Jl)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===bf)return n.RGB;if(i===kn)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===co||i===ho||i===fo||i===uo)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===sc||i===rc||i===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===lc||i===cc||i===hc||i===fc||i===po||i===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===lc)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return r.COMPRESSED_R11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dc||i===pc||i===mc||i===gc||i===bc||i===xc||i===vc||i===yc||i===_c||i===Sc||i===wc||i===Mc||i===Tc||i===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Rc||i===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Lc||i===mo||i===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new Wf,p={},v=t.getContextAttributes(),A=null,_=null,M=[],T=[],b=new qe,S=null,I=null,E=new wn;E.viewport=new tt;let P=new wn;P.viewport=new tt;let D=[E,P],U=new Wl,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=M[Y];return de===void 0&&(de=new Wr,M[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=M[Y];return de===void 0&&(de=new Wr,M[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=M[Y];return de===void 0&&(de=new Wr,M[Y]=de),de.getHandSpace()};function X(Y){let de=T.indexOf(Y.inputSource);if(de===-1)return;let _e=M[de];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<M.length;Y++){let de=T[Y];de!==null&&(T[Y]=null,M[Y].disconnect(de))}L=null,G=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(A),u=null,h=null,d=null,s=null,_=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ee=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Ji:Ki,Ee=v.stencil?ir:mi);let Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Oe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new On(h.textureWidth,h.textureHeight,{format:kn,type:bn,depthTexture:new Yi(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new On(u.framebufferWidth,u.framebufferHeight,{format:kn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(Y){for(let de=0;de<Y.removed.length;de++){let _e=Y.removed[de],Ee=T.indexOf(_e);Ee>=0&&(T[Ee]=null,M[Ee].disconnect(_e))}for(let de=0;de<Y.added.length;de++){let _e=Y.added[de],Ee=T.indexOf(_e);if(Ee===-1){for(let Oe=0;Oe<M.length;Oe++)if(Oe>=T.length){T.push(_e),Ee=Oe;break}else if(T[Oe]===null){T[Oe]=_e,Ee=Oe;break}if(Ee===-1)break}let pe=M[Ee];pe&&pe.connect(_e)}}function q(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,_e=Y.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),U.near=P.near=E.near=de,U.far=P.far=E.far=_e,(L!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,G=U.far),U.layers.mask=Y.layers.mask|6,E.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Ee=Y.parent,pe=U.cameras;q(U,Ee);for(let Oe=0;Oe<pe.length;Oe++)q(pe[Oe],Ee);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,U,Ee)};function Q(Y,de,_e){_e===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let te=null;function ye(Y,de){if(f=de.getViewerPose(c||a),m=de,f!==null){let _e=f.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let Ee=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let Fe=0;Fe<_e.length;Fe++){let ct=_e[Fe],ut=null;if(u!==null)ut=u.getViewport(ct);else{let rn=d.getViewSubImage(h,ct);ut=rn.viewport,Fe===0&&(e.setRenderTargetTextures(_,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(_))}let Je=D[Fe];Je===void 0&&(Je=new wn,Je.layers.enable(Fe),Je.viewport=new tt,D[Fe]=Je),Je.matrix.fromArray(ct.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ct.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ut.x,ut.y,ut.width,ut.height),Fe===0&&(U.matrix.copy(Je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(Je)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Fe=d.getDepthInformation(_e[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<_e.length;Fe++){let ct=_e[Fe].camera;if(ct){let ut=p[ct];ut||(ut=new eo,p[ct]=ut);let Je=d.getCameraImage(ct);ut.sourceTexture=Je}}}}for(let _e=0;_e<M.length;_e++){let Ee=T[_e],pe=M[_e];Ee!==null&&pe!==void 0&&pe.update(Ee,de,c||a)}te&&te(Y,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}let De=new im;De.setAnimationLoop(ye),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},c_=new Ge,dm=new Ue;dm.set(-1,0,0,0,1,0,0,0,1);function h_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ef(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,A,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ot&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ot&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),A=v.envMap,_=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dm),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=A*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f_(n,e,t,i){let s={},r={};function a(v,A){let _=A.program;i.uniformBlockBinding(v,_,s[v.id])}function o(v,A){let _=s[v.id];_===void 0&&(m(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",g));let M=A.program;i.updateUBOMapping(v,M);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=n.createBuffer(),_=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],_=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,b=_.length;T<b;T++){let S=_[T];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)f(S[I],T,I,M);else f(S,T,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,A,_,M){if(h(v,A,_,M)===!0){let T=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let I=0;I<b.length;I++){let E=b[I],P=x(E,!0);d(E,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,_){typeof v=="number"||typeof v=="boolean"?A[_]=v:v.isMatrix3?(A[_]=v.elements[0],A[_+1]=v.elements[1],A[_+2]=v.elements[2],A[_+3]=0,A[_+4]=v.elements[3],A[_+5]=v.elements[4],A[_+6]=v.elements[5],A[_+7]=0,A[_+8]=v.elements[6],A[_+9]=v.elements[7],A[_+10]=v.elements[8],A[_+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-_),_):v.toArray(A,_)}function h(v,A,_,M){let T=v.value,b=A+"_"+_;if(Array.isArray(T)){M[b]===void 0&&(M[b]=[]);let S=M[b],I=!1;for(let E=0;E<T.length;E++)u(T[E],S,E)===!0&&(I=!0);return I}return u(T,M,b)}function u(v,A,_){if(A[_]===void 0)return typeof v=="number"||typeof v=="boolean"?A[_]=v:ArrayBuffer.isView(v)?A[_]=v.slice():A[_]=v.clone(),!0;{let M=A[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return A[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let A=v.uniforms,_=0,M=16;for(let b=0,S=A.length;b<S;b++){let I=Array.isArray(A[b])?A[b]:[A[b]];for(let E=0,P=I.length;E<P;E++){let D=I[E],U=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(A[b])||Array.isArray(D.value),G=_;for(let W=0,ne=U.length;W<ne;W++){let q=U[W],Q=x(q,L),te=_%M,ye=te%Q.boundary,De=te+ye;_+=ye,De!==0&&M-De<Q.storage&&(_+=M-De),W===0&&(G=_),_+=Q.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((_-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let T=_%M;return T>0&&(_+=M-T),v.__size=_,v.__cache={},this}function x(v,A){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let A=v.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function d_(){return Pi===null&&(Pi=new Xr(u_,16,16,_s,gi),Pi.name="DFG_LUT",Pi.minFilter=ln,Pi.magFilter=ln,Pi.wrapS=ei,Pi.wrapT=ei,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var zc=class{constructor(e={}){let{canvas:t=Ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=bn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=u,g=new Set([nc,tc,ec]),p=new Set([bn,mi,Qr,ir,Zl,$l]),v=new Uint32Array(4),A=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,T=null,b=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,D=null,U=null,L=null,G=null;this._outputColorSpace=ft;let X=0,W=0,ne=null,q=-1,Q=null,te=new tt,ye=new tt,De=null,Y=new Ce(0),de=0,_e=t.width,Ee=t.height,pe=1,Oe=null,Ft=null,Fe=new tt(0,0,_e,Ee),ct=new tt(0,0,_e,Ee),ut=!1,Je=new bs,rn=new Pl,Gt=!1,Pn=!1,At=new Ge,wi=new z,Jt=new tt,Yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Zn(){return ne===null?pe:1}let N=i;function $n(w,F){return t.getContext(w,F)}let St,wt,me,Vt,ke,Be,R,y,B,ie,ee,ae,fe,J,Z,le,k,$,K,ce,re,oe,Re;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let F="webgl2";if(N=$n(F,w),N===null)throw $n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ne("WebGLRenderer: "+w.message),w}function Ke(){St=new Mv(N),St.init(),re=new a_(N,St),wt=new dv(N,St,e,re),me=new s_(N,St),wt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),U=N.createFramebuffer(),L=N.createFramebuffer(),G=N.createFramebuffer(),Vt=new Ev(N),ke=new Wy,Be=new r_(N,St,me,ke,wt,re,Vt),R=new wv(E),y=new Cb(N),oe=new fv(N,y),B=new Tv(N,y,Vt,oe),ie=new Cv(N,B,y,oe,Vt),$=new Rv(N,wt,Be),Z=new pv(ke),ee=new Hy(E,R,St,wt,oe,Z),ae=new h_(E,ke),fe=new Xy,J=new $y(St),k=new hv(E,R,me,ie,m,l),le=new i_(E,ie,wt),Re=new f_(N,Vt,wt,me),K=new uv(N,St,Vt),ce=new Av(N,St,Vt),Vt.programs=ee.programs,E.capabilities=wt,E.extensions=St,E.properties=ke,E.renderLists=fe,E.shadowMap=le,E.state=me,E.info=Vt}x!==bn&&(I=new Lv(x,t.width,t.height,o,s,r));let se=new qf(E,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=St.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=St.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(w){w!==void 0&&(pe=w,this.setSize(_e,Ee,!1))},this.getSize=function(w){return w.set(_e,Ee)},this.setSize=function(w,F,j=!0){if(se.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,Ee=F,t.width=Math.floor(w*pe),t.height=Math.floor(F*pe),j===!0&&(t.style.width=w+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(_e*pe,Ee*pe).floor()},this.setDrawingBufferSize=function(w,F,j){_e=w,Ee=F,pe=j,t.width=Math.floor(w*j),t.height=Math.floor(F*j),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===bn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,F,j,O){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,F,j,O),me.viewport(te.copy(Fe).multiplyScalar(Zn()).round())},this.getScissor=function(w){return w.copy(ct)},this.setScissor=function(w,F,j,O){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,F,j,O),me.scissor(ye.copy(ct).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){me.setScissorTest(ut=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,j=!0){let O=0;if(w){let V=!1;if(ne!==null){let ue=ne.texture.format;V=g.has(ue)}if(V){let ue=ne.texture.type,Se=p.has(ue),he=k.getClearColor(),xe=k.getClearAlpha(),Te=he.r,Ve=he.g,Ze=he.b;Se?(v[0]=Te,v[1]=Ve,v[2]=Ze,v[3]=xe,N.clearBufferuiv(N.COLOR,0,v)):(A[0]=Te,A[1]=Ve,A[2]=Ze,A[3]=xe,N.clearBufferiv(N.COLOR,0,A))}else O|=N.COLOR_BUFFER_BIT}F&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),k.dispose(),fe.dispose(),J.dispose(),Be.dispose(),ke.dispose(),R.dispose(),ie.dispose(),B.dispose(),oe.dispose(),Re.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",sd),se.removeEventListener("sessionend",rd),zs.stop()};function Pe(w){w.preventDefault(),qa("WebGLRenderer: Context Lost."),P=!0}function Xe(){qa("WebGLRenderer: Context Restored."),P=!1;let w=Vt.autoReset,F=le.enabled,j=le.autoUpdate,O=le.needsUpdate,V=le.type;Ke(),Vt.autoReset=w,le.enabled=F,le.autoUpdate=j,le.needsUpdate=O,le.type=V}function ge(w){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let F=w.target;F.removeEventListener("dispose",ht),Zt(F)}function Zt(w){ls(w),ke.remove(w)}function ls(w){let F=ke.get(w).programs;F!==void 0&&(F.forEach(function(j){ee.releaseProgram(j)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,j,O,V,ue){F===null&&(F=Yn);let Se=V.isMesh&&V.matrixWorld.determinantAffine()<0,he=bg(w,F,j,O,V);me.setMaterial(O,Se);let xe=j.index,Te=1;if(O.wireframe===!0){if(xe=B.getWireframeAttribute(j),xe===void 0)return;Te=2}let Ve=j.drawRange,Ze=j.attributes.position,we=Ve.start*Te,$e=(Ve.start+Ve.count)*Te;ue!==null&&(we=Math.max(we,ue.start*Te),$e=Math.min($e,(ue.start+ue.count)*Te)),xe!==null?(we=Math.max(we,0),$e=Math.min($e,xe.count)):Ze!=null&&(we=Math.max(we,0),$e=Math.min($e,Ze.count));let Nt=$e-we;if(Nt<0||Nt===1/0)return;oe.setup(V,O,he,j,xe);let mt,dt=K;if(xe!==null&&(mt=y.get(xe),dt=ce,dt.setIndex(mt)),V.isMesh)O.wireframe===!0?(me.setLineWidth(O.wireframeLinewidth*Zn()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(V.isLine){let dn=O.linewidth;dn===void 0&&(dn=1),me.setLineWidth(dn*Zn()),V.isLineSegments?dt.setMode(N.LINES):V.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else V.isPoints?dt.setMode(N.POINTS):V.isSprite&&dt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(St.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let dn=V._multiDrawStarts,Me=V._multiDrawCounts,_n=V._multiDrawCount,at=xe?y.get(xe).bytesPerElement:1,Us=ke.get(O).currentProgram.getUniforms();for(let pn=0;pn<_n;pn++)Us.setValue(N,"_gl_DrawID",pn),dt.render(dn[pn]/at,Me[pn])}else if(V.isInstancedMesh)dt.renderInstances(we,Nt,V.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Me=Math.min(j.instanceCount,dn);dt.renderInstances(we,Nt,Me)}else dt.render(we,Nt)};function id(w,F,j,O){D!==null&&w.isNodeMaterial&&D.setObject(O,w),Gt===!0&&Z.setState(w,j,!1),w.transparent===!0&&w.side===gt&&w.forceSinglePass===!1?(w.side=Ot,w.needsUpdate=!0,La(w,F,O),w.side=Ri,w.needsUpdate=!0,La(w,F,O),w.side=gt):La(w,F,O)}this.compile=function(w,F,j=null){j===null&&(j=w),D!==null&&D.renderStart(w,F,j),T=J.get(j),T.init(F),S.push(T),j.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==j&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Pn=this.localClippingEnabled,Gt=Z.init(this.clippingPlanes,Pn),Gt===!0&&Z.setGlobalState(this.clippingPlanes,F),D!==null&&le.render(T.state.shadowsArray,j,F);let O=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){let he=ue[Se];id(he,j,F,V),O.add(he)}else id(ue,j,F,V),O.add(ue)}),T=S.pop(),D!==null&&D.renderEnd(),O},this.compileAsync=function(w,F,j=null){let O=this.compile(w,F,j);return new Promise(V=>{function ue(){if(O.forEach(function(Se){let xe=ke.get(Se).currentProgram;(xe===void 0||xe.isReady())&&O.delete(Se)}),O.size===0){V(w);return}setTimeout(ue,10)}St.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let _h=null;function mg(w){_h&&_h(w)}function sd(){zs.stop()}function rd(){zs.start()}let zs=new im;zs.setAnimationLoop(mg),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(w){_h=w,se.setAnimationLoop(w),w===null?zs.stop():zs.start()},se.addEventListener("sessionstart",sd),se.addEventListener("sessionend",rd),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(w,F);let j=se.enabled===!0&&se.isPresenting===!0,O=I!==null&&(ne===null||j)&&I.begin(E,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,F,ne),T=J.get(w,S.length),T.init(F),T.state.textureUnits=Be.getTextureUnits(),S.push(T),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?rn.setFromArrayCamera(F):Je.setFromProjectionMatrix(At,ti,F.reversedDepth),Pn=this.localClippingEnabled,Gt=Z.init(this.clippingPlanes,Pn),M=fe.get(w,b.length),M.init(),b.push(M),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Se=E.xr.getDepthSensingMesh();Se!==null&&Sh(Se,F,-1/0,E.sortObjects)}Sh(w,F,0,E.sortObjects),M.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&M.sort(Oe,Ft),Jn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Jn&&k.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&Z.beginShadows();let V=T.state.shadowsArray;if(le.render(V,w,F),Gt===!0&&Z.endShadows(),(O&&I.hasRenderPass())===!1){let Se=M.opaque,he=M.transmissive;if(T.setupLights(),F.isArrayCamera){let xe=F.cameras;if(he.length>0)for(let Te=0,Ve=xe.length;Te<Ve;Te++){let Ze=xe[Te];od(Se,he,w,Ze)}Jn&&k.render(w);for(let Te=0,Ve=xe.length;Te<Ve;Te++){let Ze=xe[Te];ad(M,w,Ze,Ze.viewport)}}else he.length>0&&od(Se,he,w,F),Jn&&k.render(w),ad(M,w,F)}ne!==null&&W===0&&(Be.updateMultisampleRenderTarget(ne),Be.updateRenderTargetMipmap(ne)),O&&I.end(E),w.isScene===!0&&w.onAfterRender(E,w,F),oe.resetDefaultState(),q=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Be.setTextureUnits(T.state.textureUnits),Gt===!0&&Z.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,D!==null&&D.renderEnd()};function Sh(w,F,j,O){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Se=F.isArrayCamera?rn:Je;if(!w.frustumCulled||w.intersectsFrustum(Se)){O&&Jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);let he=ie.update(w),xe=w.material;xe.visible&&M.push(w,he,xe,j,Jt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Se=F.isArrayCamera?rn:Je;if(!w.frustumCulled||w.intersectsFrustum(Se)){let he=ie.update(w),xe=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Jt.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Jt.copy(he.boundingSphere.center)),Jt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(xe)){let Te=he.groups;for(let Ve=0,Ze=Te.length;Ve<Ze;Ve++){let we=Te[Ve],$e=xe[we.materialIndex];$e&&$e.visible&&M.push(w,he,$e,j,Jt.z,we,F)}}else xe.visible&&M.push(w,he,xe,j,Jt.z,null,F)}}}let ue=w.children;for(let Se=0,he=ue.length;Se<he;Se++)Sh(ue[Se],F,j,O)}function ad(w,F,j,O){let{opaque:V,transmissive:ue,transparent:Se}=w;T.setupLightsView(j),Gt===!0&&Z.setGlobalState(E.clippingPlanes,j),O&&me.viewport(te.copy(O)),V.length>0&&qo(V,F,j),ue.length>0&&qo(ue,F,j),Se.length>0&&qo(Se,F,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function od(w,F,j,O){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let we=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new On(1,1,{generateMipmaps:!0,type:we?gi:bn,minFilter:Tn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ue=T.state.transmissionRenderTarget[O.id],Se=O.viewport||te;ue.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);let he=E.getRenderTarget(),xe=E.getActiveCubeFace(),Te=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(Y),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),Jn&&k.render(j);let Ve=E.toneMapping;E.toneMapping=Ci;let Ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),Gt===!0&&Z.setGlobalState(E.clippingPlanes,O),qo(w,j,O),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),St.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,Nt=F.length;$e<Nt;$e++){let mt=F[$e],{object:dt,geometry:dn,material:Me,group:_n}=mt;if(Me.side===gt&&dt.layers.test(O.layers)){let at=Me.side;Me.side=Ot,Me.needsUpdate=!0,ld(dt,j,O,dn,Me,_n),Me.side=at,Me.needsUpdate=!0,we=!0}}we===!0&&(Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue))}E.setRenderTarget(he,xe,Te),E.setClearColor(Y,de),Ze!==void 0&&(O.viewport=Ze),E.toneMapping=Ve}function qo(w,F,j){let O=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ue=w.length;V<ue;V++){let Se=w[V],{object:he,geometry:xe,group:Te}=Se,Ve=Se.material;Ve.allowOverride===!0&&O!==null&&(Ve=O),he.layers.test(j.layers)&&ld(he,F,j,xe,Ve,Te)}}function ld(w,F,j,O,V,ue){D!==null&&V.isNodeMaterial&&D.setObject(w,V),w.onBeforeRender(E,F,j,O,V,ue),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(E,F,j,O,w,ue),V.transparent===!0&&V.side===gt&&V.forceSinglePass===!1?(V.side=Ot,V.needsUpdate=!0,E.renderBufferDirect(j,F,O,V,w,ue),V.side=Ri,V.needsUpdate=!0,E.renderBufferDirect(j,F,O,V,w,ue),V.side=gt):E.renderBufferDirect(j,F,O,V,w,ue),w.onAfterRender(E,F,j,O,V,ue)}function cd(w){let F=0;for(let j of w)j.texture!==null&&F++;return F}function La(w,F,j){F.isScene!==!0&&(F=Yn);let O=ke.get(w),V=T.state.lights,ue=T.state.shadowsArray,Se=V.state.version,he=ee.getParameters(w,V.state,ue,F,j,T.state.lightProbeGridArray),xe=ee.getProgramCacheKey(he),Te=O.programs;O.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,O.fog=F.fog;let Ve=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;O.envMap=R.get(w.envMap||O.environment,Ve),O.envMapRotation=O.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Te===void 0&&(w.addEventListener("dispose",ht),Te=new Map,O.programs=Te,O.programVariants=new Map);let Ze=Te.get(xe);if(Ze!==void 0){if(O.currentProgram===Ze&&O.lightsStateVersion===Se)return fd(w,he),Ze}else he.uniforms=ee.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,j,he),w.onBeforeCompile(he,E),Ze=ee.acquireProgram(he,xe),Te.set(xe,Ze),O.uniforms=he.uniforms;let we=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=Z.uniform),fd(w,he),O.needsLights=vg(w),O.lightsStateVersion=Se,O.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),O.numLightProbeGrids=cd(T.state.lightProbeGridArray),O.currentProgram=Ze,O.uniformsList=null,Ze}function gg(w,F,j,O,V){let ue=ke.get(w),Se=ue.currentProgram.id+","+O+","+V,he=ue.programVariants.get(Se);return he===void 0?(he=La(w,F,j),ue.programVariants.set(Se,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=O,ue.toneMapping=V),he}function hd(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ea.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function fd(w,F){let j=ke.get(w);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function bg(w,F,j,O,V){F.isScene!==!0&&(F=Yn),Be.resetTextureUnits();let ue=F.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?F.environment:null,he=ne===null?E.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Qe.workingColorSpace,xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Te=R.get(O.envMap||Se,xe),Ve=O.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ze=!!j.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),we=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,Nt=!!j.morphAttributes.color,mt=Ci;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(mt=E.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=dt!==void 0?dt.length:0,Me=ke.get(O),_n=T.state.lights;if(Gt===!0&&(Pn===!0||w!==Q)){let Et=w===Q&&O.id===q;Z.setState(O,w,Et)}let at=!1,Us=!1;O.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==_n.state.version||V.isBatchedMesh&&Me.batching===!1||!V.isBatchedMesh&&Me.batching===!0||V.isBatchedMesh&&Me.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Me.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Me.instancing===!1||!V.isInstancedMesh&&Me.instancing===!0||V.isSkinnedMesh&&Me.skinning===!1||!V.isSkinnedMesh&&Me.skinning===!0||V.isInstancedMesh&&Me.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Me.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Me.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Me.instancingMorph===!1&&V.morphTexture!==null||Me.envMap!==Te||O.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Z.numPlanes||Me.numIntersection!==Z.numIntersection)||Me.vertexAlphas!==Ve||Me.vertexTangents!==Ze||Me.morphTargets!==we||Me.morphNormals!==$e||Me.morphColors!==Nt||Me.morphTargetsCount!==dn||Me.numLightProbeGrids!==cd(T.state.lightProbeGridArray)?at=!0:(Me.outputColorSpace!==he||Me.toneMapping!==mt)&&(Us=!0):(at=!0,Me.__version=O.version);let pn=Me.currentProgram;(at===!0||Us===!0)&&(pn=Us===!0?gg(O,F,V,he,mt):La(O,F,V),D&&O.isNodeMaterial&&D.onUpdateProgram(O,pn,Me));let Xo=!1,cs=!1,Os=!1,it=pn.getUniforms(),an=Me.uniforms;if(me.useProgram(pn.program)&&(Xo=!0,cs=!0,Os=!0),O.id!==q&&(q=O.id,cs=!0),Xo||Q!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",w.projectionMatrix),it.setValue(N,"viewMatrix",w.matrixWorldInverse);let $t=it.map.cameraPosition;$t!==void 0&&$t.setValue(N,wi.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,cs=!0,Os=!0)}if(Me.needsLights&&(_n.state.sunShadowMap.length>0&&it.setValue(N,"sunShadowMap",_n.state.sunShadowMap,Be),_n.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",_n.state.directionalShadowMap,Be),_n.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",_n.state.spotShadowMap,Be),_n.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",_n.state.pointShadowMap,Be)),V.isSkinnedMesh){it.setOptional(N,V,"bindMatrix"),it.setOptional(N,V,"bindMatrixInverse");let Et=V.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),it.setValue(N,"boneTexture",Et.boneTexture,Be))}V.isBatchedMesh&&(it.setOptional(N,V,"batchingTexture"),it.setValue(N,"batchingTexture",V._matricesTexture,Be),it.setOptional(N,V,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",V._indirectTexture,Be),it.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",V._colorsTexture,Be));let ci=j.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&$.update(V,j,pn),(cs||Me.receiveShadow!==V.receiveShadow)&&(Me.receiveShadow=V.receiveShadow,it.setValue(N,"receiveShadow",V.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=d_()),cs){if(it.setValue(N,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&xg(an,Os),ue&&O.fog===!0&&ae.refreshFogUniforms(an,ue),ae.refreshMaterialUniforms(an,O,pe,Ee,T.state.transmissionRenderTarget[w.id]),Me.needsLights&&Me.numLightProbeGrids>0){let Et=_,$t=0;for(let Gi of T.state.lightProbeGridArray)Gi.texture!==null&&(Et.textures[$t]=Gi.texture,Et.min[$t]=Gi.boundingBox.min,Et.max[$t]=Gi.boundingBox.max,Et.resolution[$t]=Gi.resolution,$t++);for(let Gi in Et)Et[Gi].length=$t;an.probesSH.value=Et.textures,an.probesMin.value=Et.min,an.probesMax.value=Et.max,an.probesResolution.value=Et.resolution}ea.upload(N,hd(Me),an,Be)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ea.upload(N,hd(Me),an,Be),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(N,"center",V.center),it.setValue(N,"modelViewMatrix",V.modelViewMatrix),it.setValue(N,"normalMatrix",V.normalMatrix),it.setValue(N,"modelMatrix",V.matrixWorld),O.uniformsGroups!==void 0){let Et=O.uniformsGroups;for(let $t=0,Gi=Et.length;$t<Gi;$t++){let dd=Et[$t];Re.update(dd,pn),Re.bind(dd,pn)}}return pn}function xg(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function vg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,F,j){let O=ke.get(w);O.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ke.get(w.texture).__webglTexture=F,ke.get(w.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:j,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let j=ke.get(w);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,j=0){ne=w,X=F,W=j;let O=null,V=!1,ue=!1;if(w){let he=ke.get(w);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,he.__webglFramebuffer),te.copy(w.viewport),ye.copy(w.scissor),De=w.scissorTest,me.viewport(te),me.scissor(ye),me.setScissorTest(De),q=-1;return}else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(he.__hasExternalTextures)Be.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ve=w.depthTexture;if(he.__boundDepthTexture!==Ve){if(Ve!==null&&ke.has(Ve)&&(w.width!==Ve.image.width||w.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let xe=w.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Te=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Te[F])?O=Te[F][j]:O=Te[F],V=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?O=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Te)?O=Te[j]:O=Te,te.copy(w.viewport),ye.copy(w.scissor),De=w.scissorTest}else te.copy(Fe).multiplyScalar(pe).floor(),ye.copy(ct).multiplyScalar(pe).floor(),De=ut;if(j!==0&&(O=U),me.bindFramebuffer(N.FRAMEBUFFER,O)&&me.drawBuffers(w,O),me.viewport(te),me.scissor(ye),me.setScissorTest(De),V){let he=ke.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,he.__webglTexture,j)}else if(ue){let he=F;for(let xe=0;xe<w.textures.length;xe++){let Te=ke.get(w.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,Te.__webglTexture,j,he)}}else if(w!==null&&j!==0){let he=ke.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,j)}q=-1};function ud(w){let F=ke.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=wt.textureFormatReadable(w.format),F.__typeReadable=wt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,j,O,V,ue,Se,he=0){if(!(w&&w.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se],Array.isArray(xe)&&(xe=xe[0])),xe){me.bindFramebuffer(N.FRAMEBUFFER,xe);try{let Te=w.textures[he],Ve=Te.format,Ze=Te.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let we=ud(Te);if(we.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-O&&j>=0&&j<=w.height-V&&N.readPixels(F,j,O,V,re.convert(Ve),re.convert(Ze),ue)}finally{let Te=ne!==null?ke.get(ne).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,F,j,O,V,ue,Se,he=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(xe=xe[Se],Array.isArray(xe)&&(xe=xe[0])),xe)if(F>=0&&F<=w.width-O&&j>=0&&j<=w.height-V){me.bindFramebuffer(N.FRAMEBUFFER,xe);let Te=w.textures[he],Ve=Te.format,Ze=Te.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let we=ud(Te);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,$e),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(F,j,O,V,re.convert(Ve),re.convert(Ze),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Nt=ne!==null?ke.get(ne).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,Nt);let mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Rp(N,mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,$e),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer($e),N.deleteSync(mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,j=0){let O=Math.pow(2,-j),V=Math.floor(w.image.width*O),ue=Math.floor(w.image.height*O),Se=F!==null?F.x:0,he=F!==null?F.y:0;Be.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Se,he,V,ue),me.unbindTexture()},this.copyTextureToTexture=function(w,F,j=null,O=null,V=0,ue=0){let Se,he,xe,Te,Ve,Ze,we,$e,Nt,mt=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(j!==null)Se=j.max.x-j.min.x,he=j.max.y-j.min.y,xe=j.isBox3?j.max.z-j.min.z:1,Te=j.min.x,Ve=j.min.y,Ze=j.isBox3?j.min.z:0;else{let it=Math.pow(2,-V);Se=Math.floor(mt.width*it),he=Math.floor(mt.height*it),w.isDataArrayTexture?xe=mt.depth:w.isData3DTexture?xe=Math.floor(mt.depth*it):xe=1,Te=0,Ve=0,Ze=0}O!==null?(we=O.x,$e=O.y,Nt=O.z):(we=0,$e=0,Nt=0);let dt=re.convert(F.format),dn=re.convert(F.type),Me;F.isData3DTexture?(Be.setTexture3D(F,0),Me=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Be.setTexture2DArray(F,0),Me=N.TEXTURE_2D_ARRAY):(Be.setTexture2D(F,0),Me=N.TEXTURE_2D),me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=me.getParameter(N.UNPACK_ROW_LENGTH),at=me.getParameter(N.UNPACK_IMAGE_HEIGHT),Us=me.getParameter(N.UNPACK_SKIP_PIXELS),pn=me.getParameter(N.UNPACK_SKIP_ROWS),Xo=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Te),me.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let cs=w.isDataArrayTexture||w.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let it=ke.get(w),an=ke.get(F),ci=ke.get(it.__renderTarget),Et=ke.get(an.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,ci.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let $t=0;$t<xe;$t++)cs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(w).__webglTexture,V,Ze+$t),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,ue,Nt+$t)),N.blitFramebuffer(Te,Ve,Te+Se,Ve+he,we,$e,we+Se,$e+he,N.DEPTH_BUFFER_BIT,N.NEAREST);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||ke.has(w)){let it=ke.get(w),an=ke.get(F);me.bindFramebuffer(N.READ_FRAMEBUFFER,L),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let ci=0;ci<xe;ci++)cs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,it.__webglTexture,V,Ze+ci):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,it.__webglTexture,V),Os?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,ue,Nt+ci):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,ue),V!==0?N.blitFramebuffer(Te,Ve,Te+Se,Ve+he,we,$e,we+Se,$e+he,N.COLOR_BUFFER_BIT,N.NEAREST):Os?N.copyTexSubImage3D(Me,ue,we,$e,Nt+ci,Te,Ve,Se,he):N.copyTexSubImage2D(Me,ue,we,$e,Te,Ve,Se,he);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Os?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Me,ue,we,$e,Nt,Se,he,xe,dt,dn,mt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,ue,we,$e,Nt,Se,he,xe,dt,mt.data):N.texSubImage3D(Me,ue,we,$e,Nt,Se,he,xe,dt,dn,mt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,we,$e,Se,he,dt,dn,mt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,we,$e,mt.width,mt.height,dt,mt.data):N.texSubImage2D(N.TEXTURE_2D,ue,we,$e,Se,he,dt,dn,mt);me.pixelStorei(N.UNPACK_ROW_LENGTH,_n),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,at),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Us),me.pixelStorei(N.UNPACK_SKIP_ROWS,pn),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Xo),ue===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Me),me.unbindTexture()},this.initRenderTarget=function(w){ke.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){X=0,W=0,ne=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var oi={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var _t=z,Wn=cn,m_=ni,C={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},jt=.085,Zf=oi.names,g_=["index","middle","ring","pinky"],Xt=n=>Zf.indexOf(n),qc=new _t(1,0,0),pm=new _t(0,1,0),ns=new _t(0,0,1),bi=35*Math.PI/180,aa={};for(let n in oi.kinds){let e=Zf.map(t=>new _t(...oi.kinds[n].bones[t]));aa[n]={rest:e,LEN:{th:e[Xt("thighL")].distanceTo(e[Xt("shinL")]),sh:e[Xt("shinL")].distanceTo(e[Xt("footL")]),ua:e[Xt("armL")].distanceTo(e[Xt("foreL")]),fa:e[Xt("foreL")].distanceTo(e[Xt("handL")])}}}var bm=n=>aa[n],Qi=new _t,_o=new _t,b_=new _t,Bc=new _t,Xf=new _t,kt=new Wn,vn=new Wn,sa=new Wn,Gc=new m_,mm=new Ge;function Vc(n,e,t){Bc.copy(e).negate(),Xf.crossVectors(Bc,t).normalize();let i=b_.crossVectors(Xf,Bc).normalize();return mm.makeBasis(Xf,Bc,i),n.setFromRotationMatrix(mm)}var Dn=()=>{let n=new Float32Array(C.N);return n[C.L]=.095,n[C.R]=-.095,n[C.L+1]=n[C.R+1]=jt,n};function $f(n="M"){return Zf.map((e,t)=>{let i=new qr;return i.name=e,i.position.copy(aa[n].rest[t]),i})}var xm=(n="M")=>aa[n].rest.map(e=>new Ge().makeTranslation(-e.x,-e.y,-e.z)),So=new Wn,es=new Wn,jf=new Wn,Kf=new Wn,na=new _t,Hc=new _t,ws=new _t,Wc=new Wn,li=new _t,ts=new _t;function Qf(n,e,t="M"){let{rest:i,LEN:s}=aa[t];So.setFromEuler(Gc.set(e[C.ppitch],e[C.pyaw],e[C.proll],"YXZ")),es.setFromEuler(Gc.set(e[C.cpitch],e[C.cyaw],e[C.croll],"YXZ")),jf.slerpQuaternions(So,es,.5);let r=n[0];r.position.copy(i[0]).add(Qi.set(e[C.px],e[C.py],e[C.pz])),r.quaternion.copy(So);let a=n[1];a.position.copy(i[1]).sub(i[0]).applyQuaternion(So).add(r.position),a.quaternion.copy(jf);let o=n[2];o.position.copy(i[2]).sub(i[1]).applyQuaternion(jf).add(a.position),o.quaternion.copy(es),Kf.setFromEuler(Gc.set(e[C.hpitch],e[C.hyaw],0,"YXZ"));let l=n[3];l.position.copy(i[3]).sub(i[2]).applyQuaternion(es).add(o.position),l.quaternion.slerpQuaternions(es,Kf,.45);let c=n[4];c.position.copy(i[4]).sub(i[3]).applyQuaternion(l.quaternion).add(l.position),c.quaternion.copy(Kf);for(let f=0;f<2;f++){let d=f?-1:1,h=f?C.R:C.L,u=f?"R":"L",m=f?ra.R:ra.L;na.copy(i[m]).sub(i[0]).applyQuaternion(So).add(r.position),ws.set(e[h],e[h+1],e[h+2]),li.subVectors(ws,na);let x=li.length(),g=(s.th+s.sh)*.9995;x>g&&(li.multiplyScalar(g/x),ws.copy(na).add(li),x=g),li.divideScalar(x);let p=d*e[h+6];ts.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(kt.setFromAxisAngle(pm,e[C.pyaw]*.6)),ts.addScaledVector(li,-ts.dot(li)),ts.lengthSq()<.02&&ts.set(0,li.z>0?1:-1,0).addScaledVector(li,-li.y*(li.z>0?1:-1)),ts.normalize();let v=(s.th*s.th+x*x-s.sh*s.sh)/(2*x),A=Math.sqrt(Math.max(0,s.th*s.th-v*v));Hc.copy(na).addScaledVector(li,v).addScaledVector(ts,A);let _=n[m],M=n[m+1],T=n[m+2],b=n[m+3];_.position.copy(na),Vc(_.quaternion,Qi.subVectors(Hc,na).normalize(),ts),M.position.copy(Hc),Vc(M.quaternion,Qi.subVectors(ws,Hc).normalize(),ts),Wc.setFromEuler(Gc.set(e[h+3],d*e[h+4],d*e[h+5],"YXZ")),T.position.copy(ws),T.quaternion.copy(Wc),b.position.copy(i[m+3]).sub(i[m+2]).applyQuaternion(Wc).add(ws);let S=ws.y<.24&&e[h+3]>0?Math.min(e[h+3],.75)*Dc.smoothstep(.26-ws.y,0,.08):0;b.quaternion.copy(Wc).multiply(kt.setFromAxisAngle(qc,-S));let I=f?C.AR:C.AL,E=f?ra.AR:ra.AL,P=n[E],D=n[E+1],U=n[E+2],L=eu[u],G=n[L.clav],X=vm[u],W=Math.max(0,Math.max(e[I+1],Math.abs(e[I]))-1.1);if(G.position.copy(i[L.clav]).sub(i[2]).applyQuaternion(es).add(o.position),G.quaternion.copy(es).multiply(kt.setFromAxisAngle(ns,d*Math.min(.32,W*.24))),P.position.copy(i[E]).sub(i[L.clav]).applyQuaternion(G.quaternion).add(G.position),vn.setFromAxisAngle(ns,d*e[I+1]).multiply(kt.setFromAxisAngle(qc,-e[I])).multiply(kt.setFromAxisAngle(pm,-d*e[I+2])),sa.copy(es).multiply(vn),P.quaternion.copy(sa).multiply(X),Qi.set(0,-s.ua,0).applyQuaternion(sa).add(P.position),D.position.copy(Qi),vn.copy(sa).multiply(kt.setFromAxisAngle(qc,-e[I+3])),D.quaternion.copy(vn).multiply(X),U.position.set(0,-s.fa,0).applyQuaternion(vn).add(D.position),U.quaternion.copy(D.quaternion),e[C.hold]>.001){let ne=e[C.hold];_o.set(e[C.hx]+d*e[C.spread],e[C.hy],e[C.hz]).sub(P.position);let q=_o.length(),Q=(s.ua+s.fa)*.995;q>Q&&(_o.multiplyScalar(Q/q),q=Q);let te=_o.clone().divideScalar(q),ye=new _t(d*.75,-.55,-.35).applyQuaternion(es);ye.addScaledVector(te,-ye.dot(te)).normalize();let De=(s.ua**2+q*q-s.fa**2)/(2*q),Y=Math.sqrt(Math.max(0,s.ua**2-De*De)),de=P.position.clone().addScaledVector(te,De).addScaledVector(ye,Y),_e=P.position.clone().add(_o),Ee=ye.clone().negate(),pe=Vc(new Wn,de.clone().sub(P.position).normalize(),Ee).multiply(kt.setFromAxisAngle(ns,-d*bi)),Oe=Vc(new Wn,_e.clone().sub(de).normalize(),Ee).multiply(kt.setFromAxisAngle(ns,-d*bi));P.quaternion.slerp(pe,ne),Qi.set(d*Math.sin(bi),-Math.cos(bi),0).applyQuaternion(P.quaternion),D.position.copy(P.position).addScaledVector(Qi,s.ua),D.quaternion.slerp(Oe,ne),Qi.set(d*Math.sin(bi),-Math.cos(bi),0).applyQuaternion(D.quaternion),U.position.copy(D.position).addScaledVector(Qi,s.fa),U.quaternion.copy(D.quaternion)}}x_(n,t,e[C.hold])}function x_(n,e="M",t=0){let{rest:i}=aa[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?ra.AR:ra.AL,l=n[o+1],c=n[o+2],f=eu[a];kt.copy(l.quaternion).invert().multiply(c.quaternion);let d=Yf[a],h=kt.x*d.x+kt.y*d.y+kt.z*d.z;vn.set(d.x*h,d.y*h,d.z*h,kt.w),vn.lengthSq()<1e-6?vn.identity():vn.normalize(),vn.w<0&&vn.set(-vn.x,-vn.y,-vn.z,-vn.w),sa.identity().slerp(vn,.62),n[f.fore2].position.copy(i[f.fore2]).sub(i[o+1]).applyQuaternion(l.quaternion).add(l.position),n[f.fore2].quaternion.copy(l.quaternion).multiply(sa);let u=c.scale.x,m=gm.a*(1-t)+.12*t,x=gm.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(m+x-.5)/2.4)),v=(A,_,M,T)=>{A.position.copy(i[_]).sub(i[T]).applyQuaternion(M.quaternion).multiplyScalar(u).add(M.position),A.scale.setScalar(u)};for(let A=0;A<4;A++){let _=f.f[A],M=n[_],T=n[_+1],b=n[_+2];v(M,_,c,o+2),M.quaternion.copy(c.quaternion).multiply(kt.setFromAxisAngle(ns,-r*(m*(1+.05*A)))).multiply(kt.setFromAxisAngle(qc,(A-1.5)*.03*p)),v(T,_+1,M,_),T.quaternion.copy(M.quaternion).multiply(kt.setFromAxisAngle(ns,-r*x*1.08)),v(b,_+2,T,_+1),b.quaternion.copy(T.quaternion).multiply(kt.setFromAxisAngle(ns,-r*x*.78))}{let A=f.thumb,_=n[A],M=n[A+1],T=n[A+2],b=Math.max(0,g-.25);v(_,A,c,o+2),_.quaternion.copy(c.quaternion).multiply(kt.setFromAxisAngle(Yf[a],r*ia.a*b)).multiply(kt.setFromAxisAngle(ns,r*(ia.b+(ia.f-ia.b)*p))),v(M,A+1,_,A),M.quaternion.copy(_.quaternion).multiply(kt.setFromAxisAngle(Jf[a],r*(ia.c*b+.62*p))),v(T,A+2,M,A+1),T.quaternion.copy(M.quaternion).multiply(kt.setFromAxisAngle(Jf[a],r*(ia.e*b*.5+.55*p)))}}}var A3=new _t,E3=new _t,R3=new _t,C3=new _t,P3=new _t,L3=new _t,I3=new _t,k3=new _t,D3=new Wn,F3=new Wn,eu={},vm={},Yf={},Jf={};for(let n of"LR"){let e=n==="L"?1:-1;eu[n]={clav:Xt("clav"+n),fore2:Xt("fore2"+n),f:g_.map(t=>Xt(t+"1"+n)),thumb:Xt("thumb1"+n)},vm[n]=new Wn().setFromAxisAngle(ns,-e*bi),Jf[n]=new _t(e*Math.cos(bi),Math.sin(bi),0),Yf[n]=new _t(e*Math.sin(bi),-Math.cos(bi),0)}var gm={a:.62,b:.72},ia={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},ra={L:Xt("thighL"),R:Xt("thighR"),AL:Xt("armL"),AR:Xt("armR")},ym=Xt("head"),N3=Xt("handL"),z3=Xt("handR");var fu={};_g(fu,{CONTACT:()=>ru,DIVE_AT:()=>Mm,KICKLEN:()=>wm,angle:()=>Sm,cheer:()=>S_,dive:()=>ou,holdBall:()=>y_,idle:()=>Xn,key:()=>st,lerpPose:()=>rr,mix:()=>Ae,poke:()=>Yc,run:()=>jc,sat:()=>Ms,slide:()=>lu,ss:()=>Ie,stepover:()=>hu,strideRate:()=>Kc,strike:()=>au,stumble:()=>cu,throwBall:()=>__});var{sin:Fn,cos:nu,abs:iu,min:su,max:Xc,PI:qn,exp:B3,sign:G3,hypot:V3,atan2:H3}=Math,oa=qn*2,Ms=n=>su(1,Xc(0,n)),Ie=(n,e,t)=>(t=Ms((t-n)/(e-n)),t*t*(3-2*t)),Ae=(n,e,t)=>n+(e-n)*t,tu=qn/180,Sm=(n,e)=>{let t=(e-n)%oa;return t>qn&&(t-=oa),t<-qn&&(t+=oa),t},rr=(n,e,t,i)=>{for(let s=0;s<C.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};function st(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[a,o]=n[i+1],l=a-s,c=(e-s)/l,f=i?(o-n[i-1][1])/(a-n[i-1][0])*l:0,d=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*l:0;return r+c*(f+c*(-3*r+3*o-2*f-d+c*(2*r-2*o+f+d)))}function Xn(n,e,t=0,i=0){let s=Fn(e*2.1+t*3);n.set(Dn());let r=.03+i*.05;n[C.py]=-.035-i*.13+s*.004,n[C.px]=Fn(e*.9+t)*.012,n[C.cpitch]=.05+i*.42+s*.012,n[C.ppitch]=i*.22,n[C.hpitch]=-i*.05,n[C.pz]=-i*.05;for(let[a,o]of[[C.L,1],[C.R,-1]])n[a]=o*(.105+r),n[a+1]=jt,n[a+2]=o*.03,n[a+4]=.22,n[a+6]=.2;for(let a of[C.AL,C.AR])n[a]=.12+i*.55+s*.02,n[a+1]=.16+i*.42,n[a+3]=.35+i*.55,n[a+2]=.3;return n}var _m=[0,0],xi={y:0,d:0,t:0};function v_(n,e,t,i,s){if(n<e){let r=n/e;xi.d=Ae(t,-t,r);let a=Ie(.62,1,r);xi.y=jt+a*(.055+.045*s),xi.t=a*(.75+.25*s)-Ie(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;xi.d=Ae(-t,t*(1+.12*s*(1-r)),a);let o=Fn(qn*su(1,r*1.18))*(1-r*.35);xi.y=jt+.1*(1-Ie(0,.25,r))*1+i*o,xi.t=Ae(1,-.28,Ie(.1,.75,r))+s*.55*o*(1-r)}}function jc(n,e,t,i,s,r={}){let a=Ie(1.2,5.2,e),o=.42+.17*e,l=Ae(.6,.36,Ie(.5,5,e)),c=o*l,f=Ae(.07,.36,a);n.set(Dn());let d=nu(oa*2*s),h=r.low||0,u=0;for(let[x,g]of[[C.L,1],[C.R,-1]]){let p=(s+u++*.5)%1;v_(p,l,c,f,a);let v=Ae(.095,.052,a)+iu(t)*.05;n[x]=g*v+t*xi.d,n[x+2]=i*xi.d+.02*a,n[x+1]=xi.y,n[x+3]=xi.t*i,n[x+4]=.1,n[x+6]=.06,_m[u-1]=xi.d/c}let m=_m[0];n[C.py]=-.04-.035*a+.024*a*-d*-1+.008*d-h*.08,n[C.pz]=-.02*a,n[C.pyaw]=-m*.17*a*i,n[C.ppitch]=.1*a,n[C.proll]=.05*a*Fn(oa*s+.6),n[C.cpitch]=Ae(.05,.27,a)*Xc(.25,i)+h*.25,n[C.cyaw]=m*.24*(.3+.7*a)*i,n[C.croll]=-n[C.proll]*.7,n[C.hpitch]=.02,n[C.hyaw]=0;for(let[x,g]of[[C.AL,-1],[C.AR,1]]){let p=g*m;n[x]=.12*a+p*Ae(.28,.92,a),n[x+1]=Ae(.14,.2,a)+(p<0?.1*a:0),n[x+3]=Ae(.35,1.55,a)+(p>0?.25*a:-.15*a),n[x+2]=.35*a+(p>0?.35*a:0)}return n}var Kc=n=>n/(2*(.42+.17*n)),ru={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},wm={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function au(n,e,t){let i=ru[e.style],s=e.foot,r=s>0?C.L:C.R,a=s>0?C.R:C.L,o=s>0?C.AR:C.AL,l=s>0?C.AL:C.AR,c=t/i,f=e.pow??.8,d=Fn(e.dir),h=nu(e.dir),u=h,m=-d,x=(G,X)=>[e.bx+d*G+u*X,e.bz+h*G+m*X],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,v=x(-.03,-s*.21);n[a]=v[0],n[a+2]=v[1]-(e.slip||0),n[a+1]=jt+.05*(1-Ie(.1,.5,c))+(c>1.5?.05*Ie(1.5,2,c)*f:0),n[a+3]=-.18*(1-Ie(.2,.55,c))+.5*Ie(1.35,2,c)*f,n[a+4]=-s*-e.dir*1+0,n[a+6]=.1;let A,_,M,T,b,S=0;g==="pass"?(A=st([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),_=st([[0,s*.06],[1,0],[2.9,s*.1]],c),M=st([[0,jt],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,jt]],c),T=-.12,b=Ie(.2,.8,c)*(1-Ie(1.8,2.8,c))*78*tu):g==="curl"?(A=st([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),_=st([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),M=st([[0,jt],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,jt]],c),T=st([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),b=Ie(.3,.9,c)*(1-Ie(1.3,2.4,c))*52*tu,S=-.18*Ie(.6,1,c)*(1-Ie(1.3,2,c))):g==="chip"?(A=st([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),_=0,M=st([[0,jt],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,jt]],c),T=st([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),b=.12):(A=st([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),_=st([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),M=st([[0,jt],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*f],[2.5,.38],[3.1,jt]],c),T=st([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),b=Ie(.4,.9,c)*(1-Ie(1.2,2,c))*.24);let I=x(A,_);n[r]=I[0],n[r+2]=I[1],n[r+1]=Xc(jt*.8,M),n[r+3]=T,n[r+4]=b+s*e.dir,n[r+5]=S,n[r+6]=b*.62+.12*Ie(.2,.6,c)*(1-Ie(.9,1.2,c));let E=g==="pass"?.45:g==="chip"?.6:1,P=st([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*E;n[C.pyaw]=e.dir*.8-s*-1*P*-1,n[C.cyaw]=e.dir*.7+s*st([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*E*1;let D=v[0]*.62,U=v[1]*.55;n[C.px]=Ae(n[C.px],D,Ie(0,.6,c)*(1-Ie(2,3,c))),n[C.pz]=Ae(n[C.pz],U-.13*Ie(.1,.6,c)*E+.12*Ie(1,1.7,c)*E,Ie(0,.6,c)*(1-Ie(2.2,3,c))),n[C.py]=-.075-.03*Ie(0,.7,c)*(1-Ie(1,1.6,c))+.03*Ie(1.1,1.8,c)*(1-Ie(2,2.8,c))*f,n[C.ppitch]=st([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*E],[3,.03]],c),n[C.proll]=s*st([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*E*(g==="curl"?1.35:1),n[C.cpitch]=st([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(e.h>.5?.4:1)-(e.h>.5?.1*Ie(.6,1.2,c):0),n[C.croll]=s*st([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*E*(g==="curl"?1.5:1),n[C.hyaw]=e.dir*.5*Ie(1.2,1.9,c),n[C.hpitch]=.42*Ie(.1,.5,c)*(1-Ie(1.25,1.7,c));let L=E;return n[o]=st([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),n[o+1]=st([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*L+(1-L)*.4,n[o+3]=st([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),n[o+2]=0,n[l]=st([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*L,n[l+1]=st([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*L,n[l+3]=.55,n[l+2]=0,n}var Mm=.34;function ou(n,e,t){let i=e.dir<0?-1:1,s=iu(e.dir),r=Ie(0,.16,t),a=Ie(.12,.36,t),o=Ie(.42,.66,t),l=Ie(1.25,1.8,t),c=s*(72+14*o)*tu*a*(1-l);Xn(n,t,0,.9*(1-l));let f=e.high*.62*Fn(qn*Ms((t-.12)/.62))*s+(1-s)*e.high*.35*Fn(qn*Ms((t-.1)/.6)),d=s*(1-l);n[C.rroll]=-i*c,n[C.ry]=f+d*Ae(0,.115,a)*1;let h=i>0?C.L:C.R,u=i>0?C.R:C.L;return n[C.py]=Ae(n[C.py],-.05,a*d)-.08*r*(1-a),n[h+1]=Ae(n[h+1],.16,a*d),n[h+2]=Ae(n[h+2],-.18,a*d),n[h+3]=Ae(0,.7,a*d),n[u+1]=Ae(n[u+1],.34,a*d),n[u]=Ae(n[u],i*-.12,a*d),n[u+2]=Ae(n[u+2],.1,a*d),n[u+3]=Ae(0,.5,a*d),n[C.cpitch]=Ae(n[C.cpitch],.12,a),n[C.croll]=-i*.22*a*d,n[C.hpitch]=0,n[C.hold]=Ie(.06,.28,t)*(1-l),n[C.hx]=Ae(0,i*.05,s*a),n[C.hy]=Ae(.95+e.high*.75,1.72,s*a),n[C.hz]=Ae(.36,.2,a),n[C.spread]=.1,n}function y_(n,e=1){return n[C.hold]=e,n[C.hx]=0,n[C.hy]=1.02,n[C.hz]=.27,n[C.spread]=.105,n[C.cpitch]=Xc(n[C.cpitch],.1),n}function __(n,e){let t=e/.5;return Xn(n,e),n[C.AR]=st([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[C.AR]=st([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[C.AR+3]=st([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[C.AR+1]=.25,n[C.AL]=st([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[C.cyaw]=st([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[C.cpitch]=st([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[C.L+2]=.18,n[C.R+2]=-.16,n}function lu(n,e,t){let i=Ie(0,.16,t),s=Ie(.55,.95,t),r=i*(1-s),a=e.foot||1,o=a>0?C.L:C.R,l=a>0?C.R:C.L;return Xn(n,t),n[C.py]=Ae(n[C.py],-.6,r),n[C.pz]=-.28*r,n[C.ppitch]=-.85*r,n[C.cpitch]=Ae(.05,-.52,r),n[C.hpitch]=.1,n[C.proll]=a*.25*r,n[o]=Ae(n[o],a*.04,r),n[o+1]=Ae(jt,.13,r),n[o+2]=Ae(0,.52,r),n[o+3]=Ae(0,-.5,r),n[l]=Ae(n[l],-a*.12,r),n[l+1]=Ae(jt,.1,r),n[l+2]=Ae(0,.1,r),n[l+3]=Ae(0,.5,r),n[l+6]=.9*r,n[C.AL]=Ae(.1,-.7,r),n[C.AR]=Ae(.1,-.7,r),n[C.AL+1]=n[C.AR+1]=Ae(.2,.85,r),n[C.AL+3]=n[C.AR+3]=.35,n}function Yc(n,e,t){let i=Ie(0,.1,t)*(1-Ie(.22,.42,t)),s=e.foot>0?C.L:C.R;return n[s]=Ae(n[s],e.bx,i),n[s+2]=Ae(n[s+2],su(.55,e.bz),i),n[s+1]=Ae(n[s+1],.12,i),n[s+3]=Ae(n[s+3],-.1,i),n[C.py]-=.1*i,n[C.pz]+=.1*i,n[C.cpitch]+=.2*i,n[C.AL+1]+=.5*i,n[C.AR+1]+=.5*i,n}function cu(n,e){let t=Fn(qn*Ms(e/.75));return n[C.cpitch]+=.7*t,n[C.py]-=.1*t,n[C.AL]+=1.1*t,n[C.AR]+=.9*t,n[C.AL+1]+=.7*t,n[C.AR+1]+=.8*t,n[C.hpitch]+=.2*t,n}function hu(n,e,t){let i=Ms(e/.42),s=Fn(qn*i),r=t>0?C.L:C.R,a=-qn*.75+i*oa*.8;return n[r]=Ae(n[r],t*(.02+.22*nu(a+qn*.5)),s),n[r+2]=Ae(n[r+2],.36+.17*Fn(a+qn*.5),s),n[r+1]=Ae(n[r+1],.27,s),n[r+3]=Ae(n[r+3],.3,s),n[C.pyaw]+=-t*.35*s,n[C.cyaw]+=t*.45*s,n[C.croll]+=-t*.2*s,n[C.px]+=t*.06*s,n[C.py]-=.04*s,n[C.AL+1]+=.6*s,n[C.AR+1]+=.6*s,n}function S_(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,a=Fn(qn*Ms((r-.22)/.6));Xn(n,t);let o=Ie(0,.18,r)*(1-Ie(.2,.3,r))+Ie(.82,.9,r)*(1-Ie(.92,1,r));n[C.ry]=.34*a,n[C.py]-=.13*o;for(let c of[C.L,C.R])n[c+3]=.8*a,n[c+1]=jt+.05*a,n[c+2]=-.14*a;let l=Ie(.12,.3,r)*(1-Ie(.85,1,r));n[C.AL]=Ae(1.2,2.9,l),n[C.AR]=Ae(1.2,2.9,l),n[C.AL+1]=n[C.AR+1]=.32,n[C.AL+3]=n[C.AR+3]=Ae(1.3,.35,l),n[C.hpitch]=-.25*a,n[C.cpitch]=-.1*a}else if(e==="slide"){let r=Ie(0,.3,t);Xn(n,t),n[C.py]=Ae(-.035,-.4,r),n[C.ppitch]=-.22*r,n[C.cpitch]=-.42*r,n[C.hpitch]=-.35*r;for(let[o,l]of[[C.L,1],[C.R,-1]])n[o]=l*Ae(.1,.16,r),n[o+2]=Ae(0,-.38,r),n[o+1]=Ae(jt,.07,r),n[o+3]=1.45*r,n[o+6]=.25;let a=Fn(t*9)*.08;n[C.AL]=n[C.AR]=Ae(.2,.55+a,r),n[C.AL+1]=n[C.AR+1]=Ae(.2,1.75+a,r),n[C.AL+3]=n[C.AR+3]=Ae(.4,.35,r)}else if(e==="pump"){Xn(n,t);let r=iu(Fn(s*5));n[C.py]-=.03*r,n[C.AR]=Ae(1.9,2.6,r),n[C.AR+1]=.2,n[C.AR+3]=Ae(1.7,1,r),n[C.AL]=.5,n[C.AL+3]=1.4,n[C.AL+1]=.3,n[C.cyaw]=-.25,n[C.hpitch]=-.15,n[C.croll]=.08*Fn(s*5)}else e==="sad"&&(Xn(n,t),n[C.cpitch]=.22,n[C.hpitch]=.55,n[C.AL]=n[C.AR]=.5,n[C.AL+1]=n[C.AR+1]=.62,n[C.AL+3]=n[C.AR+3]=1.75,n[C.AL+2]=n[C.AR+2]=.9);return n}var{sin:q3,cos:X3,abs:j3,min:K3,max:Y3,hypot:J3,atan2:Z3,PI:$3,sign:Q3,sqrt:eT,exp:tT}=Math,vi=8,is=14,Tm=(n,e)=>{vi=n,is=e};var ss={},Cm={},ar={},Am=Promise.resolve(),uu=n=>oi.names.indexOf(n);function Pm(n){for(let[e,t]of Object.entries(oi.meshes)){let i=new pt,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;i.setAttribute("position",new je(r,3)),i.setAttribute("normal",new si(new ii(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new je(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new je(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new je(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new je(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new je(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new Ln(new z(0,.8,0),2.2),ss[e]=i;let a=oi.lod[e];if(a)for(let o in a)Cm[e+o]=new je(new Uint16Array(n,a[o][0],a[o][1]*3),1)}return Am=Promise.all(Object.entries(oi.tex).map(([e,[t,i]])=>{let s=ar[e]=new Ut,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=on,/^(nrm|hn)/.test(e)||(s.colorSpace=ft),s.minFilter=Tn,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),Am}var w_=(n,e,t)=>{let i=Cm[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new pt;for(let a in n.attributes)r.setAttribute(a,n.attributes[a]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r};var{exp:M_,abs:pu,atan2:T_,cos:A_,sin:E_,max:Lm,min:R_,hypot:Mo}=Math,An=(n,e,t)=>(t=R_(1,Lm(0,(t-n)/(e-n))),t*t*(3-2*t)),jn=(n,e)=>M_(-n*n/(e*e)),du={},Im={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function C_(n,e,t,i){let s=oi.kinds[n],[r,a,o]=s.eye,l=Im[n],c=t[i],f=t[i+1],d=t[i+2],h=pu(c),u=c<0?-1:1,m=An(-.03,.03,d-o+.06),x=c,g=f,p=d,v=An(a-.16,a-.1,f);if(e.jaw){let A=v*An(a-.02,a-.075,f)*An(a-.135,a-.1,f);x+=u*A*e.jaw*.01*An(0,.03,h)}if(e.wide&&(x+=c*v*e.wide*.07),e.chin){let A=jn(f-(a-.112),.026)*jn(c,.034)*An(o-.06,o-.01,d);g-=A*e.chin*.008,p+=A*e.chin*.004}if(e.nose){let A=jn(f-(a+l.ny),.018)*jn(c,.02)*An(o+.004,o+.018,d);x+=c*A*e.nose*.38,p+=A*e.nose*.004}if(e.tip){let A=jn(f-(a+l.ny+.004),.012)*jn(c,.013)*An(o+.01,o+.024,d);g+=A*e.tip*.005}if(e.lips){let A=f-(a+l.my),_=jn(A,.012)*jn(c,.026)*An(o-.01,o+.005,d);p+=_*e.lips*.004,g+=A*_*e.lips*.35}if(e.cheek){let A=jn(f-(a-.03),.026)*jn(h-.045,.022)*An(o-.05,o-.01,d);x+=u*A*e.cheek*.005,p+=A*e.cheek*.004}if(e.eye){let A=h-r,_=f-a,M=Mo(A,_),T=jn(M,.026)*An(o-.03,o,d);x+=u*A*T*e.eye*.26,g+=_*T*e.eye*.3}t[i]=x,t[i+1]=g,t[i+2]=p}function Jc(n,e,t){let i=n+JSON.stringify(t||0);if(du[i])return du[i];let s=ss[n].clone(),r=s.attributes.position=new je(new Float32Array(ss[n].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let l=0;l<o;l++)C_(e,t,a,l*3);if(n.startsWith("skin")||n.startsWith("brows")){let l=oi.kinds[e],[c,f,d]=l.eye,h=l.r,u=Im[e],m=new Float32Array(o*3),x=new Float32Array(o*3),g=.5,p=-.42;for(let v=0;v<o;v++){let A=v*3,_=a[A],M=a[A+1],T=a[A+2];if(M<f-.13||n[0]==="b"&&M>f+(e==="M"?.011:.0175))continue;let b=_<0?-1:1,S=pu(_),I=(S-c)/h,E=M-f,P=T-d,D=Mo(E,P),U=Mo(S-c,E,P)/h;if(U<1.7&&P>-.2*h&&pu(I)<1.25){let X=T_(E,P),W=Lm(0,1-I*I*.62),ne=g*W+.02,q=X>p*W-.02?1-An(ne+.05,ne+.62,X):0,Q=X>ne-.4?1:0,te=X-q*Q*(ne-p*W)*An(1.7,1.25,U);q*Q>0&&(m[A+1]=D*E_(te)-E,m[A+2]=D*A_(te)-P+q*.0012)}let L=jn(Mo(S-u.mx-.003,(M-f-u.my)*1.1),.017)*An(d-.035,d-.005,T);x[A]=b*L*.0062,x[A+1]=L*.0075,x[A+2]=-L*.0028;let G=jn(Mo(S-.04,M-f+.04),.022)*An(d-.05,d-.01,T);x[A+1]+=G*.003,x[A+2]+=G*.0022}s.setAttribute("dB",new je(m,3)),s.setAttribute("dS",new je(x,3))}return du[i]=s}var Em="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",P_="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function wo(n,e,t,i,s,r){let a=new Ct({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${Em} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Em} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+P_).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}var L_=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,I_=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,k_="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",D_="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",F_="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function N_(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let f=-2;f<=2;f++)s.fillRect(512/2+f*84-20,0,40,512);if(n.style==="hoops")for(let f=0;f<5;f++)s.fillRect(0,70+f*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[f,d]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-f:f,d);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let f=s.createLinearGradient(0,150,0,512);f.addColorStop(0,n.a),f.addColorStop(1,n.b),s.fillStyle=f,s.fillRect(0,0,512,512)}let o=String(n.number),l=n.ink||"#fff",c=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=c,s.strokeText(o,512/2,262),s.fillStyle=l,s.fillText(o,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=c,s.strokeText(o,512/2,235),s.fillStyle=l,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=l,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Mn(i);return r.colorSpace=ft,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}var Rm={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},z_=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};function U_(n){if(n.kind)return n;let e=n.girl?"F":"M",t=z_((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=Rm[s]||{};if(r){let[f,d]=r.split("*"),h=Rm[f]||{},u=+d||.5;for(let m of new Set([...Object.keys(a),...Object.keys(h)]))i[m]=(a[m]||0)*(1-u)+(h[m]||0)*u}else i={...a};let o=n.hairX||n.hair==="none"?n.hairX||"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",l=new Ce(n.skin||"#d69c7c"),c=Math.max(l.r,l.g,l.b);return c>.56&&l.multiplyScalar(.56/c+(1-.56/c)*.25),{...n,skin:l,kind:e,hair:o,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var O_={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},la=class{constructor(e){this.look=e;let t=U_(e),i=this.kind=t.kind,s=bm(i),r=(p,v)=>({value:new Ce(p||v)}),a=t.hair,o=t.face,l=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[uu("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[uu("armL")]},hand0:{value:s.rest[uu("handL")]},eyeY:{value:oi.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:N_(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new qe}};this.bones=$f(i),this.group=new Rt,this.tilt=new Rt,this.group.add(this.tilt),this.skel=new Za(this.bones,xm(i));for(let p of this.bones)this.tilt.add(p);let c=wo(l,"skin",{map:ar["skin"+i],normalMap:ar["nrm"+i],normalScale:new qe(.9,.9)},"transformed+=dB*blink+dS*smile;",L_),f=wo(l,"cloth",{},"",I_),d=p=>wo(l,"hair",{map:ar["hair"+p],normalMap:ar["hn"+p],side:p===2?gt:Ri},"",k_),h=wo(l,"brow",{map:ar.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",D_),u=wo(l,"eye",{map:ar.eye},"",F_);this.mats=[c,f,h,u],this.parts=[];let m=(p,v,A,_)=>{let M=new Ja(v,A);return M.bind(this.skel,new Ge),M.frustumCulled=!1,M.castShadow=!!_,M.receiveShadow=!_,this.tilt.add(M),_||this.parts.push([M,v,p]),M};if(this.body=m("skin"+i,Jc("skin"+i,i,o),c),this.eyes=m("eyes"+i,Jc("eyes"+i,i,o),u),this.brows=m("brows"+i,Jc("brows"+i,i,o),h),m("kit"+i,ss["kit"+i],f),a!=="none"){let p=d(O_[a]),v=`hair${i}_${a}`;this.mats.push(p),this.hair=m(v,ss[v],p)}if(t.beard){let p=d(1);this.mats.push(p),m("beardM",Jc("beardM",i,o),p)}t.band&&m("",ss[`band${i}_${a}`]||ss[`band${i}_buzz`],f);let x=new vt({colorWrite:!1,depthWrite:!1});this.shadow=m("",ss["low"+i],x,!0),this.mats.push(x),this.mat=c;let g=c.dispose.bind(c);c.dispose=()=>{g();for(let p of this.mats)p!==c&&p.dispose()},this.headS=t.headS||1,this.pose=Dn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=i&&a&&!/^hair/.test(a)?w_(r,a,i):r;this.brows.visible=t>0,this.shadow.geometry=ss[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[C.ry],this.tilt.rotation.set(e[C.rpitch],0,e[C.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),Qf(this.bones,e,this.kind),this.bones[ym].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}};function Dm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],h=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,f),c+=m}}if(t){let f=0,d=[];for(let h=0;h<n.length;++h){let u=n[h].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+f);f+=n[h].attributes.position.count}l.setIndex(d)}for(let f in r){let d=km(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<d;++h){let u=[];for(let x=0;x<a[f].length;++x)u.push(a[f][x][h]);let m=km(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function km(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new je(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let h=0,u=f.count;h<u;h++)for(let m=0;m<t;m++){let x=f.getComponent(h,m);o.setComponent(h+d,m,x)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var To=(n,e,t,i=!0)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Mn(s);return i&&(r.colorSpace=ft),r.anisotropy=8,r};var zm="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function Um(n){let e=(1+Math.sqrt(5))/2,t=new Ct({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let i=new ze(new Gn(n,32,22),t);return i.castShadow=!0,i}function Om(){let e=new pt,t=new Float32Array(156),i=new Float32Array(52),s=[];for(let d=0;d<25;d++)s.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);e.setIndex(s),e.setAttribute("position",new je(t,3)),e.setAttribute("al",new je(i,1)),e.setAttribute("sd",new je(new Float32Array(52).map((d,h)=>h%2?1:-1),1));let r=new tn({transparent:!0,depthWrite:!1,side:gt,blending:er,uniforms:{c:{value:new Ce("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),a=new ze(e,r);a.frustumCulled=!1,a.renderOrder=5;let o=[],l=new z,c=new z,f=new z;return a.push=(d,h,u,m)=>{for(let x of o)x[3]*=.95;if(o.length&&Math.hypot(o[0][0]-d,o[0][1]-h,o[0][2]-u)<.06){o[0][3]=Math.max(o[0][3],m*.5);return}o.unshift([d,h,u,m]),o.length>26&&o.pop()},a.clear=()=>{o.length=0},a.draw=d=>{for(let h=0;h<26;h++){let u=o[Math.min(h,o.length-1)]||[0,-9,0,0],m=o[Math.min(h+1,o.length-1)]||u;l.set(u[0]-m[0],u[1]-m[1],u[2]-m[2]),f.set(u[0],u[1],u[2]).sub(d.position),f.cross(l),f.lengthSq()>1e-7&&l.lengthSq()>1e-5?(f.normalize(),h&&f.dot(c)<0&&f.negate(),c.copy(f)):h||c.set(1,0,0);let x=1-h/25,g=.115*Math.pow(x,.7);t.set([u[0]+c.x*g,u[1]+c.y*g,u[2]+c.z*g,u[0]-c.x*g,u[1]-c.y*g,u[2]-c.z*g],h*6),i[h*2]=i[h*2+1]=h<o.length?u[3]*x*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},a}function Bm(n=420){let e=new Zs,t=new yt(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let i=new Float32Array(n*3),s=new Float32Array(n*4),r=new Float32Array(n*3),a=Array.from({length:n},()=>({l:0})),o=0;e.setAttribute("iP",new Bn(i,3)),e.setAttribute("iC",new Bn(s,4)),e.setAttribute("iS",new Bn(r,3));let l=new tn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),c=new ze(e,l);c.frustumCulled=!1,c.renderOrder=6;let f=new Ce;return c.emit=(d,h,u,m,x)=>{for(let g=0;g<m;g++){let p=a[o];Object.assign(p,{x:d,y:h,z:u,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},x(g)),p.L=p.l,f.set(p.c),p.cr=f.r,p.cg=f.g,p.cb=f.b,o=(o+1)%n}},c.update=d=>{for(let h=0;h<n;h++){let u=a[h];if(u.l<=0){s[h*4+3]=0;continue}u.l-=d;let m=Math.exp(-d*u.d);u.vx*=m,u.vz*=m,u.vy=u.vy*m-u.g*d,u.x+=u.vx*d,u.y=Math.max(.02,u.y+u.vy*d),u.z+=u.vz*d,u.r+=u.w*d,i[h*3]=u.x,i[h*3+1]=u.y,i[h*3+2]=u.z,s[h*4]=u.cr,s[h*4+1]=u.cg,s[h*4+2]=u.cb,s[h*4+3]=Math.min(1,u.l/u.L*2)*(u.a||1),r[h*3]=u.s*(u.grow?1+u.grow*(1-u.l/u.L):1),r[h*3+1]=u.r,r[h*3+2]=u.q}for(let h of["iP","iC","iS"])e.attributes[h].needsUpdate=!0},e.instanceCount=n,c}var rt=n=>document.querySelector(n),ca=location.hash.includes("test"),Gm=()=>innerWidth/innerHeight<.8;function Vm(n){let e=null;window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(e=i.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&n(r.text)})});let t=i=>{try{e&&e.postMessage(i)}catch{}};return{get on(){return!!e},award(i){return e?(t({type:"award",ref:i}),!0):!1},where(i){t({type:"where",place:i})}}}var Hm=(n,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),i="kickademy."+n+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(i)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(i,JSON.stringify(s))}catch{}}]},mu={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:Wm,cos:qm,abs:G_,min:gu,max:Xm,PI:V_,exp:jm}=Math,H_=(n,e,t)=>n+(e-n)*t,Km=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),bu=[{pr:Km?1.6:1.75,sh:Km?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function Ym({key:n="x",fog:e="#8a4f78",R:t=.115,blobs:i=60}={}){let s="kickademy."+n+".quality",r=0;try{r=ca?0:Math.min(4,Xm(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let a=new zc({canvas:rt("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:ca});a.toneMapping=oo,a.shadowMap.enabled=!0,a.shadowMap.type=$s;let o=new gs;o.fog=new qs(e,45,150);let l=new wn(46,1,.1,260),c=new gs,f=new ze(new Gn(10,24,16),new tn({side:Ot,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:zm+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));c.add(f);for(let[S,I]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let E=new ze(new yt(2.4,1.1),new vt({color:new Ce(14,13,11.5),side:gt}));E.position.set(S,5.2,I),E.lookAt(0,0,0),c.add(E)}let d=new Ss(a);o.environment=d.fromScene(c,.02).texture,d.dispose();let h=Um(t),u=Om(),m=Bm();o.add(h,u,m);let x=new Mn(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let S=x.image.getContext("2d"),I=S.createRadialGradient(32,32,2,32,32,32);I.addColorStop(0,"rgba(5,8,30,.75)"),I.addColorStop(1,"rgba(5,8,30,0)"),S.fillStyle=I,S.fillRect(0,0,64,64),x.needsUpdate=!0}let g=Array.from({length:i},()=>{let S=new ze(new yt(1,1).rotateX(-V_/2),new vt({map:x,transparent:!0,depthWrite:!1}));return S.renderOrder=1,S.visible=!1,o.add(S),S}),p={p:new z(0,8,-10),t:new z,f:46,shake:0,snap:!0},v=new z,A=new z,_=new cn,M=new z,T=S=>isFinite(S.x+S.y+S.z),b={r:a,scene:o,cam:l,ball:h,trail:u,sparks:m,C:p,players:[],key:null,get lv(){return r},size(){let S=innerWidth,I=innerHeight,E=bu[r];a.setPixelRatio(gu(devicePixelRatio||1,E.pr)),a.setSize(S,I,!1),l.aspect=S/I,l.updateProjectionMatrix();let P=b.key;P&&P.shadow.mapSize.x!==E.sh&&(P.shadow.mapSize.set(E.sh,E.sh),P.shadow.map&&(P.shadow.map.dispose(),P.shadow.map=null)),b.onsize&&b.onsize(r)},camera(S,I){if(!T(I.p)||!T(I.t)||!isFinite(I.f))return;(!T(p.p)||!T(p.t)||!isFinite(p.f))&&(p.snap=!0);let E=p.snap?1:1-jm(-S*(I.k||4.5));p.p.lerp(I.p,E),p.t.lerp(I.t,E),p.f=p.snap?I.f:H_(p.f,I.f,E),p.snap=!1,p.shake*=jm(-S*7),l.position.copy(p.p),p.shake>.002&&l.position.add(v.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),l.lookAt(p.t),G_(l.fov-p.f)>.01&&(l.fov=p.f,l.updateProjectionMatrix()),l.updateMatrixWorld()},roll(S,I,E){M.copy(h.position),h.position.set(S,I,E);let P=S-M.x,D=E-M.z,U=Math.hypot(P,D);U>1e-5&&U<2&&(A.set(D/U,0,-P/U),_.setFromAxisAngle(A,U/t),h.quaternion.premultiply(_))},shadows(){let S=0,I=(E,P,D,U)=>{let L=g[S];L&&(S++,L.visible=!0,L.position.set(E,.009,P),L.scale.set(U,1,U),L.material.opacity=Xm(0,1-D*1.6))};for(let E of b.players){if(!E.pl.group.visible)continue;let P=E.pl.group.position,D=E.pl.group.rotation.y,U=E.pose;for(let L of[C.L,C.R]){let G=U[L],X=U[L+2]+.03;I(P.x+G*qm(D)+X*Wm(D),P.z-G*Wm(D)+X*qm(D),U[L+1]-.085+U[C.ry],.42)}}for(h.visible&&I(h.position.x,h.position.z,(h.position.y-t)*.35,.42);S<g.length;S++)g[S].visible=!1},detail(S){for(let I of b.players){let E=I.pl.group.position,P=Math.hypot(E.x-l.position.x,E.y-l.position.y,E.z-l.position.z)*l.fov,D=P<520?bu[r].d:0;I.dw!==D&&(I.dw=D,I.pl.detail(D))}},confetti(S,I,E=130){let P=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];m.emit(0,0,0,E,()=>({x:S+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:I+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:P[Math.random()*6|0]}))},dust(S,I,E,P="#cfd6ff"){m.emit(0,0,0,E,()=>({x:S+(Math.random()-.5)*.25,y:.05,z:I+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:P}))},draw(){a.render(o,l)},run(S,I=()=>!0){let E=0,P=0,D=0,U=L=>{requestAnimationFrame(U);let G=gu(.5,(L-E)/1e3||.016);if(E=L,!document.hidden&&(S(gu(.05,G)),b.draw(),P+=G,D++,D>=70||P>1.6)){let X=P/D;if(P=D=0,X>.0265&&r<bu.length-1&&I()){r++;try{localStorage.setItem(s,String(r))}catch{}b.size()}}};requestAnimationFrame(U)}};return addEventListener("resize",()=>b.size()),rt("#c").addEventListener("webglcontextlost",S=>{S.preventDefault();let I=document.createElement("div");I.id="load",I.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",I.onclick=()=>location.reload(),document.body.append(I)}),b}var{min:ha,max:or,abs:Ao,sin:W_,PI:q_}=Math,X_=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Jm=n=>ha(16.5,7.8+n*.0068);var xu=class{constructor(e){this.r=X_(e),this.rows=[],this.z=34,this.n=0,this.last=0,this.safe=0,this.next=6,this.turn=0}wall(e,t,i){return{z:e,q:[0,1,2].map(s=>({k:"wall",l:s-1,z:e,done:!1,id:t+s})),wall:{side:i,beat:!1},coins:[0,1,2,3].map(s=>({l:0,z:e+4+s*1.5,y:0,got:!1})),passed:!1}}net(e,t,i,s){return{z:e,q:[null,null,null],goal:{at:t,sway:i,ph:s,shot:!1},coins:[],passed:!1}}fill(e){for(;this.z<e;){let t=this.z,i=Jm(t),s=this.r,r=ha(1,t/1100),a=this.n++;if(a>=this.next){this.next=a+4+(s()*3|0);let h=s()<.5?-1:1,u=s()*8;this.turn++%2===0?(this.rows.push(this.wall(t+6,a*3,h)),this.z=t+6+i*1.55+6):(this.rows.push(this.net(t+i*.6,u<2.6?-1:u<5.3?0:1,t>420,u)),this.z=t+i*2.1+6);continue}let o=[null,null,null],l=this.safe+(s()<.62?s()<.5?-1:1:0);l=or(-1,ha(1,l));let c=a>2&&s()<.34+.22*r,f=h=>h<.3?"low":h<.55?"slide":"legs";o[l+1]=c?f(s()):null;for(let h=0;h<3;h++){if(h===l+1)continue;let u=s(),m=.52+.36*r;if(!(a<2&&u>.45)&&u<m){let x=s();o[h]=x<.3?"man":x<.52?"tall":x<.7?"low":x<.85?"legs":"slide"}}o.some(Boolean)||(o[(l+2)%3]="man");let d=[];if(s()<.72){let h=4+(s()*3|0),u=o[l+1];for(let m=0;m<h;m++)d.push({l,z:t-(h-1-m)*1.5-(u?-2.2:3),y:u==="low"||u==="slide"?or(0,1-Ao(m-h+2.4)*.5)*1:0,got:!1})}this.rows.push({z:t,q:o.map((h,u)=>h&&{k:h,l:u-1,z:t,done:!1,id:a*3+u}),coins:d,passed:!1}),this.safe=l,this.z+=i*(1.32-.34*r)+4+s()*5}}},Zc=class{constructor(e,t={}){this.track=new xu(e),this.track.fill(170),this.z=0,this.lane=0,this.x=0,this.fx=0,this.y=0,this.t=0,this.jump=-1,this.nut=-1,this.move=-1,this.dir=0,this.lives=2,this.combo=0,this.best=0,this.tricks=0,this.coins=0,this.bonus=0,this.safe=0,this.clean=0,this.over=!1,this.v=0,this.events=[],this.window=1+.12*(t.dribble||0),this.range=1+.14*(t.shot||0),this.reach=1+.14*(t.pass||0),this.kind="",this.goals=0,this.passes=0,this.away=null,this.cool=0,this.past=null}keeper(e){let t=e.goal;return t.shot?t.kl:t.sway?[0,1,0,-1][Math.floor((this.t+t.ph)/1.25)%4]:t.at}can(){if(this.over||this.away)return{};let e=or(8,this.v),t=this.ahead(this.lane,e*.5*this.window),i={};t&&(t.k==="man"||t.k==="legs")&&!t.ok&&!t.beat&&t.z-this.z>.5&&this.jump<0&&(i.trick=t);for(let s of this.track.rows){let r=s.z-this.z;if(r>e*1.8)break;s.wall&&!s.wall.beat&&r>.8&&r<e*1.15*this.reach&&(i.pass=s),s.goal&&!s.goal.shot&&r>3&&r<e*1.45*this.range&&(i.shoot=s)}return i}press(e){if(this.over||this.away)return!1;let t=this.can()[e];if(e==="trick"){if(this.cool>0)return!1;this.cool=.45;let s=(this.tricks*7+(this.z|0))%5;return this.dir=this.lane?-this.lane:s%2?1:-1,t?(t.beat=!0,t.fool=-this.dir,this.past={z:t.z,d:this.dir},this.trick(...[["STEP-OVER","step"],["ROULETTE","spin"],["BODY FEINT","feint"],["ELASTICO","flick"],["RAINBOW","rainbow"]][s],1.5),!0):(this.say("show",{n:s}),!0)}if(!t)return this.say("no",{k:e}),!1;if(e==="pass"){for(let s of t.q)s.beat=!0;return t.wall.beat=!0,this.passes++,this.away={k:e,t:0,r:-1,w:t},this.trick("ONE-TWO","pass",2),!0}let i=this.keeper(t);return t.goal.shot=!0,t.goal.kl=i,t.goal.lane=this.lane,t.goal.ok=i!==this.lane,this.away={k:e,t:0,r:-1,w:t,T:.1+or(.26,(t.z-this.z)/36),x:this.x,z:this.z,ok:t.goal.ok},this.say("shoot"),!0}say(e,t={}){this.events.push({type:e,...t})}get score(){return Math.floor(this.z)+this.bonus}get mult(){return ha(5,1+(this.combo/3|0))}ahead(e,t){let i=null;for(let s of this.track.rows)for(let r of s.q)r&&r.l===e&&!r.done&&r.z>this.z-.2&&r.z-this.z<t&&(!i||r.z<i.z)&&(i=r);return i}swipe(e){if(this.over)return!1;let t=this.v||8;if(e==="left"||e==="right"){let i=e==="left"?1:-1,s=or(-1,ha(1,this.lane+i));if(s===this.lane)return!1;let r=this.ahead(this.lane,t*.55*this.window);return this.dir=i,this.lane=s,this.move=0,this.kind=r&&r.k==="man"?"step":"",r&&r.k==="man"&&(r.beat=!0,this.trick(t*.3>r.z-this.z?"ROULETTE":"STEP-OVER",t*.3>r.z-this.z?"spin":"step")),this.say("lane",{d:i}),!0}return e==="up"?this.jump>=0&&this.jump<.78*.8?!1:(this.jump=0,this.nut=-1,this.say("jump"),!0):e==="down"?this.jump>=0&&this.jump<.78*.7?!1:(this.nut=0,this.say("push"),!0):!1}trick(e,t,i=1){this.tricks++,this.combo++,this.best=or(this.best,this.combo);let s=Math.round(10*i*this.mult);this.bonus+=s,this.kind=t,this.say("trick",{name:e,p:s,mult:this.mult,kind:t})}step(e){if(this.over)return;this.t+=e;let t=(this.pace||Jm(this.z))*(this.safe>1.2?.55:1);this.v+=(t-this.v)*(1-Math.exp(-e*2.4)),this.z+=this.v*e,this.clean+=this.v*e,this.safe>0&&(this.safe-=e);let i=this.lane*2.35;this.x+=(i-this.x)*(1-Math.exp(-e*13)),this.move>=0&&(this.move+=e)>.45&&(this.move=-1),this.jump>=0&&(this.jump+=e,this.y=1.18*W_(q_*ha(1,this.jump/.78)),this.jump>=.78&&(this.jump=-1,this.y=0,this.say("land"))),this.nut>=0&&(this.nut+=e)>.62&&(this.nut=-1),this.cool>0&&(this.cool-=e);let s=this.away;if(s){if(s.t+=e,s.k==="shoot"&&!s.hit&&s.t>=s.T)if(s.hit=!0,s.ok){this.goals++,this.combo++,this.best=or(this.best,this.combo);let r=40*this.mult;this.bonus+=r,this.lives<2&&(this.lives=2,this.clean=0),this.say("goal",{p:r,x:s.w.goal.lane*2.35,z:s.w.z})}else this.say("saved");s.r<0&&s.t>.42&&(s.k==="pass"?this.z>s.w.z+.3:s.hit&&this.z>s.w.z-2.2)&&(s.r=0),s.r>=0&&(s.r+=e)>.3&&(this.away=null)}for(this.lives<2&&this.clean>400&&(this.lives=2,this.clean=0,this.say("life")),this.track.fill(this.z+170);this.track.rows[0].z<this.z-14;)this.track.rows.shift();for(let r of this.track.rows){if(r.z>this.z+60)break;for(let a of r.coins)!a.got&&Ao(a.z-this.z)<.7&&Ao(a.l*2.35-this.x)<.9&&Ao(a.y-this.y)<.85&&(a.got=!0,this.coins++,this.bonus+=2,this.say("coin",{x:a.l*2.35,y:a.y+.5,z:a.z}));for(let a of r.q)if(a&&!a.done){let o=a.z-this.z,l=a.k==="tall"?1:.55;if(o<l&&o>-l&&Ao(a.l*2.35-this.x)<(a.k==="tall"?1.25:.95)){if((a.k==="low"||a.k==="slide")&&this.y>.42||a.k==="legs"&&this.nut>=0)a.ok||(a.ok=!0,this.trick(a.k==="legs"?"NUTMEG":a.k==="slide"?"HOP":"JUMP",a.k==="legs"?"nut":"hop"));else if(!a.ok&&!(this.safe>0)&&!a.beat&&(a.done=!0,this.hit(a),this.over))return}o<-l&&(a.done=!0)}!r.passed&&r.z<this.z&&(r.passed=!0,r.goal&&!r.goal.shot&&this.say("late"))}}hit(e){this.lives--,this.combo=0,this.clean=0,this.say("hit",{k:e.k,l:e.l,z:e.z}),this.lives<=0?(this.over=!0,this.say("end")):(this.safe=1.9,this.v*=.35)}};Tm(5.5,9);var Zm="kc.coach",$c=(()=>{let n=new URLSearchParams(location.search).get("c");try{n!==null?sessionStorage.setItem(Zm,n):n=sessionStorage.getItem(Zm)}catch{}return/^[a-z0-9][a-z0-9-]{1,80}$/.test(n||"")?n:""})(),j_=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n}),$m=null,K_=()=>$m||($m=(async()=>{if(!$c)return null;let n=location.protocol==="file:"?"../coach/":"/game/coach/",[e,t]=await Promise.all([j_(n+$c+".webp"),fetch("/a/"+$c+"/manifest.webmanifest").then(i=>i.ok?i.json():null).catch(()=>null)]);try{await document.fonts.load('400 40px "Lilita One"')}catch{}return e&&{i:e,name:String(t&&t.short_name||"Academy").slice(0,18).toUpperCase()}})()),Qm=["LOOK UP FIRST!","PLAY AS A TEAM!","KEEP GOING!"],vu={};function Y_(n,e,t){let i=e+t;if(vu[i])return vu[i];let s=e==="w"?1024:512,r=e==="w"?448:704,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),l=o.createLinearGradient(0,0,s*.6,r);l.addColorStop(0,"#0a1746"),l.addColorStop(1,"#1f5ad8"),o.fillStyle=l,o.fillRect(0,0,s,r);for(let[x,g,p]of[[-.05,.16,"#3f9bff"],[.17,.07,"#ffffff"],[.28,.1,"#e0283c"]]){o.fillStyle=p,o.globalAlpha=.9,o.beginPath();let v=(e==="w"?.02:.25)*s+x*r;o.moveTo(v,r),o.lineTo(v+g*r,r),o.lineTo(v+g*r+r*.55,0),o.lineTo(v+r*.55,0),o.fill()}o.globalAlpha=1;let{i:c}=n,f=e==="w"?r*.97:r*.7,d=f*c.width/c.height;o.save(),o.shadowColor="#000a",o.shadowBlur=18,o.drawImage(c,e==="w"?-d*.06:(s-d)/2,e==="w"?r-f:r*.845-f,d,f),o.restore();let h=(x,g,p,v,A,_,M="center")=>{o.font=`400 ${v}px "Lilita One",Nunito,"Arial Black",sans-serif`,o.textAlign=M,o.textBaseline="middle",o.lineJoin="round",o.lineWidth=v*.18,o.strokeStyle="#081238",o.strokeText(x,g,p,A),o.fillStyle=_,o.fillText(x,g,p,A)},u=Qm[t%Qm.length];if(e==="w"){let x=d*.9,g=s-x-26,p=u.split(" "),v=[p.slice(0,Math.ceil(p.length/2)).join(" "),p.slice(Math.ceil(p.length/2)).join(" ")];h(n.name,x+g/2,r*.17,62,g,"#ffd23f"),h(v[0],x+g/2,r*.46,118,g,"#ffffff"),h(v[1],x+g/2,r*.76,118,g,"#ffffff")}else o.fillStyle="#ffffff",o.fillRect(0,r*.845,s,r*.155),o.fillStyle="#e0283c",o.fillRect(0,r*.845,s,8),o.font='400 58px "Lilita One",Nunito,"Arial Black",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#0a1746",o.fillText(u,s/2,r*.93,s*.92),h(n.name,s/2,r*.075,64,s*.9,"#ffd23f");o.strokeStyle="#ffffff",o.lineWidth=10,o.strokeRect(5,5,s-10,r-10);let m=new Mn(a);return m.colorSpace=ft,m.anisotropy=8,vu[i]=m}function Qc(n,e=.55){let t=new Rt;return t.name="coach",$c&&K_().then(i=>{if(!i)return;let s=new Ct({color:"#1a2340",roughness:.5,metalness:.4});n.forEach(([r,a,o,l,c=.35,f],d)=>{let h=f||(l==="w"?4.2:1.55),u=h*(l==="w"?448/1024:704/512),m=Y_(i,l,d),x=new Rt,g=new ze(new yt(h,u),new Ct({map:m,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:e,color:"#9a9a9a",roughness:.6,envMapIntensity:.2}));g.position.set(0,c+u/2,.05);let p=new ze(new In(h+.08,u+.08,.08),s);if(p.position.set(0,c+u/2,0),p.castShadow=!0,x.add(g,p),c>.02)for(let v of[-1,1]){let A=new ze(new ri(.045,.045,c,8),s);A.position.set(v*h*.36,c/2,0),A.castShadow=!0,x.add(A)}x.position.set(r,0,a),x.rotation.y=o,t.add(x)}),t.userData.done&&t.userData.done()}),t}var eh=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),A=0;A<p.length;++A){var _=p.charCodeAt(A);v[A]=_>96?_-97:_>64?_-39:_+4}for(var M=0,A=0;A<p.length;++A)v[M++]=v[A]<60?i[v[A]]:(v[A]-60)*64+v[++A];return v.buffer.slice(0,M)}function l(p,v,A,_,M,T,b){var S=p.exports.sbrk,I=_+3&-4,E=S(I*M),P=S(T.length),D=new Uint8Array(p.exports.memory.buffer);D.set(T,P);var U=v(E,_,M,P,T.length);if(U==0&&b&&b(E,I,M),A.set(D.subarray(E,E+_*M)),S(E-S(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function u(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(A){var _=A.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),A=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(A),M=d.length;M<p;++M)d[M]=u(_);for(var M=p;M<d.length;++M)d[M].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function x(p,v,A,_,M){for(var T=d[0],b=1;b<d.length;++b)d[b].pending<T.pending&&(T=d[b]);return new Promise(function(S,I){var E=new Uint8Array(A),P=++h;T.pending+=p,T.requests[P]={resolve:S,reject:I},T.object.postMessage({id:P,count:p,size:v,source:E,mode:_,filter:M},[E.buffer])})}function g(p){var v=p.data;self.ready.then(function(A){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(A,A.exports[v.mode],_,v.count,v.size,v.source,A.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,A,_,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,v,A,_,r.exports[c[M]])},decodeIndexBuffer:function(p,v,A,_){l(r,r.exports.meshopt_decodeIndexBuffer,p,v,A,_)},decodeIndexSequence:function(p,v,A,_){l(r,r.exports.meshopt_decodeIndexSequence,p,v,A,_)},decodeGltfBuffer:function(p,v,A,_,M,T){l(r,r.exports[f[M]],p,v,A,_,r.exports[c[T]])},decodeGltfBufferAsync:function(p,v,A,_,M){return d.length>0?x(p,v,A,f[_],c[M]):a.then(function(){var T=new Uint8Array(p*v);return l(r,r.exports[f[_]],T,p,v,A,r.exports[c[M]]),T})}}})();async function e0(n,e){let t=await fetch(n),i=+t.headers.get("content-length")||0,s;if(t.body&&e){let l=t.body.getReader(),c=[],f=0;for(;;){let{done:h,value:u}=await l.read();if(h)break;c.push(u),f+=u.length,e(f,i)}s=new Uint8Array(f);let d=0;for(let h of c)s.set(h,d),d+=h.length}else s=new Uint8Array(await t.arrayBuffer());await eh.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function t0(n,e){let i=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);eh.decodeVertexBuffer(i,e.n,24,n.data.subarray(n.base+e.o,n.base+e.o+e.vl)),eh.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,n.data.subarray(n.base+e.o+e.vl,n.base+e.o+e.vl+e.il));let r=new pt,a=new Float32Array(e.n*2),o=new DataView(i.buffer),l=new Int16Array(i.buffer);for(let p=0;p<e.n;p++)a[p*2]=o.getUint16(p*24+12,!0)*e.us,a[p*2+1]=o.getUint16(p*24+14,!0)*e.us;let c=new ii(l,24/2),f=new ii(new Int8Array(i.buffer),24),d=new ii(i,24);r.setAttribute("position",new si(c,3,0)),r.setAttribute("layer",new si(c,1,3));let h=new Int8Array(e.n*4),u=new Uint8Array(e.n*4),m=new Uint8Array(e.n*4),x=new Int16Array(e.n*4);for(let p=0;p<e.n;p++)for(let v=0;v<4;v++)x[p*4+v]=l[p*12+v],h[p*4+v]=o.getInt8(p*24+8+v),u[p*4+v]=i[p*24+16+v],m[p*4+v]=i[p*24+20+v];let g=new ii(x,4);return r.setAttribute("position",new si(g,3,0)),r.setAttribute("layer",new si(g,1,3)),r.setAttribute("normal",new si(new ii(h,4),3,0,!0)),r.setAttribute("uv",new je(a,2)),r.setAttribute("tint",new je(u,4,!0)),r.setAttribute("amb",new je(m,4,!0)),r.setIndex(new je(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new Ln(new z,e.r/e.sc),r}var n0=n=>{n.data=null};var Ts={value:0},Ro=()=>window.BASE||"";{let n=He;n.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+n.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";n.lights_fragment_begin.includes(e)||console.error("light chunk"),n.lights_fragment_begin=n.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}var Tu={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0,st1:0,st2:0,st3:0,st4:0,st5:0,st6:0,sfloor:0},J_={pave:"cobble"},Z_={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45,st1:.5,st2:.5,st3:.5,st4:.5,st5:.3,st6:.3,sfloor:.16},$_={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},s0={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3,st1:.22,st2:.22,st3:.22,st4:.22,st5:.36,st6:.4},i0=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=Ro()+"t/"+n+".webp?v="+(window.VER||1)});async function Au(n,e,t,i,s){let r=n.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),l=document.createElement("canvas"),c=l.getContext("2d",{willReadFrequently:!0});for(let h=0;h<o.length;h+=4)o[h]=128,o[h+1]=128,o[h+2]=255,o[h+3]=255;let f=(h,u,m,x)=>{l.width=l.height=m,c.setTransform(1,0,0,-1,0,m),c.imageSmoothingQuality="high",c.drawImage(h,0,0,m,m),u.set(c.getImageData(0,0,m,m).data,m*m*4*x)};await Promise.all(n.map(async(h,u)=>{if(!(h in Tu))return;let m=J_[h]||h,[x,g]=await Promise.all([i0(m),Tu[h]?i0(m+"_n"):null]);x&&f(x,a,e,u),g&&f(g,o,t,u),s?.()}));let d=(h,u,m)=>{let x=new Ws(h,u,u,r);return x.format=kn,x.type=bn,m&&(x.colorSpace=ft),x.wrapS=x.wrapT=on,x.minFilter=Tn,x.magFilter=ln,x.generateMipmaps=!0,x.anisotropy=i,x.needsUpdate=!0,x};return l.width=1,{A:d(a,e,!0),N:d(o,t,!1)}}var yu="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",_u="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",Su=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,wu=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",He.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",He.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},Eo=16,r0=`uniform vec4 wR[${Eo}],wC[${Eo}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${Eo};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;function a0(n){let e=[],t=[];for(let i=0;i<Eo;i++)e.push(new tt(0,0,0,1)),t.push(new tt(0,0,0,9));return{y:n,wR:{value:e},wC:{value:t}}}function o0(n,e,t,i,s){for(let r of n){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(l=>{let c=l[0]-t.x,f=l[2]-t.z,d=Math.hypot(c,f)+.01,h=Q_(.05,l[1]-r.y),u=a/(a+h),m=(c*s.x+f*s.z)/d;return{q:l,dx:c,dz:f,d,t:u,s:(l[3]+l[4]+l[5])/(6+d)*(m>.1?1:.05)}}).sort((l,c)=>c.s-l.s);for(let l=0;l<Eo;l++){let c=o[l];if(!c){r.wC.value[l].set(0,0,0,9);continue}let f=Math.hypot(c.d,a+c.q[1]-r.y),d=t.x+c.dx*c.t,h=t.z+c.dz*c.t,u=Math.min(1,f/3),m=c.q.v??1;if(i&&r.k===l%8){let g=1;for(let p=1;p<9;p++){let v=p/9;if(i.solid(d+(c.q[0]-d)*v,r.y+(c.q[1]-r.y)*v,h+(c.q[2]-h)*v)){g=0;break}}c.q.v=m=m+(g-m)*.5}r.wR.value[l].set(d,h,c.dx/c.d,c.dz/c.d);let x=m*u*Math.max(0,1-c.d/95);r.wC.value[l].set(c.q[3]*x,c.q[4]*x,c.q[5]*x,f)}}}var Q_=Math.max;function l0(n,e,t,i,s){let r=n.length,a=(x,g)=>n.map(p=>(x[p]??g).toFixed(3)).join(","),o=x=>{let g=new Ct({roughness:1,metalness:0});return g.onBeforeCompile=p=>{Object.assign(p.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new tt(i[0],i[1],1/i[2],1/i[3])}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+yu).replace("#include <begin_vertex>",`#include <begin_vertex>
`+_u),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${Su}
const int FOR=${n.indexOf("forest")};const int CLI=${n.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(Z_,.88)});const float ME[${r}]=float[${r}](${a($_,0)});const float GL[${r}]=float[${r}](${a(s0,0)});const float NO[${r}]=float[${r}](${n.map(v=>Tu[v]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${x?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),x&&s.wet&&(Object.assign(p.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),p.fragmentShader=p.fragmentShader.replace("void main() {",r0+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),wu(p)},g.customProgramCacheKey=()=>"city"+x+s.nrm+(s.wet?"w":"")+(s.mk||""),g},l,c=new Promise(x=>l=x),f=new Ei().load(Ro()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>l(),void 0,()=>l());f.colorSpace=ft,f.anisotropy=4;let d=new Ct({map:f,alphaTest:.45,side:gt,roughness:.75});d.onBeforeCompile=x=>{x.uniforms.tm=Ts,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+yu).replace("#include <begin_vertex>",`#include <begin_vertex>
${_u}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+Su+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),wu(x)},d.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let h=new Ct({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:gt}),u=new Ei().load(Ro()+"t/mesh.webp?v="+(window.VER||1));u.wrapS=u.wrapT=on,u.colorSpace=ft,u.anisotropy=8;let m=new Ct({map:u,transparent:!0,depthWrite:!1,roughness:.6});return m.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
`+yu).replace("#include <begin_vertex>",`#include <begin_vertex>
`+_u),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
`+Su+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),wu(x)},m.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:d,glass:h,mesh:m,all:[f,u],ready:c}}function c0(n,e,t){let i=n.length,s={sD:{value:new z(...t.sun).normalize()},sC:{value:new Ce(t.sunC||"#ffe8c4").multiplyScalar((t.sunI||3.3)/Math.PI*(t.mk||1))}},r="vec3 bN=normalize(normal);vT=tint.rgb*tint.rgb*(amb.rgb*amb.rgb*1.66+tint.a*max(0.,dot(bN,sD))*sC",a=new vt;a.onBeforeCompile=u=>{Object.assign(u.uniforms,{tA:{value:e.A}},s),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec2 vU;flat varying float vL;uniform vec3 sD,sC;const float GL[${i}]=float[${i}](${n.map(m=>(s0[m]??0).toFixed(3)).join(", ")});`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r}+GL[int(layer+.5)]);vU=uv;vL=layer;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
precision mediump sampler2DArray;uniform sampler2DArray tA;varying vec3 vT;varying vec2 vU;flat varying float vL;`).replace("#include <map_fragment>","diffuseColor.rgb=vT*texture(tA,vec3(vU,vL)).rgb;")},a.customProgramCacheKey=()=>"lite"+n.join();let o,l=new Promise(u=>o=u),c=new Ei().load(Ro()+"t/"+(t.leaf||"leaf")+".webp?v="+(window.VER||1),()=>o(),void 0,()=>o());c.colorSpace=ft;let f=new vt({map:c,alphaTest:.45,side:gt});f.onBeforeCompile=u=>{Object.assign(u.uniforms,s,{tm:Ts}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint;attribute vec4 amb;varying vec3 vT;uniform vec3 sD,sC;uniform float tm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.replace("tint.a*max(0.,dot(bN,sD))","(.35+.65*tint.a)*abs(dot(bN,sD))")}+.12*tint.a);`).replace("#include <project_vertex>","vec4 mvPosition=modelMatrix*vec4(transformed,1.);mvPosition.xz+=(sin(tm*1.3+mvPosition.x*.35+mvPosition.z*.27))*.03*vec2(1.,.6);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;`)},f.customProgramCacheKey=()=>"liteleaf";let d=new vt({color:"#a9d6ea",transparent:!0,opacity:.22,depthWrite:!1}),h=new Ei().load(Ro()+"t/mesh.webp?v="+(window.VER||1));return h.wrapS=h.wrapT=on,h.colorSpace=ft,{solid:a,ground:a,leaf:f,glass:d,mesh:new vt({map:h,color:"#8a9098",transparent:!0,depthWrite:!1}),all:[c,h],ready:l}}var Mu=null;function Eu(){if(Mu)return Mu;let n=256,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=new Float32Array(n*n),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let c=2+Math.floor(a()*13),f=a()*6.283;return[Math.round(Math.cos(f)*c),Math.round(Math.sin(f)*c),a()*6.283,1/(c+1)]});for(let c=0;c<n;c++)for(let f=0;f<n;f++){let d=0;for(let[h,u,m,x]of o)d+=x*Math.sin((h*f+u*c)/n*6.2832+m);s[c*n+f]=d}for(let c=0;c<n;c++)for(let f=0;f<n;f++){let d=(g,p)=>s[(p+n)%n*n+(g+n)%n],h=(d(f-1,c)-d(f+1,c))*2.2,u=(d(f,c-1)-d(f,c+1))*2.2,m=Math.hypot(h,u,1),x=(c*n+f)*4;i.data[x]=h/m*127+128,i.data[x+1]=u/m*127+128,i.data[x+2]=127/m+128,i.data[x+3]=255}t.putImageData(i,0,0);let l=new Mn(e);return l.wrapS=l.wrapT=on,l.anisotropy=8,Mu=l,l.keep=1,l}function Co(n,e,t){let i=Eu(),s=new Ct({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",r0+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:Ts,nm:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new ze(new yt(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,n,-100),r}var{sin:CT,cos:PT,abs:LT,min:h0,max:f0,hypot:IT,atan2:kT,PI:e2,random:DT,floor:FT}=Math,t2=(n,e,t)=>(t=h0(1,f0(0,(t-n)/(e-n))),t*t*(3-2*t));function n2(n){let e=new Ct({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:n?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:Ts,nm:{value:Eu()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${n?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",n?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(n?1:0),e}function u0(n){let e=new Rt,t=n2(0),i=n.w*n.h,s=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=[];for(let u=0;u<n.h;u++)for(let m=0;m<n.w;m++){let x=u*n.w+m;s[x*3]=n.x0+m*n.s,s[x*3+1]=n.y,s[x*3+2]=n.z0+u*n.s,a[x*3+1]=1;let g=h0(m,u,n.w-1-m,n.h-1-u)*n.s;if(r[x]=n.d[x]/20,r[x]>4&&(r[x]=r[x]+(9-r[x])*t2(14,0,g)),m&&u){let p=x-n.w-1,v=x-n.w,A=x-1;f0(n.d[p],n.d[v],n.d[A],n.d[x])>-8&&o.push(p,A,v,v,A,x)}}let l=new pt;l.setAttribute("position",new je(s,3)),l.setAttribute("normal",new je(a,3)),l.setAttribute("dep",new je(r,1)),l.setIndex(o);let c=new ze(l,t);c.renderOrder=3,e.add(c);let f=n.x0+(n.w-1)*n.s,d=n.z0+(n.h-1)*n.s,h=2600;for(let[u,m,x,g]of[[f,-h,h,h],[n.x0,-h,f,n.z0],[n.x0,d,f,h],[-h,-h,n.x0,h]]){let p=new yt(x-u,g-m).rotateX(-e2/2).translate((u+x)/2,n.y,(m+g)/2);p.setAttribute("dep",new je(new Float32Array(4).fill(9),1));let v=new ze(p,t);v.renderOrder=3,e.add(v)}return e}window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);var{PI:i2,sin:BT,cos:GT,min:VT,max:HT,abs:WT}=Math,Ru=n=>window.BASE+n+"?v="+window.VER,th=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),s2=new Ei,d0=(n,e=1)=>new Promise(t=>s2.load(Ru("t/"+n+".webp"),i=>{e&&(i.colorSpace=ft),i.wrapS=i.wrapT=on,i.anisotropy=8,t(i)},void 0,()=>t(null)));function Po(n,e){let t=new z(...n.sun).normalize(),i={m:{value:null},on:{value:0},s:{value:t},off:{value:n.off},hz:{value:new Ce().setRGB(...n.hz)},mo:{value:new Ce().setRGB(...n.mo||[1,.9,.7])},k:{value:n.k||1}},s=new tn({side:Ot,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${n.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new ze(new Gn(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,l)=>{},e?(i.m.value=e,i.on.value=1,r):n.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(d0(n.sky||"sky").then(a=>{a&&(Po.last=a,i.m.value=a,i.on.value=1,r.userData.done?.())}),r)}function p0(n,e){let t=new gs,i=Po(e,Po.last);i.scale.setScalar(50),t.add(i);let s=new ze(new js(60,24).rotateX(-i2/2),new vt({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new Ss(n),a=r.fromScene(t,.015,.1,120);return r.dispose(),i.geometry.dispose(),i.material.dispose(),a}function r2(n,e,t="#ffffff"){let i=n.length,s=new Zs,r=new yt(.867,1.04).translate(0,.52,0);s.index=r.index;for(let u of["position","uv","normal"])s.setAttribute(u,r.attributes[u]);let a=new Float32Array(i*3),o=new Float32Array(i*4),l=17,c=()=>(l=l*16807%2147483647)/2147483647,f=n.slice();for(let u=i-1;u>0;u--){let m=c()*(u+1)|0;[f[u],f[m]]=[f[m],f[u]]}f.forEach((u,m)=>{a.set([u[0],u[1],u[2]],m*3),o.set([c()*24|0,c(),.94+c()*.16,u[3]],m*4)}),s.setAttribute("iP",new Bn(a,3)),s.setAttribute("iS",new Bn(o,4)),s.instanceCount=i;let d=new vt({color:t,alphaTest:.42,side:gt});d.onBeforeCompile=u=>{Object.assign(u.uniforms,{uT:e.time,uH:e.hype}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let h=new ze(s,d);return h.frustumCulled=!1,d0("fans").then(u=>{u&&(u.wrapS=u.wrapT=ei,u.anisotropy=4,d.map=u,d.needsUpdate=!0,h.visible=!0)}),h.visible=!1,h.userData.n=i,h}async function Cu(n,e,t,i=0){let s=n,[r,a]=await Promise.all([e0(Ru(n+".bin")),new Promise((g,p)=>{let v=new Image;v.onload=()=>g(v),v.onerror=p,v.src=Ru("t/sun-"+n+".webp")})]),o=!th&&i<2,l=await(th?Au(r.lay,384,4,4):Au(r.lay,o?768:512,o?512:256,o?8:4)),c=new Ut(a);c.generateMipmaps=!0,c.minFilter=Tn,c.needsUpdate=!0;let f=r.marks.lights?[a0(r.marks.wety??0)]:null,d=l0(r.lay,l,c,r.sun,{nrm:!th&&i<4,leaf:e.leaf,mk:e.mk,wet:f&&f[0]}),h=th?{...c0(r.lay,l,{leaf:e.leaf,mk:e.mk,sun:e.sun||[0,1,0],sunC:e.col,sunI:e.int}),ground:d.ground}:d,u=new Rt,m=[];await h.ready;for(let g of r.m){let p=h[{detail:"solid",far:"solid"}[g.b]||g.b],v=new ze(t0(r,g),p);v.position.set(...g.ce),v.scale.setScalar(g.sc),v.updateMatrix(),v.matrixAutoUpdate=!1,v.receiveShadow=g.b==="ground",(g.b==="glass"||g.b==="mesh")&&(v.renderOrder=g.b==="mesh"?4:5),g.b==="detail"&&m.push(v),u.add(v)}if(n0(r),r.marks.sea)u.add(u0(r.marks.sea));else if(r.marks.water!==void 0){let g=Co(r.marks.water,0);e.wcol&&g.material.color.set(e.wcol),e.wenv&&(g.material.envMapIntensity=e.wenv),u.add(g)}if(r.marks.beam?.length){let g=[],p=[];for(let[_,M,T,b,S,I,E,P,D]of r.marks.beam){let U=[b-_,S-M,I-T],L=Math.hypot(U[0],U[2])||1,G=-U[2]/L,X=U[0]/L;for(let[W,ne,q]of[[G,0,X],[U[0]/L*.8,0,U[2]/L*.8]]){let Q=[_-W*E,M,T-q*E],te=[_+W*E,M,T+q*E],ye=[b+W*P,S,I+q*P],De=[b-W*P,S,I-q*P],Y=[_,M,T],de=[b,S,I];for(let[_e,Ee]of[[[Q,Y,de,De],[0,D,0,0]],[[Y,te,ye,de],[D,0,0,0]]])for(let pe of[0,1,2,0,2,3])g.push(..._e[pe]),p.push(Ee[pe],Ee[pe],Ee[pe])}}let v=new pt;v.setAttribute("position",new lt(g,3)),v.setAttribute("color",new lt(p,3));let A=new ze(v,new vt({vertexColors:!0,color:e.beam||"#dfeaff",blending:er,transparent:!0,depthWrite:!1,side:gt,fog:!1}));A.renderOrder=7,u.add(A)}let x=null;return r.marks.seats?.length&&t&&(x=r2(r.marks.seats,t,e.fan),u.add(x)),{G:u,J:r,sm:c,det:m,fan:x,wet:f&&((g,p)=>o0(f,r.marks.lights,g,null,p)),own:[l.A,l.N,c,...h.all]}}var{PI:En,sin:XT,cos:jT}=Math,Pu=[-170.6,-100.6,-30.6,27.3,97.3],m0=[-113,-49,24,78];var a2=n=>[Pu[n]+9.6,n===1?-39.7:Pu[n+1]-8],o2=n=>[m0[n]+8,n===2?78:m0[n+1]-10],b0=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],x0=["#17100c","#3a2215","#7a4522","#c98a3a","#e8c56a","#b03a24","#2f6fe0"],yi=(n,e,t,i="#f4f7fb")=>({a:n,b:e,shorts:e==="#ffffff"?n:e,socks:n,style:t,boots:i}),l2=[{id:"ken",c:0,r:1,name:"Kensington Market",tag:"Fruit, records and noise",pal:["#a08a7a","#2aa198","#e8483f","#ffc23a"],game:"collect",title:"Market Rush",how:"The crates tipped over! Dribble around and pick up all twelve fruits. Shoppers get in the way, so use SKILL.",info:"My mangoes are everywhere!",host:["Rosa",4,"curly",0,1],cap:["Dez",5,"flat",0,0],lvl:0},{id:"chi",c:1,r:1,name:"Chinatown",tag:"Red lanterns over the court",pal:["#7d6d70","#c3262a","#ffc23a","#fff2d0"],game:"aim",title:"Lantern Strike",how:"Ten balls. Hold SHOOT, slide up to lift it, and let go. The high lanterns are worth more.",info:"Hit a lantern and it rings.",host:["Mei",0,"tail",0,1],cap:["Jun",1,"side",0,0],lvl:.05},{id:"ita",c:1,r:0,name:"Little Italy",tag:"Coffee, a fountain and a small-sided game",pal:["#b39a80","#2f7a4a","#f4f0e6","#c3322a"],game:"pass",title:"Piazza Keep It",how:"Point the stick at a friend and tap PASS. Do not let the chaser touch the ball.",info:"In the piazza the ball never stops.",host:["Gianni",1,"side",1,0],cap:["Bianca",0,"tail",2,1],lvl:.1},{id:"hig",c:0,r:0,name:"High Park",tag:"Tall maples round a grass pitch",pal:["#4f7f3c","#5f9447","#8fb35a","#ffc23a"],game:"free",title:"Park Free Kicks",how:"Ten free kicks over or around the wall. Hold SHOOT, slide to aim, slide up to lift it, and let go.",info:"The wall jumps, so be clever.",host:["Theo",3,"short",0,0],cap:["Amara",5,"curly",0,1],lvl:.12},{id:"nor",c:2,r:0,name:"North York",tag:"Turquoise tiles under the towers",pal:["#8b8f9c","#12a7a7","#0f4c81","#ffc23a"],game:"memory",title:"Follow the Tiles",how:"Watch which colours light up. Then pass to the players on those colours in the same order. Each round adds one more.",info:"Look up, remember, then pass.",host:["Nika",1,"tail",0,1],cap:["Arash",1,"side",0,0],lvl:.2},{id:"gre",c:3,r:0,name:"Greektown",tag:"White walls, blue domes",pal:["#c9c6c0","#1f62b5","#ffffff","#ffc23a"],game:"steal",title:"Win It Back",how:"Three of them pass it around you. Read the pass, step in and win the ball as often as you can.",info:"Without the ball, that is when you see a player.",host:["Eleni",2,"curly",1,1],cap:["Niko",1,"curly",0,0],lvl:.25},{id:"dis",c:1,r:2,name:"Distillery District",tag:"Old brick, cobbles and rolling barrels",pal:["#a5745f","#5c3a33","#d98a3a","#f4f0e6"],game:"barrels",title:"Barrel Run",how:"Dribble through the gates and time the rolling barrels. Touch one and you lose the ball.",info:"Watch the barrels, not your feet.",host:["Fergus",0,"short",5,0],cap:["Isla",0,"curly",5,1],lvl:.3},{id:"har",c:0,r:2,name:"Harbourfront",tag:"Boats, gulls and a wooden pier",pal:["#9a7a55","#17315f","#f4f0e6","#ff7a1a"],game:"land",title:"Boat Drop",how:"Ten balls. Hold SHOOT, slide up for more distance, and drop the ball into a boat. Far boats are worth more.",info:"If it floats, you can score in it.",host:["Captain Bo",3,"none",0,0],cap:["Marina",2,"tail",3,1],lvl:.35},{id:"bea",c:3,r:2,name:"The Beaches",tag:"Sand, boardwalk and a sprinter",pal:["#e2c48d","#1f8fb5","#f4f0e6","#ff5a4a"],game:"race",title:"Boardwalk Race",how:"Race me through the flags with the ball at your feet. Be first at the last one.",info:"I have not lost a race on this beach.",host:["Skye",5,"curly",0,1],cap:["Finn",0,"side",4,0],lvl:.4},{id:"blu",c:3,r:1,name:"Scarborough Bluffs",tag:"White cliffs above the lake",pal:["#7d9a55","#e9e1cd","#3f6b8f","#ff7a1a"],game:"hold",title:"Shield It",how:"Keep the ball inside the circle. More chasers join as time goes by. Turn, sprint and use SKILL.",info:"Up here it is you against the wind.",host:["Kofi",5,"flat",0,0],cap:["Priya",3,"tail",0,1],lvl:.5},{id:"tow",c:2,r:2,name:"Tower Square",tag:"The City Final is played here",pal:["#8f8a92","#17315f","#e8483f","#ffc23a"],game:null,cap:["The Mayor\u2019s Six",2,"short",0,1],lvl:.65}],c2={ken:yi("#2aa198","#ffc23a","hoops"),chi:yi("#c3262a","#ffc23a","chev"),ita:yi("#2f7a4a","#ffffff","sash"),hig:yi("#6b8f2a","#2a1608","plain"),nor:yi("#12a7a7","#0f4c81","fade"),gre:yi("#1f62b5","#ffffff","stripes"),dis:yi("#7a3a22","#d98a3a","half"),har:yi("#17315f","#ff7a1a","hoops"),bea:yi("#ff5a4a","#ffe9b0","bolt"),blu:yi("#3f6b8f","#e9e1cd","sash"),tow:yi("#ffc23a","#17315f","bolt")},Ii=[],fa=[],As=l2.map((n,e)=>{let[t,i]=a2(n.c),[s,r]=o2(n.r),a=i-t>45,o=(s+r)/2,l={...n,i:e,x0:t,x1:i,z0:s,z1:r,wide:a,cx:(t+i)/2,cz:o,kit:c2[n.id]};return l.p=[t+(a?12.5:10.5),o],l.m=n.game==="aim"?[i-9.6,o]:n.game==="land"?[t+36,r-3.2]:[t+(a?34.5:28.5),o],l.stop=[t+1.6,o+(n.id==="har"?-12:12.5)],l}),nn=Object.fromEntries(As.map(n=>[n.id,n])),h2=[],v0={ken:["SPICE ISLAND","VINTAGE","EMPANADAS","RECORDS","FRUIT & VEG","CHEESE"],chi:["DUMPLING HOUSE","TEA ROOM","LUCKY BAKERY","NOODLES","HERBS","BUBBLE TEA"],ita:["GELATO","CAFFE","PIZZERIA","CINEMA","BARBIERE","PASTICCERIA"],nor:["SAFFRON ICE CREAM","NAAN BAKERY","KABOB HOUSE","BOOKS","PISTACHIO","TEA HOUSE"],gre:["SOUVLAKI","BLUE DOME CAFE","OLIVES","BAKLAVA","FISH MARKET","YOGURT"],dis:["COPPER WORKS","CHOCOLATE","GALLERY","COOPERAGE","THE MILL","THEATRE"],har:["BOAT HOUSE","ICE CREAM","ART HANGAR","SAIL CLUB","FISH & CHIPS","LIGHTHOUSE"],bea:["SURF SHACK","LEMONADE","BIKE RENTAL","PANCAKES","KITES","SUNSCREEN"],blu:["CLIFF CAFE","TRAIL SHOP","HONEY FARM","LOOKOUT","BIRD HOUSE","BAKED GOODS"],tow:["TICKETS","CITY MUSEUM","NEWS","HOT CHOCOLATE","SKATES","RADIO 6"]},f2=Object.values(v0).flat(),u2={ken:[0,1,2],chi:[3,4,5],ita:[4,6,3],nor:[10,11],gre:[7,8],dis:[9],har:[2,9,8],bea:[1,8,0],blu:[6,4,8],tow:[10,11,5]};As.forEach((n,e)=>{if(n.id==="hig")return;let t=e*7+3,i=()=>(t=t*16807%2147483647,t/2147483647),s=u2[n.id],r=n.id==="nor"?[20,34]:n.id==="tow"?[13,22]:n.id==="bea"||n.id==="blu"||n.id==="har"?[6.4,8.4]:[8.6,13];for(let h=0;h<6;h++)i();let a=(h,u,m,x,g)=>h2.push({hood:n.id,x:h,z:u,ry:m,w:x,h:r[0]+i()*(r[1]-r[0]),s:s[g%s.length],sign:v0[n.id][g%6],n:g}),o=0,l=Math.round((n.x1-n.x0)/12.8),c=(n.x1-n.x0)/l;for(let h=0;h<l;h++)a(n.x0+(h+.5)*c,n.z0,0,c-.25,o++);if(Ii.push([n.cx,n.z0-4,(n.x1-n.x0)/2,4,60]),n.id==="blu"){Ii.push([n.x1+3,n.cz,4,(n.z1-n.z0)/2+10,60]);return}if(n.id==="chi")return;let f=Math.round((n.z1-n.z0)/12.8),d=(n.z1-n.z0)/f;for(let h=0;h<f;h++)a(n.x1,n.z0+(h+.5)*d,-En/2,d-.25,o++);Ii.push([n.x1+4,n.cz,4,(n.z1-n.z0)/2,60])});Ii.push([23.3,-15.2,4.95,26.4,60],[0,-43.4,20.4,5.6,60],[-35.6,-14.2,4,27.2,60]);var lr=5.5,cr=9;for(let n of As){let[e,t]=n.p;Ii.push([e-lr-.05,t,.15,cr+.2,4],[e+lr+.05,t,.15,cr+.2,4],[e,t+cr+.05,lr+.2,.15,4],[e-(1.1+(lr-1.1)/2),t-cr-.05,(lr-1.1)/2,.15,4],[e+1.1+(lr-1.1)/2,t-cr-.05,(lr-1.1)/2,.15,4])}var Lo=(n,e)=>e.map(([t,i,s,r,a])=>{let o=[nn[n].m[0]+t,nn[n].m[1]+i,s,r,a];return Ii.push(o),o}),rs=(n,e)=>e.map(([t,i,s,r])=>{let a=[nn[n].m[0]+t,nn[n].m[1]+i,s,r];return fa.push(a),a}),d2={stalls:Lo("ken",[[-6,-7,1.7,.8,1.1],[3.2,-8.4,1.7,.8,1.1],[7.6,-1.2,.8,1.7,1.1],[-7.4,3,.8,1.7,1.1],[1.4,8.4,1.7,.8,1.1],[0,0,1.3,1.3,1.1]]),tables:rs("ita",[[-10,-13,.6,.9],[-6,-15.5,.6,.9],[8,-14.5,.6,.9],[11.5,-11,.6,.9],[11,12,.6,.9],[7,15,.6,.9]]),fountain:rs("ita",[[-4.5,15.2,2.6,.7]]),stacks:Lo("dis",[[-9.8,-15,1.6,1.1,2],[11,15,1.6,1.1,2],[12.6,-6,1,1.4,2]]),still:rs("dis",[[-9.5,15,1.7,4]]),pond:rs("hig",[[10.5,14,4.6,.4]]),picnic:Lo("hig",[[-9,15.5,1.1,.8,.8],[11,-14.5,1.1,.8,.8]]),dome:rs("gre",[[10.8,-15,2.4,6],[-10.6,16,.9,3]]),guard:Lo("bea",[[11.4,8,1.1,1.1,4]]),umbrellas:rs("bea",[[-9,-13,.2,2],[8.5,-15,.2,2],[12.8,-5,.2,2]]),rocks:rs("blu",[[11.5,-15,1.5,2],[12.4,15,1.9,2],[-9,19,1.2,1.4]]),tower:rs("tow",[[1.8,3,4.2,60]]),light:rs("har",[[11,-34,1.9,14]]),crates:Lo("har",[[-3,-22,2.6,1.2,2.6],[9,-20,2.6,1.2,2.6]])},p2={};for(let n of As){let e=[];if(n.id==="hig"){let t=77,i=()=>(t=t*16807%2147483647,t/2147483647);for(let s=0;s<900&&e.length<27;s++){let r=n.x0-1+i()*(n.x1-n.x0+8),a=n.z0-4+i()*(n.z1-n.z0+4);Math.abs(r-n.p[0])<8.5&&Math.abs(a-n.p[1])<13||Math.hypot(r-n.m[0],a-n.m[1])<13.5&&!(e.length<3)||Math.hypot(r-n.stop[0],a-n.stop[1])<4||Math.hypot(r-n.m[0]-10.5,a-n.m[1]-14)<6.5||Math.hypot(r-n.m[0],a-n.m[1])<5||e.some(o=>Math.hypot(o[0]-r,o[1]-a)<4.6)||e.push([r,a,1.15+i()*.55,0])}}else if(n.id!=="bea"&&n.id!=="har")for(let t of[n.z0+5,n.cz-1,n.z1-4])e.push([n.x0+1.4,t,1+.1*((t*7|0)%3),0]);n.id==="blu"&&e.push([n.m[0]-6,n.z0+4,1.2,0],[n.m[0]+3,n.z1-3,1.3,0]),p2[n.id]=e;for(let[t,i]of e)fa.push([t,i,n.id==="hig"?.38:.5,3])}fa.push([-20,-20,.4,3],[-20,-1,.4,3]);var m2=[];for(let n of As)for(let[e,t]of[[n.x0+.8,n.z0+11],[n.x0+.8,n.z1-4.4],[n.p[0]+8.4,n.z1-1.4],[n.x1-3,n.z1-1.4]])m2.push([e,t,n.id]),fa.push([e,t,.12,5]);var y0=[[-165.8,-30,0,"#e8483f"],[-165.8,40,0,"#f4f0e6"],[-95.8,-75,0,"#1f8fb5"],[-95.8,48,0,"#ffc23a"],[32.1,-80,0,"#2f7a5a"],[32.1,-22,0,"#17315f"],[32.1,60,0,"#e8483f"],[-140,19,1,"#23406f"],[-65,-54,1,"#c3322a"],[60,19,1,"#f4f0e6"],[-128,-54,1,"#ffc23a"],[5,-54.4,1,"#1f8fb5"],[64,-54,1,"#7b4dff"]];for(let[n,e,t]of y0)Ii.push([n,e,t?2.2:.95,t?.95:2.2,1.4]);var _0=[-25.6,-999,1.25,6.65,3.4];Ii.push(_0);var Lu={};for(let n of As){let[e,t]=n.p,[i,s]=n.m,r=(c,f)=>({skin:b0[c[1]],hair:c[2],hairColor:x0[c[3]],girl:c[4]||void 0,...n.kit,band:c[2]==="tail"?n.kit.b:void 0,name:c[0],...f});if(Lu[n.id+"c"]={id:200+n.i,hood:n.id,name:n.cap[0],x:e+2.1,z:t-cr-1.6,yaw:En,ring:[e,t-cr-1.9],kind:"c-"+n.id,look:r(n.cap,{number:10,scale:1.05})},!n.game)continue;let a=n.game==="aim"?[-4.6,-8.6]:n.game==="land"?[-7.6,-2.4]:[0,n.game==="race"?-12.6:-10.6],o=i+a[0],l=s+a[1];Lu[n.id]={id:100+n.i,hood:n.id,name:n.host[0],x:o+1.6,z:l-.9,yaw:En,ring:[o,l],kind:n.id,look:r(n.host,{number:n.i+1,style:"plain",shorts:"#17151d"})}}var S0=[["ken2","pins","Can Alley","Empty cans, full noise.","Three racks of cans, two balls for each. Hold SHOOT, slide to aim, let go and knock them all down.",["Paloma",2,"curly",0,1],"can"],["ken3","deliver","Mango Express","A friend is waiting for these mangoes!","Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.",["Tariq",4,"short",0,0]],["chi2","paint","Dragon Floor","The dragon lost its colours.","Dribble over every square to paint it. A defender hunts the ball: turn away, or beat him with SKILL.",["Lian",0,"tail",0,1],"#ffc23a"],["chi3","keepy","Lucky Touches","Eight is lucky. Can you do more?","Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.",["Bao",1,"flat",0,0]],["ita2","deliver","Pizza Run","Hot pizza! Run!","Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.",["Luca",0,"curly",1,0]],["ita3","light","Stop at Red","On this street even footballers wait.","Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.",["Sofia",1,"tail",1,1]],["hig2","cross","Cross and Finish","A good cross needs a good finisher.","Run to the ring where the cross comes down. Tap SHOOT when the ring closes, and use the stick to pick a side.",["Wren",0,"short",3,1]],["hig3","pins","Pumpkin Bowling","It is pumpkin season!","Three racks of pumpkins, two balls for each. Hold SHOOT, slide to aim, let go.",["Otis",5,"curly",0,0],"pumpkin"],["nor2","keepy","Tower Touches","Do not look at the towers. Look at the ball.","Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.",["Shirin",1,"curly",0,1]],["nor3","paint","Tile Painter","Turquoise, every single square.","Dribble over every square to paint it. A defender hunts the ball: turn away, or beat him with SKILL.",["Kaveh",2,"short",0,0],"#12c7c7"],["gre2","saves","Last Line","Somebody has to stand in goal.","Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.",["Yanni",1,"flat",0,0]],["gre3","pins","Column Crash","Do not tell my grandmother.","Three racks of little columns, two balls for each. Hold SHOOT, slide to aim, let go.",["Thalia",0,"curly",1,1],"column"],["dis2","light","Night Watchman","The watchman sees everything that moves.","Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.",["Angus",0,"side",5,0]],["dis3","deliver","Chocolate Run","It melts, so be quick.","Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.",["Nora",3,"tail",0,1]],["har2","solo","Dock One-on-One","Just you, a defender and the keeper.","Six attacks. Beat the defender with SKILL or SPRINT, then hold SHOOT to aim and let go.",["Jonah",4,"none",0,0]],["har3","saves","Dock Keeper","Nothing gets past the dock.","Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.",["Odile",0,"side",4,1]],["bea2","keepy","Beach Touches","Sand under your feet, ball in the air.","Tap TOUCH when the shrinking ring meets the white one. Three drops and it is over.",["Kai",2,"curly",3,0]],["bea3","light","Lifeguard Says","When the flag is red, nobody moves.","Run to the line and back with the ball. On RED tap STOP to put your foot on it, or you go back.",["Summer",1,"tail",4,1]],["blu2","saves","Wind Wall","The wind bends every shot up here.","Move left and right to stop the shots. The ring shows where the ball is going. DIVE reaches farther.",["Idris",5,"short",0,0]],["blu3","deliver","Cliff Run","From the cliffs to the city.","Dribble along the beams of light before the time runs out. Defenders wait on the way, so use SKILL.",["Maple",3,"curly",5,1]]],w0={chi:[-60,-13.5],har:[-127,63.4]};for(let[n,e,,,,t,i]of S0){let s=nn[n.slice(0,3)],r=n[3],a=w0[s.id]||s.m,o=(d,h)=>({skin:b0[d[1]],hair:d[2],hairColor:x0[d[3]],girl:d[4]||void 0,...s.kit,band:d[2]==="tail"?s.kit.b:void 0,name:d[0],...h}),l={chi:[[-61,2.6],[-67.6,-13.5]],har:[[-137.4,63.4],[-130.5,56.6]]}[s.id]||[[s.m[0]+(s.wide?2:1),s.m[1]+12.2],[s.p[0]+(s.wide?10.6:8.6),s.m[1]+1]],[c,f]=l[r-2];Lu[n]={id:300+s.i*2+(r-2),hood:s.id,name:t[0],x:c+1.6,z:f+(r==="2"?.9:-.9),yaw:r==="2"?0:En,ring:[c,f],kind:n,look:o(t,{number:s.i+11,style:"plain",shorts:"#17151d"})}}var g0=(n,e)=>e.map(([t,i,s])=>({x:n[0]+t,z:n[1]+i,a:s})),nh={ken:{type:"collect",c:nn.ken.m,start:[0,-9.6,0],items:[[-9,-9],[-1.6,-6.2],[8.6,-8],[10.4,3],[4.6,3.4],[-3.6,4.4],[-10,-1.6],[-10.6,8],[-3,10.4],[6.4,9.4],[3.4,-3.4],[-4,-2.6]],guards:[[0,-4.4],[6,6.4],[-7,6.2]],stars:[70,40,30]},chi:{type:"aim",wall:{x:nn.chi.x1-.35,z:nn.chi.cz,h:5.6},bull:[[0,1.5,.56],[-3.4,1.7,.52],[3.4,1.7,.52],[-5.4,2.3,.5],[5.4,2.3,.5],[-1.8,2.9,.48],[1.8,2.9,.48],[0,3.5,.46],[-4,3.5,.46],[4,3.5,.46]],lantern:1,stars:[4,8,12]},ita:{type:"pass",c:[...nn.ita.m,6.2],stars:[5,10,16]},hig:{type:"free",c:nn.hig.p,stars:[2,4,7]},nor:{type:"memory",c:nn.nor.m,tiles:[[0,-4.6],[4.6,0],[0,4.6],[-4.6,0]],stars:[2,4,6]},gre:{type:"steal",c:[...nn.gre.m,6.6],stars:[1,3,6]},dis:{type:"gates",barrels:[[-4,-6.4,1,0,4.6,2.6],[5,-1.6,1,0,4.6,3],[-4.4,3.2,1,0,4.4,3.4],[3.6,8.2,1,0,5,3]],guards:[],start:[-9.6,-9.6,En/2],path:g0(nn.dis.m,[[-5.5,-10,En/2],[4,-9.4,1.9],[7.8,-4.6,-.5],[0,-3.9,-En/2],[-7.4,.6,.5],[0,1.2,En/2],[8.4,4.6,0],[.4,5.8,-En/2],[-6.4,8.6,1],[2,11.2,En/2]]),stars:[60,34,26]},har:{type:"land",c:nn.har.m,edge:nn.har.z1,boats:[[-4,6.6,1.15,1,.9],[3.5,10,1.15,2,1.2],[0,14.2,1.2,3,.8]],stars:[4,9,15]},bea:{type:"race",start:[-9.5,-10.4,En/2],path:g0(nn.bea.m,[[-3,-9.6,En/2],[4.4,-9,1.8],[9,-2.6,0],[6,4.4,-.7],[-.6,8.6,-1.2],[-8.2,9.6,-En/2],[-9.6,3.4,En],[-3.6,-1.2,2.3],[3.4,-3.6,En/2],[4,2.4,-.6],[-2.6,4.6,-1.4]]),run:4.15,stars:[0,0,0]},blu:{type:"hold",c:[...nn.blu.m,6.8],stars:[7,16,28]}},KT=Object.fromEntries(As.map(n=>[n.id,{id:n.id,name:n.cap[0],stars:3,sp:.86+.12*n.lvl,think:.62-.3*n.lvl,tackle:.24+.34*n.lvl,aim:.34+.34*n.lvl,gk:.46+.42*n.lvl,press:.68+.34*n.lvl}])),YT=As.flatMap(n=>[[n.x1-2.2,n.z0+(n.id==="hig"?6:2.2)],[n.p[0]-7.4,n.p[1]+9.6]]);for(let[n,e,,,,,t]of S0){let i=nn[n.slice(0,3)],s=w0[i.id]||i.m;nh[n]={type:e,art:t,hood:i.id,c:s,stars:{pins:[12,20,32],deliver:null,paint:[45,70,90],keepy:[10,26,45],light:[70,48,34],cross:[2,4,6],solo:[1,3,5],saves:[4,7,10]}[e]},["saves","cross","solo"].includes(e)&&(nh[n].c=i.p),e==="pins"&&i.id==="ken"&&(nh[n].c=[-137.4,-22.5])}var{PI:dA,sin:pA,cos:mA,max:gA,min:bA,abs:xA,hypot:vA}=Math;var{PI:DA,sin:FA,cos:NA,max:zA,min:UA,abs:OA,hypot:BA}=Math;var _2=[0,-21.5];var M0=[[-7.5,.3,1.5,8.6,.4],[7.5,.3,1.5,8.6,.4],[-vi-.05,0,.15,is+.2,4],[vi+.05,0,.15,is+.2,4],[0,is+.05,vi+.2,.15,4],[-(1.1+(vi-1.1)/2),-is-.05,(vi-1.1)/2,.15,4],[1.1+(vi-1.1)/2,-is-.05,(vi-1.1)/2,.15,4],[-15.6,-34.2,3,1.25,3],[15.8,-34.4,1.1,.45,.9],[-15.4,-10.5,1.1,.45,.9],[13.6,-9.8,.45,1.1,.9]],VA=M0.length;M0.push(...Ii);var T0=[[..._2,1.75,.55],[-16.6,-26.5,.55,3],[-16.6,-15,.55,3],[-16.6,-4,.55,3],[14.6,-3,.55,3],[14.8,4,.55,3],[9,-36.2,.55,3],[-6.5,-36.4,.55,3],[8.2,-10.8,.13,5],[-8.2,-10.8,.13,5],[13.2,-31.8,.13,5],[-13.4,-30.6,.13,5]],HA=T0.length;T0.push(...fa);var hr=(n,e)=>{let t=n.attributes.position.count,i=new Float32Array(t*3),s=new Ce(e);for(let r=0;r<t;r++)s.toArray(i,r*3);return n.setAttribute("color",new je(i,3)),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n},Pt=(n,e,t,i,s,r,a,o=0)=>{let l=new In(n,e,t);return o&&l.rotateY(o),l.translate(i,s,r),hr(l,a)},Es=(n,e,t,i,s,r,a,o=10)=>hr(new ri(n,e,t,o).translate(i,s,r),a);var{PI:fr,sin:$A,cos:QA,max:Iu,min:eE}=Math,ih=60,A0=3,S2=300,sh=[["Kensington Market"],["Chinatown"],["Little Italy"],["Greektown"],["Distillery District"],["The Beaches"]],Io={sky:"sky",sun:[-.48,.7,-.53],off:.262-Math.atan2(-.48,.53)/(fr*2),hz:[.7,.84,.95],mo:[0,0,0],col:"#fff0d4",int:3.4,leaf:"leaf",gnd:"#8a8478"};function E0(n,e={}){let t={time:{value:0}},i=M=>Math.floor(Iu(0,M)/S2)%sh.length,s=Po(Io);n.add(s),s.userData.done=()=>{e.r&&(n.environment=p0(e.r,Io).texture,n.environmentIntensity=.62)},n.fog=new qs("#cfe0ea",70,560);let r=new z(...Io.sun).normalize(),a=new Js("#fff0d4",3.4);a.castShadow=!0,Object.assign(a.shadow.camera,{left:-9,right:9,top:24,bottom:-9,near:1,far:60}),a.shadow.normalBias=.03,a.shadow.bias=-4e-4,n.add(a,a.target,new Ys("#e4eeff","#a08c70",.95));let o=new ze(new yt(9.8,44).rotateX(-fr/2),new to({color:"#1a1420",opacity:.42}));o.receiveShadow=!0,o.renderOrder=1,n.add(o);let l=new Ks({color:"#7d9a52"}),c=M=>{let T=new ze(new yt(400,900).rotateX(-fr/2),l);return T.position.set(M*200,-.5,0),n.add(T),T},f=[c(-1),c(1)],d=Co(-.62,0);d.material.color.set("#0f7fa8"),d.material.envMapIntensity=.55,d.visible=!1,n.add(d);let h=null;Cu("kr_far",Io,null,e.q||0).then(M=>{h=M.G,n.add(h)}).catch(()=>{});let u=[0,1,2].map(M=>{let T=Qc([[0,0,0,"s",.35,1.9]]);return n.add(T),T}),m=sh.map(()=>null);function x(M){if(m[M])return m[M];let T=m[M]={k:M,ok:!1,gone:!1,g:null,copy:[]};return T.ready=Cu("kr_"+M,Io,null,e.q||0).then(b=>{if(T.gone){g(b);return}T.g=b;for(let S=0;S<A0;S++){let I=S?new Rt:b.G;if(S)for(let E of b.G.children){let P=new ze(E.geometry,E.material);P.position.copy(E.position),P.scale.copy(E.scale),P.updateMatrix(),P.matrixAutoUpdate=!1,P.renderOrder=E.renderOrder,I.add(P)}I.visible=!1,n.add(I),T.copy.push(I)}T.ok=!0,v=null}).catch(b=>{console.warn("street",b),m[M]=null}),T}let g=M=>{M.G.traverse(T=>T.geometry&&T.geometry.dispose());for(let T of M.own)T.dispose()},p=M=>{let T=m[M];if(T){T.gone=!0;for(let b of T.copy)n.remove(b);T.g&&g(T.g),m[M]=null}},v=null,A=0;function _(M){let T=Math.floor((M-7)/ih);if(T===v)return;v=T;let b=i(Iu(0,T)*ih+1),S=(b+1)%m.length;x(b),x(S),m.forEach((P,D)=>{P&&D!==b&&D!==S&&p(D)});for(let P of m)if(P)for(let D of P.copy)D.visible=!1;let I={},E=!1;for(let P=0;P<A0;P++){let D=T+P,U=i(Iu(0,D)*ih+1);m[U]&&m[U].ok||(U=A);let L=m[U];if(!L||!L.ok)continue;let G=L.copy[I[U]=(I[U]??-1)+1];G&&(G.visible=!0,G.position.z=D*ih,U===5&&(E=!0),P<1&&(A=U))}f[1].visible=!E,d.visible=E}return{u:t,key:a,zoneOf:i,get ready(){return x(0).ready},ok:M=>{let T=m[i(M)];return!!(T&&T.ok)},redo(M){v=null,_(M)},reset(){v=null,_(0)},update(M,T){t.time.value+=M,Ts.value=t.time.value,_(T),h&&(h.position.z=T);for(let b of f)b.position.z=T+200;u.forEach((b,S)=>{let I=Math.floor((T+4)/60)+S;b.position.set(I%2?5.6:-5.6,0,I*60+22),b.rotation.y=Math.PI+(I%2?.35:-.35)}),o.position.set(0,.012,T+12),a.target.position.set(0,0,T+7),a.position.copy(a.target.position).addScaledVector(r,30),a.target.updateMatrixWorld()}}}function R0(n){let e=new Ct({vertexColors:!0,roughness:.6}),t=h=>Dm(h.map(u=>(u.deleteAttribute("uv"),u.index?u.toNonIndexed():u))),i=h=>[Es(.03,.19,.52,h,.28,0,"#ff6a1a",12),Es(.095,.13,.12,h,.31,0,"#ffffff",12),Pt(.42,.05,.42,h,.03,0,"#ff6a1a")],s=t([Pt(1.9,.22,.07,0,.58,0,"#ffffff"),Pt(.3,.22,.08,-.7,.58,0,"#e8344a"),Pt(.3,.22,.08,-.05,.58,0,"#e8344a"),Pt(.3,.22,.08,.6,.58,0,"#e8344a"),Pt(.07,.62,.5,-.82,.31,0,"#23406f"),Pt(.07,.62,.5,.82,.31,0,"#23406f")]),r=t([...i(-.65),...i(0),...i(.65)]),a=t([Pt(1.85,1.5,3.6,0,1.15,.4,"#ffd23f"),Pt(1.86,.24,3.62,0,.95,.4,"#1b2250"),Pt(1.8,.95,1,0,.88,-1.85,"#ffd23f"),Pt(1.5,.5,.06,0,1.45,-1.42,"#20304f"),Pt(1.86,.2,4.7,0,.42,-0,"#2a2433"),Pt(.3,.16,.06,-.65,.8,-2.36,"#fff6d0"),Pt(.3,.16,.06,.65,.8,-2.36,"#fff6d0"),...[[-.8,-1.5],[.8,-1.5],[-.8,1.4],[.8,1.4]].map(([h,u])=>hr(new ri(.34,.34,.24,14).rotateZ(fr/2).translate(h,.34,u),"#17151d"))]),o=t([Pt(1.9,.9,1.2,0,.45,0,"#8a5a34"),Pt(1.95,.1,1.25,0,.93,0,"#c98a4a"),...Array.from({length:12},(h,u)=>hr(new Gn(.17,8,6).translate(-.75+u%6*.3,1.05,-.25+(u/6|0)*.42),["#ff8a2b","#e2263c","#7ac74f"][u%3])),Pt(.07,2.3,.07,-.9,1.15,.55,"#f4f0e6"),Pt(.07,2.3,.07,.9,1.15,.55,"#f4f0e6"),...Array.from({length:6},(h,u)=>{let m=new In(.33,.06,1.7);return m.rotateX(-.22),m.translate(-.83+u*.33,2.3,.05),hr(m,u%2?"#ffffff":"#2aa198")})]),l=(h,u)=>Array.from({length:u},()=>{let m=new ze(h,e);return m.castShadow=!0,m.receiveShadow=!0,m.visible=!1,n.add(m),m}),c=new ri(.26,.26,.07,20).rotateX(fr/2),f=new Xs(c,new Ct({color:"#ffd23f",emissive:"#a86a00",emissiveIntensity:.5,roughness:.3,metalness:.2}),90);return f.frustumCulled=!1,f.castShadow=!0,n.add(f),{goals:Array.from({length:2},()=>{let h=new Rt,u=3.95,m=2.75,x=new ze(t([Es(.08,.08,m,-u,m/2,0,"#ffffff",12),Es(.08,.08,m,u,m/2,0,"#ffffff",12),Pt(u*2+.16,.16,.16,0,m,0,"#ffffff"),Es(.05,.05,m*1.02,-u,m/2,1.5,"#c9d2ea",8),Es(.05,.05,m*1.02,u,m/2,1.5,"#c9d2ea",8),Pt(.07,.07,1.5,-u,m,.75,"#c9d2ea"),Pt(.07,.07,1.5,u,m,.75,"#c9d2ea")]),e);x.castShadow=!0,h.add(x);let g=To(64,64,M=>{M.clearRect(0,0,64,64),M.strokeStyle="#ffffff",M.lineWidth=5,M.strokeRect(0,0,64,64)});g.wrapS=g.wrapT=on;let p=(M,T)=>{let b=g.clone();return b.repeat.set(M*3.4,T*3.4),b.needsUpdate=!0,new vt({map:b,transparent:!0,opacity:.55,side:gt,depthWrite:!1})},v=new ze(new yt(u*2,m).translate(0,-m/2,0),p(u*2,m));v.position.set(0,m,1.5),h.add(v);for(let M of[-1,1]){let T=new ze(new yt(1.5,m),p(1.5,m));T.position.set(M*u,m/2,.75),T.rotation.y=fr/2,h.add(T)}let A=new ze(new yt(4.2,.62),new vt({map:To(840,124,M=>{M.fillStyle="#ffd23f",M.fillRect(0,0,840,124),M.fillStyle="#1b2250",M.font='400 92px "Lilita One",sans-serif',M.textAlign="center",M.textBaseline="middle",M.fillText("SHOOT HERE",420,66)})}));A.position.set(0,m+.42,-.09),A.rotation.y=fr,h.add(A);let _=[-1,0,1].map(M=>{let T=new ze(new jr(.62,.075,10,36),new vt({color:"#b6ff2e"}));return T.position.set(M*2.35,1.35,.1),h.add(T),T});return h.visible=!1,n.add(h),{g:h,back:v,rings:_,sign:A,w:null}}),low:l(s,8),low2:l(r,8),van:l(a,8),stall:l(o,8),coins:f}}var ko=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],ku=null,Do=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},L0=()=>"kickademy.hero."+Do(),C0={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},ua=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+Do())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};function rh(n){let e=ur(n),t=ua(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in C0.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:C0[e][s])+(a>0?Math.min(2,a):0))}return i}function Du(n){let e=rh(n),t=i=>Math.max(-.15,Math.min(1,(i-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}var ur=(n="kian")=>{let e=ku;try{e=localStorage.getItem(L0())||ku}catch{}return ko.some(t=>t.id===e)?e:n},I0=n=>{if(ko.some(e=>e.id===n)){ku=n;try{localStorage.setItem(L0(),n),localStorage.setItem("kickademy.heroNew."+Do(),"1")}catch{}}},Fu=n=>{let e=ur(n);return ko.find(t=>t.id===e)},k0=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],P0=()=>"kickademy.spend."+Do(),w2=n=>{let e=ua(),t=e&&e.heroes[ur(n)];return t&&t.free>0?+t.free:0};function M2(n,e){let t=ua(),i=ur(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!k0.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(P0())||"[]");r.push([i,n]),localStorage.setItem(P0(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Do(),JSON.stringify(t))}catch{return!1}return!0}function D0(n,e){let t=ua();if(!t)return"";let i=ur(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,a=rh(n),o=w2(n),l=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${k0.map(([c,f])=>{let d=+s.skills[c]||0,h=a[c]-d;return`<div class="hg-row ${e===c?"up":""}"><b>${f}</b><span role="img" aria-label="${f} ${a[c]} of ${r+2}">${Array.from({length:r+2},(u,m)=>`<i class="${m<d?"on":m<d+h?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${c}" ${d>=r?"disabled":""} aria-label="Add a point to ${f}">${d>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");M2(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=D0(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var T2='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function F0(n,e="../street-3v3/"){if(!document.getElementById("heroCss")){let i=document.createElement("style");i.id="heroCss",i.textContent=T2,document.head.append(i)}let t=ur(n);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${ko.map(i=>`<button type="button" data-hero="${i.id}" aria-pressed="${i.id===t}"><img src="${e}hero-${i.id}.webp" alt="" width="160" height="160">${i.name}<small>${i.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${n||""}">${D0(n)}</div></div>`}var N0=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Kn=(n,e,t,i,s,r,a,o,l,c,f={})=>({id:n,name:e,role:t,cost:i,look:{head:s,skin:N0[r],hair:a,hairColor:o,iris:f.iris||"#4a2c17",girl:l,freckles:f.freckles},sk:{shot:c[0],dribble:c[1],pass:c[2],speed:c[3],save:c[4]}}),A2=[Kn("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Kn("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Kn("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Kn("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Kn("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Kn("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Kn("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Kn("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Kn("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Kn("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Kn("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Kn("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var Bt=(n,e,t,i,s,r,a,o,l,c,f,d,h={})=>({id:n,name:e,nick:t,role:i,tier:s,power:r,cost:0,look:{head:a,skin:o,hair:l,hairColor:c,iris:h.iris||"#4a2c17",girl:f,freckles:h.freckles,band:h.band,boots:h.boots},sk:{shot:d[0],dribble:d[1],pass:d[2],speed:d[3],save:d[4]}}),E2=[Bt("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),Bt("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),Bt("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),Bt("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),Bt("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),Bt("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),Bt("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),Bt("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),Bt("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),Bt("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),Bt("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),Bt("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),Bt("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),Bt("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),Bt("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),Bt("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),Bt("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),Bt("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),Bt("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),Bt("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];A2.push(...E2);var da=(n,e,t,i,s,r,a,o,l={})=>Kn(n,e,t,0,i,s,r,a,o,t==="Defender"?[1,2,3,3,1]:t==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],l),cE=[da("jo","Jo","Defender","max",1,"short","#3a2215",0),da("bea","Bea","Defender","zuri",3,"tail","#17100c",1),da("ali","Ali","Defender","kian",2,"side","#17100c",0),da("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),da("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),da("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var R2=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],ah=(n,e)=>{let t=R2[(e*5+n*3)%16];return{name:t[0],look:{head:t[1],skin:N0[t[2]],hair:t[3],hairColor:t[4],girl:t[5]}}};var dr=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var C2=(n,e)=>{let t=r=>[1,3,5].map(a=>parseInt(r.slice(a,a+2),16)),i=t(n),s=t(e);return Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])<120};var z0=(n,e)=>{let t=dr.length,i=0;for(;i++<t&&(e===n.kit||C2(dr[e].a,dr[n.kit].a));)e=(e+1)%t;return dr[e]};var Uu="../sound/",Dt=null,lh=null,Rs=null,ch=null,_i=null,Nu=null,pa=new Map,Uo=()=>Dt.currentTime,ba=Math.random,L2=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},I2=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},as=L2("kickademy.voice",!0),Ou=!0,Bu=!0;function B0(n,e){if(Dt!==n){Dt=n,lh=e,Rs=Dt.createGain(),Rs.gain.value=0,Rs.connect(lh),ch=Dt.createGain(),ch.gain.value=1.05,ch.connect(lh),F2(),Oo(),Cs();for(let t of["pointerup","keydown"])addEventListener(t,va,{passive:!0})}}var Oo=()=>Nu=Nu||fetch(Uu+"voice.json?v=5").then(n=>n.ok?n.json():Promise.reject()).then(n=>_i=n).catch(()=>{Nu=null,_i=null}),k2=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],G0="floodlights",ma=[],Lt=null,U0=null,Di="",hh=!1,Gu=.3,zo=1,xa=0,V0=!1,Rn="",H0=(n,e)=>{G0=n,Rn=e?n:"",e&&Dt&&Fi&&Fi!==n&&(clearTimeout(xa),Rs&&Rs.gain.setTargetAtTime(0,Uo(),.12),xa=setTimeout(Cs,hh?900:380))},D2="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function F2(){Lt=new Audio,Lt.preload="auto",Lt.src=D2,U0=Dt.createMediaElementSource(Lt),U0.connect(Rs),Lt.addEventListener("ended",()=>{Di&&(clearTimeout(xa),xa=setTimeout(Cs,Rn?60:1800))}),Lt.play().catch(()=>{})}var zu=()=>Ou&&!V0&&!document.hidden,va=()=>{zu()&&Lt&&Di&&Lt.paused&&!Lt.ended&&Lt.play().catch(()=>{})};async function Cs(){if(!Dt||hh||!zu())return;if(Rn&&Rn===Fi&&Di){Lt.currentTime=0,Ps(!0),va();return}hh=!0;let n=Rn;try{Rn?ma=[Rn]:Fi||(ma=[G0]),ma.length||(ma=k2.filter(s=>s!==Fi).sort(()=>ba()-.5));let e=ma[0],t=await fetch(Uu+e+".mp3?v=5");if(!t.ok)throw 0;let i=await t.blob();ma.shift(),Fi=e,Di&&URL.revokeObjectURL(Di),Di=URL.createObjectURL(new Blob([i],{type:"audio/mpeg"})),Lt.src=Di,Ps(!0),va()}catch{clearTimeout(xa),xa=setTimeout(Cs,2e4)}finally{hh=!1,Rn&&Rn!==n&&zu()&&Cs()}}var Fi="";function Ps(n){Rs&&Rs.gain.setTargetAtTime(Ou?Gu*zo:0,Uo(),n?.05:.4)}function Vu(n){Gu=n,Ps()}function W0(n){Ou=n,Ps(!0),Dt&&(n?Di&&!Lt.ended&&!(Rn&&Rn!==Fi)?va():Cs():Lt.pause())}function q0(n){Bu=n,Ps(!0),n||_a()}function X0(n){V0=n,Dt&&(n?Lt.pause():Di&&!Lt.ended&&!(Rn&&Rn!==Fi)?va():Cs())}document.addEventListener("visibilitychange",()=>{Lt&&(document.hidden?(Lt.pause(),_a()):Di&&!Lt.ended&&!(Rn&&Rn!==Fi)?va():Cs())});function Hu(n){let e=_i&&_i[n];if(!e||!Dt)return null;let t=pa.get(e);return t||(t=fetch(Uu+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>Dt.decodeAudioData(i,s,r))),pa.set(e,t),t.catch(()=>pa.delete(e)),pa.size>90&&pa.delete(pa.keys().next().value)),t}var ya=n=>!!(_i&&_i[n]);var j0=[],No=null,ga=-1,Fo=0,K0=0;function _a(){if(Fo++,No){try{No.stop()}catch{}No=null}ga=-1,zo=1,Ps()}async function Y0(n,e=2,t=1){if(!as||!Bu||!Dt||document.hidden)return!1;await Oo(),n=[].concat(n);for(let s of n)ya(s)||j0.push(s);if(n=n.filter(ya),!n.length||ga>=0&&e<=ga&&e<3)return!1;_a();let i=Fo;ga=e;try{for(let s of n){let r=await Hu(s);if(i!==Fo)return!1;if(r&&(zo=.42,Ps(),await new Promise(a=>{let o=Dt.createBufferSource(),l=Dt.createGain();l.gain.value=t,o.buffer=r,o.connect(l),l.connect(ch),o.onended=a,setTimeout(a,r.duration*1e3+400),No=o,o.start(),window.__snd&&window.__snd.said.push(s)}),i!==Fo))return!1}}catch{}return i===Fo&&(No=null,ga=-1,zo=1,Ps(),K0=Dt?Uo():0),!0}var N2={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},oh={};function O0(n){if(!_i)return null;let e=oh[n];if(!e||!e.length){e=[];for(let i=0;ya((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>ba()-.5),e.length>1&&e[0]===oh[n+"!"]&&e.push(e.shift()),oh[n]=e}if(!e.length)return null;let t=e.shift();return oh[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Ni(n,e=[]){let t=N2[n]||[2,1,0];if(!as||!Dt||!_i){Dt&&Oo();return}if(ba()>t[1]||t[0]<3&&Uo()-K0<t[2])return;let i=[O0(n),...[].concat(e).map(s=>s&&(ya(s)?s:O0(s)))].filter(Boolean);return Y0(i,t[0])}var J0=n=>Oo().then(()=>{if(!as)return;Object.keys(_i||{}).filter(t=>n.some(i=>t.startsWith("c."+i+".")||t.startsWith(i+"."))).slice(0,70).forEach((t,i)=>setTimeout(()=>Hu(t),i*60))});function z2(n,e,t,i){if(!n)return Ni("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],a=[];return e&&ya("n."+e+".0")&&ba()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&ba()<.6&&a.push("again"),ba()<.45&&a.push("emmagoal"),Ni({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function pr(n,e=1,t={}){if(!Dt||!Bu)return null;await Oo();try{let i=await Hu("x."+n);if(!i)return null;let s=Dt.createBufferSource(),r=Dt.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||lh),s.start(Uo()+(t.at||0)),{n:s,g:r}}catch{return null}}var Wu=n=>ya("x."+n),Z0=(n="")=>`<button type="button" data-a="vox" class="${n}" aria-pressed="${as}">Voices ${as?"on":"off"}</button>`;function U2(n){as=n,I2("kickademy.voice",n),n||_a()}document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(U2(!as),e.textContent="Voices "+(as?"on":"off"),e.setAttribute("aria-pressed",as))});var O2=()=>({song:Fi,playing:!!Lt&&!Lt.paused,time:Lt?Lt.currentTime:0,prio:ga,lvl:Gu,duck:zo,map:_i?Object.keys(_i).length:0});location.hash.startsWith("#test")&&(window.__snd={state:O2,say:Y0,call:Ni,goalCall:z2,said:[],get missing(){return[...new Set(j0)]}});var bt=null,Nn,Sa,mr,Q0=!0,fh,uh,qu=!1,Xu="menu",wa=()=>bt.currentTime;function dh(){if(!bt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{bt=new n}catch{return}Nn=bt.createGain(),Nn.gain.value=Q0?.8:0;let e=bt.createDynamicsCompressor();Nn.connect(e),e.connect(bt.destination),fh=bt.createBuffer(1,bt.sampleRate*3,bt.sampleRate);let t=fh.getChannelData(0),i=0;for(let r=0;r<t.length;r++){let a=Math.random()*2-1;i=.97*i+.03*a,t[r]=a*.35+i*3}let s=bt.createBufferSource();s.buffer=fh,s.loop=!0,mr=bt.createBiquadFilter(),mr.type="bandpass",mr.frequency.value=620,mr.Q.value=.6,Sa=bt.createGain(),Sa.gain.value=.05,s.connect(mr),mr.connect(Sa),Sa.connect(Nn),s.start(),Vu(ig[Xu]||.2),B0(bt,e),pr("crowd",1,{loop:!0,out:uh=bt.createGain()}).then(r=>{r&&(qu=!0,uh.connect(Nn),uh.gain.value=.05)})}bt.state==="suspended"&&bt.resume().catch(()=>{})}function ju(n){Q0=n,q0(n),Nn&&Nn.gain.setTargetAtTime(n?.8:0,wa(),.03)}function eg(n){X0(n),bt&&(n?bt.suspend():bt.resume()).catch(()=>{})}function tg(n){Sa&&(qu&&uh.gain.setTargetAtTime(.05+n*.55,wa(),.3),Sa.gain.setTargetAtTime((.035+n*.26)*(qu?.35:1),wa(),.25),mr.frequency.setTargetAtTime(560+n*500,wa(),.3))}function hn(n,e,t,i=1,s="bandpass",r,a=0){if(!bt)return;let o=bt.createBufferSource(),l=bt.createBiquadFilter(),c=bt.createGain(),f=wa()+a;o.buffer=fh,l.type=s,l.frequency.setValueAtTime(t,f),r&&l.frequency.exponentialRampToValueAtTime(r,f+n),l.Q.value=i,c.gain.setValueAtTime(0,f),c.gain.linearRampToValueAtTime(e,f+.004),c.gain.exponentialRampToValueAtTime(8e-4,f+n),o.connect(l),l.connect(c),c.connect(Nn),o.start(f,Math.random()*2),o.stop(f+n+.02)}function yn(n,e,t,i="sine",s,r=0){if(!bt)return;let a=bt.createOscillator(),o=bt.createGain(),l=wa()+r;a.type=i,a.frequency.setValueAtTime(n,l),s&&a.frequency.exponentialRampToValueAtTime(s,l+e),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(t,l+.005),o.gain.exponentialRampToValueAtTime(8e-4,l+e),a.connect(o),o.connect(Nn),a.start(l),a.stop(l+e+.02)}var ng={step(n){hn(.045,.035+.05*n,620,.9,"bandpass",300)},clap(){for(let n=0;n<3;n++)for(let e=0;e<5;e++)hn(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][n]+e*.008)},chant(){for(let n=0;n<3;n++){for(let e of[0,.45,.9,1.125,1.35])pr("claps",.5,{at:n*1.8+e,out:Nn});pr("hey",.55,{at:n*1.8+1.35,out:Nn})}},call(){Math.random()<.22&&pr("pal"+(Math.random()*8|0),.5,{out:Nn})},kick(n=.7){yn(150,.13,.75*n+.2,"sine",48),hn(.06,.5*n+.15,1900,.8)},pass(){yn(170,.08,.4,"sine",70),hn(.04,.25,1500)},tap(){yn(190,.05,.13,"sine",110)},bounce(n=4){yn(125,.09,Math.min(.4,n*.06),"sine",60),hn(.03,Math.min(.2,n*.03),900)},wall(n=8){let e=Math.min(.6,n*.045);yn(92,.16,e,"triangle",58),hn(.12,e*.7,380,.8)},fence(n=6){let e=Math.min(.35,n*.04);hn(.5,e,3600,3),hn(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){yn(830,.7,.4,"triangle"),yn(1370,.5,.22),hn(.05,.5,2500)},net(){hn(.42,.5,2600,.7,"bandpass",900)},save(){hn(.1,.6,700,.8),yn(210,.1,.4,"sine",90)},tackle(){hn(.22,.32,1200,.6,"bandpass",500)},skill(){hn(.18,.2,1800,1.2,"bandpass",4200)},dive(){hn(.25,.2,900,.7,"bandpass",300)},whistle(n=1){for(let e=0;e<n;e++)yn(2350,e===n-1&&n>1?.55:.22,.16,"square",2290,e*.3),yn(2480,e===n-1&&n>1?.55:.22,.12,"square",2410,e*.3)},goal(){let n=Wu("roar");n&&pr("roar",1,{out:Nn}),hn(2.8,n?.2:.75,760,.5,"bandpass",620),hn(2.2,n?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Wu("ooh")){pr("ooh",.6,{out:Nn});return}hn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((n,e)=>yn(n,.28,.22,"triangle",n,.12*e))},lose(){[440,392,330].forEach((n,e)=>yn(n,.35,.16,"triangle",n,.18*e))},ui(){yn(620,.06,.16,"triangle",900)},tick(){yn(1100,.05,.14,"square")}},ig={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function ph(n){n!==Xu&&(Xu=n,Vu(ig[n]||.2))}function Ku(n){W0(n)}var Yu=n=>{let e=[392,494,587,784][n];yn(e,.32,.22,"triangle",e,0),yn(e*2,.2,.06,"sine",e*2,0)};H0("cage");var Tt=ng,{ss:Ns,sat:sn,mix:Kt}=fu,{sin:Cn,cos:bE,abs:Ju,min:br,max:yr,PI:fn,hypot:H2,atan2:xE,exp:os}=Math,[We,Is]=Hm("runner",{v:1,best:0,bestDay:0,day:"",kit:0,number:10,sound:!0,music:!0,learned:0,runs:0}),Go="",xr=Vm(n=>{Go=n;let e=rt("#board");e&&(e.textContent=n)}),Zu=()=>{let n=new Date;return n.getFullYear()*1e4+(n.getMonth()+1)*100+n.getDate()};We.day!==Zu()&&(We.day=Zu(),We.bestDay=0);var It=Ym({key:"runner",blobs:24}),{scene:Ds,cam:vE,ball:W2,trail:ed,sparks:$u,C:Ca}=It,un=null,Mt=null,zi=null,Fs,Ui,H=null,nt="load",Oi=0,Ye=null,vr=[],Aa=0,Vo=0,bh=-1,xh=0,sg=0,Qu=!1,Bi=[{k:"low",a:["up"],n:"Jump",b:"Swipe up",t:"Jump over fences and sliding defenders.",f:"Swipe up when you are close."},{k:"legs",a:["down"],n:"Nutmeg",b:"Swipe down",t:"His legs are open. Push the ball through!",f:"Swipe down just before the defender."},{k:"man",a:["left","right"],n:"Go round",b:"Swipe sideways",t:"Run round a defender, a van or a stall.",f:"Swipe sideways a bit earlier."},{k:"man",a:["trick"],n:"Trick",b:"Tap Trick",t:"No space? Dribble right past the defender.",f:"Tap Trick when the button turns yellow."},{k:"wall",a:["pass"],n:"Pass",b:"Tap Pass",t:"Three defenders! Pass to your friend, run through and get the ball back.",f:"Tap Pass when the button turns yellow."},{k:"goal",a:["shoot"],n:"Shoot",b:"Tap Shoot",t:"Run where you see a green ring. Then shoot!",f:"Go to a green ring, then tap Shoot."}],lg=["trick","pass","shoot"],q2=()=>{let n=Fu(),e=dr[We.kit];return{...n.look,...e,band:n.look.hair==="tail"?e.b:null,number:We.number,name:n.name,boots:"#ffe600"}};function mh(){Ye&&(Ds.remove(Ye.pl.group),Ye.pl.mat.dispose()),Ye={pl:new la(q2()),pose:Dn(),b:Dn(),yaw:0},Ds.add(Ye.pl.group),X2()}var rg=(n,e,t)=>{let i={pl:new la({...n.look,...e,band:n.look.hair==="tail"?e.b:null,number:t,name:n.name,boots:"#f4f7fb"}),pose:Dn(),b:Dn(),ph:0};return i.pl.group.visible=!1,Ds.add(i.pl.group),i};function X2(){for(let n of[un,Mt])n&&(Ds.remove(n.pl.group),n.pl.mat.dispose());un=rg(ah(5,3),dr[We.kit],8),Mt=rg(ah(4,7),{a:"#b6ff2e",b:"#1b2250",shorts:"#1b2250",socks:"#b6ff2e",style:"plain"},1),It.players=[Ye,un,Mt,...vr]}function j2(){vr=Array.from({length:10},(n,e)=>{let t=ah(2,e),i=z0(We,(e*3+2)%8),s={pl:new la({...t.look,...i,band:t.look.hair==="tail"?i.b:null,number:e+2,name:t.name,boots:"#f4f7fb"}),pose:Dn(),o:null,i:e};return s.pl.group.visible=!1,Ds.add(s.pl.group),s})}var Ls=null,Ho=(n,e)=>{if(nt!=="run"||!H||Si)return;let t=ve&&Bi[ve.i];if(ve&&!e){if(ve.rep===0&&!ve.fin)return;let s=Yt?Yt.a:t?[...t.a,...t.k==="goal"?["left","right"]:[]]:null;if(s&&!s.includes(n)){Tt.tick();let r=rt("#teach");r.classList.remove("no"),r.offsetWidth,r.classList.add("no");return}}(lg.includes(n)?H.press(n):H.swipe(n))&&(n==="up"?Tt.kick(.35):n==="down"||n==="pass"?Tt.pass():n==="shoot"?Tt.kick(1):Tt.skill(),(n==="shoot"||n==="pass")&&(zi={style:n==="shoot"?"laces":"pass",t:n==="shoot"?.12:.06}),ve&&(t&&t.a.includes(n)&&(ve.did=!0),Yt&&vh()))};function K2(){let n=rt("#c");n.addEventListener("pointerdown",e=>{n.setPointerCapture(e.pointerId),Ls={x:e.clientX,y:e.clientY,id:e.pointerId,go:!1}}),n.addEventListener("pointermove",e=>{if(!Ls||e.pointerId!==Ls.id||Ls.go)return;let t=e.clientX-Ls.x,i=e.clientY-Ls.y;H2(t,i)<24||(Ls.go=!0,Ho(Ju(t)>Ju(i)?t<0?"left":"right":i<0?"up":"down"))});for(let e of["pointerup","pointercancel"])n.addEventListener(e,()=>{Ls=null});for(let e of document.querySelectorAll("#act button"))e.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),dh(),Ho(e.dataset.k)});addEventListener("keydown",e=>{if(e.repeat)return;let t={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",Space:"up",ArrowDown:"down",KeyS:"down",KeyJ:"trick",KeyK:"pass",KeyL:"shoot"}[e.code];t&&nt==="run"&&(e.preventDefault(),Ho(t)),e.code==="Escape"&&Wo()})}var Yt=null,ve=null,Y2='<svg viewBox="0 0 64 76" width="70" height="83"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4"/></svg>';function Ra(n,e,t,i=""){let s=rt("#teach");s.className="btn "+i,s.innerHTML=`<em>${n}</em><b>${e}</b>${t?`<span>${t}</span>`:""}`,s.hidden=!1}function td(n){let e=rt("#hand");if(e.hidden=!n,!n)return;let t=lg.includes(n)&&document.querySelector(`#act [data-k=${n}]`);if(e.className=t?"tap":n,e.innerHTML=Y2,t){let i=t.getBoundingClientRect();e.style.left=i.left+i.width*.62+"px",e.style.top=i.top+i.height*.5+"px"}else e.style.left="50%",e.style.top="66%"}function J2(n,e,t){Yt={a:n,demo:t,t:0,k:e},td(e),_r()}function vh(){Yt=null,td(""),_r()}function cg(n,e,t){let i=9e3+ve.id++*3,s=H.track;return n.k==="wall"?s.wall(e,i,ve.id%2?1:-1):n.k==="goal"?s.net(e,t?H.lane:H.lane?0:1,!1,0):{z:e,q:[0,1,2].map(r=>n.a[0]==="left"&&r-1!==H.lane?null:{k:n.k,l:r-1,z:e,done:!1,id:i+(n.k==="low"?r%2:r)}),coins:[],passed:!1}}var hg=n=>H.track.rows.splice(H.track.rows.length-1,0,n);function nd(){ve={i:0,rep:0,id:0,wait:.7,row:null,did:!1,hit:!1,miss:0,fin:!1},fg(),H.pace=7.8,H.track.fill=()=>{},H.track.rows=[{z:1e9,q:[],coins:[],passed:!1}],xr.where("Training"),Ra("Training","Six moves","Watch each move first. Then it\u2019s your turn. You can\u2019t lose here."),_r()}var Z2=["Watch","Your turn","Now without help"];function $2(){let n=Bi[ve.i];ve.did=ve.hit=ve.froze=!1,ve.row=cg(n,H.z+(n.k==="goal"?32:n.k==="wall"?25:18),ve.rep>0&&n.k==="goal"&&ve.rep===2),hg(ve.row),Ra(Z2[ve.rep],ve.rep===2?n.n:n.b,ve.rep===2?n.f:n.t,"r"+ve.rep),_r()}function Q2(n){if(H.lives=2,ve.wait>0){ve.wait-=n,ve.wait<=0&&(ve.fin?eS():$2());return}if(Yt){if(Yt.demo&&(Yt.t+=n)>1.15){let a=Yt.k;Yt.demo=!1,Ho(a,!0),Yt&&vh()}return}if(ve.fin){H.z>ve.row.z+4&&!H.away&&tS();return}let e=Bi[ve.i],t=ve.row,i=H.can(),s=e.a[0],r=H.v||8;if(ve.rep<2&&!ve.froze&&!ve.did){let a=!1;if(s==="trick")a=i.trick&&t.z-H.z<r*.42;else if(s==="pass")a=i.pass&&t.z-H.z<r*.95;else if(s==="shoot")a=i.shoot&&t.z-H.z<r*1.2;else{let o=H.ahead(H.lane,r*(s==="left"?.5:s==="down"?.38:.46));a=o&&o.k===e.k}if(a){ve.froze=!0;let o=s==="left"?H.lane===1?"right":"left":s;J2(s==="left"?H.lane===1?["right"]:H.lane===-1?["left"]:e.a:e.a,o,ve.rep===0)}}if(H.z>t.z+(e.k==="wall"?2.5:1.3)&&!H.away){let a=!ve.hit&&(t.goal?t.goal.shot&&t.goal.ok:ve.did);ve.wait=a?.75:1,a?(ve.miss=0,ve.rep===2?(ve.rep=0,ve.i++,Tt.win(),It.confetti(H.x,H.z+7,50),ve.i<Bi.length?Ra("Well done!","Next: "+Bi[ve.i].n,"","ok"):(ve.fin=!0,ve.wait=1.6,Ra("Well done!","Now all together","A short street with a bit of everything.","ok"))):(ve.rep++,ve.rep===2&&Ra("Good!","One more time","","ok"))):(ve.miss++,ve.rep===2&&ve.miss>1&&(ve.rep=1,ve.miss=0),Ra("Almost!","Try again",e.f,"no2"),Tt.ooh()),_r()}}function eS(){let n=H.z+24;for(let e of[0,3,4,1,5]){let t=Bi[e];hg(ve.row=t.k==="goal"?H.track.net(n+8,1,!1,0):cg(t,n)),n+=t.k==="wall"?30:22}rt("#teach").hidden=!0,ve.i=Bi.length,_r()}function tS(){We.trained=!0,Is();let n=ve;ve=null,vh(),rt("#teach").hidden=!0,nt="end",yh(),Tt.win(),Ni("win"),It.confetti(H.x,H.z+6,140),xr.where("Training done"),Pa(`<h2 class="win">You\u2019re ready!</h2><p>You know all six moves. Watch the buttons: yellow means now.</p><ul class="six">${Bi.map(e=>`<li>${e.n}</li>`).join("")}</ul><button class="big" data-a="play">Start running</button><div class="row"><button data-a="train">Train again</button><button data-a="menu">Menu</button></div>`)}function gh(){if(!We.trained)return nd();ve=null,fg()}function fg(){H=new Zc(Zu(),Du()),vh(),zi=null,zi=null,Yt=null,rt("#teach").hidden=!0,Fs.reset(),bh=-1,nt="run",Vo=0,Aa=0,Qu=!1,Ca.snap=!0,ed.clear(),rt("#menu").hidden=!0,Pa(""),yh(),ph("hot"),ve||xr.where("Running"),J0(["skill","miss","lose","emma","x"]),W2.visible=!0;for(let n of vr)n.o=null,n.pl.group.visible=!1}function gr(n,e="",t=""){let i=rt("#pop");i.innerHTML=`<b>${n}</b>${e?`<span>${e}</span>`:""}`,i.className=t,i.offsetWidth,i.classList.add("go")}function nS(){for(let n of H.events)switch(n.type){case"trick":Tt.win&&(n.mult>1?Yu(br(3,n.mult-1)):Yu(0)),n.kind==="step"||n.kind==="spin"?Ye.sp={k:n.kind,t:0,d:H.dir}:["feint","flick","rainbow"].includes(n.kind)&&(Ye.sp={k:n.kind,t:0,d:H.dir}),gr(n.name,"+"+n.p+(n.mult>1?" \xB7 \xD7"+n.mult:""),"t"),(H.combo%4===0||n.kind==="spin"||n.kind==="nut")&&Ni("skill"),$u.emit(0,0,0,12,()=>({x:H.x,y:.3+Math.random()*.8,z:H.z,vx:(Math.random()-.5)*3,vy:Math.random()*2.4,vz:H.v*.6,g:3,d:1.5,l:.6,s:.1,c:["#ffd23f","#b6ff2e","#19e0ff"][Math.random()*3|0]}));break;case"show":Ye.sp={k:"step",t:0,d:H.dir};break;case"no":Tt.tick(),gr(n.k==="pass"?"WAIT FOR A FRIEND":"WAIT FOR A GOAL","","sm");break;case"goal":Tt.goal?Tt.goal():Tt.win(),Ni("goal"),gr("GOAL!","+"+n.p+(H.mult>1?" \xB7 \xD7"+H.mult:""),"t"),Ca.shake=.12,It.confetti(n.x,n.z-1,70);break;case"saved":Tt.save?Tt.save():Tt.ooh(),Ni("save"),gr("SAVED!","Shoot where the keeper isn\u2019t","bad");break;case"late":gr("NO SHOT","Tap Shoot before the goal","sm");break;case"coin":Tt.tick(),$u.emit(0,0,0,5,()=>({x:n.x,y:n.y,z:n.z,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,vz:H.v*.7,g:4,d:1,l:.4,s:.09,c:"#ffe27a"}));break;case"land":Tt.step(1),It.dust(H.x,H.z,6);break;case"hit":Tt.tackle(),Tt.ooh(),Ca.shake=.35,It.dust(H.x,H.z,16),Ye.fall=.001,ve&&(ve.hit=!0);try{navigator.vibrate&&navigator.vibrate(60)}catch{}!H.over&&!ve&&gr("OUCH!","One more chance","bad");break;case"life":Tt.win(),gr("EXTRA BALL","Clean for 400 metres","t");break;case"end":xh=0,nt="fall",Ni("miss"),ph("end");break}H.events.length=0}function iS(){nt="end";let n=Math.floor(H.z),e=H.score,t=e>We.best,i=e>We.bestDay;We.best=yr(We.best,e),We.bestDay=yr(We.bestDay,e),We.runs++,Is();let s=n>=500;s&&xr.on&&!Qu?(Qu=!0,Go="Saving board points\u2026",xr.award("")):Go=s?"":xr.on?`Run ${500-n} m farther for board points.`:"",t?(Tt.win(),Ni("emma")):Tt.lose(),Pa(`<h2 class="${t?"win":""}">${t?"New record!":i?"Best run today!":"Good run!"}</h2><div class="fin"><b>${e}</b><span>points</span></div><dl><div><dt>Distance</dt><dd>${n} m</dd></div><div><dt>Tricks</dt><dd>${H.tricks}</dd></div><div><dt>Goals</dt><dd>${H.goals}</dd></div><div><dt>Best</dt><dd>${We.best}</dd></div></dl>${Go?`<p id="board" role="status">${Go}</p>`:""}<div class="row"><button data-a="menu">Menu</button><button class="big" data-a="play">Run again</button></div>`),yh()}var Ma=new z,Ta=new z,ag=new Ge,yE=new cn,sS=new cn,rS=new z,aS=new z(1,1,1),oS=new z(0,1,0);function lS(n){let e=Ye.pose,t=Ye.b,i=nt==="run"?H.v:0;Aa=(Aa+Kc(yr(i,.01))*n*(i>.2?1:0))%1,i>.3?jc(t,br(i,9.5),sn(0),1,Aa,{}):Xn(t,Oi,0,.1);let s=0,r=0,a=H?H.z:0,o=H?H.x:0;if(H&&H.y>0){let h=H.jump/.78,u=Cn(fn*sn(h));r=H.y*.78,t[C.L+3]=Kt(t[C.L+3],.9,u),t[C.R+3]=Kt(t[C.R+3],.6,u),t[C.L+1]+=.3*u,t[C.R+1]+=.22*u,t[C.L+2]+=.26*u,t[C.R+2]-=.1*u,t[C.AL+1]=Kt(t[C.AL+1],1,u),t[C.AR+1]=Kt(t[C.AR+1],1,u),t[C.cpitch]+=.18*u}if(H&&H.nut>=0&&nt==="run"&&Yc(t,{foot:-1,bx:-.05,bz:.55},H.nut*.8),H&&nt==="run"&&H.past){let h=(H.past.z-a)/yr(2,H.v*.2);h<-2.5?H.past=null:o+=H.past.d*1.12*os(-h*h)*(H.lane&&H.past.d===-H.lane?1:.95)}if(zi){zi.t+=n;let h=Ye.q||(Ye.q=Dn());h.set(t),au(h,{style:zi.style,foot:-1,pow:1,dir:0,bx:-.24,bz:.34,h:.3},zi.t);let u=Cn(fn*sn(zi.t/.5));rr(t,t,h,sn(u*1.5)),zi.t>.5&&(zi=null)}if(Ye.sp){let h=Ye.sp;if(h.t+=n,h.k==="feint"){let u=Cn(fn*2*sn(h.t/.46));t[C.croll]+=.42*u*h.d,t[C.px]+=.1*u*h.d,t[C.cyaw]+=.3*u*h.d,t[C.py]-=.07}else if(h.k==="flick")Yc(t,{foot:-1,bx:-.05+h.d*.25,bz:.5},h.t),t[C.croll]-=.2*h.d*Cn(fn*sn(h.t/.46));else if(h.k==="rainbow"){let u=Cn(fn*sn(h.t/.4));t[C.R+2]-=.3*u,t[C.R+1]+=.35*u,t[C.cpitch]+=.2*u}else h.k==="spin"?(s=-h.d*Ns(0,.46,h.t)*fn*2,t[C.py]-=.06):hu(t,br(.42,h.t),h.d);h.t>.48&&(Ye.sp=null)}if(H&&nt==="run"){let h=H.lane*2.35-H.x;t[C.croll]-=h*.12,s+=h*.1}if(Ye.fall){Ye.fall+=n;let h=Ye.fall;if(nt==="fall"){let u=Ns(.04,.34,h);t[C.rpitch]=1.42*u,r+=.12*u,t[C.AL]=Kt(t[C.AL],2.1,u),t[C.AR]=Kt(t[C.AR],2.2,u),t[C.hpitch]-=.4*u}else cu(t,h),h>.75&&(Ye.fall=0)}t[C.ry]=r,rr(e,e,t,1-os(-n*(H&&(H.y>0||Ye.sp)?40:26))),Ye.pl.set(e,o,a,s),Ye.pl.face(0,n);let l=Ye.pl.mat.userData.u;if(l.smile.value+=((nt==="fall"?0:.35)-l.smile.value)*br(1,n*6),Ye.pl.group.visible=!(H&&H.safe>0&&H.safe<1.5&&(Oi*14|0)%2&&nt==="run"),nt==="menu"){let h=Oi*1.5%1,u=.42+4*h*(1-h)*.5;It.roll(o+.12,u,a+.34);return}let c=a+.62+.16*Cn(Aa*fn*4),f=.115,d=o-.34+(Ye.sp?Cn(Ye.sp.t*13)*.34:.05*Cn(Aa*fn*2));if(H.y>0&&(f=.115+H.y*.95,c=a+.42),H.nut>=0){let h=H.nut/.62;c=a+.62+2.3*Cn(fn*sn(h*.9+.05)),d=o-.34*(1-Cn(fn*sn(h)))}if(Ye.sp&&Ye.sp.k==="rainbow"){let h=sn(Ye.sp.t/.48);f=.115+2.5*4*h*(1-h),c=a+.62+1.6*Cn(fn*h)}if(Ye.sp&&Ye.sp.k==="flick"&&(d+=Ye.sp.d*.5*Cn(fn*2*sn(Ye.sp.t/.46))),nt==="run"&&H.away&&([d,f,c]=cS(H.away,d,f,c)),nt==="fall"){let h=xh;f=.115+Ju(Cn(h*5))*.5*os(-h*1.6),c=a+.6+h*3.2*os(-h*.3),d=sg+h*1.2}else sg=d;It.roll(d,f,c),ed.push(d,f,c,nt==="run"&&(H.v>11||H.mult>1)?sn((H.v-9)/8)+(H.mult>1?.25:0):0)}var Bo=[0,0,0];function cS(n,e,t,i){if(n.k==="pass"){let f=n.w.wall.side,d=un.pl.group.position.x-f*.3,h=un.pl.group.position.z+.6;if(n.r>=0){let m=Ns(0,.3,n.r);return[Kt(d,e,m),.115,Kt(h,i,m)]}let u=sn((n.t-.05)/.3);return[Kt(e,d,u),.115,Kt(i,h,u)]}let s=n.w.goal,r=!s.ok,a=s.lane*2.35*(r?1:1.03),o=r?1.15:1.35,l=sn((n.t-.06)/(n.T-.06));if(n.r>=0){let f=Ns(0,.3,n.r);return[Kt(Bo[0],e,f),Kt(Bo[1],t,f),Kt(Bo[2],i,f)]}if(l<1)return Bo=[Kt(n.x-.34,a,l),Kt(.115,o,l)+.5*l*(1-l),Kt(n.z+.7,n.w.z-(r?.5:0),l)];let c=n.t-n.T;return Bo=r?[a,Kt(1.15,.9,sn(c*3)),n.w.z-.55]:[a,yr(.115,o-4.9*c*c),n.w.z+br(1.2,c*9)]}function hS(n){if(!H||nt!=="run"){if(nt==="menu"||!H){un.pl.group.visible=Mt.pl.group.visible=!1;for(let s of Ui.goals)s.g.visible=!1}return}let e=H.track.rows.find(s=>s.wall&&s.z-H.z>-16&&s.z-H.z<60);if(un.pl.group.visible=!!e,e){let s=e.z-H.z,r=e.wall.side,a=un.b,o=s<36&&s>-3,l=s>31?6.5+(s-31):s>-2?6.5:6.5+(s+2)*.75,c=H.z+l;o||s<=-3?(un.ph=(un.ph+Kc(yr(3,H.v*(s<-3?.3:1)))*n)%1,jc(a,br(9,H.v*(s<-3?.3:1)),0,1,un.ph,{})):Xn(a,Oi,2,.2),s<34&&!e.wall.beat&&(a[r>0?C.AR:C.AL]=-2.7,a[C.hyaw]=0),rr(un.pose,un.pose,a,1-os(-n*22)),un.pl.set(un.pose,r*3.35,c,o||s<=-3?0:fn),un.pl.face(0,n),un.pl.mat.userData.u.smile.value=.6}let t=H.track.rows.filter(s=>s.goal&&s.z-H.z>-6&&s.z-H.z<120).slice(0,2);Ui.goals.forEach((s,r)=>{let a=t[r];if(s.g.visible=!!a,!a)return;s.g.position.z=a.z,s.sign.visible=!a.goal.shot;let o=a.z-H.z,l=Ns(9,3.5,o),c=H.keeper(a);s.back.scale.y=1-.97*l,s.rings.forEach((f,d)=>{f.visible=!a.goal.shot&&d-1!==c&&o<70,f.scale.setScalar(1+.08*Cn(Oi*7+d))})});let i=t[0];if(Mt.pl.group.visible=!!i&&i.z-H.z<75,Mt.pl.group.visible){let s=i.goal,r=Mt.b,a=H.keeper(i)*2.35,o=i.z-H.z;if(Mt.w!==i&&(Mt.w=i,Mt.x=a,Mt.t=0),s.shot){Mt.t+=n;let l=s.ok?Math.sign(s.lane-s.kl):0;ou(r,{dir:-l,high:.7},br(Mt.t+.06,1.1)),Mt.x=Kt(Mt.x,a+l*.25+(s.ok?0:Ns(.7,1.1,Mt.t)*1.4*(s.lane>0?-1:1)),1-os(-n*6))}else Mt.x=Kt(Mt.x,a+(o<5&&H.keeper(i)===H.lane?a>0?-1.6:1.6:0),1-os(-n*7)),Xn(r,Oi,1,.8),r[C.AL+1]=1.1,r[C.AR+1]=1.1;rr(Mt.pose,Mt.pose,r,1-os(-n*24)),Mt.pl.set(Mt.pose,Mt.x,i.z-.55,fn),Mt.pl.face(0,n)}}function fS(n){let e={low:0,low2:0,van:0,stall:0},t=0,i=new Set;if(H)for(let s of H.track.rows){let r=s.z-H.z;if(r>125)break;for(let a of s.coins)!a.got&&a.z>H.z-3&&t<90&&(ag.compose(rS.set(a.l*2.35,.5+a.y,a.z),sS.setFromAxisAngle(oS,Oi*3+a.z),aS),Ui.coins.setMatrixAt(t++,ag));for(let a of s.q)if(a){if(a.k==="low"){let o=a.id%2?"low":"low2",l=Ui[o][e[o]++];l&&(l.visible=!0,l.position.set(a.l*2.35,0,a.z))}else if(a.k==="tall"){let o=a.id%2?"van":"stall",l=Ui[o][e[o]++];l&&(l.visible=!0,l.position.set(a.l*2.35,0,a.z))}else if(r<72&&r>-9){let o=vr.find(l=>l.o===a);o||(o=vr.find(l=>!l.o||l.o.z<H.z-9),o&&(o.o=a,o.t=0,o.at=null)),o&&i.add(o)}}}for(let s in e)for(let r=e[s];r<Ui[s].length;r++)Ui[s][r].visible=!1;Ui.coins.count=t,Ui.coins.instanceMatrix.needsUpdate=!0;for(let s of vr){let r=s.o&&i.has(s);if(s.pl.group.visible=!!r,!r){s.o=null;continue}s.t+=n;let a=s.o,o=(Ye.b===s.pose,s.pose),l=s.b||(s.b=Dn()),c=a.z-(H?H.z:0),f=yr(6,H.v),d=a.l*2.35,h=fn,u=0;if(Xn(l,Oi+s.i,s.i,.3),a.k==="wall"){let m=H.track.rows.find(p=>p.q.includes(a)),x=m?m.wall.side:1,g=a.beat?Ns(0,.45,s.bt=(s.bt||0)+n):s.bt=0;l[C.AL+1]=1.15,l[C.AR+1]=1.15,l[C.py]-=.07,d+=x*1.18*g,h=fn-x*.9*g,l[C.cpitch]+=.25*g}else if(a.fool){let m=sn((f*.5-c)/5);d+=a.fool*.75*m,l[C.croll]+=a.fool*-.35*m,l[C.cpitch]+=.4*m,l[C.py]-=.08}else if(a.k==="legs")l[C.L]=.34,l[C.R]=-.34,l[C.py]-=.13,l[C.AL+1]=.9,l[C.AR+1]=.9,l[C.hpitch]+=.18,a.ok&&(l[C.hpitch]+=.5,l[C.cpitch]+=.35);else if(a.k==="slide"){let m=Ns(f*1,f*.35,c);d=a.l*2.35+(1-m)*(a.l>0?-1:1)*1.7,c<f*1.1&&(lu(l,{foot:1},.12+.36*m),h=fn+(a.l>0?1:-1)*.7*(1-m))}else if(l[C.AL+1]=.8,l[C.AR+1]=.8,l[C.py]-=.08,a.beat){let m=sn((f*.5-c)/6);l[C.cpitch]+=.5*m,d+=H.dir*.35*m}rr(o,o,l,s.t<.05?1:1-os(-n*16)),s.pl.set(o,d,a.z,h),s.pl.face(0,n)}}function uS(n){let e=Gm(),t=H?H.x:0,i=H?H.z:0;if(nt==="menu"){Ma.set((e?0:-2.2)+.3*Cn(Oi*.3),1.7,i-(e?-5.2:-4.6)),Ta.set(e?0:-2.2,e?.35:1,i),It.camera(n,{p:Ma,t:Ta,f:e?50:38,k:4});return}if(nt==="fall"||nt==="end"){Ma.set(t+2.2,1.9,i-4.6),Ta.set(t,.6,i+1),It.camera(n,{p:Ma,t:Ta,f:e?58:44,k:3});return}let s=sn((H.v-8)/9);Ma.set(t*.62-.25,(e?4.2:3.5)+H.y*.18,i-(e?5.6:4.9)-s*.6),Ta.set(t*.55,e?.7:1,i+7.5),Ca.p.z+=H.v*n,Ca.t.z+=H.v*n,It.camera(n,{p:Ma,t:Ta,f:(e?64:54)+s*9,k:9})}var og="",dS={low:"Swipe up",slide:"Swipe up",legs:"Swipe down",man:"Swipe sideways or Trick",tall:"Swipe sideways"},_r=()=>{if(!H)return;let n=H.can(),e=!!ve;rt("#hud").classList.toggle("tr",e),e?(rt("#sc").textContent=ve.fin?"All together":Bi[ve.i].n,rt("#d").textContent=ve.fin?"":`${ve.i+1} of 6`,rt("#mu").textContent=""):(rt("#sc").textContent=H.score,rt("#d").textContent=Math.floor(H.z)+" m",rt("#mu").textContent=H.mult>1?"\xD7"+H.mult:"");for(let a of document.querySelectorAll("#act button")){let o=a.dataset.k,l=Bi.findIndex(c=>c.a.includes(o));a.hidden=e&&l>ve.i,a.classList.toggle("on",Yt?Yt.a.includes(o):!!n[o])}let t="<i></i>".repeat(H.lives)+'<i class="no"></i>'.repeat(2-H.lives);t!==og&&(og=t,rt("#lf").innerHTML=t);let i=!e&&We.runs<6&&H.jump<0&&H.nut<0&&H.ahead(H.lane,H.v*.8),s=n.shoot?H.keeper(n.shoot)===H.lane?"Find a green ring":"Shoot!":n.pass?"Pass!":i&&!i.ok&&!i.beat&&dS[i.k]||"",r=rt("#hint");r.textContent!==s&&(r.textContent=s)};function ug(n){if(Oi+=n,nt==="run"&&!Si){Vo+=n*(Yt?.012:1);let t=0;for(;Vo>=1/120&&t++<10;)H.step(1/120),Vo-=1/120;if(t>10&&(Vo=0),H.events.length&&nS(),ve&&(Q2(n),nt!=="run"))return;let i=Fs.zoneOf(H.z);i!==bh&&(bh=i,ve||pS()),_r()}else nt==="fall"&&(xh+=n,xh>1.5&&iS());Fs.update(Si?0:n,H?H.z:0),Si||(fS(n),hS(Yt?n*.05:n),lS(Yt?n*.05:n)),$u.update(n),tg(0),uS(Si?0:n),It.detail(),It.shadows()}function pS(){let n=rt("#where");n.textContent=sh[bh][0],n.classList.remove("go"),n.offsetWidth,n.classList.add("go")}var Si=!1;function Wo(){nt==="run"&&(Si=!0,Pa(ve?'<h2>Paused</h2><p>You are in training.</p><button class="big" data-a="go">Keep training</button><div class="row"><button data-a="train">Start again</button><button data-a="skip">Skip training</button></div><div class="row"><button data-a="menu">Menu</button></div>':`<h2>Paused</h2><ul class="how"><li><b>Swipe</b> up to jump, down for a nutmeg, sideways to go round</li><li><b>Trick</b> dribbles past a defender</li><li><b>Pass</b> beats a wall of three</li><li><b>Shoot</b> at a green ring</li></ul><button class="big" data-a="go">Keep running</button><div class="row"><button data-a="play">Start again</button><button data-a="menu">Menu</button></div><div class="row"><button data-a="mus">${We.music?"Music: on":"Music: off"}</button><button data-a="snd">${We.sound?"Sound: on":"Sound: off"}</button>${Z0()}</div>`))}function Pa(n){let e=rt("#sheet");e.hidden=!n,e.innerHTML=n?`<div class="card">${n}</div>`:"",n&&setTimeout(()=>{let t=e.querySelector(".big");t&&t.focus({preventScroll:!0})},60)}var yh=()=>{rt("#hud").hidden=nt!=="run",rt("#hand").hidden=rt("#hand").hidden||nt!=="run"},dg=!1;function pg(){_a(),nt="menu",Si=!1,H=null,ve=null,Yt=null,td(""),rt("#teach").hidden=!0;for(let n of vr)n.o=null,n.pl.group.visible=!1;Ye.fall=0,Ye.sp=null,Fs.reset(),Pa(""),yh(),ed.clear(),Ca.snap=!0,Ea(),ph("menu"),xr.where("Menu")}function Ea(){let n=rt("#menu");n.hidden=!1,n.innerHTML=`<header><h1><small>KICKADEMY</small>SKILL <em>RUNNER</em></h1><span class="ics"><button class="ic ${We.music?"":"off"}" data-a="mus" aria-label="Music ${We.music?"on":"off"}">${mu.music}</button><button class="ic ${We.sound?"":"off"}" data-a="snd" aria-label="Sound ${We.sound?"on":"off"}">${mu.sound}</button></span></header><div class="sp"></div>`+(dg?`<section class="room">${F0(void 0,"../street-3v3/")}<div class="row"><button data-a="kit" class="alt">Kit</button><button data-a="num" class="alt">Number ${We.number}</button><button data-a="done" class="big">Done</button></div></section>`:`<section class="story"><p>Dribble, pass and shoot your way through Toronto. Today\u2019s street is the same for everybody.</p><div class="bests"><div><b>${We.bestDay}</b><span>Today</span></div><div><b>${We.best}</b><span>Best ever</span></div></div><div class="row"><button data-a="room" class="alt">${Fu().name}</button><button data-a="play" class="big">${We.trained?"Run":"Learn to play"}</button></div>${We.trained?'<button data-a="train" class="txt">Training: learn the six moves</button>':""}</section>`)}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;let t=e.dataset.a;if(dh(),Tt.ui(),e.dataset.hero&&(I0(e.dataset.hero),mh(),Ea()),e.id==="back")return Wo();t==="play"&&(Si=!1,gh()),t==="train"&&(Si=!1,nd()),t==="skip"&&(Si=!1,We.trained=!0,Is(),gh()),e.id==="skip"&&(We.trained=!0,Is(),gh()),t==="go"&&(Si=!1,Pa("")),t==="menu"&&pg(),(t==="room"||t==="done")&&(dg=t==="room",Ea()),t==="kit"&&(We.kit=(We.kit+1)%8,Is(),mh()),t==="num"&&(We.number=We.number%99+1,Is(),mh(),Ea()),t==="mus"&&(We.music=!We.music,Is(),Ku(We.music),nt==="menu"?Ea():Wo()),t==="snd"&&(We.sound=!We.sound,Is(),ju(We.sound),nt==="menu"?Ea():Wo())});async function mS(){let[n]=await Promise.all([fetch("../street-3v3/people.bin?v=1").then(e=>e.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await Pm(n),Ds.environmentIntensity=.6,It.r.toneMappingExposure=1.12,Fs=E0(Ds,{r:It.r,q:It.lv}),It.cam.far=900,It.cam.updateProjectionMatrix(),It.key=Fs.key,Ui=R0(Ds),j2(),mh(),ju(We.sound),Ku(We.music);for(let e of["pointerdown","pointerup","touchend","keydown"])addEventListener(e,()=>dh(),{passive:!0});K2(),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("visibilitychange",()=>{eg(document.hidden),document.hidden&&Wo()}),It.size(),pg(),await Fs.ready,rt("#load").remove(),ca||It.run(ug,()=>nt==="run")}mS().catch(n=>{console.error(n),rt("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});ca&&(window.__g={get st(){return Fs},get g(){return H},get mode(){return nt},get les(){return Yt},get tr(){return ve},train:nd,start:gh,tick:ug,G:It,S:We,act:Ho});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
