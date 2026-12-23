(()=>{var Eg=Object.defineProperty;var ad=(i,t)=>{for(var e in t)Eg(i,e,{get:t[e],enumerable:!0})};var Wd=0,su=1,Xd=2;var wr=1,Yd=2,bo=3,qs=0,en=1,Rn=2,gs=0,So=1,Js=2,ru=3,ou=4,qd=5;var Mr=100,Jd=101,Kd=102,Zd=103,jd=104,$d=200,tp=201,ep=202,np=203,au=204,lu=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,Ap=213,hp=214,ec=0,nc=1,ic=2,co=3,sc=4,rc=5,oc=6,ac=7,Uc=0,up=1,fp=2,Ji=0,ka=1,Ga=2,Ha=3,Va=4,Qa=5,Wa=6,br=7,Kh="attached",dp="detached",cu=300,Sr=301,Eo=302,Nc=303,zc=304,gr=1e3,Qi=1001,lc=1002,fn=1003,pp=1004;var Xa=1005;var Gn=1006,Oc=1007;var Ni=1008;var $n=1009,Au=1010,hu=1011,To=1012,kc=1013,zi=1014,pi=1015,nn=1016,Gc=1017,Hc=1018,Er=1020,uu=35902,fu=35899,du=1021,pu=1022,Ti=1023,ds=1026,vs=1027,Vc=1028,Qc=1029,Ks=1030,Wc=1031;var Xc=1033,Ya=33776,qa=33777,Ja=33778,Ka=33779,Yc=35840,qc=35841,Jc=35842,Kc=35843,Zc=36196,jc=37492,$c=37496,tA=37488,eA=37489,Za=37490,nA=37491,iA=37808,sA=37809,rA=37810,oA=37811,aA=37812,lA=37813,cA=37814,AA=37815,hA=37816,uA=37817,fA=37818,dA=37819,pA=37820,mA=37821,gA=36492,vA=36494,xA=36495,yA=36283,_A=36284,ja=36285,wA=36286;var ua=2300,cc=2301,$l=2302,Zh=2303,jh=2400,$h=2401,tu=2402;var mp=3200;var $a=0,gp=1,xs="",vn="srgb",fa="srgb-linear",da="linear",de="srgb";var tc=7680;var vp=519,xp=512,yp=513,_p=514,mu=515,wp=516,Mp=517,gu=518,vu=519,xu=35044;var yu="300 es",bi=2e3,Ao=2001;function Tg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bp(){let i=pa("canvas");return i.style.display="block",i}var ld={},ho=null;function ma(...i){let t="THREE."+i.shift();ho?ho("log",t,...i):console.log(t,...i)}function Sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Sp(i);let t="THREE."+i.shift();if(ho)ho("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=Sp(i);let t="THREE."+i.shift();if(ho)ho("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function aa(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Nt(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tp={[ec]:ec,[ic]:oc,[sc]:sc,[co]:rc,[nc]:nc,[oc]:ic,[ac]:ac,[rc]:co},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,la=Math.PI/180,uo=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function _u(i,t){return(i%t+t)%t}function Bg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pg(i,t,e){return i!==t?(e-i)/(t-i):0}function ca(i,t,e){return(1-e)*i+e*t}function Rg(i,t,e,n){return ca(i,t,1-Math.exp(-e*n))}function Ig(i,t=1){return t-Math.abs(_u(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ug(i,t){return i+Math.random()*(t-i)}function Ng(i){return i*(.5-Math.random())}function zg(i){i!==void 0&&(cd=i);let t=cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Og(i){return i*la}function kg(i){return i*uo}function Gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),A=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*A,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*A,a*c);break;case"XZX":i.set(a*A,l*d,l*u,a*c);break;case"YXY":i.set(l*u,a*A,l*d,a*c);break;case"ZYZ":i.set(l*d,l*u,a*A,a*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function MA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mu(i,t){if(t.constructor===Float32Array)return i;let e=MA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bu(i,t){if(t.constructor===Float32Array)return i;let e=MA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var tl={DEG2RAD:la,RAD2DEG:uo,generateUUID:ys,clamp:se,euclideanModulo:_u,mapLinear:Bg,inverseLerp:Pg,lerp:ca,damp:Rg,pingpong:Ig,smoothstep:Dg,smootherstep:Lg,randInt:Fg,randFloat:Ug,randFloatSpread:Ng,seededRandom:zg,degToRad:Og,radToDeg:kg,isPowerOfTwo:Gg,ceilPowerOfTwo:Hg,floorPowerOfTwo:wu,setQuaternionFromProperEuler:Vg,normalize:bu,denormalize:Mu},Pu=class Pu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pu.prototype.isVector2=!0;var xt=Pu,ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],A=n[s+2],f=n[s+3],h=r[o+0],u=r[o+1],d=r[o+2],g=r[o+3];if(f!==g||l!==h||c!==u||A!==d){let p=l*h+c*u+A*d+f*g;p<0&&(h=-h,u=-u,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),x=Math.sin(_);m=Math.sin(m*_)/x,a=Math.sin(a*_)/x,l=l*m+h*a,c=c*m+u*a,A=A*m+d*a,f=f*m+g*a}else{l=l*m+h*a,c=c*m+u*a,A=A*m+d*a,f=f*m+g*a;let _=1/Math.sqrt(l*l+c*c+A*A+f*f);l*=_,c*=_,A*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=A,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],A=n[s+3],f=r[o],h=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+A*f+l*u-c*h,t[e+1]=l*d+A*h+c*f-a*u,t[e+2]=c*d+A*u+a*h-l*f,t[e+3]=A*d-a*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),A=a(s/2),f=a(r/2),h=l(n/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=h*A*f+c*u*d,this._y=c*u*f-h*A*d,this._z=c*A*d+h*u*f,this._w=c*A*f-h*u*d;break;case"YXZ":this._x=h*A*f+c*u*d,this._y=c*u*f-h*A*d,this._z=c*A*d-h*u*f,this._w=c*A*f+h*u*d;break;case"ZXY":this._x=h*A*f-c*u*d,this._y=c*u*f+h*A*d,this._z=c*A*d+h*u*f,this._w=c*A*f-h*u*d;break;case"ZYX":this._x=h*A*f-c*u*d,this._y=c*u*f+h*A*d,this._z=c*A*d-h*u*f,this._w=c*A*f+h*u*d;break;case"YZX":this._x=h*A*f+c*u*d,this._y=c*u*f+h*A*d,this._z=c*A*d-h*u*f,this._w=c*A*f-h*u*d;break;case"XZY":this._x=h*A*f-c*u*d,this._y=c*u*f-h*A*d,this._z=c*A*d+h*u*f,this._w=c*A*f+h*u*d;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],A=e[6],f=e[10],h=n+a+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(A-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(A-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+A)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+A)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,A=e._w;return this._x=n*A+o*a+s*c-r*l,this._y=s*A+o*l+r*a-n*c,this._z=r*A+o*c+n*l-s*a,this._w=o*A-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),A=Math.sin(c);l=Math.sin(l*c)/A,e=Math.sin(e*c)/A,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ru=class Ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),A=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*A,this.y=n+l*A+a*c-r*f,this.z=s+l*f+r*A-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bh.copy(this).projectOnVector(t),this.sub(bh)}reflect(t){return this.sub(bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ru.prototype.isVector3=!0;var I=Ru,bh=new I,Ad=new ze,Iu=class Iu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=l,A[6]=n,A[7]=o,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],A=n[4],f=n[7],h=n[2],u=n[5],d=n[8],g=s[0],p=s[3],m=s[6],_=s[1],x=s[4],w=s[7],E=s[2],S=s[5],v=s[8];return r[0]=o*g+a*_+l*E,r[3]=o*p+a*x+l*S,r[6]=o*m+a*w+l*v,r[1]=c*g+A*_+f*E,r[4]=c*p+A*x+f*S,r[7]=c*m+A*w+f*v,r[2]=h*g+u*_+d*E,r[5]=h*p+u*x+d*S,r[8]=h*m+u*w+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8];return e*o*A-e*a*c-n*r*A+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8],f=A*o-a*c,h=a*l-A*r,u=c*r-o*l,d=e*f+n*h+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=f*g,t[1]=(s*c-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(A*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Iu.prototype.isMatrix3=!0;var Qt=Iu,Sh=new Qt,hd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:da,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var ie=Qg();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qr===void 0&&(Qr=pa("canvas")),Qr.width=t.width,Qr.height=t.height;let s=Qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fs(e[n]/255)*255):e[n]=fs(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wg=0,fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Xg=0,Th=new I,xn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=Gn,o=Ni,a=Ti,l=$n,c=i.DEFAULT_ANISOTROPY,A=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=ys(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=cu;xn.DEFAULT_ANISOTROPY=1;var Du=class Du{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],A=l[4],f=l[8],h=l[1],u=l[5],d=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(A-h)<.01&&Math.abs(f-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(A+h)<.1&&Math.abs(f+g)<.1&&Math.abs(d+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,w=(u+1)/2,E=(m+1)/2,S=(A+h)/4,v=(f+g)/4,b=(d+p)/4;return x>w&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=v/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-d)*(p-d)+(f-g)*(f-g)+(h-A)*(h-A));return Math.abs(_)<.001&&(_=1),this.x=(p-d)/_,this.y=(f-g)/_,this.z=(h-A)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Du.prototype.isVector4=!0;var Me=Du,hc=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fc=class Fc{constructor(t,e,n,s,r,o,a,l,c,A,f,h,u,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,A,f,h,u,d,g,p)}set(t,e,n,s,r,o,a,l,c,A,f,h,u,d,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=A,m[10]=f,m[14]=h,m[3]=u,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),A=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*A,u=o*f,d=a*A,g=a*f;e[0]=l*A,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*A,u=l*f,d=c*A,g=c*f;e[0]=h+g*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*A,e[9]=-a,e[2]=u*a-d,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*A,u=l*f,d=c*A,g=c*f;e[0]=h-g*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*A,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*A,u=o*f,d=a*A,g=a*f;e[0]=l*A,e[4]=d*c-u,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,u=o*c,d=a*l,g=a*c;e[0]=l*A,e[4]=g-h*f,e[8]=d*f+u,e[1]=f,e[5]=o*A,e[9]=-a*A,e[2]=-c*A,e[6]=u*f+d,e[10]=h-g*f}else if(t.order==="XZY"){let h=o*l,u=o*c,d=a*l,g=a*c;e[0]=l*A,e[4]=-f,e[8]=c*A,e[1]=h*f+g,e[5]=o*A,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*A,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yg,t,qg)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ns.crossVectors(n,hi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ns.crossVectors(n,hi)),Ns.normalize(),Cl.crossVectors(hi,Ns),s[0]=Ns.x,s[4]=Cl.x,s[8]=hi.x,s[1]=Ns.y,s[5]=Cl.y,s[9]=hi.y,s[2]=Ns.z,s[6]=Cl.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],A=n[1],f=n[5],h=n[9],u=n[13],d=n[2],g=n[6],p=n[10],m=n[14],_=n[3],x=n[7],w=n[11],E=n[15],S=s[0],v=s[4],b=s[8],F=s[12],P=s[1],L=s[5],O=s[9],V=s[13],T=s[2],G=s[6],H=s[10],z=s[14],Z=s[3],R=s[7],k=s[11],Y=s[15];return r[0]=o*S+a*P+l*T+c*Z,r[4]=o*v+a*L+l*G+c*R,r[8]=o*b+a*O+l*H+c*k,r[12]=o*F+a*V+l*z+c*Y,r[1]=A*S+f*P+h*T+u*Z,r[5]=A*v+f*L+h*G+u*R,r[9]=A*b+f*O+h*H+u*k,r[13]=A*F+f*V+h*z+u*Y,r[2]=d*S+g*P+p*T+m*Z,r[6]=d*v+g*L+p*G+m*R,r[10]=d*b+g*O+p*H+m*k,r[14]=d*F+g*V+p*z+m*Y,r[3]=_*S+x*P+w*T+E*Z,r[7]=_*v+x*L+w*G+E*R,r[11]=_*b+x*O+w*H+E*k,r[15]=_*F+x*V+w*z+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],A=t[2],f=t[6],h=t[10],u=t[14],d=t[3],g=t[7],p=t[11],m=t[15],_=l*u-c*h,x=a*u-c*f,w=a*h-l*f,E=o*u-c*A,S=o*h-l*A,v=o*f-a*A;return e*(g*_-p*x+m*w)-n*(d*_-p*E+m*S)+s*(d*x-g*E+m*v)-r*(d*w-g*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],A=t[10];return e*(o*A-a*c)-n*(r*A-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8],f=t[9],h=t[10],u=t[11],d=t[12],g=t[13],p=t[14],m=t[15],_=e*a-n*o,x=e*l-s*o,w=e*c-r*o,E=n*l-s*a,S=n*c-r*a,v=s*c-r*l,b=A*g-f*d,F=A*p-h*d,P=A*m-u*d,L=f*p-h*g,O=f*m-u*g,V=h*m-u*p,T=_*V-x*O+w*L+E*P-S*F+v*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/T;return t[0]=(a*V-l*O+c*L)*G,t[1]=(s*O-n*V-r*L)*G,t[2]=(g*v-p*S+m*E)*G,t[3]=(h*S-f*v-u*E)*G,t[4]=(l*P-o*V-c*F)*G,t[5]=(e*V-s*P+r*F)*G,t[6]=(p*w-d*v-m*x)*G,t[7]=(A*v-h*w+u*x)*G,t[8]=(o*O-a*P+c*b)*G,t[9]=(n*P-e*O-r*b)*G,t[10]=(d*S-g*w+m*_)*G,t[11]=(f*w-A*S-u*_)*G,t[12]=(a*F-o*L-l*b)*G,t[13]=(e*L-n*F+s*b)*G,t[14]=(g*x-d*E-p*_)*G,t[15]=(A*E-f*x+h*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,A=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,A*a+n,A*l-s*o,0,c*l-s*a,A*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,A=o+o,f=a+a,h=r*c,u=r*A,d=r*f,g=o*A,p=o*f,m=a*f,_=l*c,x=l*A,w=l*f,E=n.x,S=n.y,v=n.z;return s[0]=(1-(g+m))*E,s[1]=(u+w)*E,s[2]=(d-x)*E,s[3]=0,s[4]=(u-w)*S,s[5]=(1-(h+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(d+x)*v,s[9]=(p-_)*v,s[10]=(1-(h+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,A=1/a,f=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=A,Ii.elements[5]*=A,Ii.elements[6]*=A,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,A=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(l)d=r/(o-r),g=o*r/(o-r);else if(a===bi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ao)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,A=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),d,g;if(l)d=1/(o-r),g=o/(o-r);else if(a===bi)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ao)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fc.prototype.isMatrix4=!0;var zt=Fc,Wr=new I,Ii=new zt,Yg=new I(0,0,0),qg=new I(1,1,1),Ns=new I,Cl=new I,hi=new I,fd=new zt,dd=new ze,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],A=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,u),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dd.setFromEuler(this),this.setFromQuaternion(dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jg=0,pd=new I,Xr=new ze,as=new zt,Bl=new I,Zo=new I,Kg=new I,Zg=new ze,md=new I(1,0,0),gd=new I(0,1,0),vd=new I(0,0,1),xd={type:"added"},jg={type:"removed"},Yr={type:"childadded",child:null},Ch={type:"childremoved",child:null},qe=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Kn,n=new ze,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new Qt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bl.copy(t):Bl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Zo,Bl,this.up):as.lookAt(Bl,Zo,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(as),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jg),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),A=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),A.length>0&&(n.images=A),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let A=a[c];delete A.metadata,l.push(A)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.DEFAULT_UP=new I(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let A=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=A.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&h>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function Bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=_u(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bh(o,r,t+1/3),this.g=Bh(o,r,t),this.b=Bh(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ie.workingToColorSpace(Bn.copy(this),t),Math.round(se(Bn.r*255,0,255))*65536+Math.round(se(Bn.g*255,0,255))*256+Math.round(se(Bn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,A=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=A<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=A,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=vn){ie.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Pl);let n=ca(zs.h,Pl.h,e),s=ca(zs.s,Pl.s,e),r=ca(zs.l,Pl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new bt;bt.NAMES=Cp;var xa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mo=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new I,ls=new I,Ph=new I,cs=new I,qr=new I,Jr=new I,yd=new I,Rh=new I,Ih=new I,Dh=new I,Lh=new Me,Fh=new Me,Uh=new Me,us=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),ls.subVectors(n,e),Ph.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(ls),l=Di.dot(Ph),c=ls.dot(ls),A=ls.dot(Ph),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(c*l-a*A)*h,d=(o*A-a*l)*h;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lh.setScalar(0),Fh.setScalar(0),Uh.setScalar(0),Lh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),ls.subVectors(t,e),Di.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Di.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Jr.subVectors(r,n),Rh.subVectors(t,n);let l=qr.dot(Rh),c=Jr.dot(Rh);if(l<=0&&c<=0)return e.copy(n);Ih.subVectors(t,s);let A=qr.dot(Ih),f=Jr.dot(Ih);if(A>=0&&f<=A)return e.copy(s);let h=l*f-A*c;if(h<=0&&l>=0&&A<=0&&l-A>0)return o=l/(l-A),e.copy(n).addScaledVector(qr,o);Dh.subVectors(t,r);let u=qr.dot(Dh),d=Jr.dot(Dh);if(d>=0&&u<=d)return e.copy(r);let g=u*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Jr,a);let p=A*d-u*f;if(p<=0&&f-A>=0&&u-d>=0)return yd.subVectors(r,s),a=(f-A)/(f-A+(u-d)),e.copy(s).addScaledVector(yd,a);let m=1/(p+g+h);return o=g*m,a=h*m,e.copy(n).addScaledVector(qr,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(t.matrixWorld),this.union(Rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Il.subVectors(this.max,jo),Kr.subVectors(t.a,jo),Zr.subVectors(t.b,jo),jr.subVectors(t.c,jo),Os.subVectors(Zr,Kr),ks.subVectors(jr,Zr),fr.subVectors(Kr,jr);let e=[0,-Os.z,Os.y,0,-ks.z,ks.y,0,-fr.z,fr.y,Os.z,0,-Os.x,ks.z,0,-ks.x,fr.z,0,-fr.x,-Os.y,Os.x,0,-ks.y,ks.x,0,-fr.y,fr.x,0];return!Nh(e,Kr,Zr,jr,Il)||(e=[1,0,0,0,1,0,0,0,1],!Nh(e,Kr,Zr,jr,Il))?!1:(Dl.crossVectors(Os,ks),e=[Dl.x,Dl.y,Dl.z],Nh(e,Kr,Zr,jr,Il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new I,new I,new I,new I,new I,new I,new I,new I],Li=new I,Rl=new Ui,Kr=new I,Zr=new I,jr=new I,Os=new I,ks=new I,fr=new I,jo=new I,Il=new I,Dl=new I,dr=new I;function Nh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=t.dot(dr),c=e.dot(dr),A=n.dot(dr);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>a)return!1}return!0}var Ye=new I,Ll=new xt,t0=0,ae=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?MA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}};var ya=class extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _a=class extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=new Ui,$o=new I,zh=new I,fi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);let e=$o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(zh)),this.expandByPoint($o.copy(t.center).sub(zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,Mi=new zt,Oh=new qe,$r=new I,ui=new Ui,ta=new Ui,un=new I,De=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?_a:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ui.min,ta.min),ui.expandByPoint(un),un.addVectors(ui.max,ta.max),ui.expandByPoint(un)):(ui.expandByPoint(ta.min),ui.expandByPoint(ta.max))}ui.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,A=a.count;c<A;c++)un.fromBufferAttribute(a,c),l&&($r.fromBufferAttribute(t,c),un.add($r)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new I,l[F]=new I;let A=new I,f=new I,h=new I,u=new xt,d=new xt,g=new xt,p=new I,m=new I;function _(F,P,L){c[F]=c[P]=c[L]=1,A.fromBufferAttribute(n,F),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,L),u.fromBufferAttribute(r,F),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,L),f.sub(A),h.sub(A),d.sub(u),g.sub(u);let O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(O),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(O),a[F].add(p),a[P].add(p),a[L].add(p),l[F].add(m),l[P].add(m),l[L].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let F=0,P=x.length;F<P;++F){let L=x[F],O=L.start,V=L.count;for(let T=O,G=O+V;T<G;T+=3)_(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let w=new I,E=new I,S=new I,v=new I;function b(F){S.fromBufferAttribute(s,F),v.copy(S);let P=a[F];w.copy(P),w.sub(S.multiplyScalar(S.dot(P))).normalize(),E.crossVectors(v,P);let O=E.dot(l[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,O)}for(let F=0,P=n.count;F<P;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,A=new I,f=new I;if(t)for(let h=0,u=t.count;h<u;h+=3){let d=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(A),l.add(A),c.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),n.setXYZ(h+0,A.x,A.y,A.z),n.setXYZ(h+1,A.x,A.y,A.z),n.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,A=a.itemSize,f=a.normalized,h=new c.constructor(l.length*A),u=0,d=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*A;for(let m=0;m<A;m++)h[d++]=c[u++]}return new ae(h,A,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let A=0,f=c.length;A<f;A++){let h=c[A],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let f=0,h=c.length;f<h;f++){let u=c[f];A.push(u.toJSON(t.data))}A.length>0&&(s[l]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let A=s[c];this.setAttribute(c,A.clone(e))}let r=t.morphAttributes;for(let c in r){let A=[],f=r[c];for(let h=0,u=f.length;h<u;h++)A.push(f[h].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,A=o.length;c<A;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_d(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _d(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new I,Hs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?MA(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.data.array)}},kh=new I,i0=new I,s0=new Qt,Fi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kh.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=So,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},go=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},to,ea=new I,eo=new I,no=new I,io=new xt,na=new xt,Bp=new zt,Fl=new I,ia=new I,Ul=new I,wd=new xt,Gh=new xt,Md=new xt,wa=class extends qe{constructor(t=new go){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(e,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Hs(n,3,0,!1)),to.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=to,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),Bp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nl(Fl.set(-.5,-.5,0),no,o,eo,s,r),Nl(ia.set(.5,-.5,0),no,o,eo,s,r),Nl(Ul.set(.5,.5,0),no,o,eo,s,r),wd.set(0,0),Gh.set(1,0),Md.set(1,1);let a=t.ray.intersectTriangle(Fl,ia,Ul,!1,ea);if(a===null&&(Nl(ia.set(-.5,.5,0),no,o,eo,s,r),Gh.set(0,1),a=t.ray.intersectTriangle(Fl,Ul,ia,!1,ea),a===null))return;let l=t.ray.origin.distanceTo(ea);l<t.near||l>t.far||e.push({distance:l,point:ea.clone(),uv:us.getInterpolation(ea,Fl,ia,Ul,wd,Gh,Md,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Nl(i,t,e,n,s,r){io.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(na.x=r*io.x-s*io.y,na.y=s*io.x+r*io.y):na.copy(io),i.copy(t),i.x+=na.x,i.y+=na.y,i.applyMatrix4(Bp)}var hs=new I,Hh=new I,zl=new I,Ol=new I,Ma=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hh.copy(t).add(e).multiplyScalar(.5),zl.copy(e).sub(t).normalize(),Ol.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zl),a=Ol.dot(this.direction),l=-Ol.dot(zl),c=Ol.lengthSq(),A=Math.abs(1-o*o),f,h,u,d;if(A>0)if(f=o*l-a,h=o*a-l,d=r*A,f>=0)if(h>=-d)if(h<=d){let g=1/A;f*=g,h*=g,u=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h<=-d?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c):h<=d?(f=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hh).addScaledVector(zl,h),u}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),A>=0?(r=(t.min.y-h.y)*A,o=(t.max.y-h.y)*A):(r=(t.max.y-h.y)*A,o=(t.min.y-h.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,A=a.z,f=t.x-o.x,h=t.y-o.y,u=t.z-o.z,d=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,_=n.y-o.y,x=n.z-o.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(A),v,b,F,P,L,O,V,T,G,H,z,Z;if(w>=E&&w>=S?(F=l,O=f,G=d,Z=m,l>=0?(v=c,b=A,P=h,L=u,V=g,T=p,H=_,z=x):(v=A,b=c,P=u,L=h,V=p,T=g,H=x,z=_)):E>=S?(F=c,O=h,G=g,Z=_,c>=0?(v=A,b=l,P=u,L=f,V=p,T=d,H=x,z=m):(v=l,b=A,P=f,L=u,V=d,T=p,H=m,z=x)):(F=A,O=u,G=p,Z=x,A>=0?(v=l,b=c,P=f,L=h,V=d,T=g,H=m,z=_):(v=c,b=l,P=h,L=f,V=g,T=d,H=_,z=m)),F===0)return null;let R=v/F,k=b/F,Y=1/F,it=P-R*O,St=L-k*O,J=V-R*G,lt=T-k*G,mt=H-R*Z,Ot=z-k*Z,yt=mt*lt-Ot*J,Wt=it*Ot-St*mt,ke=J*St-lt*it;if(s){if(yt<0||Wt<0||ke<0)return null}else if((yt<0||Wt<0||ke<0)&&(yt>0||Wt>0||ke>0))return null;let kt=yt+Wt+ke;if(kt===0)return null;let he=Y*(yt*O+Wt*G+ke*Z);return(kt>0?he<0:he>0)?null:this.at(he/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bd=new zt,pr=new Ma,kl=new fi,Sd=new I,Gl=new I,Hl=new I,Vl=new I,Vh=new I,Ql=new I,Ed=new I,Wl=new I,ve=class extends qe{constructor(t=new De,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let A=a[l],f=r[l];A!==0&&(Vh.fromBufferAttribute(f,t),o?Ql.addScaledVector(Vh,A):Ql.addScaledVector(Vh.sub(e),A))}e.add(Ql)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(kl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(kl,Sd)===null||pr.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),pr.copy(t.ray).applyMatrix4(bd),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let p=h[d],m=o[p.materialIndex],_=Math.max(p.start,u.start),x=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let w=_,E=x;w<E;w+=3){let S=a.getX(w),v=a.getX(w+1),b=a.getX(w+2);s=Xl(this,m,t,n,c,A,f,S,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=d,m=g;p<m;p+=3){let _=a.getX(p),x=a.getX(p+1),w=a.getX(p+2);s=Xl(this,o,t,n,c,A,f,_,x,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let p=h[d],m=o[p.materialIndex],_=Math.max(p.start,u.start),x=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let w=_,E=x;w<E;w+=3){let S=w,v=w+1,b=w+2;s=Xl(this,m,t,n,c,A,f,S,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let p=d,m=g;p<m;p+=3){let _=p,x=p+1,w=p+2;s=Xl(this,o,t,n,c,A,f,_,x,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function o0(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qs,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wl);return c<e.near||c>e.far?null:{distance:c,point:Wl.clone(),object:i}}function Xl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Gl),i.getVertexPosition(l,Hl),i.getVertexPosition(c,Vl);let A=o0(i,t,e,n,Gl,Hl,Vl,Ed);if(A){let f=new I;us.getBarycoord(Ed,Gl,Hl,Vl,f),s&&(A.uv=us.getInterpolatedAttribute(s,a,l,c,f,new xt)),r&&(A.uv1=us.getInterpolatedAttribute(r,a,l,c,f,new xt)),o&&(A.normal=us.getInterpolatedAttribute(o,a,l,c,f,new I),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new I,materialIndex:0};us.getNormal(Gl,Hl,Vl,h.normal),A.face=h,A.barycoord=f}return A}var sa=new Me,Td=new Me,Cd=new Me,a0=new Me,Bd=new zt,Yl=new I,Qh=new fi,Pd=new zt,Wh=new Ma,ba=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yl),this.boundingBox.expandByPoint(Yl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yl),this.boundingSphere.expandByPoint(Yl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qh.copy(this.boundingSphere),Qh.applyMatrix4(s),t.ray.intersectsSphere(Qh)!==!1&&(Pd.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(Pd),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,t),Cd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(sa.copy(e),e.set(0,0,0,0)):(sa.set(e.x,e.y,e.z,1),e.set(0,0,0)),sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Cd.getComponent(r);if(o!==0){let a=Td.getComponent(r);Bd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(a0.copy(sa).applyMatrix4(Bd),o)}}return e.isVector4&&(e.w=sa.w),e.applyMatrix4(this.bindMatrixInverse)}},xr=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},vo=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,A=fn,f,h){super(null,o,a,l,c,A,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new zt,l0=new zt,Sa=class i{constructor(t=[],e=[]){this.uuid=ys(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:l0;Rd.multiplyMatrices(a,e[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vo(e,t,t,Ti,pi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Nt("Skeleton: No bone found with UUID:",r),o=new xr),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Zn=class extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},so=new zt,Id=new zt,ql=[],Dd=new Ui,c0=new zt,ra=new ve,oa=new fi,Vs=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),Dd.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),oa.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),Id.multiplyMatrices(n,so),ra.matrixWorld=Id,ra.raycast(t,ql);for(let o=0,a=ql.length;o<a;o++){let l=ql[o];l.instanceId=r,l.object=this,e.push(l)}ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vo(new Float32Array(s*this.count),s,this.count,Vc,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new fi,A0=new xt(.5,.5),Jl=new I,Qs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],A=r[4],f=r[5],h=r[6],u=r[7],d=r[8],g=r[9],p=r[10],m=r[11],_=r[12],x=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-o,u-A,m-d,E-_).normalize(),s[1].setComponents(c+o,u+A,m+d,E+_).normalize(),s[2].setComponents(c+a,u+f,m+g,E+x).normalize(),s[3].setComponents(c-a,u-f,m-g,E-x).normalize(),n)s[4].setComponents(l,h,p,w).normalize(),s[5].setComponents(c-l,u-h,m-p,E-w).normalize();else if(s[4].setComponents(c-l,u-h,m-p,E-w).normalize(),e===bi)s[5].setComponents(c+l,u+h,m+p,E+w).normalize();else if(e===Ao)s[5].setComponents(l,h,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=A0.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new zt,fc=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ea=class extends xn{constructor(t=[],e=Sr,n,s,r,o,a,l,c,A){super(t,e,n,s,r,o,a,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends xn{constructor(t,e,n=zi,s,r,o,a=fn,l=fn,c,A=ds,f=1){if(A!==ds&&A!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,A,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends ms{constructor(t,e=zi,n=Sr,s,r,o=fn,a=fn,l,c=ds){let A={width:t,height:t,depth:1},f=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ca=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],A=[],f=[],h=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(A,3)),this.setAttribute("uv",new ge(f,2));function d(g,p,m,_,x,w,E,S,v,b,F){let P=w/v,L=E/b,O=w/2,V=E/2,T=S/2,G=v+1,H=b+1,z=0,Z=0,R=new I;for(let k=0;k<H;k++){let Y=k*L-V;for(let it=0;it<G;it++){let St=it*P-O;R[g]=St*_,R[p]=Y*x,R[m]=T,c.push(R.x,R.y,R.z),R[g]=0,R[p]=0,R[m]=S>0?1:-1,A.push(R.x,R.y,R.z),f.push(it/v),f.push(1-k/b),z+=1}}for(let k=0;k<b;k++)for(let Y=0;Y<v;Y++){let it=h+Y+G*k,St=h+Y+G*(k+1),J=h+(Y+1)+G*(k+1),lt=h+(Y+1)+G*k;l.push(it,St,lt),l.push(St,J,lt),Z+=6}a.addGroup(u,Z,F),u+=Z,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,A=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),A.x=(o[h]/t+1)/2,A.y=(o[h+1]/t+1)/2,l.push(A.x,A.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let A=[],f=[],h=[],u=[],d=0,g=[],p=n/2,m=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(A),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function _(){let w=new I,E=new I,S=0,v=(e-t)/n;for(let b=0;b<=r;b++){let F=[],P=b/r,L=P*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,T=V*l+a,G=Math.sin(T),H=Math.cos(T);E.x=L*G,E.y=-P*n+p,E.z=L*H,f.push(E.x,E.y,E.z),w.set(G,v,H).normalize(),h.push(w.x,w.y,w.z),u.push(V,1-P),F.push(d++)}g.push(F)}for(let b=0;b<s;b++)for(let F=0;F<r;F++){let P=g[F][b],L=g[F+1][b],O=g[F+1][b+1],V=g[F][b+1];(t>0||F!==0)&&(A.push(P,L,V),S+=3),(e>0||F!==r-1)&&(A.push(L,O,V),S+=3)}c.addGroup(m,S,0),m+=S}function x(w){let E=d,S=new xt,v=new I,b=0,F=w===!0?t:e,P=w===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*P,0),h.push(0,P,0),u.push(.5,.5),d++;let L=d;for(let O=0;O<=s;O++){let T=O/s*l+a,G=Math.cos(T),H=Math.sin(T);v.x=F*H,v.y=p*P,v.z=F*G,f.push(v.x,v.y,v.z),h.push(0,P,0),S.x=G*.5+.5,S.y=H*.5*P+.5,u.push(S.x,S.y),d++}for(let O=0;O<s;O++){let V=E+O,T=L+O;w===!0?A.push(T,T+1,V):A.push(T+1,T,V),b+=3}c.addGroup(m,b,w===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class i extends jn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let A=n[s],h=n[s+1]-A,u=(o-A)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new zt;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,A=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);A<=c&&(c=A,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends Ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*A-u*f+this.aX,c=h*f+u*A+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dc=class extends Pa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,A,f){let h=(o-r)/c-(a-r)/(c+A)+(a-o)/A,u=(a-o)/A-(l-o)/(A+f)+(l-a)/f;h*=A,u*=A,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fd=new I,Ud=new I,Xh=new Su,Yh=new Su,qh=new Su,xo=class extends Ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,A;this.closed||a>0?c=s[(a-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(A),u);g<1e-4&&(g=1),d<1e-4&&(d=g),p<1e-4&&(p=g),Xh.initNonuniformCatmullRom(c.x,f.x,h.x,A.x,d,g,p),Yh.initNonuniformCatmullRom(c.y,f.y,h.y,A.y,d,g,p),qh.initNonuniformCatmullRom(c.z,f.z,h.z,A.z,d,g,p)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,f.x,h.x,A.x,this.tension),Yh.initCatmullRom(c.y,f.y,h.y,A.y,this.tension),qh.initCatmullRom(c.z,f.z,h.z,A.z,this.tension));return n.set(Xh.calc(l),Yh.calc(l),qh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h0(i,t){let e=1-i;return e*e*t}function u0(i,t){return 2*(1-i)*i*t}function f0(i,t){return i*i*t}function Aa(i,t,e,n){return h0(i,t)+u0(i,e)+f0(i,n)}function d0(i,t){let e=1-i;return e*e*e*t}function p0(i,t){let e=1-i;return 3*e*e*i*t}function m0(i,t){return 3*(1-i)*i*i*t}function g0(i,t){return i*i*i*t}function ha(i,t,e,n,s){return d0(i,t)+p0(i,e)+m0(i,n)+g0(i,s)}var pc=class extends Ei{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mc=class extends Ei{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y),ha(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends Ei{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends Ei{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends Ei{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Ei{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y),Aa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],A=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Nd(a,l.x,c.x,A.x,f.x),Nd(a,l.y,c.y,A.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},v0=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:xo,CubicBezierCurve:pc,CubicBezierCurve3:mc,EllipseCurve:Pa,LineCurve:gc,LineCurve3:vc,QuadraticBezierCurve:xc,QuadraticBezierCurve3:Ra,SplineCurve:yc});var Pn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,A=l+1,f=t/a,h=e/l,u=[],d=[],g=[],p=[];for(let m=0;m<A;m++){let _=m*h-o;for(let x=0;x<c;x++){let w=x*f-r;d.push(w,-_,0),g.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let x=_+c*m,w=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;u.push(x,w,S),u.push(w,E,S)}this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class i extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],A=[],f=t,h=(e-t)/s,u=new I,d=new xt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,A.push(d.x,d.y)}f+=h}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let _=m+p,x=_,w=_+n+1,E=_+n+2,S=_+1;a.push(x,w,S),a.push(w,E,S)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Yi=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,A=[],f=new I,h=new I,u=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let _=[],x=m/n,w=o+x*a,E=t*Math.cos(w),S=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let F=b/e,P=s+F*r;f.x=-S*Math.cos(P),f.y=E,f.z=S*Math.sin(P),d.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),p.push(F+v,1-x),_.push(c++)}A.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=A[m][_+1],w=A[m][_],E=A[m+1][_],S=A[m+1][_+1];(m!==0||o>0)&&u.push(x,w,S),(m!==n-1||l<Math.PI)&&u.push(w,E,S)}this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ia=class i extends De{constructor(t=new Ra(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new xt,A=new I,f=[],h=[],u=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),_(),m()}function p(x){A=t.getPointAt(x/e,A);let w=o.normals[x],E=o.binormals[x];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,b=Math.sin(v),F=-Math.cos(v);l.x=F*w.x+b*E.x,l.y=F*w.y+b*E.y,l.z=F*w.z+b*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=A.x+n*l.x,a.y=A.y+n*l.y,a.z=A.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let w=1;w<=s;w++){let E=(s+1)*(x-1)+(w-1),S=(s+1)*x+(w-1),v=(s+1)*x+w,b=(s+1)*(x-1)+w;d.push(E,S,b),d.push(S,v,b)}}function _(){for(let x=0;x<=e;x++)for(let w=0;w<=s;w++)c.x=x/e,c.y=w/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new v0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zd(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var _s={clone:Tr,merge:In},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_o=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Da=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_c=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ro(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case tu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,A=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),g=d*d,p=g*d,m=-h*p+2*h*g-h*d,_=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*d+1,x=(-1-u)*p+(1.5+u)*g+.5*d,w=u*p-u*g;for(let E=0;E!==a;++E)r[E]=m*o[A+E]+_*o[c+E]+x*o[l+E]+w*o[f+E];return r}},bc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=(n-e)/(s-e),f=1-A;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*A;return r}},Sc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ec=class extends Ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=this.inTangents,f=this.outTangents;if(!A||!f){let d=(n-e)/(s-e),g=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*d;return r}let h=a*2,u=t-1;for(let d=0;d!==a;++d){let g=o[c+d],p=o[l+d],m=u*h+d*2,_=f[m],x=f[m+1],w=t*h+d*2,E=A[w],S=A[w+1],v=M0(n,e,_,E,s);r[d]=Pp(v,g,x,S,p)}return r}};function Pp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function w0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function M0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Pp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=w0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ro(e,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ro(t.times,Array),values:ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Kl(t.settings)&&(n.settings={inTangents:ro(t.settings.inTangents,Array),outTangents:ro(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case cc:e=this.InterpolantFactoryMethodLinear;break;case $l:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return $l;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Kl(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Kl(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],A=t[a+1];if(c!==A&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,h=f-n,u=f+n;for(let d=0;d!==n;++d){let g=e[f+d];if(g!==e[h+d]||g!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=cc;var Xs=class extends di{constructor(t,e,n){super(t,e,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ua;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="color";var Cc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="number";var Bc=class extends Ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let A=c+a;c!==A;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},La=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends di{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ua;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,f){return c.push(A,f),this},this.removeHandler=function(A){let f=c.indexOf(A);return f!==-1&&c.splice(f,2),this},this.getHandler=function(A){for(let f=0,h=c.length;f<h;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new Rc,Ic=class{constructor(t){this.manager=t!==void 0?t:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new zt,Gd=new I,Hd=new I,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gd),Hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zl=new I,jl=new ze,Vi=new I,Na=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zl,jl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,jl,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Zl,jl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,jl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new I,Vd=new xt,Qd=new xt,kn=class extends Na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Qd),e.subVectors(Qd,Vd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _r=class extends Na{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=A*this.view.offsetY,l=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Dc{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var za=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=-90,ao=1,Mo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(oo,ao,t,e);s.layers=this.layers,this.add(s);let r=new kn(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new kn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new kn(oo,ao,t,e);a.layers=this.layers,this.add(a);let l=new kn(oo,ao,t,e);l.layers=this.layers,this.add(l);let c=new kn(oo,ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,A]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(f,h,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Lc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=b0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function b0(){this._document.hidden===!1&&this.reset()}var Tu="\\[\\]\\.:\\/",S0=new RegExp("["+Tu+"]","g"),Cu="[^"+Tu+"]",E0="[^"+Tu.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Cu),C0=/(WCOD+)?/.source.replace("WCOD",E0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),R0=new RegExp("^"+T0+C0+B0+P0+"$"),I0=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=R0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=nu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qw=new Float32Array(1);var Lu=class Lu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Lu.prototype.isMatrix2=!0;var iu=Lu;function Bu(i,t,e,n){let s=D0(n);switch(e){case du:return i*t;case Vc:return i*t/s.components*s.byteLength;case Qc:return i*t/s.components*s.byteLength;case Ks:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case pu:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case Ya:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case Zc:case jc:case tA:case eA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $c:case Za:case nA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case iA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sA:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rA:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oA:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aA:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lA:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cA:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case AA:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hA:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gA:case vA:case xA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yA:case _A:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case wA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(i){switch(i){case $n:case Au:return{byteLength:1,components:1};case To:case hu:case nn:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case zi:case kc:case pi:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $p(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function z0(i){let t=new WeakMap;function e(a,l){let c=a.array,A=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,A),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let A=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,A);else{f.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<f.length;u++){let d=f[h],g=f[u];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++h,f[h]=g)}f.length=h+1;for(let u=0,d=f.length;u<d;u++){let g=f[u];i.bufferSubData(c,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,Uv=`uniform sampler2D dfgLUT;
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
}`,Nv=`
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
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
#endif`,$v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:O0,alphahash_pars_fragment:k0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:Q0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:Y0,batching_vertex:q0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:Z0,iridescence_fragment:j0,bumpmap_pars_fragment:$0,clipping_planes_fragment:tv,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:Av,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:vv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Pv,envmap_vertex:yv,fog_vertex:_v,fog_pars_vertex:wv,fog_fragment:Mv,fog_pars_fragment:bv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Bv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Nv,lights_fragment_maps:zv,lights_fragment_end:Ov,lightprobes_pars_fragment:kv,logdepthbuf_fragment:Gv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Qv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:Yv,map_particle_pars_fragment:qv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:jv,morphnormal_vertex:$v,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:dx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:_x,shadowmap_vertex:wx,shadowmask_pars_fragment:Mx,skinbase_vertex:bx,skinning_pars_vertex:Sx,skinning_vertex:Ex,skinnormal_vertex:Tx,specularmap_fragment:Cx,specularmap_pars_fragment:Bx,tonemapping_fragment:Px,tonemapping_pars_fragment:Rx,transmission_fragment:Ix,transmission_pars_fragment:Dx,uv_pars_fragment:Lx,uv_pars_vertex:Fx,uv_vertex:Ux,worldpos_vertex:Nx,background_vert:zx,background_frag:Ox,backgroundCube_vert:kx,backgroundCube_frag:Gx,cube_vert:Hx,cube_frag:Vx,depth_vert:Qx,depth_frag:Wx,distance_vert:Xx,distance_frag:Yx,equirect_vert:qx,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:Zx,meshbasic_vert:jx,meshbasic_frag:$x,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:Ay,meshtoon_frag:hy,points_vert:uy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},wt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Zi={basic:{uniforms:In([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:In([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:In([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:In([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:In([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:In([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:In([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:In([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:In([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:In([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:In([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:In([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:In([wt.lights,wt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Zi.physical={uniforms:In([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var bA={r:0,b:0,g:0},vy=new zt,tm=new Qt;tm.set(-1,0,0,0,1,0,0,0,1);function xy(i,t,e,n,s,r){let o=new bt(0),a=s===!0?0:1,l,c,A=null,f=0,h=null;function u(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let w=_.backgroundBlurriness>0;x=t.get(x,w)}return x}function d(_){let x=!1,w=u(_);w===null?p(o,a):w&&w.isColor&&(p(w,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){let w=u(x);w&&w.isCubeTexture?(c===void 0&&(c=new ve(new Si(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Tr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(x.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tm),c.material.toneMapped=ie.getTransfer(w.colorSpace)!==de,(A!==w||f!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,A=w,f=w.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ve(new Pn(2,2),new Le({name:"BackgroundMaterial",uniforms:Tr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(w.colorSpace)!==de,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(A!==w||f!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,A=w,f=w.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(bA,Eu(i)),e.buffers.color.setClear(bA.r,bA.g,bA.b,x,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),a=x,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:d,addToRenderList:g,dispose:m}}function yy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,O,V,T,G){let H=!1,z=f(L,T,V,O);r!==z&&(r=z,c(r.object)),H=u(L,T,V,G),H&&d(L,T,V,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(L,O,V,T),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function A(L){return i.deleteVertexArray(L)}function f(L,O,V,T){let G=T.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let z=L.isInstancedMesh===!0?L.id:0,Z=H[z];Z===void 0&&(Z={},H[z]=Z);let R=Z[V.id];R===void 0&&(R={},Z[V.id]=R);let k=R[G];return k===void 0&&(k=h(l()),R[G]=k),k}function h(L){let O=[],V=[],T=[];for(let G=0;G<e;G++)O[G]=0,V[G]=0,T[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:T,object:L,attributes:{},index:null}}function u(L,O,V,T){let G=r.attributes,H=O.attributes,z=0,Z=V.getAttributes();for(let R in Z)if(Z[R].location>=0){let Y=G[R],it=H[R];if(it===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;z++}return r.attributesNum!==z||r.index!==T}function d(L,O,V,T){let G={},H=O.attributes,z=0,Z=V.getAttributes();for(let R in Z)if(Z[R].location>=0){let Y=H[R];Y===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),G[R]=it,z++}r.attributes=G,r.attributesNum=z,r.index=T}function g(){let L=r.newAttributes;for(let O=0,V=L.length;O<V;O++)L[O]=0}function p(L){m(L,0)}function m(L,O){let V=r.newAttributes,T=r.enabledAttributes,G=r.attributeDivisors;V[L]=1,T[L]===0&&(i.enableVertexAttribArray(L),T[L]=1),G[L]!==O&&(i.vertexAttribDivisor(L,O),G[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let V=0,T=O.length;V<T;V++)O[V]!==L[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function x(L,O,V,T,G,H,z){z===!0?i.vertexAttribIPointer(L,O,V,G,H):i.vertexAttribPointer(L,O,V,T,G,H)}function w(L,O,V,T){g();let G=T.attributes,H=V.getAttributes(),z=O.defaultAttributeValues;for(let Z in H){let R=H[Z];if(R.location>=0){let k=G[Z];if(k===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let Y=k.normalized,it=k.itemSize,St=t.get(k);if(St===void 0)continue;let J=St.buffer,lt=St.type,mt=St.bytesPerElement,Ot=lt===i.INT||lt===i.UNSIGNED_INT||k.gpuType===kc;if(k.isInterleavedBufferAttribute){let yt=k.data,Wt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ke=k.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let kt=0;kt<R.locationSize;kt++)m(R.location+kt,yt.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let kt=0;kt<R.locationSize;kt++)p(R.location+kt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let kt=0;kt<R.locationSize;kt++)x(R.location+kt,it/R.locationSize,lt,Y,Wt*mt,(ke+it/R.locationSize*kt)*mt,Ot)}else{if(k.isInstancedBufferAttribute){for(let yt=0;yt<R.locationSize;yt++)m(R.location+yt,k.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let yt=0;yt<R.locationSize;yt++)p(R.location+yt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let yt=0;yt<R.locationSize;yt++)x(R.location+yt,it/R.locationSize,lt,Y,it*mt,it/R.locationSize*yt*mt,Ot)}}else if(z!==void 0){let Y=z[Z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(R.location,Y);break;case 3:i.vertexAttrib3fv(R.location,Y);break;case 4:i.vertexAttrib4fv(R.location,Y);break;default:i.vertexAttrib1fv(R.location,Y)}}}}_()}function E(){F();for(let L in n){let O=n[L];for(let V in O){let T=O[V];for(let G in T){let H=T[G];for(let z in H)A(H[z].object),delete H[z];delete T[G]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let V in O){let T=O[V];for(let G in T){let H=T[G];for(let z in H)A(H[z].object),delete H[z];delete T[G]}}delete n[L.id]}function v(L){for(let O in n){let V=n[O];for(let T in V){let G=V[T];if(G[L.id]===void 0)continue;let H=G[L.id];for(let z in H)A(H[z].object),delete H[z];delete G[L.id]}}}function b(L){for(let O in n){let V=n[O],T=L.isInstancedMesh===!0?L.id:0,G=V[T];if(G!==void 0){for(let H in G){let z=G[H];for(let Z in z)A(z[Z].object),delete z[Z];delete G[H]}delete V[T],Object.keys(V).length===0&&delete n[O]}}}function F(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function _y(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,A){A!==0&&(i.drawArraysInstanced(n,l,c,A),e.update(c,n,A))}function a(l,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,A);let h=0;for(let u=0;u<A;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==$n&&v!==pi&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=l(c);A!==c&&(Nt("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:w,maxSamples:E,samples:S}}function My(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=A(f,h,0)},this.setState=function(f,h,u){let d=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?A(null):c();else{let _=r?0:n,x=_*4,w=m.clippingState||null;l.value=w,w=A(d,h,x,u);for(let E=0;E!==x;++E)w[E]=e[E];m.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(f,h,u,d){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,d!==!0||p===null){let m=u+g*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,w=u;x!==g;++x,w+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var il=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Si(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:gs});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Gn),new Mo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ip=256,by=3,Sy=20,em=256,nm=16,Ey=3,Ty=new I,Cy=new bt,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new ve(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ty}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Cy));let p=new Mo(n,s,A);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ip,wu(t))}_fromTexture(t,e){t.mapping===Sr||t.mapping===Eo?this._setSize(t.image.length===0?Ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dp(t,!1,!1),n=Math.log2(t)-by;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Sr||t.mapping===Eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=Py());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ey)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(em*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ry());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Dp(i,t,e){return new il(i,{minFilter:Ni,generateMipmaps:t,type:nn,colorSpace:fa,depthBuffer:e})}function sl(i,t,e){return new Le({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:en,blending:gs,depthTest:!1,depthWrite:!1})}function By(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${em}u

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
	`)}function Py(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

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
	`)}function Ry(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sy}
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
	`)}function Lp(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fp(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Iy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Nc||u===zc)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let g=new il(d.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",c),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,d=u===Nc||u===zc,g=u===Sr||u===Eo;if(d||g){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Bo(i)),p=d?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return d&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Bo(i)),p=d?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",A),p.texture):null}}}return h}function a(h,u){return u===Nc?h.mapping=Sr:u===zc&&(h.mapping=Eo),h}function l(h){let u=0,d=6;for(let g=0;g<d;g++)h[g]!==void 0&&u++;return u===d}function c(h){let u=h.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function A(h){let u=h.target;u.removeEventListener("dispose",A);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Dy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&aa("WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function f(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let _=g!==null?g.array.length:p.array.length/3-1,x=p.count>=65535?_a:ya,w=new x(Math.ceil(_/3)*6,1),E=w.array;if(g!==null){let v=g.array;m=g.version;for(let b=0,F=0;b<_;b+=3){let P=v[b+0],L=v[b+1],O=v[b+2];E[F++]=P,E[F++]=L,E[F++]=L,E[F++]=O,E[F++]=O,E[F++]=P}}else{m=p.version;for(let v=0,b=0;v<_;v+=3){let F=v+0,P=v+1,L=v+2;E[b++]=F,E[b++]=P,E[b++]=P,E[b++]=L,E[b++]=L,E[b++]=F}}w.version=m;let S=r.get(d);S&&t.remove(S),r.set(d,w)}function h(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in s){let g=s[d].deref();g!==void 0&&l(g)}}return{get:c,update:A,getWireframeAttribute:h,dispose:u}}function Fy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*o,u),e.update(h,n,u))}function A(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let g=0;for(let p=0;p<u;p++)g+=h[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function Uy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ny(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=A!==void 0?A.length:0,h=n.get(a);if(h===void 0||h.count!==f){let F=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;u===!0&&(x=1),d===!0&&(x=2),g===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*E*4*f),v=new ga(S,w,E,f);v.type=pi,v.needsUpdate=!0;let b=x*4;for(let P=0;P<f;P++){let L=p[P],O=m[P],V=_[P],T=w*E*4*P;for(let G=0;G<L.count;G++){let H=G*b;u===!0&&(s.fromBufferAttribute(L,G),S[T+H+0]=s.x,S[T+H+1]=s.y,S[T+H+2]=s.z,S[T+H+3]=0),d===!0&&(s.fromBufferAttribute(O,G),S[T+H+4]=s.x,S[T+H+5]=s.y,S[T+H+6]=s.z,S[T+H+7]=0),g===!0&&(s.fromBufferAttribute(V,G),S[T+H+8]=s.x,S[T+H+9]=s.y,S[T+H+10]=s.z,S[T+H+11]=V.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new xt(w,E)},n.set(a,h),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function zy(i,t,e,n,s){let r=new WeakMap;function o(c){let A=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==A&&(t.update(h),r.set(h,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==A&&(u.update(),r.set(u,A))}return h}function a(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var Oy={[ka]:"LINEAR_TONE_MAPPING",[Ga]:"REINHARD_TONE_MAPPING",[Ha]:"CINEON_TONE_MAPPING",[Va]:"ACES_FILMIC_TONE_MAPPING",[Wa]:"AGX_TONE_MAPPING",[br]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function ky(i,t,e,n,s,r){let o=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,A=new De;A.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new ge([0,2,0,0,2,0],2));let f=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ve(A,f),u=new _r(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,_=null,x=[],w=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let v=0;v<x.length;v++){let b=x[v];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){x=E,w=x.length>0&&x[0].isRenderPass===!0;let S=o.width,v=o.height;x.length>0&&a===null&&(a=new Qe(S,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(S,v,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&x.some(F=>F.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ms(S,v),r===!0&&(c.format=vs,c.type=Er)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let F=0;F<x.length;F++){let P=x[F];P.setSize&&P.setSize(S,v),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,S){if(p||E.toneMapping===Ji&&x.length===0)return!1;if(_=S,S!==null){let v=S.width,b=S.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return w===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return w},this.end=function(E,S){E.toneMapping=m,p=!0;let v=o,b=a;for(let F=0;F<x.length;F++){let P=x[F];P.enabled!==!1&&(P.render(E,b,v,S),P.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(d!==E.outputColorSpace||g!==E.toneMapping){d=E.outputColorSpace,g=E.toneMapping,f.defines={},ie.getTransfer(d)===de&&(f.defines.SRGB_TRANSFER="");let F=Oy[g];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(h,u),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A.dispose(),f.dispose()}}var im=new xn,sm=new ms(1,1),rm=new Ta(1),om=new ga,am=new uc,lm=new Ea,Up=[],Np=[],zp=new Float32Array(16),Op=new Float32Array(9),kp=new Float32Array(4);function Po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function TA(i,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),rn(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Op.set(n),i.uniformMatrix3fv(this.addr,!1,Op),rn(e,n)}}function Yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;zp.set(n),i.uniformMatrix4fv(this.addr,!1,zp),rn(e,n)}}function qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function CA(i){return i.version===0&&(i.compareFunction=vu,i.needsUpdate=!0),i}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=CA(sm):r=im,e.setTexture2D(t||r,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||am,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=CA(rm):r=lm,e.setTextureCube(t||r,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||om,s)}function o1(i){switch(i){case 5126:return Gy;case 35664:return Hy;case 35665:return Vy;case 35666:return Qy;case 35674:return Wy;case 35675:return Xy;case 35676:return Yy;case 5124:case 35670:return qy;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Zy;case 5125:return jy;case 36294:return $y;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(i,t){i.uniform1fv(this.addr,t)}function l1(i,t){let e=Po(t,this.size,2);i.uniform2fv(this.addr,e)}function c1(i,t){let e=Po(t,this.size,3);i.uniform3fv(this.addr,e)}function A1(i,t){let e=Po(t,this.size,4);i.uniform4fv(this.addr,e)}function h1(i,t){let e=Po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u1(i,t){let e=Po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f1(i,t){let e=Po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d1(i,t){i.uniform1iv(this.addr,t)}function p1(i,t){i.uniform2iv(this.addr,t)}function m1(i,t){i.uniform3iv(this.addr,t)}function g1(i,t){i.uniform4iv(this.addr,t)}function v1(i,t){i.uniform1uiv(this.addr,t)}function x1(i,t){i.uniform2uiv(this.addr,t)}function y1(i,t){i.uniform3uiv(this.addr,t)}function _1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){let n=this.cache,s=t.length,r=TA(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=CA(sm):o=im;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M1(i,t,e){let n=this.cache,s=t.length,r=TA(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||am,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=TA(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=CA(rm):o=lm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function S1(i,t,e){let n=this.cache,s=t.length,r=TA(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||om,r[o])}function E1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return A1;case 35674:return h1;case 35675:return u1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return v1;case 36294:return x1;case 36295:return y1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}var Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function Gp(i,t){i.seq.push(t),i.map[t.id]=t}function T1(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gp(e,c===void 0?new Nu(a,i,t):new zu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ou(a),Gp(e,f)),e=f}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);T1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C1=37297,B1=0;function P1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vp=new Qt;function R1(i){ie._getMatrix(Vp,ie.workingColorSpace,i);let t=`mat3( ${Vp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case da:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P1(i.getShaderSource(t),a)}else return r}function I1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D1={[ka]:"Linear",[Ga]:"Reinhard",[Ha]:"Cineon",[Va]:"ACESFilmic",[Wa]:"AgX",[br]:"Neutral",[Qa]:"Custom"};function L1(i,t){let e=D1[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var SA=new I;function F1(){ie.getLuminanceCoefficients(SA);let i=SA.x.toFixed(4),t=SA.y.toFixed(4),e=SA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function N1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nl(i){return i!==""}function Wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(O1,k1)}function k1(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(G1,H1)}function H1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var V1={[wr]:"SHADOWMAP_TYPE_PCF",[bo]:"SHADOWMAP_TYPE_VSM"};function Q1(i){return V1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W1={[Eo]:"ENVMAP_MODE_REFRACTION"};function X1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y1={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function q1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y1[i.combine]||"ENVMAP_BLENDING_NONE"}function J1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=X1(e),f=q1(e),h=U1(e),u=N1(r),d=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(nl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(nl).join(`
`),p.length>0&&(p+=`
`)):(g=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),p=[qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ji?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nl).join(`
`)),o=ku(o),o=Wp(o,e),o=Xp(o,e),a=ku(a),a=Wp(a,e),a=Xp(a,e),o=Yp(o),a=Yp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+g+o,x=m+p+a,w=Hp(s,s.VERTEX_SHADER,_),E=Hp(s,s.FRAGMENT_SHADER,x);s.attachShader(d,w),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",O=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(E)||"",T=L.trim(),G=O.trim(),H=V.trim(),z=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,w,E);else{let R=Qp(s,w,"vertex"),k=Qp(s,E,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+R+`
`+k)}else T!==""?Nt("WebGLProgram: Program Info Log:",T):(G===""||H==="")&&(Z=!1);Z&&(P.diagnostics={runnable:z,programLog:T,vertexShader:{log:G,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(E),v=new Co(s,d),b=z1(s,d)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(d,C1)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=E,this}var K1=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hu(t),e.set(t,n)),n}},Hu=class{constructor(t){this.id=K1++,this.code=t,this.usedTimes=0}};function Z1(i){return i===Ks||i===Za||i===ja}function j1(i,t,e,n,s,r){let o=new va,a=new Gu,l=new Set,c=[],A=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,b,F,P,L,O){let V=P.fog,T=L.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||G,H),Z=h[v.type],R=n.precision;v.precision!==null&&(R=n.getMaxPrecision(v.precision),R!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",R,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Y=k!==void 0?k.length:0,it=0;T.morphAttributes.position!==void 0&&(it=1),T.morphAttributes.normal!==void 0&&(it=2),T.morphAttributes.color!==void 0&&(it=3);let St,J,lt,mt;if(Z){let _t=Zi[Z];St=_t.vertexShader,J=_t.fragmentShader}else{St=v.vertexShader,J=v.fragmentShader;let _t=a.getVertexShaderStage(v),we=a.getFragmentShaderStage(v);a.update(v,_t,we),lt=_t.id,mt=we.id}let Ot=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Wt=L.isInstancedMesh===!0,ke=L.isBatchedMesh===!0,kt=!!v.map,he=!!v.matcap,_e=!!z,$t=_e&&z.isPMREMTexture===!0,je=!!v.aoMap,Ge=!!v.lightMap,bn=!!v.bumpMap&&v.wireframe===!1,Be=!!v.normalMap,Ai=!!v.displacementMap,Ve=!!v.emissiveMap,Sn=!!v.metalnessMap,qn=!!v.roughnessMap,$e=v.anisotropy>0,N=v.clearcoat>0,Nn=v.diffuseRoughness>0,Ee=v.dispersion>0,xe=v.retroreflectivity>0,dt=v.iridescence>0,tn=v.sheen>0,Gt=v.transmission>0,Xt=$e&&!!v.anisotropyMap,C=N&&!!v.clearcoatMap,y=N&&!!v.clearcoatNormalMap,W=N&&!!v.clearcoatRoughnessMap,rt=Nn&&!!v.diffuseRoughnessMap,et=dt&&!!v.iridescenceMap,At=dt&&!!v.iridescenceThicknessMap,gt=tn&&!!v.sheenColorMap,j=tn&&!!v.sheenRoughnessMap,$=!!v.specularMap,ut=!!v.specularColorMap,D=!!v.specularIntensityMap,tt=Gt&&!!v.transmissionMap,K=Gt&&!!v.thicknessMap,ft=!!v.gradientMap,ct=!!v.alphaMap,ht=v.alphaTest>0,It=!!v.alphaHash,te=!!v.extensions,ot=Ji;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ut=$t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,jt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:J,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:R,batching:ke,batchingColor:ke&&L._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&L.instanceColor!==null,instancingMorph:Wt&&L.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:he,envMap:_e,envMapMode:_e&&z.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ut.length-1:null,envMapSize:$t?Ut[0].width:null,aoMap:je,lightMap:Ge,bumpMap:bn,normalMap:Be,displacementMap:Ai,emissiveMap:Ve,normalMapObjectSpace:Be&&v.normalMapType===gp,normalMapTangentSpace:Be&&v.normalMapType===$a,packedNormalMap:Be&&v.normalMapType===$a&&Z1(v.normalMap.format),metalnessMap:Sn,roughnessMap:qn,anisotropy:$e,anisotropyMap:Xt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Nn,diffuseRoughnessMap:rt,dispersion:Ee,retroreflection:xe,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:At,sheen:tn,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:$,specularColorMap:ut,specularIntensityMap:D,transmission:Gt,transmissionMap:tt,thicknessMap:K,gradientMap:ft,opaque:v.transparent===!1&&v.blending===So&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:ht,alphaHash:It,combine:v.combine,mapUv:kt&&u(v.map.channel),aoMapUv:je&&u(v.aoMap.channel),lightMapUv:Ge&&u(v.lightMap.channel),bumpMapUv:bn&&u(v.bumpMap.channel),normalMapUv:Be&&u(v.normalMap.channel),displacementMapUv:Ai&&u(v.displacementMap.channel),emissiveMapUv:Ve&&u(v.emissiveMap.channel),metalnessMapUv:Sn&&u(v.metalnessMap.channel),roughnessMapUv:qn&&u(v.roughnessMap.channel),anisotropyMapUv:Xt&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(v.sheenRoughnessMap.channel),specularMapUv:$&&u(v.specularMap.channel),specularColorMapUv:ut&&u(v.specularColorMap.channel),specularIntensityMapUv:D&&u(v.specularIntensityMap.channel),transmissionMapUv:tt&&u(v.transmissionMap.channel),thicknessMapUv:K&&u(v.thicknessMap.channel),alphaMapUv:ct&&u(v.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Be||$e),vertexNormals:!!T.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!T.attributes.uv&&(kt||ct),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||T.attributes.normal===void 0&&Be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===de,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===de,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Rn,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)b.push(F),b.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(p(b,v),m(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=h[v.type],F;if(b){let P=Zi[b];F=_s.clone(P.uniforms)}else F=v.uniforms;return F}function x(v,b){let F=A.get(b);return F!==void 0?++F.usedTimes:(F=new J1(i,b,v,s),c.push(F),A.set(b,F)),F}function w(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),A.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:_,acquireProgram:x,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function $1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,d,g,p,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:u,material:d,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:p,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=u,_.material=d,_.materialVariant=o(h),_.groupOrder=g,_.renderOrder=h.renderOrder,_.z=p,_.group=m),t++,_}function l(h,u,d,g,p,m,_){_.reversedDepth===!0&&(p=-p);let x=a(h,u,d,g,p,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function c(h,u,d,g,p,m){let _=a(h,u,d,g,p,m);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function A(h,u){e.length>1&&e.sort(h||t_),n.length>1&&n.sort(u||Jp),s.length>1&&s.sort(u||Jp)}function f(){for(let h=t,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:A}}function e_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kp,i.set(n,[o])):s>=r.length?(o=new Kp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new bt};break;case"SpotLight":e={position:new I,direction:new I,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){let t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new zt,o=new zt;function a(c){let A=0,f=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,d=0,g=0,p=0,m=0,_=0,x=0,w=0,E=0,S=0,v=0,b=0,F=0,P=0;c.sort(r_);for(let O=0,V=c.length;O<V;O++){let T=c[O],G=T.color,H=T.intensity,z=T.distance,Z=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ks?Z=T.shadow.map.texture:Z=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)A+=G.r*H,f+=G.g*H,h+=G.b*H;else if(T.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(T.sh.coefficients[R],H);P++}else if(T.isSunLight){let R=t.get(T);if(R.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,Y=e.get(T);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[d]=Y,n.sunShadowMap[d]=Z;let it=k.getViewportCount();for(let St=0;St<it;St++)n.sunShadowMatrix[g+St]=k.getMatrix(St),n.sunShadowCascade[g+St]=k._cascadeData[St];g+=it,d++}n.sun[u]=R,u++}else if(T.isDirectionalLight){let R=t.get(T);if(R.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,Y=e.get(T);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=T.shadow.matrix,E++}n.directional[p]=R,p++}else if(T.isSpotLight){let R=t.get(T);R.position.setFromMatrixPosition(T.matrixWorld),R.color.copy(G).multiplyScalar(H),R.distance=z,R.coneCos=Math.cos(T.angle),R.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),R.decay=T.decay,n.spot[_]=R;let k=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,k.updateMatrices(T),T.castShadow&&F++),n.spotLightMatrix[_]=k.matrix,T.castShadow){let Y=e.get(T);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=Z,v++}_++}else if(T.isRectAreaLight){let R=t.get(T);R.color.copy(G).multiplyScalar(H),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=R,x++}else if(T.isPointLight){let R=t.get(T);if(R.color.copy(T.color).multiplyScalar(T.intensity),R.distance=T.distance,R.decay=T.decay,T.castShadow){let k=T.shadow,Y=e.get(T);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=R,m++}else if(T.isHemisphereLight){let R=t.get(T);R.skyColor.copy(T.color).multiplyScalar(H),R.groundColor.copy(T.groundColor).multiplyScalar(H),n.hemi[w]=R,w++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=f,n.ambient[2]=h;let L=n.hash;(L.sunLength!==u||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==x||L.hemiLength!==w||L.numSunShadows!==d||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==b||L.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=p,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=w,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,L.sunLength=u,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=x,L.hemiLength=w,L.numSunShadows=d,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=b,L.numLightProbes=P,n.version=s_++)}function l(c,A){let f=0,h=0,u=0,d=0,g=0,p=0,m=A.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){let w=c[_];if(w.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(w.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Zp(i){let t=new o_(i),e=[],n=[],s=[];function r(f){A.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function a_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Zp(i),t.set(s,[a])):r>=o.length?(a=new Zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,A_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],h_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],jp=new zt,el=new I,Uu=new I;function u_(i,t,e){let n=new Qs,s=new xt,r=new xt,o=new Me,a=new _c,l=new wc,c={},A=e.maxTextureSize,f={[qs]:en,[en]:qs,[Rn]:Rn},h=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let d=new De;d.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ve(d,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let m=this.type;this.render=function(S,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Yd&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(gs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=m!==this.type;V&&v.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(G=>G.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,G=S.length;T<G;T++){let H=S[T],z=H.shadow;if(z===void 0){Nt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=R,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===bo){if(H.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qe(s.x,s.y,{format:Ks,type:nn,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ms(s.x,s.y,pi),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=ds,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=fn,z.map.depthTexture.magFilter=fn}else H.isPointLight?(z.map=new il(s.x),z.map.depthTexture=new Ta(s.x,zi)):(z.map=new Qe(s.x,s.y),z.map.depthTexture=new ms(s.x,s.y,zi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=ds,this.type===wr?(z.map.depthTexture.compareFunction=R?gu:mu,z.map.depthTexture.minFilter=Gn,z.map.depthTexture.magFilter=Gn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=fn,z.map.depthTexture.magFilter=fn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,b);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let it=0;it<k;it++){let St=z.getCamera(it);if(H.isPointLight){let J=z.camera,lt=z.matrix,mt=H.distance||J.far;mt!==J.far&&(J.far=mt,J.updateProjectionMatrix()),el.setFromMatrixPosition(H.matrixWorld),J.position.copy(el),Uu.copy(J.position),Uu.add(A_[it]),J.up.copy(h_[it]),J.lookAt(Uu),J.updateMatrixWorld(),lt.makeTranslation(-el.x,-el.y,-el.z),jp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jp,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,it),i.clear();else{it===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(it);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o)}n=z.getFrustum(it),w(v,b,St,H,Y,this.type)}z.isPointLightShadow!==!0&&this.type===bo&&_(z,b),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,P,L)};function _(S,v){let b=t.update(g);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Qe(s.x,s.y,{format:Ks,type:nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,h,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,u,g,null)}function x(S,v,b,F){let P=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)P=L;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=P.uuid,V=v.uuid,T=c[O];T===void 0&&(T={},c[O]=T);let G=T[V];G===void 0&&(G=P.clone(),T[V]=G,v.addEventListener("dispose",E)),P=G}if(P.visible=v.visible,P.wireframe=v.wireframe,F===bo?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=b}return P}function w(S,v,b,F,P,L){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===bo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let T=t.update(S),G=S.material;if(Array.isArray(G)){let H=T.groups;for(let z=0,Z=H.length;z<Z;z++){let R=H[z],k=G[R.materialIndex];if(k&&k.visible){let Y=x(S,k,F,L);S.onBeforeShadow(i,S,v,b,T,Y,R),i.renderBufferDirect(b,null,T,Y,S,R),S.onAfterShadow(i,S,v,b,T,Y,R)}}}else if(G.visible){let H=x(S,G,F,L);S.onBeforeShadow(i,S,v,b,T,H,null),i.renderBufferDirect(b,null,T,H,S,null),S.onAfterShadow(i,S,v,b,T,H,null)}}let V=S.children;for(let T=0,G=V.length;T<G;T++)w(V[T],v,b,F,P,L)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let F=c[b],P=S.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function f_(i,t){function e(){let D=!1,tt=new Me,K=null,ft=new Me(0,0,0,0);return{setMask:function(ct){K!==ct&&!D&&(i.colorMask(ct,ct,ct,ct),K=ct)},setLocked:function(ct){D=ct},setClear:function(ct,ht,It,te,ot){ot===!0&&(ct*=te,ht*=te,It*=te),tt.set(ct,ht,It,te),ft.equals(tt)===!1&&(i.clearColor(ct,ht,It,te),ft.copy(tt))},reset:function(){D=!1,K=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,K=null,ft=null,ct=null;return{setReversed:function(ht){if(tt!==ht){let It=t.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let te=ct;ct=null,this.setClear(te)}},getReversed:function(){return tt},setTest:function(ht){ht?yt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(ht){K!==ht&&!D&&(i.depthMask(ht),K=ht)},setFunc:function(ht){if(tt&&(ht=Tp[ht]),ft!==ht){switch(ht){case ec:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=ht}},setLocked:function(ht){D=ht},setClear:function(ht){ct!==ht&&(ct=ht,tt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){D=!1,K=null,ft=null,ct=null,tt=!1}}}function s(){let D=!1,tt=null,K=null,ft=null,ct=null,ht=null,It=null,te=null,ot=null;return{setTest:function(Ut){D||(Ut?yt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!D&&(i.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,jt,_t){(K!==Ut||ft!==jt||ct!==_t)&&(i.stencilFunc(Ut,jt,_t),K=Ut,ft=jt,ct=_t)},setOp:function(Ut,jt,_t){(ht!==Ut||It!==jt||te!==_t)&&(i.stencilOp(Ut,jt,_t),ht=Ut,It=jt,te=_t)},setLocked:function(Ut){D=Ut},setClear:function(Ut){ot!==Ut&&(i.clearStencil(Ut),ot=Ut)},reset:function(){D=!1,tt=null,K=null,ft=null,ct=null,ht=null,It=null,te=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,A={},f={},h={},u=new WeakMap,d=[],g=null,p=!1,m=null,_=null,x=null,w=null,E=null,S=null,v=null,b=new bt(0,0,0),F=0,P=!1,L=null,O=null,V=null,T=null,G=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=Z>=1):R.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=Z>=2);let k=null,Y={},it=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),J=new Me().fromArray(it),lt=new Me().fromArray(St);function mt(D,tt,K,ft){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(D,ht),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<K;It++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Ot={};Ot[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(co),bn(!1),Be(su),yt(i.CULL_FACE),je(gs);function yt(D){A[D]!==!0&&(i.enable(D),A[D]=!0)}function Wt(D){A[D]!==!1&&(i.disable(D),A[D]=!1)}function ke(D,tt){return h[D]!==tt?(i.bindFramebuffer(D,tt),h[D]=tt,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function kt(D,tt){let K=d,ft=!1;if(D){K=u.get(tt),K===void 0&&(K=[],u.set(tt,K));let ct=D.textures;if(K.length!==ct.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,It=ct.length;ht<It;ht++)K[ht]=i.COLOR_ATTACHMENT0+ht;K.length=ct.length,ft=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ft=!0);ft&&i.drawBuffers(K)}function he(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let _e={[Mr]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};_e[Zd]=i.MIN,_e[jd]=i.MAX;let $t={[$d]:i.ZERO,[tp]:i.ONE,[ep]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function je(D,tt,K,ft,ct,ht,It,te,ot,Ut){if(D===gs){p===!0&&(Wt(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),D!==qd){if(D!==m||Ut!==P){if((_!==Mr||E!==Mr)&&(i.blendEquation(i.FUNC_ADD),_=Mr,E=Mr),Ut)switch(D){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",D);break}else switch(D){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",D);break}x=null,w=null,S=null,v=null,b.set(0,0,0),F=0,m=D,P=Ut}return}ct=ct||tt,ht=ht||K,It=It||ft,(tt!==_||ct!==E)&&(i.blendEquationSeparate(_e[tt],_e[ct]),_=tt,E=ct),(K!==x||ft!==w||ht!==S||It!==v)&&(i.blendFuncSeparate($t[K],$t[ft],$t[ht],$t[It]),x=K,w=ft,S=ht,v=It),(te.equals(b)===!1||ot!==F)&&(i.blendColor(te.r,te.g,te.b,ot),b.copy(te),F=ot),m=D,P=!1}function Ge(D,tt){D.side===Rn?Wt(i.CULL_FACE):yt(i.CULL_FACE);let K=D.side===en;tt&&(K=!K),bn(K),D.blending===So&&D.transparent===!1?je(gs):je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;a.setTest(ft),ft&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bn(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function Be(D){D!==Wd?(yt(i.CULL_FACE),D!==O&&(D===su?i.cullFace(i.BACK):D===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),O=D}function Ai(D){D!==V&&(z&&i.lineWidth(D),V=D)}function Ve(D,tt,K){D?(yt(i.POLYGON_OFFSET_FILL),(T!==tt||G!==K)&&(T=tt,G=K,o.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Wt(i.POLYGON_OFFSET_FILL)}function Sn(D){D?yt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function qn(D){D===void 0&&(D=i.TEXTURE0+H-1),k!==D&&(i.activeTexture(D),k=D)}function $e(D,tt,K){K===void 0&&(k===null?K=i.TEXTURE0+H-1:K=k);let ft=Y[K];ft===void 0&&(ft={type:void 0,texture:void 0},Y[K]=ft),(ft.type!==D||ft.texture!==tt)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(D,tt||Ot[D]),ft.type=D,ft.texture=tt)}function N(){let D=Y[k];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Nn(){try{i.compressedTexImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function xe(){try{i.texSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function dt(){try{i.texSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function tn(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function Xt(){try{i.texStorage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function y(){try{i.texImage2D(...arguments)}catch(D){Vt("WebGLState:",D)}}function W(){try{i.texImage3D(...arguments)}catch(D){Vt("WebGLState:",D)}}function rt(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function et(D,tt){f[D]!==tt&&(i.pixelStorei(D,tt),f[D]=tt)}function At(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function gt(D){lt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),lt.copy(D))}function j(D,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let ft=K.get(D);ft===void 0&&(ft=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,ft,ft),K.set(D,ft))}function $(D,tt,K){let ct=c.get(tt).get(D);l[ct]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,K),l[ct]=K)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},f={},k=null,Y={},h={},l={},u=new WeakMap,d=[],g=null,p=!1,m=null,_=null,x=null,w=null,E=null,S=null,v=null,b=new bt(0,0,0),F=0,P=!1,L=null,O=null,V=null,T=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Wt,bindFramebuffer:ke,drawBuffers:kt,useProgram:he,setBlending:je,setMaterial:Ge,setFlipSided:bn,setCullFace:Be,setLineWidth:Ai,setPolygonOffset:Ve,setScissorTest:Sn,activeTexture:qn,bindTexture:$e,unbindTexture:N,compressedTexImage2D:Nn,compressedTexImage3D:Ee,texImage2D:y,texImage3D:W,pixelStorei:et,getParameter:rt,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:Xt,texStorage3D:C,texSubImage2D:xe,texSubImage3D:dt,compressedTexSubImage2D:tn,compressedTexSubImage3D:Gt,scissor:At,viewport:gt,reset:ut}}function d_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,A=new WeakMap,f=new Set,h,u=new WeakMap,d=new Set,g=new FinalizationRegistry(C=>d.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return p?new OffscreenCanvas(C,y):pa("canvas")}function _(C,y,W){let rt=1,et=Xt(C);if((et.width>W||et.height>W)&&(rt=W/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let At=Math.floor(rt*et.width),gt=Math.floor(rt*et.height);h===void 0&&(h=m(At,gt));let j=y?m(At,gt):h;return j.width=At,j.height=gt,j.getContext("2d").drawImage(C,0,0,At,gt),Nt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+At+"x"+gt+")."),j}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function x(C){return C.generateMipmaps}function w(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,W,rt,et,At=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),W===i.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),y===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),W===i.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),W===i.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let $=At?da:ie.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=$===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),W===i.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(C,y){let W;return C?y===null||y===zi||y===Er?W=i.DEPTH24_STENCIL8:y===pi?W=i.DEPTH32F_STENCIL8:y===To&&(W=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===Er?W=i.DEPTH_COMPONENT24:y===pi?W=i.DEPTH_COMPONENT32F:y===To&&(W=i.DEPTH_COMPONENT16),W}function b(C,y){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Gn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function F(C){let y=new WeakRef(C);n.get(C).__ref=y,d.add(y),g.register(C,y,y)}function P(C){let y=n.get(C).__ref;y!==void 0&&(d.delete(y),g.unregister(y))}function L(C){V(C.target)}function O(C){T(C.target)}function V(C){C.removeEventListener("dispose",L),P(C),H(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&f.delete(C)}function T(C){C.removeEventListener("dispose",O),P(C),Z(C)}function G(){for(let C of d){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?T(y):V(y))}d.clear(),f.clear()}function H(C){let y=n.get(C);if(y.__webglInit===void 0)return;let W=C.source,rt=u.get(W);if(rt){let et=rt[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(C),Object.keys(rt).length===0&&u.delete(W)}n.remove(C)}function z(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let W=C.source,rt=u.get(W);delete rt[y.__cacheKey],o.memory.textures--}function Z(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&V(W),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let At=0;At<y.__webglFramebuffer[et].length;At++)i.deleteFramebuffer(y.__webglFramebuffer[et][At]);else i.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)i.deleteFramebuffer(y.__webglFramebuffer[et]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let rt=C.textures;for(let et=0,At=rt.length;et<At;et++){let gt=n.get(rt[et]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(rt[et])}n.remove(C)}let R=0;function k(){R=0}function Y(){return R}function it(C){R=C}function St(){let C=R;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function J(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function lt(C,y){let W=n.get(C);if(C.isVideoTexture&&tn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let rt=C.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,C,y);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function mt(C,y){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Ge(W,C,y);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function Ot(C,y){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Ge(W,C,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function yt(C,y){let W=n.get(C);if(C.version>0&&W.__version!==C.version){bn(W,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let Wt={[gr]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},ke={[fn]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[Xa]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},kt={[xp]:i.NEVER,[vu]:i.ALWAYS,[yp]:i.LESS,[mu]:i.LEQUAL,[_p]:i.EQUAL,[gu]:i.GEQUAL,[wp]:i.GREATER,[Mp]:i.NOTEQUAL};function he(C,y){if(y.type===pi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Gn||y.magFilter===Oc||y.magFilter===Xa||y.magFilter===Ni||y.minFilter===Gn||y.minFilter===Oc||y.minFilter===Xa||y.minFilter===Ni)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Wt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Wt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Wt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ke[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ke[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,kt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==Xa&&y.minFilter!==Ni||y.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(C,y){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",L),F(y));let rt=y.source,et=u.get(rt);et===void 0&&(et={},u.set(rt,et));let At=J(y);if(At!==C.__cacheKey){et[At]===void 0&&(et[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[At].usedTimes++;let gt=et[C.__cacheKey];gt!==void 0&&(et[C.__cacheKey].usedTimes--,gt.usedTimes===0&&z(y)),C.__cacheKey=At,C.__webglTexture=et[At].texture}return W}function $t(C,y,W){return Math.floor(Math.floor(C/W)/y)}function je(C,y,W,rt){let At=C.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,rt,y.data);else{At.sort((D,tt)=>D.start-tt.start);let gt=0;for(let D=1;D<At.length;D++){let tt=At[gt],K=At[D],ft=tt.start+tt.count,ct=$t(K.start,y.width,4),ht=$t(tt.start,y.width,4);K.start<=ft+1&&ct===ht&&$t(K.start+K.count-1,y.width,4)===ct?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++gt,At[gt]=K)}At.length=gt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let D=0,tt=At.length;D<tt;D++){let K=At[D],ft=Math.floor(K.start/4),ct=Math.ceil(K.count/4),ht=ft%y.width,It=Math.floor(ft/y.width),te=ct,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,ht,It,te,ot,W,rt,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Ge(C,y,W){let rt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=i.TEXTURE_3D);let et=_e(C,y),At=y.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+W);let gt=n.get(At);if(At.version!==gt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ot=ie.getPrimaries(ie.workingColorSpace),Ut=y.colorSpace===xs?null:ie.getPrimaries(y.colorSpace),jt=y.colorSpace===xs||ot===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,s.maxTextureSize);$=Gt(y,$);let ut=r.convert(y.format,y.colorSpace),D=r.convert(y.type),tt=S(y.internalFormat,ut,D,y.normalized,y.colorSpace,y.isVideoTexture);he(rt,y);let K,ft=y.mipmaps,ct=y.isVideoTexture!==!0,ht=gt.__version===void 0||et===!0,It=At.dataReady,te=b(y,$);if(y.isDepthTexture)tt=v(y.format===vs,y.type),ht&&(ct?e.texStorage2D(i.TEXTURE_2D,1,tt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,tt,$.width,$.height,0,ut,D,null));else if(y.isDataTexture)if(ft.length>0){ct&&ht&&e.texStorage2D(i.TEXTURE_2D,te,tt,ft[0].width,ft[0].height);for(let ot=0,Ut=ft.length;ot<Ut;ot++)K=ft[ot],ct?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,ut,D,K.data):e.texImage2D(i.TEXTURE_2D,ot,tt,K.width,K.height,0,ut,D,K.data);y.generateMipmaps=!1}else ct?(ht&&e.texStorage2D(i.TEXTURE_2D,te,tt,$.width,$.height),It&&je(y,$,ut,D)):e.texImage2D(i.TEXTURE_2D,0,tt,$.width,$.height,0,ut,D,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ct&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,tt,ft[0].width,ft[0].height,$.depth);for(let ot=0,Ut=ft.length;ot<Ut;ot++)if(K=ft[ot],y.format!==Ti)if(ut!==null)if(ct){if(It)if(y.layerUpdates.size>0){let jt=Bu(K.width,K.height,y.format,y.type);for(let _t of y.layerUpdates){let we=K.data.subarray(_t*jt/K.data.BYTES_PER_ELEMENT,(_t+1)*jt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,_t,K.width,K.height,1,ut,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,$.depth,ut,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,tt,K.width,K.height,$.depth,0,K.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,$.depth,ut,D,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,tt,K.width,K.height,$.depth,0,ut,D,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ct&&ht&&e.texStorage2D(i.TEXTURE_2D,te,tt,ft[0].width,ft[0].height);for(let ot=0,Ut=ft.length;ot<Ut;ot++)K=ft[ot],y.format!==Ti?ut!==null?ct?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,ut,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,tt,K.width,K.height,0,K.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,ut,D,K.data):e.texImage2D(i.TEXTURE_2D,ot,tt,K.width,K.height,0,ut,D,K.data)}else if(y.isDataArrayTexture)if(ct){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,tt,$.width,$.height,$.depth),It)if(y.layerUpdates.size>0){let ot=Bu($.width,$.height,y.format,y.type);for(let Ut of y.layerUpdates){let jt=$.data.subarray(Ut*ot/$.data.BYTES_PER_ELEMENT,(Ut+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,$.width,$.height,1,ut,D,jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,D,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,$.width,$.height,$.depth,0,ut,D,$.data);else if(y.isData3DTexture)ct?(ht&&e.texStorage3D(i.TEXTURE_3D,te,tt,$.width,$.height,$.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,D,$.data)):e.texImage3D(i.TEXTURE_3D,0,tt,$.width,$.height,$.depth,0,ut,D,$.data);else if(y.isFramebufferTexture){if(ht)if(ct)e.texStorage2D(i.TEXTURE_2D,te,tt,$.width,$.height);else{let ot=$.width,Ut=$.height;for(let jt=0;jt<te;jt++)e.texImage2D(i.TEXTURE_2D,jt,tt,ot,Ut,0,ut,D,null),ot>>=1,Ut>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),$.parentNode!==ot){ot.appendChild($),f.add(y),ot.onpaint=Ut=>{let jt=Ut.changedElements;for(let _t of f)jt.includes(_t.image)&&(_t.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let jt=i.RGBA,_t=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,_t,we,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ct&&ht){let ot=Xt(ft[0]);e.texStorage2D(i.TEXTURE_2D,te,tt,ot.width,ot.height)}for(let ot=0,Ut=ft.length;ot<Ut;ot++)K=ft[ot],ct?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ut,D,K):e.texImage2D(i.TEXTURE_2D,ot,tt,ut,D,K);y.generateMipmaps=!1}else if(ct){if(ht){let ot=Xt($);e.texStorage2D(i.TEXTURE_2D,te,tt,ot.width,ot.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,D,$)}else e.texImage2D(i.TEXTURE_2D,0,tt,ut,D,$);x(y)&&y.mipmapsAutoUpdate===!0&&w(rt),gt.__version=At.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function bn(C,y,W){if(y.image.length!==6)return;let rt=_e(C,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let At=n.get(et);if(et.version!==At.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let gt=ie.getPrimaries(ie.workingColorSpace),j=y.colorSpace===xs?null:ie.getPrimaries(y.colorSpace),$=y.colorSpace===xs||gt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,tt=[];for(let _t=0;_t<6;_t++)!ut&&!D?tt[_t]=_(y.image[_t],!0,s.maxCubemapSize):tt[_t]=D?y.image[_t].image:y.image[_t],tt[_t]=Gt(y,tt[_t]);let K=tt[0],ft=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),ht=S(y.internalFormat,ft,ct,y.normalized,y.colorSpace),It=y.isVideoTexture!==!0,te=At.__version===void 0||rt===!0,ot=et.dataReady,Ut=b(y,K);he(i.TEXTURE_CUBE_MAP,y);let jt;if(y.isDepthTexture){if(ht=v(y.format===vs,y.type),te)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,K.width,K.height,0,ft,ct,null)}else if(ut){It&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ht,K.width,K.height);for(let _t=0;_t<6;_t++){jt=tt[_t].mipmaps;for(let we=0;we<jt.length;we++){let An=jt[we];y.format!==Ti?ft!==null?It?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we,0,0,An.width,An.height,ft,An.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we,ht,An.width,An.height,0,An.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we,0,0,An.width,An.height,ft,ct,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we,ht,An.width,An.height,0,ft,ct,An.data)}}}else{if(jt=y.mipmaps,It&&te){jt.length>0&&Ut++;let _t=Xt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ht,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(D){It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,tt[_t].width,tt[_t].height,ft,ct,tt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,tt[_t].width,tt[_t].height,0,ft,ct,tt[_t].data);for(let we=0;we<jt.length;we++){let Fs=jt[we].image[_t].image;It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we+1,0,0,Fs.width,Fs.height,ft,ct,Fs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we+1,ht,Fs.width,Fs.height,0,ft,ct,Fs.data)}}else{It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ft,ct,tt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,ft,ct,tt[_t]);for(let we=0;we<jt.length;we++){let An=jt[we];It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we+1,0,0,ft,ct,An.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,we+1,ht,ft,ct,An.image[_t])}}}x(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),At.__version=et.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Be(C,y,W,rt,et,At){let gt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),$=S(W.internalFormat,gt,j,W.normalized,W.colorSpace),ut=n.get(y),D=n.get(W);if(D.__renderTarget=y,!ut.__hasExternalTextures){let tt=Math.max(1,y.width>>At),K=Math.max(1,y.height>>At);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,At,$,tt,K,y.depth,0,gt,j,null):e.texImage2D(et,At,$,tt,K,0,gt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,D.__webglTexture,0,xe(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,D.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ai(C,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let rt=y.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,At=v(y.stencilBuffer,et),gt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),At,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),At,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,At,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,C)}else{let rt=y.textures;for(let et=0;et<rt.length;et++){let At=rt[et],gt=r.convert(At.format,At.colorSpace),j=r.convert(At.type),$=S(At.internalFormat,gt,j,At.normalized,At.colorSpace);dt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(y),$,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,y,W){let rt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(y.depthTexture);et.__renderTarget=y;let At=rt?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||At.width!==y.width||At.height!==y.height)&&(At.width=y.width,At.height=y.height,y.depthTexture.needsUpdate=!0),rt?yt(y.depthTexture,0):lt(y.depthTexture,0);let gt=et.__webglTexture,j=xe(y),$=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ut=y.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ds)dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,gt,0);else if(y.depthTexture.format===vs)dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(C){let y=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=rt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)Ve(y.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],C,0):Ve(y.__webglFramebuffer,C,0);else if(W){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=i.createRenderbuffer(),Ai(y.__webglDepthbuffer[rt],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=y.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,At)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ai(y.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(C,y,W){let rt=n.get(C);y!==void 0&&Be(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Sn(C)}function $e(C){let y=C.texture,W=n.get(C),rt=n.get(y);C.addEventListener("dispose",O),F(C);let et=C.textures,At=C.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=y.version,o.memory.textures++),At){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let $=0;$<y.mipmaps.length;$++)W.__webglFramebuffer[j][$]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(gt)for(let j=0,$=et.length;j<$;j++){let ut=n.get(et[j]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&dt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let $=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let ut=r.convert($.format,$.colorSpace),D=r.convert($.type),tt=S($.internalFormat,ut,D,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),K=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ai(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),he(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Be(W.__webglFramebuffer[j][$],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Be(W.__webglFramebuffer[j],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);x(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,$=et.length;j<$;j++){let ut=et[j],D=n.get(ut),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),he(tt,ut),Be(W.__webglFramebuffer,C,ut,i.COLOR_ATTACHMENT0+j,tt,0),x(ut)&&w(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),he(j,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Be(W.__webglFramebuffer[$],C,y,i.COLOR_ATTACHMENT0,j,$);else Be(W.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,j,0);x(y)?w(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Sn(C)}function N(C){let y=C.textures;for(let W=0,rt=y.length;W<rt;W++){let et=y[W];if(x(et)&&et.mipmapsAutoUpdate===!0){let At=E(C),gt=n.get(et).__webglTexture;e.bindTexture(At,gt),w(At),e.unbindTexture()}}}let Nn=[];function Ee(C){if(C.samples>0){if(dt(C)===!1){let y=C.textures,W=C.width,rt=C.height,et=i.COLOR_BUFFER_BIT,At=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(C),j=y.length>1;if(j)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ut]);let D=n.get(y[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,et,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Nn.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ut]);let D=n.get(y[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xe(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tn(C){let y=o.render.frame;A.get(C)!==y&&(A.set(C,y),C.update())}function Gt(C,y){let W=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==fa&&W!==xs&&(ie.getTransfer(W)===de?(rt!==Ti||et!==$n)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",W)),y}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=k,this.getTextureUnits=Y,this.setTextureUnits=it,this.setTexture2D=lt,this.setTexture2DArray=mt,this.setTexture3D=Ot,this.setTextureCube=yt,this.rebindTextures=qn,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=dt,this.dispose=G}function p_(i,t){function e(n,s=xs){let r,o=ie.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===hu)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===pu)return i.RGB;if(n===Ti)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===Ya||n===qa||n===Ja||n===Ka)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===qc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===jc||n===$c||n===tA||n===eA||n===Za||n===nA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===jc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tA)return r.COMPRESSED_R11_EAC;if(n===eA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===nA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===iA||n===sA||n===rA||n===oA||n===aA||n===lA||n===cA||n===AA||n===hA||n===uA||n===fA||n===dA||n===pA||n===mA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===iA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===AA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mA)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gA||n===vA||n===xA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gA)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yA||n===_A||n===ja||n===wA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_A)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,A=null,f=null,h=null,u=null,d=null,g=typeof XRWebGLBinding<"u",p=new Vu,m={},_=e.getContextAttributes(),x=null,w=null,E=[],S=[],v=new xt,b=null,F=null,P=new kn;P.viewport=new Me;let L=new kn;L.viewport=new Me;let O=[P,L],V=new Lc,T=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=E[J];return lt===void 0&&(lt=new po,E[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=E[J];return lt===void 0&&(lt=new po,E[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=E[J];return lt===void 0&&(lt=new po,E[J]=lt),lt.getHandSpace()};function H(J){let lt=S.indexOf(J.inputSource);if(lt===-1)return;let mt=E[lt];mt!==void 0&&(mt.update(J.inputSource,J.frame,c||o),mt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<E.length;J++){let lt=S[J];lt!==null&&(S[J]=null,E[J].disconnect(lt))}T=null,G=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(x),u=null,h=null,f=null,s=null,w=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ot=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=_.stencil?vs:ds,Ot=_.stencil?Er:zi);let Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Wt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new Qe(h.textureWidth,h.textureHeight,{format:Ti,type:$n,depthTexture:new ms(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Qe(u.framebufferWidth,u.framebufferHeight,{format:Ti,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(J){for(let lt=0;lt<J.removed.length;lt++){let mt=J.removed[lt],Ot=S.indexOf(mt);Ot>=0&&(S[Ot]=null,E[Ot].disconnect(mt))}for(let lt=0;lt<J.added.length;lt++){let mt=J.added[lt],Ot=S.indexOf(mt);if(Ot===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=S.length){S.push(mt),Ot=Wt;break}else if(S[Wt]===null){S[Wt]=mt,Ot=Wt;break}if(Ot===-1)break}let yt=E[Ot];yt&&yt.connect(mt)}}function R(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,mt=J.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),V.near=L.near=P.near=lt,V.far=L.far=P.far=mt,(T!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),T=V.near,G=V.far),V.layers.mask=J.layers.mask|6,P.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ot=J.parent,yt=V.cameras;R(V,Ot);for(let Wt=0;Wt<yt.length;Wt++)R(yt[Wt],Ot);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),k(J,V,Ot)};function k(J,lt,mt){mt===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=uo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return m[J]};let Y=null;function it(J,lt){if(A=lt.getViewerPose(c||o),d=lt,A!==null){let mt=A.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let Ot=!1;mt.length!==V.cameras.length&&(V.cameras.length=0,Ot=!0);for(let kt=0;kt<mt.length;kt++){let he=mt[kt],_e=null;if(u!==null)_e=u.getViewport(he);else{let je=f.getViewSubImage(h,he);_e=je.viewport,kt===0&&(t.setRenderTargetTextures(w,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(w))}let $t=O[kt];$t===void 0&&($t=new kn,$t.layers.enable(kt),$t.viewport=new Me,O[kt]=$t),$t.matrix.fromArray(he.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(he.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(_e.x,_e.y,_e.width,_e.height),kt===0&&(V.matrix.copy($t.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ot===!0&&V.cameras.push($t)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let kt=f.getDepthInformation(mt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(yt&&yt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<mt.length;kt++){let he=mt[kt].camera;if(he){let _e=m[he];_e||(_e=new Ca,m[he]=_e);let $t=f.getCameraImage(he);_e.sourceTexture=$t}}}}for(let mt=0;mt<E.length;mt++){let Ot=S[mt],yt=E[mt];Ot!==null&&yt!==void 0&&yt.update(Ot,lt,c||o)}Y&&Y(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),d=null}let St=new $p;St.setAnimationLoop(it),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}},v_=new zt,cm=new Qt;cm.set(-1,0,0,0,1,0,0,0,1);function x_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Eu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,x,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),A(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&u(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),x=_.envMap,w=_.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(w)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function o(_,x){let w=x.program;n.uniformBlockBinding(_,w,s[_.id])}function a(_,x){let w=s[_.id];w===void 0&&(d(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",p));let E=x.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let x=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(_){let x=s[_.id],w=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,v=w.length;S<v;S++){let b=w[S];if(Array.isArray(b))for(let F=0,P=b.length;F<P;F++)A(b[F],S,F,E);else A(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(_,x,w,E){if(h(_,x,w,E)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let F=0;F<v.length;F++){let P=v[F],L=g(P,!0);f(P,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,x,w){typeof _=="number"||typeof _=="boolean"?x[w]=_:_.isMatrix3?(x[w]=_.elements[0],x[w+1]=_.elements[1],x[w+2]=_.elements[2],x[w+3]=0,x[w+4]=_.elements[3],x[w+5]=_.elements[4],x[w+6]=_.elements[5],x[w+7]=0,x[w+8]=_.elements[6],x[w+9]=_.elements[7],x[w+10]=_.elements[8],x[w+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-w),w):_.toArray(x,w)}function h(_,x,w,E){let S=_.value,v=x+"_"+w;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let b=E[v],F=!1;for(let P=0;P<S.length;P++)u(S[P],b,P)===!0&&(F=!0);return F}return u(S,E,v)}function u(_,x,w){if(x[w]===void 0)return typeof _=="number"||typeof _=="boolean"?x[w]=_:ArrayBuffer.isView(_)?x[w]=_.slice():x[w]=_.clone(),!0;{let E=x[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return x[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function d(_){let x=_.uniforms,w=0,E=16;for(let v=0,b=x.length;v<b;v++){let F=Array.isArray(x[v])?x[v]:[x[v]];for(let P=0,L=F.length;P<L;P++){let O=F[P],V=Array.isArray(O.value)?O.value:[O.value],T=Array.isArray(x[v])||Array.isArray(O.value),G=w;for(let z=0,Z=V.length;z<Z;z++){let R=V[z],k=g(R,T),Y=w%E,it=Y%k.boundary,St=Y+it;w+=it,St!==0&&E-St<k.storage&&(w+=E-St),z===0&&(G=w),w+=k.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((w-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let S=w%E;return S>0&&(w+=E-S),_.__size=w,_.__cache={},this}function g(_,x){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(_){let x=_.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function w_(){return Ki===null&&(Ki=new vo(__,16,16,Ks,nn),Ki.name="DFG_LUT",Ki.minFilter=Gn,Ki.magFilter=Gn,Ki.wrapS=Qi,Ki.wrapT=Qi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var EA=class{constructor(t={}){let{canvas:e=bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=$n}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=u,p=new Set([Xc,Wc,Qc]),m=new Set([$n,zi,To,Er,Gc,Hc]),_=new Uint32Array(4),x=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},E=null,S=null,v=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,O=null,V=null,T=null,G=null;this._outputColorSpace=vn;let H=0,z=0,Z=null,R=-1,k=null,Y=new Me,it=new Me,St=null,J=new bt(0),lt=0,mt=e.width,Ot=e.height,yt=1,Wt=null,ke=null,kt=new Me(0,0,mt,Ot),he=new Me(0,0,mt,Ot),_e=!1,$t=new Qs,je=new fc,Ge=!1,bn=!1,Be=new zt,Ai=new I,Ve=new Me,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function $e(){return Z===null?yt:1}let N=n;function Nn(M,U){return e.getContext(M,U)}let Ee,xe,dt,tn,Gt,Xt,C,y,W,rt,et,At,gt,j,$,ut,D,tt,K,ft,ct,ht,It;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let U="webgl2";if(N=Nn(U,M),N===null)throw Nn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(M){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Vt("WebGLRenderer: "+M.message),M}function te(){Ee=new Dy(N),Ee.init(),ct=new p_(N,Ee),xe=new wy(N,Ee,t,ct),dt=new f_(N,Ee),xe.reversedDepthBuffer&&h&&dt.buffers.depth.setReversed(!0),V=N.createFramebuffer(),T=N.createFramebuffer(),G=N.createFramebuffer(),tn=new Uy(N),Gt=new $1,Xt=new d_(N,Ee,dt,Gt,xe,ct,tn),C=new Iy(P),y=new z0(N),ht=new yy(N,y),W=new Ly(N,y,tn,ht),rt=new zy(N,W,y,ht,tn),tt=new Ny(N,xe,Xt),$=new My(Gt),et=new j1(P,C,Ee,xe,ht,$),At=new x_(P,Gt),gt=new e_,j=new a_(Ee),D=new xy(P,C,dt,rt,d,l),ut=new u_(P,rt,xe),It=new y_(N,tn,xe,dt),K=new _y(N,Ee,tn),ft=new Fy(N,Ee,tn),tn.programs=et.programs,P.capabilities=xe,P.extensions=Ee,P.properties=Gt,P.renderLists=gt,P.shadowMap=ut,P.state=dt,P.info=tn}g!==$n&&(F=new ky(g,e.width,e.height,a,s,r));let ot=new Qu(P,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(M){M!==void 0&&(yt=M,this.setSize(mt,Ot,!1))},this.getSize=function(M){return M.set(mt,Ot)},this.setSize=function(M,U,q=!0){if(ot.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=M,Ot=U,e.width=Math.floor(M*yt),e.height=Math.floor(U*yt),q===!0&&(e.style.width=M+"px",e.style.height=U+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(mt*yt,Ot*yt).floor()},this.setDrawingBufferSize=function(M,U,q){mt=M,Ot=U,yt=q,e.width=Math.floor(M*q),e.height=Math.floor(U*q),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(g===$n){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,U,q,Q){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,U,q,Q),dt.viewport(Y.copy(kt).multiplyScalar($e()).round())},this.getScissor=function(M){return M.copy(he)},this.setScissor=function(M,U,q,Q){M.isVector4?he.set(M.x,M.y,M.z,M.w):he.set(M,U,q,Q),dt.scissor(it.copy(he).multiplyScalar($e()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(M){dt.setScissorTest(_e=M)},this.setOpaqueSort=function(M){Wt=M},this.setTransparentSort=function(M){ke=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,q=!0){let Q=0;if(M){let X=!1;if(Z!==null){let vt=Z.texture.format;X=p.has(vt)}if(X){let vt=Z.texture.type,Et=m.has(vt),pt=D.getClearColor(),Mt=D.getClearAlpha(),Rt=pt.r,qt=pt.g,re=pt.b;Et?(_[0]=Rt,_[1]=qt,_[2]=re,_[3]=Mt,N.clearBufferuiv(N.COLOR,0,_)):(x[0]=Rt,x[1]=qt,x[2]=re,x[3]=Mt,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}U&&(Q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),D.dispose(),gt.dispose(),j.dispose(),Xt.dispose(),Gt.dispose(),C.dispose(),rt.dispose(),W.dispose(),ht.dispose(),It.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Zf),ot.removeEventListener("sessionend",jf),Ar.stop()};function Ut(M){M.preventDefault(),ma("WebGLRenderer: Context Lost."),L=!0}function jt(){ma("WebGLRenderer: Context Restored."),L=!1;let M=tn.autoReset,U=ut.enabled,q=ut.autoUpdate,Q=ut.needsUpdate,X=ut.type;te(),tn.autoReset=M,ut.enabled=U,ut.autoUpdate=q,ut.needsUpdate=Q,ut.type=X}function _t(M){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function we(M){let U=M.target;U.removeEventListener("dispose",we),An(U)}function An(M){Fs(M),Gt.remove(M)}function Fs(M){let U=Gt.get(M).programs;U!==void 0&&(U.forEach(function(q){et.releaseProgram(q)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,q,Q,X,vt){U===null&&(U=Sn);let Et=X.isMesh&&X.matrixWorld.determinantAffine()<0,pt=Mg(M,U,q,Q,X);dt.setMaterial(Q,Et);let Mt=q.index,Rt=1;if(Q.wireframe===!0){if(Mt=W.getWireframeAttribute(q),Mt===void 0)return;Rt=2}let qt=q.drawRange,re=q.attributes.position,Bt=qt.start*Rt,oe=(qt.start+qt.count)*Rt;vt!==null&&(Bt=Math.max(Bt,vt.start*Rt),oe=Math.min(oe,(vt.start+vt.count)*Rt)),Mt!==null?(Bt=Math.max(Bt,0),oe=Math.min(oe,Mt.count)):re!=null&&(Bt=Math.max(Bt,0),oe=Math.min(oe,re.count));let Xe=oe-Bt;if(Xe<0||Xe===1/0)return;ht.setup(X,Q,pt,q,Mt);let Pe,Ce=K;if(Mt!==null&&(Pe=y.get(Mt),Ce=ft,Ce.setIndex(Pe)),X.isMesh)Q.wireframe===!0?(dt.setLineWidth(Q.wireframeLinewidth*$e()),Ce.setMode(N.LINES)):Ce.setMode(N.TRIANGLES);else if(X.isLine){let En=Q.linewidth;En===void 0&&(En=1),dt.setLineWidth(En*$e()),X.isLineSegments?Ce.setMode(N.LINES):X.isLineLoop?Ce.setMode(N.LINE_LOOP):Ce.setMode(N.LINE_STRIP)}else X.isPoints?Ce.setMode(N.POINTS):X.isSprite&&Ce.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let En=X._multiDrawStarts,Pt=X._multiDrawCounts,zn=X._multiDrawCount,me=Mt?y.get(Mt).bytesPerElement:1,hr=Gt.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<zn;Tn++)hr.setValue(N,"_gl_DrawID",Tn),Ce.render(En[Tn]/me,Pt[Tn])}else if(X.isInstancedMesh)Ce.renderInstances(Bt,Xe,X.count);else if(q.isInstancedBufferGeometry){let En=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,En);Ce.renderInstances(Bt,Xe,Pt)}else Ce.render(Bt,Xe)};function Kf(M,U,q,Q){O!==null&&M.isNodeMaterial&&O.setObject(Q,M),Ge===!0&&$.setState(M,q,!1),M.transparent===!0&&M.side===Rn&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,Ko(M,U,Q),M.side=qs,M.needsUpdate=!0,Ko(M,U,Q),M.side=Rn):Ko(M,U,Q)}this.compile=function(M,U,q=null){q===null&&(q=M),O!==null&&O.renderStart(M,U,q),S=j.get(q),S.init(U),b.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==q&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),bn=this.localClippingEnabled,Ge=$.init(this.clippingPlanes,bn),Ge===!0&&$.setGlobalState(this.clippingPlanes,U),O!==null&&ut.render(S.state.shadowsArray,q,U);let Q=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Et=0;Et<vt.length;Et++){let pt=vt[Et];Kf(pt,q,U,X),Q.add(pt)}else Kf(vt,q,U,X),Q.add(vt)}),S=b.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(M,U,q=null){let Q=this.compile(M,U,q);return new Promise(X=>{function vt(){if(Q.forEach(function(Et){let Mt=Gt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&Q.delete(Et)}),Q.size===0){X(M);return}setTimeout(vt,10)}Ee.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let wh=null;function _g(M){wh&&wh(M)}function Zf(){Ar.stop()}function jf(){Ar.start()}let Ar=new $p;Ar.setAnimationLoop(_g),typeof self<"u"&&Ar.setContext(self),this.setAnimationLoop=function(M){wh=M,ot.setAnimationLoop(M),M===null?Ar.stop():Ar.start()},ot.addEventListener("sessionstart",Zf),ot.addEventListener("sessionend",jf),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(M,U);let q=ot.enabled===!0&&ot.isPresenting===!0,Q=F!==null&&(Z===null||q)&&F.begin(P,Z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,Z),S=j.get(M,b.length),S.init(U),S.state.textureUnits=Xt.getTextureUnits(),b.push(S),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?je.setFromArrayCamera(U):$t.setFromProjectionMatrix(Be,bi,U.reversedDepth),bn=this.localClippingEnabled,Ge=$.init(this.clippingPlanes,bn),E=gt.get(M,v.length),E.init(),v.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Et=P.xr.getDepthSensingMesh();Et!==null&&Mh(Et,U,-1/0,P.sortObjects)}Mh(M,U,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(Wt,ke),qn=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,qn&&D.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&$.beginShadows();let X=S.state.shadowsArray;if(ut.render(X,M,U),Ge===!0&&$.endShadows(),(Q&&F.hasRenderPass())===!1){let Et=E.opaque,pt=E.transmissive;if(S.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(pt.length>0)for(let Rt=0,qt=Mt.length;Rt<qt;Rt++){let re=Mt[Rt];td(Et,pt,M,re)}qn&&D.render(M);for(let Rt=0,qt=Mt.length;Rt<qt;Rt++){let re=Mt[Rt];$f(E,M,re,re.viewport)}}else pt.length>0&&td(Et,pt,M,U),qn&&D.render(M),$f(E,M,U)}Z!==null&&z===0&&(Xt.updateMultisampleRenderTarget(Z),Xt.updateRenderTargetMipmap(Z)),Q&&F.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),ht.resetDefaultState(),R=-1,k=null,b.pop(),b.length>0?(S=b[b.length-1],Xt.setTextureUnits(S.state.textureUnits),Ge===!0&&$.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Mh(M,U,q,Q){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Et=U.isArrayCamera?je:$t;if(!M.frustumCulled||M.intersectsFrustum(Et)){Q&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Be);let pt=rt.update(M),Mt=M.material;Mt.visible&&E.push(M,pt,Mt,q,Ve.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=U.isArrayCamera?je:$t;if(!M.frustumCulled||M.intersectsFrustum(Et)){let pt=rt.update(M),Mt=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ve.copy(pt.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(Be)),Array.isArray(Mt)){let Rt=pt.groups;for(let qt=0,re=Rt.length;qt<re;qt++){let Bt=Rt[qt],oe=Mt[Bt.materialIndex];oe&&oe.visible&&E.push(M,pt,oe,q,Ve.z,Bt,U)}}else Mt.visible&&E.push(M,pt,Mt,q,Ve.z,null,U)}}}let vt=M.children;for(let Et=0,pt=vt.length;Et<pt;Et++)Mh(vt[Et],U,q,Q)}function $f(M,U,q,Q){let{opaque:X,transmissive:vt,transparent:Et}=M;S.setupLightsView(q),Ge===!0&&$.setGlobalState(P.clippingPlanes,q),Q&&dt.viewport(Y.copy(Q)),X.length>0&&El(X,U,q),vt.length>0&&El(vt,U,q),Et.length>0&&El(Et,U,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function td(M,U,q,Q){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Qe(1,1,{generateMipmaps:!0,type:Bt?nn:$n,minFilter:Ni,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let vt=S.state.transmissionRenderTarget[Q.id],Et=Q.viewport||Y;vt.setSize(Et.z*P.transmissionResolutionScale,Et.w*P.transmissionResolutionScale);let pt=P.getRenderTarget(),Mt=P.getActiveCubeFace(),Rt=P.getActiveMipmapLevel();P.setRenderTarget(vt),P.getClearColor(J),lt=P.getClearAlpha(),lt<1&&P.setClearColor(16777215,.5),P.clear(),qn&&D.render(q);let qt=P.toneMapping;P.toneMapping=Ji;let re=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Ge===!0&&$.setGlobalState(P.clippingPlanes,Q),El(M,q,Q),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let oe=0,Xe=U.length;oe<Xe;oe++){let Pe=U[oe],{object:Ce,geometry:En,material:Pt,group:zn}=Pe;if(Pt.side===Rn&&Ce.layers.test(Q.layers)){let me=Pt.side;Pt.side=en,Pt.needsUpdate=!0,ed(Ce,q,Q,En,Pt,zn),Pt.side=me,Pt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}P.setRenderTarget(pt,Mt,Rt),P.setClearColor(J,lt),re!==void 0&&(Q.viewport=re),P.toneMapping=qt}function El(M,U,q){let Q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,vt=M.length;X<vt;X++){let Et=M[X],{object:pt,geometry:Mt,group:Rt}=Et,qt=Et.material;qt.allowOverride===!0&&Q!==null&&(qt=Q),pt.layers.test(q.layers)&&ed(pt,U,q,Mt,qt,Rt)}}function ed(M,U,q,Q,X,vt){O!==null&&X.isNodeMaterial&&O.setObject(M,X),M.onBeforeRender(P,U,q,Q,X,vt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(P,U,q,Q,M,vt),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,P.renderBufferDirect(q,U,Q,X,M,vt),X.side=qs,X.needsUpdate=!0,P.renderBufferDirect(q,U,Q,X,M,vt),X.side=Rn):P.renderBufferDirect(q,U,Q,X,M,vt),M.onAfterRender(P,U,q,Q,X,vt)}function nd(M){let U=0;for(let q of M)q.texture!==null&&U++;return U}function Ko(M,U,q){U.isScene!==!0&&(U=Sn);let Q=Gt.get(M),X=S.state.lights,vt=S.state.shadowsArray,Et=X.state.version,pt=et.getParameters(M,X.state,vt,U,q,S.state.lightProbeGridArray),Mt=et.getProgramCacheKey(pt),Rt=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,Q.fog=U.fog;let qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=C.get(M.envMap||Q.environment,qt),Q.envMapRotation=Q.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",we),Rt=new Map,Q.programs=Rt,Q.programVariants=new Map);let re=Rt.get(Mt);if(re!==void 0){if(Q.currentProgram===re&&Q.lightsStateVersion===Et)return sd(M,pt),re}else pt.uniforms=et.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,q,pt),M.onBeforeCompile(pt,P),re=et.acquireProgram(pt,Mt),Rt.set(Mt,re),Q.uniforms=pt.uniforms;let Bt=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Bt.clippingPlanes=$.uniform),sd(M,pt),Q.needsLights=Sg(M),Q.lightsStateVersion=Et,Q.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.sunLights.value=X.state.sun,Bt.sunLightShadows.value=X.state.sunShadow,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.sunShadowMatrix.value=X.state.sunShadowMatrix,Bt.sunShadowCascade.value=X.state.sunShadowCascade,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.numLightProbeGrids=nd(S.state.lightProbeGridArray),Q.currentProgram=re,Q.uniformsList=null,re}function wg(M,U,q,Q,X){let vt=Gt.get(M),Et=vt.currentProgram.id+","+Q+","+X,pt=vt.programVariants.get(Et);return pt===void 0?(pt=Ko(M,U,q),vt.programVariants.set(Et,pt)):(vt.currentProgram=pt,vt.uniformsList=null,vt.outputColorSpace=Q,vt.toneMapping=X),pt}function id(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Co.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function sd(M,U){let q=Gt.get(M);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Mg(M,U,q,Q,X){U.isScene!==!0&&(U=Sn),Xt.resetTextureUnits();let vt=U.fog,Et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?U.environment:null,pt=Z===null?P.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ie.workingColorSpace,Mt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Rt=C.get(Q.envMap||Et,Mt),qt=Q.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Xe=!!q.morphAttributes.color,Pe=Ji;Q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pe=P.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,En=Ce!==void 0?Ce.length:0,Pt=Gt.get(Q),zn=S.state.lights;if(Ge===!0&&(bn===!0||M!==k)){let Ne=M===k&&Q.id===R;$.setState(Q,M,Ne)}let me=!1,hr=!1;Q.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==zn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==Rt||Q.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$.numPlanes||Pt.numIntersection!==$.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==re||Pt.morphTargets!==Bt||Pt.morphNormals!==oe||Pt.morphColors!==Xe||Pt.morphTargetsCount!==En||Pt.numLightProbeGrids!==nd(S.state.lightProbeGridArray)?me=!0:(Pt.outputColorSpace!==pt||Pt.toneMapping!==Pe)&&(hr=!0):(me=!0,Pt.__version=Q.version);let Tn=Pt.currentProgram;(me===!0||hr===!0)&&(Tn=hr===!0?wg(Q,U,X,pt,Pe):Ko(Q,U,X),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,Tn,Pt));let Tl=!1,Us=!1,ur=!1,ue=Tn.getUniforms(),gn=Pt.uniforms;if(dt.useProgram(Tn.program)&&(Tl=!0,Us=!0,ur=!0),Q.id!==R&&(R=Q.id,Us=!0),Tl||k!==M){dt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ue.setValue(N,"projectionMatrix",M.projectionMatrix),ue.setValue(N,"viewMatrix",M.matrixWorldInverse);let hn=ue.map.cameraPosition;hn!==void 0&&hn.setValue(N,Ai.setFromMatrixPosition(M.matrixWorld)),xe.logarithmicDepthBuffer&&ue.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ue.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),k!==M&&(k=M,Us=!0,ur=!0)}if(Pt.needsLights&&(zn.state.sunShadowMap.length>0&&ue.setValue(N,"sunShadowMap",zn.state.sunShadowMap,Xt),zn.state.directionalShadowMap.length>0&&ue.setValue(N,"directionalShadowMap",zn.state.directionalShadowMap,Xt),zn.state.spotShadowMap.length>0&&ue.setValue(N,"spotShadowMap",zn.state.spotShadowMap,Xt),zn.state.pointShadowMap.length>0&&ue.setValue(N,"pointShadowMap",zn.state.pointShadowMap,Xt)),X.isSkinnedMesh){ue.setOptional(N,X,"bindMatrix"),ue.setOptional(N,X,"bindMatrixInverse");let Ne=X.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ue.setValue(N,"boneTexture",Ne.boneTexture,Xt))}X.isBatchedMesh&&(ue.setOptional(N,X,"batchingTexture"),ue.setValue(N,"batchingTexture",X._matricesTexture,Xt),ue.setOptional(N,X,"batchingIdTexture"),ue.setValue(N,"batchingIdTexture",X._indirectTexture,Xt),ue.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&ue.setValue(N,"batchingColorTexture",X._colorsTexture,Xt));let Ri=q.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&tt.update(X,q,Tn),(Us||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,ue.setValue(N,"receiveShadow",X.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=w_()),Us){if(ue.setValue(N,"toneMappingExposure",P.toneMappingExposure),Pt.needsLights&&bg(gn,ur),vt&&Q.fog===!0&&At.refreshFogUniforms(gn,vt),At.refreshMaterialUniforms(gn,Q,yt,Ot,S.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ne=w,hn=0;for(let os of S.state.lightProbeGridArray)os.texture!==null&&(Ne.textures[hn]=os.texture,Ne.min[hn]=os.boundingBox.min,Ne.max[hn]=os.boundingBox.max,Ne.resolution[hn]=os.resolution,hn++);for(let os in Ne)Ne[os].length=hn;gn.probesSH.value=Ne.textures,gn.probesMin.value=Ne.min,gn.probesMax.value=Ne.max,gn.probesResolution.value=Ne.resolution}Co.upload(N,id(Pt),gn,Xt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Co.upload(N,id(Pt),gn,Xt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ue.setValue(N,"center",X.center),ue.setValue(N,"modelViewMatrix",X.modelViewMatrix),ue.setValue(N,"normalMatrix",X.normalMatrix),ue.setValue(N,"modelMatrix",X.matrixWorld),Q.uniformsGroups!==void 0){let Ne=Q.uniformsGroups;for(let hn=0,os=Ne.length;hn<os;hn++){let od=Ne[hn];It.update(od,Tn),It.bind(od,Tn)}}return Tn}function bg(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Sg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(M,U,q){let Q=Gt.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Gt.get(M.texture).__webglTexture=U,Gt.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:q,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let q=Gt.get(M);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,q=0){Z=M,H=U,z=q;let Q=null,X=!1,vt=!1;if(M){let pt=Gt.get(M);if(pt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),Y.copy(M.viewport),it.copy(M.scissor),St=M.scissorTest,dt.viewport(Y),dt.scissor(it),dt.setScissorTest(St),R=-1;return}else if(pt.__webglFramebuffer===void 0)Xt.setupRenderTarget(M);else if(pt.__hasExternalTextures)Xt.rebindTextures(M,Gt.get(M.texture).__webglTexture,Gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qt=M.depthTexture;if(pt.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(M.width!==qt.image.width||M.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(M)}}let Mt=M.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(vt=!0);let Rt=Gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?Q=Rt[U][q]:Q=Rt[U],X=!0):M.samples>0&&Xt.useMultisampledRTT(M)===!1?Q=Gt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?Q=Rt[q]:Q=Rt,Y.copy(M.viewport),it.copy(M.scissor),St=M.scissorTest}else Y.copy(kt).multiplyScalar(yt).floor(),it.copy(he).multiplyScalar(yt).floor(),St=_e;if(q!==0&&(Q=V),dt.bindFramebuffer(N.FRAMEBUFFER,Q)&&dt.drawBuffers(M,Q),dt.viewport(Y),dt.scissor(it),dt.setScissorTest(St),X){let pt=Gt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,q)}else if(vt){let pt=U;for(let Mt=0;Mt<M.textures.length;Mt++){let Rt=Gt.get(M.textures[Mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,q,pt)}}else if(M!==null&&q!==0){let pt=Gt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,q)}R=-1};function rd(M){let U=Gt.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=xe.textureFormatReadable(M.format),U.__typeReadable=xe.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,q,Q,X,vt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){dt.bindFramebuffer(N.FRAMEBUFFER,Mt);try{let Rt=M.textures[pt],qt=Rt.format,re=Rt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Bt=rd(Rt);if(Bt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-Q&&q>=0&&q<=M.height-X&&N.readPixels(U,q,Q,X,ct.convert(qt),ct.convert(re),vt)}finally{let Rt=Z!==null?Gt.get(Z).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,U,q,Q,X,vt,Et,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(U>=0&&U<=M.width-Q&&q>=0&&q<=M.height-X){dt.bindFramebuffer(N.FRAMEBUFFER,Mt);let Rt=M.textures[pt],qt=Rt.format,re=Rt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt);let Bt=rd(Rt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(U,q,Q,X,ct.convert(qt),ct.convert(re),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Xe=Z!==null?Gt.get(Z).__webglFramebuffer:null;dt.bindFramebuffer(N.FRAMEBUFFER,Xe);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ep(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,oe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(oe),N.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,q=0){let Q=Math.pow(2,-q),X=Math.floor(M.image.width*Q),vt=Math.floor(M.image.height*Q),Et=U!==null?U.x:0,pt=U!==null?U.y:0;Xt.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Et,pt,X,vt),dt.unbindTexture()},this.copyTextureToTexture=function(M,U,q=null,Q=null,X=0,vt=0){let Et,pt,Mt,Rt,qt,re,Bt,oe,Xe,Pe=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(q!==null)Et=q.max.x-q.min.x,pt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,qt=q.min.y,re=q.isBox3?q.min.z:0;else{let ue=Math.pow(2,-X);Et=Math.floor(Pe.width*ue),pt=Math.floor(Pe.height*ue),M.isDataArrayTexture?Mt=Pe.depth:M.isData3DTexture?Mt=Math.floor(Pe.depth*ue):Mt=1,Rt=0,qt=0,re=0}Q!==null?(Bt=Q.x,oe=Q.y,Xe=Q.z):(Bt=0,oe=0,Xe=0);let Ce=ct.convert(U.format),En=ct.convert(U.type),Pt;U.isData3DTexture?(Xt.setTexture3D(U,0),Pt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xt.setTexture2DArray(U,0),Pt=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(U,0),Pt=N.TEXTURE_2D),dt.activeTexture(N.TEXTURE0),dt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let zn=dt.getParameter(N.UNPACK_ROW_LENGTH),me=dt.getParameter(N.UNPACK_IMAGE_HEIGHT),hr=dt.getParameter(N.UNPACK_SKIP_PIXELS),Tn=dt.getParameter(N.UNPACK_SKIP_ROWS),Tl=dt.getParameter(N.UNPACK_SKIP_IMAGES);dt.pixelStorei(N.UNPACK_ROW_LENGTH,Pe.width),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pe.height),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,Rt),dt.pixelStorei(N.UNPACK_SKIP_ROWS,qt),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,re);let Us=M.isDataArrayTexture||M.isData3DTexture,ur=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let ue=Gt.get(M),gn=Gt.get(U),Ri=Gt.get(ue.__renderTarget),Ne=Gt.get(gn.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,Ri.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let hn=0;hn<Mt;hn++)Us&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(M).__webglTexture,X,re+hn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.get(U).__webglTexture,vt,Xe+hn)),N.blitFramebuffer(Rt,qt,Rt+Et,qt+pt,Bt,oe,Bt+Et,oe+pt,N.DEPTH_BUFFER_BIT,N.NEAREST);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Gt.has(M)){let ue=Gt.get(M),gn=Gt.get(U);dt.bindFramebuffer(N.READ_FRAMEBUFFER,T),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let Ri=0;Ri<Mt;Ri++)Us?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.__webglTexture,X,re+Ri):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,X),ur?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,vt,Xe+Ri):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,vt),X!==0?N.blitFramebuffer(Rt,qt,Rt+Et,qt+pt,Bt,oe,Bt+Et,oe+pt,N.COLOR_BUFFER_BIT,N.NEAREST):ur?N.copyTexSubImage3D(Pt,vt,Bt,oe,Xe+Ri,Rt,qt,Et,pt):N.copyTexSubImage2D(Pt,vt,Bt,oe,Rt,qt,Et,pt);dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ur?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Pt,vt,Bt,oe,Xe,Et,pt,Mt,Ce,En,Pe.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,vt,Bt,oe,Xe,Et,pt,Mt,Ce,Pe.data):N.texSubImage3D(Pt,vt,Bt,oe,Xe,Et,pt,Mt,Ce,En,Pe):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,Bt,oe,Et,pt,Ce,En,Pe.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Bt,oe,Pe.width,Pe.height,Ce,Pe.data):N.texSubImage2D(N.TEXTURE_2D,vt,Bt,oe,Et,pt,Ce,En,Pe);dt.pixelStorei(N.UNPACK_ROW_LENGTH,zn),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,hr),dt.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,Tl),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Pt),dt.unbindTexture()},this.initRenderTarget=function(M){Gt.get(M).__webglFramebuffer===void 0&&Xt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xt.setTextureCube(M,0):M.isData3DTexture?Xt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xt.setTexture2DArray(M,0):Xt.setTexture2D(M,0),dt.unbindTexture()},this.resetState=function(){H=0,z=0,Z=null,dt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M_=new _r(-1,1,1,-1,0,1),Wu=class extends De{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}},b_=new Wu,Zs=class{constructor(t){this._mesh=new ve(b_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var BA=class extends mi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Zs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var rl=class extends mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},PA=class extends mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var RA=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new BA(Ro),this.copyPass.material.blending=gs,this.timer=new Oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}rl!==void 0&&(o instanceof rl?n=!0:o instanceof PA&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var IA=class extends mi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Am={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Io=class i extends mi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let f=new Qe(r,o,{type:nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+A,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Qe(r,o,{type:nn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Am;this.highPassUniforms=_s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_s.clone(Ro.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader,premultipliedAlpha:!0,blending:Js,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Je,this._fsQuad=new Zs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Le({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Io.BlurDirectionX=new xt(1,0);Io.BlurDirectionY=new xt(0,1);var ol={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var DA=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=_s.clone(ol.uniforms),this.material=new _o({name:ol.name,uniforms:this.uniforms,vertexShader:ol.vertexShader,fragmentShader:ol.fragmentShader}),this._fsQuad=new Zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ka?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===br?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ws={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Vn=I,ji=ze,E_=Kn,B={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},on=.085,Ku=ws.names,Fe=Ku.map(i=>new Vn(...ws.bones[i])),Hn=i=>Ku.indexOf(i),Xu=new Vn(1,0,0),hm=new Vn(0,1,0),al=new Vn(0,0,1),js=35*Math.PI/180,yn={th:Fe[Hn("thighL")].distanceTo(Fe[Hn("shinL")]),sh:Fe[Hn("shinL")].distanceTo(Fe[Hn("footL")]),ua:Fe[Hn("armL")].distanceTo(Fe[Hn("foreL")]),fa:Fe[Hn("foreL")].distanceTo(Fe[Hn("handL")])},Ms=new Vn,ll=new Vn,T_=new Vn,LA=new Vn,Yu=new Vn,bs=new ji,cl=new ji,FA=new ji,UA=new E_,um=new zt;function NA(i,t,e){LA.copy(t).negate(),Yu.crossVectors(LA,e).normalize();let n=T_.crossVectors(Yu,LA).normalize();return um.makeBasis(Yu,LA,n),i.setFromRotationMatrix(um)}var ti=()=>{let i=new Float32Array(B.N);return i[B.L]=.095,i[B.R]=-.095,i[B.L+1]=i[B.R+1]=on,i};function GA(){return Ku.map((i,t)=>{let e=new xr;return e.name=i,e.position.copy(Fe[t]),e})}var fm=()=>Fe.map(i=>new zt().makeTranslation(-i.x,-i.y,-i.z)),Al=new ji,$s=new ji,qu=new ji,Ju=new ji,Do=new Vn,zA=new Vn,tr=new Vn,OA=new ji,Ci=new Vn,Ss=new Vn;function HA(i,t){Al.setFromEuler(UA.set(t[B.ppitch],t[B.pyaw],t[B.proll],"YXZ")),$s.setFromEuler(UA.set(t[B.cpitch],t[B.cyaw],t[B.croll],"YXZ")),qu.slerpQuaternions(Al,$s,.5);let e=i[0];e.position.copy(Fe[0]).add(Ms.set(t[B.px],t[B.py],t[B.pz])),e.quaternion.copy(Al);let n=i[1];n.position.copy(Fe[1]).sub(Fe[0]).applyQuaternion(Al).add(e.position),n.quaternion.copy(qu);let s=i[2];s.position.copy(Fe[2]).sub(Fe[1]).applyQuaternion(qu).add(n.position),s.quaternion.copy($s),Ju.setFromEuler(UA.set(t[B.hpitch],t[B.hyaw],0,"YXZ"));let r=i[3];r.position.copy(Fe[3]).sub(Fe[2]).applyQuaternion($s).add(s.position),r.quaternion.slerpQuaternions($s,Ju,.45);let o=i[4];o.position.copy(Fe[4]).sub(Fe[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Ju);for(let a=0;a<2;a++){let l=a?-1:1,c=a?B.R:B.L,A=a?"R":"L",f=a?kA.R:kA.L;Do.copy(Fe[f]).sub(Fe[0]).applyQuaternion(Al).add(e.position),tr.set(t[c],t[c+1],t[c+2]),Ci.subVectors(tr,Do);let h=Ci.length(),u=(yn.th+yn.sh)*.9995;h>u&&(Ci.multiplyScalar(u/h),tr.copy(Do).add(Ci),h=u),Ci.divideScalar(h);let d=l*t[c+6];Ss.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(bs.setFromAxisAngle(hm,t[B.pyaw]*.6)),Ss.addScaledVector(Ci,-Ss.dot(Ci)),Ss.lengthSq()<.02&&Ss.set(0,Ci.z>0?1:-1,0).addScaledVector(Ci,-Ci.y*(Ci.z>0?1:-1)),Ss.normalize();let g=(yn.th*yn.th+h*h-yn.sh*yn.sh)/(2*h),p=Math.sqrt(Math.max(0,yn.th*yn.th-g*g));zA.copy(Do).addScaledVector(Ci,g).addScaledVector(Ss,p);let m=i[f],_=i[f+1],x=i[f+2],w=i[f+3];m.position.copy(Do),NA(m.quaternion,Ms.subVectors(zA,Do).normalize(),Ss),_.position.copy(zA),NA(_.quaternion,Ms.subVectors(tr,zA).normalize(),Ss),OA.setFromEuler(UA.set(t[c+3],l*t[c+4],l*t[c+5],"YXZ")),x.position.copy(tr),x.quaternion.copy(OA),w.position.copy(Fe[f+3]).sub(Fe[f+2]).applyQuaternion(OA).add(tr);let E=tr.y<.24&&t[c+3]>0?Math.min(t[c+3],.75)*tl.smoothstep(.26-tr.y,0,.08):0;w.quaternion.copy(OA).multiply(bs.setFromAxisAngle(Xu,-E));let S=a?B.AR:B.AL,v=a?kA.AR:kA.AL,b=i[v],F=i[v+1],P=i[v+2];b.position.copy(Fe[v]).sub(Fe[2]).applyQuaternion($s).add(s.position),cl.setFromAxisAngle(al,l*t[S+1]).multiply(bs.setFromAxisAngle(Xu,-t[S])).multiply(bs.setFromAxisAngle(hm,-l*t[S+2])),FA.copy($s).multiply(cl);let L=bs.setFromAxisAngle(al,-l*js);if(b.quaternion.copy(FA).multiply(L),Ms.set(0,-yn.ua,0).applyQuaternion(FA).add(b.position),F.position.copy(Ms),cl.copy(FA).multiply(bs.setFromAxisAngle(Xu,-t[S+3])),F.quaternion.copy(cl).multiply(bs.setFromAxisAngle(al,-l*js)),P.position.set(0,-yn.fa,0).applyQuaternion(cl).add(F.position),P.quaternion.copy(F.quaternion),t[B.hold]>.001){let O=t[B.hold];ll.set(t[B.hx]+l*t[B.spread],t[B.hy],t[B.hz]).sub(b.position);let V=ll.length(),T=(yn.ua+yn.fa)*.995;V>T&&(ll.multiplyScalar(T/V),V=T);let G=ll.clone().divideScalar(V),H=new Vn(l*.75,-.55,-.35).applyQuaternion($s);H.addScaledVector(G,-H.dot(G)).normalize();let z=(yn.ua**2+V*V-yn.fa**2)/(2*V),Z=Math.sqrt(Math.max(0,yn.ua**2-z*z)),R=b.position.clone().addScaledVector(G,z).addScaledVector(H,Z),k=b.position.clone().add(ll),Y=H.clone().negate(),it=NA(new ji,R.clone().sub(b.position).normalize(),Y).multiply(bs.setFromAxisAngle(al,-l*js)),St=NA(new ji,k.clone().sub(R).normalize(),Y).multiply(bs.setFromAxisAngle(al,-l*js));b.quaternion.slerp(it,O),Ms.set(l*Math.sin(js),-Math.cos(js),0).applyQuaternion(b.quaternion),F.position.copy(b.position).addScaledVector(Ms,yn.ua),F.quaternion.slerp(St,O),Ms.set(l*Math.sin(js),-Math.cos(js),0).applyQuaternion(F.quaternion),P.position.copy(F.position).addScaledVector(Ms,yn.fa),P.quaternion.copy(F.quaternion)}}}var kA={L:Hn("thighL"),R:Hn("thighR"),AL:Hn("armL"),AR:Hn("armR")},EE=Hn("head"),TE=Hn("handL"),CE=Hn("handR");var Lo={},Es=null,Ke=ws.heads,C_=Object.keys(Ke.pos);function dm(i){for(let[o,a]of Object.entries(ws.meshes)){let l=new De,c=new Int16Array(i,a.pos,a.n*3),A=new Float32Array(a.n*3);for(let f=0;f<A.length;f++)A[f]=c[f]/2e4;if(l.setAttribute("position",new ae(A,3)),l.setAttribute("normal",new Hs(new vr(new Int8Array(i,a.nrm,a.n*4),4),3,0,!0)),l.setAttribute("za",new ae(new Uint8Array(i,a.za,a.n*2),2)),a.one||(l.setAttribute("skinIndex",new ae(new Uint8Array(i,a.si,a.n*4),4)),l.setAttribute("skinWeight",new ae(new Uint8Array(i,a.sw,a.n*4),4,!0))),a.one){let f=new Uint8Array(a.n*4),h=new Uint8Array(a.n*4);for(let p=0;p<a.n;p++)f[p*4]=a.one,h[p*4]=255;l.setAttribute("skinIndex",new ae(f,4)),l.setAttribute("skinWeight",new ae(h,4,!0)),l.setAttribute("can",new ae(new Int16Array(i,a.can,a.n*3),3));let u=new Uint16Array(i,a.idx,a.t*3),d=u.length-a.dbl,g=new Uint16Array(u.length+d);g.set(u);for(let p=0;p<d;p+=3)g[u.length+p]=u[a.dbl+p],g[u.length+p+1]=u[a.dbl+p+2],g[u.length+p+2]=u[a.dbl+p+1];l.setIndex(new ae(g,1))}else l.setIndex(new ae(new Uint16Array(i,a.idx,a.t*3),1));l.boundingSphere=new fi(new I(0,.8,0),2.2),Lo[o]=l}let t=Ke.n,e=(o,a,l,c)=>new ae(new o(i,a,t*l),l,c),n={za:e(Uint8Array,Ke.za,2),skinIndex:e(Uint8Array,Ke.si,4),skinWeight:e(Uint8Array,Ke.sw,4,!0),can:e(Int16Array,Ke.can,3),dS:e(Int16Array,Ke.dS,3),dB:e(Int16Array,Ke.dB,3),nS:e(Int8Array,Ke.nS,4,!0)},s=[new ae(new Uint16Array(i,Ke.idx,Ke.t*3),1),new ae(new Uint16Array(i,Ke.lo,Ke.tl*3),1)];for(let o of C_){let a=new Int16Array(i,Ke.pos[o],t*3),l=new Float32Array(t*3);for(let f=0;f<l.length;f++)l[f]=a[f]/2e4;let c=new ae(l,3),A=e(Int8Array,Ke.nrm[o],4,!0);s.forEach((f,h)=>{let u=new De;u.setAttribute("position",c),u.setAttribute("normal",A);for(let d in n)u.setAttribute(d,n[d]);u.setIndex(f),u.boundingSphere=new fi(new I(0,.8,0),2.2),Lo["head_"+o+(h?"_lo":"")]=u})}Es=new xn,Es.flipY=!1,Es.generateMipmaps=!0,Es.minFilter=Ni,Es.anisotropy=4;let r=new Image;r.onload=()=>{Es.image=r,Es.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(i,Ke.mask[0],Ke.mask[1])],{type:"image/webp"})),Es.userData.ready=r.decode().catch(()=>{})}var pm=i=>Lo[i];var Zu=i=>i.head&&Ke.pos[i.head]?i.head:(()=>{let t=new bt(i.skin),e=t.r*.3+t.g*.6+t.b*.1;return i.girl?e<.2?"zuri":e<.48?"lina":"ruby":(e<.2?"kofi":e<.4?"lian":"kian").replace("lian","kian")})(),B_="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",P_=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 else if(z<1.5){ gRough=.74; vec2 uv=vec2(clamp((p.x*(vRestN.z>0.?1.:-1.)+.30)/.60,0.,1.)*.5+(vRestN.z>0.?0.:.5),(p.y-.76)/.51); c=textureGrad(kit,uv,vec2(dFdx(p.x)*.83,dFdx(p.y)*1.96),vec2(dFdy(p.x)*.83,dFdy(p.y)*1.96)).rgb; c=mix(c,cA,sst(.118,.124,ax)); float t=dot(vec3(ax,p.y,p.z)-vec3(.146,1.172,0.),vec3(.5736,-.8192,0.)); if(ax>.155&&t>-.03&&p.y>1.0){ c=t>.130?cB:cA; }
  if(p.y>1.15&&length(vec2(p.x,p.z+.008-(p.y-1.185)*.177))<.0735+(p.y-1.185)*.06)c=cB; c*=.97+.03*sin(p.x*1500.)*sin(p.y*1500.)*sst(.0012,.0004,fw); }
 else if(z<2.5){ gRough=.76; c=cShorts; float sd=sst(.0,.004,.022-abs(p.z+.004))*step(.11,ax); c=mix(c,cB,sd); if(p.y<.558-.10*(ax-.1)+.0)c=mix(c,cB,.0); }
 else if(z<3.5){ gRough=.85; c=cSock; float b=step(.300,p.y)*step(p.y,.313)+step(.322,p.y)*step(p.y,.335); c=mix(c,cB==cSock?cA:cB,clamp(b,0.,1.)); c*=.93+.07*sin(p.y*1500.)*sst(.0012,.0004,fw);}
 else if(z<4.5){ gRough=.32; c=cBoot; float lx=ax-.088; float sw=p.y-(.030+.028*sin((p.z+.04)*22.)); c=mix(c,cSole,sst(.0,.0015,.0065-abs(sw))*step(.012,abs(lx))*step(-.05,p.z)*step(p.z,.09)); if(p.y>.088)c=mix(c,vec3(.05),.65),gRough=.8; }
 else if(z<5.5){ gRough=.4; c=cSole; }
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
 return c; }`;function R_(i){let t={cSkin:{value:new bt(i.skin)},cA:{value:new bt(i.a)},cB:{value:new bt(i.b)},cShorts:{value:new bt(i.shorts)},cSock:{value:new bt(i.socks)},cBoot:{value:new bt(i.boots)},cSole:{value:new bt(i.sole||"#f4f7fb")},cHair:{value:new bt(i.hairColor)},cIris:{value:new bt(i.iris||"#5b3a1e")},mask:{value:Es},freck:{value:i.freckles?1:0},curl:{value:/curly|flat|puffs/.test(i.hair)?1:0},hairS:{value:new I(...Ke.fit[Zu(i)].s)},hairO:{value:new I(...Ke.fit[Zu(i)].o)},cBand:{value:new bt(i.band||"#ffffff")},kit:{value:i.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new xt},girl:{value:i.girl?1:0},cGlove:{value:new bt(i.gloves||"#ffffff")},gloved:{value:i.gloves?1:0},sleeves:{value:i.sleeves?1:0},rimC:{value:new bt("#9cc8ff")},rimP:{value:.55},glow:{value:0}},e=new qi({roughness:.6,metalness:0,envMapIntensity:.9});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+B_).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+P_).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"player4",e}function I_(i){let e=document.createElement("canvas");e.width=512*2,e.height=512;let n=e.getContext("2d");for(let r=0;r<2;r++){if(n.save(),n.beginPath(),n.rect(r*512,0,512,512),n.clip(),n.translate(r*512,0),n.fillStyle=i.a,n.fillRect(0,0,512,512),n.fillStyle=i.b,i.style==="stripes")for(let c=-2;c<=2;c++)n.fillRect(512/2+c*84-20,0,40,512);if(i.style==="hoops")for(let c=0;c<5;c++)n.fillRect(0,70+c*104,512,46);if(i.style==="sash"&&(n.save(),n.translate(512/2,512/2),n.rotate(r?.72:-.72),n.fillRect(-512,-42,512*2,84),n.restore()),i.style==="half"&&n.fillRect(r?0:512/2,0,512/2,512),i.style==="chev"&&(n.lineWidth=40,n.strokeStyle=i.b,n.beginPath(),n.moveTo(60,130),n.lineTo(512/2,250),n.lineTo(452,130),n.stroke()),i.style==="bolt"){n.globalAlpha=.9,n.beginPath();for(let[c,A]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])n.lineTo(r?512-c:c,A);n.fill(),n.globalAlpha=1}if(i.style==="fade"){let c=n.createLinearGradient(0,150,0,512);c.addColorStop(0,i.a),c.addColorStop(1,i.b),n.fillStyle=c,n.fillRect(0,0,512,512)}let o=String(i.number),a=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",r?(n.font="400 232px Lilita One, Arial Black, sans-serif",n.lineWidth=20,n.strokeStyle=l,n.strokeText(o,512/2,262),n.fillStyle=a,n.fillText(o,512/2,262),i.name&&(n.font="400 48px Lilita One, Arial Black, sans-serif",n.lineWidth=9,n.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),n.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(n.font="400 84px Lilita One, Arial Black, sans-serif",n.lineWidth=12,n.strokeStyle=l,n.strokeText(o,512/2,235),n.fillStyle=a,n.fillText(o,512/2,235),n.save(),n.translate(338,150),n.fillStyle=a,n.beginPath(),n.moveTo(-24,-26),n.lineTo(24,-26),n.lineTo(24,6),n.quadraticCurveTo(20,26,0,34),n.quadraticCurveTo(-20,26,-24,6),n.fill(),n.fillStyle=i.a,n.font="400 38px Lilita One, Arial Black",n.fillText("K",0,2),n.restore()),n.restore()}let s=new ps(e);return s.colorSpace=vn,s.anisotropy=4,s}var VA=class{constructor(t){this.look=t;let e=this.mat=R_({...t,kit:I_(t)});this.bones=GA(),this.group=new Jn,this.tilt=new Jn,this.group.add(this.tilt),this.skel=new Sa(this.bones,fm());for(let r of this.bones)this.tilt.add(r);let n=(r,o,a)=>{let l=new ba(Lo[r],o);return l.bind(this.skel,new zt),l.frustumCulled=!1,l.castShadow=a,l.receiveShadow=!a,this.tilt.add(l),l};this.body=n("body",e,!1),this.hn="head_"+Zu(t),this.head=n(this.hn,e,!1),t.hair&&t.hair!=="none"&&n("hair_"+t.hair,e,!1),t.band&&n("band",e,!1);let s=new Je({colorWrite:!1,depthWrite:!1});if(this.shadow=n("low",s,!0),n(this.hn+"_lo",s,!0).receiveShadow=!1,this.shadow.receiveShadow=!1,t.hair&&t.hair!=="none"){let r=n("hair_"+t.hair,s,!0);r.receiveShadow=!1}this.pose=ti(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3}detail(t){this.body.geometry=Lo[t?"body":"mid"],this.head.geometry=Lo[this.hn+(t?"":"_lo")]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[B.ry],this.tilt.rotation.set(t[B.rpitch],0,t[B.rroll]),HA(this.bones,t)}face(t,e){this.nextBlink-=e;let n=this.mat.userData.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};var ul={};ad(ul,{CONTACT:()=>$i,DIVE_AT:()=>rf,KICKLEN:()=>hl,angle:()=>ki,cheer:()=>uf,dive:()=>of,holdBall:()=>af,idle:()=>vi,key:()=>pe,lerpPose:()=>Ts,mix:()=>at,poke:()=>WA,run:()=>nf,sat:()=>ni,slide:()=>cf,ss:()=>Lt,stepover:()=>hf,strideRate:()=>sf,strike:()=>L_,stumble:()=>Af,throwBall:()=>lf});var{sin:ei,cos:$u,abs:tf,min:ef,max:QA,PI:gi,exp:FE,sign:UE,hypot:NE,atan2:zE}=Math,Fo=gi*2,ni=i=>ef(1,QA(0,i)),Lt=(i,t,e)=>(e=ni((e-i)/(t-i)),e*e*(3-2*e)),at=(i,t,e)=>i+(t-i)*e,ju=gi/180,ki=(i,t)=>{let e=(t-i)%Fo;return e>gi&&(e-=Fo),e<-gi&&(e+=Fo),e},Ts=(i,t,e,n)=>{for(let s=0;s<B.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function pe(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],l=o-s,c=(t-s)/l,A=n?(a-i[n-1][1])/(o-i[n-1][0])*l:0,f=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*l:0;return r+c*(A+c*(-3*r+3*a-2*A-f+c*(2*r-2*a+A+f)))}function vi(i,t,e=0,n=0){let s=ei(t*2.1+e*3);i.set(ti());let r=.03+n*.05;i[B.py]=-.035-n*.13+s*.004,i[B.px]=ei(t*.9+e)*.012,i[B.cpitch]=.05+n*.42+s*.012,i[B.ppitch]=n*.22,i[B.hpitch]=-n*.05,i[B.pz]=-n*.05;for(let[o,a]of[[B.L,1],[B.R,-1]])i[o]=a*(.105+r),i[o+1]=on,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[B.AL,B.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var mm=[0,0],Oi={y:0,d:0,t:0};function D_(i,t,e,n,s){if(i<t){let r=i/t;Oi.d=at(e,-e,r);let o=Lt(.62,1,r);Oi.y=on+o*(.055+.045*s),Oi.t=o*(.75+.25*s)-Lt(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;Oi.d=at(-e,e*(1+.12*s*(1-r)),o);let a=ei(gi*ef(1,r*1.18))*(1-r*.35);Oi.y=on+.1*(1-Lt(0,.25,r))*1+n*a,Oi.t=at(1,-.28,Lt(.1,.75,r))+s*.55*a*(1-r)}}function nf(i,t,e,n,s,r={}){let o=Lt(1.2,5.2,t),a=.42+.17*t,l=at(.6,.36,Lt(.5,5,t)),c=a*l,A=at(.07,.36,o);i.set(ti());let f=$u(Fo*2*s),h=r.low||0,u=0;for(let[g,p]of[[B.L,1],[B.R,-1]]){let m=(s+u++*.5)%1;D_(m,l,c,A,o);let _=at(.095,.052,o)+tf(e)*.05;i[g]=p*_+e*Oi.d,i[g+2]=n*Oi.d+.02*o,i[g+1]=Oi.y,i[g+3]=Oi.t*n,i[g+4]=.1,i[g+6]=.06,mm[u-1]=Oi.d/c}let d=mm[0];i[B.py]=-.04-.035*o+.024*o*-f*-1+.008*f-h*.08,i[B.pz]=-.02*o,i[B.pyaw]=-d*.17*o*n,i[B.ppitch]=.1*o,i[B.proll]=.05*o*ei(Fo*s+.6),i[B.cpitch]=at(.05,.27,o)*QA(.25,n)+h*.25,i[B.cyaw]=d*.24*(.3+.7*o)*n,i[B.croll]=-i[B.proll]*.7,i[B.hpitch]=.02,i[B.hyaw]=0;for(let[g,p]of[[B.AL,-1],[B.AR,1]]){let m=p*d;i[g]=.12*o+m*at(.28,.92,o),i[g+1]=at(.14,.2,o)+(m<0?.1*o:0),i[g+3]=at(.35,1.55,o)+(m>0?.25*o:-.15*o),i[g+2]=.35*o+(m>0?.35*o:0)}return i}var sf=i=>i/(2*(.42+.17*i)),$i={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},hl={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function L_(i,t,e){let n=$i[t.style],s=t.foot,r=s>0?B.L:B.R,o=s>0?B.R:B.L,a=s>0?B.AR:B.AL,l=s>0?B.AL:B.AR,c=e/n,A=t.pow??.8,f=ei(t.dir),h=$u(t.dir),u=h,d=-f,g=(G,H)=>[t.bx+f*G+u*H,t.bz+h*G+d*H],p=t.style,m=p==="curl"?1:p==="pass"?1.25:0,_=g(-.03,-s*.21);i[o]=_[0],i[o+2]=_[1]-(t.slip||0),i[o+1]=on+.05*(1-Lt(.1,.5,c))+(c>1.5?.05*Lt(1.5,2,c)*A:0),i[o+3]=-.18*(1-Lt(.2,.55,c))+.5*Lt(1.35,2,c)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let x,w,E,S,v,b=0;p==="pass"?(x=pe([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),w=pe([[0,s*.06],[1,0],[2.9,s*.1]],c),E=pe([[0,on],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,on]],c),S=-.12,v=Lt(.2,.8,c)*(1-Lt(1.8,2.8,c))*78*ju):p==="curl"?(x=pe([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),w=pe([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),E=pe([[0,on],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,on]],c),S=pe([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),v=Lt(.3,.9,c)*(1-Lt(1.3,2.4,c))*52*ju,b=-.18*Lt(.6,1,c)*(1-Lt(1.3,2,c))):p==="chip"?(x=pe([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),w=0,E=pe([[0,on],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,on]],c),S=pe([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),v=.12):(x=pe([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),w=pe([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),E=pe([[0,on],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,on]],c),S=pe([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),v=Lt(.4,.9,c)*(1-Lt(1.2,2,c))*.24);let F=g(x,w);i[r]=F[0],i[r+2]=F[1],i[r+1]=QA(on*.8,E),i[r+3]=S,i[r+4]=v+s*t.dir,i[r+5]=b,i[r+6]=v*.62+.12*Lt(.2,.6,c)*(1-Lt(.9,1.2,c));let P=p==="pass"?.45:p==="chip"?.6:1,L=pe([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*P;i[B.pyaw]=t.dir*.8-s*-1*L*-1,i[B.cyaw]=t.dir*.7+s*pe([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*P*1;let O=_[0]*.62,V=_[1]*.55;i[B.px]=at(i[B.px],O,Lt(0,.6,c)*(1-Lt(2,3,c))),i[B.pz]=at(i[B.pz],V-.13*Lt(.1,.6,c)*P+.12*Lt(1,1.7,c)*P,Lt(0,.6,c)*(1-Lt(2.2,3,c))),i[B.py]=-.075-.03*Lt(0,.7,c)*(1-Lt(1,1.6,c))+.03*Lt(1.1,1.8,c)*(1-Lt(2,2.8,c))*A,i[B.ppitch]=pe([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*P],[3,.03]],c),i[B.proll]=s*pe([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*P*(p==="curl"?1.35:1),i[B.cpitch]=pe([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(t.h>.5?.4:1)-(t.h>.5?.1*Lt(.6,1.2,c):0),i[B.croll]=s*pe([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*P*(p==="curl"?1.5:1),i[B.hyaw]=t.dir*.5*Lt(1.2,1.9,c),i[B.hpitch]=.42*Lt(.1,.5,c)*(1-Lt(1.25,1.7,c));let T=P;return i[a]=pe([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),i[a+1]=pe([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*T+(1-T)*.4,i[a+3]=pe([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),i[a+2]=0,i[l]=pe([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*T,i[l+1]=pe([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*T,i[l+3]=.55,i[l+2]=0,i}var rf=.34;function of(i,t,e){let n=t.dir<0?-1:1,s=tf(t.dir),r=Lt(0,.16,e),o=Lt(.12,.36,e),a=Lt(.42,.66,e),l=Lt(1.25,1.8,e),c=s*(72+14*a)*ju*o*(1-l);vi(i,e,0,.9*(1-l));let A=t.high*.62*ei(gi*ni((e-.12)/.62))*s+(1-s)*t.high*.35*ei(gi*ni((e-.1)/.6)),f=s*(1-l);i[B.rroll]=-n*c,i[B.ry]=A+f*at(0,.115,o)*1;let h=n>0?B.L:B.R,u=n>0?B.R:B.L;return i[B.py]=at(i[B.py],-.05,o*f)-.08*r*(1-o),i[h+1]=at(i[h+1],.16,o*f),i[h+2]=at(i[h+2],-.18,o*f),i[h+3]=at(0,.7,o*f),i[u+1]=at(i[u+1],.34,o*f),i[u]=at(i[u],n*-.12,o*f),i[u+2]=at(i[u+2],.1,o*f),i[u+3]=at(0,.5,o*f),i[B.cpitch]=at(i[B.cpitch],.12,o),i[B.croll]=-n*.22*o*f,i[B.hpitch]=0,i[B.hold]=Lt(.06,.28,e)*(1-l),i[B.hx]=at(0,n*.05,s*o),i[B.hy]=at(.95+t.high*.75,1.72,s*o),i[B.hz]=at(.36,.2,o),i[B.spread]=.1,i}function af(i,t=1){return i[B.hold]=t,i[B.hx]=0,i[B.hy]=1.02,i[B.hz]=.27,i[B.spread]=.105,i[B.cpitch]=QA(i[B.cpitch],.1),i}function lf(i,t){let e=t/.5;return vi(i,t),i[B.AR]=pe([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[B.AR]=pe([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[B.AR+3]=pe([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[B.AR+1]=.25,i[B.AL]=pe([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[B.cyaw]=pe([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[B.cpitch]=pe([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[B.L+2]=.18,i[B.R+2]=-.16,i}function cf(i,t,e){let n=Lt(0,.16,e),s=Lt(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?B.L:B.R,l=o>0?B.R:B.L;return vi(i,e),i[B.py]=at(i[B.py],-.6,r),i[B.pz]=-.28*r,i[B.ppitch]=-.85*r,i[B.cpitch]=at(.05,-.52,r),i[B.hpitch]=.1,i[B.proll]=o*.25*r,i[a]=at(i[a],o*.04,r),i[a+1]=at(on,.13,r),i[a+2]=at(0,.52,r),i[a+3]=at(0,-.5,r),i[l]=at(i[l],-o*.12,r),i[l+1]=at(on,.1,r),i[l+2]=at(0,.1,r),i[l+3]=at(0,.5,r),i[l+6]=.9*r,i[B.AL]=at(.1,-.7,r),i[B.AR]=at(.1,-.7,r),i[B.AL+1]=i[B.AR+1]=at(.2,.85,r),i[B.AL+3]=i[B.AR+3]=.35,i}function WA(i,t,e){let n=Lt(0,.1,e)*(1-Lt(.22,.42,e)),s=t.foot>0?B.L:B.R;return i[s]=at(i[s],t.bx,n),i[s+2]=at(i[s+2],ef(.55,t.bz),n),i[s+1]=at(i[s+1],.12,n),i[s+3]=at(i[s+3],-.1,n),i[B.py]-=.1*n,i[B.pz]+=.1*n,i[B.cpitch]+=.2*n,i[B.AL+1]+=.5*n,i[B.AR+1]+=.5*n,i}function Af(i,t){let e=ei(gi*ni(t/.75));return i[B.cpitch]+=.7*e,i[B.py]-=.1*e,i[B.AL]+=1.1*e,i[B.AR]+=.9*e,i[B.AL+1]+=.7*e,i[B.AR+1]+=.8*e,i[B.hpitch]+=.2*e,i}function hf(i,t,e){let n=ni(t/.42),s=ei(gi*n),r=e>0?B.L:B.R,o=-gi*.75+n*Fo*.8;return i[r]=at(i[r],e*(.02+.22*$u(o+gi*.5)),s),i[r+2]=at(i[r+2],.36+.17*ei(o+gi*.5),s),i[r+1]=at(i[r+1],.27,s),i[r+3]=at(i[r+3],.3,s),i[B.pyaw]+=-e*.35*s,i[B.cyaw]+=e*.45*s,i[B.croll]+=-e*.2*s,i[B.px]+=e*.06*s,i[B.py]-=.04*s,i[B.AL+1]+=.6*s,i[B.AR+1]+=.6*s,i}function uf(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=ei(gi*ni((r-.22)/.6));vi(i,e);let a=Lt(0,.18,r)*(1-Lt(.2,.3,r))+Lt(.82,.9,r)*(1-Lt(.92,1,r));i[B.ry]=.34*o,i[B.py]-=.13*a;for(let c of[B.L,B.R])i[c+3]=.8*o,i[c+1]=on+.05*o,i[c+2]=-.14*o;let l=Lt(.12,.3,r)*(1-Lt(.85,1,r));i[B.AL]=at(1.2,2.9,l),i[B.AR]=at(1.2,2.9,l),i[B.AL+1]=i[B.AR+1]=.32,i[B.AL+3]=i[B.AR+3]=at(1.3,.35,l),i[B.hpitch]=-.25*o,i[B.cpitch]=-.1*o}else if(t==="slide"){let r=Lt(0,.3,e);vi(i,e),i[B.py]=at(-.035,-.4,r),i[B.ppitch]=-.22*r,i[B.cpitch]=-.42*r,i[B.hpitch]=-.35*r;for(let[a,l]of[[B.L,1],[B.R,-1]])i[a]=l*at(.1,.16,r),i[a+2]=at(0,-.38,r),i[a+1]=at(on,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=ei(e*9)*.08;i[B.AL]=i[B.AR]=at(.2,.55+o,r),i[B.AL+1]=i[B.AR+1]=at(.2,1.75+o,r),i[B.AL+3]=i[B.AR+3]=at(.4,.35,r)}else if(t==="pump"){vi(i,e);let r=tf(ei(s*5));i[B.py]-=.03*r,i[B.AR]=at(1.9,2.6,r),i[B.AR+1]=.2,i[B.AR+3]=at(1.7,1,r),i[B.AL]=.5,i[B.AL+3]=1.4,i[B.AL+1]=.3,i[B.cyaw]=-.25,i[B.hpitch]=-.15,i[B.croll]=.08*ei(s*5)}else t==="sad"&&(vi(i,e),i[B.cpitch]=.22,i[B.hpitch]=.55,i[B.AL]=i[B.AR]=.5,i[B.AL+1]=i[B.AR+1]=.62,i[B.AL+3]=i[B.AR+3]=1.75,i[B.AL+2]=i[B.AR+2]=.9);return i}var{sin:Qn,cos:Bi,abs:le,min:Ue,max:Jt,hypot:Ft,atan2:Gi,PI:XA,sign:We,sqrt:F_,exp:Br}=Math,Tt=8,st=14;var be=2.05,Se=2,er=4;var Kt=.115,Pr=9.8,Rr=1.05,gm=.05,ii=1.15,xm=(i,t)=>{let e=Math.abs(t);return e<14?i:-Math.sign(t)*(e<112?Math.min(1.81,.45+(e-14)/33):Math.min(2.7,1.81+(e-112)/30))},Uo=[{id:"rookies",name:"Park Rookies",stars:1,sp:.78,think:.85,tackle:.18,aim:.22,gk:.4,press:.5},{id:"alley",name:"Alley Cats",stars:2,sp:.85,think:.66,tackle:.28,aim:.34,gk:.55,press:.65},{id:"night",name:"Night Owls",stars:3,sp:.91,think:.54,tackle:.4,aim:.46,gk:.68,press:.8},{id:"volt",name:"Volt Squad",stars:4,sp:.96,think:.44,tackle:.52,aim:.58,gk:.8,press:.92},{id:"legends",name:"Street Legends",stars:5,sp:.99,think:.38,tackle:.56,aim:.64,gk:.86,press:1}],fl=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],vm={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},U_=[[0,-3.2],[3.6,2.6],[-3.6,2.6]];var N_={shot:0,dribble:0,pass:0,speed:0},YA=class{constructor(t,e=Math.random,n=1,s=null){this.rand=e;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},o=Jt(0,(r.shot+r.dribble+r.pass+r.speed)/4),a=fl[n]||fl[1],l={...t};this.level=n,l.sp*=a.sp*(1+.05*o),l.think*=a.think*(1-.12*o);for(let c of["tackle","aim","gk","press"])l[c]=Ue(.97,l[c]*a[c]);l.cut=a.cut,this.ai=[{...vm,sp:vm.sp*a.mate,cut:.6},l],this.score=[0,0],this.clock=120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let c=0;c<2;c++)for(let A=0;A<er;A++)this.p.push({id:c*er+A,team:c,i:A,gk:A===er-1,x:0,z:0,vx:0,vz:0,yaw:c?XA:0,ph:Math.random(),act:null,at:0,cool:0,think:e(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:Kt,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(t,e={}){this.events.push({type:t,...e})}kickoff(t){let e=t?-1:1;this.phase="ready",this.pt=0,this.kick=t;for(let r of this.p){let o=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-o*(st-.8)):(r.x=o*U_[r.i][0]*(r.team===t?1:.55),r.z=r.i?-o*(r.team===t?.9:3.4):-o*(r.team===t?5:7)),r.yaw=r.team?XA:0}let n=this.p[t*er+1];n.x=0,n.z=-e*.5;let s=this.ball;Object.assign(s,{x:0,y:Kt,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=t?this.nearest(0,0,0).id:1}nearest(t,e,n,s){let r=null,o=1e9;for(let a of this.p)if(a.team===t&&!a.gk&&a!==s){let l=Ft(a.x-e,a.z-n);l<o&&(o=l,r=a)}return r}fwd(t){return[Qn(t.yaw),Bi(t.yaw)]}might(t){return t.team?N_:t.pw||this.pw}mine(t){return t.team===0&&t.id===this.ctl}busy(t){return t.act&&["strike","slide","dive","stumble","throw","hold"].includes(t.act.type)}aimAt(t,e,n,s){let r=t.team?-st:st,o=e-t.x,a=r-t.z,l=Ft(o,a);return{style:n>1.15&&s<.55&&l>3.5?"chip":le(e)>.75&&s<.86?"curl":"laces",d:l}}shoot(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;let{style:r,d:o}=this.aimAt(t,e,n,s),a=t.team?-st:st,l=Gi(e-t.x,a-t.z),c=We(e-t.x)*(t.team?-1:1)||1,A=r==="curl"?-c:(le(ki(t.yaw,l))>.5?-We(ki(t.yaw,l)):-1)||-1,f=l-A*(r==="curl"?.3:.16);return t.act={type:"strike",style:r,foot:A,pow:s,t:0,shot:{tx:e,ty:n,yaw:l,style:r,pow:s},face:f,hit:!1,h:ni(n/2),goal:a},this.stats.shots+=t.team?0:1,this.say("windup",{p:t.id}),!0}path(t,e,n,s,r=22){let{style:o}=this.aimAt(t,e,n,s),a=this.ball,l=t.team?-st:st,c=l-a.z,A=e-a.x,f=Ft(A,c),h=We(e-t.x)||1,u=this.might(t).shot,d=(1+.18*u)*(o==="chip"?at(8.5,11,s):o==="curl"?at(12,16.5,s):at(14,22,s)),g=f/d,p=o==="curl"?h*at(5,8.5,s)*(1+.35*u)*Ue(1,f/7):0,m=[];for(let _=0;_<=r;_++){let x=g*_/r;m.push([a.x+(A/g-p*g/2)*x+p*x*x/2,Jt(Kt*.7,Kt+((n-Kt)/g+Pr*g/2)*x-Pr*x*x/2),a.z+c/g*x])}return{style:o,pts:m,foot:o==="curl"?-h:0}}pick(t,e,n){let s=null,r=-1e9,o=Ft(e,n)>.25,a=o?Gi(e,n):t.yaw;for(let l of this.p)if(l.team===t.team&&l!==t&&!l.gk){let c=l.x-t.x,A=l.z-t.z,f=Ft(c,A),u=-le(ki(a,Gi(c,A)))*(o?3:1.8)-le(f-6)*.05;for(let d of this.p)d.team!==t.team&&!d.gk&&this.lane(t,l,d)<.7&&(u-=.35);u>r&&(r=u,s=l)}return s}pass(t,e,n){if(this.ball.owner!==t||this.busy(t))return!1;let s=this.pick(t,e,n);return s?this.passTo(t,s):!1}meet(t,e,n,s){let r=n.x,o=n.z,a=9,l=.5;for(let c=0;c<4;c++){let A=Ft(r-t,o-e);if(s)l=Jt(.55,A/10.5),a=A/l;else{let h=at(5.2,7,ni(A/12));a=F_(h*h+4*A),l=(a-h)/2+.02}let f=Ue(.7,l)*.75;r=Jt(-Tt+.7,Ue(Tt-.7,n.x+n.vx*f)),o=Jt(-st+.9,Ue(st-.9,n.z+n.vz*f))}return{x:r,z:o,v:a,T:l}}lane(t,e,n){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r||1,a=ni(((n.x-t.x)*s+(n.z-t.z)*r)/o);return Ft(n.x-t.x-s*a,n.z-t.z-r*a)}passTo(t,e){let{x:n,z:s}=this.meet(t.x,t.z,e),r=Ft(n-t.x,s-t.z),o=Gi(n-t.x,s-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Ue(a,this.lane(t,{x:n,z:s},A)));let l=ki(t.yaw,o),c=l>0?-1:1;return t.act={type:"strike",style:"pass",foot:c,pow:.4,t:0,pass:{q:e,x:n,z:s,loft:a<.95&&r>3},face:o-c*.35,hit:!1,h:0},t.team||this.stats.passes++,!0}skill(t){if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=null,n=1e9;for(let c of this.p)if(c.team!==t.team){let A=Ft(c.x-t.x,c.z-t.z);A<n&&(n=A,e=c)}let[s,r]=this.fwd(t),o=e&&We((e.x-t.x)*r-(e.z-t.z)*s)||1,a=Ft(t.vx,t.vz)>2.2&&this.rand()<.55;t.act={type:a?"spin":"step",t:0,side:-o,yaw0:t.yaw,len:a?.52:.42};let l=this.mine(t)?this.might(t).dribble:0;return t.safe=.85+.45*l,t.skillCool=1.5-.75*l,t.burst=.95+.35*l,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:t.act.type}),!0}tackle(t,e){if(this.ball.owner===t||this.busy(t)||t.cool>0)return!1;let n=this.ball,s=Ft(n.x-t.x,n.z-t.z),r=Gi(n.x-t.x,n.z-t.z);if(t.yaw+=ki(t.yaw,r)*.8,s>1.25||e){t.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let o=7.2;t.vx=Qn(r)*o,t.vz=Bi(r)*o,t.cool=1.15,this.say("slide",{p:t.id})}else t.act={type:"poke",t:0,foot:-1,len:.42,done:!1},t.cool=.55;return!0}switchTo(){let t=this.ball,e=this.p[this.ctl],n=this.nearest(0,t.x+t.vx*.25,t.z+t.vz*.25,e);n&&(this.ctl=n.id)}step(t,e){this.t+=t;let n=this.ball;if(this.phase==="ready")this.pt+=t,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=Jt(0,this.clock-t),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=t;let s=this.phase==="play";for(let r of this.p)r.cool=Jt(0,r.cool-t),r.safe=Jt(0,(r.safe||0)-t),r.skillCool=Jt(0,(r.skillCool||0)-t),r.burst=Jt(0,(r.burst||0)-t),r.act&&(r.act.t+=t,this.action(r,t));if(s){this.user(e,t);for(let r of this.p)r.gk?this.keeper(r,t):(r.id!==this.ctl||e.auto)&&this.think(r,t)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,t);this.apart(),this.moveBall(t),s&&this.contest(t)}finish(){this.phase="end",this.pt=0;let t=this.score[0]>this.score[1];this.say("end",{win:t});for(let e of this.p)e.act={type:"cheer",kind:e.team===0===t?e.i===1?"pump":"jump":"sad",t:0},e.vx=e.vz=0}user(t,e){let n=this.p[this.ctl],s=this.ball;if(!t.auto){let r=s.owner===n;if(n.mx=t.mx,n.mz=t.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(t.aim?.55:1),s.target===n&&!s.owner){let o=Ft(s.vx,s.vz)||1,a=s.vx/o,l=s.vz/o,c=Jt(.2,(n.x-s.x)*a+(n.z-s.z)*l),A=s.x+a*c-n.x,f=s.z+l*c-n.z,h=Ft(A,f),u=Ue(1,h/.5),d=A/(h||1)*u,g=f/(h||1)*u;(c<2.2||h<.35)&&(d+=t.mx*.35,g+=t.mz*.35),n.mx=d,n.mz=g;return}if(!r&&Ft(t.mx,t.mz)<.15&&!s.owner&&Ft(s.x-n.x,s.z-n.z)<5){let a=s.x+s.vx*.35,l=s.z+s.vz*.35,c=Ft(a-n.x,l-n.z);c>.25&&(n.mx=(a-n.x)/c,n.mz=(l-n.z)/c)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),o=this.p[this.ctl];this.swap=(this.swap||0)-e,r&&r!==o&&this.swap<0&&Ft(o.x-s.x,o.z-s.z)>Ft(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(t,e){let n=this.ai[t.team],s=this.ball,r=t.team?-1:1,o=s.owner,a=o&&o.team===t.team;t.think-=e,t.top=5.2*n.sp*(t.burst>0?1.2:1);let l=(p,m,_=1,x=.25)=>{let w=p-t.x,E=m-t.z,S=Ft(w,E);if(S<x){t.mx=t.mz=0;return}let v=Ue(1,S/.9)*_;t.mx=w/S*v,t.mz=E/S*v};if(o===t){let p=r*st,m=Ft(t.x,p-t.z),_=null,x=9;for(let b of this.p)if(b.team!==t.team&&!b.gk){let F=Ft(b.x-t.x,b.z-t.z);(b.z-t.z)*r>-.6&&F<x&&(x=F,_=b)}let w=(t.x>0?1:-1)*Ue(1.6,le(t.x)*.6)-t.x*.4,E=-t.x*.35+(t.i===1?.8:-.8)*r*.6,S=r*3;if(_&&x<2.6){let b=We(t.x-_.x)||(this.rand()<.5?1:-1),F=b>0?Tt-t.x:Tt+t.x;E+=(F<1.2?-b:b)*3.4*(2.8-x)/2}let v=Ft(E,S);if(t.mx=E/v,t.mz=S/v,t.top*=.9,t.think<0){t.think=n.think*(.6+this.rand()*.8);let b=_&&x<1.3,F=this.rand();if(m<8.6&&(F<.35+.4*(1-m/8.6)||m<4.2)){let P=this.p[(1-t.team)*er+er-1],L=We(-P.x||this.rand()-.5)||1,O=this.rand()<n.aim,V=O?L*at(.9,1.72,this.rand()):(this.rand()-.5)*4.9,T=O?at(.25,1.55,this.rand()):at(.2,2.7,this.rand());this.shoot(t,V,T,at(.5,.95,this.rand()));return}if(b&&F<.3+.3*n.press){if(this.rand()<.45&&this.skill(t)||this.pass(t,t.mx,t.mz))return}else if((F<.14||t.z*r>st-3&&le(t.x)>4)&&this.pass(t,-t.x*.3,r))return}return}if(a||!o&&s.target&&s.target.team===t.team&&s.target!==t){let p=o||s.target,m=t.i,x=(t.i===0||t.i===3?0:(t.i===1?1:-1)*r)*3.9*Tt/8+Qn(this.t*.7+t.id)*.8,w=p.z+r*(t.i===0?-3.6*st/14:t.i===3?-.6:2.9*st/14+Qn(this.t*.5+t.id*2)*1.1);w=Jt(-st+2,Ue(st-2.6,w)),t.i===0&&p.i!==0&&p.z*r<-4&&(x=-We(p.x)*3),Ft(x-p.x,w-p.z)<2.6&&(x+=We(x-p.x||1)*2.4);for(let E of this.p)E.team!==t.team&&this.lane(p,{x,z:w},E)<.7&&(x+=(x>E.x?1:-1)*1.1);l(Jt(-Tt+1,Ue(Tt-1,x)),w,.9);return}if(!o){let p=this.nearest(t.team,s.x,s.z),m=Ue(.8,Ft(s.x-t.x,s.z-t.z)/7);if(s.target===t){let _=Ft(s.vx,s.vz)||1,x=Jt(.2,((t.x-s.x)*s.vx+(t.z-s.z)*s.vz)/_);l(s.x+s.vx/_*x,s.z+s.vz/_*x,1,.12);return}if(p===t||t.team===0&&p.id===this.ctl&&this.nearest(0,s.x,s.z,p)===t&&!1){l(s.x+s.vx*m,s.z+s.vz*m,1,.1);return}}let c=o||s,A=this.nearest(t.team,c.x,c.z),f=t.team===1?A===t:A===t&&A.id!==this.ctl,h=-r*st;if(f){let p=Ft(c.x-t.x,c.z-t.z),m=.45+Ue(.8,p*.12);l(c.x+(o?o.vx*.22:0),c.z+(o?o.vz*.22:0)-r*(p>1.6?m:0),at(.72,1,n.press),.3),o&&p<1.35&&t.think<0&&(t.think=n.think*(1+this.rand()),this.rand()<n.tackle*(o&&this.mine(o)?1-.4*this.might(o).dribble:1)&&this.tackle(t,p>1.05&&this.rand()<.35));return}let u=this.p.filter(p=>p.team!==t.team&&!p.gk&&p!==o),d=u[t.i%Jt(1,u.length)]||c,g=t.i===0?.42:.3;l(at(d.x,0,g),at(d.z,h,g*.8),.88,.35)}keeper(t,e){let n=this.ball,s=t.team?-1:1,r=-s*st,o=this.ai[t.team];if(t.top=3.4,t.act){t.act.type==="hold"&&(t.mx=t.mz=0);return}let a=(n.z-r)*s,l=Ft(n.x,n.z-r),c=at(.55,1.7,ni(1-l/12));n.owner&&n.owner.team!==t.team&&l<4.4&&(c=2);let A=Jt(-be+.35,Ue(be-.35,n.x*c/Jt(1.2,a)*1.05)),f=r+s*c,h=A-t.x,u=f-t.z,d=Ft(h,u);if(t.mx=d>.06?h/Jt(d,.35):0,t.mz=d>.06?u/Jt(d,.35):0,t.face=Gi(n.x-t.x,n.z-t.z),!n.owner&&!n.shot&&Ft(n.x-t.x,n.z-t.z)<2.4&&le(n.x)<be+1.2&&a<2.6){let g=Ft(n.x-t.x,n.z-t.z)||1;t.top=4.6,t.mx=(n.x-t.x)/g,t.mz=(n.z-t.z)/g,g<.7&&n.y<1.3&&this.catchBall(t)}n.owner&&n.owner.team!==t.team&&!this.busy(n.owner)&&Ft(n.x-t.x,n.z-t.z)<.75&&t.cool<=0&&(t.cool=1,this.rand()<o.gk*.55&&!(n.owner.safe>0)&&this.catchBall(t))}catchBall(t){let e=this.ball;e.owner=t,e.shot=null,e.target=null,e.vx=e.vy=e.vz=0,t.act={type:"hold",t:0,len:.9},this.say("catch",{p:t.id})}action(t,e){let n=t.act,s=this.ball;if(n.type==="strike"){let r=$i[n.style],o=hl[n.style];if(t.yaw+=ki(t.yaw,n.face)*(1-Br(-e*(n.t<r?17:2))),!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(t,n)),n.t>=o&&(t.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&Ft(s.x-t.x-Qn(t.yaw)*.25,s.z-t.z-Bi(t.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let o=s.owner;if(!o||o.team!==t.team&&!(o.safe>0)){n.done=!0,o&&(o.cool=.7,o.act=o.act&&o.act.type==="strike"&&o.act.hit?o.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=t,s.target=null,s.shot=null;let a=n.type==="slide"?5.2:2.6;s.vx=Qn(t.yaw)*a+t.vx*.25,s.vz=Bi(t.yaw)*a+t.vz*.25,s.vy=.5,!t.team&&o&&this.stats.steals++,this.say("tackle",{p:t.id,won:!!o})}}n.t>=n.len&&(t.act=null)}else if(n.type==="spin"||n.type==="step")(n.t>=n.len||s.owner!==t)&&(t.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=t.team?-1:1,o=null,a=-9;for(let l of this.p)if(l.team===t.team&&!l.gk){let c=9;for(let A of this.p)A.team!==t.team&&(c=Ue(c,Ft(A.x-l.x,A.z-l.z)));c-=le(Ft(l.x-t.x,l.z-t.z)-7)*.2,c>a&&(a=c,o=l)}t.act={type:"throw",t:0,len:.5,q:o},t.face=Gi(o.x-t.x,o.z-t.z)}}else if(n.type==="throw"){if(t.yaw+=ki(t.yaw,t.face)*(1-Br(-e*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,o=Ft(r.x-t.x,r.z-t.z),a=Jt(.45,o/11.5);s.owner=null,s.free=.05,s.last=t,t.cool=.8,s.target=r,s.passT=0;for(let l of this.p)l.reads=this.rand()<this.ai[l.team].cut;s.x=t.x+Qn(t.yaw)*.4,s.z=t.z+Bi(t.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*a*.7-s.x)/a,s.vz=(r.z+r.vz*a*.7-s.z)/a,s.vy=(.2-s.y)/a+Pr*a/2,s.curl=0,this.say("throw")}n.t>=n.len&&(t.act=null)}else n.type==="dive"?n.t>=1.75?t.act=null:n.move&&n.t>.1&&n.t<.62&&(t.x+=n.mx*e):n.type==="stumble"&&n.t>=n.len&&(t.act=null)}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=Jt(0,$i[e.style]-e.t),o=(e.style==="pass"?.4:.38)+Ue(.5,r*at(e.style==="pass"?2.6:1.9,Ue(4,t.v||0),.35)),a=Bi(t.yaw),l=Qn(t.yaw);return[t.x+s*a+o*l,t.z-s*l+o*a]}strikeBall(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,e.pass){let u=e.pass,d=this.meet(n.x,n.z,u.q,u.loft),g=d.x-n.x,p=d.z-n.z,m=Ft(g,p)||1;n.target=u.q,n.passT=0;let _=1-.6*this.might(t).pass;for(let x of this.p)x.reads=this.rand()<this.ai[x.team].cut*(x.team?_:1);u.q.cool=0,n.vx=g/m*d.v,n.vz=p/m*d.v,n.vy=u.loft?Pr*d.T/2:0,n.y=Kt,this.say("pass",{p:t.id});return}let s=e.shot,r=e.goal,o=r-n.z,a=s.tx-n.x,l=Ft(a,o),c=s.style==="chip"?at(8.5,11,s.pow):s.style==="curl"?at(12,16.5,s.pow):at(14,22,s.pow),A=this.might(t).shot,f=l/(c*(1+.18*A));n.y=Kt,n.vz=o/f;let h=s.style==="curl"?-e.foot*(t.team?-1:1)*at(5,8.5,s.pow)*(1+.35*A)*Ue(1,l/7):0;n.curl=h,n.vx=a/f-h*f/2,n.vy=(s.ty-n.y)/f+Pr*f/2,n.shot={by:t.id,team:t.team,tx:s.tx,ty:s.ty,T:f,t:0,goal:r,style:s.style},this.say("shot",{p:t.id,style:s.style,pow:s.pow,kmh:Math.round(c*(1+.18*A)*4.2)}),this.plan(n.shot,l)}plan(t,e){let n=this.p[(1-t.team)*er+er-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=le(t.tx)<be&&t.ty<Se,o=t.T*(1-le(n.z-t.goal)/Jt(1,e)*1),l=t.tx*.9-n.x,c=Jt(0,le(l)-.35),A=at(.2,.09,s.gk),f=A+.06+c/at(4.4,7.4,s.gk)+(t.ty>1.45?.08:0),h=r?Lt(-.17,.09,o-f)*at(.62,.98,s.gk):0;t.team===0&&this.score[0]<this.score[1]&&(h*=.85);let u=this.might(this.p[t.by]).shot;h*=1-.3*u,r&&(h=Jt(h,(1-Lt(.15,1,c))*at(.6,.92,s.gk)*(1-.18*u))),t.saved=this.rand()<h;let d=Jt(-1,Ue(1,l/1.5))*(n.team?-1:1),g=Jt(.02,o-rf);t.keeper=n,t.when=o,t.dive={at:t.saved?g:Jt(g,A*.8),dir:le(d)<.28?0:d,high:ni((t.ty-.35)/1.4),mx:Jt(0,le(l)-1.15)*We(l)/.5*(t.saved?1:.55)}}reach(t,e){let n=this.ball,s=e.goal>0?-1:1,r=Ft(n.vx,n.vz)||1,o=Jt(.14,e.when-e.t-.28/r),a=n.x+n.vx*o+.5*n.curl*o*o,l=Jt(Kt,n.y+n.vy*o-Pr/2*o*o),c=a-t.x,A=a,f=Ue(Se-.1,l);return e.saved||(le(c)>.85?A=t.x+We(c)*Jt(.75,le(c)*.8-.12):f=f>1?f-.45:f+.4),{D:Jt(.24,o),G:[A,f,t.z+s*.28],x0:t.x,z0:t.z,saved:e.saved}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=t.top||5,a=Ft(s,r);a>1&&(s/=a,r/=a);let l=13;if(n){if(n.type==="strike"){let x=$i[n.style],w=n.style==="pass"?2.6:n.t<x?1.9:.9,E=[Qn(n.face),Bi(n.face)];s=E[0],r=E[1],o=w,l=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))o=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))o=0,l=16;else if(n.type==="slide"){let x=Br(-e*2.6);t.vx*=x,t.vz*=x,l=0}else if(n.type==="poke")o*=.8;else if(n.type==="spin"||n.type==="step"){o=n.type==="spin"?4.4:4;let x=Bi(t.yaw0||n.yaw0),w=Qn(n.yaw0);a<.2&&(s=w,r=x),s+=x*n.side*.55,r-=w*n.side*.55;let E=Ft(s,r);s/=E,r/=E}}let c=s*o,A=r*o,f=c-t.vx,h=A-t.vz,u=Ft(f,h),d=l*e,g=t.vx,p=t.vz;u>d&&u>0?(t.vx+=f/u*d,t.vz+=h/u*d):l&&(t.vx=c,t.vz=A),t.x+=t.vx*e,t.z+=t.vz*e;let m=.32;if(t.gk&&(t.x=Jt(-3.2,Ue(3.2,t.x))),le(t.x)>Tt-m&&(t.x=We(t.x)*(Tt-m),t.vx*=.2),le(t.z)>st-m&&(t.z=We(t.z)*(st-m),t.vz*=.2),t.v=Ft(t.vx,t.vz),!n||n.type==="poke"||n.type==="stumble"){let x=t.yaw;t.gk?x=t.face??t.yaw:t.v>.5?x=Gi(t.vx,t.vz):this.ball.owner!==t&&(x=Gi(this.ball.x-t.x,this.ball.z-t.z));let w=ki(t.yaw,x);t.yaw+=w*(1-Br(-e*11))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*XA*Lt(0,1,n.t/n.len));let _=((t.vx-g)*Bi(t.yaw)-(t.vz-p)*Qn(t.yaw))/Jt(e,.001);t.lean=at(t.lean,Jt(-1,Ue(1,_/13)),1-Br(-e*8))}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,l=Ft(o,a)||.01,c=.58-l;if(c>0){let A=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=o/l*c*A,s.z-=a/l*c*A,r.x+=o/l*c*(1-A),r.z+=a/l*c*(1-A)}}}moveBall(t){let e=this.ball,n=e.owner;if(e.free=Jt(0,e.free-t),e.px=e.x,e.py=e.y,e.pz=e.z,n){let a,l,c=Kt,A=n.act,[f,h]=this.fwd(n);if(A&&(A.type==="hold"||A.type==="throw")){if(a=n.x+f*.33,l=n.z+h*.33,c=1.02,A.type==="throw"){let _=A.t/.3;a=n.x+f*at(.3,-.05,_)+-Bi(n.yaw)*.25*_,l=n.z+h*at(.3,-.05,_)+Qn(n.yaw)*.25*_,c=at(1.02,1.75,_)}}else if(A&&A.type==="strike")[a,l]=this.spot(n,A);else{let _=ni(n.v/5),x=(n.ph*2+.15)%1,w=.4+.1*_+.3*_*Qn(XA*x),E=-.09;a=n.x+f*w+Bi(n.yaw)*E,l=n.z+h*w-Qn(n.yaw)*E,A&&A.type==="spin"&&(a=n.x+f*.36,l=n.z+h*.36),A&&A.type==="step"&&(a=n.x+f*.38,l=n.z+h*.38)}let u=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(A&&A.type==="strike")&&l*u>st-Kt*.5&&le(e.x)<be-.2&&e.z*u>st-.6){e.owner=null,e.last=n,e.free=.5,e.shot=null,e.target=null,e.curl=0,e.y=Kt,e.vx=(a-e.x)*2,e.vy=0,e.vz=u*5.5,this.say("pass",{p:n.id});return}let d=1-Br(-t*(A&&A.type==="strike"?34:19)),g=at(e.x,a,d),p=at(e.z,l,d),m=at(e.y,c,d);e.vx=(g-e.x)/t,e.vz=(p-e.z)/t,e.vy=0,e.x=Jt(-Tt+Kt,Ue(Tt-Kt,g)),e.z=Jt(-st+Kt,Ue(st-Kt,p)),e.y=m;return}if(e.target){e.passT=(e.passT||0)+t;let a=e.target,l=Ft(e.vx,e.vz),c=a.x+a.vx*.12-e.x,A=a.z+a.vz*.12-e.z,f=Ft(c,A);if(e.passT>2.2||l<.6)e.target=null;else if(l>1&&f>.3){let h=Gi(e.vx,e.vz),u=Jt(-2.6*t,Ue(2.6*t,ki(h,Gi(c,A))));e.vx=Qn(h+u)*l,e.vz=Bi(h+u)*l}}let s=Jt(1,Math.ceil(Ft(e.vx,e.vy,e.vz)*t/.07)),r=t/s;for(let a=0;a<s;a++)this.sub(r);let o=e.shot;if(o){o.t+=t;let a=o.keeper;if(a&&!o.dove&&o.t>=o.dive.at&&(o.dove=!0,a.act={type:"dive",t:0,dir:o.dive.dir,high:o.dive.high,mx:o.dive.mx,move:!0,...this.reach(a,o)},a.vx=a.vz=0,this.say("dive")),a&&o.saved&&!o.met&&o.t>=o.when-.01){o.met=!0;let l=Ft(e.vx,e.vz)<13.5&&this.rand()<.6;this.say("save",{p:a.id,soft:l});let c=o.goal;l&&le(o.dive.dir)<.5?this.catchBall(a):(e.last=a,e.vx=(We(e.x-a.x||o.tx)||1)*at(2,4.5,this.rand()),e.vz=-We(c)*at(3,6,this.rand()),e.vy=at(1.5,3.4,this.rand()),e.curl=0),e.shot=null,e.free=.12}else o.t>o.T+1.2&&(e.shot=null)}}sub(t){let e=this.ball;e.vy-=Pr*t,e.curl&&(e.vx+=e.curl*t);let n=e.z;if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<Kt&&(e.y=Kt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=Kt+.01){let s=Ft(e.vx,e.vz),r=Jt(0,s-2*t)/(s||1);e.vx*=r,e.vz*=r}if(this.inNet){let s=this.inNet*st;le(e.z)>st+ii-Kt&&(e.z=We(e.z)*(st+ii-Kt),e.vz*=-.12,e.vx*=.5,e.vy*=.6),le(e.x)>be-Kt&&(e.x=We(e.x)*(be-Kt),e.vx*=-.15),e.y>Se-.1&&(e.y=Se-.1,e.vy*=-.1),le(e.z)<st+Kt*1.5&&(e.z=this.inNet*(st+Kt*1.5),e.vz*=-.2);let r=Br(-t*2.2);e.vx*=r,e.vz*=r;return}if(le(e.x)>Tt-Kt){e.x=We(e.x)*(Tt-Kt);let s=e.y<Rr;e.vx*=-(s?.72:.35),e.vz*=s?.94:.7,e.curl=0,this.say(s?"wall":"fence",{v:Ft(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(e.shot=null)}if(e.mouth){let s=We(e.z);if(le(e.z)<st-Kt){e.mouth=!1;return}le(e.x)>be-Kt&&(e.x=We(e.x)*(be-Kt),e.vx*=-.4),e.y>Se-Kt&&(e.y=Se-Kt,e.vy*=-.3),le(e.z)>st+Kt&&(e.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(e.z=s*(st-Kt),e.vz*=-.5));return}if(le(e.z)>st-Kt){let s=We(e.z),r=le(le(e.x)-be)<Kt+gm&&e.y<Se+Kt,o=le(e.y-Se)<Kt+gm&&le(e.x)<be;if(r||o){let l=Ft(e.vx,e.vy,e.vz);r?(e.vx=(le(e.x)>be?1:-1)*We(e.x)*Jt(1.5,l*.4),e.vz=-s*le(e.vz)*.6):(e.vy=(e.y>Se?1:-1)*Jt(1.5,l*.35),e.vz=-s*le(e.vz)*.55),e.z=s*(st-Kt),e.curl=0,e.shot=null,this.say("post",{v:l});return}if(le(e.x)<be&&e.y<Se){e.mouth=!0;return}e.z=s*(st-Kt);let a=e.y<Rr;e.vz*=-(a?.7:.35),e.vx*=a?.94:.7,e.curl=0,this.say(a?"wall":"fence",{v:Ft(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(this.say("miss",{team:e.shot.team}),e.shot=null)}}goal(t){let e=this.ball;this.score[t]++,this.inNet=t?-1:1,this.phase="goal",this.pt=0;let n=e.last;(!n||n.team!==t)&&(n=e.shot?this.p[e.shot.by]:this.nearest(t,e.x,e.z)),this.scorer=n;let s=e.shot;e.shot=null,this.say("goal",{team:t,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-t}celebrate(){for(let t of this.p)t.team===this.scorer.team?t.act={type:"cheer",kind:t===this.scorer?["slide","jump","pump"][this.score[t.team]%3]:"jump",t:0}:t.gk||(t.act={type:"cheer",kind:"sad",t:0}),t.vx=t.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(t){let e=this.ball;if(e.owner){let l=e.owner;if(!l.gk&&!(l.safe>0)&&!(l.act&&l.act.type==="strike")){for(let c of this.p)if(c.team!==l.team&&!c.gk&&!this.busy(c)&&c.cool<=0){let A=Ft(e.x-c.x,e.z-c.z),f=c.id===this.ctl;if(A<.55){if(c.near+=t*(f?2:this.ai[c.team].tackle*1.1),c.near>.42){c.near=0,l.cool=.55,l.act={type:"stumble",t:0,len:.6},e.owner=c,e.last=c,f&&this.stats.steals++,this.say("steal",{p:c.id});return}}else c.near=Jt(0,c.near-t)}}return}if(e.free>0||e.y>1.35)return;let n=Ft(e.vx,e.vz),s=null,r=.62;for(let l of this.p){if(l.gk||l.cool>0||this.busy(l)||e.shot&&e.shot.team===l.team||e.target&&e.target.team!==l.team&&!l.reads)continue;let c=Ft(e.x-l.x,e.z-l.z)-(e.target===l?.45:0);c<r&&(r=c,s=l)}if(!s)return;let o=s,a=Ft(e.vx-o.vx,e.vz-o.vz);if(e.shot||a>12.5&&e.target!==o){(o.blocked!==e.shot||!e.shot)&&(o.blocked=e.shot,o.cool=.25,this.rand()<.55&&(e.vx=e.vx*-.25+(this.rand()-.5)*3,e.vz*=-.3,e.vy=1.4,e.curl=0,e.shot=null,e.target=null,e.free=.1,this.say("block")));return}e.owner=o,e.last=o,e.target=null,e.curl=0,e.shot=null,this.say("trap",{p:o.id}),o.team===0?this.ctl=o.id:o.think=this.ai[1].think*(.5+this.rand())}};function Cs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let A=0;A<i.length;++A){let f=i[A],h=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,A),c+=d}}if(e){let A=0,f=[];for(let h=0;h<i.length;++h){let u=i[h].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+A);A+=i[h].attributes.position.count}l.setIndex(f)}for(let A in r){let f=ym(r[A]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,f)}for(let A in o){let f=o[A][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let h=0;h<f;++h){let u=[];for(let g=0;g<o[A].length;++g)u.push(o[A][g][h]);let d=ym(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(d)}}}return l}function ym(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let A=i[c];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new ae(o,e,n),l=0;for(let c=0;c<i.length;++c){let A=i[c];if(A.isInterleavedBufferAttribute){let f=l/e;for(let h=0,u=A.count;h<u;h++)for(let d=0;d<e;d++){let g=A.getComponent(h,d);a.setComponent(h+f,d,g)}}else o.set(A.array,l);l+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var dl=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ps(s);return n&&(r.colorSpace=vn),r.anisotropy=8,r};function ff(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var z_="Lilita One, Arial Black, sans-serif";function O_(){let t=Tt*2*92+128,e=st*2*92+128;return dl(t,e,n=>{n.fillStyle="#1b2250",n.fillRect(0,0,t,e),n.save(),n.translate(t/2,e/2),n.scale(92,92),n.beginPath(),n.rect(-Tt,-st,Tt*2,st*2),n.clip();let s=n.createLinearGradient(0,-st,0,st);s.addColorStop(0,"#1c6fd6"),s.addColorStop(.5,"#2a56cf"),s.addColorStop(1,"#1c6fd6"),n.fillStyle=s,n.fillRect(-Tt,-st,Tt*2,st*2);let r=(l,c)=>{n.fillStyle=l,n.beginPath(),c(),n.closePath(),n.fill()};r("#13b6c9",()=>{n.moveTo(-Tt,-st),n.lineTo(-1,-st),n.bezierCurveTo(-1,-8,-5,-7,-Tt,-2.5)}),r("#13b6c9",()=>{n.moveTo(Tt,st),n.lineTo(1,st),n.bezierCurveTo(1,8,5,7,Tt,2.5)}),r("#ff5d73",()=>{n.moveTo(Tt,-st),n.lineTo(3.2,-st),n.bezierCurveTo(3.4,-10,6,-9.4,Tt,-6.4)}),r("#ff5d73",()=>{n.moveTo(-Tt,st),n.lineTo(-3.2,st),n.bezierCurveTo(-3.4,10,-6,9.4,-Tt,6.4)}),n.lineWidth=.5,n.strokeStyle="#ffc93c";for(let l of[1,-1])n.beginPath(),n.moveTo(-1.6*l,-st*l),n.bezierCurveTo(-1.6*l,-8.4*l,-5.4*l,-7.6*l,-Tt*l,-3.2*l),n.stroke();n.fillStyle="#2146b8",n.beginPath(),n.arc(0,0,3,0,7),n.fill(),n.save(),n.rotate(-.35),n.fillStyle="#ffc93c",n.beginPath();for(let[l,c]of[[.75,-2.5],[-1.25,.3],[-.1,.3],[-.75,2.5],[1.3,-.5],[.15,-.5]])n.lineTo(l,c);n.closePath(),n.fill(),n.restore(),n.strokeStyle="#fff",n.lineWidth=.09;let o=(...l)=>{n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()};n.strokeRect(-Tt+.12,-st+.12,Tt*2-.24,st*2-.24),o(-Tt,0,Tt,0),n.beginPath(),n.arc(0,0,3,0,7),n.stroke();for(let l of[1,-1])n.beginPath(),n.ellipse(0,st*l,4.4,4,0,l>0?Math.PI:0,l>0?Math.PI*2:Math.PI),n.fillStyle="rgba(12,22,70,.35)",n.fill(),n.stroke(),n.fillStyle="#fff",n.beginPath(),n.arc(0,(st-5.4)*l,.12,0,7),n.fill();let a=ff(5);for(let l=0;l<900;l++){n.globalAlpha=.02+a()*.05,n.strokeStyle=a()<.6?"#fff":"#0a1030",n.lineWidth=.01+a()*.03;let c=(a()-.5)*16,A=(a()-.5)*28,f=a()*7,h=.2+a()*.9;n.beginPath(),n.moveTo(c,A),n.quadraticCurveTo(c+Math.cos(f)*h*.5+.1,A+Math.sin(f)*h*.5,c+Math.cos(f)*h,A+Math.sin(f)*h),n.stroke()}for(let l=0;l<260;l++)n.globalAlpha=.03+a()*.03,n.fillStyle=a()<.5?"#071030":"#fff",n.beginPath(),n.ellipse((a()-.5)*16,(a()-.5)*28,.2+a()*1.3,.1+a()*.6,a()*3,0,7),n.fill();n.globalAlpha=1,n.restore()})}var k_=()=>dl(128,128,i=>{i.clearRect(0,0,128,128),i.strokeStyle="#dfe8f5",i.lineWidth=5,i.beginPath();for(let t of[-64,0,64,128])i.moveTo(t,0),i.lineTo(t+128,128),i.moveTo(t+128,0),i.lineTo(t,128);i.stroke()}),G_=()=>dl(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function H_(i,t){return dl(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let l=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,l+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+z_,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+l/2,s/2+4,l-30),r+=l}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var qA="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function V_(){let i=new Le({side:en,depthWrite:!1,fog:!1,uniforms:{k:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:qA+`varying vec3 d;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=sky(v);if(v.y>.01){vec2 u=v.xz/(v.y+.12)*vec2(1.,.55);float f=n(u*1.6)*.5+n(u*3.4+4.)*.3+n(u*7.+9.)*.2;float cl=smoothstep(.50,.80,f)*smoothstep(.02,.16,v.y)*smoothstep(.8,.3,v.y);c=mix(c,mix(vec3(1.,.52,.42),vec3(.38,.24,.52),smoothstep(.08,.4,v.y)),cl*.75);vec2 g=floor(v.xz/(v.y+.3)*90.);float st=step(.9965,h(g))*smoothstep(.25,.6,v.y);c+=st*.7;}gl_FragColor=vec4(c*k,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),t=new ve(new Yi(1,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function Q_(){let i=ff(11),t=[],e=90;for(let o=0;o<e;o++){let a=(i()*1.5-.75)*Math.PI,l=48+i()*60,c=6+Math.pow(i(),2)*34*(l/80),A=5+i()*8,f=new Si(A,c,A*.8);f.deleteAttribute("uv");let h=Math.sin(a)*l,u=Math.cos(a)*l;f.rotateY(a+(i()-.5)*.5),f.translate(h,c/2-13,u);let d=f.attributes.position.count,g=new Float32Array(d).fill(i()*100);f.setAttribute("seed",new ae(g,1)),t.push(f)}let n=Cs(t),s=new Le({fog:!1,vertexShader:"attribute float seed;varying vec3 p;varying vec3 n;varying float s;varying float dz;void main(){p=position;n=normal;s=seed;vec4 v=modelViewMatrix*vec4(position,1.);dz=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:qA+`varying vec3 p;varying vec3 n;varying float s;varying float dz;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2))+s)*43758.5);}void main(){vec3 q=normalize(n);float u=abs(q.x)>abs(q.z)?p.z:p.x;vec2 c=vec2(u/1.15,p.y/1.45);vec2 f=fract(c),i=floor(c);float w=step(.22,f.x)*step(f.x,.78)*step(.28,f.y)*step(f.y,.80)*step(abs(q.y),.5);float on=step(.52+.2*sin(s),h(i));vec3 base=mix(vec3(.075,.07,.17),vec3(.30,.17,.27),smoothstep(-4.,26.,p.y)*.55+max(0.,dot(q,normalize(vec3(-.35,.1,1.))))*.35);vec3 lit=mix(vec3(1.,.72,.36),vec3(.65,.85,1.),step(.82,h(i+7.)))*(.55+.9*h(i+3.));vec3 col=mix(base,lit,w*on)+w*(1.-on)*vec3(.03,.035,.07);vec3 d=normalize(p-cameraPosition);col=mix(col,sky(vec3(d.x,.03,d.z)),smoothstep(35.,150.,dz)*.62);gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),r=new ve(n,s);return r.frustumCulled=!1,r}function W_(i){let t=pm("crowd"),e=t.attributes.position.count,n=GA();HA(n,i);for(let d of n)d.updateMatrix();let s=ws.names.map(d=>new I(...ws.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),l=new I,c=new I,A=new I,f=new I,h=new I;for(let d=0;d<e;d++){l.fromBufferAttribute(t.attributes.position,d),f.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),h.set(0,0,0);for(let g=0;g<4;g++){let p=t.attributes.skinWeight.getComponent(d,g);if(!p)continue;let m=t.attributes.skinIndex.getComponent(d,g);c.copy(l).sub(s[m]).applyMatrix4(n[m].matrix),A.addScaledVector(c,p),c.copy(f).applyQuaternion(n[m].quaternion),h.addScaledVector(c,p)}A.toArray(r,d*3),h.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let u=new De;return u.setAttribute("position",new ae(r,3)),u.setAttribute("normal",new ae(o,3)),u.setAttribute("zone",new ae(a,1)),u.setIndex(t.index),u}function X_(i,t,e){let n=ff(3),s=new Jn,r=e?e.slice():[];if(!e){let h=(u,d)=>{for(let g=0;g<u;g++)n()<.9&&r.push(d(g))};for(let u=0;u<3;u++)for(let d of[-1,1])h(26,g=>[d*(Tt+1.5+u*.95),.35+u*.5,-st+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let u=0;u<3;u++)h(18,d=>[-Tt+.5+d*.93+(n()-.5)*.3,.35+u*.5,st+2.6+u*.95,Math.PI])}for(let h=r.length-1;h>0;h--){let u=n()*(h+1)|0;[r[h],r[u]]=[r[u],r[h]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(h=>{let u=ti();return u[B.py]=-.02,h===0&&(u[B.AL]=u[B.AR]=2.7,u[B.AL+1]=u[B.AR+1]=.35,u[B.AL+3]=u[B.AR+3]=.4),h===1&&(u[B.AL]=u[B.AR]=1,u[B.AL+3]=u[B.AR+3]=1.2,u[B.AL+2]=u[B.AR+2]=.7),h===2&&(u[B.AL]=.2,u[B.AR]=2.6,u[B.AR+1]=.3,u[B.AR+3]=.5,u[B.AL+3]=1),W_(u)}),a=new Da;a.onBeforeCompile=h=>{h.uniforms.uT=i.time,h.uniforms.uH=i.hype,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let l=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],c=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new bt;for(let h=0;h<3;h++){let u=r.filter((_,x)=>x%3===h),d=new Vs(o[h],a,u.length),g=[new Float32Array(u.length*3),new Float32Array(u.length*3),new Float32Array(u.length*3)],p=new Float32Array(u.length),m=new qe;u.forEach((_,x)=>{m.position.set(_[0],_[1],_[2]),m.rotation.y=_[3]+(n()-.5)*.6,m.scale.setScalar(.92+n()*.2),m.updateMatrix(),d.setMatrixAt(x,m.matrix),f.set(l[n()*l.length|0]).toArray(g[0],x*3),f.set(c[n()*c.length|0]).toArray(g[1],x*3),f.set(A[n()*A.length|0]).toArray(g[2],x*3),p[x]=n()}),d.geometry.setAttribute("iA",new Zn(g[0],3)),d.geometry.setAttribute("iB",new Zn(g[1],3)),d.geometry.setAttribute("iC",new Zn(g[2],3)),d.geometry.setAttribute("iP",new Zn(p,1)),d.frustumCulled=!1,s.add(d)}return s}function Y_(i,t){let e=r=>new qi(r),n=[],s=G_();s.wrapS=s.wrapT=gr;for(let r of[1,-1]){let o=[];for(let d of[-be,be]){let g=new jn(.06,.06,Se,14);g.translate(d,Se/2,0),o.push(g);let p=new jn(.03,.03,ii,8);p.rotateX(Math.PI/2),p.translate(d,.03,r*ii/2),o.push(p);let m=new jn(.03,.03,Se,8);m.translate(d,Se/2,r*ii),o.push(m)}let a=new jn(.06,.06,be*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,Se,0),o.push(a);let l=t(Cs(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});l.position.z=r*st;let c={hit:{value:new I(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,p,m)=>{let _=new Pn(d,g,Math.ceil(d*6),Math.ceil(g*6)),x=_.attributes.uv;for(let w=0;w<x.count;w++)x.setXY(w,x.getX(w)*d/.13,x.getY(w)*g/.13);return _},f=Cs([A(be*2,Se).translate(0,Se/2,r*ii),A(ii,Se).rotateY(Math.PI/2).translate(be,Se/2,r*ii/2),A(ii,Se).rotateY(Math.PI/2).translate(-be,Se/2,r*ii/2),A(be*2,ii).rotateX(Math.PI/2).translate(0,Se,r*ii/2)]),h=new Je({map:s,transparent:!0,side:Rn,opacity:.72,depthWrite:!1});h.onBeforeCompile=d=>{Object.assign(d.uniforms,c),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let u=new ve(f,h);u.position.z=r*st,u.renderOrder=4,i.add(u),n.push({k:r,u:c})}return n}function _m(i,t={}){let e={time:{value:0},hype:{value:.1}},n=R=>new qi(R),s=(R,k,Y={})=>{let it=new ve(R,k);return it.receiveShadow=Y.rs!==!1,it.castShadow=!!Y.cs,i.add(it),it};i.add(V_()),i.add(Q_());let r=n({map:O_(),roughness:.5,metalness:0,envMapIntensity:.8});r.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>","float fd=smoothstep(26.,6.,vViewPosition.z);float gr=nn(vW.xz*150.);float wt=nn(vW.xz*.55)*.6+nn(vW.xz*1.7)*.4;diffuseColor.rgb*=1.+(gr-.5)*.16*fd;float roughnessFactor=mix(.56,.80,smoothstep(.30,.62,wt))+(gr-.5)*.16*fd;")};let o=s(new Pn(Tt*2+2,st*2+2).rotateX(-Math.PI/2).rotateY(0),r);o.geometry.attributes.uv.needsUpdate=!0,s(new Pn(120,120).rotateX(-Math.PI/2).translate(0,-.02,0),n({color:"#23233a",roughness:.95}));let a=[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#ff5d73","#ffffff"],["#13b6c9","#0e1536"]],l=H_(["KICKADEMY","STREET 3v3","PLAY FAIR","KICK IT","PASS & MOVE","KICKADEMY"],a),c=l.clone();c.repeat.set(.5,1),c.needsUpdate=!0;let A=R=>n({map:R,roughness:.42,emissive:"#ffffff",emissiveMap:R,emissiveIntensity:.32}),f=k_();f.wrapS=f.wrapT=gr;let h=(R,k)=>{let Y=f.clone();return Y.repeat.set(R,k),Y.needsUpdate=!0,new qi({map:Y,transparent:!0,alphaTest:.02,opacity:.55,roughness:.5,metalness:.6,depthWrite:!1})},u=(R,k,Y,it,St)=>{let J=s(new Pn(R,Rr),A(St));J.position.set(k,Rr/2,Y),J.rotation.y=it;let lt=s(new Si(R,.07,.1),n({color:"#f4f7fb",roughness:.4}));lt.position.set(k,Rr+.02,Y),lt.rotation.y=it;let mt=s(new Pn(R,3),h(R*2.6,3*2.6),{rs:!1});return mt.position.set(k,Rr+1.55,Y),mt.rotation.y=it,mt.renderOrder=3,[J,lt,mt]},d=[u(st*2,Tt,0,-Math.PI/2,l),u(st*2,-Tt,0,Math.PI/2,l)],g=Tt-be,p=[];for(let R of[1,-1])for(let k of[1,-1]){let Y=u(g,k*(be+g/2),R*st,R>0?Math.PI:0,c);R<0&&p.push(...Y)}for(let R of[1,-1]){let k=s(new Pn(be*2,4-Se+.05),h(be*2*2.6,5.2),{rs:!1});k.position.set(0,Se+1.05,R*st),k.rotation.y=R>0?Math.PI:0,R<0&&p.push(k)}let m=[];for(let R of[-Tt-.06,Tt+.06])for(let k=-st;k<=st+.01;k+=4){let Y=new jn(.055,.055,4.15,8);Y.translate(R,2.07,k),m.push(Y)}for(let R of[-Tt,-Tt/2-.9,Tt/2+.9,Tt]){let k=new jn(.055,.055,4.15,8);k.translate(R,2.07,st+.08),m.push(k)}for(let R of[-Tt-.06,Tt+.06]){let k=new jn(.05,.05,st*2,8);k.rotateX(Math.PI/2),k.translate(R,4.12,0),m.push(k)}let _=new jn(.05,.05,Tt*2,8);_.rotateZ(Math.PI/2),_.translate(0,4.12,st+.06),m.push(_),s(Cs(m),n({color:"#39406b",roughness:.4,metalness:.7}),{cs:!0});let x=Y_(i,s),w=[];for(let R=0;R<3;R++){for(let Y of[-1,1]){let it=new Si(.95,.35+R*.5,st*2+1);it.translate(Y*(Tt+1.5+R*.95),(.35+R*.5)/2,0),w.push(it)}let k=new Si(Tt*2+1.6,.35+R*.5,.95);k.translate(0,(.35+R*.5)/2,st+2.6+R*.95),w.push(k)}s(Cs(w),n({color:"#343a63",roughness:.8})),i.add(X_(e,t.crowd??150));let E=new Je({color:new bt(4.2,4,3.6),toneMapped:!0}),S=[],v=[];for(let[R,k]of[[Tt+5,st+3],[-Tt-5,st+3],[Tt+5,0],[-Tt-5,0]]){let Y=new jn(.12,.18,9.5,10);Y.translate(R,4.75,k),S.push(Y);let it=Math.atan2(-R,-k*.6),St=new Si(2.2,1.1,.25);St.rotateX(.45),St.rotateY(it),St.translate(R,9.8,k),S.push(St);for(let J=0;J<4;J++)for(let lt=0;lt<2;lt++){let mt=new yr(.2,12);mt.translate((J-1.5)*.52,(lt-.5)*.5,.14),mt.rotateX(.45),mt.rotateY(it),mt.translate(R,9.8,k),v.push(mt)}}s(Cs(S),n({color:"#2a2f4f",roughness:.5,metalness:.6})),s(Cs(v),E,{rs:!1});let b=dl(128,128,R=>{let k=R.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,244,214,.75)"),k.addColorStop(.25,"rgba(255,226,180,.22)"),k.addColorStop(1,"rgba(255,210,160,0)"),R.fillStyle=k,R.fillRect(0,0,128,128)});for(let[R,k]of[[Tt+5,st+3],[-Tt-5,st+3],[Tt+5,0],[-Tt-5,0]]){let Y=new wa(new go({map:b,blending:Js,depthWrite:!1,fog:!1}));Y.position.set(R*.985,9.75,k*.985),Y.scale.setScalar(6.5),i.add(Y)}let F=[],P=[],L=["#ffd23f","#ff8a5d","#7fe3ff","#ffffff"];for(let R=0;R<3;R++){let k=st+.5+R*1.6,Y=[];for(let it=0;it<=22;it++){let St=it/22,J=O(-Tt,Tt,St),lt=4.6+R*.45-1.9*St*(1-St);Y.push(new I(J,lt,k+(R%2?1:-1)*(St-.5)*.8)),F.push([Y[it].x,Y[it].y-.09,Y[it].z,it])}P.push(new Ia(new xo(Y),22,.008,3))}function O(R,k,Y){return R+(k-R)*Y}s(Cs(P),new Je({color:"#10132a"}),{rs:!1});let V=new Vs(new Yi(.055,8,6),new Je({color:"#fff"}),F.length),T=new zt,G=new bt;F.forEach((R,k)=>{V.setMatrixAt(k,T.makeTranslation(R[0],R[1],R[2])),V.setColorAt(k,G.set(L[R[3]%4]).multiplyScalar(2.6))}),V.frustumCulled=!1,i.add(V);let H=new wo("#fff3e0",2.5);H.position.set(6,13,-7),H.castShadow=!0,H.shadow.mapSize.set(t.shadow||2048,t.shadow||2048),Object.assign(H.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:2,far:36}),H.shadow.normalBias=.03,H.shadow.bias=-4e-4,H.shadow.radius=3,i.add(H,H.target);let z=new wo("#ff9a5e",1.35);z.position.set(-11,4,11),i.add(z),i.add(new Ua("#8ea2ff","#3a3560",.75));let Z=[];return i.traverse(R=>{R.isInstancedMesh&&R.geometry.attributes.iP&&Z.push([R,R.count])}),{u:e,nets:x,key:H,near:p,crowdShare(R){for(let[k,Y]of Z)k.count=Math.round(Y*R)},hitNet(R,k,Y,it){let St=x.find(J=>J.k===R);St.u.hit.value.set(k,Y,R*ii),St.u.amp.value=it,St.u.ht.value=0},update(R,k){e.time.value+=R;for(let Y of x)Y.u.ht.value+=R;H.position.set(k.x*.5+6,13,k.z-7),H.target.position.set(k.x*.5,0,k.z),H.target.updateMatrixWorld()}}}function wm(i){let t=(1+Math.sqrt(5))/2,e=new qi({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new ve(new Yi(i,32,22),e);return n.castShadow=!0,n}function Mm(){let t=new De,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);t.setIndex(s),t.setAttribute("position",new ae(e,3)),t.setAttribute("al",new ae(n,1)),t.setAttribute("sd",new ae(new Float32Array(52).map((f,h)=>h%2?1:-1),1));let r=new Le({transparent:!0,depthWrite:!1,side:Rn,blending:Js,uniforms:{c:{value:new bt("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new ve(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],l=new I,c=new I,A=new I;return o.push=(f,h,u,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-f,a[0][1]-h,a[0][2]-u)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([f,h,u,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=f=>{for(let h=0;h<26;h++){let u=a[Math.min(h,a.length-1)]||[0,-9,0,0],d=a[Math.min(h+1,a.length-1)]||u;l.set(u[0]-d[0],u[1]-d[1],u[2]-d[2]),A.set(u[0],u[1],u[2]).sub(f.position),A.cross(l),A.lengthSq()>1e-7&&l.lengthSq()>1e-5?(A.normalize(),h&&A.dot(c)<0&&A.negate(),c.copy(A)):h||c.set(1,0,0);let g=1-h/25,p=.115*Math.pow(g,.7);e.set([u[0]+c.x*p,u[1]+c.y*p,u[2]+c.z*p,u[0]-c.x*p,u[1]-c.y*p,u[2]-c.z*p],h*6),n[h*2]=n[h*2+1]=h<a.length?u[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function bm(i=420){let t=new za,e=new Pn(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new Zn(n,3)),t.setAttribute("iC",new Zn(s,4)),t.setAttribute("iS",new Zn(r,3));let l=new Le({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),c=new ve(t,l);c.frustumCulled=!1,c.renderOrder=6;let A=new bt;return c.emit=(f,h,u,d,g)=>{for(let p=0;p<d;p++){let m=o[a];Object.assign(m,{x:f,y:h,z:u,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(p)),m.L=m.l,A.set(m.c),m.cr=A.r,m.cg=A.g,m.cb=A.b,a=(a+1)%i}},c.update=f=>{for(let h=0;h<i;h++){let u=o[h];if(u.l<=0){s[h*4+3]=0;continue}u.l-=f;let d=Math.exp(-f*u.d);u.vx*=d,u.vz*=d,u.vy=u.vy*d-u.g*f,u.x+=u.vx*f,u.y=Math.max(.02,u.y+u.vy*f),u.z+=u.vz*f,u.r+=u.w*f,n[h*3]=u.x,n[h*3+1]=u.y,n[h*3+2]=u.z,s[h*4]=u.cr,s[h*4+1]=u.cg,s[h*4+2]=u.cb,s[h*4+3]=Math.min(1,u.l/u.L*2)*(u.a||1),r[h*3]=u.s*(u.grow?1+u.grow*(1-u.l/u.L):1),r[h*3+1]=u.r,r[h*3+2]=u.q}for(let h of["iP","iC","iS"])t.attributes[h].needsUpdate=!0},t.instanceCount=i,c}var Ir={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var si=I,ir=ze,J_=Kn,ce={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},No=.085,Sm=Ir.names,nr=Sm.map(i=>new si(...Ir.bones[i])),Wn=i=>Sm.indexOf(i),ZE=new si(1,0,0),jE=new si(0,1,0),$E=new si(0,0,1),tT=35*Math.PI/180,eT={th:nr[Wn("thighL")].distanceTo(nr[Wn("shinL")]),sh:nr[Wn("shinL")].distanceTo(nr[Wn("footL")]),ua:nr[Wn("armL")].distanceTo(nr[Wn("foreL")]),fa:nr[Wn("foreL")].distanceTo(nr[Wn("handL")])},nT=new si,iT=new si,sT=new si,rT=new si,oT=new si,aT=new ir,lT=new ir,cT=new ir,AT=new J_,hT=new zt;var Dr=()=>{let i=new Float32Array(ce.N);return i[ce.L]=.095,i[ce.R]=-.095,i[ce.L+1]=i[ce.R+1]=No,i};var uT=new ir,fT=new ir,dT=new ir,pT=new ir,mT=new si,gT=new si,vT=new si,xT=new ir,yT=new si,_T=new si;var wT={L:Wn("thighL"),R:Wn("thighR"),AL:Wn("armL"),AR:Wn("armR")},MT=Wn("head"),bT=Wn("handL"),ST=Wn("handR");var{sin:CT,cos:BT,abs:PT,min:K_,max:Z_,PI:Em,exp:RT,sign:IT,hypot:DT,atan2:LT}=Math,FT=Em*2,Dn=i=>K_(1,Z_(0,i)),Dt=(i,t,e)=>(e=Dn((e-i)/(t-i)),e*e*(3-2*e)),ye=(i,t,e)=>i+(t-i)*e,UT=Em/180;var Tm=(i,t,e,n)=>{for(let s=0;s<ce.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var Cm={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"CgAv/xsA1/9cBHb+S/+wBXf/3AJsBWL/BQIR/Q8FAAfjAYgCyv1VA0f9sQgbBu0GAAA6AiYCCfq8CNf+3AEO/EMMAAAAAAAAAAAAAAAAAAAAAMULcuW28goAOf8fACsA6QSH/jX/ywVl/8YCnAVx/wsCH/3JBF8F2QBtAtz9SgN8/SYIJgUbBgAAkAJeAhb6nAjM/s4BEvw6DAAAAAAAAAAAAAAAAAAAAAC8C5jlyfIKAEv/HwAXAO0EiP4W//YFVv+rAqwFiv8fAh/9FAOyAPr9PALr/TwDrP21B9QEtwUAAOwCewIq+oQIy/7GARz8OgwAAAAAAAAAAAAAAAAAAAAArgvI5d7yCQBW/x8ACwD2BIv++f4OBkL/igLBBZf/NQIO/fYD9PzB+wAC/P0nA+P9FwctBA4FAQAyA5cCQPp0CLP+ugEr/EMMAAAAAAAAAAAAAAAAAAAAAJ0L++X28goAVv8fAOv/9gR0/t/+KQY3/10CxQWT/0IC8vxgBFX8T/vCARL+DAMm/nEGtQN4BAUAdQOoAlP6dAie/rkBPvw+DAAAAAAAAAAAAAAAAAAAAACMCyvmD/MJAFH/HwDQ/wMFdv6q/kkGHf8/AtYFhf9KAtH8nAQB/EX7iwEr/vECcP6kBSwD1QMOALYDvwJi+n4Ij/68AVX8LAwAAAAAAAAAAAAAAAAAAAAAewtb5irzCQBJ/yAArf8IBWz+WP5xBgX/FQLWBXL/UAKp/PQEi/vc+l8BP/7XAr7+2AQNA2gDIgD/A88CcfqFCI/+0gFs/BkMAAAAAAAAAAAAAAAAAAAAAGoLjuZG8wkAPf8gAJ3/EQV2/jr+kQbz/uQB9AVX/1UCd/zuBCj8I/s9AVT+uwIU/6gDiwFdAkMASQTpAoD6iAh9/tEBgvwXDAAAAAAAAAAAAAAAAAAAAABZC8LmZfMJAC//HwCC//IEd/4I/qoG3v6nAQMGPf9YAkT8SAW/+6/6IQFz/p0Cdf/zAiwCSQJvAIsEBgOO+o0IY/7bAZX8GQwAAAAAAAAAAAAAAAAAAAAARgv75oXzCQAf/x8AdP/1BHX+wf3NBr3+VwEkBif/XAIU/HUFrPux+ggBmf6BAuD/MwIbA0UCpADYBC8DmPqSCFf+4AGj/BkMAAAAAAAAAAAAAAAAAAAAADQLM+em8wkADf8gAHb/FAV8/of9/Aav/nsBgQYV/14C4vuXBZj7dvrxALv+aAJQAGsBHQPKAdoAOAVHA536lQha/u8BrPwUDAAAAAAAAAAAAAAAAAAAAAAiC2rnyfMIAPn+IABf//oEiv5B/SoHg/5cAYoGCP9hArP7yQVW+z/63wDW/lYCvACDAAkDXQEMAZsFgwOa+pYIW/7mAa/8GgwAAAAAAAAAAAAAAAAAAAAADwuh5+3zCADi/iIAr/9XBav+HP1aB2j+AQEQBv7+YwKB+/UFGvvs+dIA8P5GAi8Brf+/AtoAOQEJBrkDj/qICE3+3wGu/D4MAAAAAAAAAAAAAAAAAAAAAPwK1+cS9AgAy/4iANv/ZQXC/r78dwdR/sAAAwb3/mUCTfsnBrX6kfnMAAj/OgKgAf7+cQJlAFwBYgbpA3z6bggv/v0Bqfx5DAAAAAAAAAAAAAAAAAAAAADmCg/oN/QIALT+IgD0/30Fxf6L/JgHQf5/ANwF7/5pAhb7XQZa+jT5yQAb/zACCAJc/gQC+f91AcMGFQRh+lEIBv4KAp/8yAwAAAAAAAAAAAAAAAAAAAAAzQpN6Fz0CACe/iMAFQCPBdH+TPytBzL+ZADkBef+bQLb+psGDPrI+MgAKP8pAmICwf1uAZz/hAEUBz8EP/o3CNP9HgKS/CANAAAAAAAAAAAAAAAAAAAAALEKj+iB9AgAjP4kAGwA2AXe/hT8xAcd/isAzgXe/nMCmfriBqH5dfjIACz/JAKpAmf9UABk/4wBZAd0BBT6GAik/SECg/yFDQAAAAAAAAAAAAAAAAAAAACRCtfopvQJAHr+JABkALsFxf7R+8QHGP7i/8YF1f59AlP6UAco+Rb4xwAv/x4C1AJp/a3/Pf+PAZIHnwTi+fYHZf03AnT89A0AAAAAAAAAAAAAAAAAAAAAbQoo6cn0CgBl/iQAhgDCBbD+kfu9Bxv+wf/FBcj+igII+voHhvib98QANP8WAuMCuf1n/yb/jwGvB88EpfnQByf9UwJp/GYOAAAAAAAAAAAAAAAAAAAAAEUKf+nr9AoATv4kAI8AzgWR/kz7swcw/oP/xAW1/poCwfmeCKD4b/e/ADT/CwLNAn/+P/8U/4wBugf0BFz5qgfz/IECYfzUDgAAAAAAAAAAAAAAAAAAAAAcCtnpC/UMADz+JACyANEFbf4R+50HJf5L/8cFqf6tAoT5xAnz9jn2twAt/wECjQLC/zr/Jv+EAaoHPQUE+Y0Hv/yNAl38OQ8AAAAAAAAAAAAAAAAAAAAA8Ak96ir1DQAt/iQApgDSBTD+8/p7B1H+Kf/HBab+vAJf+UILkvRi9LAAJP/3AS8CTACB/0T/dQGBB1YFnvh2B4X8yAJe/JAPAAAAAAAAAAAAAAAAAAAAAMMJpOpG9Q0AHf4kAL8A5QU3/tr6Vgdl/vb+rgWn/sYCS/lFDUPxwPGyABn/6wHMAWUA4f+H/10BRAeXBSj4Zwdc/O4CY/zVDwAAAAAAAAAAAAAAAAAAAACYCQ3rYPUOAA3+JAC5AOcFA/7U+jAHnP7n/r8Fqf7SAkb5AA9Q7SzuygAN/+EBaQGRAEsA6v86Af4G1AWi91IHSfw6A2z8BBAAAAAAAAAAAAAAAAAAAAAAbwl363j1DwD//SQAgwDgBdn90/oaB8L+2v6NBbD+6AJT+TcQMudD6PwAAv/YAQUBgAAQAWoAEAG/BkYGDvcyB2X8hAN3/BwQAAAAAAAAAAAAAAAAAAAAAEgJ3uuO9RAA9P0kAEwAzwWZ/dD6IQfO/qv+dAW6/g4DcPn6EOTigeNKAfP+0wGeAHUAnAH1AOQAhQblBm72FgfE/MUDg/wcEAAAAAAAAAAAAAAAAAAAAAAhCUTso/USAOv9IwAyAL0FR/3++iIH+v6v/nMFxv5FA5v50RHE4YbhrgHZ/s4BNwBxAK0BfAG6ADoGZwfI9QkHPP0YBI38ARAAAAAAAAAAAAAAAAAAAAAA+wio7Lb1EwDo/SIAAACOBfH8JPsvBwX/k/5hBdT+hgPc+QMTVOM04iICuv7LAdD/jQDDAQMClwDgBRQIIfUCB+b9WASU/O8PAAAAAAAAAAAAAAAAAAAAANQIDe3I9RUA6/0hAAIAcQWe/Hz7Qgc4/5f+iQXp/sEDOfqXEz7mguSgApz+ywFq/6sAFwKUAn8AiwWqCH/09wab/qsElfwJEAAAAAAAAAAAAAAAAAAAAACuCHbt2fUXAPT9IAANAD0FW/wN/FwHYP+a/ooFBP/sA6/61xMF6czmJAN+/s0BAv/LAD4CAANwAEwFXwnk8+wGSP/cBJL8VxAAAAAAAAAAAAAAAAAAAAAAiQjh7er1GAD//SAAz/8+BSj8fvxHB5//if6UBSX/CAQ9+9QTnO3c6qsDX/7QAZn+9QBeAlUDaADXBPoJUvPVBsr/NwWM/N0QAAAAAAAAAAAAAAAAAAAAAGcIS+789RkADP4gAKz/IgXh+zL9XQfj/4P+twVI/xIE1vtkE4jzLfAxBD/+1gEz/iIBcAKcA2UAnwSmCsvyxQZPAHcFiPyaEQAAAAAAAAAAAAAAAAAAAABGCLPuD/YaAB3+IACw/z0FtvvJ/U4H6f+A/rIFb/8LBHX8NBIj+iT2sQQf/t4BzP1uAZwC5wNlAAoEXQtS8v0GqQCOBYr8ixIAAAAAAAAAAAAAAAAAAAAAJAgd7yL2HAAz/iAAdv8qBXj7UP41B/D/av7LBZn/9QMZ/Y8QXv7T+R8F/P3rAV39xwF9AuwDaAA9A+8L5/FmB/EAuwWU/JYTAAAAAAAAAAAAAAAAAAAAAAEIj+839h0AUf4fAGr//QQy++f+AwcZAEX+5AXF/9IDvf14DssA1ftzBdX9BALo/GMCXgLwA3AAcQJnDITxuAcVARgGo/ydFAAAAAAAAAAAAAAAAAAAAADbBwzwT/YfAHX+HgBq/8UE9fp7/9IGPQAP/hkG7v+jA2L+RAwxAu/8qQWm/SoCb/xwAzAC8QN+AMYB5wwl8dsHRAGABrH8dBUAAAAAAAAAAAAAAAAAAAAAtQeV8Gj2HwCd/hwAaf+CBNT6//+RBmMAzv0oBhgAbgML/84JNAO2/cQFcv1bAvz7+QQNAuwDlwAVAVQNxfDkB3AB+wa7/BkWAAAAAAAAAAAAAAAAAAAAAI8HJvGF9iEAx/4aAHn/OASL+k0ARwaEAKf9TwZDADYDuP9kB7cDG/7LBTr9lAKZ+yEHIwILBLkARwCvDWbw4weqAYgHxvyWFgAAAAAAAAAAAAAAAAAAAABoB8HxpPYjAO/+GAB9//MDPPq3AWkGgQBM/WkGbAD+AmgABwVJBHn+wgX5/M4CRfv6CaACggTfAJgAlw4O8NsHwwGxB9b8/BYAAAAAAAAAAAAAAAAAAAAAQQdj8sb2JQAS/xcAjf/CA/r5zgDbBdcA6/ywBpgAygIdAcgCqQSm/q0Fr/wHA/z66QyWBRAHAgG5/jUOyO/gBywC6wjt/EgXAAAAAAAAAAAAAAAAAAAAABsHCvPq9iYAMP8VAIz/YQPH+fMAaAURAaT8ogbFAJsC1QF8AAcFwf6MBWf8TwOq+k4OEAkpChcBv/1uDp/v5AcBAs8JBP3EFwAAAAAAAAAAAAAAAAAAAAD0BrXzEvcnAEb/EwD2/zsDr/nQAScFHQFZ/MUG9AB1AokCYv46Bbf+XAUo/KsDS/qoDiMLOwwXAZD9Mg+Z79wHogFNChL9GxgAAAAAAAAAAAAAAAAAAAAAzwZi9D33JwBX/xAAuv+VAp/5mwG4BGEBGPzuBiUBWAJAA4D8NAW7/hUF8vsaBNv5eA6lDYUO/QBv/FwPuO/bB7YBLgsP/S4YAAAAAAAAAAAAAAAAAAAAAKsGEfVq9ygAX/8NAML/FQJ4+U0BIgStAdT7LwdWAUYC5wPM+h8F1v6zBMT7lARx+SYOjg9nEMYAJvuKD/Xv6wfCAfIL9fwNGAAAAAAAAAAAAAAAAAAAAACIBr/1mvcpAGH/CgDc/5gBavlIAW0D4QGK+50HgwE7AnsEDPnrBBD/NQSY+xYFE/kWDkoRUhJyACv6DxBG8AMIhQFZDMH8uhcAAAAAAAAAAAAAAAAAAAAAaAZu9sz3KQBa/wcAuf8YAV75mwEYA8sBPvvLB6UBMwL2BHb3hwRu/6gDbvuZBcP4gQ5FFG4VAgDF+dkQofA4CDgBVQxz/FMXAAAAAAAAAAAAAAAAAAAAAEoGIPcA+CkASf8FAK3/qABb+XcBuALlAfX63Ae3ASkCUQXn9VQEtP8kA0j7HAaI+LQOhRfoGHv///g7EfrwkAjlAIsMDvwEFwAAAAAAAAAAAAAAAAAAAAAtBtP3N/gpAC7/AgCa/z8AWfllAS4C9QHJ+tYHuQEWAo0Fz/SIBLj/xAIr+5oGZfhtDsEaTxzo/lr4uBFK8fAIUwCQDJX7kRYAAAAAAAAAAAAAAAAAAAAAEgaD+G/4KQAH/wAAgP/X/2f5VwHkAf0BefrhB6sB9gGpBWD0iQSq/5sCFvsLB1/4iw1tHQcfWf7x9w0SifFTCeL/ZQwJ+/kVAAAAAAAAAAAAAAAAAAAAAPkFMPmo+CgA2P7+/3P/av+E+REBTgEfAjj63QeIAcgBpgUF9asEW/+rAgn7ZQd2+CQMIR+cIN79XPc9Eq3xxAlM/zIMavpEFQAAAAAAAAAAAAAAAAAAAADfBdv54/gpAJ/++/+l//z+X/nZANwAOQIF+toHUwGUAYgFcfaxBNj+3AIC+6MHqviYCskfGCF//RT3MxKp8UMKo/7cC7b5mxQAAAAAAAAAAAAAAAAAAAAAxwWD+h/5KgBi/vj/7f+Q/jH5owB5AFgCo/nKBxQBcgFgBUb5YARa/g4D+fq+B/j4EAlnH6YgRv0W99cRcfHJCtX9dwvt+A4UAAAAAAAAAAAAAAAAAAAAALUFJvtb+SkAJf71/1sARv5g+X4ADAB5AlX50AfOAG0BJwVE/g0D5v0hA+H6sQdn+ZQHfR7SHzn9ZvcsEQLxXAvl/PEKEPh3EwAAAAAAAAAAAAAAAAAAAACvBcL7mfklAOP98v+9ANn9BPofAM3/vgIU+eQHggB0AdIE2P76AWX9BwO5+nYH+vlqBqsdDB9g/cL33Q9v8AYMRfxlCin3xBIAAAAAAAAAAAAAAAAAAAAAtAVQ/Nb5HgCm/e7/HwFa/RL79f8nALsCxvj5BzIAegFsBCv/cwHi/MUCgfoKB7X6RgXdG1wdw/3A+FoO2++2DAj8SwlI9hcSAAAAAAAAAAAAAAAAAAAAAMIF0fwV+hkAef3q/9UAsvze+63/VQDTAjf4Cwjc/34BBwQ7/y0Bh/xuAj36bwaE+yQEThnpGmj+tPmvDHLvXg2i+0kIhvVuEQAAAAAAAAAAAAAAAAAAAADYBU39VPoTAFv95/83ABP84fxU/6kA4wIi+P4Hi/+AAaQDfP8IAWv8FwL3+acFcPwHAy8W6xdM/8H6BAtf780Ne/tHB/X0rBAAAAAAAAAAAAAAAAAAAAAA8AXB/ZT6EQBA/eb/d/+0+2/99f4AAfcC1vcmCEj/ggFMA6P/4wBU/MwBw/m3BI79UAKNE1cUXADK+4YJte/dDWj7Xgag9PAPAAAAAAAAAAAAAAAAAAAAAAMGKP7U+hAAJP3l/2j/kPuz/XL+KQEtA4n3NggR/4IB9wK9/80AJPyUAbT5uAP1/k4A6RBnEHkBhfwVCHLwpw0h+7wFhfRgDwAAAAAAAAAAAAAAAAAAAAASBoP+FvsOAAn95P9n/2z7Df7t/UQBZwNK9zkI4/6CAa4C1/+WAN77cwHX+dUCpQA5/bwOSAyCAiz9uAaB8VANwvotBZX09A4AAAAAAAAAAAAAAAAAAAAAHwbW/ln7DAD1/OX/pP+a+zT+Yv2KAYMDIPc3CLX+gQFjAt//TgB1+2wBLvo8AnkCDfvyDEUIXwPt/XIFyvIQDZH6hgS/9KAOAAAAAAAAAAAAAAAAAAAAADAGJv+d+wsA7vzm/5T/zvtu/vv83gGUA/H2OQiF/oEBFQLu/y0ADfuBAbX6AwIaBLr3Fg1ZBA0E3f42BDr0+Axw+s4D7/RhDgAAAAAAAAAAAAAAAAAAAABCBnf/4/sLAPL85/9V//P7a/51/AcCwQPk9koIV/6DAcsB+P8dAJT6qgFa+xMCTQWK8eIPQACRBK//3ALJ9e4MOvpNAxv1IA4AAAAAAAAAAAAAAAAAAAAAVAbF/yv8DAD7/Oj/UP8Q/FH+B/wlAugD5vZZCCf+hAGFAQ8AOAAU+t4B/ftKAisGV/hDDZr+8wSLAJUBcffbDBr6ywI99c8NAAAAAAAAAAAAAAAAAAAAAGUGEAB1/AwAA/3o/1n/IfxU/ob7PQL7A/b2ewjw/YYBPAEcADQAnPkNAoz8iwLIBuj6yQgu/jMFZgF1ADT5oQwN+loCVvVyDQAAAAAAAAAAAAAAAAAAAAB9Bl0AwfwDAAv95/+g/wb8lv8c+2YC+wMX91QIu/2JAfEALgBMAD75LQIa/bwCLAdW/JUK6vtIBWkCgv8S+zcMHPrsAWb1EA0AAAAAAAAAAAAAAAAAAAAAmQakAA/9BgAP/er/8P+I/Cb/lvpNAgcEUvclCJP9igGzADsALAD4+D0Cwf3VAlYHuPzCC2H6JwUrA5T+Ef24C9j5swFw9bsMAAAAAAAAAAAAAAAAAAAAAK8G4ABf/QUAEv3q/+v/jvw3/0j6dQLsA4f33Qd0/Y0BcQB4AC4A2PhBAm7+3AJMB6H9CwoT+s4EKwTQ/Tb/Qwvs+UcBc/VdDAAAAAAAAAAAAAAAAAAAAADCBhoBsv0HABr96/8sAK38zv7m+WIC8AOb95EHXP2VATMAtgDH/474RAIQ/9gCGQdv/hgHdfpHBNcEB/2EAe0K9PkGAXf1zAsAAAAAAAAAAAAAAAAAAAAA1AZPAQf+CgAl/ez////L/F/+f/liAtMDvvcwB0f9oAH7/yYBlv9m+EsCmv/NAsAGOf9eBbr6pgN/BZz88gPPCg/6wgCF9UELAAAAAAAAAAAAAAAAAAAAAOcGhgFf/g4AMv3u/8X/EP3Z/Qb5YQKzA8T31AYs/a0Buv+IAQL/HvhZAgUAvAJMBk8AvAMG+wADEwZw/G0GBwsf+qgAo/XKCgAAAAAAAAAAAAAAAAAAAAAFB8MBuP4IAEH97P+l/9P81/5R+GgCnwPK95EGDf2+AW3/DgIG/pv3cwJWAKgCywWJAXsBMPtmAqUGaPzdCIgLNPrVAM/1XAoAAAAAAAAAAAAAAAAAAAAAMAcFAhP/BwBP/e3/ff8G/fL+1PdgAtIDvfc7BvD8zgEt/7QCZ/0y950CngCQAkQFkQL1/xH74QEwBxX8MAsqDEr6OgEB9ggKAAAAAAAAAAAAAAAAAAAAAFoHQwJv/wgAZf3v/3P/U/3Q/nf3UALvA873zgXY/OEB9v5FA6H8p/bfAtoAcQLABNIDRv/k+nIBwgfE+18N0Axg+nsBLvbQCQAAAAAAAAAAAAAAAAAAAACFB3oCzf8HAH/98v/h/7n9/P7o9h0CFQRw95wFwPz1Abf+zQPj+yj2QQMCAUUCRwQbBbf+5PoVAT0IbPtpD18NQPrmAU32vwkAAAAAAAAAAAAAAAAAAAAAsgezAisABQCU/fL/Pv/C/U3/wvYIAjEETPdSBan8CQJ8/nAEOvt09cQDGQEOAsoDqwT8/NX6wwDYCNb6TxHJDTj6HQJT9tkJAAAAAAAAAAAAAAAAAAAAAOAH8QKJAAcAof32/3f/Yv4H/5P26AFbBBz3AAWa/BoCRv4fBZP6uPRhBCMB0gFqA+gBxP6N+3wAawko+hATJA4d+mYCOPYYCgAAAAAAAAAAAAAAAAAAAAAKCCgD5gAGAKz9+f+3/9b+F/+I9rcBiQT+9qwEk/wpAhj++QWw+b/zCAUWAZ0BIAMeAM3/W/xDAOAJZvmoFIYODvqRAvj1QAoAAAAAAAAAAAAAAAAAAAAANghaA0MBBQC6/fv/ZgAy/0b/u/aXAZsE2/ZMBJb8NQLq/R0Hkvih8qkF9QCCAe8Cn/+nABX9IgBDCqH4CxboDiv6dwKb9TUKAAAAAAAAAAAAAAAAAAAAAGYIiAOdAQUAy/39/6cAnP8n/+T2cAHCBKP28wOu/DkCy/1CCAX3f/EvBsoAgwHLAtn/BAHB/R0Aewrf9zUXQg8A+n8CLfWACgAAAAAAAAAAAAAAAAAAAACSCK0D9QEEAN39/f/0AJb/W/9A90cB2QR59sAD1/w6Aqv90Ajl9cLwkAaXAIgBpgLJ/ygBUP42AGwKKPclGIQPz/liArr0yQoAAAAAAAAAAAAAAAAAAAAAvAjRA0kCAgDt/f3/GwGV/6P/yvclAc8EVfaHAw39PgKK/bUIpvZJ8cgGaACIAYICx/+AAZX+ZAAwCpn24BimD9b5GwJM9McKAAAAAAAAAAAAAAAAAAAAAOYI9gOaAgIA/v39/1YBnv+4/5n4YQGfBHf2SgNP/UkCcP2qCJf39vHbBkAAiAFnAsT/5wHO/poAYgpB9mYZ7Q9m+rEB6vOLCgAAAAAAAAAAAAAAAAAAAAALCRUE5QIEABD+//9KAeb/Z/8k+SQBpQSE9iQDnv1cAl/9ZgmI+WLz1QYfAIgBSQLB/yYCAv/NAGAKcfawGYMQmPrAAaHz/QkAAAAAAAAAAAAAAAAAAAAAKQkwBCwDBAAm/v//YgHs/1z/6vkVAY4EgvYEA/P9dQJQ/SUJlvpX9L4GAQCIASsCw/9mAjf/9QBTCsz2sxkJESX7yAF/8yMJAAAAAAAAAAAAAAAAAAAAAEUJSgRsAwQAPv7//y0B1/9p/5X6DQF6BJT2CwNK/pECSP2CCfj8X/adBuX/iAEKAsb/pgJy/xABPgpj92gZdRGo+wMCjPNcCAAAAAAAAAAAAAAAAAAAAABiCWIEpgMEAFn+/v/uAM3/Tv8t+woBdwSc9v0CpP6rAkf93An1/mL4cwbK/4gB7QGp/9sCpP8gAR8KGPjOGMARBPxpAsTz6AcAAAAAAAAAAAAAAAAAAAAAfgl2BNkDBABz/v//9gDP/07/vvsCAV4Er/btAv/+vwJM/eMJ2QBu+jsGsP+IAdUBtv8JA9z/KQHtCQf56xf0EWb8vwIZ9JYHAAAAAAAAAAAAAAAAAAAAAJoJhwQFBAYAjP7//50Azv8Y/zL88wA8BM320wJd/8oCXv3vCaECkvzyBZr/hwG5AaD/LwMJAC8Bugkc+sgW9hHZ/A8DefRaBwAAAAAAAAAAAAAAAAAAAAC0CZcEKQQEAKP+///XAOT/Wf+d/MQAFwTd9sUCvP/KAnf9+QkhBUn/lQWE/4UBogGE/0wDPAA2AWgJOvtuFb4RLv1UA930UgcAAAAAAAAAAAAAAAAAAAAAzwmlBEYEBAC5/v//7wD1/1v/9fzZAP0D9/ajAhwAwQKZ/ZcIhQRg/yYFbf+EAY0Bd/9mA2cAQgFVCU785RNhEbn9oQNC9ZQHAAAAAAAAAAAAAAAAAAAAAOsJsARbBAQA0f7///UA9P9u/0H9zgDSAxP3aAKAALICsv3PB1AE/P+qBFb/hQF1AUP/ZQOVAFQBEglt/TAS2BAL/toDrPUsCAAAAAAAAAAAAAAAAAAAAAAHCr8EaAQDAOb+//8QAdX/gf+X/d4ArwNO92QC4ACaAtD92QbqA28AKAQ6/4QBXQFh/2IDwABnAeQIZP5PEB4Qbv4ZBBf2+ggAAAAAAAAAAAAAAAAAAAAAJwrMBG4EAQD4/gAAMwHz/8n/4f3YAJEDZfdVAkABegL+/doFoQP2AKADH/+CAUwBd/9lA98AdgGOCDr/Ow5AD7D+XAR+9vQJAAAAAAAAAAAAAAAAAAAAAEYK1ARtBAMACP8AAAUB/P+A/yH+0AB5A4/3OwKkAVMCN/7uBF8DlgERAwv/ggE6AXD/YQMDAXsBGQjp/+8LUQ7r/qoE3PYDCwAAAAAAAAAAAAAAAAAAAABhCt4EZQQDABf/AAAjAQ0Ah/9Y/tMAZAOz9y0CAwIoAm7+uAP4AiACeAL1/oIBKwFM/1gDKwF1Aa4HeQBnCUsNOv8ABS73CwwAAAAAAAAAAAAAAAAAAAAAfQrpBFcEAwAk/wAAAQEVAI3/kv7cAEoD2fcwAl8C/gGk/n4CXQKeAtAB3v6BARkBSf9TA0sBZgFWB/QAoAY5DJT/VAV09xANAAAAAAAAAAAAAAAAAAAAAJwK8wRCBAIAL/8BAO4AHgC1/8D+yQAuA/H3GwK1AtcB2v6WAc0BKAMZAcb+gQEJAUf/NQNxAVAB7AZjAZsDJQvH/6cFsvcrDgAAAAAAAAAAAAAAAAAAAAC7Cv0EKAQBADn/AQDdADYA4//5/roAHAM6+BACBAO1ARH/LAEJAZkDWgCt/oAB+gBO/xQDnAE4AawGwAFdAAUK8/8ABuv3Tg8AAAAAAAAAAAAAAAAAAAAA2woHBQkEAQA//wEAtAAyAN3/F/+wAAgDdvgUAkkDmgE8/wwBuv/TA5//lP5/AeoASP/yArcBIAGQBjIC+/zpCDcAXAYh+FQQAAAAAAAAAAAAAAAAAAAAAPsKEwXmAwEAQf8BAIMANwDg/yz/pQADA5f4BwKAA4gBUP/aAED+6gP7/nr+fgHdAFT/2QLMAQgBjgatApv56weJAMYGVvg+EQAAAAAAAAAAAAAAAAAAAAAcCx0FvwMBAEH/AgBDAD4A6v8x/50A9AK5+P0BogOAAUb/5gDK/LYDfv5g/n0B0QBW/7cC5wHxAG4GVQNv9koH5gAhB4r4GxIAAAAAAAAAAAAAAAAAAAAAPAsmBZUDAQBA/wEACgA7AOj/O//TAO0C/vgGArADfAEn//cAk/tKAzX+Rv59AcgAY/+aAv4B3wBOBhMEp/P7BoABfwe++OISAAAAAAAAAAAAAAAAAAAAAFwLLQVqAwEAP/8CAM3/QwDV/y//iwDgAjX5FAKoA3UBB//nAPT6+wIg/ir+fAHAAGr/cgIWAtIAiwXHBGLx1wadAckH8fiYEwAAAAAAAAAAAAAAAAAAAAB8CzMFPQMAAD3/AQCr/zcA/v8q/3QAzgJu+SECiQNsAen+gwAy+8cCNf4L/nsBuQB0/1UCKQLLANIEfwWp77AG1gEBCCD5RxQAAAAAAAAAAAAAAAAAAAAAoAs6BRAD//88/wIAdv9FADcANP+vAMoCYPkvAl0DYwHS/k8AsvucAmH+7v16AbYAdf8wAkcCxQA0BCAGdu6EBkUCPghM+fEUAAAAAAAAAAAAAAAAAAAAAMELPgXjAv7/Pf8CAGv/VgBSADT/kQC4Akv5SwIsA1wBvP4PAIv8lAKS/tL9egG2AG7/BQJsAr0AGgOhBrjtagZUAloIc/mKFQAAAAAAAAAAAAAAAAAAAADgC0AFtwL9/z7/AwBS/2wAegBJ/5oArAJG+XcC/gJYAaj+yf83/ZICv/61/XkBtQBw/9kBjgKuABsCAAdg7VMGcgJyCJj5EBYAAAAAAAAAAAAAAAAAAAAA/wtDBYwC/P9B/wMAUv94AJQAU/+gAJICs/gCA9gCVgGW/qX/bv2AAun+mf15AbMAe/+wAbUClgAOAUoHWO1CBn0CbAi8+YYWAAAAAAAAAAAAAAAAAAAAAB4MRgVjAvv/RP8DAGb/iACzAFz/tgCDAj/4agO7AlUBh/63/3n9VgIW/3/9eQGxAHn/igHgAnYADwBkB4vtSwaAAmEI3/nzFgAAAAAAAAAAAAAAAAAAAAA8DEkFPAL7/0f/BABu/5QAsgBs/8EAdQKn9+kDowJVAX3+q/91/RgCSf9p/XoBrgBu/2cBCwNSAAn/Vgfk7YMGYAJHCAP6UxcAAAAAAAAAAAAAAAAAAAAAVgxMBRgC+/9J/wQAjv+WAMkAhv/JAFcC8PZtBI0CVQFz/pv/pv3ZAXv/Vv16AawAZv9MATUDMgAV/j0HTu7WBi0CDwgp+qAXAAAAAAAAAAAAAAAAAAAAAG0MUAX1Afz/S/8EAJ7/nwChAJz/zAA7Av716gR2AlQBaf6W/8r9sAGh/0T9egGqAGD/OAFXAxkANv0MB7TuKwfnAcgHUPrcFwAAAAAAAAAAAAAAAAAAAACDDFQF1gH8/03/BAC4/5sAqgC8/9QAEgIS9UsFXQJUAVz+lf/z/ZcBs/8y/XoBqQBc/yABegMIAHP81gYJ74QHlQFlB3r6BxgAAAAAAAAAAAAAAAAAAAAAmgxYBbkB/P9O/wQAuf+lAKkA0v/6APkBLfTGBUMCVAFP/pb/Ef6SAbX/Hf16AacAX/8NAZYD+v/Y+3kGRe/YB2ABBQem+hYYAAAAAAAAAAAAAAAAAAAAALEMWwWfAfv/Tv8EAMb/rwDGAOf/BwHjARnz+wUoAlQBQ/6J/zP+ggGu/wf9eQGmAGf/AAGxA+v/SvsSBmPvDAgPAZsG0/oLGAAAAAAAAAAAAAAAAAAAAADKDF8FhwH6/0//BADE/7IA6QD5/yQBzQFf8osGEgJUATv+gP8//mMBqf/z/HkBpQBm/+0AzQPY/+X6ngVj7yQIzgAqBgD73xcAAAAAAAAAAAAAAAAAAAAA3wxiBXIB+/9O/wQAsP+4ALkABwAoAcUBlPF2BgACVAE3/oD/Rv5SAar/4/x4AaMAYP/bAOUDxP+B+hYFSO8sCHgAwAUq+4sXAAAAAAAAAAAAAAAAAAAAAPEMZAVeAfv/Tv8EAOL/nwC8ABQARAG8AePwmgbuAVMBMP6A/1f+KAG0/9T8dwGhAFT/ywAFBLL/TPqEBBPvHghFAFIFTfsQFwAAAAAAAAAAAAAAAAAAAAADDWgFTQH7/0z/BADv/44AwwAnAFABtAFQ8NMG2wFTASr+gv9a/gIBxf/C/HYBnQBO/7wAGwSm/yH69wPK7u8HAADbBGb7ehYAAAAAAAAAAAAAAAAAAAAAFg1rBT4B+v9L/wQA7/+NAN4AIwCRAa4Ble8KB8gBUwEn/of/Zv7lANn/sfx1AZwAU//KAD0EoP9B+lwDb+6WB/P/XwRx+8UVAAAAAAAAAAAAAAAAAAAAACgNbAUxAfr/Sv8DAOf/hQDrACgApgGsAULvLAe3AVQBJf6D/23+zQDt/6L8dQGcAGP/zwBPBJ3/SvrLAgfuLgfF/98DbPviFAAAAAAAAAAAAAAAAAAAAAA4DW4FJQH7/0n/AwDd/3gAwQAoANYBqQEN7y4HqgFUAST+fP9q/rAAAACW/HYBmwBm/80AWgSc/3X6PAKT7cYGwf9hA1T74hMAAAAAAAAAAAAAAAAAAAAARg1wBRsB+v9I/wMA4v9qAN8ALgC+AaUB8e5DB5sBVQEg/oD/bf6PABMAifx2AZgAgv/LAG8EnP97+sYBFu1JBnv/6AIo+9USAAAAAAAAAAAAAAAAAAAAAFUNcwURAfr/R/8CAND/XADlACcA3gGsAdzuSAeOAVUBHP6F/1n+cAAnAH78dgGVAJb/0gCABJz/0/pJAZPsvwV3/4IC5PqrEQAAAAAAAAAAAAAAAAAAAABkDXYFCgH6/0X/AgDM/1QA9wAeAN4BqwHE7kAHgwFUARb+bf9j/lkAPAB1/HUBkAB+/9wAjASc/xH73gAU7EkFXf8WAoX6chAAAAAAAAAAAAAAAAAAAAAAcQ15BQMB+v9D/wIAzf9VAPcACwC9Aa4B5+5BB3gBUwER/mf/af5KAE4Abfx1AYsAc//iAJsEnP8s+3AApev0BC7/sAEH+igPAAAAAAAAAAAAAAAAAAAAAH0NfAX9APr/Q/8CAMb/VQDqAAwA4QG9AfDuagduAVMBDf5q/2f+QABaAGb8dgGKAGv/5ACsBJz/ofsFAFbrrgRU/1oBZPnLDQAAAAAAAAAAAAAAAAAAAACIDX8F9wD6/0P/AgDH/1sA6QAGAL4BwgHq7poHZAFUAQf+cf9r/jgAYABg/HcBiQBz/+YAvQSc/9T7qf8164MENP8FAZ34cwwAAAAAAAAAAAAAAAAAAAAAkQ2EBfIA+v9D/wIA2v9LAPkA9P+0AdIBB+/QB1oBVQEB/nH/cv4mAGMAWfx4AYQAhf/qAM4EnP8l/Er/TOtmBDD/ygCt9yELAAAAAAAAAAAAAAAAAAAAAJsNiQXuAPr/Qv8CAPf/SwDuAAEAvQHTAUPvDAhTAVUB/f11/3L+EABkAFT8eAF/AHr/6QDdBJz/hPwM/6LrYARJ/40AlfbMCQAAAAAAAAAAAAAAAAAAAACiDY0F6gD6/0L/AgAWAFUA8AD7/6wB3wGA71wITQFUAfr9b/96/gIAZABS/HgBegB1/+sA6QSb/778xP407HIES/9vAFX1eQgAAAAAAAAAAAAAAAAAAAAAqQ2RBeUA+v9B/wIAJwBWAPoA/f+tAe0BvO+SCEgBVAH0/XX/df7z/2QAT/x3AXUAd//wAPYEmP8U/Y/+/Ox2BF3/YgD28zcHAAAAAAAAAAAAAAAAAAAAAK4NlQXhAPr/P/8CACgATADpAPD/wQHxAUTwiAhEAVQB7P1x/3j+7f9kAE38dwFtAF//7AD5BJL/fv1x/vjtdQR9/1cAi/IVBgAAAAAAAAAAAAAAAAAAAACzDZ0F3AD6/z//AgAjADsA4AD0/8UB+QGh8KMIQAFUAeL9a/98/uj/ZABL/HgBZgBe/+MA9wSG/9X9YP4m74YEfv9QADbxNgUAAAAAAAAAAAAAAAAAAAAAtg2mBdcA+/8+/wIAMABEAM8A7f+oAf4B0fC1CD4BVAHa/XH/ef7j/2MASvx4AWIAY//gAPwEdP8I/l7+h/CeBDj/QQAd8MEEAAAAAAAAAAAAAAAAAAAAALcNrAXQAPv/Pf8CAC0AVADIAO7/xAEDAv/w1QhAAVQB1f1y/3/+7P9gAE38eQFgAF7/0gD+BGD/ef5z/hHysAQM/ygAXu+kBAAAAAAAAAAAAAAAAAAAAAC1DbEFyQD7/zz/AgAzAFwAuQDy/wICBwIS8fIIRAFUAc/9cv+C/vX/WgBR/HkBXgBV/8IAAwVO/+H+jv6x8woF9v4KAATvsQQAAAAAAAAAAAAAAAAAAAAAsQ23BcEA/P88/wIAMgBbAJwA5P/6AQACVPEUCUcBVAHH/XT/i/4BAE4AVfx6AVkAWf++APsEQv/f/rH+SvW6BZP+5P8A79kEAAAAAAAAAAAAAAAAAAAAAK4NvgW3APz/Ov8CADwAXACcAML/7AEDAojxFwlIAVQBvv11/5f+CAA9AFj8egFUAFr/sAD2BDz/BP/Y/rX2IgYg/tL/Mu8cBQAAAAAAAAAAAAAAAAAAAACrDcYFrAD8/zn/AgBVAF0AswCU/+4BCQLY8QkJSgFUAbP9ef+b/gIALABc/HsBTwBl/6gA7wQ5/xf/BP/K98EGyP3T/3PvYwUAAAAAAAAAAAAAAAAAAAAAqA3PBaAA/P84/wMAWwBoAJQAaP/9AQsCF/IPCU8BVAGs/Xj/nv4SACEAZPx7AUwAZP+ZAOQEOP8i/zr/YPiMB5392v+f75sFAAAAAAAAAAAAAAAAAAAAAKEN1gWSAA=="},firm:{q0:-1,n:141,d:"CAB9/xgAcv+tA4/+Lv6PBcn/7AFZBu3/1gG8/o8Aef+y/gEAk/xDAz382g9+AkYGMv6jAt8AKvjmB3//JgN++loMAAAAAAAAAAAAAAAAAAAAAC0LM+dQ8QcAfP8YAGb/ugOx/iv+oAWj/9sBUwbR/9wBlf5zACX/aP4EAIn8XwNT/GMQNwTZByr+vAIdATL47wdx//QCdvpoDAAAAAAAAAAAAAAAAAAAAAAeC2vnUPEHAHr/GAB1/9QD2P40/scFg//IAVAGtP/jAW/+MwCo/tr9CgCI/HoDbvznD/0FSQkf/v4CaAFA+NsHdf/BAmn6cQwAAAAAAAAAAAAAAAAAAAAADwuh51LxBwB3/xkAhP/sA9b+Lv7yBVX/0AHVBpj/6QFK/oMAgf6b/RcAkvyPA4/8+g7lBtcJFv5QA8ABTvjAB4H/gwJd+nEMAAAAAAAAAAAAAAAAAAAAAAIL1edY8QcAcv8aAIz/DATG/jX+GQYu/8YB5wZ8//ABJf7KAIb+aP0pAKL8nAO4/AkOKwfiCRT+nAMNAln4rgeA/0gCU/psDAAAAAAAAAAAAAAAAAAAAAD0CgjoYfEHAG7/GwCe/y4Exv4f/i0GJP+hAXAGXv/3Afv9zACK/ir9QQCz/KAD6vwIDQYHoQkZ/tEDMgJh+KIHZ/8/Ak76bQwAAAAAAAAAAAAAAAAAAAAA5go86G3xBwBo/xsAmv9UBMf+EP5IBhv/hQGOBj3//gHO/fYAlv4C/VwAxfyaAyL9TgybBjIJJ/4QBFcCZ/iYB07/NQJM+m4MAAAAAAAAAAAAAAAAAAAAANcKcuh88QcAYf8cAHz/XwTP/vz9awYI/2QBqgYa/wUCof2AAf3+D/16ANr8igNi/UML5gWHCED+VASFAmr4lAc//x4CUfpnDAAAAAAAAAAAAAAAAAAAAADICqjokPEGAFf/HABs/3wE4/78/ZcG4P5EAcAG9v4LAnH93gFQ/wz9nwD1/HIDqv1YChkFuQdl/qIEzQJn+JwHMP/uAV76ZAwAAAAAAAAAAAAAAAAAAAAAuQrd6KbxBgBN/x0AWP+gBMz+0/29Bsz+IQG+BtX+EAJD/VICwf8J/ccAGP1UA/z9WAk+BNIGlf7jBAMDW/ifBx7/5wF5+moMAAAAAAAAAAAAAAAAAAAAAKoKEOnA8QYAQ/8fAG//4gTS/pP93Qa1/vgAyQa6/hMCF/2kAhkA9/ztAEL9MgNX/hsI+wKSBdL+GAVBA0b4mwcI/+gBoPp0DAAAAAAAAAAAAAAAAAAAAACbCkPp3fEGADv/HwBl/+sEzf7z/AQHmv7YAM0Gpf4XAvD8xAII/z38DAFw/Q4Ds/5NB6YC6QQe/0EFewMp+KIHCf8ZAs76hwwAAAAAAAAAAAAAAAAAAAAAjAp66f3xBgA0/yEAkf80Bd/+mfwvB2v+pgDmBpP+GwLF/PECmP7Y+x8Bov3qAhb/EQbvAekDev95BdEDDfipB/7+FwL6+qMMAAAAAAAAAAAAAAAAAAAAAHsKtOkg8gYAK/8hAK3/RwXx/kH8WwdN/mIA4QZ//iECk/wRA3D+o/ssAdj9xQJ4//UEgAEMA+L/tQUbBPX3qQfw/iICH/vHDAAAAAAAAAAAAAAAAAAAAABmCvPpRfIGACL/IACC/xEF4/4j/IsHOP4zAPsGaf4pAl78VgMG/kn7OQEP/qIC1//gAxsBMAJOAPwFaATh96gH1/4WAj37+AwAAAAAAAAAAAAAAAAAAAAATgo36mzyBgAX/yMA+v+nBQ3/tPuqBxf+AQDaBlb+MAIp/KoDXf2n+k0BSf6DAkMAqQIAAZsBswAlBroEzfeiB7z+LQJX+zsNAAAAAAAAAAAAAAAAAAAAADoKdOqU8gYAC/8jAOz/qQUD/2r7zAcc/sX/5QZA/jgC+PskBAP9S/prAYH+ZgKmALMBTwCoAAwBWAbtBLT3kQeX/lwCb/uUDQAAAAAAAAAAAAAAAAAAAAAmCrTqvvIHAPz+JADy/8sF9P4j+90HF/6U/7oGKP5DAr37cAQl/SH6lAG1/k4C/QDMAAgACQBWAXwGLgWU94kHY/59Aob7+g0AAAAAAAAAAAAAAAAAAAAADgr56ujyBwDs/iUAFAD1BeD+2Pr7Bwn+Yv/jBhL+UAJ/++IE9vzL+b8B4/47AkIBOwCn/3v/jgGgBnoFcPeXB0b+kgKd+10OAAAAAAAAAAAAAAAAAAAAAPMJQesS8wgA2v4mADEADgbP/rv6HQjv/Tn/1Qb//WACQPuDBZ38bPnmAQn/LAJtATUAwf7j/rEBvgboBUv3rgcr/oICt/u8DgAAAAAAAAAAAAAAAAAAAADXCY3rO/MJAMf+JgA3ABAGvf6J+g0I8f3//qYG7/1zAgL7WQYA/OP4BQIn/yECdgFjAO3+o/69AZEGRAYj98QH9P2iAtT7FA8AAAAAAAAAAAAAAAAAAAAAuAng62TzCQCy/iYARQAVBqH+LvoFCAP+6/7RBuP9igLM+kIHTvtF+BkCN/8aAlcB/wCZ/87+sgFNBn0G8vbgB+T99QLz+2QPAAAAAAAAAAAAAAAAAAAAAJgJNuyM8woAn/4lAFgAAAab/i76AAgp/sL+hAbh/aICqPqVCKz5EvckAjL/FAIRAZkBdAHO/5MBGwayBrT28AfX/SsDD/ymDwAAAAAAAAAAAAAAAAAAAAB4CZLssvMKAJD+JACiAN4Fo/41+vcHSP6o/r0G6/24ApX6iQpR91/1LQIa/w8CuQD3AWsA2f9nAdkFAAdk9vQH4f1bAyP82A8AAAAAAAAAAAAAAAAAAAAAVgnz7NfzDACA/iQA0gDbBW/+Ofr3B3v+jP6TBgL+ygKY+uoMC/TO8j4C/f4IAl8AwwESAbkANgGMBT4HAPbuBxX+rwMw/AIQAAAAAAAAAAAAAAAAAAAAADUJUu368w0AcP4jANoAyQU0/rf6CAjR/oX+dwYg/uACrPoRDs/vKO9gAuP+AQIFAMkBTAFMAQoBbQWJB4r10QdO/vEDNvw3EAAAAAAAAAAAAAAAAAAAAAATCa3tHPQPAGT+IwDTALMF//3r+voHGf94/l0GRP4GA836xw497nDtlgLL/v0Bq/+2AaMBzwHqAAsF7gcD9bEHmf5gBDn8ehAAAAAAAAAAAAAAAAAAAAAA8QgK7jz0EABh/iEAogB6Ba39Wvv3Bzj/XP4kBnD+OgP/+uYPL/B67t8CtP77AU//ywF7AogC1gC2BJ4IbvSNB/j+jwQ6/M8QAAAAAAAAAAAAAAAAAAAAAM0Iae5a9BIAZP4gAFUASQVL/db7/Ada/2X+Fgaj/m8DSvsIEYjz9fA4A5n+/AHx/uIB6QL+As0AYQReCczzXQdx/8EEN/w/EQAAAAAAAAAAAAAAAAAAAACrCMjuePQTAGn+IAAyAD8FFP1i/PQHhv9C/toF2v6XA6/7lRGu9n3zmAN4/vwBlP7jAecCPAPJAPoDGAog8zAH3v/6BDL85REAAAAAAAAAAAAAAAAAAAAAiwgm75b0FABz/iAA6P8nBdj8//zeB6D/TP7RBRr/rgMp/IkR3flR9vgDVf7+ATf+7gH0AnMDyACQA+UKb/IBByoAHQUs/M8SAAAAAAAAAAAAAAAAAAAAAG0Ig++z9BUAg/4hAND/RgWY/KT9rQfk/zH+0AVf/7QDr/zQEDD8cvhOBDH+AwLa/SAC+wKkA8gAEgN7C77x2wZLAGcFKfzqEwAAAAAAAAAAAAAAAAAAAABOCOPv0fQWAJ3+IQB5/z8FSvww/n8HBAAK/rsFpP+qAz/9gQ8r/lb6lgQL/hACd/19AkcD+gPJAIECJwwX8ckGcAChBS38FxUAAAAAAAAAAAAAAAAAAAAALQhK8PD0GAC//iAAU/8mBQz8wP53B+j/4v3FBeD/kAPN/aMNw//V+8wE4f0oAhH9IQNGAxYEzAAGAvsMg/DZBroArgU6/C4WAAAAAAAAAAAAAAAAAAAAAAoIu/AR9RkA5/4gABz/BAXK+zj/NAcAAKz98QUVAGsDXf6tC9cA2/zxBLT9SwKr/CoEcwNSBNMARAFkDQfw9wbXAAsGUPweFwAAAAAAAAAAAAAAAAAAAADmBzfxNPUbABP/HwAZ/9UEgPud/9sGGABr/Q8GRQBBA/D+dwm5Aaz9BQWB/XoCTPy0BZUDggThAGkAuw2p7wgH3QCIBmv8+BcAAAAAAAAAAAAAAAAAAAAAwAe88Vn1HQBA/x0AF/+VBC/7DACIBi0AIv0yBnEAFgOH/24HRQI+/g4FRf2uAvn7wwfjA9UE9gC1/ygObO8HB9MAFQeD/MgYAAAAAAAAAAAAAAAAAAAAAJkHS/KB9R4AbP8cABn/VAQD+0YAIQZXALH8cgaZAOsCHwBVBbACof4OBf/85AK1+2kKogVBBg8B8P57DlHv6wbRAMkHkfxuGQAAAAAAAAAAAAAAAAAAAAB0B+HyrPUfAJP/GgA0/x8E5/qgANAFeABk/JMGvgDCArgAQwMRA+7+CAWz/CEDb/siDK8KAwojAVD+5g5b79EG6gBgCI782RkAAAAAAAAAAAAAAAAAAAAATgd+89r1IACy/xgAPP/FA8z66ABvBY0A/vugBuMAmwJWAS4BbAMh//gEbPxxAxH75gzDC08LKgGd/WQPie+9BvoA+Qh7/C4aAAAAAAAAAAAAAAAAAAAAACgHHfQM9iAAyf8WAF//eAPE+moBGwWkAKf7sgYLAXoC+AEm/6kDRv/bBDH80AOl+mENMQ3uDB4BOf0DENjvvAblAIwJYvx9GgAAAAAAAAAAAAAAAAAAAAAEB7v0QPYhANn/EwCk/x8DrPrOAdoEqgBa+9QGMwFiApoCN/0bBF3/rQT++z4ENfpLDZ0OlA7/AN38qRBG8MMG8AAICkn8oxoAAAAAAAAAAAAAAAAAAAAA4QZV9Xf2IgDg/xEA8//bAo76lQFFBP4AEfv/BlkBUgIzA4r7gARZ/2sE0/uzBMf5ywx3EGYQzwDf+9gQzPDOBgIB5Qoz/KAaAAAAAAAAAAAAAAAAAAAAAL8G7fWx9iMA3v8PAB0AiQJf+i8BogNdAdH6GQd2AUgCugPE+eUEUv8SBKr7KgVh+XMNBBMRE48AvvoEEWbx5wYRAboLGvx7GgAAAAAAAAAAAAAAAAAAAACdBov27fYkANT/CwAPAN0BRPoJAQsDhgGO+jYHiAE/AicEQ/gtBUv/pgOA+6UFAPljDWcVgRU+APj5mBEF8v0G6wApDPP7MhoAAAAAAAAAAAAAAAAAAAAAewY09yv3JADC/wgAEQBSAT36oQEDA18BKvoDB5EBMwJ5BM/2UgVj/zcDWPsiBrD4Pg1vF8UX2v82+owSmvIWB58AEwy6+8YZAAAAAAAAAAAAAAAAAAAAAFwG3/dq9yQApv8FAAMA6gA5+lMBUgJ/AeP5PgeTASACtASb9XoFef/eAjn7mgZ3+KMMNBnEGWb/hfkrExLzQQdDAFAMbvs6GQAAAAAAAAAAAAAAAAAAAAA/BoT4qvclAIH/AwDu/38AIvo9AdsBmwGu+R8HhwEDAtgE8PTBBWv/tgIg+wcHWPgADQ4cCB3m/kj5thNb82oH+/9TDBD7ZBgAAAAAAAAAAAAAAAAAAAAAIgYl+ev3JgBS/wEA8f8qAPP5BgE/AbQBUPkgB2wB2wHkBEr1+wUe/88CCvtlB1H4xgvdHdMeZP4L+TIUbvOWB7D/JAye+lcXAAAAAAAAAAAAAAAAAAAAAAYGwvks+CYAGf///+n/wf/f+fQA3AC4Afj4dwc/AaoB2wRc9jAGn/4gA/j6rAdi+F8KVB8fIOr9M/mOFErzsQc//8gLF/pcFgAAAAAAAAAAAAAAAAAAAADrBV76bvgoAN3+/P/u/0r/m/m0AFUAzgGd+PQGBAF/AcME8fdKBhj+iwPr+tcHjfgjCTIfDiCH/VD5uxTx8sQHpv5sC3j5bBUAAAAAAAAAAAAAAAAAAAAA0wX3+q/4KACh/vr/GgD1/n75gADj/9sBX/jPBsEAbwGgBMT+sAWR/eUD1/riB9n41QehHpYfQv2f+bcUZvLhB//94grC+IAUAAAAAAAAAAAAAAAAAAAAAMYFi/vw+CUAYP73/4MAtv4Y+igAbP/yAR/4+QZ4AHEBXARb/xYEMP0TBLP6xQdR+aQGwh6hHyb98/lhFLDxDwhc/TMK/PeGEwAAAAAAAAAAAAAAAAAAAADJBRH8MfkdACH+9P/QAFv+WvsLAJT/2QHR9z4HLAB4Af4DX/+cA9H8DwR/+nkH8/m/BcEdzR46/cH6sRPk8EIIIv0VCTX3bhIAAAAAAAAAAAAAAAAAAAAA1QWK/HH5GADu/fD/+QCz/SH8lP/l/9QBcvdaB+H/fgGgA3D/bQNh/OcDRPoAB7L6LwXiGzcdi/1Z+6ESIvB4CB39CAiG9kARAAAAAAAAAAAAAAAAAAAAAOYF/vyy+RQAx/3t/54AEv3N/D7/LQDYARL3TQeU/4ABRQOe/00DJPyuAwH6VwaG+8EEYxnMGiH+H/xlEZPvrQjQ/BcHA/YTEAAAAAAAAAAAAAAAAAAAAAD8BW/98vkQAKj96//j/5v8cv3b/kkA/wHK9lwHTv+BAewC1v8LAyj8cgPC+YAFefxrBF4WqRf5/tX8ChBT78EITfxmBrT18Q4AAAAAAAAAAAAAAAAAAAAAEwbY/TP6DQCK/ej/mv8m/Af+h/6tAC8Cq/ZWBw//gQGUAvf/0AIF/DgDk/mIBKH9AQRDE/4TAgDK/bsObO+KCCb8uQWV9dgNAAAAAAAAAAAAAAAAAAAAACcGOv51+goAcP3m/xH/zvu3/v/91AB7Aor2QwfV/oMBSAIMAJcC3PsCA4b5igMN/04BQxC4DyABh/5vDdbvFAjB+z8FmvX1DAAAAAAAAAAAAAAAAAAAAAA6BpX+t/oIAFr95f9u/7D74/6J/QABrwKA9nkHnP6DAfgBGQBgApb71gKo+a8CvwDc/bgNrAs0AmH/NwyD8KAHU/usBLH1NQwAAAAAAAAAAAAAAAAAAAAAUAbu/vv6BABL/eX/m/+s+4j/HP06AdcCaPZ4B2X+gwGpAScAKQI7+7sCAfolAowCM/uODNIHKQNYAPcKXvFTB/v6DATJ9YkLAAAAAAAAAAAAAAAAAAAAAGcGRP9B+wQASv3m/6n/7/t//7r8bgEIA172YAcz/oIBYwEvAB8C7vq4ApP6/AEnBI/17QkuBfkDWgGTCVfyPQeu+nAD1fX9CgAAAAAAAAAAAAAAAAAAAAB7BpD/ifsCAFP95/9P/xn81v9D/LgBKANm9lcHAf6CAR0BLAAPAoj6ygJD+xoCXgVY9eEKzAGeBG0CLQhg80EHjPrJAsr1kgoAAAAAAAAAAAAAAAAAAAAAjwbb/9P7BABb/en/V/9X/Jb/4PvbAUADiPZFB839gQHUAC8AOQI0+ucC7vteAksGevdNC87+FAWeA8AGdvQTB1z6FAKj9SMKAAAAAAAAAAAAAAAAAAAAAKUGIwAg/AMAYv3q/4X/h/yz/1b72AFXA6L2Vgef/YEBkAA0ADUC7PkBA4j8qwL/BgT4zAlP/VAFsgQ+BZ71twYc+oQBY/WiCQAAAAAAAAAAAAAAAAAAAAC9BmUAcfwEAGv97P+d/8L8Zf/V+gcCXwO/9j4Hdf2DAVIAUgAPAr75EgMl/esCcwd8+KoHGf1IBfEFvAPu9ksGH/oBARP1GgkAAAAAAAAAAAAAAAAAAAAA1gajAMT8AAB0/ev/sv/G/P7/TPoRAlUD8vYEB0n9iQEPAJMA7AGe+RwDyv0TA6sH2viZBQT9/gTpBiUCgvj+BQX6iQC99JQIAAAAAAAAAAAAAAAAAAAAAPUG4wAc/f7/gv3r/73/qPxwAKr5JQJVAzP3ugYf/ZIBxv/NAHgBSfkkA3b+JgOoB5r5PAap+4AEsgd3AHX6zAX7+TsAavQXCAAAAAAAAAAAAAAAAAAAAAAYByYBd/0AAJL96/99/6X8KwAq+VYCJgNk948G/fybAYD/CwHeAPj4LgMj/ywDcgfs+q8HT/rkA28I4P7W/LAFKfrD/yH0ogcAAAAAAAAAAAAAAAAAAAAAOQdmAdb9//+h/ev/k/+r/FIAhPh8Ah8DlvdTBt/8pwE3/34BZACi+EIDvv8rAyEHofyMCK/5QQP1CC79ov+jBUn6pf/q8zUHAAAAAAAAAAAAAAAAAAAAAFwHpgE5/v//sv3r/5D/r/xKAMD3YgJPA5L3GAbE/LYB6/74Abv/N/hkAz0AJgO7BjP+bQfW+aoCHwl++8sCswUt+uX/yvPYBgAAAAAAAAAAAAAAAAAAAACEB+kBn/7//8X96/9o/7z8UgDc9lACfQOl98QFrvzJAaD+fQLU/q33lQOjAB0DTQY5AGIEGPopAjAJB/o0BhoGGfpHAMDzpwYAAAAAAAAAAAAAAAAAAAAArgctAgr//v/a/e3/Af/+/G8ABvYmArcDv/ehBZv83gFb/kED3/0o99MD9QAPA9sF4QEBASX6xgEYCan4wgm9BgL6tQDL84MGAAAAAAAAAAAAAAAAAAAAANsHbwJ3//3/7f3u//b+Qv26ACn1FQLxA5n3iQWM/PQBE/7mA/P8m/YgBDsB+QJqBaADp/7t+X8BKwmG910NhwcX+ioB5PNmBgAAAAAAAAAAAAAAAAAAAAALCLMC5//+//798P/o/on9hQCW9OUBCARj918Fg/wIAtH9lgTT+/T1egR7AdoC7gQLBWn9a/lSASQJivbwEGoI/flYAQP0mQYAAAAAAAAAAAAAAAAAAAAAOwj2AloA/v8N/vP/If/8/WgA5PP/AfYDDPcoBX78GQKR/WIFxPo99eIEsAGxAm0ESQby/f74NwGOCb71YxRVCRj6dgEb9PkGAAAAAAAAAAAAAAAAAAAAAG4INgPOAPz/GP72/3b/iP6oALHzRwKmA3X28AR4/CcCUf1sBor5VfRSBdMBfQLsA6gGav9B+SIBBArb9J4XSgpu+hkBI/ReBwAAAAAAAAAAAAAAAAAAAACjCHUDQwH6/xz++v+5/wj//QCw804C2wNH9o0Ec/wxAhX9iwej+JTzwQXiAUECcgPTBhj+ZPkIARkKY/OJGj4La/ooART07AcAAAAAAAAAAAAAAAAAAAAA2gizA7kB+f8d/v3/LgCI/xQBp/PiAZcE5/UpBHf8NwLW/MMIr/e+8iUG6AEJAgED3QP4+6L54ADECaPxEh05DNn5vAHq85cIAAAAAAAAAAAAAAAAAAAAABAJ7wMtAvf/Gv4AAH0A8P9cAfrzlgERBZL1twOI/DcCnPwCCqn21fF1BuUB1wGfAhwCvv1u+qkAaAkY8DIfXA1t+doBqfM+CQAAAAAAAAAAAAAAAAAAAABECScEoAL3/xH+AgDrAD8AdwFR9GQBagWC9TYDpfwwAmn8Ugv09HDwqQbYAa0BWQK1ALn+MvtqACwJyu7mIKEOHfnaAVXz0AkAAAAAAAAAAAAAAAAAAAAAdQlbBA8D9/8N/gMAFwFoAGoB8PQTAaIFYvWgAsz8KwI4/F8MNfMW77wGwwGQAR8CCgDT/9z7MgC4CL7tLSL9D9D4oAH08iQKAAAAAAAAAAAAAAAAAAAAAKMJjQR7A/f/Ev4DACQBcQCAAXT11gDVBTn1QQL7/C8CCfxJDXjxxe2qBqYBgwHsAaX/YACi/BQAgQj67AYjXxHG+JIBjPIJCgAAAAAAAAAAAAAAAAAAAADOCbwE4QP2/xz+BABOAW4AlQHq9b4ACQYe9esBL/05AuD7Bg538AjtegaGAYEBxwGc/8AAEv0eAIIIf+xyI54SKvnEASHycwkAAAAAAAAAAAAAAAAAAAAA9QnmBEIE9/8o/gMARwFmAF8BSPamADcGJPW1AWf9SALD+ykOc/Be7TMGaQGDAaQBtP84AT/9VgC1CHPseiOxE8X5LgK38YgIAAAAAAAAAAAAAAAAAAAAABYKDQWcBPn/OP4DAGcBYgAyAc/2sAAnBhf1kwGh/V4CqvvPDkTwGe3iBU8BgwGAAaf/kwFF/bYAIAnj7CsjpxS1+msCV/FzBwAAAAAAAAAAAAAAAAAAAAA0CjMF7gT5/0v+AwCBAWwAKQFO96AAKQYp9YwB3v12Apr70A7U8MztkgU3AYIBXAGT/9wBPv0uAbEJnu2UIl0VjPvGAhHxkQYAAAAAAAAAAAAAAAAAAAAAUQpYBTgF+v9f/gMAowFYAPwA6fdiACsGMPWZASH+kAKN+/UOdPGK7ksFJAGAATwBhv8fAjH9qAEeCpvuwiGmFRb8EAP98CQGAAAAAAAAAAAAAAAAAAAAAGwKewV4Bfn/dP4DAIsBUwATAaP4bQAKBqD1xwFo/qwCiPtgD8byxO8RBRYBfwEbAY3/ZwI0/RMCvAqg770gfxXG/C8DLPEkBgAAAAAAAAAAAAAAAAAAAACCCp0FrwX7/4r+AgBxAUMA4gBa+WYA/wW29dABsf7IAo77YA8Y9fLx5AQMAYAB+wCG/5sCOv1kAksLqfCCH+kUTf1qA6PxZQYAAAAAAAAAAAAAAAAAAAAAlgq+BdwF+/+g/gIAXgE+AN8A7PktAM8F1fXaAff+4gKe+2QPzPdu9MAEAwGAAdsAcf+qAkf9mwKrCxfyDh7vE4T9jQNV8uUGAAAAAAAAAAAAAAAAAAAAAKgK3wX/Bfv/tf4CAE8BNgDUAFv6x/+eBer1zAE9//gCtPtaD5j6A/ehBP8AgQG3AHX/wQJa/cAC1AvF81kcuhJ3/bcDKvOlBwAAAAAAAAAAAAAAAAAAAAC4Cv8FFwb6/8r+AgA6ATsA8AC++rv/cgUj9rYBg/8MA8/7Zg9Z/aH5gAT7AIIBlABt/78Cbv3aAikMbvVgGnARwP3oAwj0lQgAAAAAAAAAAAAAAAAAAAAAxwoeBiUG+v/d/gIATQE9APgABftP/0sFHPaYAcb/GAPw+/QOef+9+1kE9wCDAXQAav+xAnr97ALvC1j3IRggELL9IwTc9JAJAAAAAAAAAAAAAAAAAAAAANYKOwYpBvr/7/4CAFYBLAAAAVH7Sv8oBTz2gAEIABsDG/xGDjoBhP0rBPUAgwFPAG7/nwKF/fIC3Asa+ZoVyw4U/mMEnfWSCgAAAAAAAAAAAAAAAAAAAADkCloGIgb5//7+AQBrAR4AJAGV+1r/CwVu9mYBTQAXA0j8pw3RAib/9AP3AIMBKQB2/4ECj/3pArELwfrJEnUNkP6uBEv2mQsAAAAAAAAAAAAAAAAAAAAA7wp7BhIG+v8L/wEATAEFAOgAvvuS/+4Eq/ZRAZYADgN1/OAM1AN4ALQD+gCDAQEAfv9aAp391QKIC0/8rw8aDET/AwXr9nYMAAAAAAAAAAAAAAAAAAAAAPkKnAb4Bfn/Fv8BAHIB/v8aAd77af/FBNv2NAHbAAADovzJC1EEOwFpA/oAhAHc/3j/SAKd/bcC3Qq2/VUM2gqO/1EFgvdQDQAAAAAAAAAAAAAAAAAAAAAEC7sG1QX4/yD/AQBPAQAAOgEi/If/oAQK9x0BIAHvAtH8AwsTBU0CFAP3AIQBtv9l/04Ctf2SAoAK3v7DCMIJDwCrBRP4LQ4AAAAAAAAAAAAAAAAAAAAAEQvZBqkF9/8o/wEAJwEJAGgBWfyA/34ESfcXAWUB3QL9/LoJ7ATEArgC9ACEAZD/Zf/rAZr9aAIECvj/BwXTCGEAEAad+AUPAAAAAAAAAAAAAAAAAAAAABwL9wZ2Bfj/Lv8BAAMBHQBSAZD8pv9XBJT3EAGrAccCMP2/CR4FcwNXAvQAhgFs/4D/gwGE/TkCrQkfATMBIAjeAHUGH/nMDwAAAAAAAAAAAAAAAAAAAAAkCxcHPAX3/zH/AgDjADgAZAHO/M3/LgTA9wEB7QGtAm79/wcMBDsD9QHyAIYBSf+N/0cBgP0FAloJQwJf/Z0HUwHcBpX5hRAAAAAAAAAAAAAAAAAAAAAAKgs1B/sE9/80/wMA2QBeAG8BEf3g/w8E8PfqACgCkAKz/fwGjQNhA5QB8ACGASb/mv/kAHL9zAH7CFUDtPkYB7EBTwf6+TIRAAAAAAAAAAAAAAAAAAAAADALUwe2BPf/N/8EAKsAhQBxAVX9HwD7Ayn44ABgAnQC+v0RBuMCcwM4AfAAhwEB/53/igBX/ZABpAhxBGr2rAY8AswHTvrPEQAAAAAAAAAAAAAAAAAAAAA0C3IHbAT3/zr/BQBlAK4AYAGg/UUA2gOF+NkAkQJZAkH+aQUiAnoD4wDvAIgB3v6B/0gAQ/1UAfEHiwWx85sGpwI1CI36XBIAAAAAAAAAAAAAAAAAAAAANguSBx8E+P89/wUALADXAEkB2v11AMADqvjEALoCPgKI/qwEOAFYA5kA7gCJAbv+g////yj9GgH9BocGpPHIBh0DnQi5+tQSAAAAAAAAAAAAAAAAAAAAADkLswfPA/j/Pv8GAOz/BgE8ARb+rACmAwL5wgDYAiQC0/4FBFkAPwNcAO0AigGW/rL/rf8L/eQA4QViBz7w+AafA/4Iz/omEwAAAAAAAAAAAAAAAAAAAAA6C9UHfwP4/z//CAC1/zwBOQFR/rcAkANO+bMA6QIMAiH/YwOj/ygDLADqAIsBcv7I/1D/8fyxAIgEDwhf7w8HBgROCdL6PxMAAAAAAAAAAAAAAAAAAAAAPAv1By4D+f8+/wkAh/9iARsBhP7uAIQDpvm5AO0C8wFw/78CT/8sAwoA5gCKAU3+0P8W/9n8gQBMA5UI4O4RB6MEkQnC+i8TAAAAAAAAAAAAAAAAAAAAAD0LFAjfAvr/Pv8KAET/nQHqAMf+JQFvA/r5twDmAtwBwf/nAeL+EQP4/+IAigEs/tz/xP66/FcAFwL2CJ7uGwcqBboJpvoaEwAAAAAAAAAAAAAAAAAAAAA8CzIIkQL6/z//DADH/usB0wAF/20BZwNG+rMA0gLGARIAFwH9/iMD9P/cAIoBCf74/3f+l/w0ANwAGAl+7ksHpAXpCYL6FBMAAAAAAAAAAAAAAAAAAAAAPAtSCEYC+/8//wwAvf4EAqkAQP+gAV0DofrDALQCsAFaAEoAMv8ZA/n/1ACLAeP9EgA0/oX8GwCk/woJbu6PB/EFBwpa+hkTAAAAAAAAAAAAAAAAAAAAAD0Ldgj+Afz/Qv8NAN3+AwJ1AIT/qwFIA+v6wwCMAp4BoQBh/3P/9gIFAMkAjgG3/SsA2v1y/AwAev7hCGDu0gcKBgUKLPoSEwAAAAAAAAAAAAAAAAAAAABAC5wIuQH8/0X/DQAj/wsCkwDR/9YBSAMu+8sAWwKOAegAiv6e/6ECGAC4AJABjf02AHb9avwEAIP9iAhP7hUIMgYOCvr5ABMAAAAAAAAAAAAAAAAAAAAARgvDCHkB/P9I/w0AOv8RAnsANwACAkYDdvvJACMCgQEzAcj9nv9EAjIApwCTAWb9SgAN/Vv8AQC1/BoINe5XCEUGBQrE+ekSAAAAAAAAAAAAAAAAAAAAAEoL6Qg+Af3/Sv8OACb/MQJSAKIANQJLA7f74ADmAXYBgAH5/NH/4gFSAJUAlgFB/XsAbvwn/AEAEPyVBw/ugwhLBvoJkPnREgAAAAAAAAAAAAAAAAAAAABMCw8JCAH+/0v/DgAw/zYCKwAJAVcCTAMJ/OsApQFvAckBQPwWAGsBdwCEAJkBG/2ZAAb8DPwEAIP7CQfX7Y4IKQbhCWT5xxIAAAAAAAAAAAAAAAAAAAAATws2CdYAAABK/w4ASf9FAvj/bQF0Ak8DaPzrAGUBawENAoL7RQDnAJkAdACeAfH85gCc++z7CgAX+3AGiu2HCO4FwglF+cYSAAAAAAAAAAAAAAAAAAAAAFILYAmpAAAASP8OAH//NgLe/8wBXAJCA9r86QAoAWkBRgLP+moAZwC3AGYAowHJ/AwBWPva+xYAnfroBS3tdQh2BYoJMfm+EgAAAAAAAAAAAAAAAAAAAABUC40JgQACAET/DwB1/0cCrf8uAo4CQAMj/f4A8ABnAXECLPoPABoAzgBZAKkBofxLARr7xfsoAIz6SAXG7EwIWwViCSb5gxIAAAAAAAAAAAAAAAAAAAAAVQu4CV0AAgA+/w4Aiv9AApX/hQKEAjcDc/0cAboAZQGJAtP53/+t/90ATQCvAXv8lAHl+qr7PQBK+qoEYOw4CBEFJgkl+SwSAAAAAAAAAAAAAAAAAAAAAFcL5Qk+AAMAN/8OAKD/OwJ7/+kCsAIkA4v9SgGLAGABjwIA+qn/Wf/hAEYAuAFT/PIBnPqJ+1EAP/oOBAPsMQjcBOIILPngEQAAAAAAAAAAAAAAAAAAAABXCxMKJAAEAC7/DgDc/x4Caf9GA6wCBwPr/VcBYQBYAYQCZPqV/wT/0wA/AMEBKfwyApf6dvtkABn6iAOz6xYIbgSCCD75mBEAAAAAAAAAAAAAAAAAAAAAVgtDCg0ABAAk/w0A9/8HAl7/ogPPAtsCH/5jAT4ATQFqAsz6Lv/J/rMAOQDLAfz7dAJ0+k/7dwAo+hMDcOvrBxsEEwha+UcRAAAAAAAAAAAAAAAAAAAAAFULdgr6/wQAG/8NAO//+QFn/+MDzwKzAvr9bQElAEEBRgIY+5D+u/6IADMA1QHQ+8sCS/oq+4wAHvqcAjfrsweqA6MHfPnsEAAAAAAAAAAAAAAAAAAAAABSC6wK6v8EABb/DADJ/+UBV/8kBMoCgAIE/nABFwA5ASAC8vvZ/a3+XAAuAOMBpvtJA/z57fqkABn6OwIE63gHNwMeB6D5fhAAAAAAAAAAAAAAAAAAAAAATgvkCt7/BQAV/wwAmP/JAT//YATIAkcCbf5eARMANgH8AVv9if29/jYAJwD2AX77HwSo+an6vQAn+ukB0+o5B9UChAbC+fEPAAAAAAAAAAAAAAAAAAAAAEoLHgvV/wMAF/8MAHL/zwGB/4wE4AIFAmv+YAESADcB1gEZ/tD9xf4dAB0ADAJf+0QFBflM+tgAdfqlAaHq4AacAtsF3vlBDwAAAAAAAAAAAAAAAAAAAABIC1YL0P8CABn/CwBw/8cBmP+kBNUCuwGR/mABDgA5AakBh/7l/bj+EAAOACYCSvu7BmD4yPn3ALD6bgFz6oQGTgIlBfP5bw4AAAAAAAAAAAAAAAAAAAAARwuPC8z/AAAd/wsAfP+3Aef/wwSzAnABlv5pAQcAOwF1Adj+h/2C/hAA+f9CAkH7Gwiw9zH5GgHS+kYBTupABu4BbQT9+XUNAAAAAAAAAAAAAAAAAAAAAEkLyQvL/wAAIf8KAID/pQH//7kEugIuAZP+egH//z4BPwHu/qP9Z/4bAN//XAJI+y4KqPZU+D8BLvsKATrq/gXQAcoD+PlmDAAAAAAAAAAAAAAAAAAAAABLCwIMzf///yT/CgB5/4UBEQC0BKYCAwFT/4cB/P8+AQcBEP+C/VL+MgDB/3gCWPuDDIP1SvdiAYb7yQBF6r0FoQFEA935VwsAAAAAAAAAAAAAAAAAAAAATAs6DND/AAAo/wkAgf9mAfn/swR/AuUA7/5OAfj/PgHPAEP/eP0y/lEAoP+YAmz7vA1P9Cv2gQHC+4cAeOqaBWYBzwKm+UgKAAAAAAAAAAAAAAAAAAAAAE4LcQzU////K/8IAJX/UQEvAJgEbgLJAJL+lAHw/z8BmQA6/4n9/v1yAHr/vAKD+8sOkPNd9Z8BBfxFANfqkAVOAWYCT/k6CQAAAAAAAAAAAAAAAAAAAABTC6cM2v/9/y3/CAC3/zYBbQCGBFgCswCb/qAB5/9AAWUAO/+B/dv9iwBW/+ECn/sYD/bzgvW+AUz8DgBc648FOgEMAtX4NAgAAAAAAAAAAAAAAAAAAAAAWgvcDOD//f8v/wcA6P8VAYUAYAQpArIALf+jAeL/QAExAC3/fP3B/ZcANv8HA8L7DA9i9YP24QGO/M3//OuJBQ0BzwE5+EoHAAAAAAAAAAAAAAAAAAAAAF8LEA3n//z/L/8GAB0A8gCTAEMECQKyAFP/ggHd/0AB/v8x/3n9qf2VABn/JwPr+zEP2/d1+AUC7fyi/6zseQXnAJgBgveIBgAAAAAAAAAAAAAAAAAAAABjC0QN7f/8/y//BQBaAM4AoAA0BNcBwwBd/4IB1/9AAcv/Pf+A/ZH9iAD7/kEDHPwxD7763vomAkX9ff9j7VwFtQB9Ab321gUAAAAAAAAAAAAAAAAAAAAAZwt3DfP//P8v/wUAigCwAJwAJgTAAc4Ag/9tAdL/QQGa/0b/if2F/XkA3P5TA1X81w1B/vD9PgKz/W7/Fe49BZUAXQEE9lAFAAAAAAAAAAAAAAAAAAAAAGsLqg33//z/Lf8EAMAAowC5ABEEkgHbAHP/cwHM/0IBav9M/439df1uALz+XAOV/PINHACo/0wC/v1f/6ruOAVAAEMBc/UVBQAAAAAAAAAAAAAAAAAAAABvC9oN+//7/yv/BADZAJYA0wATBI0B+wD//gsByP9DAUP/UP+Z/WT9aQCg/l0D0vxpDZ0BIAFTAl/+Qf8A700FDABJAST1AgUAAAAAAAAAAAAAAAAAAAAAcgsCDv3/"}};var{sin:Im,cos:$_,max:pf,min:tw,PI:Dm}=Math,df=Dm/180,mf={};for(let[i,t]of Object.entries(Cm)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);mf[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var Bm=44,ew={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function JA(i,t,e,n){let s=pf(0,tw(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*Bm,l=a+Bm,c=t.d,A=h=>(c[a+h]+(c[l+h]-c[a+h])*o)/4e3,f=n>0;for(let h=0;h<41;h++)i[h]=0;for(let h=0;h<11;h++)i[h]=A(h);for(let h=0;h<7;h++)i[(f?ce.L:ce.R)+h]=A(11+h),i[(f?ce.R:ce.L)+h]=A(18+h);for(let h=0;h<4;h++)i[(f?ce.AL:ce.AR)+h]=A(25+h),i[(f?ce.AR:ce.AL)+h]=A(29+h);if(!f)for(let h of[ce.px,ce.pyaw,ce.proll,ce.cyaw,ce.croll,ce.hyaw,ce.L,ce.R])i[h]=-i[h];return[A(41)*n,A(42),A(43)*n]}function Pm(i,t){let e=Dr(),n=JA(e,i,0,t),s=t>0?ce.R:ce.L,r=$_(n[2]),o=Im(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var Rm=Dr();function Lm(i,t,e){let n=JA(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Dt(-.4,-.12,t),r=JA(Rm,i.run,t,i.s);Tm(e,e,Rm,s),n[0]=ye(n[0],r[0]+i.ro[0],s),n[1]=ye(n[1],r[1]+i.ro[1],s),n[2]=ye(n[2],r[2],s)}return n}function Fm(i,t){let e=ew[i],n=mf[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&mf[e.run]},r=Dr(),o=JA(r,n,0,t),a=t>0?ce.R:ce.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*df-r[a+3],yaw:e.yaw*df-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*df-r[a+5]*.6,knee:e.knee},s.o=Pm(n,t),s.run&&(s.ro=Pm(s.run,t)),s}function Um(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?ce.R:ce.L,a=s>0?ce.L:ce.R,l=Dt(-.13,-.015,e)*(1-Dt(.05+(n.hold||0),.34+(n.hold||0),e)),c=Dt(-.075,-.005,e)*(1-Dt(0,.09,e)),A=Dt(-.13,-.015,e)*(1-Dt(.1,.46,e)),f=Dt(.01,.2,e)*(1-Dt(.34,.62,e));t[o+1]+=r.y*c+n.rise*f,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*l,t[o+5]=ye(t[o+5],n.roll*Dm/180,l),t[o+6]+=r.knee*Dt(-.16,-.02,e)*(1-Dt(.1,.36,e)),t[o]+=s*n.across*f,t[o+1]=pf(t[o+1],No*.95+pf(0,Im(t[o+3]))*.105),i.type==="outside"&&(t[ce.cyaw]+=s*.16*f,t[ce.proll]+=0),i.type==="chip"&&(t[ce.cpitch]-=.14*Dt(-.1,.02,e)*(1-Dt(.2,.5,e)),t[o+3]-=.5*Dt(0,.1,e)*(1-Dt(.3,.5,e)))}var{sin:_n,cos:ZA,abs:gf,min:oi,max:wn,PI:ts,atan2:nw,hypot:XT,sign:xf}=Math,Bs=I,vl=ze,iw=new Bs(1,0,0),zm=new Bs(0,1,0),sw=new Bs(0,0,1),rw=35*ts/180,gl=1.17,ri=Ir.names.map(i=>new Bs(...Ir.bones[i])),pl=Object.fromEntries(Ir.names.map((i,t)=>[i,t])),zo=No*gl,jA=new zt,Mn=i=>new vl().setFromAxisAngle(iw,i),Lr=i=>new vl().setFromAxisAngle(zm,i),es=i=>new vl().setFromAxisAngle(sw,i),ne=(i,t,e)=>new Bs(i,t,e);function KA(i,t){let e=i.clone().negate().normalize(),n=new Bs().crossVectors(e,t).normalize(),s=new Bs().crossVectors(n,e);return jA.makeBasis(n,e,s),new vl().setFromRotationMatrix(jA)}function ml(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),p=s(d);return g*p<=0?0:2*g*p/(g+p)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,l=i[n][1],c=i[n+1][1],A=r(n)*o,f=r(n+1)*o,h=a*a,u=h*a;return l*(2*u-3*h+1)+A*(u-2*h+a)+c*(3*h-2*u)+f*(u-h)}function Nm(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),l=(n+s)*.998,c=1;a>l&&(r&&(c=oi(r,a/l)),a=oi(a,l*c)),n*=c,s*=c,o.normalize();let A=(a*a+n*n-s*s)/(2*a),f=Math.sqrt(wn(0,n*n-A*A)),h=e.clone().addScaledVector(o,-e.dot(o));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(h,f),end:i.clone().addScaledVector(o,a),p:h}}function ow(i,t){let e=i.P,n=e.bones;i.keeperSet||(e.set(Dr(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,p,m,_)=>{n[g].position.copy(ri[g]).sub(ri[p]).applyQuaternion(m).add(n[p].position),n[g].quaternion.copy(_)};n[0].position.copy(t.hip).divideScalar(gl),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let l=n[2].position.clone().add(ne(0,.36,0).applyQuaternion(r)),c=t.look.clone().divideScalar(gl).sub(l).normalize(),A=ne(0,1,0).applyQuaternion(r).lerp(zm,.35).normalize(),f=new Bs().crossVectors(A,c).normalize(),h=new Bs().crossVectors(c,f);jA.makeBasis(f,h,c);let u=new vl().setFromRotationMatrix(jA),d=r.angleTo(u);d>1.05&&(u=r.clone().slerp(u,1.05/d)),t.nod&&u.multiply(Mn(t.nod)),a(3,2,r,r.clone().slerp(u,.45)),a(4,3,n[3].quaternion,u);for(let g of["L","R"]){let p=g==="L"?1:-1,m=pl["arm"+g],_=t.hands[g],x=ri[m].clone().sub(ri[2]).applyQuaternion(r).add(n[2].position),w=_.p.clone().divideScalar(gl),E=w.clone().sub(x).normalize(),S=Dt(.4,.52,w.distanceTo(x));x.addScaledVector(E,.045*S),w.addScaledVector(E,-.055);let v=Nm(x,w,_.pole,ri[pl["fore"+g]].distanceTo(ri[m]),ri[pl["hand"+g]].distanceTo(ri[pl["fore"+g]]),1.07),b=v.p.clone().negate(),F=es(-p*rw);n[m].position.copy(x),n[m].quaternion.copy(KA(v.mid.clone().sub(x),b)).multiply(F),n[m+1].position.copy(v.mid),n[m+1].quaternion.copy(KA(v.end.clone().sub(v.mid),b)).multiply(F),n[m+2].position.copy(v.end),n[m+2].quaternion.copy(n[m+1].quaternion),n[m+2].scale.setScalar(1.26);let P=t.feet[g],L=pl["thigh"+g],O=ri[L].clone().sub(ri[0]).applyQuaternion(s).add(n[0].position),V=Nm(O,P.p.clone().divideScalar(gl),P.pole,ri[L].distanceTo(ri[L+1]),ri[L+1].distanceTo(ri[L+2]));V.mid.y<.075&&(V.mid.y=.075),V.end.y<.06&&(V.end.y=.06),n[L].position.copy(O),n[L].quaternion.copy(KA(V.mid.clone().sub(O),V.p)),n[L+1].position.copy(V.mid);let T=KA(V.end.clone().sub(V.mid),V.p);n[L+1].quaternion.copy(T);let G=P.q.clone().slerp(T.clone().multiply(Mn(P.toe??.55)),P.free||0);n[L+2].position.copy(V.end),n[L+2].quaternion.copy(G),a(L+3,L+2,G,G),!P.free&&P.heel>0&&n[L+3].quaternion.multiply(Mn(-oi(P.heel,.7)))}}function th(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=_n(ts*Dn(o/.8)),l=Dt(.72,1,o),c=(1-Dt(0,.3,o))*(i.calm??1),A=n*4.4,f=_n(A)*c,h={feet:{},hands:{}},u=.24+.07*l+.05*r,d=.8-.075*l-.1*r+.012*ZA(A*2)*c;h.hip=ne(t+.045*f,d+.075*a,e-.1-.03*l);let g=.42+.1*l+.12*r;h.pq=es(-.035*f).multiply(Mn(.34+.08*l+.1*r)),h.cq=es(.03*f).multiply(Mn(g)),h.look=s||ne(t,1,e+9);for(let[p,m]of[["L",1],["R",-1]]){let _=wn(0,-m*f-.25)*.05*c,x=.16+.18*l+_*5;h.feet[p]={p:ne(t+m*(u+0),zo+_n(x)*.115+_+.06*a,e),q:Lr(m*.26).multiply(Mn(x)),heel:x,pole:ne(m*.32,0,1),free:0},h.hands[p]={p:ne(t+.03*f+m*(.33+.05*l),.8+.02*_n(A+m)*c-.03*l+.05*a,e+.42),pole:ne(m*.75,-.65,-.25)}}return h}var vf=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:ye(i.free||0,t.free||0,e),heel:ye(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function aw(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,l=xf(o.x-t)||1,c=s/r,A=wn(0,s-r),f=gf(o.x-t),h=wn(.16,oi(2.35,o.y)),u=l>0?"L":"R",d=l>0?"R":"L",g={feet:{},hands:{}},p=th({...i,hop:1,crouch:.25}),m=wn(.32,oi(1.62,nw(f-.12,h-.52))),_=.99,x=ne(o.x-l*_*_n(m),wn(.24,h-_*ZA(m)),o.z-.16),w=x.y,E=oi(.42,.1+.17*f),S=.72,v=gf(x.x-p.hip.x)*1.45/r,b=c<=0?0:c<S?1.0069*c*c:.522+1.707*(c-S),F=oi(.6,v*.17),P=ye(p.hip.x,x.x,oi(1,b))+l*F*(1-Math.exp(-A/.17)),L=p.hip.y,O=.185,V=c<1?ml([[0,L],[.3,oi(L,.66)-.03*(1-w)],[S,ye(.58,w,.6)],[1,w]],c):0,T=c<1?0:(w-ye(.58,w,.6))/(r*.28)*.16,G=w+T*A-4.9*A*A,H=(T+Math.sqrt(wn(0,T*T+19.6*wn(0,w-O))))/9.8;c>=1&&(V=A<H?wn(O,G):O+.035*_n(ts*Dn((A-H)/.22))*Dn(w-.2)),g.hip=ne(P,V,ye(p.hip.z,x.z,Dt(.05,1,c))+.05*Dt(0,.4,A));let z=Dt(0,H+.05,A),Z=Dt(H+.05,H+.55,A),R=1.5,k=m+(R-m)*z,Y=ml([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],c),it=ml([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],c),St=l*(.42*Dt(.05,.5,c)*(1-.45*Dt(.6,1,c))+.3*z),J=_n(ts*Dn(c))*0;g.pq=es(-l*(c<1?m*Y:ye(m,R+.03,z))).multiply(Lr(St*.8)).multiply(Mn(ye(.42,.1,Dt(.25,.9,c))+.1*z+.1*Z)),g.cq=es(-l*(c<1?m*it:ye(m*1.03,R-.1,z)-.16*Z)).multiply(Lr(St)).multiply(Mn(ye(.52,-.04,Dt(.25,.95,c))+.12*z+.16*Z));let lt=($e,...N)=>ne(...N).applyQuaternion($e).add(g.hip),mt=($e,...N)=>ne(...N).applyQuaternion($e),Ot=t+l*ye(.31,.31+E,Dt(0,.24,c)),yt=ml([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],c),Wt=_n(ts*Dn(c/.24))*.05,ke={p:ne(Ot+l*_n(yt)*.03,zo+_n(oi(yt,1.3))*.135+Wt,e+.04*Dt(0,.3,c)+(1-ZA(yt))*.1),q:Lr(l*ye(.26,.72,Dt(0,.24,c))).multiply(Mn(yt)),heel:yt,pole:ne(l*.75,.1,1),free:0},kt={p:lt(g.pq,l*.07,-.86+.05*Dn(A/.3)+.1*Z,-.13-.1*Z),q:g.pq.clone(),pole:mt(g.pq,l*.15,0,1),free:1,toe:.85};g.feet[u]=vf(ke,kt,Dt(.76,1.02,c));let he=ml([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],c),_e={p:ne(t-l*.31+l*.03*Dt(.3,.6,c),zo+_n(oi(he,1.3))*.135,e+(1-ZA(he))*.1),q:Lr(-l*.2+l*.35*Dt(.1,.5,c)).multiply(Mn(he)),heel:he,pole:ne(-l*.1+l*.35*Dt(.1,.5,c),.05,1),free:0},$t=Dt(.62,1.05,c)*(1-.55*Dt(H*.4,H+.12,A)),je={p:lt(g.pq,-l*(.13+.1*$t-.1*z),-.8+.4*$t+.12*Z,-.1+.24*$t+.16*z),q:g.pq.clone(),pole:mt(g.pq,-l*(.55-.35*z),.35,1),free:1,toe:.75};g.feet[d]=vf(_e,je,Dt(.5,.86,c));let Ge=Dt(.22,.97,c),bn=Dt(.3,1,c),Be=_n(ts*Dn(c/.42))*.1,Ai=mt(g.pq,1,0,0),Ve=lt(g.cq,0,_,.16),Sn=c<1?o.clone().add(ne(g.hip.x-x.x,g.hip.y-x.y,g.hip.z-x.z).multiplyScalar(1-Dt(.75,1,c))):Ve.clone(),qn=Dt(0,.12,A);c>=1&&Sn.copy(o).add(ne(g.hip.x-x.x,g.hip.y-x.y,0)).lerp(Ve,qn);for(let[$e,N,Nn]of[[u,l,Ge],[d,-l,bn]]){let Ee=p.hands[$e].p.clone().sub(p.hip).applyQuaternion(es(-l*m*it*.7)).add(g.hip);Ee.y-=Be,Ee.z-=Be*.4;let xe=Sn.clone().addScaledVector(Ai,N*.095).addScaledVector(mt(g.cq,0,1,0),N===l?.02:-.02);if(i.held)xe.copy(Sn).addScaledVector(Ai,N*.12).lerp(lt(g.cq,N*.12,.34,.36),Dt(.03,.4,A));else{let dt=lt(g.cq,N*.1,N===l?.88:.8,N===l?.2:.3);dt.y=wn(N===l?.1:.13,dt.y),xe.lerp(dt,Z)}xe.y=wn(.105,xe.y),g.hands[$e]={p:Ee.lerp(xe,Nn).addScaledVector(mt(g.cq,-N*.25*(N===l?0:1),.25,1),.24*_n(ts*Nn)),pole:ne(N*.6,-.6,-.35).lerp(mt(g.cq,N*.55,-.2,-.75),Ge)}}return g.look=c<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(ne(g.hip.x,1,e+8),Dt(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*Z:0,c>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function lw(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,l=th({...i,hop:1,crouch:.1}),c=Dt(.15,1,a),A=wn(.14,oi(2.6,r.y)),f=wn(-.9,oi(.9,r.x-t)),h=xf(f)||1,u=1-Dt(.35,.95,A),d=Dt(1.45,2,A),g={feet:{},hands:{}},p=wn(0,r.z-e-.5)*.85*c,m=i.held?0:Dt(.35,.9,n-s),_=Dt(.05,.8,a)*f*.72,x=d*wn(0,A-1.86)*_n(ts*Dn((n-s*.45)/(s*1.1+.12))),w=_n(ts*Dn(a/.55))*.07*d;g.hip=ne(l.hip.x+_,ye(ye(l.hip.y,.88,d*c),.47,u*c)-w+x,l.hip.z+.08*u*c+.06*d*c+p);let E=-f*.22*c;g.pq=es(E*.6).multiply(Mn(ye(ye(.42,.12,d*c),.55,u*c))),g.cq=es(E).multiply(Mn(ye(ye(.52,-.05,d*c),1.02,u*c)));for(let[S,v]of[["L",1],["R",-1]]){let b=v===h,F=b?Dt(.02,.34,a):Dt(.34,.72,a),P=_n(ts*Dn(b?a/.34:(a-.34)/.38))*.05,L=u*c*(b?0:1),O=ye(.34,.15,c)+.9*L+.8*d*Dn(x*6),V=d*Dn(x*5)*(b?1:0);g.feet[S]={p:ne(t+v*ye(.31,.23,c)+_*F,zo+_n(oi(O,1.3))*.13+P+x+.22*V,e-.34*L+.08*V+p),q:Lr(v*.24).multiply(Mn(O)),heel:O,pole:ne(v*ye(.32,.5,u*c),-.6*L,1),free:Dn(x*6)*.8,toe:.6};let T=(...z)=>ne(...z).applyQuaternion(g.cq).add(g.hip),G=g.hip.clone().add(ne(v*.31,.02,.5)),H=ne(r.x+v*(i.held?.12:.1),A,r.z-.02);H.y=wn(.11,H.y),i.held&&H.lerp(T(v*.12,.34,.36),Dt(.03,.35,n-s)),g.hands[S]={p:l.hands[S].p.clone().add(ne(_,0,0)).lerp(H,c).lerp(G,m),pole:ne(v*ye(.7,.45,d),-.65,-.25)}}return g.look=i.held?ne(g.hip.x,1,e+8):i.ball?ne(i.ball.x,i.ball.y,wn(i.ball.z,e+1.1)):r.clone(),g}function $A(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:ye(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=vf(i.feet[s],t.feet[s],e);return n}function cw(i,t,e){let n=xf(t.go?.G.x-t.x)||1,s=i.hip,r=ye(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:ne(r-n*.12,.45,o),pq:es(-n*.42).multiply(Mn(.62)),cq:es(-n*.34).multiply(Mn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[l,c]of[["L",1],["R",-1]]){let A=c===n;a.hands[l]={p:ne(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:ne(c*.6,.2,-.4)},a.feet[l]=A?{p:ne(r-n*.1,zo+.1,o-.42),q:Mn(1.2),heel:1.2,pole:ne(n*.4,-.5,1),free:0}:{p:ne(r-n*.42,zo,o+.02),q:Lr(-n*.3).multiply(Mn(.1)),heel:.1,pole:ne(-n*.5,.2,1),free:0}}return $A($A(i,a,Dt(0,.52,e)),th({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Dt(.44,1,e))}function Om(i,t){let e=t.q===void 0?0:t.q<0?Dn((t.q+.3)/.3):1,n={...t,hop:e},s=th(n);if(t.go&&t.go.t>0){let a={...t,...t.go},l=gf(a.G.x-t.x),c=t.go.dive??l>(a.G.y<.6?.55:.72)?aw(a):lw(a);s=$A(s,c,Dt(0,.07,a.t)),t.up>0&&(s=cw(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Dt(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=$A(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,l]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(ne(1,0,0).applyQuaternion(s.cq),l*.1),t.grab.w);ow(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(ne(0,0,.05).applyQuaternion(s.cq))}var{ss:ai,mix:eh,angle:km}=ul,{sin:nh,cos:Gm,max:yf,min:Oo,PI:ko,exp:Aw,atan2:hw}=Math,li={scene:null},Hm=new I(0,1,0),sr=class{constructor(t){this.pl=new VA(t),li.scene.add(this.pl.group),this.pose=ti(),this.t=ti(),this.b=ti(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=Gm(t.yaw),a=nh(t.yaw),l=t.vx*a+t.vz*o,c=t.vx*o-t.vz*a,A=yf(r,.01);t.ph=(t.ph+sf(r)*e*(r>.15?1:0))%1;let f=null,h=0,u=ai(.25,1.1,r),d=t.gk?1:li.sim&&li.sim.ball.owner&&li.sim.ball.owner.team!==t.team?.35:.08;vi(n,this.time,t.id,d*(t.gk?.9:.8)),u>0&&(nf(this.b,r,c/A,l/A,t.ph,{low:t.gk?.8:0}),Ts(n,n,this.b,u)),n[B.croll]-=t.lean*.2*u,n[B.proll]-=t.lean*.13*u,n[B.px]+=t.lean*.05*u;let g=30;if(!s&&li.sim){let x=li.sim.ball,w=km(t.yaw,hw(x.x-t.x,x.z-t.z));n[B.hyaw]+=yf(-1,Oo(1,w))*.7,x.owner===t&&(n[B.hpitch]+=.16*u)}if(s)switch(s.type){case"strike":{let x=$i[s.style],w=hl[s.style],E=s.t<x?(s.t-x)*1.25:s.t-x,S=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=Fm({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=li.sim.spot(t,s));let v=this.K,b=Lm(v,E,this.b),F=b[0]-v.s*v.W.side,P=b[1]+v.W.fwd-.02,L=Gm(S),O=nh(S);Um(v,this.b,E),h=ai(0,Oo(.1,x*.55),s.t)*(1-ai(w-.24,w,s.t)),Ts(n,n,this.b,h),f=[this.hit[0]+L*F+O*P,this.hit[1]-O*F+L*P,S+b[2]],g=90;break}case"trap":WA(n,{foot:-1,bx:-.05,bz:.34},.15),n[B.hpitch]+=.18,g=40;break;case"head":{let x=Oo(1,s.t/s.len),w=Math.sin(ko*x);n[B.py]+=.34*w,n[B.cpitch]+=(x<.42?-.34*ai(0,.4,x):-.34+.95*ai(.42,.58,x))*(1-ai(.75,1,x)),n[B.AL]+=.9*w,n[B.AR]+=.9*w,g=50;break}case"poke":WA(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":Ts(n,n,cf(this.b,s,s.t),1),g=40;break;case"stumble":Af(n,s.t);break;case"dive":of(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":af(n,ai(0,.12,s.t));break;case"throw":Ts(n,n,lf(this.b,s.t),ai(0,.08,s.t)),g=45;break;case"step":hf(n,s.t,s.side),g=50;break;case"spin":n[B.cpitch]+=.12,n[B.py]-=.05,n[B.AL+1]+=.6,n[B.AR+1]+=.6;break;case"look":n[B.hyaw]+=1.05*nh(s.t/s.len*ko*2),n[B.cyaw!==void 0?B.cyaw:B.hyaw]+=.12*nh(s.t/s.len*ko*2);break;case"call":{let x=ai(0,.18,s.t)*(1-ai(s.len-.2,s.len,s.t));n[B.AR]=eh(n[B.AR],2.7,x),n[B.AR+3]=eh(n[B.AR+3],.25,x),g=45;break}case"cheer":uf(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}Ts(this.pose,this.pose,n,1-Aw(-e*g));let p=this.pl.mat.userData.u,m=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&s.type==="strike"?.1:.22;p.smile.value+=(m-p.smile.value)*Oo(1,e*8),p.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-p.brow.value)*Oo(1,e*10),this.pl.face(0,e);let _=this.at;_[0]=t.x,_[1]=t.z,_[2]=t.yaw,f&&(_[0]=eh(t.x,f[0],h),_[1]=eh(t.z,f[1],h),_[2]=t.yaw+km(t.yaw,f[2])*h),this.pl.set(this.pose,_[0],_[1],_[2]),t.gk&&this.save(t,e)}save(t,e){let n=li.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,l=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=yf(0,Oo(1,this.kw+e*(o?13:-7))),o){let c=t.team?-1:1,A=-c*st,f=(x,w,E)=>new I(x*c*l,w*l,(E-A)*c*l),h=li.sim.ball,u={x:(s?s.x0:t.x)*c*l,z:((s?s.z0:t.z)-A)*c*l,time:this.time,q:s?1:n.t-n.dive.at,ball:f(h.x,h.y,h.z)};if(s){let x=f(...s.G);u.go={t:s.t,D:s.D,G:x},s.saved&&li.sim.ball.shot&&(u.grab={p:u.ball.clone().setZ(x.z),w:ai(s.D-.1,s.D,s.t)*(1-ai(s.D+.02,s.D+.12,s.t))}),u.up=ai(1.02,1.72,s.t),u.upX=t.x*c*l,u.upZ=u.z}let d=a.map(x=>[x.position.clone(),x.quaternion.clone()]),g=this.pl.group,p=this.pl.tilt;g.updateMatrix(),p.updateMatrix();let m=new zt().makeRotationY(t.team?ko:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(p.matrix),_=new ze().setFromAxisAngle(Hm,-(t.team?ko:0)).multiply(g.quaternion).multiply(p.quaternion);Om(this.H,u),this.solved=a.map(x=>[x.position.clone(),x.quaternion.clone()]),this.frame=[0,A,t.team?ko:0],this.mixBones(d,m,_)}else if(this.kw>0&&this.solved){let c=a.map(p=>[p.position.clone(),p.quaternion.clone()]),A=this.pl.group,f=this.pl.tilt;A.updateMatrix(),f.updateMatrix();let[h,u,d]=this.frame,g=new zt().makeRotationY(d).setPosition(h,0,u).invert().multiply(A.matrix).multiply(f.matrix);this.mixBones(c,g,new ze().setFromAxisAngle(Hm,-d).multiply(A.quaternion).multiply(f.quaternion))}}mixBones(t,e,n){let s=ai(0,1,this.kw),[r,o,a]=this.frame,l=this.pl.group;l.position.set(r,0,o),l.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((c,A)=>{let f=t[A][1].premultiply(n);c.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/l.scale.x)).lerp(this.solved[A][0],s),c.quaternion.copy(f).slerp(this.solved[A][1],s)})}dispose(){li.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var Cf={};ad(Cf,{BARS:()=>bf,BPM:()=>Xm,crowd:()=>oh,music:()=>Ho,note:()=>fw,pause:()=>Sf,renderTune:()=>Ym,setMusic:()=>ah,setSound:()=>rh,sfx:()=>Ef,unlock:()=>sh});var Te=null,rr,Go,Fr,Vm=!0,ih,xl,wf,Qm,Wm=!0,Mf="menu";var Ur=()=>Te.currentTime;function sh(){if(!Te){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Te=new i}catch{return}rr=Te.createGain(),rr.gain.value=Vm?.8:0;let t=Te.createDynamicsCompressor();rr.connect(t),t.connect(Te.destination),ih=Te.createBuffer(1,Te.sampleRate*3,Te.sampleRate);let e=ih.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=Te.createBufferSource();s.buffer=ih,s.loop=!0,Fr=Te.createBiquadFilter(),Fr.type="bandpass",Fr.frequency.value=620,Fr.Q.value=.6,Go=Te.createGain(),Go.gain.value=.05,s.connect(Fr),Fr.connect(Go),Go.connect(rr),s.start(),xl=Te.createGain(),xl.gain.value=0,xl.connect(t),uw()}Te.state==="suspended"&&Te.resume().catch(()=>{})}function rh(i){Vm=i,rr&&rr.gain.setTargetAtTime(i?.8:0,Ur(),.03)}function Sf(i){Te&&(i?Te.suspend():Te.resume()).catch(()=>{})}function oh(i){Go&&(Go.gain.setTargetAtTime(.035+i*.26,Ur(),.25),Fr.frequency.setTargetAtTime(560+i*500,Ur(),.3))}function dn(i,t,e,n=1,s="bandpass",r,o=0){if(!Te)return;let a=Te.createBufferSource(),l=Te.createBiquadFilter(),c=Te.createGain(),A=Ur()+o;a.buffer=ih,l.type=s,l.frequency.setValueAtTime(e,A),r&&l.frequency.exponentialRampToValueAtTime(r,A+i),l.Q.value=n,c.gain.setValueAtTime(0,A),c.gain.linearRampToValueAtTime(t,A+.004),c.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(l),l.connect(c),c.connect(rr),a.start(A,Math.random()*2),a.stop(A+i+.02)}function Ze(i,t,e,n="sine",s,r=0){if(!Te)return;let o=Te.createOscillator(),a=Te.createGain(),l=Ur()+r;o.type=n,o.frequency.setValueAtTime(i,l),s&&o.frequency.exponentialRampToValueAtTime(s,l+t),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(e,l+.005),a.gain.exponentialRampToValueAtTime(8e-4,l+t),o.connect(a),a.connect(rr),o.start(l),o.stop(l+t+.02)}var Ef={step(i){dn(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)dn(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){[[392,0],[392,.29],[523,.58],[440,.87],[392,1.16]].forEach(([i,t])=>{for(let e of[.99,1,1.012])Ze(i*.5*e,.27,.05,"sawtooth",i*.5*e*.985,t);dn(.24,.1,i*1.6,2,"bandpass",i*1.5,t)})},call(){Ze(610,.09,.1,"triangle",760),Ze(760,.12,.1,"triangle",700,.09)},kick(i=.7){Ze(150,.13,.75*i+.2,"sine",48),dn(.06,.5*i+.15,1900,.8)},pass(){Ze(170,.08,.4,"sine",70),dn(.04,.25,1500)},tap(){Ze(190,.05,.13,"sine",110)},bounce(i=4){Ze(125,.09,Math.min(.4,i*.06),"sine",60),dn(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);Ze(92,.16,t,"triangle",58),dn(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);dn(.5,t,3600,3),dn(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){Ze(830,.7,.4,"triangle"),Ze(1370,.5,.22),dn(.05,.5,2500)},net(){dn(.42,.5,2600,.7,"bandpass",900)},save(){dn(.1,.6,700,.8),Ze(210,.1,.4,"sine",90)},tackle(){dn(.22,.32,1200,.6,"bandpass",500)},skill(){dn(.18,.2,1800,1.2,"bandpass",4200)},dive(){dn(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)Ze(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),Ze(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){dn(2.8,.75,760,.5,"bandpass",620),dn(2.2,.35,1500,.7,"bandpass",1100,.1),[523,659,784,1047].forEach((i,t)=>Ze(i,.3,.2,"triangle",i,.09*t))},ooh(){dn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>Ze(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>Ze(i,.35,.16,"triangle",i,.18*t))},ui(){Ze(620,.06,.16,"triangle",900)},tick(){Ze(1100,.05,.14,"square")}},Xm=104,bf=8;async function Ym(i=32e3){let t=60/Xm,e=t*4*bf,n=window.OfflineAudioContext||window.webkitOfflineAudioContext,s=[],r=o=>440*2**((o-69)/12);for(let o=0;o<2;o++){let l=new n(1,Math.ceil((e+1.2)*i),i),c=l.createGain();c.connect(l.destination);let A=l.createBuffer(1,i,i),f=A.getChannelData(0),h=9;for(let T=0;T<f.length;T++)h=h*16807%2147483647,f[T]=h/10737418235e-1-1;let u=(T,G,H,z)=>{let Z=l.createGain();return Z.gain.setValueAtTime(0,T),Z.gain.linearRampToValueAtTime(z,T+G),Z.gain.exponentialRampToValueAtTime(6e-4,T+G+H),Z.connect(c),Z},d=(T,G,H,z,Z,R=.7)=>{let k=l.createBufferSource();k.buffer=A,k.loop=!0;let Y=l.createBiquadFilter();Y.type=Z,Y.frequency.value=z,Y.Q.value=R,k.connect(Y),Y.connect(u(T,.002,G,H)),k.start(T,T*7.3%1),k.stop(T+G+.05)},g=(T,G,H,z,Z,R={})=>{let k=l.createOscillator();k.type=Z,k.frequency.setValueAtTime(R.from||G,T),R.from&&k.frequency.exponentialRampToValueAtTime(G,T+(R.glide||.04)),k.detune.value=R.det||0;let Y=k;if(R.lp){let it=l.createBiquadFilter();it.type="lowpass",it.frequency.setValueAtTime(R.lp,T),it.frequency.exponentialRampToValueAtTime(R.lp2||R.lp*.4,T+H),it.Q.value=R.q||2,k.connect(it),Y=it}Y.connect(u(T,R.a||.006,H,z)),k.start(T),k.stop(T+H+.1)},p=t/4,m=T=>T*p+(T%2?p*.16:0),_=[45,41,48,43],x=[[60,64,67,69],[60,64,65,69],[60,64,67,72],[59,62,67,71]],w=[[0,76],[3,79],[6,81],[8,79],[11,76],[14,74]],E=[[0,72],[3,76],[6,77],[8,76],[10,72],[12,69]],S=[[0,79],[3,79],[6,76],[8,72],[11,74],[14,76]],v=[[0,74],[3,71],[6,74],[8,79],[10,78],[12,79]];for(let T=0;T<bf;T++){let G=T*t*4,H=T%4;if(o===0){for(let z of T%2?[0,3,7,10]:[0,6,10])g(G+m(z),46,.24,.95,"sine",{from:165,glide:.07}),d(G+m(z),.02,.22,3200,"highpass");for(let z of[4,12])d(G+m(z),.15,.5,1900,"bandpass",.6),d(G+m(z)+.012,.1,.34,1300,"bandpass",.9),g(G+m(z),185,.09,.32,"triangle",{from:290});if(T===7)for(let z of[13,14,15])d(G+m(z),.08,.22+.08*(z-13),1700,"bandpass",.7);for(let z=0;z<16;z++)(z%2===0||T%4===3&&z>10)&&d(G+m(z),z%8===6?.16:.035,z%4===2?.17:.1,8200,"highpass");for(let z=1;z<16;z+=2)d(G+m(z),.03,.055,5200,"bandpass",2);for(let[z,Z,R]of[[0,.26,0],[3,.13,0],[6,.2,12],[8,.16,0],[10,.16,7],[14,.14,H===3?-1:3]]){let k=r(_[H]-12+R);g(G+m(z),k,Z+.08,.5,"sine"),g(G+m(z),k*2,Z,.15,"sawtooth",{lp:900,lp2:220,q:5})}}else{for(let Z of[2,5,10,13])x[H].forEach((R,k)=>{g(G+m(Z),r(R),.15,.055,"sawtooth",{lp:2600,lp2:700,det:k%2?7:-7}),g(G+m(Z),r(R),.11,.045,"square",{lp:1800,lp2:600})});let z=[w,E,S,v][H];if(T<4||T%2===0||T===7)for(let[Z,R]of z)g(G+m(Z),r(R),.24,.15,"triangle"),g(G+m(Z),r(R),.16,.05,"square",{lp:3e3,lp2:900}),g(G+m(Z)+p*3,r(R),.16,.035,"triangle");if(T>=4)for(let Z of[0,4,8,12])g(G+m(Z),r(x[H][Z/4%4]+12),.3,.05,"sine")}}let b=await l.startRendering(),F=Math.round(e*i),P=b.getChannelData(0),L=new Float32Array(F);for(let T=0;T<P.length;T++)L[T%F]+=P[T];let O=0;for(let T of L)O=Math.max(O,Math.abs(T));let V=.89/O;for(let T=0;T<F;T++)L[T]=L[T]*V;s.push(L)}return{rate:i,parts:s}}var _f=!1;async function uw(){if(!_f){_f=!0;try{let i=await Ym(),t=Ur()+.08,e=n=>{let s=Te.createBuffer(1,n.length,i.rate);s.copyToChannel(n,0);let r=Te.createBufferSource();r.buffer=s,r.loop=!0;let o=Te.createGain();return o.gain.value=0,r.connect(o),o.connect(xl),r.start(t),o};wf=e(i.parts[0]),Qm=e(i.parts[1]),Tf()}catch{_f=!1}}}function Tf(){if(!wf)return;let i={menu:[.3,.3],play:[.21,.1],hot:[.3,.22],goal:[.3,.32],end:[.24,.26]}[Mf]||[.2,.1],t=Ur();xl.gain.setTargetAtTime(Wm?1:0,t,.08),wf.gain.setTargetAtTime(i[0],t,.35),Qm.gain.setTargetAtTime(i[1],t,.35)}function Ho(i){i!==Mf&&(Mf=i,Tf())}function ah(i){Wm=i,Tf()}var fw=i=>{let t=[392,494,587,784][i];Ze(t,.32,.22,"triangle",t,0),Ze(t*2,.2,.06,"sine",t*2,0)};var lh=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Bf=null,Pf=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Jm=()=>"kickademy.hero."+Pf(),qm={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},dw=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+Pf())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function pw(i){let t=If(i),e=dw(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in qm.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:qm[t][s])+(o>0?Math.min(2,o):0))}return n}function Rf(i){let t=pw(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var If=(i="kian")=>{let t=Bf;try{t=localStorage.getItem(Jm())||Bf}catch{}return lh.some(e=>e.id===t)?t:i},Km=i=>{if(lh.some(t=>t.id===i)){Bf=i;try{localStorage.setItem(Jm(),i),localStorage.setItem("kickademy.heroNew."+Pf(),"1")}catch{}}},yl=i=>{let t=If(i);return lh.find(e=>e.id===t)},mw='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.25;object-position:50% 30%}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}';function Zm(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=mw,document.head.append(n)}let e=If(i);return`<div class="heroes" role="group" aria-label="Choose your player">${lh.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div>`}var{ss:dC,sat:bl,mix:Xn,angle:gw}=ul,{sin:Yn,cos:ar,abs:Ml,min:yi,max:is,PI:lr,hypot:Ls,atan2:ag,exp:uh}=Math,Yt=i=>document.querySelector(i),yh=location.hash.includes("test"),Ae=Ef,lg="kickademy.street3v3."+(window.name||"me"),Ht={open:1,stars:{},wins:0,skin:1,hair:0,hairColor:0,kit:0,number:10,name:"",sound:!0,music:!0,level:0};try{Ht={...Ht,...JSON.parse(localStorage.getItem(lg)||"{}")}}catch{}var Nr=()=>{try{localStorage.setItem(lg,JSON.stringify(Ht))}catch{}},kr=null,ph="";window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(kr=i.ports[0],kr.onmessage=t=>{let e=t.data;if(e&&e.type==="points"&&typeof e.text=="string"){ph=e.text;let n=Yt("#board");n&&(n.textContent=e.text)}},_h(nt?"Match":"Menu"))});var _h=i=>{try{kr&&kr.postMessage({type:"where",place:i})}catch{}},vw=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],xw=["short","side","curly","flat","tail","none"],yw=["#17100c","#3a2215","#7a4522","#c98a3a","#e8c56a","#b03a24","#2f6fe0"],Sl=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#ffffff",b:"#ff3d8b",shorts:"#ff3d8b",socks:"#ffffff",style:"hoops",ink:"#1b1f3a",outline:"#ffffff"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"}],cg=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e","#ff3b3b"],Hf=[{a:"#8a93a6",b:"#ffffff",shorts:"#3a4152",socks:"#8a93a6",style:"half"},{a:"#ff8a1f",b:"#2a1608",shorts:"#2a1608",socks:"#ff8a1f",style:"stripes"},{a:"#4a2bd0",b:"#c9b8ff",shorts:"#1d0f5c",socks:"#c9b8ff",style:"chev"},{a:"#ffe11a",b:"#101114",shorts:"#101114",socks:"#ffe11a",style:"bolt",ink:"#101114",outline:"#ffffff"},{a:"#15161c",b:"#e6b53c",shorts:"#15161c",socks:"#15161c",style:"sash",ink:"#ffe9a8"}],Ag=[["Zee","Mia","Omid","Sam"],["Kai","Rex","Lou","Bo"],["Tom","Milo","Sky","Jax"],["Luna","Ash","Nox","Ray"],["Volt","Dash","Zap","Amp"],["King","Ace","Duke","Rio"]],_w=[[4,"curly",0,0],[1,"tail",5,1],[2,"side",0,0],[3,"short",1,0]],ww=[[1,"short",3,0],[5,"flat",0,0],[3,"tail",0,1],[2,"curly",1,0]],Gr=xw[Ht.hair]==="tail"?"ruby":"kian",wl=()=>({...yl(Gr).look,...Sl[Ht.kit],boots:cg[Ht.kit],number:Ht.number,name:Ht.name||yl(Gr).name,band:Mw(),scale:1}),Mw=()=>yl(Gr).look.hair==="tail"?Sl[Ht.kit].b:null;function bw(i,t,e){let n=t===3,s=i?Hf[e]:Sl[Ht.kit];if(!i&&t===1)return wl();let r=(i?ww:_w)[i?(t+e)%4:t],o=n?{a:i?"#c93a7b":"#22c7b8",b:"#10142e",shorts:"#10142e",socks:i?"#c93a7b":"#22c7b8",style:"plain"}:s;return{skin:vw[r[0]],hair:r[1],hairColor:yw[r[2]],girl:r[3],...o,boots:cg[(t*3+e+i)%8],band:r[1]==="tail"?s.b:null,gloves:n?"#ffffff":null,sleeves:n,number:n?1:[4,10,7][t]+(i?1:0),name:Ag[i?e+1:0][t],scale:i?1+.012*e:.99+.02*(t%2)}}var Sw=Yt("#c"),rs=new EA({canvas:Sw,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:yh});rs.toneMapping=br;rs.toneMappingExposure=1;rs.shadowMap.enabled=!0;rs.shadowMap.type=wr;var Ln=new mo;Ln.fog=new xa("#8a4f78",45,140);var ci=new kn(50,1,.1,260),Vf=[{pr:1.75,bloom:1},{pr:1.35,bloom:1},{pr:1.2,bloom:0},{pr:.95,bloom:0},{pr:.75,bloom:0}],ss=yh?0:(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4?2:0,Is,jm,ln,Oe,wi,Hr,cn=[],nt=null,Zt=null,fe="load",Yo=!1,Wo,ns,cr,xi,Pi,mh;function Ew(){let i=new mo,t=new ve(new Yi(10,24,16),new Le({side:en,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:qA+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(t);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let o=new ve(new Pn(2.4,1.1),new Je({color:new bt(14,13,11.5),side:Rn}));o.position.set(s,5.2,r),o.lookAt(0,0,0),i.add(o)}let e=new Bo(rs),n=e.fromScene(i,.02).texture;return e.dispose(),n}function gh(){let i=innerWidth,t=innerHeight,e=Vf[ss];rs.setPixelRatio(yi(devicePixelRatio||1,e.pr)),rs.setSize(i,t,!1),Is&&(Is.setPixelRatio(yi(devicePixelRatio||1,e.pr)),Is.setSize(i,t)),ci.aspect=i/t,ci.updateProjectionMatrix(),ln&&ln.crowdShare(ss<2?1:ss<4?.6:.4);for(let s of cn)s.pl.detail(ss<2);let n=ss<3?2048:1024;ln&&ln.key.shadow.mapSize.x!==n&&(ln.key.shadow.mapSize.set(n,n),ln.key.shadow.map&&(ln.key.shadow.map.dispose(),ln.key.shadow.map=null))}function hg(){Vf[ss].bloom&&Is?Is.render():rs.render(Ln,ci)}async function Tw(){let[i]=await Promise.all([fetch("player.bin?v=2").then(r=>r.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);dm(i),Ln.environment=Ew(),Ln.environmentIntensity=.62,ln=_m(Ln,{crowd:150}),Oe=wm(Kt),Ln.add(Oe),wi=Mm(),Ln.add(wi),Hr=bm(),Ln.add(Hr);let t=(r,o,a,l=1)=>{let c=new ve(new yo(r,o,40).rotateX(-lr/2),new Je({color:a,transparent:!0,opacity:l,depthWrite:!1}));return c.renderOrder=2,c.visible=!1,Ln.add(c),c};Wo=t(.36,.46,"#d6ff3a"),ns=t(.3,.36,"#ffffff",.55),cr=new ve(new Ba(.12,.2,4).rotateX(lr),new Je({color:"#d6ff3a"})),cr.visible=!1,Ln.add(cr),xi=new Vs(new Yi(.05,10,8),new Je({color:"#fff",transparent:!0,opacity:.95}),23),xi.frustumCulled=!1,xi.visible=!1,Ln.add(xi),Pi=new Jn;let e=new Je({color:"#ffd23f",side:Rn,transparent:!0,depthTest:!1});Pi.add(new ve(new yo(.21,.27,32),e),new ve(new yr(.055,16),e)),Pi.visible=!1,Pi.renderOrder=8,Pi.children.forEach(r=>r.renderOrder=8),Ln.add(Pi);let n=new ps(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let r=n.image.getContext("2d"),o=r.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(5,8,30,.75)"),o.addColorStop(1,"rgba(5,8,30,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),n.needsUpdate=!0}mh=Array.from({length:17},()=>{let r=new ve(new Pn(1,1).rotateX(-lr/2),new Je({map:n,transparent:!0,depthWrite:!1}));return r.renderOrder=1,r.visible=!1,Ln.add(r),r});let s=new Qe(4,4,{type:nn,samples:4});Is=new RA(rs,s),Is.addPass(new IA(Ln,ci)),jm=new Io(new xt(256,256),.34,.55,.92),Is.addPass(jm),Is.addPass(new DA),gh(),addEventListener("resize",gh),rh(Ht.sound),ah(Ht.music),qf(),Yt("#load").remove(),yh||requestAnimationFrame(xg)}li.scene=Ln;Object.defineProperty(li,"sim",{get:()=>nt});function ug(){for(let i of cn)i.dispose();cn=[],Zt&&(Zt.dispose(),Zt=null)}var pn={p:new I(0,6,-14),t:new I,f:50,shake:0},He=new I,Un=new I,Qf=new I,Ds=!0;function zr(i,t){let e=Ds?1:1-uh(-i*(t.k||4.5));pn.p.lerp(t.p,e),pn.t.lerp(t.t,Ds?1:1-uh(-i*(t.kt||t.k||6))),pn.f+=(t.f-pn.f)*e,Ds=!1,pn.shake*=uh(-i*7),ci.position.copy(pn.p),pn.shake>.002&&ci.position.add(Qf.set((Math.random()-.5)*pn.shake,(Math.random()-.5)*pn.shake,0)),ci.lookAt(pn.t),Ml(ci.fov-pn.f)>.01&&(ci.fov=pn.f,ci.updateProjectionMatrix())}var Hi=()=>innerWidth/innerHeight<.8;function $m(){let i=nt.ball,t=nt.p[nt.ctl],e=Xn(i.x,t.x,.35),n=Xn(i.z,t.z,.35)+i.vz*.1;return Hi()?(He.set(e*.82,7.3,is(-st-5.4,n-6.9)),Un.set(e*.8,.3,n+2.3),{p:He,t:Un,f:58,k:4.2}):(He.set(e*.62,6,is(-st-5,n-8.6)),Un.set(e*.72,.4,n+2.6),{p:He,t:Un,f:43,k:4.2})}function tg(i,t){let e=ag(t*.5-i.x,st-i.z),n=Yn(e),s=ar(e),r=Ls(i.x,st-i.z),o=Hi(),a=Ct.sideX;return He.set(i.x-n*(o?3.3:3)+s*a*.85,o?1.75:1.45,i.z-s*(o?3.3:3)-n*a*.85),Un.set(Xn(i.x+n*2,t*.35,.6),o?.5:.75,Xn(i.z,st,.6)),{p:He,t:Un,f:o?56:44,k:9}}var mn={mx:0,mz:0,aim:!1},Ct={on:!1,t:0,dx:0,dy:0,tx:0,ty:.5,pow:.35,sideX:1},an={},fh=1,Vo=null,fg=!1;function Cw(){let i=nt.p[nt.ctl];if(nt.phase!=="play"||nt.ball.owner!==i||nt.busy(i))return!1;let t=nt.p[7];return Ct.on=!0,Ct.t=0,Ct.dx=Ct.dy=0,Ct.base=Ml(mn.mx)>.35?Math.sign(mn.mx)*1.25:(t.x>i.x*.25?-1:1)*1.05,Ct.sideX=i.x>0?1:-1,!0}function dg(){Ct.tx=xm(Ct.base,Ct.dx),Ct.ty=is(.14,yi(2.7,.55-Ct.dy/62)),Ct.pow=yi(1,.3+Ct.t*.95),Ml(Ct.tx)>be-.22&&Ml(Ct.tx)<be+.25&&(Ct.tx=Math.sign(Ct.tx)*(be-.24)),Ct.ty>Se-.24&&Ct.ty<Se+.22&&(Ct.ty=Se-.26)}function vh(i=!0){if(!Ct.on)return;let t=Ct.t<.16;dg(),Ct.on=!1;let e=nt.p[nt.ctl];i&&(t&&(Ct.tx=Math.sign(Ct.base)*1.62,Ct.ty=.35+Math.random()*.7,Ct.pow=.78),nt.shoot(e,Ct.tx,Ct.ty,Ct.pow))}var Jo=()=>nt&&nt.ball.owner===nt.p[nt.ctl];function Bw(){let i=Yt("#stick"),t=Yt("#knob");for(let l of["pointerdown","pointerup","touchend","keydown"])addEventListener(l,()=>sh(),{passive:!0});Yt("#pad").addEventListener("pointerdown",l=>{Vo===null&&(l.preventDefault(),Vo=l.pointerId,Yt("#pad").setPointerCapture(Vo),i.style.left=l.clientX+"px",i.style.top=l.clientY+"px",i.dataset.x=l.clientX,i.dataset.y=l.clientY,i.classList.add("on"))}),Yt("#pad").addEventListener("pointermove",l=>{if(l.pointerId!==Vo)return;let c=l.clientX-i.dataset.x,A=l.clientY-i.dataset.y,f=Ls(c,A),h=52;f>h&&(c*=h/f,A*=h/f),t.style.transform=`translate(${c}px,${A}px)`;let u=f<8?0:1;mn.jx=c/h*u,mn.jy=A/h*u});let e=l=>{l.pointerId===Vo&&(Vo=null,mn.jx=mn.jy=0,t.style.transform="",i.classList.remove("on"))};Yt("#pad").addEventListener("pointerup",e),Yt("#pad").addEventListener("pointercancel",e);let n=Yt("#shoot"),s=null,r,o;n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),n.setPointerCapture(l.pointerId),s=l.pointerId,r=l.clientX,o=l.clientY,n.classList.add("dn"),Nf()}),n.addEventListener("pointermove",l=>{l.pointerId===s&&Ct.on&&(Ct.dx=l.clientX-r,Ct.dy=l.clientY-o)});let a=l=>{l.pointerId===s&&(s=null,n.classList.remove("dn"),vh(l.type==="pointerup"))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a);for(let[l,c]of[["#pass",zf],["#skill",Of]])Yt(l).addEventListener("pointerdown",A=>{A.preventDefault(),A.stopPropagation(),c()});Yt("#skip").addEventListener("click",()=>{fe==="replay"?mg():fe==="goal"&&(Rs=99)}),addEventListener("keydown",l=>{l.repeat||(an[l.code]=1,fe==="play"&&nt?(["Space","KeyJ"].includes(l.code)&&(l.preventDefault(),Nf()),l.code==="KeyK"&&zf(),l.code==="KeyL"&&Of(),(l.code==="Escape"||l.code==="KeyP")&&Xo(!Yo)):l.code==="Space"&&Yt("#skip").click())}),addEventListener("keyup",l=>{an[l.code]=0,["Space","KeyJ"].includes(l.code)&&vh()}),document.addEventListener("visibilitychange",()=>{Sf(document.hidden),document.hidden&&fe==="play"&&nt&&Xo(!0)}),document.addEventListener("contextmenu",l=>l.preventDefault()),Yt("#pause").onclick=()=>Xo(!Yo)}function Nf(){!nt||fe!=="play"||nt.phase!=="play"||(Jo()?Cw():nt.tackle(nt.p[nt.ctl],Ls(nt.ball.x-nt.p[nt.ctl].x,nt.ball.z-nt.p[nt.ctl].z)>1.4))}function zf(){!nt||fe!=="play"||nt.phase!=="play"||(Ct.on&&(Ct.on=!1),Jo()?nt.pass(nt.p[nt.ctl],mn.mx,mn.mz):nt.switchTo())}function Of(){if(!(!nt||fe!=="play"||nt.phase!=="play"))if(Jo())nt.skill(nt.p[nt.ctl]);else{let i=nt.p[nt.ctl];i.skillCool>0||(i.burst=1.1,i.skillCool=2.6,Ae.skill())}}function Pw(){let i=mn.jx||0,t=mn.jy||0;(an.ArrowLeft||an.KeyA)&&(i-=1),(an.ArrowRight||an.KeyD)&&(i+=1),(an.ArrowUp||an.KeyW)&&(t-=1),(an.ArrowDown||an.KeyS)&&(t+=1),Ct.on&&(an.ArrowLeft||an.ArrowRight||an.ArrowUp||an.ArrowDown||an.KeyA||an.KeyD||an.KeyW||an.KeyS)&&(Ct.dx+=i*3,Ct.dy+=t*3);let e=Ls(i,t);e>1&&(i/=e,t/=e),mn.mx=-i,mn.mz=-t,mn.aim=Ct.on,mn.auto=fg}var Fn=[],Rw=230,Re=null,Iw=19,Wf=Iw*7+4,Or=8*(B.N+3)+7+2*Wf,eg=new ze,ch=new ze,Df=new I;function Dw(i){let t=Fn.length>=Rw?Fn.shift():new Float32Array(Or+1),e=0;for(let n=0;n<8;n++)t.set(cn[n].pose,e),e+=B.N,t.set(cn[n].at,e),e+=3;t[e++]=Oe.position.x,t[e++]=Oe.position.y,t[e++]=Oe.position.z,t[e++]=Oe.quaternion.x,t[e++]=Oe.quaternion.y,t[e++]=Oe.quaternion.z,t[e++]=Oe.quaternion.w;for(let n of[3,7]){let s=cn[n].pl;t[e]=cn[n].kw>0?1:0,t[e]&&(t[e+1]=s.group.position.x,t[e+2]=s.group.position.z,t[e+3]=s.group.rotation.y,s.bones.forEach((r,o)=>{r.position.toArray(t,e+4+o*7),r.quaternion.toArray(t,e+7+o*7)})),e+=Wf}t[Or]=i,Fn.push(t)}function pg(){let i=0,t=Fn.length-1,e=2.35;for(;t>0&&i<e;)i+=Fn[t][Or],t--;let n=nt.scorer.id,s=Fn[Math.min(Fn.length-1,t+Math.max(1,(Fn.length-t)*.35|0))],r=n*(B.N+3)+B.N,o=s[r],a=s[r+1],l=nt.scorer.team?-1:1;Re={i:t,u:0,x:o,z:a,g:l,side:o>0?-1:1,t:0,by:n},fe="replay",Ds=!0;for(let c of cn)c.pl.mat.userData.u.blink.value=0,c.pl.mat.userData.u.smile.value=.2;wi.clear(),Vr("replay"),ln.u.hype.value=.8}var ng=ti();function Lw(i){Re.t+=i;let t=1,e=Oe.position,n=Ls(e.x-Re.x,e.z-Re.z),s=Re.t<2.6?.38:.5;for(Re.u+=i*s;Re.i<Fn.length-1&&Re.u>=Fn[Re.i+1][Or];)Re.u-=Fn[Re.i+1][Or],Re.i++;if(Re.i>=Fn.length-1||Re.t>6.4)return mg();let r=Fn[Re.i],o=Fn[Re.i+1],a=bl(Re.u/(o[Or]||.016)),l=0;for(let d=0;d<8;d++){for(let g=0;g<B.N;g++)ng[g]=r[l+g]+(o[l+g]-r[l+g])*a;l+=B.N,cn[d].pose.set(ng),cn[d].pl.set(cn[d].pose,Xn(r[l],o[l],a),Xn(r[l+1],o[l+1],a),r[l+2]+gw(r[l+2],o[l+2])*a),l+=3}e.set(Xn(r[l],o[l],a),Xn(r[l+1],o[l+1],a),Xn(r[l+2],o[l+2],a)),Oe.quaternion.set(r[l+3],r[l+4],r[l+5],r[l+6]).slerp(eg.set(o[l+3],o[l+4],o[l+5],o[l+6]),a);{let d=l+7;for(let g of[3,7]){if(r[d]&&o[d]){let p=cn[g].pl;p.group.position.set(r[d+1],0,r[d+2]),p.group.rotation.set(0,r[d+3],0),p.tilt.position.set(0,0,0),p.tilt.rotation.set(0,0,0),p.bones.forEach((m,_)=>{let x=d+4+_*7;m.position.fromArray(r,x).lerp(Qf.fromArray(o,x),a),m.quaternion.fromArray(r,x+3).slerp(eg.fromArray(o,x+3),a)})}d+=Wf}}let c=Re.x,A=Re.z,f=Re.g;(e.z-A)*f>2.2&&!Re.cut&&(st*f-e.z)*f<5.5&&(Re.cut=!0,Ds=!0),Re.cut?(He.set(Re.side*3,1.5,f*(st-3.9)),Un.set(Xn(0,e.x,.7),Xn(.8,e.y,.6),f*st),zr(i,{p:He,t:Un,f:Hi()?62:44,k:7})):(He.set(c+Re.side*(Hi()?2.5:3.1),Hi()?.62:.75,A+f*1.5),Un.set(Xn(c,e.x,.55),(Hi()?.62:.8)+e.y*.2,Xn(A,e.z,.55)),zr(i,{p:He,t:Un,f:Hi()?52:39,k:6}));let u=Ls(o[l]-r[l],o[l+1]-r[l+1],o[l+2]-r[l+2])/(o[Or]||.016);wi.push(e.x,e.y,e.z,u>10?1:0)}function mg(){fe==="replay"&&(Re=null,wi.clear(),Fn.length=0,Fw())}function Fw(){let i=nt.restart();fe="play",Ds=!0,Vr(i?"play":"");for(let t of cn)t.kw=0,t.on=null,t.H.fade=null,t.H.last=null}var Rs=0,or=.12,dh=0,gg=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];function ig(i){Hr.emit(0,0,0,130,()=>({x:(Math.random()-.5)*11,y:3.4+Math.random()*3,z:i+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:gg[Math.random()*6|0]}))}var Lf=(i,t,e,n="#cfd6ff")=>Hr.emit(0,0,0,e,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:t+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n}));function Uw(){for(let i of nt.events){let t=nt.ball;switch(i.type){case"whistle":Ae.whistle();break;case"shot":Ae.kick(i.pow),pn.shake=.05+.12*i.pow,or=is(or,.55),Lf(t.x,t.z,8),wi.clear(),wi.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),nt.p[i.p].team===0&&Qo(i.style==="curl"?"CURLER":i.style==="chip"?"CHIP":"POWER SHOT",i.kmh+" km/h");break;case"pass":Ae.pass(),nt.ball.target&&nt.ball.target.team===0&&Ae.call();break;case"throw":Ae.pass();break;case"trap":Ae.tap();break;case"bounce":Ae.bounce(i.v);break;case"wall":Ae.wall(i.v);break;case"fence":Ae.fence(i.v);break;case"post":Ae.post(),Ae.ooh(),pn.shake=.12,Qo("POST!","");break;case"dive":Ae.dive();break;case"save":case"catch":Ae.save(),i.type==="save"&&(Ae.ooh(),Lf(t.x,t.z,6),Qo("SAVED!",""));break;case"miss":Ae.ooh();break;case"block":Ae.bounce(6);break;case"slide":Ae.tackle();{let e=nt.p[i.p];Lf(e.x,e.z,12)}break;case"tackle":case"steal":i.won!==!1&&(Ae.tackle(),nt.p[i.p].team===0&&i.won!==!1&&Qo("STOLEN!",""));break;case"skill":Ae.skill();{let e=nt.p[i.p];Hr.emit(0,0,0,14,()=>({x:e.x,y:.2+Math.random()*.5,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:gg[Math.random()*6|0]}))}break;case"ten":Ae.tick();break;case"golden":Ae.whistle(2),Ae.chant(),Qo("GOLDEN GOAL","next goal wins");break;case"goal":{Ae.net(),Ae.goal(),or=1,pn.shake=.2,ln.hitNet(i.team?-1:1,t.x,t.y,.55),ig(i.team?-st+3:st-3),Rs=0,fe="goal",Ho("goal"),i.team||setTimeout(()=>Ae.chant(),1500),Ct.on=!1,Yt("#pop").classList.remove("go"),Yt("#gt").textContent=i.team?nt.rv.name.toUpperCase()+" SCORE":i.by===1?"YOU SCORED!":Ag[0][i.by].toUpperCase()+" SCORES",Vr("goal"),Yf();break}case"end":Ae.whistle(3),Ho("end"),dh=0,fe="end",Vr(""),Ds=!1,_h("Menu"),i.win?(setTimeout(()=>Ae.win(),700),or=1,ig(0)):setTimeout(()=>Ae.lose(),700);break}}nt.events.length=0}function Qo(i,t){let e=Yt("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}var Ff=new I,Nw=new zt,zw=new I,Ow=new ze;function kw(i){let t=nt.ball;Ff.copy(Oe.position),Oe.position.set(t.x,t.y,t.z);let e=t.x-Ff.x,n=t.z-Ff.z,s=Ls(e,n);s>1e-5&&s<2&&(Df.set(n/s,0,-e/s),ch.setFromAxisAngle(Df,s/Kt),Oe.quaternion.premultiply(ch)),t.curl&&(ch.setFromAxisAngle(Df.set(0,1,0),Math.sign(t.curl)*i*26),Oe.quaternion.premultiply(ch));let r=Ls(t.vx,t.vy,t.vz);wi.push(t.x,t.y,t.z,!t.owner&&r>9.5?bl((r-9)/5):0)}function Gw(i){let t=nt.p[nt.ctl],e=fe==="play";Wo.visible=cr.visible=e,e&&(Wo.position.set(t.x,.015,t.z),Wo.scale.setScalar(1+.06*Yn(performance.now()/160)),cr.position.set(t.x,1.98+.05*Yn(performance.now()/200),t.z),cr.visible=!Ct.on&&!(t.act&&t.act.type==="strike")),ns.visible=!1;let n=nt.ball.target;if(e&&n&&n.team===0&&!nt.ball.owner?(ns.visible=!0,ns.position.set(n.x,.014,n.z),ns.scale.setScalar(1.25+.15*Yn(performance.now()/70))):ns.scale.setScalar(1),e&&Jo()&&!Ct.on){let s=nt.pick(t,mn.mx,mn.mz);s&&(ns.visible=!0,ns.position.set(s.x,.014,s.z))}if(xi.visible=Pi.visible=Ct.on&&Ct.t>.1,xi.visible){let s=nt.path(t,Ct.tx,Ct.ty,Ct.pow),r=s.style==="curl"?"#19e0ff":s.style==="chip"?"#b6ff2e":"#ffc02e";xi.material.color.set(r),Pi.children[0].material.color.set(r),s.pts.forEach((l,c)=>{let A=.55+.75*(1-c/22)+.18*Yn(performance.now()/90-c*.7);xi.setMatrixAt(c,Nw.compose(Qf.set(l[0],l[1],l[2]),Ow,zw.setScalar(c?A:.001)))}),xi.instanceMatrix.needsUpdate=!0,Pi.position.set(Ct.tx,Ct.ty,st-.02),Pi.scale.setScalar(1+.1*Yn(performance.now()/120));let o=Math.round(Ml(ag(Ct.tx-t.x,st-t.z))*180/lr),a=Math.round(Ls(Ct.tx-t.x,st-t.z));Yt("#how").innerHTML=`<b style="color:${r}">${s.style==="curl"?"INSIDE OF THE FOOT":s.style==="chip"?"UNDER THE BALL":"LACES"}</b><span>Shot angle ${o}\xB0 \xB7 ${a} m</span>`,Yt("#pw i").style.width=Ct.pow*100+"%"}Yt("#aim").hidden=!xi.visible,Yt("#btns").classList.toggle("aiming",xi.visible)}function vg(){let i=0,t=(e,n,s,r)=>{let o=mh[i++];o.visible=!0,o.position.set(e,.009,n);let a=is(0,1-s*1.6);o.scale.set(r,1,r),o.material.opacity=a};for(let e of cn){let n=e.pl.group.position,s=e.pl.group.rotation.y,r=e.pose;for(let o of[B.L,B.R]){let a=r[o],l=r[o+2]+.03;t(n.x+a*ar(s)+l*Yn(s),n.z-a*Yn(s)+l*ar(s),r[o+1]-.085+r[B.ry],.42)}}for(nt&&t(Oe.position.x,Oe.position.z,(Oe.position.y-Kt)*.35,.42);i<17;i++)mh[i].visible=!1}var sg=0,Ah=0,hh=0;function xg(i){requestAnimationFrame(xg);let t=yi(.5,(i-sg)/1e3||.016),e=yi(.05,t);if(sg=i,!document.hidden&&(Xf(e),hg(),Ah+=t,hh++,hh>=70||Ah>1.6)){let n=Ah/hh;Ah=hh=0,n>.0265&&ss<Vf.length-1&&fe!=="load"&&(ss++,gh())}}var _l=0;function Xf(i){if(fe==="menu")return Ww(i);if(!nt||Yo)return;Pw(),Ct.on&&(Ct.t+=i,dg(),Jo()?Ct.t>2.6&&vh():Ct.on=!1);let t=nt.p[nt.ctl],e=nt.p.find(o=>o.team===0&&o.act&&o.act.type==="strike"&&o.act.shot),n=fe==="goal"?Rs<.7?.45:1:Ct.on&&Ct.t>.12?.16:e&&e.act.t<$i[e.act.style]+.05&&e.act.pow>.5?.55:1;fh+=(n-fh)*yi(1,i*16);let s=i*fh;if(fe!=="replay"){_l+=s;let o=1/90,a=0;for(;_l>=o&&a++<8;)nt.step(o,mn),_l-=o;a>8&&(_l=0);for(let l of nt.p)cn[l.id].update(l,s);kw(s),(fe==="play"||fe==="goal"&&Rs<.75)&&Dw(s),nt.events.length&&Uw()}if(fe==="play")zr(i,Ct.on&&Ct.t>.12?tg(t,Ct.tx):e&&e.act&&e.act.shot&&e.act.t<.62?tg(e,e.act.shot.tx):$m());else if(fe==="goal"){if(Rs+=i,Rs<.8)zr(i,{...$m(),k:3});else{nt.cele||(nt.cele=!0,nt.celebrate());let o=nt.scorer,a=.6+Rs*.35,l=[Yn(o.yaw),ar(o.yaw)];He.set(o.x+Yn(o.yaw+a)*3.4,1.5,o.z+ar(o.yaw+a)*3.4),He.x=is(-Tt+.4,yi(Tt-.4,He.x)),He.z=is(-st+.5,yi(st-.5,He.z)),Un.set(o.x,.95,o.z),zr(i,{p:He,t:Un,f:Hi()?56:40,k:Rs<.86?60:5})}Rs>2.9&&(nt.cele=!1,pg())}else if(fe==="replay")Lw(i);else if(fe==="end"){dh+=i;let o=nt.p[1],a=o.yaw+.4+dh*.18;He.set(o.x+Yn(a)*3.6,1.45,o.z+ar(a)*3.6),He.x=is(-Tt+.4,yi(Tt-.4,He.x)),Un.set(o.x,Hi()?.75:.95,o.z),zr(i,{p:He,t:Un,f:Hi()?58:40,k:4}),dh>1.5&&!Jf&&Xw()}fe!=="replay"?Gw(i):Wo.visible=ns.visible=cr.visible=xi.visible=Pi.visible=!1,vg(),wi.draw(ci),Hr.update(fe==="replay"?i*.4:s),or=is(.12+(nt.ball.z>5?.12:0),or-i*.22),ln.u.hype.value+=(or-ln.u.hype.value)*yi(1,i*6),oh(or),fe==="play"&&(Ho(nt.golden||nt.clock<=15?"hot":"play"),Hw(s)),ln.update(s,pn.t.lengthSq()?{x:nt.ball.x,z:is(-st,yi(st,Xn(pn.t.z,nt.ball.z,.5)))}:nt.ball);let r=ci.position.z>-st+.1;for(let o of ln.near)o.visible=r;Yf()}var rg=0,Uf=9;function Hw(i){let t=nt.p[nt.ctl],e=Math.floor(t.ph*2);e!==rg&&(rg=e,t.v>1.5&&Ae.step(bl(t.v/5.5))),Uf-=i,Uf<0&&(Uf=9+Math.random()*9,(Math.random()<.65?Ae.clap:Ae.chant)())}var kf="";function Yf(){let i=Jo(),t=Math.ceil(nt.clock),e=[nt.score,t,i,nt.golden,Math.ceil((nt.p[nt.ctl].skillCool||0)*4)].join();if(e===kf)return;kf=e,Yt("#s0").textContent=nt.score[0],Yt("#s1").textContent=nt.score[1],Yt("#clk").textContent=nt.golden?"GOLD":(t/60|0)+":"+String(t%60).padStart(2,"0"),Yt("#clk").classList.toggle("hot",t<=10),Yt("#btns").classList.toggle("def",!i),Yt("#shoot b").textContent=i?"SHOOT":"TACKLE",Yt("#pass b").textContent=i?"PASS":"SWITCH",Yt("#skill b").textContent=i?"SKILL":"SPRINT",Yt("#skill").style.setProperty("--cd",bl((nt.p[nt.ctl].skillCool||0)/(i?1.5:2.6)))}function Vr(i){document.body.dataset.ui=i,Yt("#hud").hidden=!i,Yt("#goal").hidden=i!=="goal",Yt("#skip").hidden=!(i==="goal"||i==="replay"),Yt("#rep").hidden=i!=="replay"}function Xo(i){fe!=="play"&&i||(Yo=i,i?(Ct.on=!1,qo(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><button data-a="how">How to play</button><div class="row"><button data-a="mus">${Ht.music?"Music: on":"Music: off"}</button><button data-a="snd">${Ht.sound?"Sound: on":"Sound: off"}</button></div><button data-a="quit">Leave match</button>`)):qo(""))}var qo=i=>{let t=Yt("#sheet");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.hidden=!i},Vw=i=>'<i class="st">'+"\u2605".repeat(i)+"<u>"+"\u2605".repeat(5-i)+"</u></i>";function qf(){Ho("menu"),ug(),nt=null,fe="menu",Vr(""),Yo=!1,Ds=!0,qo(""),wi.clear(),Wo.visible=ns.visible=cr.visible=xi.visible=Pi.visible=!1,Yt("#aim").hidden=!0,Yt("#pop").classList.remove("go"),Zt=new sr(wl()),Zt.pl.group.rotation.y=lr,Ps(),_h("Menu")}var xh="play",_i=null,Qw={id:1,x:0,z:2,vx:0,vz:0,v:0,yaw:lr,ph:0,lean:0,act:null};function Ps(){_i===null&&(_i=yi(Ht.open,5)-1);let i=Yt("#menu");i.hidden=!1,i.innerHTML=`<header><h1><small>KICKADEMY</small>STREET <em>3v3</em></h1><span class="ics"><button class="ic ${Ht.music?"":"off"}" data-a="mus" aria-label="Music ${Ht.music?"on":"off"}">\u266B</button><button class="ic" data-a="snd" aria-label="Sound ${Ht.sound?"on":"off"}">${Ht.sound?"\u{1F50A}":"\u{1F507}"}</button></span></header><div class="sp"></div>`+(xh==="play"?`<section><div class="lv" role="group" aria-label="Level">${fl.map((t,e)=>`<button data-l="${e}" class="${Ht.level===e?"on":""}" aria-pressed="${Ht.level===e}">${t.name}</button>`).join("")}</div><div class="rv">${Uo.map((t,e)=>{let n=e>=Ht.open,s=Hf[e];return`<button data-r="${e}" class="${e===_i?"on":""} ${n?"lock":""}" ${n?"disabled":""} style="--a:${s.a};--b:${s.b}"><span class="kit"></span><b>${t.name}</b>${n?'<i class="st">\u{1F512}</i>':Vw(t.stars)}${Ht.stars[t.id]?"<s>\u2714</s>":""}</button>`}).join("")}</div><div class="row"><button data-a="room" class="alt">${yl(Gr).name} \xB7 Lv ${Rf(Gr).level}</button><button data-a="play" class="big">PLAY</button></div></section>`:`<section class="room"><label>Your player</label>${Zm(Gr,"")}<label>Kit</label><div class="sw">${Sl.map((t,e)=>`<button data-k="kit" data-v="${e}" style="background:linear-gradient(115deg,${t.a} 55%,${t.b} 55%)" class="${Ht.kit===e?"on":""}" aria-label="Kit ${e+1}"></button>`).join("")}</div><div class="row"><button data-a="num" class="alt">Number ${Ht.number}</button><button data-a="done" class="big">DONE</button></div></section>`)}function Ww(i){if(!Zt)return;let t=Qw;Zt.time+=i;let e=Zt.time,n=e%9;Zt.t.set(ti()),vi(Zt.t,e,1,.05);let s=.62,r=e%s/s,o=Math.floor(e/s)%2?1:-1,a=o>0?B.L:B.R,l=Yn(lr*bl((r+.22)%1/.44))*((r+.22)%1<.44?1:0);Zt.t[a+1]=.085+.26*l,Zt.t[a+2]=.03+.26*l,Zt.t[a+3]=-.12*l,Zt.t[a]*=1-.35*l,Zt.t[B.py]-=.02,Zt.t[B.px]-=o*.035*l,Zt.t[B.cpitch]=.14,Zt.t[B.hpitch]=.22-.2*r*(1-r)*4,Zt.t[B.AL+1]=Zt.t[B.AR+1]=.55+.1*l,Zt.t[B.AL+3]=Zt.t[B.AR+3]=.8,Zt.t[B.AL]=.15+.2*l*o,Zt.t[B.AR]=.15-.2*l*o,Ts(Zt.pose,Zt.pose,Zt.t,1-uh(-i*26)),Zt.pl.mat.userData.u.smile.value=.75,Zt.pl.face(0,i),Zt.pl.set(Zt.pose,t.x,t.z,lr+.25+Yn(e*.4)*.3);let c=Zt.pl.group.rotation.y,A=.4,f=.34+.62*4*r*(1-r),h=Xn(o,-o,r)*.06;Oe.position.set(t.x+Yn(c)*A+ar(c)*h,f+.07,t.z+ar(c)*A-Yn(c)*h),Oe.rotation.x+=i*5;let u=Hi(),d=xh==="room";He.set(t.x+(u?0:.9),1.25,t.z-(u?d?6.2:4.9:4.6)),Un.set(t.x+(u?0:.9),u?d?-.62:.42:.75,t.z),zr(i,{p:He,t:Un,f:u?50:34,k:4}),vg();let g=mh[2];g.visible=!0,g.position.set(Oe.position.x,.009,Oe.position.z),g.scale.set(.35,1,.35),g.material.opacity=.6,wi.push(0,-9,0,0),wi.draw(ci),Hr.update(i),ln.u.hype.value=.12,ln.update(i,t);for(let p of ln.near)p.visible=!0;oh(.08)}function Gf(){Yt("#menu").hidden=!0,ug(),qo(""),ph="",nt=new YA(Uo[_i],Math.random,Ht.level,Rf(Gr)),nt.rv=Uo[_i],cn=nt.p.map(i=>new sr(bw(i.team,i.i,_i)));for(let i of cn)i.pl.detail(ss<2);for(let i of nt.p)vi(cn[i.id].pose,0,i.id,.2);Oe.position.set(0,Kt,0),Fn.length=0,Ds=!0,fe="play",Jf=!1,_l=0,fh=1,kf="",Yt("#n0").textContent=(Ht.name||"YOU").toUpperCase().slice(0,8),Yt("#n1").textContent=nt.rv.name.toUpperCase(),Yt("#hud").style.setProperty("--h",Sl[Ht.kit].a),Yt("#hud").style.setProperty("--r",Hf[_i].a),Vr("play"),Yf(),Xf(1/60),_h("Match: "+nt.rv.name),Ht.seen?Qo(nt.rv.name.toUpperCase(),fl[Ht.level].name+" \xB7 Kick off!"):(Ht.seen=!0,Nr(),Yo=!0,yg(!0))}function yg(i){qo(`<h2>How to play</h2><ul><li><b>Move</b> Put your thumb on the left side and slide it.</li><li><b>Shoot</b> Hold, slide to aim, let go. Time slows down while you aim.</li><li><b>Your foot</b> Aim at a corner to curl it with the inside of the foot. Hold longer for a laces power shot. Aim high with a short hold to chip.</li><li><b>Pass</b> Goes to the player you point at.</li><li><b>Skill</b> Trick past a defender. They can\u2019t take the ball during it.</li><li><b>No ball?</b> The buttons turn into Tackle, Switch and Sprint.</li></ul><button class="big" data-a="go">${i?"Let\u2019s play":"Back to the match"}</button>`)}var Jf=!1;function Xw(){Jf=!0;let i=nt.score[0]>nt.score[1],t=nt.rv,e=!1;if(i&&(Ht.wins++,Ht.stars[t.id]=(Ht.stars[t.id]||0)+1,_i+1>=Ht.open&&Ht.open<Uo.length&&(Ht.open=_i+2,e=!0),Nr(),kr)){ph="Saving board points\u2026";try{kr.postMessage({type:"award"})}catch{}}qo(`<h2 class="${i?"win":""}">${i?"You win!":"So close!"}</h2><div class="fin"><b>${nt.score[0]}</b><i>\u2013</i><b>${nt.score[1]}</b></div><p>${i?e?`${Uo[_i+1].name} are waiting for you now.`:"The court is yours.":"Shake hands and go again. Aim for the corners."}</p><div class="stat"><span><b>${nt.stats.shots}</b>shots</span><span><b>${nt.stats.passes}</b>passes</span><span><b>${nt.stats.skills}</b>skills</span><span><b>${nt.stats.steals}</b>steals</span></div>${i&&kr?`<p id="board" role="status">${ph}</p>`:""}<button class="big" data-a="${e?"next":"again"}">${e?"Next rival":"Play again"}</button><button data-a="quit">Menu</button>`)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.a;if(sh(),(e||t.dataset.r||t.dataset.k)&&Ae.ui(),t.dataset.l&&(Ht.level=+t.dataset.l,Nr(),Ae.ui(),Ps()),e==="mus"&&(Ht.music=!Ht.music,Nr(),ah(Ht.music),fe==="menu"?Ps():Xo(!0)),t.dataset.r&&(_i=+t.dataset.r,Ps()),t.dataset.hero){Km(t.dataset.hero),Ae.ui();let n=Zt.time;Zt.dispose(),Zt=new sr(wl()),Zt.time=n,Ps()}if(t.dataset.k){Ht[t.dataset.k]=+t.dataset.v,Nr();let n=Zt.time;Zt.dispose(),Zt=new sr(wl()),Zt.time=n,Ps()}(e==="play"||e==="again")&&Gf(),e==="next"&&(_i++,Gf()),e==="room"&&(xh="room",Ps()),e==="done"&&(xh="play",Ps()),e==="num"&&(Ht.number=Ht.number%99+1,Nr(),clearTimeout(og),t.textContent="Number "+Ht.number,og=setTimeout(()=>{if(fe==="menu"){let n=Zt.time;Zt.dispose(),Zt=new sr(wl()),Zt.time=n}},250)),e==="snd"&&(Ht.sound=!Ht.sound,Nr(),rh(Ht.sound),fe==="menu"?Ps():Xo(!0)),e==="go"&&Xo(!1),e==="how"&&yg(!1),e==="quit"&&qf()});var og;Bw();Tw().catch(i=>{console.error(i),Yt("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});yh&&(window.__g={scene:Ln,get trail(){return wi},get sim(){return nt},get mode(){return fe},au:Cf,get aim(){return Ct},inp:mn,keys:an,tick:Xf,draw:hg,play:Gf,shootDown:Nf,endAim:vh,passDown:zf,skillDown:Of,setAuto(i){fg=i},setLv(i){ss=i,gh()},set pick(i){_i=i},info:rs.info,S:Ht,cam:ci,world:ln,get players(){return cn},toMenu:qf,startReplay:pg,C:pn});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
