(()=>{var Ug=Object.defineProperty;var Ng=(i,t)=>{for(var e in t)Ug(i,e,{get:t[e],enumerable:!0})};var Op=0,Wf=1,Gp=2;var oo=1,Hp=2,ra=3,Tr=0,mn=1,en=2,Xs=0,oa=1,es=2,Xf=3,Yf=4,Vp=5;var ao=100,Qp=101,Wp=102,Xp=103,Yp=104,qp=200,Jp=201,Kp=202,Zp=203,qf=204,Jf=205,jp=206,$p=207,tm=208,em=209,nm=210,im=211,sm=212,rm=213,om=214,Oc=0,Gc=1,Hc=2,Wo=3,Vc=4,Qc=5,Wc=6,Xc=7,yA=0,am=1,lm=2,ys=0,pl=1,ml=2,gl=3,vl=4,xl=5,yl=6,lo=7,Uf="attached",cm="detached",Kf=300,co=301,aa=302,wA=303,_A=304,xr=1e3,ps=1001,Yc=1002,Cn=1003,Am=1004;var wl=1005;var si=1006,bA=1007;var ns=1008;var gi=1009,Zf=1010,jf=1011,la=1012,MA=1013,is=1014,Ii=1015,gn=1016,SA=1017,TA=1018,Ao=1020,$f=35902,tu=35899,eu=1021,nu=1022,Gi=1023,Hs=1026,Ys=1027,EA=1028,CA=1029,Er=1030,PA=1031;var BA=1033,_l=33776,bl=33777,Ml=33778,Sl=33779,RA=35840,IA=35841,DA=35842,LA=35843,FA=36196,zA=37492,UA=37496,NA=37488,kA=37489,Tl=37490,OA=37491,GA=37808,HA=37809,VA=37810,QA=37811,WA=37812,XA=37813,YA=37814,qA=37815,JA=37816,KA=37817,ZA=37818,jA=37819,$A=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,El=36285,oh=36286;var Wa=2300,qc=2301,Nc=2302,Nf=2303,kf=2400,Of=2401,Gf=2402;var hm=3200,iu=3201;var Cl=0,fm=1,qs="",dn="srgb",Xa="srgb-linear",Ya="linear",we="srgb";var kc=7680;var um=519,dm=512,pm=513,mm=514,su=515,gm=516,vm=517,ru=518,ou=519,au=35044;var lu="300 es",Ui=2e3,Xo=2001;function kg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xm(){let i=qa("canvas");return i.style.display="block",i}var ip={},Yo=null;function Ja(...i){let t="THREE."+i.shift();Yo?Yo("log",t,...i):console.log(t,...i)}function ym(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ym(i);let t="THREE."+i.shift();if(Yo)Yo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=ym(i);let t="THREE."+i.shift();if(Yo)Yo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oa(...i){let t=i.join(" ");t in ip||(ip[t]=!0,Qt(...i))}function wm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _m={[Oc]:Oc,[Hc]:Wc,[Vc]:Vc,[Wo]:Qc,[Gc]:Gc,[Wc]:Hc,[Xc]:Xc,[Qc]:Wo},ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,Ga=Math.PI/180,qo=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function cu(i,t){return(i%t+t)%t}function Gg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ha(i,t,e){return(1-e)*i+e*t}function Vg(i,t,e,n){return Ha(i,t,1-Math.exp(-e*n))}function Qg(i,t=1){return t-Math.abs(cu(i,t*2)-t)}function Wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qg(i,t){return i+Math.random()*(t-i)}function Jg(i){return i*(.5-Math.random())}function Kg(i){i!==void 0&&(sp=i);let t=sp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zg(i){return i*Ga}function jg(i){return i*qo}function $g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ev(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*A,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*A,a*l);break;case"XZX":i.set(a*A,c*d,c*u,a*l);break;case"YXY":i.set(c*u,a*A,c*d,a*l);break;case"ZYZ":i.set(c*d,c*u,a*A,a*l);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,t){if(t.constructor===Float32Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fu(i,t){if(t.constructor===Float32Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pl={DEG2RAD:Ga,RAD2DEG:qo,generateUUID:Js,clamp:ae,euclideanModulo:cu,mapLinear:Gg,inverseLerp:Hg,lerp:Ha,damp:Vg,pingpong:Qg,smoothstep:Wg,smootherstep:Xg,randInt:Yg,randFloat:qg,randFloatSpread:Jg,seededRandom:Kg,degToRad:Zg,radToDeg:jg,isPowerOfTwo:$g,ceilPowerOfTwo:tv,floorPowerOfTwo:Au,setQuaternionFromProperEuler:ev,normalize:fu,denormalize:hu},vu=class vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;var yt=vu,Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],f=r[o+0],u=r[o+1],d=r[o+2],g=r[o+3];if(h!==g||c!==f||l!==u||A!==d){let p=c*f+l*u+A*d+h*g;p<0&&(f=-f,u=-u,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),y=Math.sin(x);m=Math.sin(m*x)/y,a=Math.sin(a*x)/y,c=c*m+f*a,l=l*m+u*a,A=A*m+d*a,h=h*m+g*a}else{c=c*m+f*a,l=l*m+u*a,A=A*m+d*a,h=h*m+g*a;let x=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=x,l*=x,A*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+A*h+c*u-l*f,t[e+1]=c*d+A*f+l*h-a*u,t[e+2]=l*d+A*u+a*f-c*h,t[e+3]=A*d-a*h-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),h=a(r/2),f=c(n/2),u=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=f*A*h+l*u*d,this._y=l*u*h-f*A*d,this._z=l*A*d+f*u*h,this._w=l*A*h-f*u*d;break;case"YXZ":this._x=f*A*h+l*u*d,this._y=l*u*h-f*A*d,this._z=l*A*d-f*u*h,this._w=l*A*h+f*u*d;break;case"ZXY":this._x=f*A*h-l*u*d,this._y=l*u*h+f*A*d,this._z=l*A*d+f*u*h,this._w=l*A*h-f*u*d;break;case"ZYX":this._x=f*A*h-l*u*d,this._y=l*u*h+f*A*d,this._z=l*A*d-f*u*h,this._w=l*A*h+f*u*d;break;case"YZX":this._x=f*A*h+l*u*d,this._y=l*u*h+f*A*d,this._z=l*A*d-f*u*h,this._w=l*A*h-f*u*d;break;case"XZY":this._x=f*A*h-l*u*d,this._y=l*u*h-f*A*d,this._z=l*A*d+f*u*h,this._w=l*A*h+f*u*d;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],h=e[10],f=n+a+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(A-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(A-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+A)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+A)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*A,this.y=n+c*A+a*l-r*h,this.z=s+c*h+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hf.copy(this).projectOnVector(t),this.sub(hf)}reflect(t){return this.sub(hf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var R=xu,hf=new R,rp=new Ke,yu=class yu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],h=n[7],f=n[2],u=n[5],d=n[8],g=s[0],p=s[3],m=s[6],x=s[1],y=s[4],b=s[7],T=s[2],S=s[5],v=s[8];return r[0]=o*g+a*x+c*T,r[3]=o*p+a*y+c*S,r[6]=o*m+a*b+c*v,r[1]=l*g+A*x+h*T,r[4]=l*p+A*y+h*S,r[7]=l*m+A*b+h*v,r[2]=f*g+u*x+d*T,r[5]=f*p+u*y+d*S,r[8]=f*m+u*b+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=A*o-a*l,f=a*c-A*r,u=l*r-o*c,d=e*h+n*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=h*g,t[1]=(s*l-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(A*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ff.makeScale(t,e)),this}rotate(t){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ff.makeRotation(-t)),this}translate(t,e){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ff.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};yu.prototype.isMatrix3=!0;var Kt=yu,ff=new Kt,op=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nv(){let i={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Qo(s.r),s.g=Qo(s.g),s.b=Qo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xa]:{primaries:t,whitePoint:n,transfer:Ya,toXYZ:op,fromXYZ:ap,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:op,fromXYZ:ap,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var oe=nv();function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var To,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{To===void 0&&(To=qa("canvas")),To.width=t.width,To.height=t.height;let s=To.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=To}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gs(e[n]/255)*255):e[n]=Gs(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iv=0,Jo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uf(s[o].image)):r.push(uf(s[o]))}else r=uf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var sv=0,df=new R,Un=class i extends ms{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=si,o=ns,a=Gi,c=gi,l=i.DEFAULT_ANISOTROPY,A=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Js(),this.name="",this.source=new Jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Kf;Un.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],f=c[1],u=c[5],d=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(A-f)<.01&&Math.abs(h-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(A+f)<.1&&Math.abs(h+g)<.1&&Math.abs(d+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,b=(u+1)/2,T=(m+1)/2,S=(A+f)/4,v=(h+g)/4,w=(d+p)/4;return y>b&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=w/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-d)*(p-d)+(h-g)*(h-g)+(f-A)*(f-A));return Math.abs(x)<.001&&(x=1),this.x=(p-d)/x,this.y=(h-g)/x,this.z=(f-A)/x,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var Be=wu,Kc=class extends ms{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ka=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xA=class xA{constructor(t,e,n,s,r,o,a,c,l,A,h,f,u,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,h,f,u,d,g,p)}set(t,e,n,s,r,o,a,c,l,A,h,f,u,d,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=A,m[10]=h,m[14]=f,m[3]=u,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xA().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Eo.setFromMatrixColumn(t,0).length(),r=1/Eo.setFromMatrixColumn(t,1).length(),o=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*A,u=o*h,d=a*A,g=a*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=u+d*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=d+u*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*A,u=c*h,d=l*A,g=l*h;e[0]=f+g*a,e[4]=d*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*A,e[9]=-a,e[2]=u*a-d,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*A,u=c*h,d=l*A,g=l*h;e[0]=f-g*a,e[4]=-o*h,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*A,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*A,u=o*h,d=a*A,g=a*h;e[0]=c*A,e[4]=d*l-u,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=u*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,u=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=g-f*h,e[8]=d*h+u,e[1]=h,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=u*h+d,e[10]=f-g*h}else if(t.order==="XZY"){let f=o*c,u=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=f*h+g,e[5]=o*A,e[9]=u*h-d,e[2]=d*h-u,e[6]=a*A,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rv,t,ov)}lookAt(t,e,n){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),dr.crossVectors(n,Ei),dr.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),dr.crossVectors(n,Ei)),dr.normalize(),uc.crossVectors(Ei,dr),s[0]=dr.x,s[4]=uc.x,s[8]=Ei.x,s[1]=dr.y,s[5]=uc.y,s[9]=Ei.y,s[2]=dr.z,s[6]=uc.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],h=n[5],f=n[9],u=n[13],d=n[2],g=n[6],p=n[10],m=n[14],x=n[3],y=n[7],b=n[11],T=n[15],S=s[0],v=s[4],w=s[8],B=s[12],P=s[1],F=s[5],N=s[9],G=s[13],E=s[2],O=s[6],H=s[10],k=s[14],J=s[3],V=s[7],K=s[11],nt=s[15];return r[0]=o*S+a*P+c*E+l*J,r[4]=o*v+a*F+c*O+l*V,r[8]=o*w+a*N+c*H+l*K,r[12]=o*B+a*G+c*k+l*nt,r[1]=A*S+h*P+f*E+u*J,r[5]=A*v+h*F+f*O+u*V,r[9]=A*w+h*N+f*H+u*K,r[13]=A*B+h*G+f*k+u*nt,r[2]=d*S+g*P+p*E+m*J,r[6]=d*v+g*F+p*O+m*V,r[10]=d*w+g*N+p*H+m*K,r[14]=d*B+g*G+p*k+m*nt,r[3]=x*S+y*P+b*E+T*J,r[7]=x*v+y*F+b*O+T*V,r[11]=x*w+y*N+b*H+T*K,r[15]=x*B+y*G+b*k+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],h=t[6],f=t[10],u=t[14],d=t[3],g=t[7],p=t[11],m=t[15],x=c*u-l*f,y=a*u-l*h,b=a*f-c*h,T=o*u-l*A,S=o*f-c*A,v=o*h-a*A;return e*(g*x-p*y+m*b)-n*(d*x-p*T+m*S)+s*(d*y-g*T+m*v)-r*(d*b-g*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],h=t[9],f=t[10],u=t[11],d=t[12],g=t[13],p=t[14],m=t[15],x=e*a-n*o,y=e*c-s*o,b=e*l-r*o,T=n*c-s*a,S=n*l-r*a,v=s*l-r*c,w=A*g-h*d,B=A*p-f*d,P=A*m-u*d,F=h*p-f*g,N=h*m-u*g,G=f*m-u*p,E=x*G-y*N+b*F+T*P-S*B+v*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/E;return t[0]=(a*G-c*N+l*F)*O,t[1]=(s*N-n*G-r*F)*O,t[2]=(g*v-p*S+m*T)*O,t[3]=(f*S-h*v-u*T)*O,t[4]=(c*P-o*G-l*B)*O,t[5]=(e*G-s*P+r*B)*O,t[6]=(p*b-d*v-m*y)*O,t[7]=(A*v-f*b+u*y)*O,t[8]=(o*N-a*P+l*w)*O,t[9]=(n*P-e*N-r*w)*O,t[10]=(d*S-g*b+m*x)*O,t[11]=(h*b-A*S-u*x)*O,t[12]=(a*B-o*F-c*w)*O,t[13]=(e*F-n*B+s*w)*O,t[14]=(g*y-d*T-p*x)*O,t[15]=(A*T-h*y+f*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,h=a+a,f=r*l,u=r*A,d=r*h,g=o*A,p=o*h,m=a*h,x=c*l,y=c*A,b=c*h,T=n.x,S=n.y,v=n.z;return s[0]=(1-(g+m))*T,s[1]=(u+b)*T,s[2]=(d-y)*T,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(f+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(d+y)*v,s[9]=(p-x)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),c=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ki.copy(this);let l=1/o,A=1/a,h=1/c;return Ki.elements[0]*=l,Ki.elements[1]*=l,Ki.elements[2]*=l,Ki.elements[4]*=A,Ki.elements[5]*=A,Ki.elements[6]*=A,Ki.elements[8]*=h,Ki.elements[9]*=h,Ki.elements[10]*=h,e.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ui,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(c)d=r/(o-r),g=o*r/(o-r);else if(a===Ui)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ui,c=!1){let l=this.elements,A=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),d,g;if(c)d=1/(o-r),g=o/(o-r);else if(a===Ui)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Xo)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xA.prototype.isMatrix4=!0;var Gt=xA,Eo=new R,Ki=new Gt,rv=new R(0,0,0),ov=new R(1,1,1),dr=new R,uc=new R,Ei=new R,lp=new Gt,cp=new Ke,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],h=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cp.setFromEuler(this),this.setFromQuaternion(cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},av=0,Ap=new R,Co=new Ke,Fs=new Gt,dc=new R,Ba=new R,lv=new R,cv=new Ke,hp=new R(1,0,0),fp=new R(0,1,0),up=new R(0,0,1),dp={type:"added"},Av={type:"removed"},Po={type:"childadded",child:null},pf={type:"childremoved",child:null},Ze=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new pi,n=new Ke,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Kt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.multiply(Co),this}rotateOnWorldAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.premultiply(Co),this}rotateX(t){return this.rotateOnAxis(hp,t)}rotateY(t){return this.rotateOnAxis(fp,t)}rotateZ(t){return this.rotateOnAxis(up,t)}translateOnAxis(t,e){return Ap.copy(t).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hp,t)}translateY(t){return this.translateOnAxis(fp,t)}translateZ(t){return this.translateOnAxis(up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dc.copy(t):dc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(Ba,dc,this.up):Fs.lookAt(dc,Ba,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),Co.setFromRotationMatrix(Fs),this.quaternion.premultiply(Co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dp),Po.child=t,this.dispatchEvent(Po),Po.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Av),pf.child=t,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dp),Po.child=t,this.dispatchEvent(Po),Po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,lv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,cv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),h=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new R(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},hv={type:"move"},Ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=A.position.distanceTo(h.position),u=.02,d=.005;l.inputState.pinching&&f>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},pc={h:0,s:0,l:0};function mf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=cu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mf(o,r,t+1/3),this.g=mf(o,r,t),this.b=mf(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=bm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return oe.workingToColorSpace(qn.copy(this),t),Math.round(ae(qn.r*255,0,255))*65536+Math.round(ae(qn.g*255,0,255))*256+Math.round(ae(qn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(qn.copy(this),e);let n=qn.r,s=qn.g,r=qn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=A<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=dn){oe.workingToColorSpace(qn.copy(this),t);let e=qn.r,n=qn.g,s=qn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pr),this.setHSL(pr.h+t,pr.s+e,pr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pr),t.getHSL(pc);let n=Ha(pr.h,pc.h,e),s=Ha(pr.s,pc.s,e),r=Ha(pr.l,pc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new xt;xt.NAMES=bm;var ja=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zo=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new R,zs=new R,gf=new R,Us=new R,Bo=new R,Ro=new R,pp=new R,vf=new R,xf=new R,yf=new R,wf=new Be,_f=new Be,bf=new Be,Os=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zi.subVectors(t,e),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zi.subVectors(s,e),zs.subVectors(n,e),gf.subVectors(t,e);let o=Zi.dot(Zi),a=Zi.dot(zs),c=Zi.dot(gf),l=zs.dot(zs),A=zs.dot(gf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,u=(l*c-a*A)*f,d=(o*A-a*c)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Us.x),c.addScaledVector(o,Us.y),c.addScaledVector(a,Us.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wf.setScalar(0),_f.setScalar(0),bf.setScalar(0),wf.fromBufferAttribute(t,e),_f.fromBufferAttribute(t,n),bf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wf,r.x),o.addScaledVector(_f,r.y),o.addScaledVector(bf,r.z),o}static isFrontFacing(t,e,n,s){return Zi.subVectors(n,e),zs.subVectors(t,e),Zi.cross(zs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Zi.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bo.subVectors(s,n),Ro.subVectors(r,n),vf.subVectors(t,n);let c=Bo.dot(vf),l=Ro.dot(vf);if(c<=0&&l<=0)return e.copy(n);xf.subVectors(t,s);let A=Bo.dot(xf),h=Ro.dot(xf);if(A>=0&&h<=A)return e.copy(s);let f=c*h-A*l;if(f<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(Bo,o);yf.subVectors(t,r);let u=Bo.dot(yf),d=Ro.dot(yf);if(d>=0&&u<=d)return e.copy(r);let g=u*l-c*d;if(g<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ro,a);let p=A*d-u*h;if(p<=0&&h-A>=0&&u-d>=0)return pp.subVectors(r,s),a=(h-A)/(h-A+(u-d)),e.copy(s).addScaledVector(pp,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(n).addScaledVector(Bo,o).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ts=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ra),gc.subVectors(this.max,Ra),Io.subVectors(t.a,Ra),Do.subVectors(t.b,Ra),Lo.subVectors(t.c,Ra),mr.subVectors(Do,Io),gr.subVectors(Lo,Do),Jr.subVectors(Io,Lo);let e=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Jr.z,Jr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Jr.z,0,-Jr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Jr.y,Jr.x,0];return!Mf(e,Io,Do,Lo,gc)||(e=[1,0,0,0,1,0,0,0,1],!Mf(e,Io,Do,Lo,gc))?!1:(vc.crossVectors(mr,gr),e=[vc.x,vc.y,vc.z],Mf(e,Io,Do,Lo,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ns=[new R,new R,new R,new R,new R,new R,new R,new R],ji=new R,mc=new ts,Io=new R,Do=new R,Lo=new R,mr=new R,gr=new R,Jr=new R,Ra=new R,gc=new R,vc=new R,Kr=new R;function Mf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Kr.fromArray(i,r);let a=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),c=t.dot(Kr),l=e.dot(Kr),A=n.dot(Kr);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var on=new R,xc=new yt,fv=0,le=class extends ms{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xc.fromBufferAttribute(this,e),xc.applyMatrix3(t),this.setXY(e,xc.x,xc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var $a=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tl=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},uv=new ts,Ia=new R,Sf=new R,Pi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ia.subVectors(t,this.center);let e=Ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ia.copy(t.center).add(Sf)),this.expandByPoint(Ia.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dv=0,zi=new Gt,Tf=new Ze,Fo=new R,Ci=new ts,Da=new ts,En=new R,ke=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kg(t)?tl:$a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,n){return zi.makeTranslation(t,e,n),this.applyMatrix4(zi),this}scale(t,e,n){return zi.makeScale(t,e,n),this.applyMatrix4(zi),this}lookAt(t){return Tf.lookAt(t),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Ci.min,Da.min),Ci.expandByPoint(En),En.addVectors(Ci.max,Da.max),Ci.expandByPoint(En)):(Ci.expandByPoint(Da.min),Ci.expandByPoint(Da.max))}Ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)En.fromBufferAttribute(a,l),c&&(Fo.fromBufferAttribute(t,l),En.add(Fo)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new R,c[B]=new R;let A=new R,h=new R,f=new R,u=new yt,d=new yt,g=new yt,p=new R,m=new R;function x(B,P,F){l[B]=l[P]=l[F]=1,A.fromBufferAttribute(n,B),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,F),u.fromBufferAttribute(r,B),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,F),h.sub(A),f.sub(A),d.sub(u),g.sub(u);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(p.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(N),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(N),a[B].add(p),a[P].add(p),a[F].add(p),c[B].add(m),c[P].add(m),c[F].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,P=y.length;B<P;++B){let F=y[B],N=F.start,G=F.count;for(let E=N,O=N+G;E<O;E+=3)x(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let b=new R,T=new R,S=new R,v=new R;function w(B){S.fromBufferAttribute(s,B),v.copy(S);let P=a[B];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(v,P);let N=T.dot(c[B])<0?-1:1;o.setXYZW(B,b.x,b.y,b.z,N)}for(let B=0,P=n.count;B<P;++B)l[B]&&w(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,A=new R,h=new R;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(A),c.add(A),l.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),A.subVectors(o,r),h.subVectors(s,r),A.cross(h),n.setXYZ(f+0,A.x,A.y,A.z),n.setXYZ(f+1,A.x,A.y,A.z),n.setXYZ(f+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,h=a.normalized,f=new l.constructor(c.length*A),u=0,d=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*A;for(let m=0;m<A;m++)f[d++]=l[u++]}return new le(f,A,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,h=l.length;A<h;A++){let f=l[A],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];A.push(u.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let f=0,u=h.length;f<u;f++)A.push(h[f].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Js()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ni=new R,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ah(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.data.array)}},Ef=new R,pv=new R,mv=new Kt,$i=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ef.subVectors(n,e).cross(pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ef),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mv.getNormalMatrix(t),s=this.coplanarPoint(Ef).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gv=0,gs=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=oa,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Jf,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vs=class extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zo,La=new R,Uo=new R,No=new R,ko=new yt,Fa=new yt,Mm=new Gt,yc=new R,za=new R,wc=new R,gp=new yt,Cf=new yt,vp=new yt,wr=class extends Ze{constructor(t=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",zo===void 0){zo=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(e,5);zo.setIndex([0,1,2,0,2,3]),zo.setAttribute("position",new yr(n,3,0,!1)),zo.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=zo,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Uo.setFromMatrixScale(this.matrixWorld),Mm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Uo.multiplyScalar(-No.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_c(yc.set(-.5,-.5,0),No,o,Uo,s,r),_c(za.set(.5,-.5,0),No,o,Uo,s,r),_c(wc.set(.5,.5,0),No,o,Uo,s,r),gp.set(0,0),Cf.set(1,0),vp.set(1,1);let a=t.ray.intersectTriangle(yc,za,wc,!1,La);if(a===null&&(_c(za.set(-.5,.5,0),No,o,Uo,s,r),Cf.set(0,1),a=t.ray.intersectTriangle(yc,wc,za,!1,La),a===null))return;let c=t.ray.origin.distanceTo(La);c<t.near||c>t.far||e.push({distance:c,point:La.clone(),uv:Os.getInterpolation(La,yc,za,wc,gp,Cf,vp,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function _c(i,t,e,n,s,r){ko.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fa.x=r*ko.x-s*ko.y,Fa.y=s*ko.x+r*ko.y):Fa.copy(ko),i.copy(t),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(Mm)}var ks=new R,Pf=new R,bc=new R,Mc=new R,el=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pf.copy(t).add(e).multiplyScalar(.5),bc.copy(e).sub(t).normalize(),Mc.copy(this.origin).sub(Pf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bc),a=Mc.dot(this.direction),c=-Mc.dot(bc),l=Mc.lengthSq(),A=Math.abs(1-o*o),h,f,u,d;if(A>0)if(h=o*c-a,f=o*a-c,d=r*A,h>=0)if(f>=-d)if(f<=d){let g=1/A;h*=g,f*=g,u=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l):f<=d?(h=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),u=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pf).addScaledVector(bc,f),u}intersectSphere(t,e){if(t.radius<0)return null;ks.subVectors(t.center,this.origin);let n=ks.dot(this.direction),s=ks.dot(ks)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),A>=0?(r=(t.min.y-f.y)*A,o=(t.max.y-f.y)*A):(r=(t.max.y-f.y)*A,o=(t.min.y-f.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,h=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,y=n.z-o.z,b=Math.abs(c),T=Math.abs(l),S=Math.abs(A),v,w,B,P,F,N,G,E,O,H,k,J;if(b>=T&&b>=S?(B=c,N=h,O=d,J=m,c>=0?(v=l,w=A,P=f,F=u,G=g,E=p,H=x,k=y):(v=A,w=l,P=u,F=f,G=p,E=g,H=y,k=x)):T>=S?(B=l,N=f,O=g,J=x,l>=0?(v=A,w=c,P=u,F=h,G=p,E=d,H=y,k=m):(v=c,w=A,P=h,F=u,G=d,E=p,H=m,k=y)):(B=A,N=u,O=p,J=y,A>=0?(v=c,w=l,P=h,F=f,G=d,E=g,H=m,k=x):(v=l,w=c,P=f,F=h,G=g,E=d,H=x,k=m)),B===0)return null;let V=v/B,K=w/B,nt=1/B,Mt=P-V*N,Wt=F-K*N,I=G-V*O,X=E-K*O,st=H-V*J,_t=k-K*J,j=st*X-_t*I,bt=Mt*_t-Wt*st,pe=I*Wt-X*Mt;if(s){if(j<0||bt<0||pe<0)return null}else if((j<0||bt<0||pe<0)&&(j>0||bt>0||pe>0))return null;let kt=j+bt+pe;if(kt===0)return null;let me=nt*(j*N+bt*O+pe*J);return(kt>0?me<0:me>0)?null:this.at(me/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=yA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xp=new Gt,Zr=new el,Sc=new Pi,yp=new R,Tc=new R,Ec=new R,Cc=new R,Bf=new R,Pc=new R,wp=new R,Bc=new R,Yt=class extends Ze{constructor(t=new ke,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=a[c],h=r[c];A!==0&&(Bf.fromBufferAttribute(h,t),o?Pc.addScaledVector(Bf,A):Pc.addScaledVector(Bf.sub(e),A))}e.add(Pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Zr.copy(t.ray).recast(t.near),!(Sc.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Sc,yp)===null||Zr.origin.distanceToSquared(yp)>(t.far-t.near)**2))&&(xp.copy(r).invert(),Zr.copy(t.ray).applyMatrix4(xp),!(n.boundingBox!==null&&Zr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,T=y;b<T;b+=3){let S=a.getX(b),v=a.getX(b+1),w=a.getX(b+2);s=Rc(this,m,t,n,l,A,h,S,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=d,m=g;p<m;p+=3){let x=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=Rc(this,o,t,n,l,A,h,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let b=x,T=y;b<T;b+=3){let S=b,v=b+1,w=b+2;s=Rc(this,m,t,n,l,A,h,S,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=d,m=g;p<m;p+=3){let x=p,y=p+1,b=p+2;s=Rc(this,o,t,n,l,A,h,x,y,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function vv(i,t,e,n,s,r,o,a){let c;if(t.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Tr,a),c===null)return null;Bc.copy(a),Bc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bc);return l<e.near||l>e.far?null:{distance:l,point:Bc.clone(),object:i}}function Rc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Tc),i.getVertexPosition(c,Ec),i.getVertexPosition(l,Cc);let A=vv(i,t,e,n,Tc,Ec,Cc,wp);if(A){let h=new R;Os.getBarycoord(wp,Tc,Ec,Cc,h),s&&(A.uv=Os.getInterpolatedAttribute(s,a,c,l,h,new yt)),r&&(A.uv1=Os.getInterpolatedAttribute(r,a,c,l,h,new yt)),o&&(A.normal=Os.getInterpolatedAttribute(o,a,c,l,h,new R),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};Os.getNormal(Tc,Ec,Cc,f.normal),A.face=f,A.barycoord=h}return A}var Ua=new Be,_p=new Be,bp=new Be,xv=new Be,Mp=new Gt,Ic=new R,Rf=new Pi,Sp=new Gt,If=new el,nl=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uf,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ts),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ic),this.boundingBox.expandByPoint(Ic)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ic),this.boundingSphere.expandByPoint(Ic)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rf.copy(this.boundingSphere),Rf.applyMatrix4(s),t.ray.intersectsSphere(Rf)!==!1&&(Sp.copy(s).invert(),If.copy(t.ray).applyMatrix4(Sp),!(this.boundingBox!==null&&If.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,If)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;_p.fromBufferAttribute(s.attributes.skinIndex,t),bp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ua.copy(e),e.set(0,0,0,0)):(Ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=_p.getComponent(r);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(xv.copy(Ua).applyMatrix4(Mp),o)}}return e.isVector4&&(e.w=Ua.w),e.applyMatrix4(this.bindMatrixInverse)}},to=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},jo=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,A=Cn,h,f){super(null,o,a,c,l,A,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new Gt,yv=new Gt,il=class i{constructor(t=[],e=[]){this.uuid=Js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:yv;Tp.multiplyMatrices(a,e[r]),Tp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new jo(e,t,t,Gi,Ii);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},mi=class extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Oo=new Gt,Ep=new Gt,Dc=[],Cp=new ts,wv=new Gt,Na=new Yt,ka=new Pi,vs=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),Cp.copy(t.boundingBox).applyMatrix4(Oo),this.boundingBox.union(Cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oo),ka.copy(t.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(n),t.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oo),Ep.multiplyMatrices(n,Oo),Na.matrixWorld=Ep,Na.raycast(t,Dc);for(let o=0,a=Dc.length;o<a;o++){let c=Dc[o];c.instanceId=r,c.object=this,e.push(c)}Dc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,EA,Ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jr=new Pi,_v=new yt(.5,.5),Lc=new R,_r=class{constructor(t=new $i,e=new $i,n=new $i,s=new $i,r=new $i,o=new $i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],h=r[5],f=r[6],u=r[7],d=r[8],g=r[9],p=r[10],m=r[11],x=r[12],y=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-o,u-A,m-d,T-x).normalize(),s[1].setComponents(l+o,u+A,m+d,T+x).normalize(),s[2].setComponents(l+a,u+h,m+g,T+y).normalize(),s[3].setComponents(l-a,u-h,m-g,T-y).normalize(),n)s[4].setComponents(c,f,p,b).normalize(),s[5].setComponents(l-c,u-f,m-p,T-b).normalize();else if(s[4].setComponents(l-c,u-f,m-p,T-b).normalize(),e===Ui)s[5].setComponents(l+c,u+f,m+p,T+b).normalize();else if(e===Xo)s[5].setComponents(c,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(t){jr.center.set(0,0,0);let e=_v.distanceTo(t.center);return jr.radius=.7071067811865476+e,jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lc.x=s.normal.x>0?t.max.x:t.min.x,Lc.y=s.normal.y>0?t.max.y:t.min.y,Lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pp=new Gt,jc=class i{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _r),n[s].setFromProjectionMatrix(Pp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _r),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sl=class extends Un{constructor(t=[],e=co,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ws=class extends Un{constructor(t,e,n=is,s,r,o,a=Cn,c=Cn,l,A=Hs,h=1){if(A!==Hs&&A!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rl=class extends Ws{constructor(t,e=is,n=co,s,r,o=Cn,a=Cn,c,l=Hs){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ol=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],h=[],f=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(A,3)),this.setAttribute("uv",new ge(h,2));function d(g,p,m,x,y,b,T,S,v,w,B){let P=b/v,F=T/w,N=b/2,G=T/2,E=S/2,O=v+1,H=w+1,k=0,J=0,V=new R;for(let K=0;K<H;K++){let nt=K*F-G;for(let Mt=0;Mt<O;Mt++){let Wt=Mt*P-N;V[g]=Wt*x,V[p]=nt*y,V[m]=E,l.push(V.x,V.y,V.z),V[g]=0,V[p]=0,V[m]=S>0?1:-1,A.push(V.x,V.y,V.z),h.push(Mt/v),h.push(1-K/w),k+=1}}for(let K=0;K<w;K++)for(let nt=0;nt<v;nt++){let Mt=f+nt+O*K,Wt=f+nt+O*(K+1),I=f+(nt+1)+O*(K+1),X=f+(nt+1)+O*K;c.push(Mt,Wt,X),c.push(Wt,I,X),J+=6}a.addGroup(u,J,B),u+=J,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xs=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,A=new yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let u=n+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[f]/t+1)/2,A.y=(o[f+1]/t+1)/2,c.push(A.x,A.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],h=[],f=[],u=[],d=0,g=[],p=n/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(u,2));function x(){let b=new R,T=new R,S=0,v=(e-t)/n;for(let w=0;w<=r;w++){let B=[],P=w/r,F=P*(e-t)+t;for(let N=0;N<=s;N++){let G=N/s,E=G*c+a,O=Math.sin(E),H=Math.cos(E);T.x=F*O,T.y=-P*n+p,T.z=F*H,h.push(T.x,T.y,T.z),b.set(O,v,H).normalize(),f.push(b.x,b.y,b.z),u.push(G,1-P),B.push(d++)}g.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let P=g[B][w],F=g[B+1][w],N=g[B+1][w+1],G=g[B][w+1];(t>0||B!==0)&&(A.push(P,F,G),S+=3),(e>0||B!==r-1)&&(A.push(F,N,G),S+=3)}l.addGroup(m,S,0),m+=S}function y(b){let T=d,S=new yt,v=new R,w=0,B=b===!0?t:e,P=b===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*P,0),f.push(0,P,0),u.push(.5,.5),d++;let F=d;for(let N=0;N<=s;N++){let E=N/s*c+a,O=Math.cos(E),H=Math.sin(E);v.x=B*H,v.y=p*P,v.z=B*O,h.push(v.x,v.y,v.z),f.push(0,P,0),S.x=O*.5+.5,S.y=H*.5*P+.5,u.push(S.x,S.y),d++}for(let N=0;N<s;N++){let G=T+N,E=F+N;b===!0?A.push(E,E+1,G):A.push(E+1,E,G),w+=3}l.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class i extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let A=n[s],f=n[s+1]-A,u=(o-A)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new Gt;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,A=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);A<=l&&(l=A,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},al=class extends Ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*A-u*h+this.aX,l=f*h+u*A+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends al{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,A,h){let f=(o-r)/l-(a-r)/(l+A)+(a-o)/A,u=(a-o)/A-(c-o)/(A+h)+(c-a)/h;f*=A,u*=A,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bp=new R,Rp=new R,Df=new uu,Lf=new uu,Ff=new uu,eo=class extends Ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,A;this.closed||a>0?l=s[(a-1)%r]:(Rp.subVectors(s[0],s[1]).add(s[0]),l=Rp);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(Bp.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=Bp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(A),u);g<1e-4&&(g=1),d<1e-4&&(d=g),p<1e-4&&(p=g),Df.initNonuniformCatmullRom(l.x,h.x,f.x,A.x,d,g,p),Lf.initNonuniformCatmullRom(l.y,h.y,f.y,A.y,d,g,p),Ff.initNonuniformCatmullRom(l.z,h.z,f.z,A.z,d,g,p)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(l.x,h.x,f.x,A.x,this.tension),Lf.initCatmullRom(l.y,h.y,f.y,A.y,this.tension),Ff.initCatmullRom(l.z,h.z,f.z,A.z,this.tension));return n.set(Df.calc(c),Lf.calc(c),Ff.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ip(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function bv(i,t){let e=1-i;return e*e*t}function Mv(i,t){return 2*(1-i)*i*t}function Sv(i,t){return i*i*t}function Va(i,t,e,n){return bv(i,t)+Mv(i,e)+Sv(i,n)}function Tv(i,t){let e=1-i;return e*e*e*t}function Ev(i,t){let e=1-i;return 3*e*e*i*t}function Cv(i,t){return 3*(1-i)*i*i*t}function Pv(i,t){return i*i*i*t}function Qa(i,t,e,n,s){return Tv(i,t)+Ev(i,e)+Cv(i,n)+Pv(i,s)}var tA=class extends Ni{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qa(t,s.x,r.x,o.x,a.x),Qa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eA=class extends Ni{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qa(t,s.x,r.x,o.x,a.x),Qa(t,s.y,r.y,o.y,a.y),Qa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nA=class extends Ni{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},iA=class extends Ni{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sA=class extends Ni{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Ni{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y),Va(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rA=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],A=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ip(a,c.x,l.x,A.x,h.x),Ip(a,c.y,l.y,A.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Bv=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:eo,CubicBezierCurve:tA,CubicBezierCurve3:eA,EllipseCurve:al,LineCurve:nA,LineCurve3:iA,QuadraticBezierCurve:sA,QuadraticBezierCurve3:ll,SplineCurve:rA});var Ie=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,h=t/a,f=e/c,u=[],d=[],g=[],p=[];for(let m=0;m<A;m++){let x=m*f-o;for(let y=0;y<l;y++){let b=y*h-r;d.push(b,-x,0),g.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let y=x+l*m,b=x+l*(m+1),T=x+1+l*(m+1),S=x+1+l*m;u.push(y,b,S),u.push(b,T,S)}this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},no=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],A=[],h=t,f=(e-t)/s,u=new R,d=new yt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;u.x=h*Math.cos(m),u.y=h*Math.sin(m),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,A.push(d.x,d.y)}h+=f}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let x=m+p,y=x,b=x+n+1,T=x+n+2,S=x+1;a.push(y,b,S),a.push(b,T,S)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ki=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],h=new R,f=new R,u=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let x=[],y=m/n,b=o+y*a,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let B=w/e,P=s+B*r;h.x=-S*Math.cos(P),h.y=T,h.z=S*Math.sin(P),d.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(B+v,1-y),x.push(l++)}A.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=A[m][x+1],b=A[m][x],T=A[m+1][x],S=A[m+1][x+1];(m!==0||o>0)&&u.push(y,b,S),(m!==n-1||c<Math.PI)&&u.push(b,T,S)}this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cl=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],A=[],h=[],f=new R,u=new R,d=new R;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let m=0;m<=s;m++){let x=m/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(u,f).normalize(),A.push(d.x,d.y,d.z),h.push(m/s),h.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let m=(s+1)*g+p-1,x=(s+1)*(g-1)+p-1,y=(s+1)*(g-1)+p,b=(s+1)*g+p;c.push(m,x,b),c.push(x,y,b)}this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(A,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ta=class i extends ke{constructor(t=new ll(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new yt,A=new R,h=[],f=[],u=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(u,2));function g(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),m()}function p(y){A=t.getPointAt(y/e,A);let b=o.normals[y],T=o.binormals[y];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,w=Math.sin(v),B=-Math.cos(v);c.x=B*b.x+w*T.x,c.y=B*b.y+w*T.y,c.z=B*b.z+w*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=A.x+n*c.x,a.y=A.y+n*c.y,a.z=A.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=s;b++){let T=(s+1)*(y-1)+(b-1),S=(s+1)*y+(b-1),v=(s+1)*y+b,w=(s+1)*(y-1)+b;d.push(T,S,w),d.push(S,v,w)}}function x(){for(let y=0;y<=e;y++)for(let b=0;b<=s;b++)l.x=y/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ho(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dp(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=ho(i[e]);for(let s in n)t[s]=n[s]}return t}function Dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ks={clone:ho,merge:Jn},Iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iv,this.fragmentShader=Dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=Rv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ea=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var io=class extends gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=yA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},na=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oA=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Go(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aA=class extends br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:r=t,a=2*e-n;break;case Gf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Of:o=t,c=2*n-e;break;case Gf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),g=d*d,p=g*d,m=-f*p+2*f*g-f*d,x=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*d+1,y=(-1-u)*p+(1.5+u)*g+.5*d,b=u*p-u*g;for(let T=0;T!==a;++T)r[T]=m*o[A+T]+x*o[l+T]+y*o[c+T]+b*o[h+T];return r}},lA=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),h=1-A;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*A;return r}},cA=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},AA=class extends br{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,h=this.outTangents;if(!A||!h){let d=(n-e)/(s-e),g=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*g+o[c+p]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let g=o[l+d],p=o[c+d],m=u*f+d*2,x=h[m],y=h[m+1],b=t*f+d*2,T=A[b],S=A[b+1],v=Fv(n,e,x,T,s);r[d]=Sm(v,g,y,S,p)}return r}};function Sm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Sm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Lv(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fc(t.settings)&&(n.settings={inTangents:Go(t.settings.inTangents,Array),outTangents:Go(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new AA(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break;case Nf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return Nf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fc(this.settings)&&(Lp(this.settings.inTangents,t),Lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fc(this.settings)&&(Fp(this.settings.inTangents,t),Fp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Og(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,u=h+n;for(let d=0;d!==n;++d){let g=e[h+d];if(g!==e[f+d]||g!==e[u+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=qc;var Mr=class extends Ri{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Wa;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var hA=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};hA.prototype.ValueTypeName="color";var fA=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};fA.prototype.ValueTypeName="number";var uA=class extends br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},Al=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uA(this.times,this.values,this.getValueSize(),t)}};Al.prototype.ValueTypeName="quaternion";Al.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ri{constructor(t,e,n){super(t,e,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Wa;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var dA=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};dA.prototype.ValueTypeName="vector";var pA=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],d=l[h+1];if(u.global&&(u.lastIndex=0),u.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tm=new pA,mA=class{constructor(t){this.manager=t!==void 0?t:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mA.DEFAULT_MATERIAL_NAME="__DEFAULT";var hl=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends hl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zf=new Gt,zp=new R,Up=new R,gA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zp.setFromMatrixPosition(t.matrixWorld),e.position.copy(zp),Up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Xo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zc=new R,Uc=new Ke,ds=new R,fl=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zc,Uc,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Uc,ds.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(zc,Uc,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Uc,ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new R,Np=new yt,kp=new yt,ii=class extends fl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vr.x,vr.y).multiplyScalar(-t/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-t/vr.z)}getViewSize(t,e){return this.getViewBounds(t,Np,kp),e.subVectors(kp,Np)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var so=class extends fl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hf=class extends gA{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends hl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ul=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ho=-90,Vo=1,sa=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(Ho,Vo,t,e);s.layers=this.layers,this.add(s);let r=new ii(Ho,Vo,t,e);r.layers=this.layers,this.add(r);let o=new ii(Ho,Vo,t,e);o.layers=this.layers,this.add(o);let a=new ii(Ho,Vo,t,e);a.layers=this.layers,this.add(a);let c=new ii(Ho,Vo,t,e);c.layers=this.layers,this.add(c);let l=new ii(Ho,Vo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,f,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},vA=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zv(){this._document.hidden===!1&&this.reset()}var pu="\\[\\]\\.:\\/",Uv=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",Nv="[^"+pu.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",mu),Ov=/(WCOD+)?/.source.replace("WCOD",Nv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Vv=new RegExp("^"+kv+Ov+Gv+Hv+"$"),Qv=["material","materials","bones","map"],Vf=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uv,"")}static parseTrackName(t){let e=Vv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Vf;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);var _u=class _u{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_u.prototype.isMatrix2=!0;var Qf=_u;function gu(i,t,e,n){let s=Wv(n);switch(e){case eu:return i*t;case EA:return i*t/s.components*s.byteLength;case CA:return i*t/s.components*s.byteLength;case Er:return i*t*2/s.components*s.byteLength;case PA:return i*t*2/s.components*s.byteLength;case nu:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case BA:return i*t*4/s.components*s.byteLength;case _l:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case IA:case LA:return Math.max(i,16)*Math.max(t,8)/4;case RA:case DA:return Math.max(i,8)*Math.max(t,8)/2;case FA:case zA:case NA:case kA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case UA:case Tl:case OA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case GA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case HA:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case VA:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case QA:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case WA:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case XA:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case YA:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qA:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case JA:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case KA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ZA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $A:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(i){switch(i){case gi:case Zf:return{byteLength:1,components:1};case la:case jf:case gn:return{byteLength:2,components:1};case SA:case TA:return{byteLength:2,components:4};case is:case MA:case Ii:return{byteLength:4,components:1};case $f:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kv(i){let t=new WeakMap;function e(a,c){let l=a.array,A=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,A),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let A=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,A);else{h.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<h.length;u++){let d=h[f],g=h[u];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,h[f]=g)}h.length=f+1;for(let u=0,d=h.length;u<d;u++){let g=h[u];i.bufferSubData(l,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jv=`#ifdef USE_ALPHAHASH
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
#endif`,$v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
}`,Jx=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
}`,sy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,by=`#define TOON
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
}`,My=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Zv,alphahash_pars_fragment:jv,alphamap_fragment:$v,alphamap_pars_fragment:tx,alphatest_fragment:ex,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:sx,batching_pars_vertex:rx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:Ax,bumpmap_pars_fragment:hx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:vx,color_vertex:xx,common:yx,defaultnormal_vertex:wx,displacementmap_pars_vertex:_x,displacementmap_vertex:bx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:Tx,colorspace_pars_fragment:Ex,envmap_fragment:Cx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Bx,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Dx,fog_pars_vertex:Lx,fog_fragment:Fx,fog_pars_fragment:zx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Nx,lights_lambert_fragment:kx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Gx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Qx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:Yx,lights_physical_pars_fragment:qx,lights_fragment_begin:Jx,lights_fragment_maps:Kx,lights_fragment_end:Zx,lightprobes_pars_fragment:jx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:l1,morphinstance_vertex:c1,morphcolor_vertex:A1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:u1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:v1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:b1,opaque_fragment:M1,packing:S1,premultiplied_alpha_fragment:T1,project_vertex:E1,dithering_fragment:C1,dithering_pars_fragment:P1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:D1,shadowmap_vertex:L1,shadowmask_pars_fragment:F1,skinbase_vertex:z1,skinning_pars_vertex:U1,skinning_vertex:N1,skinnormal_vertex:k1,specularmap_fragment:O1,specularmap_pars_fragment:G1,tonemapping_fragment:H1,tonemapping_pars_fragment:V1,transmission_fragment:Q1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:Y1,uv_vertex:q1,worldpos_vertex:J1,background_vert:K1,background_frag:Z1,backgroundCube_vert:j1,backgroundCube_frag:$1,cube_vert:ty,cube_frag:ey,depth_vert:ny,depth_frag:iy,distance_vert:sy,distance_frag:ry,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:Ay,meshbasic_frag:hy,meshlambert_vert:fy,meshlambert_frag:uy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:vy,meshphong_frag:xy,meshphysical_vert:yy,meshphysical_frag:wy,meshtoon_vert:_y,meshtoon_frag:by,points_vert:My,points_frag:Sy,shadow_vert:Ty,shadow_frag:Ey,sprite_vert:Cy,sprite_frag:Py},Tt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},_s={basic:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Jn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Jn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new xt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Jn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Jn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Jn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Jn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Jn([Tt.common,Tt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Jn([Tt.lights,Tt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};_s.physical={uniforms:Jn([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var lh={r:0,b:0,g:0},By=new Gt,Jm=new Kt;Jm.set(-1,0,0,0,1,0,0,0,1);function Ry(i,t,e,n,s,r){let o=new xt(0),a=s===!0?0:1,c,l,A=null,h=0,f=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let b=x.backgroundBlurriness>0;y=t.get(y,b)}return y}function d(x){let y=!1,b=u(x);b===null?p(o,a):b&&b.isColor&&(p(b,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){let b=u(y);b&&b.isCubeTexture?(l===void 0&&(l=new Yt(new Bi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ho(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(y.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jm),l.material.toneMapped=oe.getTransfer(b.colorSpace)!==we,(A!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,A=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Yt(new Ie(2,2),new Oe({name:"BackgroundMaterial",uniforms:ho(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(b.colorSpace)!==we,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(A!==b||h!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,A=b,h=b.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(lh,du(i)),e.buffers.color.setClear(lh.r,lh.g,lh.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:d,addToRenderList:g,dispose:m}}function Iy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(F,N,G,E,O){let H=!1,k=h(F,E,G,N);r!==k&&(r=k,l(r.object)),H=u(F,E,G,O),H&&d(F,E,G,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(F,N,G,E),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function A(F){return i.deleteVertexArray(F)}function h(F,N,G,E){let O=E.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let k=F.isInstancedMesh===!0?F.id:0,J=H[k];J===void 0&&(J={},H[k]=J);let V=J[G.id];V===void 0&&(V={},J[G.id]=V);let K=V[O];return K===void 0&&(K=f(c()),V[O]=K),K}function f(F){let N=[],G=[],E=[];for(let O=0;O<e;O++)N[O]=0,G[O]=0,E[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:E,object:F,attributes:{},index:null}}function u(F,N,G,E){let O=r.attributes,H=N.attributes,k=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let nt=O[V],Mt=H[V];if(Mt===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(Mt=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(Mt=F.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==E}function d(F,N,G,E){let O={},H=N.attributes,k=0,J=G.getAttributes();for(let V in J)if(J[V].location>=0){let nt=H[V];nt===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),O[V]=Mt,k++}r.attributes=O,r.attributesNum=k,r.index=E}function g(){let F=r.newAttributes;for(let N=0,G=F.length;N<G;N++)F[N]=0}function p(F){m(F,0)}function m(F,N){let G=r.newAttributes,E=r.enabledAttributes,O=r.attributeDivisors;G[F]=1,E[F]===0&&(i.enableVertexAttribArray(F),E[F]=1),O[F]!==N&&(i.vertexAttribDivisor(F,N),O[F]=N)}function x(){let F=r.newAttributes,N=r.enabledAttributes;for(let G=0,E=N.length;G<E;G++)N[G]!==F[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function y(F,N,G,E,O,H,k){k===!0?i.vertexAttribIPointer(F,N,G,O,H):i.vertexAttribPointer(F,N,G,E,O,H)}function b(F,N,G,E){g();let O=E.attributes,H=G.getAttributes(),k=N.defaultAttributeValues;for(let J in H){let V=H[J];if(V.location>=0){let K=O[J];if(K===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let nt=K.normalized,Mt=K.itemSize,Wt=t.get(K);if(Wt===void 0)continue;let I=Wt.buffer,X=Wt.type,st=Wt.bytesPerElement,_t=X===i.INT||X===i.UNSIGNED_INT||K.gpuType===MA;if(K.isInterleavedBufferAttribute){let j=K.data,bt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,pe=K.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let kt=0;kt<V.locationSize;kt++)m(V.location+kt,j.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let kt=0;kt<V.locationSize;kt++)p(V.location+kt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let kt=0;kt<V.locationSize;kt++)y(V.location+kt,Mt/V.locationSize,X,nt,bt*st,(pe+Mt/V.locationSize*kt)*st,_t)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)m(V.location+j,K.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<V.locationSize;j++)p(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,I);for(let j=0;j<V.locationSize;j++)y(V.location+j,Mt/V.locationSize,X,nt,Mt*st,Mt/V.locationSize*j*st,_t)}}else if(k!==void 0){let nt=k[J];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}x()}function T(){B();for(let F in n){let N=n[F];for(let G in N){let E=N[G];for(let O in E){let H=E[O];for(let k in H)A(H[k].object),delete H[k];delete E[O]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let N=n[F.id];for(let G in N){let E=N[G];for(let O in E){let H=E[O];for(let k in H)A(H[k].object),delete H[k];delete E[O]}}delete n[F.id]}function v(F){for(let N in n){let G=n[N];for(let E in G){let O=G[E];if(O[F.id]===void 0)continue;let H=O[F.id];for(let k in H)A(H[k].object),delete H[k];delete O[F.id]}}}function w(F){for(let N in n){let G=n[N],E=F.isInstancedMesh===!0?F.id:0,O=G[E];if(O!==void 0){for(let H in O){let k=O[H];for(let J in k)A(k[J].object),delete k[J];delete O[H]}delete G[E],Object.keys(G).length===0&&delete n[N]}}}function B(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function Dy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let f=0;for(let u=0;u<A;u++)f+=l[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ly(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Gi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gi&&v!==Ii&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(Qt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:S}}function Fy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $i,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||n!==0||s;return s=f,n=h.length,u},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=A(h,f,0)},this.setState=function(h,f,u){let d=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||d===null||d.length===0||r&&!p)r?A(null):l();else{let x=r?0:n,y=x*4,b=m.clippingState||null;c.value=b,b=A(d,f,y,u);for(let T=0;T!==y;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(h,f,u,d){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,d!==!0||p===null){let m=u+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=u;y!==g;++y,b+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Il=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Xs});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===ns&&(e.minFilter=si),new sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Em=256,zy=3,Uy=20,Km=256,Zm=16,Ny=3,ky=new R,Oy=new xt,Aa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new Yt(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(Oy));let p=new sa(n,s,A);return p.position.copy(a),p.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Em,Au(t))}_fromTexture(t,e){t.mapping===co||t.mapping===aa?this._setSize(t.image.length===0?Em:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cm(t,!1,!1),n=Math.log2(t)-zy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===co||t.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gy(),this._integrationMaterial=Hy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ny)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Km*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cm(i,t,e){return new Il(i,{minFilter:ns,generateMipmaps:t,type:gn,colorSpace:Xa,depthBuffer:e})}function Dl(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:mn,blending:Xs,depthTest:!1,depthWrite:!1})}function Gy(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Km}u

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
	`)}function Hy(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zm}},`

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
	`)}function Vy(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function Pm(){return Dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(){return Dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===wA||u===_A)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let g=new Il(d.height);return g.fromEquirectangularTexture(i,f),t.set(f,g),f.addEventListener("dispose",l),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===wA||u===_A,g=u===co||u===aa;if(d||g){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Aa(i)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return d&&x&&x.height>0||g&&x&&c(x)?(n===null&&(n=new Aa(i)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",A),p.texture):null}}}return f}function a(f,u){return u===wA?f.mapping=co:u===_A&&(f.mapping=aa),f}function c(f){let u=0,d=6;for(let g=0;g<d;g++)f[g]!==void 0&&u++;return u===d}function l(f){let u=f.target;u.removeEventListener("dispose",l);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function A(f){let u=f.target;u.removeEventListener("dispose",A);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Wy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oa("WebGLRenderer: "+n+" extension not supported."),s}}}function Xy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function h(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let x=g!==null?g.array.length:p.array.length/3-1,y=p.count>=65535?tl:$a,b=new y(Math.ceil(x/3)*6,1),T=b.array;if(g!==null){let v=g.array;m=g.version;for(let w=0,B=0;w<x;w+=3){let P=v[w+0],F=v[w+1],N=v[w+2];T[B++]=P,T[B++]=F,T[B++]=F,T[B++]=N,T[B++]=N,T[B++]=P}}else{m=p.version;for(let v=0,w=0;v<x;v+=3){let B=v+0,P=v+1,F=v+2;T[w++]=B,T[w++]=P,T[w++]=P,T[w++]=F,T[w++]=F,T[w++]=B}}b.version=m;let S=r.get(d);S&&t.remove(S),r.set(d,b)}function f(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&h(d)}else h(d);return r.get(d)}function u(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:l,update:A,getWireframeAttribute:f,dispose:u}}function Yy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,h*o,u),e.update(f,n,u))}function A(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,u);let g=0;for(let p=0;p<u;p++)g+=f[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function qy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jy(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=A!==void 0?A.length:0,f=n.get(a);if(f===void 0||f.count!==h){let B=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),d===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*h),v=new Ka(S,b,T,h);v.type=Ii,v.needsUpdate=!0;let w=y*4;for(let P=0;P<h;P++){let F=p[P],N=m[P],G=x[P],E=b*T*4*P;for(let O=0;O<F.count;O++){let H=O*w;u===!0&&(s.fromBufferAttribute(F,O),S[E+H+0]=s.x,S[E+H+1]=s.y,S[E+H+2]=s.z,S[E+H+3]=0),d===!0&&(s.fromBufferAttribute(N,O),S[E+H+4]=s.x,S[E+H+5]=s.y,S[E+H+6]=s.z,S[E+H+7]=0),g===!0&&(s.fromBufferAttribute(G,O),S[E+H+8]=s.x,S[E+H+9]=s.y,S[E+H+10]=s.z,S[E+H+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new yt(b,T)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let d=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ky(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==A&&(t.update(f),r.set(f,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==A&&(u.update(),r.set(u,A))}return f}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var Zy={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function jy(i,t,e,n,s,r){let o=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new ke;A.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new ge([0,2,0,0,2,0],2));let h=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Yt(A,h),u=new so(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,x=null,y=[],b=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),c!==null&&c.setSize(T,S);for(let v=0;v<y.length;v++){let w=y[v];w.setSize&&w.setSize(T,S)}},this.setEffects=function(T){y=T,b=y.length>0&&y[0].isRenderPass===!0;let S=o.width,v=o.height;y.length>0&&a===null&&(a=new tn(S,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new tn(S,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(B=>B.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ws(S,v),r===!0&&(l.format=Ys,l.type=Ao)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let B=0;B<y.length;B++){let P=y[B];P.setSize&&P.setSize(S,v),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(T,S){if(p||T.toneMapping===ys&&y.length===0)return!1;if(x=S,S!==null){let v=S.width,w=S.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return b===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ys,!0},this.hasRenderPass=function(){return b},this.end=function(T,S){T.toneMapping=m,p=!0;let v=o,w=a;for(let B=0;B<y.length;B++){let P=y[B];P.enabled!==!1&&(P.render(T,w,v,S),P.needsSwap!==!1&&(v=w,w=w===a?c:a))}if(d!==T.outputColorSpace||g!==T.toneMapping){d=T.outputColorSpace,g=T.toneMapping,h.defines={},oe.getTransfer(d)===we&&(h.defines.SRGB_TRANSFER="");let B=Zy[g];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(f,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A.dispose(),h.dispose()}}var jm=new Un,$m=new Ws(1,1),t0=new rl(1),e0=new Ka,n0=new Zc,i0=new sl,Rm=[],Im=[],Dm=new Float32Array(16),Lm=new Float32Array(9),Fm=new Float32Array(4);function ha(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rm[s];if(r===void 0&&(r=new Float32Array(s),Rm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=Im[t];e===void 0&&(e=new Int32Array(t),Im[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function ew(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function nw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function iw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;Fm.set(n),i.uniformMatrix2fv(this.addr,!1,Fm),xn(e,n)}}function sw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;Lm.set(n),i.uniformMatrix3fv(this.addr,!1,Lm),xn(e,n)}}function rw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;Dm.set(n),i.uniformMatrix4fv(this.addr,!1,Dm),xn(e,n)}}function ow(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function aw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function lw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function cw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Aw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function fw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function uw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function fh(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function dw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fh($m):r=jm,e.setTexture2D(t||r,s)}function pw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||n0,s)}function mw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fh(t0):r=i0,e.setTextureCube(t||r,s)}function gw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||e0,s)}function vw(i){switch(i){case 5126:return $y;case 35664:return tw;case 35665:return ew;case 35666:return nw;case 35674:return iw;case 35675:return sw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return aw;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return Aw;case 36294:return hw;case 36295:return fw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function xw(i,t){i.uniform1fv(this.addr,t)}function yw(i,t){let e=ha(t,this.size,2);i.uniform2fv(this.addr,e)}function ww(i,t){let e=ha(t,this.size,3);i.uniform3fv(this.addr,e)}function _w(i,t){let e=ha(t,this.size,4);i.uniform4fv(this.addr,e)}function bw(i,t){let e=ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mw(i,t){let e=ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sw(i,t){let e=ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tw(i,t){i.uniform1iv(this.addr,t)}function Ew(i,t){i.uniform2iv(this.addr,t)}function Cw(i,t){i.uniform3iv(this.addr,t)}function Pw(i,t){i.uniform4iv(this.addr,t)}function Bw(i,t){i.uniform1uiv(this.addr,t)}function Rw(i,t){i.uniform2uiv(this.addr,t)}function Iw(i,t){i.uniform3uiv(this.addr,t)}function Dw(i,t){i.uniform4uiv(this.addr,t)}function Lw(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fh($m):o=jm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Fw(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||n0,r[o])}function zw(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fh(t0):o=i0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Uw(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||e0,r[o])}function Nw(i){switch(i){case 5126:return xw;case 35664:return yw;case 35665:return ww;case 35666:return _w;case 35674:return bw;case 35675:return Mw;case 35676:return Sw;case 5124:case 35670:return Tw;case 35667:case 35671:return Ew;case 35668:case 35672:return Cw;case 35669:case 35673:return Pw;case 5125:return Bw;case 36294:return Rw;case 36295:return Iw;case 36296:return Dw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Uw}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vw(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nw(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function zm(i,t){i.seq.push(t),i.map[t.id]=t}function kw(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),o=bu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zm(e,l===void 0?new Su(a,i,t):new Tu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Eu(a),zm(e,h)),e=h}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);kw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Um(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ow=37297,Gw=0;function Hw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nm=new Kt;function Vw(i){oe._getMatrix(Nm,oe.workingColorSpace,i);let t=`mat3( ${Nm.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ya:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function km(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hw(i.getShaderSource(t),a)}else return r}function Qw(i,t){let e=Vw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ww={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[vl]:"ACESFilmic",[yl]:"AgX",[lo]:"Neutral",[xl]:"Custom"};function Xw(i,t){let e=Ww[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new R;function Yw(){oe.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function Jw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rl(i){return i!==""}function Om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(Zw,jw)}function jw(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var $w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(i){return i.replace($w,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e_={[oo]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function n_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[aa]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[yA]:"ENVMAP_BLENDING_MULTIPLY",[am]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=n_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=s_(e),h=o_(e),f=qw(e),u=Jw(r),d=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rl).join(`
`),p.length>0&&(p+=`
`)):(g=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),p=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?se.tonemapping_pars_fragment:"",e.toneMapping!==ys?Xw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Qw("linearToOutputTexel",e.outputColorSpace),Yw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rl).join(`
`)),o=Cu(o),o=Om(o,e),o=Gm(o,e),a=Cu(a),a=Om(a,e),a=Gm(a,e),o=Hm(o),a=Hm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+g+o,y=m+p+a,b=Um(s,s.VERTEX_SHADER,x),T=Um(s,s.FRAGMENT_SHADER,y);s.attachShader(d,b),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(T)||"",E=F.trim(),O=N.trim(),H=G.trim(),k=!0,J=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,T);else{let V=km(s,b,"vertex"),K=km(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+E+`
`+V+`
`+K)}else E!==""?Qt("WebGLProgram: Program Info Log:",E):(O===""||H==="")&&(J=!1);J&&(P.diagnostics={runnable:k,programLog:E,vertexShader:{log:O,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(T),v=new ca(s,d),w=Kw(s,d)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,Ow)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gw++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=T,this}var l_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bu(t),e.set(t,n)),n}},Bu=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function c_(i){return i===Er||i===Tl||i===El}function A_(i,t,e,n,s,r){let o=new Za,a=new Pu,c=new Set,l=[],A=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,w,B,P,F,N){let G=P.fog,E=F.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||O,H),J=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let K=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,nt=K!==void 0?K.length:0,Mt=0;E.morphAttributes.position!==void 0&&(Mt=1),E.morphAttributes.normal!==void 0&&(Mt=2),E.morphAttributes.color!==void 0&&(Mt=3);let Wt,I,X,st;if(J){let St=_s[J];Wt=St.vertexShader,I=St.fragmentShader}else{Wt=v.vertexShader,I=v.fragmentShader;let St=a.getVertexShaderStage(v),Pe=a.getFragmentShaderStage(v);a.update(v,St,Pe),X=St.id,st=Pe.id}let _t=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),bt=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,kt=!!v.map,me=!!v.matcap,Ce=!!k,ne=Ce&&k.isPMREMTexture===!0,hn=!!v.aoMap,Je=!!v.lightMap,Vn=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,Ti=!!v.displacementMap,$e=!!v.emissiveMap,Qn=!!v.metalnessMap,di=!!v.roughnessMap,fn=v.anisotropy>0,U=v.clearcoat>0,ti=v.diffuseRoughness>0,Re=v.dispersion>0,Se=v.retroreflectivity>0,pt=v.iridescence>0,un=v.sheen>0,Xt=v.transmission>0,Zt=fn&&!!v.anisotropyMap,C=U&&!!v.clearcoatMap,_=U&&!!v.clearcoatNormalMap,W=U&&!!v.clearcoatRoughnessMap,ot=ti&&!!v.diffuseRoughnessMap,it=pt&&!!v.iridescenceMap,ht=pt&&!!v.iridescenceThicknessMap,gt=un&&!!v.sheenColorMap,$=un&&!!v.sheenRoughnessMap,tt=!!v.specularMap,ut=!!v.specularColorMap,L=!!v.specularIntensityMap,et=Xt&&!!v.transmissionMap,Z=Xt&&!!v.thicknessMap,dt=!!v.gradientMap,ct=!!v.alphaMap,ft=v.alphaTest>0,zt=!!v.alphaHash,ie=!!v.extensions,at=ys;v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(at=i.toneMapping);let Vt=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ee={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:I,defines:v.defines,customVertexShaderID:X,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:bt,instancingColor:bt&&F.instanceColor!==null,instancingMorph:bt&&F.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:me,envMap:Ce,envMapMode:Ce&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?Vt.length-1:null,envMapSize:ne?Vt[0].width:null,aoMap:hn,lightMap:Je,bumpMap:Vn,normalMap:Ue,displacementMap:Ti,emissiveMap:$e,normalMapObjectSpace:Ue&&v.normalMapType===fm,normalMapTangentSpace:Ue&&v.normalMapType===Cl,packedNormalMap:Ue&&v.normalMapType===Cl&&c_(v.normalMap.format),metalnessMap:Qn,roughnessMap:di,anisotropy:fn,anisotropyMap:Zt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:ti,diffuseRoughnessMap:ot,dispersion:Re,retroreflection:Se,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:un,sheenColorMap:gt,sheenRoughnessMap:$,specularMap:tt,specularColorMap:ut,specularIntensityMap:L,transmission:Xt,transmissionMap:et,thicknessMap:Z,gradientMap:dt,opaque:v.transparent===!1&&v.blending===oa&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:zt,combine:v.combine,mapUv:kt&&u(v.map.channel),aoMapUv:hn&&u(v.aoMap.channel),lightMapUv:Je&&u(v.lightMap.channel),bumpMapUv:Vn&&u(v.bumpMap.channel),normalMapUv:Ue&&u(v.normalMap.channel),displacementMapUv:Ti&&u(v.displacementMap.channel),emissiveMapUv:$e&&u(v.emissiveMap.channel),metalnessMapUv:Qn&&u(v.metalnessMap.channel),roughnessMapUv:di&&u(v.roughnessMap.channel),anisotropyMapUv:Zt&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(v.sheenRoughnessMap.channel),specularMapUv:tt&&u(v.specularMap.channel),specularColorMapUv:ut&&u(v.specularColorMap.channel),specularIntensityMapUv:L&&u(v.specularIntensityMap.channel),transmissionMapUv:et&&u(v.transmissionMap.channel),thicknessMapUv:Z&&u(v.thicknessMap.channel),alphaMapUv:ct&&u(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ue||fn),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!E.attributes.uv&&(kt||ct),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:$e&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===en,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function g(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)w.push(B),w.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(p(w,v),m(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let w=f[v.type],B;if(w){let P=_s[w];B=Ks.clone(P.uniforms)}else B=v.uniforms;return B}function y(v,w){let B=A.get(w);return B!==void 0?++B.usedTimes:(B=new a_(i,w,v,s),l.push(B),A.set(w,B)),B}function b(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),A.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:S}}function h_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,g,p,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=d,x.materialVariant=o(f),x.groupOrder=g,x.renderOrder=f.renderOrder,x.z=p,x.group=m),t++,x}function c(f,u,d,g,p,m,x){x.reversedDepth===!0&&(p=-p);let y=a(f,u,d,g,p,m);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):e.push(y)}function l(f,u,d,g,p,m){let x=a(f,u,d,g,p,m);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function A(f,u){e.length>1&&e.sort(f||f_),n.length>1&&n.sort(u||Qm),s.length>1&&s.sort(u||Qm)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function u_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wm,i.set(n,[o])):s>=r.length?(o=new Wm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new xt};break;case"SpotLight":e={position:new R,direction:new R,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v_(i){let t=new d_,e=p_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Gt,o=new Gt;function a(l){let A=0,h=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,d=0,g=0,p=0,m=0,x=0,y=0,b=0,T=0,S=0,v=0,w=0,B=0,P=0;l.sort(g_);for(let N=0,G=l.length;N<G;N++){let E=l[N],O=E.color,H=E.intensity,k=E.distance,J=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Er?J=E.shadow.map.texture:J=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)A+=O.r*H,h+=O.g*H,f+=O.b*H;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],H);P++}else if(E.isSunLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let K=E.shadow,nt=e.get(E);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[d]=nt,n.sunShadowMap[d]=J;let Mt=K.getViewportCount();for(let Wt=0;Wt<Mt;Wt++)n.sunShadowMatrix[g+Wt]=K.getMatrix(Wt),n.sunShadowCascade[g+Wt]=K._cascadeData[Wt];g+=Mt,d++}n.sun[u]=V,u++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let K=E.shadow,nt=e.get(E);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=E.shadow.matrix,T++}n.directional[p]=V,p++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(O).multiplyScalar(H),V.distance=k,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[x]=V;let K=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,K.updateMatrices(E),E.castShadow&&B++),n.spotLightMatrix[x]=K.matrix,E.castShadow){let nt=e.get(E);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=J,v++}x++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(O).multiplyScalar(H),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[y]=V,y++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let K=E.shadow,nt=e.get(E);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,nt.shadowCameraNear=K.camera.near,nt.shadowCameraFar=K.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=V,m++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(H),V.groundColor.copy(E.groundColor).multiplyScalar(H),n.hemi[b]=V,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.sunLength!==u||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==y||F.hemiLength!==b||F.numSunShadows!==d||F.numDirectionalShadows!==T||F.numPointShadows!==S||F.numSpotShadows!==v||F.numSpotMaps!==w||F.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=P,F.sunLength=u,F.directionalLength=p,F.pointLength=m,F.spotLength=x,F.rectAreaLength=y,F.hemiLength=b,F.numSunShadows=d,F.numDirectionalShadows=T,F.numPointShadows=S,F.numSpotShadows=v,F.numSpotMaps=w,F.numLightProbes=P,n.version=m_++)}function c(l,A){let h=0,f=0,u=0,d=0,g=0,p=0,m=A.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let b=l[x];if(b.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(b.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function Xm(i){let t=new v_(i),e=[],n=[],s=[];function r(h){A.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function x_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xm(i),t.set(s,[a])):r>=o.length?(a=new Xm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`,__=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],b_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Ym=new Gt,Bl=new R,Mu=new R;function M_(i,t,e){let n=new _r,s=new yt,r=new yt,o=new Be,a=new na,c=new oA,l={},A=e.maxTextureSize,h={[Tr]:mn,[mn]:Tr,[en]:en},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:y_,fragmentShader:w_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new ke;d.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Yt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(S,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Hp&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let B=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Xs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=m!==this.type;G&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(O=>O.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,O=S.length;E<O;E++){let H=S[E],k=H.shadow;if(k===void 0){Qt("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();s.multiply(J),r.copy(k.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/J.y),s.y=r.y*J.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ra){if(H.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new tn(s.x,s.y,{format:Er,type:gn,minFilter:si,magFilter:si,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Ws(s.x,s.y,Ii),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Hs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Cn,k.map.depthTexture.magFilter=Cn}else H.isPointLight?(k.map=new Il(s.x),k.map.depthTexture=new rl(s.x,is)):(k.map=new tn(s.x,s.y),k.map.depthTexture=new Ws(s.x,s.y,is)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Hs,this.type===oo?(k.map.depthTexture.compareFunction=V?ru:su,k.map.depthTexture.minFilter=si,k.map.depthTexture.magFilter=si):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Cn,k.map.depthTexture.magFilter=Cn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,w);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Mt=0;Mt<K;Mt++){let Wt=k.getCamera(Mt);if(H.isPointLight){let I=k.camera,X=k.matrix,st=H.distance||I.far;st!==I.far&&(I.far=st,I.updateProjectionMatrix()),Bl.setFromMatrixPosition(H.matrixWorld),I.position.copy(Bl),Mu.copy(I.position),Mu.add(__[Mt]),I.up.copy(b_[Mt]),I.lookAt(Mu),I.updateMatrixWorld(),X.makeTranslation(-Bl.x,-Bl.y,-Bl.z),Ym.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ym,I.coordinateSystem,I.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(k.map),i.clear());let I=k.getViewport(Mt);o.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),N.viewport(o)}n=k.getFrustum(Mt),b(v,w,Wt,H,nt,this.type)}k.isPointLightShadow!==!0&&this.type===ra&&x(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(B,P,F)};function x(S,v){let w=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new tn(s.x,s.y,{format:Er,type:gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,w,f,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,w,u,g,null)}function y(S,v,w,B){let P=null,F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)P=F;else if(P=w.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=P.uuid,G=v.uuid,E=l[N];E===void 0&&(E={},l[N]=E);let O=E[G];O===void 0&&(O=P.clone(),E[G]=O,v.addEventListener("dispose",T)),P=O}if(P.visible=v.visible,P.wireframe=v.wireframe,B===ra?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=w}return P}function b(S,v,w,B,P,F){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===ra)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let E=t.update(S),O=S.material;if(Array.isArray(O)){let H=E.groups;for(let k=0,J=H.length;k<J;k++){let V=H[k],K=O[V.materialIndex];if(K&&K.visible){let nt=y(S,K,B,F);S.onBeforeShadow(i,S,v,w,E,nt,V),i.renderBufferDirect(w,null,E,nt,S,V),S.onAfterShadow(i,S,v,w,E,nt,V)}}}else if(O.visible){let H=y(S,O,B,F);S.onBeforeShadow(i,S,v,w,E,H,null),i.renderBufferDirect(w,null,E,H,S,null),S.onAfterShadow(i,S,v,w,E,H,null)}}let G=S.children;for(let E=0,O=G.length;E<O;E++)b(G[E],v,w,B,P,F)}function T(S){S.target.removeEventListener("dispose",T);for(let w in l){let B=l[w],P=S.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function S_(i,t){function e(){let L=!1,et=new Be,Z=null,dt=new Be(0,0,0,0);return{setMask:function(ct){Z!==ct&&!L&&(i.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){L=ct},setClear:function(ct,ft,zt,ie,at){at===!0&&(ct*=ie,ft*=ie,zt*=ie),et.set(ct,ft,zt,ie),dt.equals(et)===!1&&(i.clearColor(ct,ft,zt,ie),dt.copy(et))},reset:function(){L=!1,Z=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,Z=null,dt=null,ct=null;return{setReversed:function(ft){if(et!==ft){let zt=t.get("EXT_clip_control");ft?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),et=ft;let ie=ct;ct=null,this.setClear(ie)}},getReversed:function(){return et},setTest:function(ft){ft?j(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!L&&(i.depthMask(ft),Z=ft)},setFunc:function(ft){if(et&&(ft=_m[ft]),dt!==ft){switch(ft){case Oc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Wo:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){ct!==ft&&(ct=ft,et&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,Z=null,dt=null,ct=null,et=!1}}}function s(){let L=!1,et=null,Z=null,dt=null,ct=null,ft=null,zt=null,ie=null,at=null;return{setTest:function(Vt){L||(Vt?j(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!L&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,ee,St){(Z!==Vt||dt!==ee||ct!==St)&&(i.stencilFunc(Vt,ee,St),Z=Vt,dt=ee,ct=St)},setOp:function(Vt,ee,St){(ft!==Vt||zt!==ee||ie!==St)&&(i.stencilOp(Vt,ee,St),ft=Vt,zt=ee,ie=St)},setLocked:function(Vt){L=Vt},setClear:function(Vt){at!==Vt&&(i.clearStencil(Vt),at=Vt)},reset:function(){L=!1,et=null,Z=null,dt=null,ct=null,ft=null,zt=null,ie=null,at=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},h={},f={},u=new WeakMap,d=[],g=null,p=!1,m=null,x=null,y=null,b=null,T=null,S=null,v=null,w=new xt(0,0,0),B=0,P=!1,F=null,N=null,G=null,E=null,O=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=J>=2);let K=null,nt={},Mt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),I=new Be().fromArray(Mt),X=new Be().fromArray(Wt);function st(L,et,Z,dt){let ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Z;zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(et+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}let _t={};_t[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Wo),Vn(!1),Ue(Wf),j(i.CULL_FACE),hn(Xs);function j(L){A[L]!==!0&&(i.enable(L),A[L]=!0)}function bt(L){A[L]!==!1&&(i.disable(L),A[L]=!1)}function pe(L,et){return f[L]!==et?(i.bindFramebuffer(L,et),f[L]=et,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function kt(L,et){let Z=d,dt=!1;if(L){Z=u.get(et),Z===void 0&&(Z=[],u.set(et,Z));let ct=L.textures;if(Z.length!==ct.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,zt=ct.length;ft<zt;ft++)Z[ft]=i.COLOR_ATTACHMENT0+ft;Z.length=ct.length,dt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Z)}function me(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ce={[ao]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};Ce[Xp]=i.MIN,Ce[Yp]=i.MAX;let ne={[qp]:i.ZERO,[Jp]:i.ONE,[Kp]:i.SRC_COLOR,[qf]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[tm]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[Jf]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function hn(L,et,Z,dt,ct,ft,zt,ie,at,Vt){if(L===Xs){p===!0&&(bt(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),L!==Vp){if(L!==m||Vt!==P){if((x!==ao||T!==ao)&&(i.blendEquation(i.FUNC_ADD),x=ao,T=ao),Vt)switch(L){case oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",L);break}else switch(L){case oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xf:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yf:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",L);break}y=null,b=null,S=null,v=null,w.set(0,0,0),B=0,m=L,P=Vt}return}ct=ct||et,ft=ft||Z,zt=zt||dt,(et!==x||ct!==T)&&(i.blendEquationSeparate(Ce[et],Ce[ct]),x=et,T=ct),(Z!==y||dt!==b||ft!==S||zt!==v)&&(i.blendFuncSeparate(ne[Z],ne[dt],ne[ft],ne[zt]),y=Z,b=dt,S=ft,v=zt),(ie.equals(w)===!1||at!==B)&&(i.blendColor(ie.r,ie.g,ie.b,at),w.copy(ie),B=at),m=L,P=!1}function Je(L,et){L.side===en?bt(i.CULL_FACE):j(i.CULL_FACE);let Z=L.side===mn;et&&(Z=!Z),Vn(Z),L.blending===oa&&L.transparent===!1?hn(Xs):hn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;a.setTest(dt),dt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vn(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function Ue(L){L!==Op?(j(i.CULL_FACE),L!==N&&(L===Wf?i.cullFace(i.BACK):L===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),N=L}function Ti(L){L!==G&&(k&&i.lineWidth(L),G=L)}function $e(L,et,Z){L?(j(i.POLYGON_OFFSET_FILL),(E!==et||O!==Z)&&(E=et,O=Z,o.getReversed()&&(et=-et,Z=-Z),i.polygonOffset(et,Z))):bt(i.POLYGON_OFFSET_FILL)}function Qn(L){L?j(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function di(L){L===void 0&&(L=i.TEXTURE0+H-1),K!==L&&(i.activeTexture(L),K=L)}function fn(L,et,Z){Z===void 0&&(K===null?Z=i.TEXTURE0+H-1:Z=K);let dt=nt[Z];dt===void 0&&(dt={type:void 0,texture:void 0},nt[Z]=dt),(dt.type!==L||dt.texture!==et)&&(K!==Z&&(i.activeTexture(Z),K=Z),i.bindTexture(L,et||_t[L]),dt.type=L,dt.texture=et)}function U(){let L=nt[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ti(){try{i.compressedTexImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Se(){try{i.texSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function pt(){try{i.texSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function un(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function Zt(){try{i.texStorage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function _(){try{i.texImage2D(...arguments)}catch(L){qt("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){qt("WebGLState:",L)}}function ot(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function it(L,et){h[L]!==et&&(i.pixelStorei(L,et),h[L]=et)}function ht(L){I.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),I.copy(L))}function gt(L){X.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function $(L,et){let Z=l.get(et);Z===void 0&&(Z=new WeakMap,l.set(et,Z));let dt=Z.get(L);dt===void 0&&(dt=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,dt,dt),Z.set(L,dt))}function tt(L,et,Z){let ct=l.get(et).get(L);c[ct]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,Z),c[ct]=Z)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},h={},K=null,nt={},f={},c={},u=new WeakMap,d=[],g=null,p=!1,m=null,x=null,y=null,b=null,T=null,S=null,v=null,w=new xt(0,0,0),B=0,P=!1,F=null,N=null,G=null,E=null,O=null,I.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:bt,bindFramebuffer:pe,drawBuffers:kt,useProgram:me,setBlending:hn,setMaterial:Je,setFlipSided:Vn,setCullFace:Ue,setLineWidth:Ti,setPolygonOffset:$e,setScissorTest:Qn,activeTexture:di,bindTexture:fn,unbindTexture:U,compressedTexImage2D:ti,compressedTexImage3D:Re,texImage2D:_,texImage3D:W,pixelStorei:it,getParameter:ot,updateUBOMapping:$,uniformBlockBinding:tt,texStorage2D:Zt,texStorage3D:C,texSubImage2D:Se,texSubImage3D:pt,compressedTexSubImage2D:un,compressedTexSubImage3D:Xt,scissor:ht,viewport:gt,reset:ut}}function T_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,A=new WeakMap,h=new Set,f,u=new WeakMap,d=new Set,g=new FinalizationRegistry(C=>d.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,_){return p?new OffscreenCanvas(C,_):qa("canvas")}function x(C,_,W){let ot=1,it=Zt(C);if((it.width>W||it.height>W)&&(ot=W/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(ot*it.width),gt=Math.floor(ot*it.height);f===void 0&&(f=m(ht,gt));let $=_?m(ht,gt):f;return $.width=ht,$.height=gt,$.getContext("2d").drawImage(C,0,0,ht,gt),Qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+gt+")."),$}else return"data"in C&&Qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function y(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,_,W,ot,it,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&gt&&($=gt.R16_EXT),W===i.SHORT&&gt&&($=gt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),_===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&gt&&($=gt.RG16_EXT),W===i.SHORT&&gt&&($=gt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),_===i.RGB&&(W===i.UNSIGNED_SHORT&&gt&&($=gt.RGB16_EXT),W===i.SHORT&&gt&&($=gt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let tt=ht?Ya:oe.getTransfer(it);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=tt===we?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&gt&&($=gt.RGBA16_EXT),W===i.SHORT&&gt&&($=gt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,_){let W;return C?_===null||_===is||_===Ao?W=i.DEPTH24_STENCIL8:_===Ii?W=i.DEPTH32F_STENCIL8:_===la&&(W=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===is||_===Ao?W=i.DEPTH_COMPONENT24:_===Ii?W=i.DEPTH_COMPONENT32F:_===la&&(W=i.DEPTH_COMPONENT16),W}function w(C,_){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==si?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function B(C){let _=new WeakRef(C);n.get(C).__ref=_,d.add(_),g.register(C,_,_)}function P(C){let _=n.get(C).__ref;_!==void 0&&(d.delete(_),g.unregister(_))}function F(C){G(C.target)}function N(C){E(C.target)}function G(C){C.removeEventListener("dispose",F),P(C),H(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&h.delete(C)}function E(C){C.removeEventListener("dispose",N),P(C),J(C)}function O(){for(let C of d){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?E(_):G(_))}d.clear(),h.clear()}function H(C){let _=n.get(C);if(_.__webglInit===void 0)return;let W=C.source,ot=u.get(W);if(ot){let it=ot[_.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(C),Object.keys(ot).length===0&&u.delete(W)}n.remove(C)}function k(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let W=C.source,ot=u.get(W);delete ot[_.__cacheKey],o.memory.textures--}function J(C){let _=n.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&G(W),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(_.__webglFramebuffer[it]))for(let ht=0;ht<_.__webglFramebuffer[it].length;ht++)i.deleteFramebuffer(_.__webglFramebuffer[it][ht]);else i.deleteFramebuffer(_.__webglFramebuffer[it]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[it])}else{if(Array.isArray(_.__webglFramebuffer))for(let it=0;it<_.__webglFramebuffer.length;it++)i.deleteFramebuffer(_.__webglFramebuffer[it]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let it=0;it<_.__webglColorRenderbuffer.length;it++)_.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[it]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ot=C.textures;for(let it=0,ht=ot.length;it<ht;it++){let gt=n.get(ot[it]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(ot[it])}n.remove(C)}let V=0;function K(){V=0}function nt(){return V}function Mt(C){V=C}function Wt(){let C=V;return C>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function I(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function X(C,_){let W=n.get(C);if(C.isVideoTexture&&un(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ot=C.image;if(ot===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(W,C,_);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function st(C,_){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Je(W,C,_);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function _t(C,_){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Je(W,C,_);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function j(C,_){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Vn(W,C,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let bt={[xr]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},pe={[Cn]:i.NEAREST,[Am]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[bA]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},kt={[dm]:i.NEVER,[ou]:i.ALWAYS,[pm]:i.LESS,[su]:i.LEQUAL,[mm]:i.EQUAL,[ru]:i.GEQUAL,[gm]:i.GREATER,[vm]:i.NOTEQUAL};function me(C,_){if(_.type===Ii&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===si||_.magFilter===bA||_.magFilter===wl||_.magFilter===ns||_.minFilter===si||_.minFilter===bA||_.minFilter===wl||_.minFilter===ns)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,bt[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,bt[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,bt[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,kt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Cn||_.minFilter!==wl&&_.minFilter!==ns||_.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ce(C,_){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",F),B(_));let ot=_.source,it=u.get(ot);it===void 0&&(it={},u.set(ot,it));let ht=I(_);if(ht!==C.__cacheKey){it[ht]===void 0&&(it[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[ht].usedTimes++;let gt=it[C.__cacheKey];gt!==void 0&&(it[C.__cacheKey].usedTimes--,gt.usedTimes===0&&k(_)),C.__cacheKey=ht,C.__webglTexture=it[ht].texture}return W}function ne(C,_,W){return Math.floor(Math.floor(C/W)/_)}function hn(C,_,W,ot){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,W,ot,_.data);else{ht.sort((L,et)=>L.start-et.start);let gt=0;for(let L=1;L<ht.length;L++){let et=ht[gt],Z=ht[L],dt=et.start+et.count,ct=ne(Z.start,_.width,4),ft=ne(et.start,_.width,4);Z.start<=dt+1&&ct===ft&&ne(Z.start+Z.count-1,_.width,4)===ct?et.count=Math.max(et.count,Z.start+Z.count-et.start):(++gt,ht[gt]=Z)}ht.length=gt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let L=0,et=ht.length;L<et;L++){let Z=ht[L],dt=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),ft=dt%_.width,zt=Math.floor(dt/_.width),ie=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,ft,zt,ie,at,W,ot,_.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function Je(C,_,W){let ot=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ot=i.TEXTURE_3D);let it=Ce(C,_),ht=_.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+W);let gt=n.get(ht);if(ht.version!==gt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let at=oe.getPrimaries(oe.workingColorSpace),Vt=_.colorSpace===qs?null:oe.getPrimaries(_.colorSpace),ee=_.colorSpace===qs||at===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let tt=x(_.image,!1,s.maxTextureSize);tt=Xt(_,tt);let ut=r.convert(_.format,_.colorSpace),L=r.convert(_.type),et=S(_.internalFormat,ut,L,_.normalized,_.colorSpace,_.isVideoTexture);me(ot,_);let Z,dt=_.mipmaps,ct=_.isVideoTexture!==!0,ft=gt.__version===void 0||it===!0,zt=ht.dataReady,ie=w(_,tt);if(_.isDepthTexture)et=v(_.format===Ys,_.type),ft&&(ct?e.texStorage2D(i.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,ut,L,null));else if(_.isDataTexture)if(dt.length>0){ct&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,et,dt[0].width,dt[0].height);for(let at=0,Vt=dt.length;at<Vt;at++)Z=dt[at],ct?zt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ut,L,Z.data):e.texImage2D(i.TEXTURE_2D,at,et,Z.width,Z.height,0,ut,L,Z.data);_.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(i.TEXTURE_2D,ie,et,tt.width,tt.height),zt&&hn(_,tt,ut,L)):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,ut,L,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,et,dt[0].width,dt[0].height,tt.depth);for(let at=0,Vt=dt.length;at<Vt;at++)if(Z=dt[at],_.format!==Gi)if(ut!==null)if(ct){if(zt)if(_.layerUpdates.size>0){let ee=gu(Z.width,Z.height,_.format,_.type);for(let St of _.layerUpdates){let Pe=Z.data.subarray(St*ee/Z.data.BYTES_PER_ELEMENT,(St+1)*ee/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,Z.width,Z.height,1,ut,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,tt.depth,ut,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,et,Z.width,Z.height,tt.depth,0,Z.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,tt.depth,ut,L,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,et,Z.width,Z.height,tt.depth,0,ut,L,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(i.TEXTURE_2D,ie,et,dt[0].width,dt[0].height);for(let at=0,Vt=dt.length;at<Vt;at++)Z=dt[at],_.format!==Gi?ut!==null?ct?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ut,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,at,et,Z.width,Z.height,0,Z.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?zt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ut,L,Z.data):e.texImage2D(i.TEXTURE_2D,at,et,Z.width,Z.height,0,ut,L,Z.data)}else if(_.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,et,tt.width,tt.height,tt.depth),zt)if(_.layerUpdates.size>0){let at=gu(tt.width,tt.height,_.format,_.type);for(let Vt of _.layerUpdates){let ee=tt.data.subarray(Vt*at/tt.data.BYTES_PER_ELEMENT,(Vt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,tt.width,tt.height,1,ut,L,ee)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,L,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,ut,L,tt.data);else if(_.isData3DTexture)ct?(ft&&e.texStorage3D(i.TEXTURE_3D,ie,et,tt.width,tt.height,tt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,L,tt.data)):e.texImage3D(i.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,ut,L,tt.data);else if(_.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(i.TEXTURE_2D,ie,et,tt.width,tt.height);else{let at=tt.width,Vt=tt.height;for(let ee=0;ee<ie;ee++)e.texImage2D(i.TEXTURE_2D,ee,et,at,Vt,0,ut,L,null),at>>=1,Vt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),tt.parentNode!==at){at.appendChild(tt),h.add(_),at.onpaint=Vt=>{let ee=Vt.changedElements;for(let St of h)ee.includes(St.image)&&(St.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let ee=i.RGBA,St=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,St,Pe,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ct&&ft){let at=Zt(dt[0]);e.texStorage2D(i.TEXTURE_2D,ie,et,at.width,at.height)}for(let at=0,Vt=dt.length;at<Vt;at++)Z=dt[at],ct?zt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ut,L,Z):e.texImage2D(i.TEXTURE_2D,at,et,ut,L,Z);_.generateMipmaps=!1}else if(ct){if(ft){let at=Zt(tt);e.texStorage2D(i.TEXTURE_2D,ie,et,at.width,at.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,L,tt)}else e.texImage2D(i.TEXTURE_2D,0,et,ut,L,tt);y(_)&&_.mipmapsAutoUpdate===!0&&b(ot),gt.__version=ht.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Vn(C,_,W){if(_.image.length!==6)return;let ot=Ce(C,_),it=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ht=n.get(it);if(it.version!==ht.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let gt=oe.getPrimaries(oe.workingColorSpace),$=_.colorSpace===qs?null:oe.getPrimaries(_.colorSpace),tt=_.colorSpace===qs||gt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ut=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,et=[];for(let St=0;St<6;St++)!ut&&!L?et[St]=x(_.image[St],!0,s.maxCubemapSize):et[St]=L?_.image[St].image:_.image[St],et[St]=Xt(_,et[St]);let Z=et[0],dt=r.convert(_.format,_.colorSpace),ct=r.convert(_.type),ft=S(_.internalFormat,dt,ct,_.normalized,_.colorSpace),zt=_.isVideoTexture!==!0,ie=ht.__version===void 0||ot===!0,at=it.dataReady,Vt=w(_,Z);me(i.TEXTURE_CUBE_MAP,_);let ee;if(_.isDepthTexture){if(ft=v(_.format===Ys,_.type),ie)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,Z.width,Z.height,0,dt,ct,null)}else if(ut){zt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Z.width,Z.height);for(let St=0;St<6;St++){ee=et[St].mipmaps;for(let Pe=0;Pe<ee.length;Pe++){let Sn=ee[Pe];_.format!==Gi?dt!==null?zt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe,0,0,Sn.width,Sn.height,dt,Sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe,ft,Sn.width,Sn.height,0,Sn.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe,0,0,Sn.width,Sn.height,dt,ct,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe,ft,Sn.width,Sn.height,0,dt,ct,Sn.data)}}}else{if(ee=_.mipmaps,zt&&ie){ee.length>0&&Vt++;let St=Zt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,St.width,St.height)}for(let St=0;St<6;St++)if(L){zt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,et[St].width,et[St].height,dt,ct,et[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,et[St].width,et[St].height,0,dt,ct,et[St].data);for(let Pe=0;Pe<ee.length;Pe++){let fr=ee[Pe].image[St].image;zt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe+1,0,0,fr.width,fr.height,dt,ct,fr.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe+1,ft,fr.width,fr.height,0,dt,ct,fr.data)}}else{zt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,dt,ct,et[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ft,dt,ct,et[St]);for(let Pe=0;Pe<ee.length;Pe++){let Sn=ee[Pe];zt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe+1,0,0,dt,ct,Sn.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pe+1,ft,dt,ct,Sn.image[St])}}}y(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ht.__version=it.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Ue(C,_,W,ot,it,ht){let gt=r.convert(W.format,W.colorSpace),$=r.convert(W.type),tt=S(W.internalFormat,gt,$,W.normalized,W.colorSpace),ut=n.get(_),L=n.get(W);if(L.__renderTarget=_,!ut.__hasExternalTextures){let et=Math.max(1,_.width>>ht),Z=Math.max(1,_.height>>ht);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,tt,et,Z,_.depth,0,gt,$,null):e.texImage2D(it,ht,tt,et,Z,0,gt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,L.__webglTexture,0,Se(_)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,L.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ti(C,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let ot=_.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ht=v(_.stencilBuffer,it),gt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(_),ht,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(_),ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,C)}else{let ot=_.textures;for(let it=0;it<ot.length;it++){let ht=ot[it],gt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),tt=S(ht.internalFormat,gt,$,ht.normalized,ht.colorSpace);pt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(_),tt,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(_),tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(C,_,W){let ot=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(_.depthTexture);it.__renderTarget=_;let ht=ot?_.depthTexture.image[0]:_.depthTexture.image;(!it.__webglTexture||ht.width!==_.width||ht.height!==_.height)&&(ht.width=_.width,ht.height=_.height,_.depthTexture.needsUpdate=!0),ot?j(_.depthTexture,0):X(_.depthTexture,0);let gt=it.__webglTexture,$=Se(_),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ut=_.depthTexture.format===Ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Hs)pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,gt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,gt,0);else if(_.depthTexture.format===Ys)pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,gt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qn(C){let _=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ot){let it=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),_.__depthDisposeCallback=it}_.__boundDepthTexture=ot}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)$e(_.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?$e(_.__webglFramebuffer[0],C,0):$e(_.__webglFramebuffer,C,0);else if(W){_.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ot]),_.__webglDepthbuffer[ot]===void 0)_.__webglDepthbuffer[ot]=i.createRenderbuffer(),Ti(_.__webglDepthbuffer[ot],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ti(_.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function di(C,_,W){let ot=n.get(C);_!==void 0&&Ue(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Qn(C)}function fn(C){let _=C.texture,W=n.get(C),ot=n.get(_);C.addEventListener("dispose",N),B(C);let it=C.textures,ht=C.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=_.version,o.memory.textures++),ht){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let tt=0;tt<_.mipmaps.length;tt++)W.__webglFramebuffer[$][tt]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(gt)for(let $=0,tt=it.length;$<tt;$++){let ut=n.get(it[$]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&pt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<it.length;$++){let tt=it[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ut=r.convert(tt.format,tt.colorSpace),L=r.convert(tt.type),et=S(tt.internalFormat,ut,L,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),Z=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ti(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)Ue(W.__webglFramebuffer[$][tt],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else Ue(W.__webglFramebuffer[$],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let $=0,tt=it.length;$<tt;$++){let ut=it[$],L=n.get(ut),et=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,L.__webglTexture),me(et,ut),Ue(W.__webglFramebuffer,C,ut,i.COLOR_ATTACHMENT0+$,et,0),y(ut)&&b(et)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,ot.__webglTexture),me($,_),_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)Ue(W.__webglFramebuffer[tt],C,_,i.COLOR_ATTACHMENT0,$,tt);else Ue(W.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,$,0);y(_)?b($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Qn(C)}function U(C){let _=C.textures;for(let W=0,ot=_.length;W<ot;W++){let it=_[W];if(y(it)&&it.mipmapsAutoUpdate===!0){let ht=T(C),gt=n.get(it).__webglTexture;e.bindTexture(ht,gt),b(ht),e.unbindTexture()}}}let ti=[];function Re(C){if(C.samples>0){if(pt(C)===!1){let _=C.textures,W=C.width,ot=C.height,it=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(C),$=_.length>1;if($)for(let ut=0;ut<_.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ut=0;ut<_.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ut]);let L=n.get(_[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,it,i.NEAREST),c===!0&&(ti.length=0,ti.push(i.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ti.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ti))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ut=0;ut<_.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ut]);let L=n.get(_[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let _=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function un(C){let _=o.render.frame;A.get(C)!==_&&(A.set(C,_),C.update())}function Xt(C,_){let W=C.colorSpace,ot=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Xa&&W!==qs&&(oe.getTransfer(W)===we?(ot!==Gi||it!==gi)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),_}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Wt,this.resetTextureUnits=K,this.getTextureUnits=nt,this.setTextureUnits=Mt,this.setTexture2D=X,this.setTexture2DArray=st,this.setTexture3D=_t,this.setTextureCube=j,this.rebindTextures=di,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Qn,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=pt,this.dispose=O}function E_(i,t){function e(n,s=qs){let r,o=oe.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===SA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===TA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zf)return i.BYTE;if(n===jf)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===MA)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===nu)return i.RGB;if(n===Gi)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===EA)return i.RED;if(n===CA)return i.RED_INTEGER;if(n===Er)return i.RG;if(n===PA)return i.RG_INTEGER;if(n===BA)return i.RGBA_INTEGER;if(n===_l||n===bl||n===Ml||n===Sl)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===RA||n===IA||n===DA||n===LA)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===RA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===IA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===DA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===LA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===FA||n===zA||n===UA||n===NA||n===kA||n===Tl||n===OA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===FA||n===zA)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===UA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===NA)return r.COMPRESSED_R11_EAC;if(n===kA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tl)return r.COMPRESSED_RG11_EAC;if(n===OA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===GA||n===HA||n===VA||n===QA||n===WA||n===XA||n===YA||n===qA||n===JA||n===KA||n===ZA||n===jA||n===$A||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===GA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===HA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===VA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===QA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===WA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===XA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===YA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===JA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===KA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ZA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$A)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===nh||n===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===El||n===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ol(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends ms{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,h=null,f=null,u=null,d=null,g=typeof XRWebGLBinding<"u",p=new Ru,m={},x=e.getContextAttributes(),y=null,b=null,T=[],S=[],v=new yt,w=null,B=null,P=new ii;P.viewport=new Be;let F=new ii;F.viewport=new Be;let N=[P,F],G=new vA,E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let X=T[I];return X===void 0&&(X=new Ko,T[I]=X),X.getTargetRaySpace()},this.getControllerGrip=function(I){let X=T[I];return X===void 0&&(X=new Ko,T[I]=X),X.getGripSpace()},this.getHand=function(I){let X=T[I];return X===void 0&&(X=new Ko,T[I]=X),X.getHandSpace()};function H(I){let X=S.indexOf(I.inputSource);if(X===-1)return;let st=T[X];st!==void 0&&(st.update(I.inputSource,I.frame,l||o),st.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let I=0;I<T.length;I++){let X=S[I];X!==null&&(S[I]=null,T[I].disconnect(X))}E=null,O=null,p.reset();for(let I in m)delete m[I];if(t.setRenderTarget(y),u=null,f=null,h=null,s=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),B!==null){let I=B.camera;I.fov=B.fov,I.zoom=B.zoom,I.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,_t=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=x.stencil?Ys:Hs,_t=x.stencil?Ao:is);let bt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new tn(f.textureWidth,f.textureHeight,{format:Gi,type:gi,depthTexture:new Ws(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new tn(u.framebufferWidth,u.framebufferHeight,{format:Gi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(I){for(let X=0;X<I.removed.length;X++){let st=I.removed[X],_t=S.indexOf(st);_t>=0&&(S[_t]=null,T[_t].disconnect(st))}for(let X=0;X<I.added.length;X++){let st=I.added[X],_t=S.indexOf(st);if(_t===-1){for(let bt=0;bt<T.length;bt++)if(bt>=S.length){S.push(st),_t=bt;break}else if(S[bt]===null){S[bt]=st,_t=bt;break}if(_t===-1)break}let j=T[_t];j&&j.connect(st)}}function V(I,X){X===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(X.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let X=I.near,st=I.far;p.texture!==null&&(p.depthNear>0&&(X=p.depthNear),p.depthFar>0&&(st=p.depthFar)),G.near=F.near=P.near=X,G.far=F.far=P.far=st,(E!==G.near||O!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),E=G.near,O=G.far),G.layers.mask=I.layers.mask|6,P.layers.mask=G.layers.mask&-5,F.layers.mask=G.layers.mask&-3;let _t=I.parent,j=G.cameras;V(G,_t);for(let bt=0;bt<j.length;bt++)V(j[bt],_t);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&I.isPerspectiveCamera&&(B={camera:I,fov:I.fov,zoom:I.zoom}),K(I,G,_t)};function K(I,X,st){st===null?I.matrix.copy(X.matrixWorld):(I.matrix.copy(st.matrixWorld),I.matrix.invert(),I.matrix.multiply(X.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=qo*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(I){c=I,f!==null&&(f.fixedFoveation=I),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=I)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(I){return m[I]};let nt=null;function Mt(I,X){if(A=X.getViewerPose(l||o),d=X,A!==null){let st=A.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let _t=!1;st.length!==G.cameras.length&&(G.cameras.length=0,_t=!0);for(let kt=0;kt<st.length;kt++){let me=st[kt],Ce=null;if(u!==null)Ce=u.getViewport(me);else{let hn=h.getViewSubImage(f,me);Ce=hn.viewport,kt===0&&(t.setRenderTargetTextures(b,hn.colorTexture,hn.depthStencilTexture),t.setRenderTarget(b))}let ne=N[kt];ne===void 0&&(ne=new ii,ne.layers.enable(kt),ne.viewport=new Be,N[kt]=ne),ne.matrix.fromArray(me.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(me.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),kt===0&&(G.matrix.copy(ne.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),_t===!0&&G.cameras.push(ne)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let kt=h.getDepthInformation(st[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(j&&j.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let kt=0;kt<st.length;kt++){let me=st[kt].camera;if(me){let Ce=m[me];Ce||(Ce=new ol,m[me]=Ce);let ne=h.getCameraImage(me);Ce.sourceTexture=ne}}}}for(let st=0;st<T.length;st++){let _t=S[st],j=T[st];_t!==null&&j!==void 0&&j.update(_t,X,l||o)}nt&&nt(I,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),d=null}let Wt=new qm;Wt.setAnimationLoop(Mt),this.setAnimationLoop=function(I){nt=I},this.dispose=function(){}}},B_=new Gt,s0=new Kt;s0.set(-1,0,0,0,1,0,0,0,1);function R_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,du(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),A(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(s0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,t,e,n){let s={},r={};function o(x,y){let b=y.program;n.uniformBlockBinding(x,b,s[x.id])}function a(x,y){let b=s[x.id];b===void 0&&(d(x),b=c(x),s[x.id]=b,x.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(x,T);let S=t.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let y=i.createBuffer(),b=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],b=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=b.length;S<v;S++){let w=b[S];if(Array.isArray(w))for(let B=0,P=w.length;B<P;B++)A(w[B],S,B,T);else A(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(x,y,b,T){if(f(x,y,b,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let B=0;B<v.length;B++){let P=v[B],F=g(P,!0);h(P,x.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function h(x,y,b){typeof x=="number"||typeof x=="boolean"?y[b]=x:x.isMatrix3?(y[b]=x.elements[0],y[b+1]=x.elements[1],y[b+2]=x.elements[2],y[b+3]=0,y[b+4]=x.elements[3],y[b+5]=x.elements[4],y[b+6]=x.elements[5],y[b+7]=0,y[b+8]=x.elements[6],y[b+9]=x.elements[7],y[b+10]=x.elements[8],y[b+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-b),b):x.toArray(y,b)}function f(x,y,b,T){let S=x.value,v=y+"_"+b;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let w=T[v],B=!1;for(let P=0;P<S.length;P++)u(S[P],w,P)===!0&&(B=!0);return B}return u(S,T,v)}function u(x,y,b){if(y[b]===void 0)return typeof x=="number"||typeof x=="boolean"?y[b]=x:ArrayBuffer.isView(x)?y[b]=x.slice():y[b]=x.clone(),!0;{let T=y[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function d(x){let y=x.uniforms,b=0,T=16;for(let v=0,w=y.length;v<w;v++){let B=Array.isArray(y[v])?y[v]:[y[v]];for(let P=0,F=B.length;P<F;P++){let N=B[P],G=Array.isArray(N.value)?N.value:[N.value],E=Array.isArray(y[v])||Array.isArray(N.value),O=b;for(let k=0,J=G.length;k<J;k++){let V=G[k],K=g(V,E),nt=b%T,Mt=nt%K.boundary,Wt=nt+Mt;b+=Mt,Wt!==0&&T-Wt<K.storage&&(b+=T-Wt),k===0&&(O=b),b+=K.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((b-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=b%T;return S>0&&(b+=T-S),x.__size=b,x.__cache={},this}function g(x,y){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){let y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function L_(){return ws===null&&(ws=new jo(D_,16,16,Er,gn),ws.name="DFG_LUT",ws.minFilter=si,ws.magFilter=si,ws.wrapS=ps,ws.wrapT=ps,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Ah=class{constructor(t={}){let{canvas:e=xm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=gi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=u,p=new Set([BA,PA,CA]),m=new Set([gi,is,la,Ao,SA,TA]),x=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,S=null,v=[],w=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,N=null,G=null,E=null,O=null;this._outputColorSpace=dn;let H=0,k=0,J=null,V=-1,K=null,nt=new Be,Mt=new Be,Wt=null,I=new xt(0),X=0,st=e.width,_t=e.height,j=1,bt=null,pe=null,kt=new Be(0,0,st,_t),me=new Be(0,0,st,_t),Ce=!1,ne=new _r,hn=new jc,Je=!1,Vn=!1,Ue=new Gt,Ti=new R,$e=new Be,Qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function fn(){return J===null?j:1}let U=n;function ti(M,z){return e.getContext(M,z)}let Re,Se,pt,un,Xt,Zt,C,_,W,ot,it,ht,gt,$,tt,ut,L,et,Z,dt,ct,ft,zt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let z="webgl2";if(U=ti(z,M),U===null)throw ti(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(M){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt("WebGLRenderer: "+M.message),M}function ie(){Re=new Wy(U),Re.init(),ct=new E_(U,Re),Se=new Ly(U,Re,t,ct),pt=new S_(U,Re),Se.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),G=U.createFramebuffer(),E=U.createFramebuffer(),O=U.createFramebuffer(),un=new qy(U),Xt=new h_,Zt=new T_(U,Re,pt,Xt,Se,ct,un),C=new Qy(P),_=new Kv(U),ft=new Iy(U,_),W=new Xy(U,_,un,ft),ot=new Ky(U,W,_,ft,un),et=new Jy(U,Se,Zt),tt=new Fy(Xt),it=new A_(P,C,Re,Se,ft,tt),ht=new R_(P,Xt),gt=new u_,$=new x_(Re),L=new Ry(P,C,pt,ot,d,c),ut=new M_(P,ot,Se),zt=new I_(U,un,Se,pt),Z=new Dy(U,Re,un),dt=new Yy(U,Re,un),un.programs=it.programs,P.capabilities=Se,P.extensions=Re,P.properties=Xt,P.renderLists=gt,P.shadowMap=ut,P.state=pt,P.info=un}g!==gi&&(B=new jy(g,e.width,e.height,a,s,r));let at=new Iu(P,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize(st,_t,!1))},this.getSize=function(M){return M.set(st,_t)},this.setSize=function(M,z,q=!0){if(at.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=M,_t=z,e.width=Math.floor(M*j),e.height=Math.floor(z*j),q===!0&&(e.style.width=M+"px",e.style.height=z+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(st*j,_t*j).floor()},this.setDrawingBufferSize=function(M,z,q){st=M,_t=z,j=q,e.width=Math.floor(M*q),e.height=Math.floor(z*q),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(g===gi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(nt)},this.getViewport=function(M){return M.copy(kt)},this.setViewport=function(M,z,q,Q){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,z,q,Q),pt.viewport(nt.copy(kt).multiplyScalar(fn()).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,z,q,Q){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,z,q,Q),pt.scissor(Mt.copy(me).multiplyScalar(fn()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(M){pt.setScissorTest(Ce=M)},this.setOpaqueSort=function(M){bt=M},this.setTransparentSort=function(M){pe=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,q=!0){let Q=0;if(M){let Y=!1;if(J!==null){let vt=J.texture.format;Y=p.has(vt)}if(Y){let vt=J.texture.type,Bt=m.has(vt),mt=L.getClearColor(),Et=L.getClearAlpha(),Ft=mt.r,jt=mt.g,he=mt.b;Bt?(x[0]=Ft,x[1]=jt,x[2]=he,x[3]=Et,U.clearBufferuiv(U.COLOR,0,x)):(y[0]=Ft,y[1]=jt,y[2]=he,y[3]=Et,U.clearBufferiv(U.COLOR,0,y))}else Q|=U.COLOR_BUFFER_BIT}z&&(Q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),gt.dispose(),$.dispose(),Zt.dispose(),Xt.dispose(),C.dispose(),ot.dispose(),W.dispose(),ft.dispose(),zt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Yd),at.removeEventListener("sessionend",qd),Xr.stop()};function Vt(M){M.preventDefault(),Ja("WebGLRenderer: Context Lost."),F=!0}function ee(){Ja("WebGLRenderer: Context Restored."),F=!1;let M=un.autoReset,z=ut.enabled,q=ut.autoUpdate,Q=ut.needsUpdate,Y=ut.type;ie(),un.autoReset=M,ut.enabled=z,ut.autoUpdate=q,ut.needsUpdate=Q,ut.type=Y}function St(M){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pe(M){let z=M.target;z.removeEventListener("dispose",Pe),Sn(z)}function Sn(M){fr(M),Xt.remove(M)}function fr(M){let z=Xt.get(M).programs;z!==void 0&&(z.forEach(function(q){it.releaseProgram(q)}),M.isShaderMaterial&&it.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,q,Q,Y,vt){z===null&&(z=Qn);let Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=Lg(M,z,q,Q,Y);pt.setMaterial(Q,Bt);let Et=q.index,Ft=1;if(Q.wireframe===!0){if(Et=W.getWireframeAttribute(q),Et===void 0)return;Ft=2}let jt=q.drawRange,he=q.attributes.position,Rt=jt.start*Ft,fe=(jt.start+jt.count)*Ft;vt!==null&&(Rt=Math.max(Rt,vt.start*Ft),fe=Math.min(fe,(vt.start+vt.count)*Ft)),Et!==null?(Rt=Math.max(Rt,0),fe=Math.min(fe,Et.count)):he!=null&&(Rt=Math.max(Rt,0),fe=Math.min(fe,he.count));let rn=fe-Rt;if(rn<0||rn===1/0)return;ft.setup(Y,Q,mt,q,Et);let Ne,ze=Z;if(Et!==null&&(Ne=_.get(Et),ze=dt,ze.setIndex(Ne)),Y.isMesh)Q.wireframe===!0?(pt.setLineWidth(Q.wireframeLinewidth*fn()),ze.setMode(U.LINES)):ze.setMode(U.TRIANGLES);else if(Y.isLine){let Wn=Q.linewidth;Wn===void 0&&(Wn=1),pt.setLineWidth(Wn*fn()),Y.isLineSegments?ze.setMode(U.LINES):Y.isLineLoop?ze.setMode(U.LINE_LOOP):ze.setMode(U.LINE_STRIP)}else Y.isPoints?ze.setMode(U.POINTS):Y.isSprite&&ze.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Wn=Y._multiDrawStarts,It=Y._multiDrawCounts,ei=Y._multiDrawCount,Me=Et?_.get(Et).bytesPerElement:1,Yr=Xt.get(Q).currentProgram.getUniforms();for(let Xn=0;Xn<ei;Xn++)Yr.setValue(U,"_gl_DrawID",Xn),ze.render(Wn[Xn]/Me,It[Xn])}else if(Y.isInstancedMesh)ze.renderInstances(Rt,rn,Y.count);else if(q.isInstancedBufferGeometry){let Wn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Wn);ze.renderInstances(Rt,rn,It)}else ze.render(Rt,rn)};function Xd(M,z,q,Q){N!==null&&M.isNodeMaterial&&N.setObject(Q,M),Je===!0&&tt.setState(M,q,!1),M.transparent===!0&&M.side===en&&M.forceSinglePass===!1?(M.side=mn,M.needsUpdate=!0,Pa(M,z,Q),M.side=Tr,M.needsUpdate=!0,Pa(M,z,Q),M.side=en):Pa(M,z,Q)}this.compile=function(M,z,q=null){q===null&&(q=M),N!==null&&N.renderStart(M,z,q),S=$.get(q),S.init(z),w.push(S),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),M!==q&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Vn=this.localClippingEnabled,Je=tt.init(this.clippingPlanes,Vn),Je===!0&&tt.setGlobalState(this.clippingPlanes,z),N!==null&&ut.render(S.state.shadowsArray,q,z);let Q=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Bt=0;Bt<vt.length;Bt++){let mt=vt[Bt];Xd(mt,q,z,Y),Q.add(mt)}else Xd(vt,q,z,Y),Q.add(vt)}),S=w.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(M,z,q=null){let Q=this.compile(M,z,q);return new Promise(Y=>{function vt(){if(Q.forEach(function(Bt){let Et=Xt.get(Bt).currentProgram;(Et===void 0||Et.isReady())&&Q.delete(Bt)}),Q.size===0){Y(M);return}setTimeout(vt,10)}Re.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let cf=null;function Ig(M){cf&&cf(M)}function Yd(){Xr.stop()}function qd(){Xr.start()}let Xr=new qm;Xr.setAnimationLoop(Ig),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(M){cf=M,at.setAnimationLoop(M),M===null?Xr.stop():Xr.start()},at.addEventListener("sessionstart",Yd),at.addEventListener("sessionend",qd),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(M,z);let q=at.enabled===!0&&at.isPresenting===!0,Q=B!==null&&(J===null||q)&&B.begin(P,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,z,J),S=$.get(M,w.length),S.init(z),S.state.textureUnits=Zt.getTextureUnits(),w.push(S),Ue.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?hn.setFromArrayCamera(z):ne.setFromProjectionMatrix(Ue,Ui,z.reversedDepth),Vn=this.localClippingEnabled,Je=tt.init(this.clippingPlanes,Vn),T=gt.get(M,v.length),T.init(),v.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&Af(Bt,z,-1/0,P.sortObjects)}Af(M,z,0,P.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(bt,pe),di=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,di&&L.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Je===!0&&tt.beginShadows();let Y=S.state.shadowsArray;if(ut.render(Y,M,z),Je===!0&&tt.endShadows(),(Q&&B.hasRenderPass())===!1){let Bt=T.opaque,mt=T.transmissive;if(S.setupLights(),z.isArrayCamera){let Et=z.cameras;if(mt.length>0)for(let Ft=0,jt=Et.length;Ft<jt;Ft++){let he=Et[Ft];Kd(Bt,mt,M,he)}di&&L.render(M);for(let Ft=0,jt=Et.length;Ft<jt;Ft++){let he=Et[Ft];Jd(T,M,he,he.viewport)}}else mt.length>0&&Kd(Bt,mt,M,z),di&&L.render(M),Jd(T,M,z)}J!==null&&k===0&&(Zt.updateMultisampleRenderTarget(J),Zt.updateRenderTargetMipmap(J)),Q&&B.end(P),M.isScene===!0&&M.onAfterRender(P,M,z),ft.resetDefaultState(),V=-1,K=null,w.pop(),w.length>0?(S=w[w.length-1],Zt.setTextureUnits(S.state.textureUnits),Je===!0&&tt.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function Af(M,z,q,Q){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Bt=z.isArrayCamera?hn:ne;if(!M.frustumCulled||M.intersectsFrustum(Bt)){Q&&$e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ue);let mt=ot.update(M),Et=M.material;Et.visible&&T.push(M,mt,Et,q,$e.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Bt=z.isArrayCamera?hn:ne;if(!M.frustumCulled||M.intersectsFrustum(Bt)){let mt=ot.update(M),Et=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$e.copy(M.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),$e.copy(mt.boundingSphere.center)),$e.applyMatrix4(M.matrixWorld).applyMatrix4(Ue)),Array.isArray(Et)){let Ft=mt.groups;for(let jt=0,he=Ft.length;jt<he;jt++){let Rt=Ft[jt],fe=Et[Rt.materialIndex];fe&&fe.visible&&T.push(M,mt,fe,q,$e.z,Rt,z)}}else Et.visible&&T.push(M,mt,Et,q,$e.z,null,z)}}}let vt=M.children;for(let Bt=0,mt=vt.length;Bt<mt;Bt++)Af(vt[Bt],z,q,Q)}function Jd(M,z,q,Q){let{opaque:Y,transmissive:vt,transparent:Bt}=M;S.setupLightsView(q),Je===!0&&tt.setGlobalState(P.clippingPlanes,q),Q&&pt.viewport(nt.copy(Q)),Y.length>0&&hc(Y,z,q),vt.length>0&&hc(vt,z,q),Bt.length>0&&hc(Bt,z,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Kd(M,z,q,Q){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Rt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new tn(1,1,{generateMipmaps:!0,type:Rt?gn:gi,minFilter:ns,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let vt=S.state.transmissionRenderTarget[Q.id],Bt=Q.viewport||nt;vt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let mt=P.getRenderTarget(),Et=P.getActiveCubeFace(),Ft=P.getActiveMipmapLevel();P.setRenderTarget(vt),P.getClearColor(I),X=P.getClearAlpha(),X<1&&P.setClearColor(16777215,.5),P.clear(),di&&L.render(q);let jt=P.toneMapping;P.toneMapping=ys;let he=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),Je===!0&&tt.setGlobalState(P.clippingPlanes,Q),hc(M,q,Q),Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let fe=0,rn=z.length;fe<rn;fe++){let Ne=z[fe],{object:ze,geometry:Wn,material:It,group:ei}=Ne;if(It.side===en&&ze.layers.test(Q.layers)){let Me=It.side;It.side=mn,It.needsUpdate=!0,Zd(ze,q,Q,Wn,It,ei),It.side=Me,It.needsUpdate=!0,Rt=!0}}Rt===!0&&(Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt))}P.setRenderTarget(mt,Et,Ft),P.setClearColor(I,X),he!==void 0&&(Q.viewport=he),P.toneMapping=jt}function hc(M,z,q){let Q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,vt=M.length;Y<vt;Y++){let Bt=M[Y],{object:mt,geometry:Et,group:Ft}=Bt,jt=Bt.material;jt.allowOverride===!0&&Q!==null&&(jt=Q),mt.layers.test(q.layers)&&Zd(mt,z,q,Et,jt,Ft)}}function Zd(M,z,q,Q,Y,vt){N!==null&&Y.isNodeMaterial&&N.setObject(M,Y),M.onBeforeRender(P,z,q,Q,Y,vt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(P,z,q,Q,M,vt),Y.transparent===!0&&Y.side===en&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,P.renderBufferDirect(q,z,Q,Y,M,vt),Y.side=Tr,Y.needsUpdate=!0,P.renderBufferDirect(q,z,Q,Y,M,vt),Y.side=en):P.renderBufferDirect(q,z,Q,Y,M,vt),M.onAfterRender(P,z,q,Q,Y,vt)}function jd(M){let z=0;for(let q of M)q.texture!==null&&z++;return z}function Pa(M,z,q){z.isScene!==!0&&(z=Qn);let Q=Xt.get(M),Y=S.state.lights,vt=S.state.shadowsArray,Bt=Y.state.version,mt=it.getParameters(M,Y.state,vt,z,q,S.state.lightProbeGridArray),Et=it.getProgramCacheKey(mt),Ft=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;let jt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=C.get(M.envMap||Q.environment,jt),Q.envMapRotation=Q.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Ft===void 0&&(M.addEventListener("dispose",Pe),Ft=new Map,Q.programs=Ft,Q.programVariants=new Map);let he=Ft.get(Et);if(he!==void 0){if(Q.currentProgram===he&&Q.lightsStateVersion===Bt)return tp(M,mt),he}else mt.uniforms=it.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,q,mt),M.onBeforeCompile(mt,P),he=it.acquireProgram(mt,Et),Ft.set(Et,he),Q.uniforms=mt.uniforms;let Rt=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=tt.uniform),tp(M,mt),Q.needsLights=zg(M),Q.lightsStateVersion=Bt,Q.needsLights&&(Rt.ambientLightColor.value=Y.state.ambient,Rt.lightProbe.value=Y.state.probe,Rt.sunLights.value=Y.state.sun,Rt.sunLightShadows.value=Y.state.sunShadow,Rt.directionalLights.value=Y.state.directional,Rt.directionalLightShadows.value=Y.state.directionalShadow,Rt.spotLights.value=Y.state.spot,Rt.spotLightShadows.value=Y.state.spotShadow,Rt.rectAreaLights.value=Y.state.rectArea,Rt.ltc_1.value=Y.state.rectAreaLTC1,Rt.ltc_2.value=Y.state.rectAreaLTC2,Rt.pointLights.value=Y.state.point,Rt.pointLightShadows.value=Y.state.pointShadow,Rt.hemisphereLights.value=Y.state.hemi,Rt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Rt.sunShadowCascade.value=Y.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Y.state.spotLightMatrix,Rt.spotLightMap.value=Y.state.spotLightMap,Rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Q.numLightProbeGrids=jd(S.state.lightProbeGridArray),Q.currentProgram=he,Q.uniformsList=null,he}function Dg(M,z,q,Q,Y){let vt=Xt.get(M),Bt=vt.currentProgram.id+","+Q+","+Y,mt=vt.programVariants.get(Bt);return mt===void 0?(mt=Pa(M,z,q),vt.programVariants.set(Bt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=Q,vt.toneMapping=Y),mt}function $d(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=ca.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function tp(M,z){let q=Xt.get(M);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Lg(M,z,q,Q,Y){z.isScene!==!0&&(z=Qn),Zt.resetTextureUnits();let vt=z.fog,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,mt=J===null?P.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oe.workingColorSpace,Et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ft=C.get(Q.envMap||Bt,Et),jt=Q.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,he=!!q.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Rt=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,rn=!!q.morphAttributes.color,Ne=ys;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ne=P.toneMapping);let ze=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Wn=ze!==void 0?ze.length:0,It=Xt.get(Q),ei=S.state.lights;if(Je===!0&&(Vn===!0||M!==K)){let Ye=M===K&&Q.id===V;tt.setState(Q,M,Ye)}let Me=!1,Yr=!1;Q.version===It.__version?It.needsLights&&It.lightsStateVersion!==ei.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Ft||Q.fog===!0&&It.fog!==vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==tt.numPlanes||It.numIntersection!==tt.numIntersection)||It.vertexAlphas!==jt||It.vertexTangents!==he||It.morphTargets!==Rt||It.morphNormals!==fe||It.morphColors!==rn||It.morphTargetsCount!==Wn||It.numLightProbeGrids!==jd(S.state.lightProbeGridArray)?Me=!0:(It.outputColorSpace!==mt||It.toneMapping!==Ne)&&(Yr=!0):(Me=!0,It.__version=Q.version);let Xn=It.currentProgram;(Me===!0||Yr===!0)&&(Xn=Yr===!0?Dg(Q,z,Y,mt,Ne):Pa(Q,z,Y),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Xn,It));let fc=!1,ur=!1,qr=!1,ve=Xn.getUniforms(),zn=It.uniforms;if(pt.useProgram(Xn.program)&&(fc=!0,ur=!0,qr=!0),Q.id!==V&&(V=Q.id,ur=!0),fc||K!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",M.projectionMatrix),ve.setValue(U,"viewMatrix",M.matrixWorldInverse);let Tn=ve.map.cameraPosition;Tn!==void 0&&Tn.setValue(U,Ti.setFromMatrixPosition(M.matrixWorld)),Se.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ve.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,ur=!0,qr=!0)}if(It.needsLights&&(ei.state.sunShadowMap.length>0&&ve.setValue(U,"sunShadowMap",ei.state.sunShadowMap,Zt),ei.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",ei.state.directionalShadowMap,Zt),ei.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",ei.state.spotShadowMap,Zt),ei.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",ei.state.pointShadowMap,Zt)),Y.isSkinnedMesh){ve.setOptional(U,Y,"bindMatrix"),ve.setOptional(U,Y,"bindMatrixInverse");let Ye=Y.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ve.setValue(U,"boneTexture",Ye.boneTexture,Zt))}Y.isBatchedMesh&&(ve.setOptional(U,Y,"batchingTexture"),ve.setValue(U,"batchingTexture",Y._matricesTexture,Zt),ve.setOptional(U,Y,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",Y._indirectTexture,Zt),ve.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",Y._colorsTexture,Zt));let Ji=q.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&et.update(Y,q,Xn),(ur||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,ve.setValue(U,"receiveShadow",Y.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=L_()),ur){if(ve.setValue(U,"toneMappingExposure",P.toneMappingExposure),It.needsLights&&Fg(zn,qr),vt&&Q.fog===!0&&ht.refreshFogUniforms(zn,vt),ht.refreshMaterialUniforms(zn,Q,j,_t,S.state.transmissionRenderTarget[M.id]),It.needsLights&&It.numLightProbeGrids>0){let Ye=b,Tn=0;for(let Ls of S.state.lightProbeGridArray)Ls.texture!==null&&(Ye.textures[Tn]=Ls.texture,Ye.min[Tn]=Ls.boundingBox.min,Ye.max[Tn]=Ls.boundingBox.max,Ye.resolution[Tn]=Ls.resolution,Tn++);for(let Ls in Ye)Ye[Ls].length=Tn;zn.probesSH.value=Ye.textures,zn.probesMin.value=Ye.min,zn.probesMax.value=Ye.max,zn.probesResolution.value=Ye.resolution}ca.upload(U,$d(It),zn,Zt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ca.upload(U,$d(It),zn,Zt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ve.setValue(U,"center",Y.center),ve.setValue(U,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(U,"normalMatrix",Y.normalMatrix),ve.setValue(U,"modelMatrix",Y.matrixWorld),Q.uniformsGroups!==void 0){let Ye=Q.uniformsGroups;for(let Tn=0,Ls=Ye.length;Tn<Ls;Tn++){let np=Ye[Tn];zt.update(np,Xn),zt.bind(np,Xn)}}return Xn}function Fg(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function zg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,z,q){let Q=Xt.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(M.texture).__webglTexture=z,Xt.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:q,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let q=Xt.get(M);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,q=0){J=M,H=z,k=q;let Q=null,Y=!1,vt=!1;if(M){let mt=Xt.get(M);if(mt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(M.viewport),Mt.copy(M.scissor),Wt=M.scissorTest,pt.viewport(nt),pt.scissor(Mt),pt.setScissorTest(Wt),V=-1;return}else if(mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(M);else if(mt.__hasExternalTextures)Zt.rebindTextures(M,Xt.get(M.texture).__webglTexture,Xt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let jt=M.depthTexture;if(mt.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(M.width!==jt.image.width||M.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(M)}}let Et=M.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Ft=Xt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?Q=Ft[z][q]:Q=Ft[z],Y=!0):M.samples>0&&Zt.useMultisampledRTT(M)===!1?Q=Xt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ft)?Q=Ft[q]:Q=Ft,nt.copy(M.viewport),Mt.copy(M.scissor),Wt=M.scissorTest}else nt.copy(kt).multiplyScalar(j).floor(),Mt.copy(me).multiplyScalar(j).floor(),Wt=Ce;if(q!==0&&(Q=G),pt.bindFramebuffer(U.FRAMEBUFFER,Q)&&pt.drawBuffers(M,Q),pt.viewport(nt),pt.scissor(Mt),pt.setScissorTest(Wt),Y){let mt=Xt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,q)}else if(vt){let mt=z;for(let Et=0;Et<M.textures.length;Et++){let Ft=Xt.get(M.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Ft.__webglTexture,q,mt)}}else if(M!==null&&q!==0){let mt=Xt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,q)}V=-1};function ep(M){let z=Xt.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Se.textureFormatReadable(M.format),z.__typeReadable=Se.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,q,Q,Y,vt,Bt,mt=0){if(!(M&&M.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&(Et=Et[Bt],Array.isArray(Et)&&(Et=Et[0])),Et){pt.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Ft=M.textures[mt],jt=Ft.format,he=Ft.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Rt=ep(Ft);if(Rt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-Q&&q>=0&&q<=M.height-Y&&U.readPixels(z,q,Q,Y,ct.convert(jt),ct.convert(he),vt)}finally{let Ft=J!==null?Xt.get(J).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(M,z,q,Q,Y,vt,Bt,mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&(Et=Et[Bt],Array.isArray(Et)&&(Et=Et[0])),Et)if(z>=0&&z<=M.width-Q&&q>=0&&q<=M.height-Y){pt.bindFramebuffer(U.FRAMEBUFFER,Et);let Ft=M.textures[mt],jt=Ft.format,he=Ft.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Rt=ep(Ft);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(z,q,Q,Y,ct.convert(jt),ct.convert(he),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let rn=J!==null?Xt.get(J).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,rn);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wm(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(fe),U.deleteSync(Ne),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,q=0){let Q=Math.pow(2,-q),Y=Math.floor(M.image.width*Q),vt=Math.floor(M.image.height*Q),Bt=z!==null?z.x:0,mt=z!==null?z.y:0;Zt.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Bt,mt,Y,vt),pt.unbindTexture()},this.copyTextureToTexture=function(M,z,q=null,Q=null,Y=0,vt=0){let Bt,mt,Et,Ft,jt,he,Rt,fe,rn,Ne=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(q!==null)Bt=q.max.x-q.min.x,mt=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,jt=q.min.y,he=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-Y);Bt=Math.floor(Ne.width*ve),mt=Math.floor(Ne.height*ve),M.isDataArrayTexture?Et=Ne.depth:M.isData3DTexture?Et=Math.floor(Ne.depth*ve):Et=1,Ft=0,jt=0,he=0}Q!==null?(Rt=Q.x,fe=Q.y,rn=Q.z):(Rt=0,fe=0,rn=0);let ze=ct.convert(z.format),Wn=ct.convert(z.type),It;z.isData3DTexture?(Zt.setTexture3D(z,0),It=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Zt.setTexture2DArray(z,0),It=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(z,0),It=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let ei=pt.getParameter(U.UNPACK_ROW_LENGTH),Me=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Yr=pt.getParameter(U.UNPACK_SKIP_PIXELS),Xn=pt.getParameter(U.UNPACK_SKIP_ROWS),fc=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Ne.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),pt.pixelStorei(U.UNPACK_SKIP_ROWS,jt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,he);let ur=M.isDataArrayTexture||M.isData3DTexture,qr=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let ve=Xt.get(M),zn=Xt.get(z),Ji=Xt.get(ve.__renderTarget),Ye=Xt.get(zn.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Ji.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Tn=0;Tn<Et;Tn++)ur&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(M).__webglTexture,Y,he+Tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(z).__webglTexture,vt,rn+Tn)),U.blitFramebuffer(Ft,jt,Ft+Bt,jt+mt,Rt,fe,Rt+Bt,fe+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Xt.has(M)){let ve=Xt.get(M),zn=Xt.get(z);pt.bindFramebuffer(U.READ_FRAMEBUFFER,E),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let Ji=0;Ji<Et;Ji++)ur?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,Y,he+Ji):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,Y),qr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,vt,rn+Ji):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,vt),Y!==0?U.blitFramebuffer(Ft,jt,Ft+Bt,jt+mt,Rt,fe,Rt+Bt,fe+mt,U.COLOR_BUFFER_BIT,U.NEAREST):qr?U.copyTexSubImage3D(It,vt,Rt,fe,rn+Ji,Ft,jt,Bt,mt):U.copyTexSubImage2D(It,vt,Rt,fe,Ft,jt,Bt,mt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qr?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(It,vt,Rt,fe,rn,Bt,mt,Et,ze,Wn,Ne.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(It,vt,Rt,fe,rn,Bt,mt,Et,ze,Ne.data):U.texSubImage3D(It,vt,Rt,fe,rn,Bt,mt,Et,ze,Wn,Ne):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,Rt,fe,Bt,mt,ze,Wn,Ne.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Rt,fe,Ne.width,Ne.height,ze,Ne.data):U.texSubImage2D(U.TEXTURE_2D,vt,Rt,fe,Bt,mt,ze,Wn,Ne);pt.pixelStorei(U.UNPACK_ROW_LENGTH,ei),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Me),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Yr),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Xn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,fc),vt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(It),pt.unbindTexture()},this.initRenderTarget=function(M){Xt.get(M).__webglFramebuffer===void 0&&Zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Zt.setTextureCube(M,0):M.isData3DTexture?Zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Zt.setTexture2DArray(M,0):Zt.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){H=0,k=0,J=null,pt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},F_=new so(-1,1,1,-1,0,1),Du=class extends ke{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}},z_=new Du,Pr=class{constructor(t){this._mesh=new Yt(z_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var uh=class extends Di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ks.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Pr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ll=class extends Di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dh=class extends Di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ph=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new yt);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uh(fa),this.copyPass.material.blending=Xs,this.timer=new dl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ll!==void 0&&(o instanceof Ll?n=!0:o instanceof dh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mh=class extends Di{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var r0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ua=class i extends Di{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let h=new tn(r,o,{type:gn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+A,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new tn(r,o,{type:gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+A,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=r0;this.highPassUniforms=Ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new yt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(fa.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,premultipliedAlpha:!0,blending:es,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new xe,this._fsQuad=new Pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Oe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ua.BlurDirectionX=new yt(1,0);ua.BlurDirectionY=new yt(0,1);var Fl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gh=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(Fl.uniforms),this.material=new ea({name:Fl.name,uniforms:this.uniforms,vertexShader:Fl.vertexShader,fragmentShader:Fl.fragmentShader}),this._fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ol={};Ng(Ol,{CONTACT:()=>xi,DIVE_AT:()=>Wu,KICKLEN:()=>uo,angle:()=>Bn,cheer:()=>$u,dive:()=>Xu,holdBall:()=>Yu,idle:()=>Vi,key:()=>_e,lerpPose:()=>fo,mix:()=>rt,poke:()=>Ku,run:()=>Vu,sat:()=>an,slide:()=>Ju,ss:()=>Ut,stepover:()=>ju,strideRate:()=>Qu,strike:()=>G_,stumble:()=>Zu,throwBall:()=>qu});var Zs={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var oi=R,bs=Ke,N_=pi,D={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},yn=.085,Nu=Zs.names,Qe=Nu.map(i=>new oi(...Zs.bones[i])),ri=i=>Nu.indexOf(i),Lu=new oi(1,0,0),o0=new oi(0,1,0),zl=new oi(0,0,1),Br=35*Math.PI/180,Nn={th:Qe[ri("thighL")].distanceTo(Qe[ri("shinL")]),sh:Qe[ri("shinL")].distanceTo(Qe[ri("footL")]),ua:Qe[ri("armL")].distanceTo(Qe[ri("foreL")]),fa:Qe[ri("foreL")].distanceTo(Qe[ri("handL")])},js=new oi,Ul=new oi,k_=new oi,vh=new oi,Fu=new oi,$s=new bs,Nl=new bs,xh=new bs,yh=new N_,a0=new Gt;function wh(i,t,e){vh.copy(t).negate(),Fu.crossVectors(vh,e).normalize();let n=k_.crossVectors(Fu,vh).normalize();return a0.makeBasis(Fu,vh,n),i.setFromRotationMatrix(a0)}var ss=()=>{let i=new Float32Array(D.N);return i[D.L]=.095,i[D.R]=-.095,i[D.L+1]=i[D.R+1]=yn,i};function Sh(){return Nu.map((i,t)=>{let e=new to;return e.name=i,e.position.copy(Qe[t]),e})}var l0=()=>Qe.map(i=>new Gt().makeTranslation(-i.x,-i.y,-i.z)),kl=new bs,Rr=new bs,zu=new bs,Uu=new bs,da=new oi,_h=new oi,Ir=new oi,bh=new bs,Hi=new oi,tr=new oi;function Th(i,t){kl.setFromEuler(yh.set(t[D.ppitch],t[D.pyaw],t[D.proll],"YXZ")),Rr.setFromEuler(yh.set(t[D.cpitch],t[D.cyaw],t[D.croll],"YXZ")),zu.slerpQuaternions(kl,Rr,.5);let e=i[0];e.position.copy(Qe[0]).add(js.set(t[D.px],t[D.py],t[D.pz])),e.quaternion.copy(kl);let n=i[1];n.position.copy(Qe[1]).sub(Qe[0]).applyQuaternion(kl).add(e.position),n.quaternion.copy(zu);let s=i[2];s.position.copy(Qe[2]).sub(Qe[1]).applyQuaternion(zu).add(n.position),s.quaternion.copy(Rr),Uu.setFromEuler(yh.set(t[D.hpitch],t[D.hyaw],0,"YXZ"));let r=i[3];r.position.copy(Qe[3]).sub(Qe[2]).applyQuaternion(Rr).add(s.position),r.quaternion.slerpQuaternions(Rr,Uu,.45);let o=i[4];o.position.copy(Qe[4]).sub(Qe[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Uu);for(let a=0;a<2;a++){let c=a?-1:1,l=a?D.R:D.L,A=a?"R":"L",h=a?Mh.R:Mh.L;da.copy(Qe[h]).sub(Qe[0]).applyQuaternion(kl).add(e.position),Ir.set(t[l],t[l+1],t[l+2]),Hi.subVectors(Ir,da);let f=Hi.length(),u=(Nn.th+Nn.sh)*.9995;f>u&&(Hi.multiplyScalar(u/f),Ir.copy(da).add(Hi),f=u),Hi.divideScalar(f);let d=c*t[l+6];tr.set(Math.sin(d),0,Math.cos(d)).applyQuaternion($s.setFromAxisAngle(o0,t[D.pyaw]*.6)),tr.addScaledVector(Hi,-tr.dot(Hi)),tr.lengthSq()<.02&&tr.set(0,Hi.z>0?1:-1,0).addScaledVector(Hi,-Hi.y*(Hi.z>0?1:-1)),tr.normalize();let g=(Nn.th*Nn.th+f*f-Nn.sh*Nn.sh)/(2*f),p=Math.sqrt(Math.max(0,Nn.th*Nn.th-g*g));_h.copy(da).addScaledVector(Hi,g).addScaledVector(tr,p);let m=i[h],x=i[h+1],y=i[h+2],b=i[h+3];m.position.copy(da),wh(m.quaternion,js.subVectors(_h,da).normalize(),tr),x.position.copy(_h),wh(x.quaternion,js.subVectors(Ir,_h).normalize(),tr),bh.setFromEuler(yh.set(t[l+3],c*t[l+4],c*t[l+5],"YXZ")),y.position.copy(Ir),y.quaternion.copy(bh),b.position.copy(Qe[h+3]).sub(Qe[h+2]).applyQuaternion(bh).add(Ir);let T=Ir.y<.24&&t[l+3]>0?Math.min(t[l+3],.75)*Pl.smoothstep(.26-Ir.y,0,.08):0;b.quaternion.copy(bh).multiply($s.setFromAxisAngle(Lu,-T));let S=a?D.AR:D.AL,v=a?Mh.AR:Mh.AL,w=i[v],B=i[v+1],P=i[v+2];w.position.copy(Qe[v]).sub(Qe[2]).applyQuaternion(Rr).add(s.position),Nl.setFromAxisAngle(zl,c*t[S+1]).multiply($s.setFromAxisAngle(Lu,-t[S])).multiply($s.setFromAxisAngle(o0,-c*t[S+2])),xh.copy(Rr).multiply(Nl);let F=$s.setFromAxisAngle(zl,-c*Br);if(w.quaternion.copy(xh).multiply(F),js.set(0,-Nn.ua,0).applyQuaternion(xh).add(w.position),B.position.copy(js),Nl.copy(xh).multiply($s.setFromAxisAngle(Lu,-t[S+3])),B.quaternion.copy(Nl).multiply($s.setFromAxisAngle(zl,-c*Br)),P.position.set(0,-Nn.fa,0).applyQuaternion(Nl).add(B.position),P.quaternion.copy(B.quaternion),t[D.hold]>.001){let N=t[D.hold];Ul.set(t[D.hx]+c*t[D.spread],t[D.hy],t[D.hz]).sub(w.position);let G=Ul.length(),E=(Nn.ua+Nn.fa)*.995;G>E&&(Ul.multiplyScalar(E/G),G=E);let O=Ul.clone().divideScalar(G),H=new oi(c*.75,-.55,-.35).applyQuaternion(Rr);H.addScaledVector(O,-H.dot(O)).normalize();let k=(Nn.ua**2+G*G-Nn.fa**2)/(2*G),J=Math.sqrt(Math.max(0,Nn.ua**2-k*k)),V=w.position.clone().addScaledVector(O,k).addScaledVector(H,J),K=w.position.clone().add(Ul),nt=H.clone().negate(),Mt=wh(new bs,V.clone().sub(w.position).normalize(),nt).multiply($s.setFromAxisAngle(zl,-c*Br)),Wt=wh(new bs,K.clone().sub(V).normalize(),nt).multiply($s.setFromAxisAngle(zl,-c*Br));w.quaternion.slerp(Mt,N),js.set(c*Math.sin(Br),-Math.cos(Br),0).applyQuaternion(w.quaternion),B.position.copy(w.position).addScaledVector(js,Nn.ua),B.quaternion.slerp(Wt,N),js.set(c*Math.sin(Br),-Math.cos(Br),0).applyQuaternion(B.quaternion),P.position.copy(B.position).addScaledVector(js,Nn.fa),P.quaternion.copy(B.quaternion)}}}var Mh={L:ri("thighL"),R:ri("thighR"),AL:ri("armL"),AR:ri("armR")},KT=ri("head"),ZT=ri("handL"),jT=ri("handR");var{sin:vi,cos:Ou,abs:Gu,min:Hu,max:Eh,PI:Li,exp:e3,sign:n3,hypot:i3,atan2:s3}=Math,pa=Li*2,an=i=>Hu(1,Eh(0,i)),Ut=(i,t,e)=>(e=an((e-i)/(t-i)),e*e*(3-2*e)),rt=(i,t,e)=>i+(t-i)*e,ku=Li/180,Bn=(i,t)=>{let e=(t-i)%pa;return e>Li&&(e-=pa),e<-Li&&(e+=pa),e},fo=(i,t,e,n)=>{for(let s=0;s<D.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function _e(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],c=o-s,l=(t-s)/c,A=n?(a-i[n-1][1])/(o-i[n-1][0])*c:0,h=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(A+l*(-3*r+3*a-2*A-h+l*(2*r-2*a+A+h)))}function Vi(i,t,e=0,n=0){let s=vi(t*2.1+e*3);i.set(ss());let r=.03+n*.05;i[D.py]=-.035-n*.13+s*.004,i[D.px]=vi(t*.9+e)*.012,i[D.cpitch]=.05+n*.42+s*.012,i[D.ppitch]=n*.22,i[D.hpitch]=-n*.05,i[D.pz]=-n*.05;for(let[o,a]of[[D.L,1],[D.R,-1]])i[o]=a*(.105+r),i[o+1]=yn,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[D.AL,D.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var c0=[0,0],rs={y:0,d:0,t:0};function O_(i,t,e,n,s){if(i<t){let r=i/t;rs.d=rt(e,-e,r);let o=Ut(.62,1,r);rs.y=yn+o*(.055+.045*s),rs.t=o*(.75+.25*s)-Ut(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;rs.d=rt(-e,e*(1+.12*s*(1-r)),o);let a=vi(Li*Hu(1,r*1.18))*(1-r*.35);rs.y=yn+.1*(1-Ut(0,.25,r))*1+n*a,rs.t=rt(1,-.28,Ut(.1,.75,r))+s*.55*a*(1-r)}}function Vu(i,t,e,n,s,r={}){let o=Ut(1.2,5.2,t),a=.42+.17*t,c=rt(.6,.36,Ut(.5,5,t)),l=a*c,A=rt(.07,.36,o);i.set(ss());let h=Ou(pa*2*s),f=r.low||0,u=0;for(let[g,p]of[[D.L,1],[D.R,-1]]){let m=(s+u++*.5)%1;O_(m,c,l,A,o);let x=rt(.095,.052,o)+Gu(e)*.05;i[g]=p*x+e*rs.d,i[g+2]=n*rs.d+.02*o,i[g+1]=rs.y,i[g+3]=rs.t*n,i[g+4]=.1,i[g+6]=.06,c0[u-1]=rs.d/l}let d=c0[0];i[D.py]=-.04-.035*o+.024*o*-h*-1+.008*h-f*.08,i[D.pz]=-.02*o,i[D.pyaw]=-d*.17*o*n,i[D.ppitch]=.1*o,i[D.proll]=.05*o*vi(pa*s+.6),i[D.cpitch]=rt(.05,.27,o)*Eh(.25,n)+f*.25,i[D.cyaw]=d*.24*(.3+.7*o)*n,i[D.croll]=-i[D.proll]*.7,i[D.hpitch]=.02,i[D.hyaw]=0;for(let[g,p]of[[D.AL,-1],[D.AR,1]]){let m=p*d;i[g]=.12*o+m*rt(.28,.92,o),i[g+1]=rt(.14,.2,o)+(m<0?.1*o:0),i[g+3]=rt(.35,1.55,o)+(m>0?.25*o:-.15*o),i[g+2]=.35*o+(m>0?.35*o:0)}return i}var Qu=i=>i/(2*(.42+.17*i)),xi={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},uo={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function G_(i,t,e){let n=xi[t.style],s=t.foot,r=s>0?D.L:D.R,o=s>0?D.R:D.L,a=s>0?D.AR:D.AL,c=s>0?D.AL:D.AR,l=e/n,A=t.pow??.8,h=vi(t.dir),f=Ou(t.dir),u=f,d=-h,g=(O,H)=>[t.bx+h*O+u*H,t.bz+f*O+d*H],p=t.style,m=p==="curl"?1:p==="pass"?1.25:0,x=g(-.03,-s*.21);i[o]=x[0],i[o+2]=x[1]-(t.slip||0),i[o+1]=yn+.05*(1-Ut(.1,.5,l))+(l>1.5?.05*Ut(1.5,2,l)*A:0),i[o+3]=-.18*(1-Ut(.2,.55,l))+.5*Ut(1.35,2,l)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let y,b,T,S,v,w=0;p==="pass"?(y=_e([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),b=_e([[0,s*.06],[1,0],[2.9,s*.1]],l),T=_e([[0,yn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,yn]],l),S=-.12,v=Ut(.2,.8,l)*(1-Ut(1.8,2.8,l))*78*ku):p==="curl"?(y=_e([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),b=_e([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),T=_e([[0,yn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,yn]],l),S=_e([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),v=Ut(.3,.9,l)*(1-Ut(1.3,2.4,l))*52*ku,w=-.18*Ut(.6,1,l)*(1-Ut(1.3,2,l))):p==="chip"?(y=_e([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),b=0,T=_e([[0,yn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,yn]],l),S=_e([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),v=.12):(y=_e([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),b=_e([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),T=_e([[0,yn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,yn]],l),S=_e([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),v=Ut(.4,.9,l)*(1-Ut(1.2,2,l))*.24);let B=g(y,b);i[r]=B[0],i[r+2]=B[1],i[r+1]=Eh(yn*.8,T),i[r+3]=S,i[r+4]=v+s*t.dir,i[r+5]=w,i[r+6]=v*.62+.12*Ut(.2,.6,l)*(1-Ut(.9,1.2,l));let P=p==="pass"?.45:p==="chip"?.6:1,F=_e([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*P;i[D.pyaw]=t.dir*.8-s*-1*F*-1,i[D.cyaw]=t.dir*.7+s*_e([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*P*1;let N=x[0]*.62,G=x[1]*.55;i[D.px]=rt(i[D.px],N,Ut(0,.6,l)*(1-Ut(2,3,l))),i[D.pz]=rt(i[D.pz],G-.13*Ut(.1,.6,l)*P+.12*Ut(1,1.7,l)*P,Ut(0,.6,l)*(1-Ut(2.2,3,l))),i[D.py]=-.075-.03*Ut(0,.7,l)*(1-Ut(1,1.6,l))+.03*Ut(1.1,1.8,l)*(1-Ut(2,2.8,l))*A,i[D.ppitch]=_e([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*P],[3,.03]],l),i[D.proll]=s*_e([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*P*(p==="curl"?1.35:1),i[D.cpitch]=_e([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(t.h>.5?.4:1)-(t.h>.5?.1*Ut(.6,1.2,l):0),i[D.croll]=s*_e([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*P*(p==="curl"?1.5:1),i[D.hyaw]=t.dir*.5*Ut(1.2,1.9,l),i[D.hpitch]=.42*Ut(.1,.5,l)*(1-Ut(1.25,1.7,l));let E=P;return i[a]=_e([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[a+1]=_e([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*E+(1-E)*.4,i[a+3]=_e([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[a+2]=0,i[c]=_e([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*E,i[c+1]=_e([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*E,i[c+3]=.55,i[c+2]=0,i}var Wu=.34;function Xu(i,t,e){let n=t.dir<0?-1:1,s=Gu(t.dir),r=Ut(0,.16,e),o=Ut(.12,.36,e),a=Ut(.42,.66,e),c=Ut(1.25,1.8,e),l=s*(72+14*a)*ku*o*(1-c);Vi(i,e,0,.9*(1-c));let A=t.high*.62*vi(Li*an((e-.12)/.62))*s+(1-s)*t.high*.35*vi(Li*an((e-.1)/.6)),h=s*(1-c);i[D.rroll]=-n*l,i[D.ry]=A+h*rt(0,.115,o)*1;let f=n>0?D.L:D.R,u=n>0?D.R:D.L;return i[D.py]=rt(i[D.py],-.05,o*h)-.08*r*(1-o),i[f+1]=rt(i[f+1],.16,o*h),i[f+2]=rt(i[f+2],-.18,o*h),i[f+3]=rt(0,.7,o*h),i[u+1]=rt(i[u+1],.34,o*h),i[u]=rt(i[u],n*-.12,o*h),i[u+2]=rt(i[u+2],.1,o*h),i[u+3]=rt(0,.5,o*h),i[D.cpitch]=rt(i[D.cpitch],.12,o),i[D.croll]=-n*.22*o*h,i[D.hpitch]=0,i[D.hold]=Ut(.06,.28,e)*(1-c),i[D.hx]=rt(0,n*.05,s*o),i[D.hy]=rt(.95+t.high*.75,1.72,s*o),i[D.hz]=rt(.36,.2,o),i[D.spread]=.1,i}function Yu(i,t=1){return i[D.hold]=t,i[D.hx]=0,i[D.hy]=1.02,i[D.hz]=.27,i[D.spread]=.105,i[D.cpitch]=Eh(i[D.cpitch],.1),i}function qu(i,t){let e=t/.5;return Vi(i,t),i[D.AR]=_e([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[D.AR]=_e([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[D.AR+3]=_e([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[D.AR+1]=.25,i[D.AL]=_e([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[D.cyaw]=_e([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[D.cpitch]=_e([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[D.L+2]=.18,i[D.R+2]=-.16,i}function Ju(i,t,e){let n=Ut(0,.16,e),s=Ut(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?D.L:D.R,c=o>0?D.R:D.L;return Vi(i,e),i[D.py]=rt(i[D.py],-.6,r),i[D.pz]=-.28*r,i[D.ppitch]=-.85*r,i[D.cpitch]=rt(.05,-.52,r),i[D.hpitch]=.1,i[D.proll]=o*.25*r,i[a]=rt(i[a],o*.04,r),i[a+1]=rt(yn,.13,r),i[a+2]=rt(0,.52,r),i[a+3]=rt(0,-.5,r),i[c]=rt(i[c],-o*.12,r),i[c+1]=rt(yn,.1,r),i[c+2]=rt(0,.1,r),i[c+3]=rt(0,.5,r),i[c+6]=.9*r,i[D.AL]=rt(.1,-.7,r),i[D.AR]=rt(.1,-.7,r),i[D.AL+1]=i[D.AR+1]=rt(.2,.85,r),i[D.AL+3]=i[D.AR+3]=.35,i}function Ku(i,t,e){let n=Ut(0,.1,e)*(1-Ut(.22,.42,e)),s=t.foot>0?D.L:D.R;return i[s]=rt(i[s],t.bx,n),i[s+2]=rt(i[s+2],Hu(.55,t.bz),n),i[s+1]=rt(i[s+1],.12,n),i[s+3]=rt(i[s+3],-.1,n),i[D.py]-=.1*n,i[D.pz]+=.1*n,i[D.cpitch]+=.2*n,i[D.AL+1]+=.5*n,i[D.AR+1]+=.5*n,i}function Zu(i,t){let e=vi(Li*an(t/.75));return i[D.cpitch]+=.7*e,i[D.py]-=.1*e,i[D.AL]+=1.1*e,i[D.AR]+=.9*e,i[D.AL+1]+=.7*e,i[D.AR+1]+=.8*e,i[D.hpitch]+=.2*e,i}function ju(i,t,e){let n=an(t/.42),s=vi(Li*n),r=e>0?D.L:D.R,o=-Li*.75+n*pa*.8;return i[r]=rt(i[r],e*(.02+.22*Ou(o+Li*.5)),s),i[r+2]=rt(i[r+2],.36+.17*vi(o+Li*.5),s),i[r+1]=rt(i[r+1],.27,s),i[r+3]=rt(i[r+3],.3,s),i[D.pyaw]+=-e*.35*s,i[D.cyaw]+=e*.45*s,i[D.croll]+=-e*.2*s,i[D.px]+=e*.06*s,i[D.py]-=.04*s,i[D.AL+1]+=.6*s,i[D.AR+1]+=.6*s,i}function $u(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=vi(Li*an((r-.22)/.6));Vi(i,e);let a=Ut(0,.18,r)*(1-Ut(.2,.3,r))+Ut(.82,.9,r)*(1-Ut(.92,1,r));i[D.ry]=.34*o,i[D.py]-=.13*a;for(let l of[D.L,D.R])i[l+3]=.8*o,i[l+1]=yn+.05*o,i[l+2]=-.14*o;let c=Ut(.12,.3,r)*(1-Ut(.85,1,r));i[D.AL]=rt(1.2,2.9,c),i[D.AR]=rt(1.2,2.9,c),i[D.AL+1]=i[D.AR+1]=.32,i[D.AL+3]=i[D.AR+3]=rt(1.3,.35,c),i[D.hpitch]=-.25*o,i[D.cpitch]=-.1*o}else if(t==="slide"){let r=Ut(0,.3,e);Vi(i,e),i[D.py]=rt(-.035,-.4,r),i[D.ppitch]=-.22*r,i[D.cpitch]=-.42*r,i[D.hpitch]=-.35*r;for(let[a,c]of[[D.L,1],[D.R,-1]])i[a]=c*rt(.1,.16,r),i[a+2]=rt(0,-.38,r),i[a+1]=rt(yn,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=vi(e*9)*.08;i[D.AL]=i[D.AR]=rt(.2,.55+o,r),i[D.AL+1]=i[D.AR+1]=rt(.2,1.75+o,r),i[D.AL+3]=i[D.AR+3]=rt(.4,.35,r)}else if(t==="pump"){Vi(i,e);let r=Gu(vi(s*5));i[D.py]-=.03*r,i[D.AR]=rt(1.9,2.6,r),i[D.AR+1]=.2,i[D.AR+3]=rt(1.7,1,r),i[D.AL]=.5,i[D.AL+3]=1.4,i[D.AL+1]=.3,i[D.cyaw]=-.25,i[D.hpitch]=-.15,i[D.croll]=.08*vi(s*5)}else t==="sad"&&(Vi(i,e),i[D.cpitch]=.22,i[D.hpitch]=.55,i[D.AL]=i[D.AR]=.5,i[D.AL+1]=i[D.AR+1]=.62,i[D.AL+3]=i[D.AR+3]=1.75,i[D.AL+2]=i[D.AR+2]=.9);return i}var{sin:ai,cos:Qi,abs:ue,min:We,max:$t,hypot:Ht,atan2:os,PI:Ch,sign:nn,sqrt:H_,exp:po}=Math,Nt=8,lt=14,u0=(i,t)=>{Nt=i,lt=t},be=2.05,Te=2,Dr=4;var Dt=.115,as=9.8,er=1.05,A0=.05,Fi=1.15,d0=(i,t)=>{let e=Math.abs(t);return e<14?i:-Math.sign(t)*(e<112?Math.min(1.81,.45+(e-14)/33):Math.min(2.7,1.81+(e-112)/30))};var h0=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],f0={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},V_=[[0,-3.2],[3.6,2.6],[-3.6,2.6]];var Q_={shot:0,dribble:0,pass:0,speed:0},Ph=class{constructor(t,e=Math.random,n=1,s=null){this.rand=e;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},o=$t(0,(r.shot+r.dribble+r.pass+r.speed)/4),a=h0[n]||h0[1],c={...t};this.level=n,c.sp*=a.sp*(1+.05*o),c.think*=a.think*(1-.12*o);for(let l of["tackle","aim","gk","press"])c[l]=We(.97,c[l]*a[l]);c.cut=a.cut,this.ai=[{...f0,sp:f0.sp*a.mate,cut:.6},c],this.score=[0,0],this.clock=120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let l=0;l<2;l++)for(let A=0;A<Dr;A++)this.p.push({id:l*Dr+A,team:l,i:A,gk:A===Dr-1,x:0,z:0,vx:0,vz:0,yaw:l?Ch:0,ph:Math.random(),act:null,at:0,cool:0,think:e(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:Dt,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(t,e={}){this.events.push({type:t,...e})}kickoff(t){let e=t?-1:1;this.phase="ready",this.pt=0,this.kick=t;for(let r of this.p){let o=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-o*(lt-.8)):(r.x=o*V_[r.i][0]*(r.team===t?1:.55),r.z=r.i?-o*(r.team===t?.9:3.4):-o*(r.team===t?5:7)),r.yaw=r.team?Ch:0}let n=this.p[t*Dr+1];n.x=0,n.z=-e*.5;let s=this.ball;Object.assign(s,{x:0,y:Dt,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=t?this.nearest(0,0,0).id:1}nearest(t,e,n,s){let r=null,o=1e9;for(let a of this.p)if(a.team===t&&!a.gk&&a!==s){let c=Ht(a.x-e,a.z-n);c<o&&(o=c,r=a)}return r}fwd(t){return[ai(t.yaw),Qi(t.yaw)]}might(t){return t.team?Q_:t.pw||this.pw}mine(t){return t.team===0&&t.id===this.ctl}busy(t){return t.act&&["strike","slide","dive","stumble","throw","hold"].includes(t.act.type)}aimAt(t,e,n,s){let r=t.team?-lt:lt,o=e-t.x,a=r-t.z,c=Ht(o,a);return{style:n>1.15&&s<.55&&c>3.5?"chip":ue(e)>.75&&s<.86?"curl":"laces",d:c}}shoot(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;let{style:r,d:o}=this.aimAt(t,e,n,s),a=t.team?-lt:lt,c=os(e-t.x,a-t.z),l=nn(e-t.x)*(t.team?-1:1)||1,A=r==="curl"?-l:(ue(Bn(t.yaw,c))>.5?-nn(Bn(t.yaw,c)):-1)||-1,h=c-A*(r==="curl"?.3:.16);return t.act={type:"strike",style:r,foot:A,pow:s,t:0,shot:{tx:e,ty:n,yaw:c,style:r,pow:s},face:h,hit:!1,h:an(n/2),goal:a},this.stats.shots+=t.team?0:1,this.say("windup",{p:t.id}),!0}path(t,e,n,s,r=22){let{style:o}=this.aimAt(t,e,n,s),a=this.ball,c=t.team?-lt:lt,l=c-a.z,A=e-a.x,h=Ht(A,l),f=nn(e-t.x)||1,u=this.might(t).shot,d=(1+.18*u)*(o==="chip"?rt(8.5,11,s):o==="curl"?rt(12,16.5,s):rt(14,22,s)),g=h/d,p=o==="curl"?f*rt(5,8.5,s)*(1+.35*u)*We(1,h/7):0,m=[];for(let x=0;x<=r;x++){let y=g*x/r;m.push([a.x+(A/g-p*g/2)*y+p*y*y/2,$t(Dt*.7,Dt+((n-Dt)/g+as*g/2)*y-as*y*y/2),a.z+l/g*y])}return{style:o,pts:m,foot:o==="curl"?-f:0}}pick(t,e,n){let s=null,r=-1e9,o=Ht(e,n)>.25,a=o?os(e,n):t.yaw;for(let c of this.p)if(c.team===t.team&&c!==t&&!c.gk){let l=c.x-t.x,A=c.z-t.z,h=Ht(l,A),u=-ue(Bn(a,os(l,A)))*(o?3:1.8)-ue(h-6)*.05;for(let d of this.p)d.team!==t.team&&!d.gk&&this.lane(t,c,d)<.7&&(u-=.35);u>r&&(r=u,s=c)}return s}pass(t,e,n){if(this.ball.owner!==t||this.busy(t))return!1;let s=this.pick(t,e,n);return s?this.passTo(t,s):!1}meet(t,e,n,s){let r=n.x,o=n.z,a=9,c=.5;for(let l=0;l<4;l++){let A=Ht(r-t,o-e);if(s)c=$t(.55,A/10.5),a=A/c;else{let f=rt(5.2,7,an(A/12));a=H_(f*f+4*A),c=(a-f)/2+.02}let h=We(.7,c)*.75;r=$t(-Nt+.7,We(Nt-.7,n.x+n.vx*h)),o=$t(-lt+.9,We(lt-.9,n.z+n.vz*h))}return{x:r,z:o,v:a,T:c}}lane(t,e,n){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r||1,a=an(((n.x-t.x)*s+(n.z-t.z)*r)/o);return Ht(n.x-t.x-s*a,n.z-t.z-r*a)}passTo(t,e){let{x:n,z:s}=this.meet(t.x,t.z,e),r=Ht(n-t.x,s-t.z),o=os(n-t.x,s-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=We(a,this.lane(t,{x:n,z:s},A)));let c=Bn(t.yaw,o),l=c>0?-1:1;return t.act={type:"strike",style:"pass",foot:l,pow:.4,t:0,pass:{q:e,x:n,z:s,loft:a<.95&&r>3},face:o-l*.35,hit:!1,h:0},t.team||this.stats.passes++,!0}skill(t){if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=null,n=1e9;for(let l of this.p)if(l.team!==t.team){let A=Ht(l.x-t.x,l.z-t.z);A<n&&(n=A,e=l)}let[s,r]=this.fwd(t),o=e&&nn((e.x-t.x)*r-(e.z-t.z)*s)||1,a=Ht(t.vx,t.vz)>2.2&&this.rand()<.55;t.act={type:a?"spin":"step",t:0,side:-o,yaw0:t.yaw,len:a?.52:.42};let c=this.mine(t)?this.might(t).dribble:0;return t.safe=.85+.45*c,t.skillCool=1.5-.75*c,t.burst=.95+.35*c,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:t.act.type}),!0}tackle(t,e){if(this.ball.owner===t||this.busy(t)||t.cool>0)return!1;let n=this.ball,s=Ht(n.x-t.x,n.z-t.z),r=os(n.x-t.x,n.z-t.z);if(t.yaw+=Bn(t.yaw,r)*.8,s>1.25||e){t.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let o=7.2;t.vx=ai(r)*o,t.vz=Qi(r)*o,t.cool=1.15,this.say("slide",{p:t.id})}else t.act={type:"poke",t:0,foot:-1,len:.42,done:!1},t.cool=.55;return!0}switchTo(){let t=this.ball,e=this.p[this.ctl],n=this.nearest(0,t.x+t.vx*.25,t.z+t.vz*.25,e);n&&(this.ctl=n.id)}step(t,e){this.t+=t;let n=this.ball;if(this.phase==="ready")this.pt+=t,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=$t(0,this.clock-t),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=t;let s=this.phase==="play";for(let r of this.p)r.cool=$t(0,r.cool-t),r.safe=$t(0,(r.safe||0)-t),r.skillCool=$t(0,(r.skillCool||0)-t),r.burst=$t(0,(r.burst||0)-t),r.act&&(r.act.t+=t,this.action(r,t));if(s){this.user(e,t);for(let r of this.p)r.gk?this.keeper(r,t):(r.id!==this.ctl||e.auto)&&this.think(r,t)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,t);this.apart(),this.moveBall(t),s&&this.contest(t)}finish(){this.phase="end",this.pt=0;let t=this.score[0]>this.score[1];this.say("end",{win:t});for(let e of this.p)e.act={type:"cheer",kind:e.team===0===t?e.i===1?"pump":"jump":"sad",t:0},e.vx=e.vz=0}user(t,e){let n=this.p[this.ctl],s=this.ball;if(!t.auto){let r=s.owner===n;if(n.mx=t.mx,n.mz=t.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(t.aim?.55:1),s.target===n&&!s.owner){let o=Ht(s.vx,s.vz)||1,a=s.vx/o,c=s.vz/o,l=$t(.2,(n.x-s.x)*a+(n.z-s.z)*c),A=s.x+a*l-n.x,h=s.z+c*l-n.z,f=Ht(A,h),u=We(1,f/.5),d=A/(f||1)*u,g=h/(f||1)*u;(l<2.2||f<.35)&&(d+=t.mx*.35,g+=t.mz*.35),n.mx=d,n.mz=g;return}if(!r&&Ht(t.mx,t.mz)<.15&&!s.owner&&Ht(s.x-n.x,s.z-n.z)<5){let a=s.x+s.vx*.35,c=s.z+s.vz*.35,l=Ht(a-n.x,c-n.z);l>.25&&(n.mx=(a-n.x)/l,n.mz=(c-n.z)/l)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),o=this.p[this.ctl];this.swap=(this.swap||0)-e,r&&r!==o&&this.swap<0&&Ht(o.x-s.x,o.z-s.z)>Ht(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(t,e){let n=this.ai[t.team],s=this.ball,r=t.team?-1:1,o=s.owner,a=o&&o.team===t.team;t.think-=e,t.top=5.2*n.sp*(t.burst>0?1.2:1);let c=(p,m,x=1,y=.25)=>{let b=p-t.x,T=m-t.z,S=Ht(b,T);if(S<y){t.mx=t.mz=0;return}let v=We(1,S/.9)*x;t.mx=b/S*v,t.mz=T/S*v};if(o===t){let p=r*lt,m=Ht(t.x,p-t.z),x=null,y=9;for(let w of this.p)if(w.team!==t.team&&!w.gk){let B=Ht(w.x-t.x,w.z-t.z);(w.z-t.z)*r>-.6&&B<y&&(y=B,x=w)}let b=(t.x>0?1:-1)*We(1.6,ue(t.x)*.6)-t.x*.4,T=-t.x*.35+(t.i===1?.8:-.8)*r*.6,S=r*3;if(x&&y<2.6){let w=nn(t.x-x.x)||(this.rand()<.5?1:-1),B=w>0?Nt-t.x:Nt+t.x;T+=(B<1.2?-w:w)*3.4*(2.8-y)/2}let v=Ht(T,S);if(t.mx=T/v,t.mz=S/v,t.top*=.9,t.think<0){t.think=n.think*(.6+this.rand()*.8);let w=x&&y<1.3,B=this.rand();if(m<8.6&&(B<.35+.4*(1-m/8.6)||m<4.2)){let P=this.p[(1-t.team)*Dr+Dr-1],F=nn(-P.x||this.rand()-.5)||1,N=this.rand()<n.aim,G=N?F*rt(.9,1.72,this.rand()):(this.rand()-.5)*4.9,E=N?rt(.25,1.55,this.rand()):rt(.2,2.7,this.rand());this.shoot(t,G,E,rt(.5,.95,this.rand()));return}if(w&&B<.3+.3*n.press){if(this.rand()<.45&&this.skill(t)||this.pass(t,t.mx,t.mz))return}else if((B<.14||t.z*r>lt-3&&ue(t.x)>4)&&this.pass(t,-t.x*.3,r))return}return}if(a||!o&&s.target&&s.target.team===t.team&&s.target!==t){let p=o||s.target,m=t.i,y=(t.i===0||t.i===3?0:(t.i===1?1:-1)*r)*3.9*Nt/8+ai(this.t*.7+t.id)*.8,b=p.z+r*(t.i===0?-3.6*lt/14:t.i===3?-.6:2.9*lt/14+ai(this.t*.5+t.id*2)*1.1);b=$t(-lt+2,We(lt-2.6,b)),t.i===0&&p.i!==0&&p.z*r<-4&&(y=-nn(p.x)*3),Ht(y-p.x,b-p.z)<2.6&&(y+=nn(y-p.x||1)*2.4);for(let T of this.p)T.team!==t.team&&this.lane(p,{x:y,z:b},T)<.7&&(y+=(y>T.x?1:-1)*1.1);c($t(-Nt+1,We(Nt-1,y)),b,.9);return}if(!o){let p=this.nearest(t.team,s.x,s.z),m=We(.8,Ht(s.x-t.x,s.z-t.z)/7);if(s.target===t){let x=Ht(s.vx,s.vz)||1,y=$t(.2,((t.x-s.x)*s.vx+(t.z-s.z)*s.vz)/x);c(s.x+s.vx/x*y,s.z+s.vz/x*y,1,.12);return}if(p===t||t.team===0&&p.id===this.ctl&&this.nearest(0,s.x,s.z,p)===t&&!1){c(s.x+s.vx*m,s.z+s.vz*m,1,.1);return}}let l=o||s,A=this.nearest(t.team,l.x,l.z),h=t.team===1?A===t:A===t&&A.id!==this.ctl,f=-r*lt;if(h){let p=Ht(l.x-t.x,l.z-t.z),m=.45+We(.8,p*.12);c(l.x+(o?o.vx*.22:0),l.z+(o?o.vz*.22:0)-r*(p>1.6?m:0),rt(.72,1,n.press),.3),o&&p<1.35&&t.think<0&&(t.think=n.think*(1+this.rand()),this.rand()<n.tackle*(o&&this.mine(o)?1-.4*this.might(o).dribble:1)&&this.tackle(t,p>1.05&&this.rand()<.35));return}let u=this.p.filter(p=>p.team!==t.team&&!p.gk&&p!==o),d=u[t.i%$t(1,u.length)]||l,g=t.i===0?.42:.3;c(rt(d.x,0,g),rt(d.z,f,g*.8),.88,.35)}keeper(t,e){let n=this.ball,s=t.team?-1:1,r=-s*lt,o=this.ai[t.team];if(t.top=3.4,t.act){t.act.type==="hold"&&(t.mx=t.mz=0);return}let a=(n.z-r)*s,c=Ht(n.x,n.z-r),l=rt(.55,1.7,an(1-c/12));n.owner&&n.owner.team!==t.team&&c<4.4&&(l=2);let A=$t(-be+.35,We(be-.35,n.x*l/$t(1.2,a)*1.05)),h=r+s*l,f=A-t.x,u=h-t.z,d=Ht(f,u);if(t.mx=d>.06?f/$t(d,.35):0,t.mz=d>.06?u/$t(d,.35):0,t.face=os(n.x-t.x,n.z-t.z),!n.owner&&!n.shot&&Ht(n.x-t.x,n.z-t.z)<2.4&&ue(n.x)<be+1.2&&a<2.6){let g=Ht(n.x-t.x,n.z-t.z)||1;t.top=4.6,t.mx=(n.x-t.x)/g,t.mz=(n.z-t.z)/g,g<.7&&n.y<1.3&&this.catchBall(t)}n.owner&&n.owner.team!==t.team&&!this.busy(n.owner)&&Ht(n.x-t.x,n.z-t.z)<.75&&t.cool<=0&&(t.cool=1,this.rand()<o.gk*.55&&!(n.owner.safe>0)&&this.catchBall(t))}catchBall(t){let e=this.ball;e.owner=t,e.shot=null,e.target=null,e.vx=e.vy=e.vz=0,t.act={type:"hold",t:0,len:.9},this.say("catch",{p:t.id})}action(t,e){let n=t.act,s=this.ball;if(n.type==="strike"){let r=xi[n.style],o=uo[n.style];if(t.yaw+=Bn(t.yaw,n.face)*(1-po(-e*(n.t<r?17:2))),!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(t,n)),n.t>=o&&(t.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&Ht(s.x-t.x-ai(t.yaw)*.25,s.z-t.z-Qi(t.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let o=s.owner;if(!o||o.team!==t.team&&!(o.safe>0)){n.done=!0,o&&(o.cool=.7,o.act=o.act&&o.act.type==="strike"&&o.act.hit?o.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=t,s.target=null,s.shot=null;let a=n.type==="slide"?5.2:2.6;s.vx=ai(t.yaw)*a+t.vx*.25,s.vz=Qi(t.yaw)*a+t.vz*.25,s.vy=.5,!t.team&&o&&this.stats.steals++,this.say("tackle",{p:t.id,won:!!o})}}n.t>=n.len&&(t.act=null)}else if(n.type==="spin"||n.type==="step")(n.t>=n.len||s.owner!==t)&&(t.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=t.team?-1:1,o=null,a=-9;for(let c of this.p)if(c.team===t.team&&!c.gk){let l=9;for(let A of this.p)A.team!==t.team&&(l=We(l,Ht(A.x-c.x,A.z-c.z)));l-=ue(Ht(c.x-t.x,c.z-t.z)-7)*.2,l>a&&(a=l,o=c)}t.act={type:"throw",t:0,len:.5,q:o},t.face=os(o.x-t.x,o.z-t.z)}}else if(n.type==="throw"){if(t.yaw+=Bn(t.yaw,t.face)*(1-po(-e*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,o=Ht(r.x-t.x,r.z-t.z),a=$t(.45,o/11.5);s.owner=null,s.free=.05,s.last=t,t.cool=.8,s.target=r,s.passT=0;for(let c of this.p)c.reads=this.rand()<this.ai[c.team].cut;s.x=t.x+ai(t.yaw)*.4,s.z=t.z+Qi(t.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*a*.7-s.x)/a,s.vz=(r.z+r.vz*a*.7-s.z)/a,s.vy=(.2-s.y)/a+as*a/2,s.curl=0,this.say("throw")}n.t>=n.len&&(t.act=null)}else n.type==="dive"?n.t>=1.75?t.act=null:n.move&&n.t>.1&&n.t<.62&&(t.x+=n.mx*e):n.type==="stumble"&&n.t>=n.len&&(t.act=null)}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=$t(0,xi[e.style]-e.t),o=(e.style==="pass"?.4:.38)+We(.5,r*rt(e.style==="pass"?2.6:1.9,We(4,t.v||0),.35)),a=Qi(t.yaw),c=ai(t.yaw);return[t.x+s*a+o*c,t.z-s*c+o*a]}strikeBall(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,e.pass){let u=e.pass,d=this.meet(n.x,n.z,u.q,u.loft),g=d.x-n.x,p=d.z-n.z,m=Ht(g,p)||1;n.target=u.q,n.passT=0;let x=1-.6*this.might(t).pass;for(let y of this.p)y.reads=this.rand()<this.ai[y.team].cut*(y.team?x:1);u.q.cool=0,n.vx=g/m*d.v,n.vz=p/m*d.v,n.vy=u.loft?as*d.T/2:0,n.y=Dt,this.say("pass",{p:t.id});return}let s=e.shot,r=e.goal,o=r-n.z,a=s.tx-n.x,c=Ht(a,o),l=s.style==="chip"?rt(8.5,11,s.pow):s.style==="curl"?rt(12,16.5,s.pow):rt(14,22,s.pow),A=this.might(t).shot,h=c/(l*(1+.18*A));n.y=Dt,n.vz=o/h;let f=s.style==="curl"?-e.foot*(t.team?-1:1)*rt(5,8.5,s.pow)*(1+.35*A)*We(1,c/7):0;n.curl=f,n.vx=a/h-f*h/2,n.vy=(s.ty-n.y)/h+as*h/2,n.shot={by:t.id,team:t.team,tx:s.tx,ty:s.ty,T:h,t:0,goal:r,style:s.style},this.say("shot",{p:t.id,style:s.style,pow:s.pow,kmh:Math.round(l*(1+.18*A)*4.2)}),this.plan(n.shot,c)}plan(t,e){let n=this.p[(1-t.team)*Dr+Dr-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=ue(t.tx)<be&&t.ty<Te,o=t.T*(1-ue(n.z-t.goal)/$t(1,e)*1),c=t.tx*.9-n.x,l=$t(0,ue(c)-.35),A=rt(.2,.09,s.gk),h=A+.06+l/rt(4.4,7.4,s.gk)+(t.ty>1.45?.08:0),f=r?Ut(-.17,.09,o-h)*rt(.62,.98,s.gk):0;t.team===0&&this.score[0]<this.score[1]&&(f*=.85);let u=this.might(this.p[t.by]).shot;f*=1-.3*u,r&&(f=$t(f,(1-Ut(.15,1,l))*rt(.6,.92,s.gk)*(1-.18*u))),t.saved=this.rand()<f;let d=$t(-1,We(1,c/1.5))*(n.team?-1:1),g=$t(.02,o-Wu);t.keeper=n,t.when=o,t.dive={at:t.saved?g:$t(g,A*.8),dir:ue(d)<.28?0:d,high:an((t.ty-.35)/1.4),mx:$t(0,ue(c)-1.15)*nn(c)/.5*(t.saved?1:.55)}}reach(t,e){let n=this.ball,s=e.goal>0?-1:1,r=Ht(n.vx,n.vz)||1,o=$t(.14,e.when-e.t-.28/r),a=n.x+n.vx*o+.5*n.curl*o*o,c=$t(Dt,n.y+n.vy*o-as/2*o*o),l=a-t.x,A=a,h=We(Te-.1,c);return e.saved||(ue(l)>.85?A=t.x+nn(l)*$t(.75,ue(l)*.8-.12):h=h>1?h-.45:h+.4),{D:$t(.24,o),G:[A,h,t.z+s*.28],x0:t.x,z0:t.z,saved:e.saved}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=t.top||5,a=Ht(s,r);a>1&&(s/=a,r/=a);let c=13;if(n){if(n.type==="strike"){let y=xi[n.style],b=n.style==="pass"?2.6:n.t<y?1.9:.9,T=[ai(n.face),Qi(n.face)];s=T[0],r=T[1],o=b,c=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))o=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))o=0,c=16;else if(n.type==="slide"){let y=po(-e*2.6);t.vx*=y,t.vz*=y,c=0}else if(n.type==="poke")o*=.8;else if(n.type==="spin"||n.type==="step"){o=n.type==="spin"?4.4:4;let y=Qi(t.yaw0||n.yaw0),b=ai(n.yaw0);a<.2&&(s=b,r=y),s+=y*n.side*.55,r-=b*n.side*.55;let T=Ht(s,r);s/=T,r/=T}}let l=s*o,A=r*o,h=l-t.vx,f=A-t.vz,u=Ht(h,f),d=c*e,g=t.vx,p=t.vz;u>d&&u>0?(t.vx+=h/u*d,t.vz+=f/u*d):c&&(t.vx=l,t.vz=A),t.x+=t.vx*e,t.z+=t.vz*e;let m=.32;if(t.gk&&(t.x=$t(-3.2,We(3.2,t.x))),ue(t.x)>Nt-m&&(t.x=nn(t.x)*(Nt-m),t.vx*=.2),ue(t.z)>lt-m&&(t.z=nn(t.z)*(lt-m),t.vz*=.2),t.v=Ht(t.vx,t.vz),!n||n.type==="poke"||n.type==="stumble"){let y=t.yaw;t.gk?y=t.face??t.yaw:t.v>.5?y=os(t.vx,t.vz):this.ball.owner!==t&&(y=os(this.ball.x-t.x,this.ball.z-t.z));let b=Bn(t.yaw,y);t.yaw+=b*(1-po(-e*11))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*Ch*Ut(0,1,n.t/n.len));let x=((t.vx-g)*Qi(t.yaw)-(t.vz-p)*ai(t.yaw))/$t(e,.001);t.lean=rt(t.lean,$t(-1,We(1,x/13)),1-po(-e*8))}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,c=Ht(o,a)||.01,l=.58-c;if(l>0){let A=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=o/c*l*A,s.z-=a/c*l*A,r.x+=o/c*l*(1-A),r.z+=a/c*l*(1-A)}}}moveBall(t){let e=this.ball,n=e.owner;if(e.free=$t(0,e.free-t),e.px=e.x,e.py=e.y,e.pz=e.z,n){let a,c,l=Dt,A=n.act,[h,f]=this.fwd(n);if(A&&(A.type==="hold"||A.type==="throw")){if(a=n.x+h*.33,c=n.z+f*.33,l=1.02,A.type==="throw"){let x=A.t/.3;a=n.x+h*rt(.3,-.05,x)+-Qi(n.yaw)*.25*x,c=n.z+f*rt(.3,-.05,x)+ai(n.yaw)*.25*x,l=rt(1.02,1.75,x)}}else if(A&&A.type==="strike")[a,c]=this.spot(n,A);else{let x=an(n.v/5),y=(n.ph*2+.15)%1,b=.4+.1*x+.3*x*ai(Ch*y),T=-.09;a=n.x+h*b+Qi(n.yaw)*T,c=n.z+f*b-ai(n.yaw)*T,A&&A.type==="spin"&&(a=n.x+h*.36,c=n.z+f*.36),A&&A.type==="step"&&(a=n.x+h*.38,c=n.z+f*.38)}let u=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(A&&A.type==="strike")&&c*u>lt-Dt*.5&&ue(e.x)<be-.2&&e.z*u>lt-.6){e.owner=null,e.last=n,e.free=.5,e.shot=null,e.target=null,e.curl=0,e.y=Dt,e.vx=(a-e.x)*2,e.vy=0,e.vz=u*5.5,this.say("pass",{p:n.id});return}let d=1-po(-t*(A&&A.type==="strike"?34:19)),g=rt(e.x,a,d),p=rt(e.z,c,d),m=rt(e.y,l,d);e.vx=(g-e.x)/t,e.vz=(p-e.z)/t,e.vy=0,e.x=$t(-Nt+Dt,We(Nt-Dt,g)),e.z=$t(-lt+Dt,We(lt-Dt,p)),e.y=m;return}if(e.target){e.passT=(e.passT||0)+t;let a=e.target,c=Ht(e.vx,e.vz),l=a.x+a.vx*.12-e.x,A=a.z+a.vz*.12-e.z,h=Ht(l,A);if(e.passT>2.2||c<.6)e.target=null;else if(c>1&&h>.3){let f=os(e.vx,e.vz),u=$t(-2.6*t,We(2.6*t,Bn(f,os(l,A))));e.vx=ai(f+u)*c,e.vz=Qi(f+u)*c}}let s=$t(1,Math.ceil(Ht(e.vx,e.vy,e.vz)*t/.07)),r=t/s;for(let a=0;a<s;a++)this.sub(r);let o=e.shot;if(o){o.t+=t;let a=o.keeper;if(a&&!o.dove&&o.t>=o.dive.at&&(o.dove=!0,a.act={type:"dive",t:0,dir:o.dive.dir,high:o.dive.high,mx:o.dive.mx,move:!0,...this.reach(a,o)},a.vx=a.vz=0,this.say("dive")),a&&o.saved&&!o.met&&o.t>=o.when-.01){o.met=!0;let c=Ht(e.vx,e.vz)<13.5&&this.rand()<.6;this.say("save",{p:a.id,soft:c});let l=o.goal;c&&ue(o.dive.dir)<.5?this.catchBall(a):(e.last=a,e.vx=(nn(e.x-a.x||o.tx)||1)*rt(2,4.5,this.rand()),e.vz=-nn(l)*rt(3,6,this.rand()),e.vy=rt(1.5,3.4,this.rand()),e.curl=0),e.shot=null,e.free=.12}else o.t>o.T+1.2&&(e.shot=null)}}sub(t){let e=this.ball;e.vy-=as*t,e.curl&&(e.vx+=e.curl*t);let n=e.z;if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<Dt&&(e.y=Dt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=Dt+.01){let s=Ht(e.vx,e.vz),r=$t(0,s-2*t)/(s||1);e.vx*=r,e.vz*=r}if(this.inNet){let s=this.inNet*lt;ue(e.z)>lt+Fi-Dt&&(e.z=nn(e.z)*(lt+Fi-Dt),e.vz*=-.12,e.vx*=.5,e.vy*=.6),ue(e.x)>be-Dt&&(e.x=nn(e.x)*(be-Dt),e.vx*=-.15),e.y>Te-.1&&(e.y=Te-.1,e.vy*=-.1),ue(e.z)<lt+Dt*1.5&&(e.z=this.inNet*(lt+Dt*1.5),e.vz*=-.2);let r=po(-t*2.2);e.vx*=r,e.vz*=r;return}if(ue(e.x)>Nt-Dt){e.x=nn(e.x)*(Nt-Dt);let s=e.y<er;e.vx*=-(s?.72:.35),e.vz*=s?.94:.7,e.curl=0,this.say(s?"wall":"fence",{v:Ht(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(e.shot=null)}if(e.mouth){let s=nn(e.z);if(ue(e.z)<lt-Dt){e.mouth=!1;return}ue(e.x)>be-Dt&&(e.x=nn(e.x)*(be-Dt),e.vx*=-.4),e.y>Te-Dt&&(e.y=Te-Dt,e.vy*=-.3),ue(e.z)>lt+Dt&&(e.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(e.z=s*(lt-Dt),e.vz*=-.5));return}if(ue(e.z)>lt-Dt){let s=nn(e.z),r=ue(ue(e.x)-be)<Dt+A0&&e.y<Te+Dt,o=ue(e.y-Te)<Dt+A0&&ue(e.x)<be;if(r||o){let c=Ht(e.vx,e.vy,e.vz);r?(e.vx=(ue(e.x)>be?1:-1)*nn(e.x)*$t(1.5,c*.4),e.vz=-s*ue(e.vz)*.6):(e.vy=(e.y>Te?1:-1)*$t(1.5,c*.35),e.vz=-s*ue(e.vz)*.55),e.z=s*(lt-Dt),e.curl=0,e.shot=null,this.say("post",{v:c});return}if(ue(e.x)<be&&e.y<Te){e.mouth=!0;return}e.z=s*(lt-Dt);let a=e.y<er;e.vz*=-(a?.7:.35),e.vx*=a?.94:.7,e.curl=0,this.say(a?"wall":"fence",{v:Ht(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(this.say("miss",{team:e.shot.team}),e.shot=null)}}goal(t){let e=this.ball;this.score[t]++,this.inNet=t?-1:1,this.phase="goal",this.pt=0;let n=e.last;(!n||n.team!==t)&&(n=e.shot?this.p[e.shot.by]:this.nearest(t,e.x,e.z)),this.scorer=n;let s=e.shot;e.shot=null,this.say("goal",{team:t,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-t}celebrate(){for(let t of this.p)t.team===this.scorer.team?t.act={type:"cheer",kind:t===this.scorer?["slide","jump","pump"][this.score[t.team]%3]:"jump",t:0}:t.gk||(t.act={type:"cheer",kind:"sad",t:0}),t.vx=t.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(t){let e=this.ball;if(e.owner){let c=e.owner;if(!c.gk&&!(c.safe>0)&&!(c.act&&c.act.type==="strike")){for(let l of this.p)if(l.team!==c.team&&!l.gk&&!this.busy(l)&&l.cool<=0){let A=Ht(e.x-l.x,e.z-l.z),h=l.id===this.ctl;if(A<.55){if(l.near+=t*(h?2:this.ai[l.team].tackle*1.1),l.near>.42){l.near=0,c.cool=.55,c.act={type:"stumble",t:0,len:.6},e.owner=l,e.last=l,h&&this.stats.steals++,this.say("steal",{p:l.id});return}}else l.near=$t(0,l.near-t)}}return}if(e.free>0||e.y>1.35)return;let n=Ht(e.vx,e.vz),s=null,r=.62;for(let c of this.p){if(c.gk||c.cool>0||this.busy(c)||e.shot&&e.shot.team===c.team||e.target&&e.target.team!==c.team&&!c.reads)continue;let l=Ht(e.x-c.x,e.z-c.z)-(e.target===c?.45:0);l<r&&(r=l,s=c)}if(!s)return;let o=s,a=Ht(e.vx-o.vx,e.vz-o.vz);if(e.shot||a>12.5&&e.target!==o){(o.blocked!==e.shot||!e.shot)&&(o.blocked=e.shot,o.cool=.25,this.rand()<.55&&(e.vx=e.vx*-.25+(this.rand()-.5)*3,e.vz*=-.3,e.vy=1.4,e.curl=0,e.shot=null,e.target=null,e.free=.1,this.say("block")));return}e.owner=o,e.last=o,e.target=null,e.curl=0,e.shot=null,this.say("trap",{p:o.id}),o.team===0?this.ctl=o.id:o.think=this.ai[1].think*(.5+this.rand())}};u0(5.5,9);var ma={},nr=null,ln=Zs.heads,W_=Object.keys(ln.pos);function p0(i){for(let[o,a]of Object.entries(Zs.meshes)){let c=new ke,l=new Int16Array(i,a.pos,a.n*3),A=new Float32Array(a.n*3);for(let h=0;h<A.length;h++)A[h]=l[h]/2e4;if(c.setAttribute("position",new le(A,3)),c.setAttribute("normal",new yr(new $r(new Int8Array(i,a.nrm,a.n*4),4),3,0,!0)),c.setAttribute("za",new le(new Uint8Array(i,a.za,a.n*2),2)),a.one||(c.setAttribute("skinIndex",new le(new Uint8Array(i,a.si,a.n*4),4)),c.setAttribute("skinWeight",new le(new Uint8Array(i,a.sw,a.n*4),4,!0))),a.one){let h=new Uint8Array(a.n*4),f=new Uint8Array(a.n*4);for(let p=0;p<a.n;p++)h[p*4]=a.one,f[p*4]=255;c.setAttribute("skinIndex",new le(h,4)),c.setAttribute("skinWeight",new le(f,4,!0)),c.setAttribute("can",new le(new Int16Array(i,a.can,a.n*3),3));let u=new Uint16Array(i,a.idx,a.t*3),d=u.length-a.dbl,g=new Uint16Array(u.length+d);g.set(u);for(let p=0;p<d;p+=3)g[u.length+p]=u[a.dbl+p],g[u.length+p+1]=u[a.dbl+p+2],g[u.length+p+2]=u[a.dbl+p+1];c.setIndex(new le(g,1))}else c.setIndex(new le(new Uint16Array(i,a.idx,a.t*3),1));c.boundingSphere=new Pi(new R(0,.8,0),2.2),ma[o]=c}let t=ln.n,e=(o,a,c,l)=>new le(new o(i,a,t*c),c,l),n={za:e(Uint8Array,ln.za,2),skinIndex:e(Uint8Array,ln.si,4),skinWeight:e(Uint8Array,ln.sw,4,!0),can:e(Int16Array,ln.can,3),dS:e(Int16Array,ln.dS,3),dB:e(Int16Array,ln.dB,3),nS:e(Int8Array,ln.nS,4,!0)},s=[new le(new Uint16Array(i,ln.idx,ln.t*3),1),new le(new Uint16Array(i,ln.lo,ln.tl*3),1)];for(let o of W_){let a=new Int16Array(i,ln.pos[o],t*3),c=new Float32Array(t*3);for(let h=0;h<c.length;h++)c[h]=a[h]/2e4;let l=new le(c,3),A=e(Int8Array,ln.nrm[o],4,!0);s.forEach((h,f)=>{let u=new ke;u.setAttribute("position",l),u.setAttribute("normal",A);for(let d in n)u.setAttribute(d,n[d]);u.setIndex(h),u.boundingSphere=new Pi(new R(0,.8,0),2.2),ma["head_"+o+(f?"_lo":"")]=u})}nr=new Un,nr.flipY=!1,nr.generateMipmaps=!0,nr.minFilter=ns,nr.anisotropy=4;let r=new Image;r.onload=()=>{nr.image=r,nr.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(i,ln.mask[0],ln.mask[1])],{type:"image/webp"})),nr.userData.ready=r.decode().catch(()=>{})}var m0=i=>ma[i];var td=i=>i.head&&ln.pos[i.head]?i.head:(()=>{let t=new xt(i.skin),e=t.r*.3+t.g*.6+t.b*.1;return i.girl?e<.2?"zuri":e<.48?"lina":"ruby":(e<.2?"kofi":e<.4?"lian":"kian").replace("lian","kian")})(),X_="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",Y_=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;function q_(i){let t={cSkin:{value:new xt(i.skin)},cA:{value:new xt(i.a)},cB:{value:new xt(i.b)},cShorts:{value:new xt(i.shorts)},cSock:{value:new xt(i.socks)},cBoot:{value:new xt(i.boots)},cSole:{value:new xt(i.sole||"#f4f7fb")},cHair:{value:new xt(i.hairColor)},cIris:{value:new xt(i.iris||"#5b3a1e")},mask:{value:nr},freck:{value:i.freckles?1:0},curl:{value:/curly|flat|puffs/.test(i.hair)?1:0},hairS:{value:new R(...ln.fit[td(i)].s)},hairO:{value:new R(...ln.fit[td(i)].o)},cBand:{value:new xt(i.band||"#ffffff")},kit:{value:i.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new yt},girl:{value:i.girl?1:0},cGlove:{value:new xt(i.gloves||"#ffffff")},gloved:{value:i.gloves?1:0},sleeves:{value:i.sleeves?1:0},rimC:{value:new xt("#9cc8ff")},rimP:{value:.55},glow:{value:0}},e=new Oi({roughness:.6,metalness:0,envMapIntensity:.9});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+X_).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Y_).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"player4",e}function J_(i){let e=document.createElement("canvas");e.width=512*2,e.height=512;let n=e.getContext("2d");for(let r=0;r<2;r++){if(n.save(),n.beginPath(),n.rect(r*512,0,512,512),n.clip(),n.translate(r*512,0),n.fillStyle=i.a,n.fillRect(0,0,512,512),n.fillStyle=i.b,i.style==="stripes")for(let l=-2;l<=2;l++)n.fillRect(512/2+l*84-20,0,40,512);if(i.style==="hoops")for(let l=0;l<5;l++)n.fillRect(0,70+l*104,512,46);if(i.style==="sash"&&(n.save(),n.translate(512/2,512/2),n.rotate(r?.72:-.72),n.fillRect(-512,-42,512*2,84),n.restore()),i.style==="half"&&n.fillRect(r?0:512/2,0,512/2,512),i.style==="chev"&&(n.lineWidth=40,n.strokeStyle=i.b,n.beginPath(),n.moveTo(60,130),n.lineTo(512/2,250),n.lineTo(452,130),n.stroke()),i.style==="bolt"){n.globalAlpha=.9,n.beginPath();for(let[l,A]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])n.lineTo(r?512-l:l,A);n.fill(),n.globalAlpha=1}if(i.style==="fade"){let l=n.createLinearGradient(0,150,0,512);l.addColorStop(0,i.a),l.addColorStop(1,i.b),n.fillStyle=l,n.fillRect(0,0,512,512)}let o=String(i.number),a=i.ink||"#fff",c=i.outline||"rgba(0,0,0,.55)";n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",r?(n.font="400 232px Lilita One, Arial Black, sans-serif",n.lineWidth=20,n.strokeStyle=c,n.strokeText(o,512/2,262),n.fillStyle=a,n.fillText(o,512/2,262),i.name&&(n.font="400 48px Lilita One, Arial Black, sans-serif",n.lineWidth=9,n.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),n.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(n.font="400 84px Lilita One, Arial Black, sans-serif",n.lineWidth=12,n.strokeStyle=c,n.strokeText(o,512/2,235),n.fillStyle=a,n.fillText(o,512/2,235),n.save(),n.translate(338,150),n.fillStyle=a,n.beginPath(),n.moveTo(-24,-26),n.lineTo(24,-26),n.lineTo(24,6),n.quadraticCurveTo(20,26,0,34),n.quadraticCurveTo(-20,26,-24,6),n.fill(),n.fillStyle=i.a,n.font="400 38px Lilita One, Arial Black",n.fillText("K",0,2),n.restore()),n.restore()}let s=new Qs(e);return s.colorSpace=dn,s.anisotropy=4,s}var Bh=class{constructor(t){this.look=t;let e=this.mat=q_({...t,kit:J_(t)});this.bones=Sh(),this.group=new pn,this.tilt=new pn,this.group.add(this.tilt),this.skel=new il(this.bones,l0());for(let r of this.bones)this.tilt.add(r);let n=(r,o,a)=>{let c=new nl(ma[r],o);return c.bind(this.skel,new Gt),c.frustumCulled=!1,c.castShadow=a,c.receiveShadow=!a,this.tilt.add(c),c};this.body=n("body",e,!1),this.hn="head_"+td(t),this.head=n(this.hn,e,!1),t.hair&&t.hair!=="none"&&n("hair_"+t.hair,e,!1),t.band&&n("band",e,!1);let s=new xe({colorWrite:!1,depthWrite:!1});if(this.shadow=n("low",s,!0),n(this.hn+"_lo",s,!0).receiveShadow=!1,this.shadow.receiveShadow=!1,t.hair&&t.hair!=="none"){let r=n("hair_"+t.hair,s,!0);r.receiveShadow=!1}this.pose=ss(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3}detail(t){this.body.geometry=ma[t?"body":"mid"],this.head.geometry=ma[this.hn+(t?"":"_lo")]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[D.ry],this.tilt.rotation.set(t[D.rpitch],0,t[D.rroll]),Th(this.bones,t)}face(t,e){this.nextBlink-=e;let n=this.mat.userData.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};function Wi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ke;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let h=i[A],f=0,u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,A),l+=d}}if(e){let A=0,h=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let d=0;d<u.count;++d)h.push(u.getX(d)+A);A+=i[f].attributes.position.count}c.setIndex(h)}for(let A in r){let h=g0(r[A]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,h)}for(let A in o){let h=o[A][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let f=0;f<h;++f){let u=[];for(let g=0;g<o[A].length;++g)u.push(o[A][g][f]);let d=g0(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(d)}}}return c}function g0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new le(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let h=c/e;for(let f=0,u=A.count;f<u;f++)for(let d=0;d<e;d++){let g=A.getComponent(f,d);a.setComponent(f+h,d,g)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var Rn=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Qs(s);return n&&(r.colorSpace=dn),r.anisotropy=8,r};function Ms(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var K_="Lilita One, Arial Black, sans-serif";var v0=()=>Rn(128,128,i=>{i.clearRect(0,0,128,128),i.strokeStyle="#dfe8f5",i.lineWidth=5,i.beginPath();for(let t of[-64,0,64,128])i.moveTo(t,0),i.lineTo(t+128,128),i.moveTo(t+128,0),i.lineTo(t,128);i.stroke()}),Z_=()=>Rn(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function x0(i,t){return Rn(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let c=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,c+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+K_,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+c/2,s/2+4,c-30),r+=c}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var Rh="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function y0(){let i=new Oe({side:mn,depthWrite:!1,fog:!1,uniforms:{k:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Rh+`varying vec3 d;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=sky(v);if(v.y>.01){vec2 u=v.xz/(v.y+.12)*vec2(1.,.55);float f=n(u*1.6)*.5+n(u*3.4+4.)*.3+n(u*7.+9.)*.2;float cl=smoothstep(.50,.80,f)*smoothstep(.02,.16,v.y)*smoothstep(.8,.3,v.y);c=mix(c,mix(vec3(1.,.52,.42),vec3(.38,.24,.52),smoothstep(.08,.4,v.y)),cl*.75);vec2 g=floor(v.xz/(v.y+.3)*90.);float st=step(.9965,h(g))*smoothstep(.25,.6,v.y);c+=st*.7;}gl_FragColor=vec4(c*k,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),t=new Yt(new ki(1,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function w0(){let i=Ms(11),t=[],e=90;for(let o=0;o<e;o++){let a=(i()*1.5-.75)*Math.PI,c=48+i()*60,l=6+Math.pow(i(),2)*34*(c/80),A=5+i()*8,h=new Bi(A,l,A*.8);h.deleteAttribute("uv");let f=Math.sin(a)*c,u=Math.cos(a)*c;h.rotateY(a+(i()-.5)*.5),h.translate(f,l/2-13,u);let d=h.attributes.position.count,g=new Float32Array(d).fill(i()*100);h.setAttribute("seed",new le(g,1)),t.push(h)}let n=Wi(t),s=new Oe({fog:!1,vertexShader:"attribute float seed;varying vec3 p;varying vec3 n;varying float s;varying float dz;void main(){p=position;n=normal;s=seed;vec4 v=modelViewMatrix*vec4(position,1.);dz=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:Rh+`varying vec3 p;varying vec3 n;varying float s;varying float dz;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2))+s)*43758.5);}void main(){vec3 q=normalize(n);float u=abs(q.x)>abs(q.z)?p.z:p.x;vec2 c=vec2(u/1.15,p.y/1.45);vec2 f=fract(c),i=floor(c);float w=step(.22,f.x)*step(f.x,.78)*step(.28,f.y)*step(f.y,.80)*step(abs(q.y),.5);float on=step(.52+.2*sin(s),h(i));vec3 base=mix(vec3(.075,.07,.17),vec3(.30,.17,.27),smoothstep(-4.,26.,p.y)*.55+max(0.,dot(q,normalize(vec3(-.35,.1,1.))))*.35);vec3 lit=mix(vec3(1.,.72,.36),vec3(.65,.85,1.),step(.82,h(i+7.)))*(.55+.9*h(i+3.));vec3 col=mix(base,lit,w*on)+w*(1.-on)*vec3(.03,.035,.07);vec3 d=normalize(p-cameraPosition);col=mix(col,sky(vec3(d.x,.03,d.z)),smoothstep(35.,150.,dz)*.62);gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),r=new Yt(n,s);return r.frustumCulled=!1,r}function j_(i){let t=m0("crowd"),e=t.attributes.position.count,n=Sh();Th(n,i);for(let d of n)d.updateMatrix();let s=Zs.names.map(d=>new R(...Zs.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),c=new R,l=new R,A=new R,h=new R,f=new R;for(let d=0;d<e;d++){c.fromBufferAttribute(t.attributes.position,d),h.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),f.set(0,0,0);for(let g=0;g<4;g++){let p=t.attributes.skinWeight.getComponent(d,g);if(!p)continue;let m=t.attributes.skinIndex.getComponent(d,g);l.copy(c).sub(s[m]).applyMatrix4(n[m].matrix),A.addScaledVector(l,p),l.copy(h).applyQuaternion(n[m].quaternion),f.addScaledVector(l,p)}A.toArray(r,d*3),f.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let u=new ke;return u.setAttribute("position",new le(r,3)),u.setAttribute("normal",new le(o,3)),u.setAttribute("zone",new le(a,1)),u.setIndex(t.index),u}function _0(i,t,e){let n=Ms(3),s=new pn,r=e?e.slice():[];if(!e){let f=(u,d)=>{for(let g=0;g<u;g++)n()<.9&&r.push(d(g))};for(let u=0;u<3;u++)for(let d of[-1,1])f(26,g=>[d*(Nt+1.5+u*.95),.35+u*.5,-lt+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let u=0;u<3;u++)f(18,d=>[-Nt+.5+d*.93+(n()-.5)*.3,.35+u*.5,lt+2.6+u*.95,Math.PI])}for(let f=r.length-1;f>0;f--){let u=n()*(f+1)|0;[r[f],r[u]]=[r[u],r[f]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(f=>{let u=ss();return u[D.py]=-.02,f===0&&(u[D.AL]=u[D.AR]=2.7,u[D.AL+1]=u[D.AR+1]=.35,u[D.AL+3]=u[D.AR+3]=.4),f===1&&(u[D.AL]=u[D.AR]=1,u[D.AL+3]=u[D.AR+3]=1.2,u[D.AL+2]=u[D.AR+2]=.7),f===2&&(u[D.AL]=.2,u[D.AR]=2.6,u[D.AR+1]=.3,u[D.AR+3]=.5,u[D.AL+3]=1),j_(u)}),a=new io;a.onBeforeCompile=f=>{f.uniforms.uT=i.time,f.uniforms.uH=i.hype,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],h=new xt;for(let f=0;f<3;f++){let u=r.filter((x,y)=>y%3===f),d=new vs(o[f],a,u.length),g=[new Float32Array(u.length*3),new Float32Array(u.length*3),new Float32Array(u.length*3)],p=new Float32Array(u.length),m=new Ze;u.forEach((x,y)=>{m.position.set(x[0],x[1],x[2]),m.rotation.y=x[3]+(n()-.5)*.6,m.scale.setScalar(.92+n()*.2),m.updateMatrix(),d.setMatrixAt(y,m.matrix),h.set(c[n()*c.length|0]).toArray(g[0],y*3),h.set(l[n()*l.length|0]).toArray(g[1],y*3),h.set(A[n()*A.length|0]).toArray(g[2],y*3),p[y]=n()}),d.geometry.setAttribute("iA",new mi(g[0],3)),d.geometry.setAttribute("iB",new mi(g[1],3)),d.geometry.setAttribute("iC",new mi(g[2],3)),d.geometry.setAttribute("iP",new mi(p,1)),d.frustumCulled=!1,s.add(d)}return s}function b0(i,t){let e=r=>new Oi(r),n=[],s=Z_();s.wrapS=s.wrapT=xr;for(let r of[1,-1]){let o=[];for(let d of[-be,be]){let g=new Pn(.06,.06,Te,14);g.translate(d,Te/2,0),o.push(g);let p=new Pn(.03,.03,Fi,8);p.rotateX(Math.PI/2),p.translate(d,.03,r*Fi/2),o.push(p);let m=new Pn(.03,.03,Te,8);m.translate(d,Te/2,r*Fi),o.push(m)}let a=new Pn(.06,.06,be*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,Te,0),o.push(a);let c=t(Wi(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*lt;let l={hit:{value:new R(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,p,m)=>{let x=new Ie(d,g,Math.ceil(d*6),Math.ceil(g*6)),y=x.attributes.uv;for(let b=0;b<y.count;b++)y.setXY(b,y.getX(b)*d/.13,y.getY(b)*g/.13);return x},h=Wi([A(be*2,Te).translate(0,Te/2,r*Fi),A(Fi,Te).rotateY(Math.PI/2).translate(be,Te/2,r*Fi/2),A(Fi,Te).rotateY(Math.PI/2).translate(-be,Te/2,r*Fi/2),A(be*2,Fi).rotateX(Math.PI/2).translate(0,Te,r*Fi/2)]),f=new xe({map:s,transparent:!0,side:en,opacity:.72,depthWrite:!1});f.onBeforeCompile=d=>{Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let u=new Yt(h,f);u.position.z=r*lt,u.renderOrder=4,i.add(u),n.push({k:r,u:l})}return n}function M0(i){let t=(1+Math.sqrt(5))/2,e=new Oi({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new Yt(new ki(i,32,22),e);return n.castShadow=!0,n}function S0(){let t=new ke,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let h=0;h<25;h++)s.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);t.setIndex(s),t.setAttribute("position",new le(e,3)),t.setAttribute("al",new le(n,1)),t.setAttribute("sd",new le(new Float32Array(52).map((h,f)=>f%2?1:-1),1));let r=new Oe({transparent:!0,depthWrite:!1,side:en,blending:es,uniforms:{c:{value:new xt("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new Yt(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],c=new R,l=new R,A=new R;return o.push=(h,f,u,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-h,a[0][1]-f,a[0][2]-u)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([h,f,u,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=h=>{for(let f=0;f<26;f++){let u=a[Math.min(f,a.length-1)]||[0,-9,0,0],d=a[Math.min(f+1,a.length-1)]||u;c.set(u[0]-d[0],u[1]-d[1],u[2]-d[2]),A.set(u[0],u[1],u[2]).sub(h.position),A.cross(c),A.lengthSq()>1e-7&&c.lengthSq()>1e-5?(A.normalize(),f&&A.dot(l)<0&&A.negate(),l.copy(A)):f||l.set(1,0,0);let g=1-f/25,p=.115*Math.pow(g,.7);e.set([u[0]+l.x*p,u[1]+l.y*p,u[2]+l.z*p,u[0]-l.x*p,u[1]-l.y*p,u[2]-l.z*p],f*6),n[f*2]=n[f*2+1]=f<a.length?u[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function T0(i=420){let t=new ul,e=new Ie(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new mi(n,3)),t.setAttribute("iC",new mi(s,4)),t.setAttribute("iS",new mi(r,3));let c=new Oe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new Yt(t,c);l.frustumCulled=!1,l.renderOrder=6;let A=new xt;return l.emit=(h,f,u,d,g)=>{for(let p=0;p<d;p++){let m=o[a];Object.assign(m,{x:h,y:f,z:u,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(p)),m.L=m.l,A.set(m.c),m.cr=A.r,m.cg=A.g,m.cb=A.b,a=(a+1)%i}},l.update=h=>{for(let f=0;f<i;f++){let u=o[f];if(u.l<=0){s[f*4+3]=0;continue}u.l-=h;let d=Math.exp(-h*u.d);u.vx*=d,u.vz*=d,u.vy=u.vy*d-u.g*h,u.x+=u.vx*h,u.y=Math.max(.02,u.y+u.vy*h),u.z+=u.vz*h,u.r+=u.w*h,n[f*3]=u.x,n[f*3+1]=u.y,n[f*3+2]=u.z,s[f*4]=u.cr,s[f*4+1]=u.cg,s[f*4+2]=u.cb,s[f*4+3]=Math.min(1,u.l/u.L*2)*(u.a||1),r[f*3]=u.s*(u.grow?1+u.grow*(1-u.l/u.L):1),r[f*3+1]=u.r,r[f*3+2]=u.q}for(let f of["iP","iC","iS"])t.attributes[f].needsUpdate=!0},t.instanceCount=i,l}var De=null,Lr,ga,mo,C0=!0,Ih,Gl,nd,P0,B0=!0,id="menu";var go=()=>De.currentTime;function sd(){if(!De){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{De=new i}catch{return}Lr=De.createGain(),Lr.gain.value=C0?.8:0;let t=De.createDynamicsCompressor();Lr.connect(t),t.connect(De.destination),Ih=De.createBuffer(1,De.sampleRate*3,De.sampleRate);let e=Ih.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=De.createBufferSource();s.buffer=Ih,s.loop=!0,mo=De.createBiquadFilter(),mo.type="bandpass",mo.frequency.value=620,mo.Q.value=.6,ga=De.createGain(),ga.gain.value=.05,s.connect(mo),mo.connect(ga),ga.connect(Lr),s.start(),Gl=De.createGain(),Gl.gain.value=0,Gl.connect(t),eb()}De.state==="suspended"&&De.resume().catch(()=>{})}function rd(i){C0=i,Lr&&Lr.gain.setTargetAtTime(i?.8:0,go(),.03)}function R0(i){De&&(i?De.suspend():De.resume()).catch(()=>{})}function I0(i){ga&&(ga.gain.setTargetAtTime(.035+i*.26,go(),.25),mo.frequency.setTargetAtTime(560+i*500,go(),.3))}function In(i,t,e,n=1,s="bandpass",r,o=0){if(!De)return;let a=De.createBufferSource(),c=De.createBiquadFilter(),l=De.createGain(),A=go()+o;a.buffer=Ih,c.type=s,c.frequency.setValueAtTime(e,A),r&&c.frequency.exponentialRampToValueAtTime(r,A+i),c.Q.value=n,l.gain.setValueAtTime(0,A),l.gain.linearRampToValueAtTime(t,A+.004),l.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(c),c.connect(l),l.connect(Lr),a.start(A,Math.random()*2),a.stop(A+i+.02)}function Dn(i,t,e,n="sine",s,r=0){if(!De)return;let o=De.createOscillator(),a=De.createGain(),c=go()+r;o.type=n,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(e,c+.005),a.gain.exponentialRampToValueAtTime(8e-4,c+t),o.connect(a),a.connect(Lr),o.start(c),o.stop(c+t+.02)}var D0={step(i){In(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)In(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){[[392,0],[392,.29],[523,.58],[440,.87],[392,1.16]].forEach(([i,t])=>{for(let e of[.99,1,1.012])Dn(i*.5*e,.27,.05,"sawtooth",i*.5*e*.985,t);In(.24,.1,i*1.6,2,"bandpass",i*1.5,t)})},call(){Dn(610,.09,.1,"triangle",760),Dn(760,.12,.1,"triangle",700,.09)},kick(i=.7){Dn(150,.13,.75*i+.2,"sine",48),In(.06,.5*i+.15,1900,.8)},pass(){Dn(170,.08,.4,"sine",70),In(.04,.25,1500)},tap(){Dn(190,.05,.13,"sine",110)},bounce(i=4){Dn(125,.09,Math.min(.4,i*.06),"sine",60),In(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);Dn(92,.16,t,"triangle",58),In(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);In(.5,t,3600,3),In(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){Dn(830,.7,.4,"triangle"),Dn(1370,.5,.22),In(.05,.5,2500)},net(){In(.42,.5,2600,.7,"bandpass",900)},save(){In(.1,.6,700,.8),Dn(210,.1,.4,"sine",90)},tackle(){In(.22,.32,1200,.6,"bandpass",500)},skill(){In(.18,.2,1800,1.2,"bandpass",4200)},dive(){In(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)Dn(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),Dn(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){In(2.8,.75,760,.5,"bandpass",620),In(2.2,.35,1500,.7,"bandpass",1100,.1),[523,659,784,1047].forEach((i,t)=>Dn(i,.3,.2,"triangle",i,.09*t))},ooh(){In(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>Dn(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>Dn(i,.35,.16,"triangle",i,.18*t))},ui(){Dn(620,.06,.16,"triangle",900)},tick(){Dn(1100,.05,.14,"square")}},$_=104,E0=8;async function tb(i=32e3){let t=60/$_,e=t*4*E0,n=window.OfflineAudioContext||window.webkitOfflineAudioContext,s=[],r=o=>440*2**((o-69)/12);for(let o=0;o<2;o++){let c=new n(1,Math.ceil((e+1.2)*i),i),l=c.createGain();l.connect(c.destination);let A=c.createBuffer(1,i,i),h=A.getChannelData(0),f=9;for(let E=0;E<h.length;E++)f=f*16807%2147483647,h[E]=f/10737418235e-1-1;let u=(E,O,H,k)=>{let J=c.createGain();return J.gain.setValueAtTime(0,E),J.gain.linearRampToValueAtTime(k,E+O),J.gain.exponentialRampToValueAtTime(6e-4,E+O+H),J.connect(l),J},d=(E,O,H,k,J,V=.7)=>{let K=c.createBufferSource();K.buffer=A,K.loop=!0;let nt=c.createBiquadFilter();nt.type=J,nt.frequency.value=k,nt.Q.value=V,K.connect(nt),nt.connect(u(E,.002,O,H)),K.start(E,E*7.3%1),K.stop(E+O+.05)},g=(E,O,H,k,J,V={})=>{let K=c.createOscillator();K.type=J,K.frequency.setValueAtTime(V.from||O,E),V.from&&K.frequency.exponentialRampToValueAtTime(O,E+(V.glide||.04)),K.detune.value=V.det||0;let nt=K;if(V.lp){let Mt=c.createBiquadFilter();Mt.type="lowpass",Mt.frequency.setValueAtTime(V.lp,E),Mt.frequency.exponentialRampToValueAtTime(V.lp2||V.lp*.4,E+H),Mt.Q.value=V.q||2,K.connect(Mt),nt=Mt}nt.connect(u(E,V.a||.006,H,k)),K.start(E),K.stop(E+H+.1)},p=t/4,m=E=>E*p+(E%2?p*.16:0),x=[45,41,48,43],y=[[60,64,67,69],[60,64,65,69],[60,64,67,72],[59,62,67,71]],b=[[0,76],[3,79],[6,81],[8,79],[11,76],[14,74]],T=[[0,72],[3,76],[6,77],[8,76],[10,72],[12,69]],S=[[0,79],[3,79],[6,76],[8,72],[11,74],[14,76]],v=[[0,74],[3,71],[6,74],[8,79],[10,78],[12,79]];for(let E=0;E<E0;E++){let O=E*t*4,H=E%4;if(o===0){for(let k of E%2?[0,3,7,10]:[0,6,10])g(O+m(k),46,.24,.95,"sine",{from:165,glide:.07}),d(O+m(k),.02,.22,3200,"highpass");for(let k of[4,12])d(O+m(k),.15,.5,1900,"bandpass",.6),d(O+m(k)+.012,.1,.34,1300,"bandpass",.9),g(O+m(k),185,.09,.32,"triangle",{from:290});if(E===7)for(let k of[13,14,15])d(O+m(k),.08,.22+.08*(k-13),1700,"bandpass",.7);for(let k=0;k<16;k++)(k%2===0||E%4===3&&k>10)&&d(O+m(k),k%8===6?.16:.035,k%4===2?.17:.1,8200,"highpass");for(let k=1;k<16;k+=2)d(O+m(k),.03,.055,5200,"bandpass",2);for(let[k,J,V]of[[0,.26,0],[3,.13,0],[6,.2,12],[8,.16,0],[10,.16,7],[14,.14,H===3?-1:3]]){let K=r(x[H]-12+V);g(O+m(k),K,J+.08,.5,"sine"),g(O+m(k),K*2,J,.15,"sawtooth",{lp:900,lp2:220,q:5})}}else{for(let J of[2,5,10,13])y[H].forEach((V,K)=>{g(O+m(J),r(V),.15,.055,"sawtooth",{lp:2600,lp2:700,det:K%2?7:-7}),g(O+m(J),r(V),.11,.045,"square",{lp:1800,lp2:600})});let k=[b,T,S,v][H];if(E<4||E%2===0||E===7)for(let[J,V]of k)g(O+m(J),r(V),.24,.15,"triangle"),g(O+m(J),r(V),.16,.05,"square",{lp:3e3,lp2:900}),g(O+m(J)+p*3,r(V),.16,.035,"triangle");if(E>=4)for(let J of[0,4,8,12])g(O+m(J),r(y[H][J/4%4]+12),.3,.05,"sine")}}let w=await c.startRendering(),B=Math.round(e*i),P=w.getChannelData(0),F=new Float32Array(B);for(let E=0;E<P.length;E++)F[E%B]+=P[E];let N=0;for(let E of F)N=Math.max(N,Math.abs(E));let G=.89/N;for(let E=0;E<B;E++)F[E]=F[E]*G;s.push(F)}return{rate:i,parts:s}}var ed=!1;async function eb(){if(!ed){ed=!0;try{let i=await tb(),t=go()+.08,e=n=>{let s=De.createBuffer(1,n.length,i.rate);s.copyToChannel(n,0);let r=De.createBufferSource();r.buffer=s,r.loop=!0;let o=De.createGain();return o.gain.value=0,r.connect(o),o.connect(Gl),r.start(t),o};nd=e(i.parts[0]),P0=e(i.parts[1]),od()}catch{ed=!1}}}function od(){if(!nd)return;let i={menu:[.3,.3],play:[.21,.1],hot:[.3,.22],goal:[.3,.32],end:[.24,.26]}[id]||[.2,.1],t=go();Gl.gain.setTargetAtTime(B0?1:0,t,.08),nd.gain.setTargetAtTime(i[0],t,.35),P0.gain.setTargetAtTime(i[1],t,.35)}function Dh(i){i!==id&&(id=i,od())}function ad(i){B0=i,od()}var vo={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var yi=R,zr=Ke,sb=pi,de={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},va=.085,L0=vo.names,Fr=L0.map(i=>new yi(...vo.bones[i])),li=i=>L0.indexOf(i),_3=new yi(1,0,0),b3=new yi(0,1,0),M3=new yi(0,0,1),S3=35*Math.PI/180,T3={th:Fr[li("thighL")].distanceTo(Fr[li("shinL")]),sh:Fr[li("shinL")].distanceTo(Fr[li("footL")]),ua:Fr[li("armL")].distanceTo(Fr[li("foreL")]),fa:Fr[li("foreL")].distanceTo(Fr[li("handL")])},E3=new yi,C3=new yi,P3=new yi,B3=new yi,R3=new yi,I3=new zr,D3=new zr,L3=new zr,F3=new sb,z3=new Gt;var xo=()=>{let i=new Float32Array(de.N);return i[de.L]=.095,i[de.R]=-.095,i[de.L+1]=i[de.R+1]=va,i};var U3=new zr,N3=new zr,k3=new zr,O3=new zr,G3=new yi,H3=new yi,V3=new yi,Q3=new zr,W3=new yi,X3=new yi;var Y3={L:li("thighL"),R:li("thighR"),AL:li("armL"),AR:li("armR")},q3=li("head"),J3=li("handL"),K3=li("handR");var{sin:$3,cos:tE,abs:eE,min:rb,max:ob,PI:F0,exp:nE,sign:iE,hypot:sE,atan2:rE}=Math,oE=F0*2,Kn=i=>rb(1,ob(0,i)),Ot=(i,t,e)=>(e=Kn((e-i)/(t-i)),e*e*(3-2*e)),Ee=(i,t,e)=>i+(t-i)*e,aE=F0/180;var z0=(i,t,e,n)=>{for(let s=0;s<de.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var U0={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"BQBc/w8A3P9gAiz/L/1sBJf/Pf1zBwUAZAFP/sH+nQUMAVgCKv3EAUYADgF0/ygDnf95BjgBS/pdB6/+8ADb9wMJAAAAAAAAAAAAAAAAAAAAAFMHu/Kk9gUAWv8QAOH/dAJE/xr9fASN/x/9ewcCAGQBQv7b/rcFBwFYAij9yQE5ADYBiP8nA6D/kQY1AUb6YAe7/u8A5PcnCQAAAAAAAAAAAAAAAAAAAABOB8jyrvYFAFj/EADh/4ICPf8t/ZcEf/8O/YkHAABlATP+3v6xBQoBWAIm/c4BKgBfAaP/JgOm/7IGLgE/+mgHz/7ZAPL3SwkAAAAAAAAAAAAAAAAAAAAASQfV8rr2BQBX/xAA6/+GAjX/Ov2fBHb/8fyLBwEAZQEl/tb+nAURAVgCJ/3TAR0AhAGt/ygDsv/DBiwBNPprB83+0QD/924JAAAAAAAAAAAAAAAAAAAAAEIH4vLG9gYAVf8RAN//oAIb/yD9qgRy/9n8lgcDAGYBGP7F/nkFGwFYAir92QEPAKAB0v8tA8T/1wYyASf6YwfQ/ugAB/iNCQAAAAAAAAAAAAAAAAAAAAA5B+7y1PYFAFT/EQDP/6sCKv8t/b8EYf/U/JwHAwBnAQf+wf5eBRsBWAIr/d4B///KAQcANAPY//EGPgEV+loH4/7hAAn4mAkAAAAAAAAAAAAAAAAAAAAAMQf98uL2BgBR/xIA1v/AAhn/F/3MBFz/uPyZBwMAZwH2/dP+ZQUfAVgCLP3jAe7/5wEzAD8D6/8EB0oB//lQB/D+9AAH+KkJAAAAAAAAAAAAAAAAAAAAACgHDfPy9gYATv8SAPH/0QIS/xD9ygRm/6f8pAcCAGcB4v3Z/lgFIAFYAi795wHc//sBWgBJA/r/CQdQAeL5RAfs/hUBA/i+CQAAAAAAAAAAAAAAAAAAAAAfBx7zA/cFAEr/EgD4/98CQf8P/dQEVv+B/K4HAgBnAcz93/5HBSQBWAIv/eoBx/8DApAAYQMGABkHbwHB+T4H8/4UAf730gkAAAAAAAAAAAAAAAAAAAAAFQcx8xX3BQBG/xMA6/8FAyn/I/3iBFf/d/ytBwMAZwG1/eD+LgUiAVcCMv3uAa7/DgK0AF8DFQAuB3ABnfk7B/L+IAH49/UJAAAAAAAAAAAAAAAAAAAAAAkHRvMn9wYAQf8TANL/9wIR/zz9/ARE/2r8sQcIAGcBof3X/g0FNgFUAjn98wGU/yMC0QBZAygATweFAXn5OQf2/hYB8fciCgAAAAAAAAAAAAAAAAAAAAD8BljzO/cGAD3/FADt/xoDGP9X/fwEPv9V/L8HDQBnAY397P4OBUEBTgJB/fcBfP/4AVUBjwM8AFcHoAFX+S4H4P4UAev3UAoAAAAAAAAAAAAAAAAAAAAA7wZp81D3BgA4/xQA9f8rAxH/q/0IBSb/IPy/BxIAZwF1/fD++gRJAUICSP37AWL/KgJLAXkDTgBxB9cBM/kbB9L+6ADq93wKAAAAAAAAAAAAAAAAAAAAAOEGfPNl9wYAM/8VAPb/QAMG/6z9JgUY/xn8ygcYAGcBXP39/uoEUwEwAlD9/wFG/0wCbwF+A1oAlgcXAgj5DAfl/uoA9/enCgAAAAAAAAAAAAAAAAAAAADRBpHzfPcHAC7/FQD1/1ID7/6q/SAFG/8P/NUHHwBoAUL9B//kBHkBHAJY/QMCK/90Am0BbQNgAJQHTQLU+AMHzf4DART42QoAAAAAAAAAAAAAAAAAAAAAvwan85P3BwAn/xYA+v9uA+j+nv0lBRj/7PvSBycAaAEo/Qn/uAR8AQoCX/0GAhD/lAJ/AXMDYgCQB4sClfgAB7z+HgE++BcLAAAAAAAAAAAAAAAAAAAAAK0GvfOs9wcAIf8WAPL/dwPg/mL9FwUf/9n76wcvAGoBC/0j/8YEoQH+AWb9CQLy/rwCnwGAA2AAbgfQAk74+wam/lMBb/hZCwAAAAAAAAAAAAAAAAAAAACaBtbzxfcIABn/FgD2/3sDyf5h/SIFGv+1++wHOgBtAez8R//TBMIB+AFy/Q0C0f7rArkBhgNaAGsHKgP/9/kGrP5hAaH4kgsAAAAAAAAAAAAAAAAAAAAAggbv89/3CAAS/xYA5f+CA6f+WP0jBRf/nPvtB0oAcAHP/FX/ogTVAfUBgf0QArD+DAMXArADTgBNB4ADp/cQB7L+dAHR+L0LAAAAAAAAAAAAAAAAAAAAAGgGB/T69woACf8XALL/nwNw/hz9GwUa/4L79wdZAHQBsvxx/40E/wH1AZD9EwKM/ioDKgKzAzwAEgfbA0j3Nge8/qcB//jmCwAAAAAAAAAAAAAAAAAAAABOBiH0FvgKAAD/FQCJ/1QDV/4n/R0FHv9i+/sHYgB+AY/8kP9VBBsC9QGa/RcCY/5RA28C1wMoAO8GOgTj9lEHyP7GAS75FwwAAAAAAAAAAAAAAAAAAAAANgZC9DP4CwD2/hYAtv91A0r+Gv0iBRT/TvsECG0AiwFt/PH/TQQ8AvgBo/0cAj/+lgPcAh8EFgDMBrUEd/ZhB+T+4gFd+UcMAAAAAAAAAAAAAAAAAAAAAB4GYvRQ+AwA7f4WAKf/cwMY/ij9JQUL/zf7GwiAAJ8BVPyjAFsEcQIAAq/9IwIb/tYD0wIiBAsAqwY6BQP2aQcE//kBj/l0DAAAAAAAAAAAAAAAAAAAAAAEBn70bvgNAOP+FgCt/3wD8/04/S4FAf8T+yMIlgC+AUP8ngFNBI0CEAK5/SwC+v0zBPICQgQFAI0GzgWI9WkHQP8TAsP5jQwAAAAAAAAAAAAAAAAAAAAA6gWZ9Iz4DQDa/hYAzv+HA+X9B/1MBfX+//owCK8A5wE//AMDTwSmAi0Cv/01Atv9lQTpAlAEBQBkBnYGBPVrB6b/TgL3+aUMAAAAAAAAAAAAAAAAAAAAANMFtPSq+A4A0f4XAOH/mgO+/Qr9TwUE/+v6KwjFABoCTfzyBH4EwwJaAsT9PwK9/fgE3AJOBAsAJgYFB3z0agfg/5wCKPrWDAAAAAAAAAAAAAAAAAAAAAC+BdD0yPgQAMb+FgBVAJcDof0f/WoFEv/E+i0I1wBQAmf8HQd7BJgCmgLJ/UkCof1mBfICZAQWAAYGrAfz81cHOwDpAlH6Dg0AAAAAAAAAAAAAAAAAAAAAqQXu9OX4EAC5/hYAZQCgA5b9Xf2KBS//rvohCOMAhgKS/O0IpASAAu8Czf1QAn/9vwXbAlMEKAD9BVoIa/MwB58ARwNv+lINAAAAAAAAAAAAAAAAAAAAAJUFDvUC+REArP4WAHkAkwNf/d39rQUy/6f6DgjpALgCx/x+CeMEagJXA9H9VgJb/QUG9gJoBDwAGQY1Cefy+wb/AI4Dg/qnDQAAAAAAAAAAAAAAAAAAAACBBTP1H/kTAJ/+FgBWAI0DJP0n/sUFTP+O+gMI7wDgAhL90wnmBA4CzQPY/VkCM/1DBkkDjAROAAcG+Qlp8s8GegETBJH6Aw4AAAAAAAAAAAAAAAAAAAAAbQVZ9Tv5FACU/hUAfgCLAwX9fv7OBWn/fPr6B/QA+gJt/cMJEgWvAUgE3f1bAgv9bwZtA60EWgDSBbkK8fHTBv4BogSd+nIOAAAAAAAAAAAAAAAAAAAAAFwFgfVW+RQAjf4WAGoAkQMB/cH+0AVm/3z65gf4AAYD2v1ICTsFTgG+BN/9WwLa/IQGdwO9BGAAcAWfC4Dx/QaQAiIFpfoLDwAAAAAAAAAAAAAAAAAAAABNBa71cfkUAIz+FgBPAKAD6fzy/sQFgv9P+tUHAAEEA1H+dwh5BQsBJQXh/VoCovyNBtQD+ARjAPYEdAwS8QoHJAPIBaf6zQ8AAAAAAAAAAAAAAAAAAAAAPgXi9Yv5FQCT/hYAIwCmA8r8VP/PBYT/LvrTBxAB9wLU/ocHHAVyAHIF3/1aAmD8iwb0AxQFZACqBG4No/ACB78DTQah+qwQAAAAAAAAAAAAAAAAAAAAAC8FHval+RUAov4XAC8AsgOo/Jb/pAWX/wH6zgcnAd8CXP9CBscEAwCgBdn9XQIZ/IwG+AMWBWUAFwQrDi/wGwc0BOAGlPqhEQAAAAAAAAAAAAAAAAAAAAAfBWL2v/kXALf+FwASALEDcvz9/7YFpf/S+coHQAG+Aun/tQRtBMD/rQXQ/WYCzvvRBg0EIgVpALcD3g6z71YHzQRmB4b6mhIAAAAAAAAAAAAAAAAAAAAADwWt9tj5GADQ/hcABQC8Azb8GABrBcb/lPndB1sBmQJ1ACkD4gOD/54FwP11Aob7YQcABBgFcwDzAkYPMu95ByMF9Qd/+pATAAAAAAAAAAAAAAAAAAAAAAEF//bz+RoA7/4XAOX/vQPm+1QABwX6/2P5Dgh2AXUCAgG3AXMDfP94Bar9jQJF+18IHAQaBYgAUAKOD7PuiwdGBY0IgvpwFAAAAAAAAAAAAAAAAAAAAADzBFr3DfobABT/FwC6/6kDpPtBAPYEQwAR+RwIjwFTAosBlADDAoL/QAWI/asCDfvnCVMEMQWsAJIBmw9E7rwH4gVACY36HBUAAAAAAAAAAAAAAAAAAAAA5wTB9yn6HAA6/xYAjf+MA2X7SwB3BI0AyvgpCKYBNQISAsD/TQK2//oEV/3KAuH60wsDBn4G2gCYAI8P8e0FCBsG2Qmd+pgVAAAAAAAAAAAAAAAAAAAAANwEMPhG+h0AXv8WAHD/agNG+4AAHgTIAH34OAi4AR4CkQJn/xQC9/+qBB398QK3+kwN/AjNCAoB4P+oD8LtPAhbBmcKp/rnFQAAAAAAAAAAAAAAAAAAAADUBKX4ZPodAHv/FQB0/zwDOftcAKkDGwE/+EsIxwENAgUDMP8zAkAAWATl/CwDfPooDvcKiwosAeD+oQ+37WAIrQbwCqX6FhYAAAAAAAAAAAAAAAAAAAAAzAQb+YT6HgCQ/xMAUv/wAh77XAA1A1sBF/hUCNIBAwJtA+L+mQJ1ABAEtfx+Ayn65g4gDlMNNAEW/skP0u14CNYGUQuQ+jEWAAAAAAAAAAAAAAAAAAAAAMMEk/ml+h8Amv8RADn/kgLo+sUA6gJoAeL3XQjVAfwBvgNV/gMDkADeA4v84APN+doO9hDiDyAB0/1SEBHufAjHBoALafo4FgAAAAAAAAAAAAAAAAAAAAC4BAv6yPogAJr/DwA2/yoCx/rVAKgCkAHJ92sIywH0AfMDq/0IBHAAzQNi/EsEc/kWDyUUERPzAFj9tRBv7noI2AaqCzf6LBYAAAAAAAAAAAAAAAAAAAAArwSF+uz6IQCN/wwAT/+tAab63gBCArkBufdcCLAB5QEKBFb90QX3/+gDOfy6BCH59Q4wFzQWtQDR/B0R5e6ECLAGvwsC+hEWAAAAAAAAAAAAAAAAAAAAAKgEAfsQ+yIAdv8IAJT/MwGV+u0A2wHWAYr3QQiMAc8BDATp/ZAHYf81BBD8KQXe+KoOBBo0GW4AWfyNEWXvpAhbBsALzvnuFQAAAAAAAAAAAAAAAAAAAACiBH77NfsiAFP/BQDi/8UAhPr/AFAB9gFg9x8IWgGxAfcDj/8ACOv+rATp+5EFr/htDQAcGxskAP37+BHc784IwwWyC5f5yxUAAAAAAAAAAAAAAAAAAAAAngT5+1r7IgAm/wIAPQBZAJX6HAHAABgCTfcSCBMBjwHCA7YAFwdD/jkFw/vvBZn4Sw2KHh4e1//Y+04SOPADCQoFmQtX+aQVAAAAAAAAAAAAAAAAAAAAAJoEcvx/+yMA8/7//34A8/98+iABQwAuAkb3+QfDAG8BcwM+AFwHmP28BZ/7Pwaa+AoMdB8bH4f/xPuEEmnwUwlYBFsLB/l4FQAAAAAAAAAAAAAAAAAAAACXBOb8o/siAMH++//IAH3/h/ozAdb/OQIn9+4HgwBbARsDqf/bB3n9HgZ6+3sGuPiwCv8frh80/+37jxJo8LoJmwPqCqT4RRUAAAAAAAAAAAAAAAAAAAAAlgRU/cX7IQCV/vj//gAC/7v6TAFx/z8CJ/f8B1gAVQHKArX/FQh6/VUGUvucBvj4lAkbIO0f4/5K/FsSO/A0CtQCRQoz+P4UAAAAAAAAAAAAAAAAAAAAAJsEuv3m+x4AbP71/xMBl/4Y+08BWv82Agv3Kgg5AFcBfQLe/9EHiP1mBij7nAZZ+dgIIiAlIKH+xPzWEfDvzAo8AnYJvfehFAAAAAAAAAAAAAAAAAAAAACkBBb+BPwbAEn+8/8KARv+nvtBATX/NwIE91YIGgBZATMC+f+BB5b9YAb5+nkG1fllCGYfrh9+/jH9AhGa74gLggGaCEz3HBQAAAAAAAAAAAAAAAAAAAAAswRs/iH8FwAu/vD/5QCl/U/89gA9/zwC8fZ5CPP/WQHsARkAcweb/VAGyPoxBmf6LQijHUIejf5y/eoPUu9PDPwAswfp9moTAAAAAAAAAAAAAAAAAAAAAMYEvf47/BMAGv7u/5sAS/3w/MkAMP9QAuv2sAjK/1kBrgEMAHwHpv08Bpz6wAUV+7EHERu2G9v+yP2qDijvAA1GAOYGmfanEgAAAAAAAAAAAAAAAAAAAADcBAb/U/wQAAz+7f9iAP78X/2AAEX/awLh9uYIov9ZAXcBDAB8B7f9IwZ5+igF4vtZB10Ywxhp/xv+Xw0l73kNrf8eBlr27hEAAAAAAAAAAAAAAAAAAAAA8QRG/2n8DgAB/uv/RgC4/MP9DgBe/5UCxfYWCX3/WgFDARMAbQfK/QMGYvpuBNf8TQaKFLEUKABi/hYMS++kDRf/aQUt9kQRAAAAAAAAAAAAAAAAAAAAAAcFgf99/AkA9/3p/0IAXPyK/rP/U//FAqr2LAla/1sBDwFAAFMH2f3cBVv6ngP+/YYE2RHzEPwAt/7bCpjvjg1C/ssEEPaqEAAAAAAAAAAAAAAAAAAAAAAeBbr/kPwGAPH95/9FAP/7B/9l/6n/1AKe9jgJPf9dAd4ASwAqB9v9tgVz+tECY/+hAUwPEw3KAWD/wQkH8FANwP0cBAL2FhAAAAAAAAAAAAAAAAAAAAAAMgXv/6P8AwDw/eb/JADZ+3L/1P7c/xgDlvZCCSb/XwGzAFsADAfm/ZgFsvopAgQBg/5mDV8JgwK+/20Il/AVDSP9vAP+9XYPAAAAAAAAAAAAAAAAAAAAAEEFHwC2/AAA+P3l/97/sfsbAF3+GQA/A4v2SQkQ/2ABhwBvAO8G7/2FBRn7zQG7Aqr7/gvIBScDMQAtB0Px8gya/E4D+vXIDgAAAAAAAAAAAAAAAAAAAABQBVAAyvz+/wr+5f+R/6j7fQDi/UQAcAON9lsJ+v5jAVwAcgDDBuz9eAWu+8wBRgQI9QYOtAG9A7AA6wUF8roMDfzyAu/1Hg4AAAAAAAAAAAAAAAAAAAAAXwV9AOD8+v8f/uX/Zv/D+ysBUf10AIIDxvZjCen+ZQEzAHcAowbn/WsFXPwUAoQFvfBEEzP8PQQxAc8E1/J0DI37ggLV9YgNAAAAAAAAAAAAAAAAAAAAAGsFpQD4/Pv/Mv7l/yb/x/v9AK38mgCRA/f2agnc/mcBEgB/AHgG6f1WBQH9iAJ7Bm/2HRIg+pAEswG2A7XzKgwR+x8CqPX1DAAAAAAAAAAAAAAAAAAAAABzBccAFf33/z/+5f8f/877mwER/MYAqANV92kJ0v5pAfL/nABOBvD9NQWT/QADNAde+DYPEfmYBFsCmQKl9NQLufrRAWj1RwwAAAAAAAAAAAAAAAAAAAAAegXjADX99f9L/uT/9f60+xACb/vWANAD1fc9Cc3+bAHV/80A8gX//QgFI/5kA6kHmvftC7D5RwTtAm8BsvWBC1X6pAEZ9ZkLAAAAAAAAAAAAAAAAAAAAAIEF/QBb/fX/V/7l/6X+2PsIArT6+wDsA1b4BAnJ/m8BuP/lAI8FJf7UBL7+vAPtB5b30wex+qUDgwNhAO32PQsG+oYBxPQDCwAAAAAAAAAAAAAAAAAAAACIBRcBh/30/17+4/91/pz7VQLv+RgB6APE+PYIwv5wAZb/7QBFBTv+nQRk/woEEQhK+LsFkPrOAgUEh/9l+BALsPlbAW70hwoAAAAAAAAAAAAAAAAAAAAAjQU1Abn99v9i/uT/mf6i+/IBTvksAdYDRfmHCLv+bwFz//8AQwVV/mgECwBLBBYI5fj7BPT53QF1BNb+IPriClf5KQEZ9CcKAAAAAAAAAAAAAAAAAAAAAI8FUgHy/fb/Zv7j/6T+j/vqAXP4UAHZA8b5xQe1/m4BUf8bAUgFZf41BKMAggQDCKf5RgR9+ecA4AQ4/hn8yAoQ+UUBwPPJCQAAAAAAAAAAAAAAAAAAAACOBW8BMv7z/27+4v8e/2T7OAK4920BzwMR+lQHuP5uASz/AwENBUT+BQQnAbQE6Afg+dYCq/n1/1EFvP1D/r8K8fhJAVvzVAkAAAAAAAAAAAAAAAAAAAAAjQWKAXn+9v97/uP/Cv+D+9wBAPdvAdQDDvodB8L+cAEQ//8AsQRH/tsDmwHiBL8HqfmnAEn6D/+vBUr9jQDQCtX4YgHl8toIAAAAAAAAAAAAAAAAAAAAAIcFpAHH/vj/h/7k/zT/n/tuAUL2agHVAyv63AbO/nIB8P4FAVEERP64AwECCAWXB1f5zv7R+jz+Dgb6/OMC/QrI+IkBX/JdCAAAAAAAAAAAAAAAAAAAAACABb0BHf/6/5D+5v8v/+P7HAF/9WQB1AMO+p8G1f5zAdL+GAH6Az3+nwNVAiIFbwct+V39R/uH/X4Gw/wyBUALxvi1Ac/x7wcAAAAAAAAAAAAAAAAAAAAAfgXXAXn/+f+a/ub/P//e+1MB3PRSAdQD8vk7BtL+dgGz/h8BrQMS/pADkwIyBUsH6fig++b7+fzrBnP8bgeMC7T41QE+8aQHAAAAAAAAAAAAAAAAAAAAAIYF8QHb//b/pf7l//v+4vvmAWn0QwHXA7D5FQbJ/nkBlv4wAXcD5f2IA8MCNwUjB0n5g/of/Jz8ZAf++48J1wuj+NoBt/CEBwAAAAAAAAAAAAAAAAAAAACTBQwCQwD3/7H+5v8N//77qAEY9EcBlwNX+YQFxf56AXn+QQEhA7H9hQPpAjAF+AYO+gn68/tw/PMHpfuTCxMMnfiCAUDwgwcAAAAAAAAAAAAAAAAAAAAAoAUjArEA8f+6/uf/Of8o/JQCvPMuAcQD/vgvBb/+fgFc/lUBuwJZ/YQDAgMbBdYGQPrP+cv7cPxcCLv6gA0uDG/4oAHd74QHAAAAAAAAAAAAAAAAAAAAALMFNgIjAfT/wv7q/33/f/wFAn3zAwH2A5n45QTF/oABR/5sAVgCLv2EAxQD+gSvBrj6WfpD+478pAik+VUPMgw0+LoBju+IBwAAAAAAAAAAAAAAAAAAAAC9BUQCmgH1/8v+7P+p/838xAGT8x0B8QNE+I0E0v6DATT+fwHmAff8hAMgA88EhAY0+xj7xfq+/A0Jg/gOESkMU/h1AVTvkQcAAAAAAAAAAAAAAAAAAAAAwwVTAhMC9f/W/uz/yf/W/LgBoPMbAfYD/fdABNz+iAEe/pMBigHK/IQDGwOZBFQGk/uw+4T68vw+CWr3oRIoDFP4SgE075UHAAAAAAAAAAAAAAAAAAAAAM0FZAKPAvX/4P7t//3/Af25Ab3zHgEBBKL3/gPj/osBBf63AR0BjvyDAwQDWgQiBlP8Nfx2+iT9SwlW9gUUMwxh+CwBL++HBwAAAAAAAAAAAAAAAAAAAADaBXUCDAP3/+j+7/8JAGH9XAGc8y0BHgRc99ED5/6MAe/93QGUAGL8gQPdAhYE6wXj/Bj8zPpO/UMJV/U8FTQMevhZAUPvaQcAAAAAAAAAAAAAAAAAAAAA6QWDAokD8v/v/vD/RAB1/TACrfMaAS8E/PaPA+H+kQHS/f8BSwAi/HwDpgLLA7IFsf10+3P7bf37CH/0UBZDDH74bwFm70IHAAAAAAAAAAAAAAAAAAAAAP8FkwIHBPL/9v7x/3EAmv0XAhT0GQEVBLr2egPc/pQBs/0bAgMAGPxzA2UCfgNoBWX+nPok/Hr9tQjq808Xfgyl+EYBkO8VBwAAAAAAAAAAAAAAAAAAAAAWBqcCgwTv//v+8f+RAI79lQJb9OwAGgSN9lsD2/6ZAYz9LQKp/+v7ZAMkAi4DEgX//nP51Pxz/WMIg/M+GM8MsPhnAbvv2QYAAAAAAAAAAAAAAAAAAAAALAa+AvwE8f/8/vH/6QCH/ToCt/QOAeMDQfY7A+n+mgFr/UECdf/p+04D7QHjAroELwHf+uL8Xv1VCFzzGxkjDTH5XQHp74IGAAAAAAAAAAAAAAAAAAAAADEG0wJzBfP/9v70/xgAJP4PAu70wgDuA+X1CwP1/poBYP1QAjv/5fswA68BmwJcBKEC0/ok/UX9HghS8+AZiA0p+b0BGvBGBgAAAAAAAAAAAAAAAAAAAAA2Bt4C5wXz//L+9f9KACb+DAIq9X0ABgSm9QwD+P6eAUb9ZwLk/sX7CgNoAVMC+wNlBAX8bf01/RwIcPOHGg8OLvkzAk3wKQYAAAAAAAAAAAAAAAAAAAAARgbpAlYG9f/u/vb/EwFO/pkBs/V3AMcDKfX3Av7+oAEl/WMCwP60+90CJgEPApADOQVk++j9Mv1HCNLzBxueDpn5NgJ/8BkGAAAAAAAAAAAAAAAAAAAAAFYG+QLABvX/5/72/0IBWf6EAez1dgCrA7L0BwMD/6MBCv2DAqT+mfuxAu8A0QE0A5gDvvhD/jv9qAhK9FkbDw8B+pECqfAYBgAAAAAAAAAAAAAAAAAAAABjBgkDJgf3/+P+9/9oAYn+WgE59iYAqgPb9MgCCv+oAfT80QJ//oz7iALPAKUBAAPJAYb3fP5O/bQIx/R7G1IPGPoLA8bwIgYAAAAAAAAAAAAAAAAAAAAAbwYYA4YH+f/h/vf/iQGL/gQBgvbA/7kDnfTEAhX/rAHg/PgCeP6P+2UCygCKAegCcgDU95r+bf2vCEv1bhtpDw/6nwPW8E8GAAAAAAAAAAAAAAAAAAAAAHYGKQPgB/r/3P74/34Bl/7IAAX3GACeA1z0ugIk/68B0PwLA2f+mPtCAtIAegHVAm4AMPlu/pz9Rgm39TMbWg/t+vgD3vBgBgAAAAAAAAAAAAAAAAAAAAB6BjkDNAj8/9X++P/+AK3+iQBK92f/kAM09LUCNP+xAcT8QwMZ/pz7GgLbAHABxAIMADr6Fv7a/QEJlPbHGiIP3/p5BOvwYwYAAAAAAAAAAAAAAAAAAAAAewZGA4MI/P/O/vf/pwCk/oQApvc0/5MDD/SpAkT/tAG2/EID7P2z++sB3QBmAboCuv8m+839IP4aCUP3JBrKDuv66wQF8RgHAAAAAAAAAAAAAAAAAAAAAH4GTwPMCPz/xf73/18Am/6cAPX3Nf/PA+nzlQJU/7MBq/xBA6X9w/u3AdcAXQG2Amf/dPu0/WH+UwnG90EZTw46+5MFLfHXBwAAAAAAAAAAAAAAAAAAAACABlUDEAn8/77+9/8tAIr+rQBr+GP/lQPl83MCZf+xAaP8NQNd/cr7hQHOAFgBtAIt/5P7vP2T/pcJqPgSGLYN2PuzBV/xcggAAAAAAAAAAAAAAAAAAAAAggZcA04J+/+6/vb/DwBy/rcAtPh//1kDzvNvAnT/rwGa/CcDHf3L+1gBwwBYAbMCXf/L+8L9tf7DCbP5iRb+DHb82AWc8RIJAAAAAAAAAAAAAAAAAAAAAIQGYQOGCfz/uP71/zwAVv6dAOf4kv85A7LzYAKA/68Bjfw2A/780vsxAbgAWQGxApf/C/zD/cf+yAml+pgUGQwN/SIG6/GtCQAAAAAAAAAAAAAAAAAAAACHBmgDugn9/7f+9f8wADj+YAAg+aD/HgOM81ACkv+uAYj8JwPT/NH7DwG1AFsBrgKI/w38vP3Q/q4JdvszEgoLlf12BlHyQwoAAAAAAAAAAAAAAAAAAAAAggZwA+gJ/f+4/vT/UgAn/mMAY/mD/+oCl/NNAqj/rQGH/CkDnfy/+/AAuABfAbACqP8b/Mz90/5mCUX8Wg/eCeD9swbO8t4KAAAAAAAAAAAAAAAAAAAAAHcGeAMSCv3/uf70/3IAHv5qAH35xf/IAn/zTAK5/6wBivw0A2v8t/vVALcAYAG2Aq3/Gvza/dT+gQkC/RcMsgh8/gEHXPOPCwAAAAAAAAAAAAAAAAAAAABtBnsDNwr9/7v+9P+EACj+ZwCn+a3/mAJj81ICx/+rAZD8PgNJ/ML7vAC1AGEBvQKs/w786f3V/kEJt/2LCMsHq/5DB/LzSgwAAAAAAAAAAAAAAAAAAAAAYwZ7A1cK/f++/vT/mwAm/nkA8vmu/18CWPNFAtT/qQGU/P0CS/zL+6MAtQBhAcUCrf8P/Pb92P4kCXL+4gRSB9P+egeI9AkNAAAAAAAAAAAAAAAAAAAAAFgGfANzCvz/w/71/7sAO/5+AD76tP9NAkTzPgLj/6YBmfy8Avf7rPuJALoAYAHMArP/J/z9/eD+FQkp/08BLgfq/twHGPXYDQAAAAAAAAAAAAAAAAAAAABLBn4Digr9/8j+9f+9AEj+YgCc+p//KAI58yMC8/+iAZ78qQLm+737cADCAGAB0gLr/3X88v3v/uoICQD+/UEHx/4qCJ31uA4AAAAAAAAAAAAAAAAAAAAAPQaAA50K/P/O/vX/1gBS/okAB/ui/wcCRfMTAgAAngGj/JYC2vvX+1gAyABgAdwC1v98/O39CP/cCPkACvtvB6T+eAgR9o8PAAAAAAAAAAAAAAAAAAAAAC4GgAOrCvz/0v72/9sAcP6TAGv7yP/fAUbz8AEOAJkBqfxpAuz7C/xAAM0AYQHpAsX/Tfzf/Sr/5AgUAoP4qQeq/rgIcvZSEAAAAAAAAAAAAAAAAAAAAAAdBn0DtQr7/9b+9//UAI/+qgDH+6f/uQFD8+ABGwCTAa/8QgLf+zD8KQDQAGIB9wLB/0T80P1U/3UIPgNt9gIIgv74CMD29RAAAAAAAAAAAAAAAAAAAAAACwZ6A7sK+//b/vj/ygCt/rEAFfzU/6QBUPPJAScAjQG3/CsCzvtV/BYA0ABlAQcDMQDF/ML9gf8nCHYEw/RVCLX+Pgn79nkRAAAAAAAAAAAAAAAAAAAAAPkFdwO+Cvr/4P75/74Ayv7aAHb8//9+AWjzvAEyAIcBwPznARP8n/wJAM8AaQEXA+b/GPy3/a7/xge3BXjzfgjw/msJK/fTEQAAAAAAAAAAAAAAAAAAAADmBXQDvAr6/+T++v+WAPz+5AC7/PH/XwGH858BPwB/Acr8kwFp/Pv8AADMAG4BJwPX/xr8uf3X//8G5wZ+8pQI+v6dCVL3JxIAAAAAAAAAAAAAAAAAAAAA0AVyA7gK+//n/vr/aQAc/9UA+Pw5AE4BjPOHAU4AdgHT/FYBV/wV/ff/xQByATUDnP8i/LH9/P9bBgUIxvGjCEn/0Al193ISAAAAAAAAAAAAAAAAAAAAALoFcQOxCvr/6f77/0MAO//yACz9MwAqAZfzcgFbAG4B2vwFAXH8Qv3q/7kAcwFAA0n/Zfy8/RwATQUGCULxtwhj/+kJlfegEgAAAAAAAAAAAAAAAAAAAAClBXEDqAr6/+n+/P8cAFj/5ABX/WcAEgGw818BaQBkAeD8rQCU/HX92P+oAHMBRwOw/rT8yf03AFEE5Ank8MwItv8HCrH3thIAAAAAAAAAAAAAAAAAAAAAkQVxA5wK+v/p/v3/9P97/+wAjf2mAP4AxvM+AXUAXAHm/HEAs/ys/cP/kgBzAUcDIP4N/dT9SQBdA5sKn/DYCAoAGwrI97kSAAAAAAAAAAAAAAAAAAAAAH0FcQOQCvr/6v79/+f/mP/+AMX9vwDiAM/zQwF/AFYB6vwzANv83/2v/3cAdAE/A9f9Sv3t/U8ARQIuC2fw7gg7AB8K2/epEgAAAAAAAAAAAAAAAAAAAABrBXIDgwr6/+z+/v/I/7D/+wD6/fAA3QD58ycBiQBRAe/8BQDw/A7+nP9VAHUBLwNy/Wz9Hf5KADwBhAs18BAJewAvCuz3kBIAAAAAAAAAAAAAAAAAAAAAWgVzA3UK+v/u/v//sf/L/+EAOv4eAdkA8/MgAZQATgH2/Of/M/1L/on/MAB2ARsDW/3N/VL+OwBJALcLAfAgCaIALQr893kSAAAAAAAAAAAAAAAAAAAAAEYFdQNoCv3/8P4BAFX/MABxAHT+OgHYABX0+wCkAE0B//zn/y/9jP51/wkAdwEAAyL9L/6S/igAV//HC8rvJgmyABwKC/haEgAAAAAAAAAAAAAAAAAAAAAxBXgDWwr7//T+AACL/wkAtAC9/mYB3wAC9OAArwBPAfr86P82/ZP+YP/X/3gB4QI+/YX+3/4YAIn+sQuM7y0JwAAAChf4NhIAAAAAAAAAAAAAAAAAAAAAJQV9A04K/P/6/gAAkv8NALIADf9dAd0AD/S+ALcAUgH3/O3/QP2o/k7/nv96AbwCcf3c/jD/DgCk/ZELRO8xCZQAyQkf+AwSAAAAAAAAAAAAAAAAAAAAAB0FgwNDCvz///4BAJn/IQCOAFL/kAHzAAf0sgDBAFMB9/zx/zT9uf5C/2L/fgGYApz9IP+S/w4A9/w3C+/uKQmkAKEJI/jLEQAAAAAAAAAAAAAAAAAAAAASBYkDOAr9/wT/AQCN/yoAZwCs/7EBBgFG9JEAzABUAfn8//9S/eb+PP8n/4EBcgLm/W7/BAAZAG78ywqO7hQJlQBoCSH4ghEAAAAAAAAAAAAAAAAAAAAABwWRAy8K/v8F/wEAmv85AE4ACwDLARkBcPR+ANUAVAH9/AkAZf36/jn/7P6CAUcCLf7+/2UALAD3+00KKe71CHkAJwkb+DMRAAAAAAAAAAAAAAAAAAAAAPwElwMnCv7/Bv8CALf/TQBAAFwAIgI1AZT0ZADaAFUB/fwTAGr9A/84/63+gwEcAov+ogDWAEgApPulCcbt4AidAOsIE/jSEAAAAAAAAAAAAAAAAAAAAAD1BJ0DHwr//wr/AgDY/1cAMgDFAB4CRQGe9E8A4gBWAfv8FwBo/QH/OP9o/ocB9wGr/goBWgFpACb7Dglo7c4IbACeCAf4XxAAAAAAAAAAAAAAAAAAAAAA7QSkAxcKAAAO/wMA5f9yAAcALAEpAlgBwPRXAOwAVgH5/BYAcP0W/zj/JP6MAdYBrv6UAd0BkQDJ+mEID+2mCEsATQj5998PAAAAAAAAAAAAAAAAAAAAAOQEqwMQCgAAFP8DABEAfgASAHgBRQJ3AeH0OwDzAFcB9fwRAHz9Gf84/+D9kgG5AcT+IwJ0AsEAbPqJB7jsfghTAA4I5vdFDwAAAAAAAAAAAAAAAAAAAADeBLIDCAoAABn/BAAnAJkA9//kAUYChgHn9CcA+gBWAfT8DACC/Sj/Of+e/ZYBngHK/tsC7QL7ABb6yAZe7FgIOgDAB8z3mw4AAAAAAAAAAAAAAAAAAAAA1wS6AwAKAAAa/wUASQC6AA4AHgKmArIBKPUQAAABVAHz/AAAmP0w/zz/Xv2YAYUBtf6JA2oDPQEg+rsFA+weCI0AkQeq9+4NAAAAAAAAAAAAAAAAAAAAANAEwAP2CQAAG/8FAG0A0QAIAIwCfAKqAVH1AwAFAVMB7/z0/6L9O/9C/x/9mAFuAZz+MwTUA4QB1fkVBanr1QdLAB8Hffc+DQAAAAAAAAAAAAAAAAAAAADLBMcD6wkAABv/BgCAAN8A///eAqECxAFk9fb/CQFTAej88v+v/UX/Tv/k/JYBWAF8/ucEOATMAdX5LARV640HYQDMBkb3kQwAAAAAAAAAAAAAAAAAAAAAxwTPA90JAAAc/wYAmwDtABYAOQOmAsUBjfXz/w4BUwHi/On/0P1W/2D/rPyUAUMBRv6FBZEEEQLD+WMDCetPB2EAXwYE990LAAAAAAAAAAAAAAAAAAAAAMIE2APNCQAAHf8GALwA+wAcAIkDqQLNAaz16P8XAVIB2vzs/+79Yv90/3z8kAExAQv+FgbWBFICsPmSAsTqEAdnAPoFt/YnCwAAAAAAAAAAAAAAAAAAAAC7BOQDugkBAB3/BwC6ABsB7f/qA5oC2AHQ9e7/IwFRAdX86v8C/n//hv9V/IwBIQE//Y0GDQWLAqH50wGC6skGWQCTBWH2dgoAAAAAAAAAAAAAAAAAAAAAsQTyA6QJAAAd/wgAzAAuAf7/OASoAuQB5/X5/zABUgHN/Ov/Gf6W/5L/OPyGAQ8BxPwYBzcFuQK++QwBQOqCBmsALAUH9tUJAAAAAAAAAAAAAAAAAAAAAKcEAwSLCQEAHP8IAMwASQHm/3kEoALsARf25f9AAVMBxPz3/x/+sv+Y/yT8fwH9AEX8mQdQBdcC2/lRAP/pNgZkAMEEsfU7CQAAAAAAAAAAAAAAAAAAAACcBBYEbwkCAB3/CQCsAGABwP+7BKMC/QFH9tz/UAFWAbr8FAAx/t3/m/8V/HkB6wCt++sHZwXmAhP6of/K6eQFZABeBGv1rwgAAAAAAAAAAAAAAAAAAAAAjwQqBE8JAwAe/woAcwCDAaP/EQWkAggCdvbf/2ABWgGs/DEARv4RAJz/DfxzAdUAVPtDCHEF6wJE+hL/rOmcBVsA8AND9UEIAAAAAAAAAAAAAAAAAAAAAIIEQAQtCQ=="},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}};var{sin:G0,cos:lb,max:cd,min:cb,PI:H0}=Math,ld=H0/180,Ad={};for(let[i,t]of Object.entries(U0)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);Ad[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var N0=44,Ab={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function Lh(i,t,e,n){let s=cd(0,cb(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*N0,c=a+N0,l=t.d,A=f=>(l[a+f]+(l[c+f]-l[a+f])*o)/4e3,h=n>0;for(let f=0;f<41;f++)i[f]=0;for(let f=0;f<11;f++)i[f]=A(f);for(let f=0;f<7;f++)i[(h?de.L:de.R)+f]=A(11+f),i[(h?de.R:de.L)+f]=A(18+f);for(let f=0;f<4;f++)i[(h?de.AL:de.AR)+f]=A(25+f),i[(h?de.AR:de.AL)+f]=A(29+f);if(!h)for(let f of[de.px,de.pyaw,de.proll,de.cyaw,de.croll,de.hyaw,de.L,de.R])i[f]=-i[f];return[A(41)*n,A(42),A(43)*n]}function k0(i,t){let e=xo(),n=Lh(e,i,0,t),s=t>0?de.R:de.L,r=lb(n[2]),o=G0(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var O0=xo();function V0(i,t,e){let n=Lh(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Ot(-.4,-.12,t),r=Lh(O0,i.run,t,i.s);z0(e,e,O0,s),n[0]=Ee(n[0],r[0]+i.ro[0],s),n[1]=Ee(n[1],r[1]+i.ro[1],s),n[2]=Ee(n[2],r[2],s)}return n}function Q0(i,t){let e=Ab[i],n=Ad[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&Ad[e.run]},r=xo(),o=Lh(r,n,0,t),a=t>0?de.R:de.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*ld-r[a+3],yaw:e.yaw*ld-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*ld-r[a+5]*.6,knee:e.knee},s.o=k0(n,t),s.run&&(s.ro=k0(s.run,t)),s}function W0(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?de.R:de.L,a=s>0?de.L:de.R,c=Ot(-.13,-.015,e)*(1-Ot(.05+(n.hold||0),.34+(n.hold||0),e)),l=Ot(-.075,-.005,e)*(1-Ot(0,.09,e)),A=Ot(-.13,-.015,e)*(1-Ot(.1,.46,e)),h=Ot(.01,.2,e)*(1-Ot(.34,.62,e));t[o+1]+=r.y*l+n.rise*h,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*c,t[o+5]=Ee(t[o+5],n.roll*H0/180,c),t[o+6]+=r.knee*Ot(-.16,-.02,e)*(1-Ot(.1,.36,e)),t[o]+=s*n.across*h,t[o+1]=cd(t[o+1],va*.95+cd(0,G0(t[o+3]))*.105),i.type==="outside"&&(t[de.cyaw]+=s*.16*h,t[de.proll]+=0),i.type==="chip"&&(t[de.cpitch]-=.14*Ot(-.1,.02,e)*(1-Ot(.2,.5,e)),t[o+3]-=.5*Ot(0,.1,e)*(1-Ot(.3,.5,e)))}var{sin:kn,cos:zh,abs:hd,min:_i,max:On,PI:Ss,atan2:hb,hypot:gE,sign:ud}=Math,ir=R,Wl=Ke,fb=new ir(1,0,0),Y0=new ir(0,1,0),ub=new ir(0,0,1),db=35*Ss/180,Ql=1.17,wi=vo.names.map(i=>new ir(...vo.bones[i])),Hl=Object.fromEntries(vo.names.map((i,t)=>[i,t])),xa=va*Ql,Uh=new Gt,Gn=i=>new Wl().setFromAxisAngle(fb,i),yo=i=>new Wl().setFromAxisAngle(Y0,i),Ts=i=>new Wl().setFromAxisAngle(ub,i),re=(i,t,e)=>new ir(i,t,e);function Fh(i,t){let e=i.clone().negate().normalize(),n=new ir().crossVectors(e,t).normalize(),s=new ir().crossVectors(n,e);return Uh.makeBasis(n,e,s),new Wl().setFromRotationMatrix(Uh)}function Vl(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),p=s(d);return g*p<=0?0:2*g*p/(g+p)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,c=i[n][1],l=i[n+1][1],A=r(n)*o,h=r(n+1)*o,f=a*a,u=f*a;return c*(2*u-3*f+1)+A*(u-2*f+a)+l*(3*f-2*u)+h*(u-f)}function X0(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),c=(n+s)*.998,l=1;a>c&&(r&&(l=_i(r,a/c)),a=_i(a,c*l)),n*=l,s*=l,o.normalize();let A=(a*a+n*n-s*s)/(2*a),h=Math.sqrt(On(0,n*n-A*A)),f=e.clone().addScaledVector(o,-e.dot(o));return f.lengthSq()<1e-4&&f.set(0,0,1).addScaledVector(o,-o.z),f.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(f,h),end:i.clone().addScaledVector(o,a),p:f}}function pb(i,t){let e=i.P,n=e.bones;i.keeperSet||(e.set(xo(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,p,m,x)=>{n[g].position.copy(wi[g]).sub(wi[p]).applyQuaternion(m).add(n[p].position),n[g].quaternion.copy(x)};n[0].position.copy(t.hip).divideScalar(Ql),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let c=n[2].position.clone().add(re(0,.36,0).applyQuaternion(r)),l=t.look.clone().divideScalar(Ql).sub(c).normalize(),A=re(0,1,0).applyQuaternion(r).lerp(Y0,.35).normalize(),h=new ir().crossVectors(A,l).normalize(),f=new ir().crossVectors(l,h);Uh.makeBasis(h,f,l);let u=new Wl().setFromRotationMatrix(Uh),d=r.angleTo(u);d>1.05&&(u=r.clone().slerp(u,1.05/d)),t.nod&&u.multiply(Gn(t.nod)),a(3,2,r,r.clone().slerp(u,.45)),a(4,3,n[3].quaternion,u);for(let g of["L","R"]){let p=g==="L"?1:-1,m=Hl["arm"+g],x=t.hands[g],y=wi[m].clone().sub(wi[2]).applyQuaternion(r).add(n[2].position),b=x.p.clone().divideScalar(Ql),T=b.clone().sub(y).normalize(),S=Ot(.4,.52,b.distanceTo(y));y.addScaledVector(T,.045*S),b.addScaledVector(T,-.055);let v=X0(y,b,x.pole,wi[Hl["fore"+g]].distanceTo(wi[m]),wi[Hl["hand"+g]].distanceTo(wi[Hl["fore"+g]]),1.07),w=v.p.clone().negate(),B=Ts(-p*db);n[m].position.copy(y),n[m].quaternion.copy(Fh(v.mid.clone().sub(y),w)).multiply(B),n[m+1].position.copy(v.mid),n[m+1].quaternion.copy(Fh(v.end.clone().sub(v.mid),w)).multiply(B),n[m+2].position.copy(v.end),n[m+2].quaternion.copy(n[m+1].quaternion),n[m+2].scale.setScalar(1.26);let P=t.feet[g],F=Hl["thigh"+g],N=wi[F].clone().sub(wi[0]).applyQuaternion(s).add(n[0].position),G=X0(N,P.p.clone().divideScalar(Ql),P.pole,wi[F].distanceTo(wi[F+1]),wi[F+1].distanceTo(wi[F+2]));G.mid.y<.075&&(G.mid.y=.075),G.end.y<.06&&(G.end.y=.06),n[F].position.copy(N),n[F].quaternion.copy(Fh(G.mid.clone().sub(N),G.p)),n[F+1].position.copy(G.mid);let E=Fh(G.end.clone().sub(G.mid),G.p);n[F+1].quaternion.copy(E);let O=P.q.clone().slerp(E.clone().multiply(Gn(P.toe??.55)),P.free||0);n[F+2].position.copy(G.end),n[F+2].quaternion.copy(O),a(F+3,F+2,O,O),!P.free&&P.heel>0&&n[F+3].quaternion.multiply(Gn(-_i(P.heel,.7)))}}function kh(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=kn(Ss*Kn(o/.8)),c=Ot(.72,1,o),l=(1-Ot(0,.3,o))*(i.calm??1),A=n*4.4,h=kn(A)*l,f={feet:{},hands:{}},u=.24+.07*c+.05*r,d=.8-.075*c-.1*r+.012*zh(A*2)*l;f.hip=re(t+.045*h,d+.075*a,e-.1-.03*c);let g=.42+.1*c+.12*r;f.pq=Ts(-.035*h).multiply(Gn(.34+.08*c+.1*r)),f.cq=Ts(.03*h).multiply(Gn(g)),f.look=s||re(t,1,e+9);for(let[p,m]of[["L",1],["R",-1]]){let x=On(0,-m*h-.25)*.05*l,y=.16+.18*c+x*5;f.feet[p]={p:re(t+m*(u+0),xa+kn(y)*.115+x+.06*a,e),q:yo(m*.26).multiply(Gn(y)),heel:y,pole:re(m*.32,0,1),free:0},f.hands[p]={p:re(t+.03*h+m*(.33+.05*c),.8+.02*kn(A+m)*l-.03*c+.05*a,e+.42),pole:re(m*.75,-.65,-.25)}}return f}var fd=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:Ee(i.free||0,t.free||0,e),heel:Ee(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function mb(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,c=ud(o.x-t)||1,l=s/r,A=On(0,s-r),h=hd(o.x-t),f=On(.16,_i(2.35,o.y)),u=c>0?"L":"R",d=c>0?"R":"L",g={feet:{},hands:{}},p=kh({...i,hop:1,crouch:.25}),m=On(.32,_i(1.62,hb(h-.12,f-.52))),x=.99,y=re(o.x-c*x*kn(m),On(.24,f-x*zh(m)),o.z-.16),b=y.y,T=_i(.42,.1+.17*h),S=.72,v=hd(y.x-p.hip.x)*1.45/r,w=l<=0?0:l<S?1.0069*l*l:.522+1.707*(l-S),B=_i(.6,v*.17),P=Ee(p.hip.x,y.x,_i(1,w))+c*B*(1-Math.exp(-A/.17)),F=p.hip.y,N=.185,G=l<1?Vl([[0,F],[.3,_i(F,.66)-.03*(1-b)],[S,Ee(.58,b,.6)],[1,b]],l):0,E=l<1?0:(b-Ee(.58,b,.6))/(r*.28)*.16,O=b+E*A-4.9*A*A,H=(E+Math.sqrt(On(0,E*E+19.6*On(0,b-N))))/9.8;l>=1&&(G=A<H?On(N,O):N+.035*kn(Ss*Kn((A-H)/.22))*Kn(b-.2)),g.hip=re(P,G,Ee(p.hip.z,y.z,Ot(.05,1,l))+.05*Ot(0,.4,A));let k=Ot(0,H+.05,A),J=Ot(H+.05,H+.55,A),V=1.5,K=m+(V-m)*k,nt=Vl([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],l),Mt=Vl([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],l),Wt=c*(.42*Ot(.05,.5,l)*(1-.45*Ot(.6,1,l))+.3*k),I=kn(Ss*Kn(l))*0;g.pq=Ts(-c*(l<1?m*nt:Ee(m,V+.03,k))).multiply(yo(Wt*.8)).multiply(Gn(Ee(.42,.1,Ot(.25,.9,l))+.1*k+.1*J)),g.cq=Ts(-c*(l<1?m*Mt:Ee(m*1.03,V-.1,k)-.16*J)).multiply(yo(Wt)).multiply(Gn(Ee(.52,-.04,Ot(.25,.95,l))+.12*k+.16*J));let X=(fn,...U)=>re(...U).applyQuaternion(fn).add(g.hip),st=(fn,...U)=>re(...U).applyQuaternion(fn),_t=t+c*Ee(.31,.31+T,Ot(0,.24,l)),j=Vl([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),bt=kn(Ss*Kn(l/.24))*.05,pe={p:re(_t+c*kn(j)*.03,xa+kn(_i(j,1.3))*.135+bt,e+.04*Ot(0,.3,l)+(1-zh(j))*.1),q:yo(c*Ee(.26,.72,Ot(0,.24,l))).multiply(Gn(j)),heel:j,pole:re(c*.75,.1,1),free:0},kt={p:X(g.pq,c*.07,-.86+.05*Kn(A/.3)+.1*J,-.13-.1*J),q:g.pq.clone(),pole:st(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[u]=fd(pe,kt,Ot(.76,1.02,l));let me=Vl([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),Ce={p:re(t-c*.31+c*.03*Ot(.3,.6,l),xa+kn(_i(me,1.3))*.135,e+(1-zh(me))*.1),q:yo(-c*.2+c*.35*Ot(.1,.5,l)).multiply(Gn(me)),heel:me,pole:re(-c*.1+c*.35*Ot(.1,.5,l),.05,1),free:0},ne=Ot(.62,1.05,l)*(1-.55*Ot(H*.4,H+.12,A)),hn={p:X(g.pq,-c*(.13+.1*ne-.1*k),-.8+.4*ne+.12*J,-.1+.24*ne+.16*k),q:g.pq.clone(),pole:st(g.pq,-c*(.55-.35*k),.35,1),free:1,toe:.75};g.feet[d]=fd(Ce,hn,Ot(.5,.86,l));let Je=Ot(.22,.97,l),Vn=Ot(.3,1,l),Ue=kn(Ss*Kn(l/.42))*.1,Ti=st(g.pq,1,0,0),$e=X(g.cq,0,x,.16),Qn=l<1?o.clone().add(re(g.hip.x-y.x,g.hip.y-y.y,g.hip.z-y.z).multiplyScalar(1-Ot(.75,1,l))):$e.clone(),di=Ot(0,.12,A);l>=1&&Qn.copy(o).add(re(g.hip.x-y.x,g.hip.y-y.y,0)).lerp($e,di);for(let[fn,U,ti]of[[u,c,Je],[d,-c,Vn]]){let Re=p.hands[fn].p.clone().sub(p.hip).applyQuaternion(Ts(-c*m*Mt*.7)).add(g.hip);Re.y-=Ue,Re.z-=Ue*.4;let Se=Qn.clone().addScaledVector(Ti,U*.095).addScaledVector(st(g.cq,0,1,0),U===c?.02:-.02);if(i.held)Se.copy(Qn).addScaledVector(Ti,U*.12).lerp(X(g.cq,U*.12,.34,.36),Ot(.03,.4,A));else{let pt=X(g.cq,U*.1,U===c?.88:.8,U===c?.2:.3);pt.y=On(U===c?.1:.13,pt.y),Se.lerp(pt,J)}Se.y=On(.105,Se.y),g.hands[fn]={p:Re.lerp(Se,ti).addScaledVector(st(g.cq,-U*.25*(U===c?0:1),.25,1),.24*kn(Ss*ti)),pole:re(U*.6,-.6,-.35).lerp(st(g.cq,U*.55,-.2,-.75),Je)}}return g.look=l<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(re(g.hip.x,1,e+8),Ot(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*J:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function gb(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,c=kh({...i,hop:1,crouch:.1}),l=Ot(.15,1,a),A=On(.14,_i(2.6,r.y)),h=On(-.9,_i(.9,r.x-t)),f=ud(h)||1,u=1-Ot(.35,.95,A),d=Ot(1.45,2,A),g={feet:{},hands:{}},p=On(0,r.z-e-.5)*.85*l,m=i.held?0:Ot(.35,.9,n-s),x=Ot(.05,.8,a)*h*.72,y=d*On(0,A-1.86)*kn(Ss*Kn((n-s*.45)/(s*1.1+.12))),b=kn(Ss*Kn(a/.55))*.07*d;g.hip=re(c.hip.x+x,Ee(Ee(c.hip.y,.88,d*l),.47,u*l)-b+y,c.hip.z+.08*u*l+.06*d*l+p);let T=-h*.22*l;g.pq=Ts(T*.6).multiply(Gn(Ee(Ee(.42,.12,d*l),.55,u*l))),g.cq=Ts(T).multiply(Gn(Ee(Ee(.52,-.05,d*l),1.02,u*l)));for(let[S,v]of[["L",1],["R",-1]]){let w=v===f,B=w?Ot(.02,.34,a):Ot(.34,.72,a),P=kn(Ss*Kn(w?a/.34:(a-.34)/.38))*.05,F=u*l*(w?0:1),N=Ee(.34,.15,l)+.9*F+.8*d*Kn(y*6),G=d*Kn(y*5)*(w?1:0);g.feet[S]={p:re(t+v*Ee(.31,.23,l)+x*B,xa+kn(_i(N,1.3))*.13+P+y+.22*G,e-.34*F+.08*G+p),q:yo(v*.24).multiply(Gn(N)),heel:N,pole:re(v*Ee(.32,.5,u*l),-.6*F,1),free:Kn(y*6)*.8,toe:.6};let E=(...k)=>re(...k).applyQuaternion(g.cq).add(g.hip),O=g.hip.clone().add(re(v*.31,.02,.5)),H=re(r.x+v*(i.held?.12:.1),A,r.z-.02);H.y=On(.11,H.y),i.held&&H.lerp(E(v*.12,.34,.36),Ot(.03,.35,n-s)),g.hands[S]={p:c.hands[S].p.clone().add(re(x,0,0)).lerp(H,l).lerp(O,m),pole:re(v*Ee(.7,.45,d),-.65,-.25)}}return g.look=i.held?re(g.hip.x,1,e+8):i.ball?re(i.ball.x,i.ball.y,On(i.ball.z,e+1.1)):r.clone(),g}function Nh(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:Ee(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=fd(i.feet[s],t.feet[s],e);return n}function vb(i,t,e){let n=ud(t.go?.G.x-t.x)||1,s=i.hip,r=Ee(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:re(r-n*.12,.45,o),pq:Ts(-n*.42).multiply(Gn(.62)),cq:Ts(-n*.34).multiply(Gn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let A=l===n;a.hands[c]={p:re(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:re(l*.6,.2,-.4)},a.feet[c]=A?{p:re(r-n*.1,xa+.1,o-.42),q:Gn(1.2),heel:1.2,pole:re(n*.4,-.5,1),free:0}:{p:re(r-n*.42,xa,o+.02),q:yo(-n*.3).multiply(Gn(.1)),heel:.1,pole:re(-n*.5,.2,1),free:0}}return Nh(Nh(i,a,Ot(0,.52,e)),kh({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Ot(.44,1,e))}function q0(i,t){let e=t.q===void 0?0:t.q<0?Kn((t.q+.3)/.3):1,n={...t,hop:e},s=kh(n);if(t.go&&t.go.t>0){let a={...t,...t.go},c=hd(a.G.x-t.x),l=t.go.dive??c>(a.G.y<.6?.55:.72)?mb(a):gb(a);s=Nh(s,l,Ot(0,.07,a.t)),t.up>0&&(s=vb(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Ot(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=Nh(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,c]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(re(1,0,0).applyQuaternion(s.cq),c*.1),t.grab.w);pb(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(re(0,0,.05).applyQuaternion(s.cq))}var{ss:sr,mix:J0,angle:K0}=Ol,{sin:Z0,cos:j0,max:dd,min:Xl,PI:pd,exp:xb,atan2:yb}=Math,bi={scene:null},$0=new R(0,1,0),Oh=class{constructor(t){this.pl=new Bh(t),bi.scene.add(this.pl.group),this.pose=ss(),this.t=ss(),this.b=ss(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=j0(t.yaw),a=Z0(t.yaw),c=t.vx*a+t.vz*o,l=t.vx*o-t.vz*a,A=dd(r,.01);t.ph=(t.ph+Qu(r)*e*(r>.15?1:0))%1;let h=null,f=0,u=sr(.25,1.1,r),d=t.gk?1:bi.sim&&bi.sim.ball.owner&&bi.sim.ball.owner.team!==t.team?.35:.08;Vi(n,this.time,t.id,d*(t.gk?.9:.8)),u>0&&(Vu(this.b,r,l/A,c/A,t.ph,{low:t.gk?.8:0}),fo(n,n,this.b,u)),n[D.croll]-=t.lean*.2*u,n[D.proll]-=t.lean*.13*u,n[D.px]+=t.lean*.05*u;let g=30;if(!s&&bi.sim){let y=bi.sim.ball,b=K0(t.yaw,yb(y.x-t.x,y.z-t.z));n[D.hyaw]+=dd(-1,Xl(1,b))*.7,y.owner===t&&(n[D.hpitch]+=.16*u)}if(s)switch(s.type){case"strike":{let y=xi[s.style],b=uo[s.style],T=s.t<y?(s.t-y)*1.25:s.t-y,S=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=Q0({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=bi.sim.spot(t,s));let v=this.K,w=V0(v,T,this.b),B=w[0]-v.s*v.W.side,P=w[1]+v.W.fwd-.02,F=j0(S),N=Z0(S);W0(v,this.b,T),f=sr(0,Xl(.1,y*.55),s.t)*(1-sr(b-.24,b,s.t)),fo(n,n,this.b,f),h=[this.hit[0]+F*B+N*P,this.hit[1]-N*B+F*P,S+w[2]],g=90;break}case"poke":Ku(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":fo(n,n,Ju(this.b,s,s.t),1),g=40;break;case"stumble":Zu(n,s.t);break;case"dive":Xu(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":Yu(n,sr(0,.12,s.t));break;case"throw":fo(n,n,qu(this.b,s.t),sr(0,.08,s.t)),g=45;break;case"step":ju(n,s.t,s.side),g=50;break;case"spin":n[D.cpitch]+=.12,n[D.py]-=.05,n[D.AL+1]+=.6,n[D.AR+1]+=.6;break;case"cheer":$u(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}fo(this.pose,this.pose,n,1-xb(-e*g));let p=this.pl.mat.userData.u,m=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&s.type==="strike"?.1:.22;p.smile.value+=(m-p.smile.value)*Xl(1,e*8),p.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-p.brow.value)*Xl(1,e*10),this.pl.face(0,e);let x=this.at;x[0]=t.x,x[1]=t.z,x[2]=t.yaw,h&&(x[0]=J0(t.x,h[0],f),x[1]=J0(t.z,h[1],f),x[2]=t.yaw+K0(t.yaw,h[2])*f),this.pl.set(this.pose,x[0],x[1],x[2]),t.gk&&this.save(t,e)}save(t,e){let n=bi.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,c=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=dd(0,Xl(1,this.kw+e*(o?13:-7))),o){let l=t.team?-1:1,A=-l*lt,h=(y,b,T)=>new R(y*l*c,b*c,(T-A)*l*c),f=bi.sim.ball,u={x:(s?s.x0:t.x)*l*c,z:((s?s.z0:t.z)-A)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:h(f.x,f.y,f.z)};if(s){let y=h(...s.G);u.go={t:s.t,D:s.D,G:y},s.saved&&bi.sim.ball.shot&&(u.grab={p:u.ball.clone().setZ(y.z),w:sr(s.D-.1,s.D,s.t)*(1-sr(s.D+.02,s.D+.12,s.t))}),u.up=sr(1.02,1.72,s.t),u.upX=t.x*l*c,u.upZ=u.z}let d=a.map(y=>[y.position.clone(),y.quaternion.clone()]),g=this.pl.group,p=this.pl.tilt;g.updateMatrix(),p.updateMatrix();let m=new Gt().makeRotationY(t.team?pd:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(p.matrix),x=new Ke().setFromAxisAngle($0,-(t.team?pd:0)).multiply(g.quaternion).multiply(p.quaternion);q0(this.H,u),this.solved=a.map(y=>[y.position.clone(),y.quaternion.clone()]),this.frame=[0,A,t.team?pd:0],this.mixBones(d,m,x)}else if(this.kw>0&&this.solved){let l=a.map(p=>[p.position.clone(),p.quaternion.clone()]),A=this.pl.group,h=this.pl.tilt;A.updateMatrix(),h.updateMatrix();let[f,u,d]=this.frame,g=new Gt().makeRotationY(d).setPosition(f,0,u).invert().multiply(A.matrix).multiply(h.matrix);this.mixBones(l,g,new Ke().setFromAxisAngle($0,-d).multiply(A.quaternion).multiply(h.quaternion))}}mixBones(t,e,n){let s=sr(0,1,this.kw),[r,o,a]=this.frame,c=this.pl.group;c.position.set(r,0,o),c.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,A)=>{let h=t[A][1].premultiply(n);l.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/c.scale.x)).lerp(this.solved[A][0],s),l.quaternion.copy(h).slerp(this.solved[A][1],s)})}dispose(){bi.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var Gh=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],md=null,gd=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},eg=()=>"kickademy.hero."+gd(),tg={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},wb=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+gd())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function _b(i){let t=vd(i),e=wb(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in tg.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:tg[t][s])+(o>0?Math.min(2,o):0))}return n}function Yl(i){let t=_b(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var vd=(i="kian")=>{let t=md;try{t=localStorage.getItem(eg())||md}catch{}return Gh.some(e=>e.id===t)?t:i},ng=i=>{if(Gh.some(t=>t.id===i)){md=i;try{localStorage.setItem(eg(),i),localStorage.setItem("kickademy.heroNew."+gd(),"1")}catch{}}},ql=i=>{let t=vd(i);return Gh.find(e=>e.id===t)},bb='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.25;object-position:50% 30%}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}';function ig(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=bb,document.head.append(n)}let e=vd(i);return`<div class="heroes" role="group" aria-label="Choose your player">${Gh.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div>`}var{PI:ce,sin:Kl,cos:Zl,max:Mb,min:Sb,abs:RE,hypot:IE}=Math,ya="Lilita One, Arial Black, sans-serif",sg={x0:-19.2,x1:18.35,z0:-37.5,z1:12.5},Mi=[0,-21.5],wo=[-9.5,-21,6.2],qe={x:18.35,z0:-29,z1:-13,h:5},xd=[[-7.5,.3,1.5,8.6,.4],[7.5,.3,1.5,8.6,.4],[-Nt-.05,0,.15,lt+.2,4],[Nt+.05,0,.15,lt+.2,4],[0,lt+.05,Nt+.2,.15,4],[-(1.1+(Nt-1.1)/2),-lt-.05,(Nt-1.1)/2,.15,4],[1.1+(Nt-1.1)/2,-lt-.05,(Nt-1.1)/2,.15,4],[-15.6,-34.2,3,1.25,3],[15.8,-34.4,1.1,.45,.9],[-15.4,-10.5,1.1,.45,.9],[13.6,-9.8,.45,1.1,.9]],Jl=[[...Mi,1.75,.55],[-16.6,-26.5,.55,3],[-16.6,-15,.55,3],[-16.6,-4,.55,3],[14.6,-3,.55,3],[14.8,4,.55,3],[9,-36.2,.55,3],[-6.5,-36.4,.55,3],[8.2,-10.8,.13,5],[-8.2,-10.8,.13,5],[13.2,-31.8,.13,5],[-13.4,-30.6,.13,5]],ls=i=>new Oi(i);function Tb(){let a=Rn(1804,2420,A=>{A.fillStyle="#8d7f7c",A.fillRect(0,0,1804,2420),A.save(),A.scale(44,44),A.translate(21,41);let h=(p,m,x,y)=>{A.fillStyle=y,A.beginPath(),A.arc(p,m,x,0,7),A.fill()},f=Ms(4);for(let[p,m]of[[9.4,"#1f8fb5"],[8.2,"#f4f0e6"],[7.7,"#e8483f"],[6,"#ffc23a"],[4.6,"#17315f"],[3.5,"#f4f0e6"],[3.1,"#1f8fb5"]])h(0,-21.5,p,m);for(let p=0;p<11;p++){let m=p/11*2*ce,x=Zl(m)*6.85,y=-21.5+Kl(m)*6.85;A.save(),A.translate(x,y),A.rotate(m+ce/2),Ur(A,.55,"#f4f0e6"),A.restore()}for(let p=0;p<22;p++){let m=p/22*2*ce;h(Zl(m)*5.3,-21.5+Kl(m)*5.3,.2,"#e8483f")}let[u,d,g]=wo;h(u,d,g+.25,"#f4f0e6"),h(u,d,g,"#17315f"),h(u,d,g-1.5,"#24508f"),h(u,d,1.5,"#ffc23a"),A.save(),A.translate(u,d),Ur(A,.95,"#e8483f"),A.restore(),A.fillStyle="#17315f",A.fillRect(6.6,-28,3.9,14),A.fillStyle="#e8483f",A.fillRect(6.6,-28,.35,14),A.fillStyle="#f4f0e6",A.fillRect(10.5,-28,.16,14),A.save(),A.translate(8.7,-21),A.rotate(ce/2),A.font="400 1.9px "+ya,A.textAlign="center",A.textBaseline="middle",A.fillStyle="#ffc23a",A.fillText("SHOOT",0,0),A.restore(),A.fillStyle="#e8483f",A.fillRect(-1.6,-12.2,3.2,3.4),A.fillStyle="#f4f0e6";for(let p=0;p<4;p++)A.fillRect(-1.3,-12+p*.8,2.6,.36);for(let p=0;p<2600;p++)A.globalAlpha=.03+f()*.06,A.fillStyle=f()<.55?"#2a2430":"#fff6e4",A.beginPath(),A.ellipse(-21+f()*41,-41+f()*55,.05+f()*.7,.03+f()*.3,f()*3,0,7),A.fill();A.globalAlpha=1,A.restore()}),c=ls({map:a,roughness:.8,envMapIntensity:.7});c.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>","float fd=smoothstep(26.,5.,vViewPosition.z);vec2 q=vW.xz/vec2(.42,.21);float row=floor(q.y);q.x+=.5*mod(row,2.);vec2 id=vec2(floor(q.x),row),f=abs(fract(q)-.5);float jx=(.5-f.x)*.42,jy=(.5-f.y)*.21;float aw=fwidth(vW.x)+fwidth(vW.z);float j=1.-smoothstep(.006,.012+aw,min(jx,jy));float tone=hh(id);diffuseColor.rgb*=1.+(tone-.5)*.30*mix(.35,1.,fd);diffuseColor.rgb*=1.-j*.50*fd;float wt=nn(vW.xz*.35)*.6+nn(vW.xz*1.3)*.4;diffuseColor.rgb*=.86+.22*wt;float roughnessFactor=mix(.34,.88,smoothstep(.34,.58,wt+tone*.10))+j*.2*fd;")};let l=new Yt(new Ie(41,55).rotateX(-ce/2).translate(-1/2,0,-27/2),c);return l.receiveShadow=!0,l}function Ur(i,t,e){i.save(),i.scale(t,t),i.fillStyle=e,i.beginPath();let n=[[0,-1],[.17,-.62],[.42,-.74],[.36,-.3],[.66,-.55],[.74,-.36],[1,-.4],[.86,-.1],[.98,0],[.52,.36],[.58,.54],[.08,.46],[.06,1],[0,1]];for(let[s,r]of n)i.lineTo(s,r);for(let s=n.length-1;s>=0;s--)i.lineTo(-n[s][0],n[s][1]);i.closePath(),i.fill(),i.restore()}function Eb(){let t=Nt*2*80,e=lt*2*80,n=Rn(t,e,s=>{s.save(),s.translate(t/2,e/2),s.scale(80,80);let r=s.createLinearGradient(0,-lt,0,lt);r.addColorStop(0,"#15305f"),r.addColorStop(.5,"#1d4a94"),r.addColorStop(1,"#15305f"),s.fillStyle=r,s.fillRect(-Nt,-lt,Nt*2,lt*2);for(let a of[1,-1])s.fillStyle="#d9372f",s.beginPath(),s.moveTo(-Nt*a,lt*a),s.lineTo(-Nt*a,3*a),s.bezierCurveTo(-2*a,4*a,0,7*a,.6*a,lt*a),s.fill(),s.fillStyle="#ffc23a",s.beginPath(),s.moveTo(Nt*a,lt*a),s.lineTo(Nt*a,6*a),s.bezierCurveTo(3.8*a,6.6*a,3.2*a,7.8*a,3*a,lt*a),s.fill();s.fillStyle="#f4f0e6",s.beginPath(),s.arc(0,0,2.3,0,7),s.fill(),Ur(s,1.75,"#d9372f"),s.strokeStyle="#fff",s.lineWidth=.09,s.strokeRect(-Nt+.1,-lt+.1,Nt*2-.2,lt*2-.2),s.beginPath(),s.moveTo(-Nt,0),s.lineTo(-2.3,0),s.moveTo(2.3,0),s.lineTo(Nt,0),s.stroke();for(let a of[1,-1])s.beginPath(),s.ellipse(0,lt*a,3.4,3,0,a>0?ce:0,a>0?ce*2:ce),s.stroke();let o=Ms(8);for(let a=0;a<500;a++){s.globalAlpha=.03+o()*.05,s.strokeStyle=o()<.6?"#fff":"#0a1030",s.lineWidth=.01+o()*.03;let c=(o()-.5)*Nt*2,l=(o()-.5)*lt*2,A=o()*7,h=.2+o();s.beginPath(),s.moveTo(c,l),s.lineTo(c+Zl(A)*h,l+Kl(A)*h),s.stroke()}s.restore()});return new Yt(new Ie(Nt*2,lt*2).rotateX(-ce/2).translate(0,.012,0),ls({map:n,roughness:.5,envMapIntensity:.8}))}function Cb(i){let e=Math.round(i.w*52),n=Math.round(i.h*52),s=Ms(i.seed),r=document.createElement("canvas");r.width=e,r.height=n;let o=r.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e,n);let a=Rn(e,n,l=>{l.fillStyle=i.brick,l.fillRect(0,0,e,n);let A=52*.1,h=52*.3;for(let T=0;T<n;T+=A)for(let S=-h;S<e;S+=h)l.fillStyle=s()<.5?`rgba(0,0,0,${s()*.2})`:`rgba(255,220,190,${s()*.13})`,l.fillRect(S+((T/A|0)%2?h/2:0)+1,T+1,h-2,A-1.5);let f=l.createLinearGradient(0,0,0,n);f.addColorStop(0,"rgba(255,170,110,.20)"),f.addColorStop(1,"rgba(10,8,40,.35)"),l.fillStyle=f,l.fillRect(0,0,e,n);let u=3.5*52,d=3.05*52,g=Math.max(2,Math.round(i.w/2.1)),p=e/g;for(let T=n-u-d;T>-d*.2;T-=d)for(let S=0;S<g;S++){let v=p*.52,w=d*.6,B=S*p+(p-v)/2,P=T+d*.2;l.fillStyle="rgba(0,0,0,.4)",l.fillRect(B-5,P-5,v+10,w+12),l.fillStyle=i.trim,l.fillRect(B-4,P-13,v+8,10),l.fillRect(B-7,P+w+2,v+14,7);let F=s()<.46,N=F?["#ffd08a","#ffbf6b","#ffe3b0","#bfe0ff"][s()*4|0]:"#1c2440",G=l.createLinearGradient(0,P,0,P+w);if(G.addColorStop(0,N),G.addColorStop(1,F?"#e08a45":"#43507c"),l.fillStyle=G,l.fillRect(B,P,v,w),F&&(o.fillStyle=N,o.globalAlpha=.8,o.fillRect(B,P,v,w),o.globalAlpha=1,s()<.6))for(let E of[l,o])E.fillStyle=E===l?"rgba(120,50,40,.55)":"rgba(0,0,0,.5)",E.fillRect(B,P,v*.2,w),E.fillRect(B+v*.8,P,v*.2,w);l.strokeStyle=i.frame||"#f1e7d8",l.lineWidth=4,l.strokeRect(B,P,v,w),l.beginPath(),l.moveTo(B+v/2,P),l.lineTo(B+v/2,P+w),l.moveTo(B,P+w*.45),l.lineTo(B+v,P+w*.45),l.stroke()}let m=n-u;l.fillStyle=i.sign[1],l.fillRect(0,m,e,52*.95),o.fillStyle=i.sign[1],o.globalAlpha=.35,o.fillRect(0,m,e,52*.95),o.globalAlpha=1;for(let T of[l,o])T.fillStyle=i.sign[2],T.font=`400 ${52*.66}px `+ya,T.textAlign="center",T.textBaseline="middle",T.fillText(i.sign[0],e/2,m+52*.5,e-24);let x=m+52*1.1,y=u-52*1.5;l.fillStyle="#2a1d1c",l.fillRect(0,m+52*.95,e,u);let b=Math.max(2,Math.round(i.w/2.6));for(let T=0;T<b;T++){let S=T===(b/2|0),v=T*e/b+8,w=e/b-16,B=l.createLinearGradient(0,x,0,x+y);B.addColorStop(0,"#ffd592"),B.addColorStop(.6,"#f0a050"),B.addColorStop(1,"#7a4026"),l.fillStyle=B;let P=S?y+52*.36:y;l.fillRect(v,x,w,P),o.fillStyle="#ffb765",o.globalAlpha=.62,o.fillRect(v,x,w,P),o.globalAlpha=1;for(let F=0;F<(S?0:9);F++){let N=["#c23b2e","#23406f","#e7b23a","#f2ead9","#2f7a5a"][s()*5|0],G=v+6+s()*(w-34),E=16+s()*40;l.fillStyle=N,l.globalAlpha=.8,l.fillRect(G,x+y-E,14+s()*18,E),l.globalAlpha=1}l.strokeStyle="#1a1214",l.lineWidth=7,l.strokeRect(v,x,w,P),S&&(l.beginPath(),l.moveTo(v+w/2,x),l.lineTo(v+w/2,x+P),l.stroke())}}),c=new Qs(r);return c.colorSpace=dn,c.anisotropy=8,ls({map:a,emissive:"#ffffff",emissiveMap:c,emissiveIntensity:.95,roughness:.78,envMapIntensity:.5})}var rr=(i,t)=>{let e=i.attributes.position.count,n=new Float32Array(e*3),s=new xt(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new le(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i},ye=(i,t,e,n,s,r,o,a=0)=>{let c=new Bi(i,t,e);return a&&c.rotateY(a),c.translate(n,s,r),rr(c,o)},wn=(i,t,e,n,s,r,o,a=10)=>rr(new Pn(i,t,e,a).translate(n,s,r),o);function Pb(i,t,e){let n=new Yt(new Ie(e.w,e.h),Cb(e));n.position.set(e.x,e.h/2,e.z),n.rotation.y=e.ry,n.receiveShadow=!0,i.add(n);let s=o=>t.push(o.rotateY(e.ry).translate(e.x,0,e.z)),r=8;if(s(ye(e.w,e.h,r,0,e.h/2,-r/2-.02,e.brick)),s(ye(e.w+.3,.32,.55,0,e.h-.1,.1,e.trim)),s(ye(e.w+.1,.16,.34,0,e.h-.5,.08,e.trim)),s(ye(e.w+.06,.14,.3,0,3.55,.1,e.trim)),e.awning){let o=Math.round(e.w/.55);for(let a=0;a<o;a++){let c=new Bi(e.w/o,.05,1.35);c.rotateX(.42),c.translate(-e.w/2+(a+.5)*e.w/o,2.42,.6),s(rr(c,a%2?"#f6efe2":e.awning))}}if(e.stairs){let o=e.w*.22;for(let a=0;a<2;a++){let c=4.05+a*3.05;s(ye(2.7,.07,1.1,o,c,.6,"#23222e"));for(let l=0;l<8;l++)s(ye(.035,.95,.035,o-1.3+l*.37,c+.48,1.13,"#23222e"));s(ye(2.7,.05,.05,o,c+.96,1.13,"#23222e"));for(let l=0;l<9;l++)s(ye(.6,.04,.2,o-1+l*.24,c+.3+l*.31,.55,"#2c2b39"))}}for(let o=0;o<2;o++)s(ye(1.2,.9,1.2,-e.w*.25+o*e.w*.5,e.h+.45,-2.5-o,"#4c4753"))}function Bb(i,t){let e=qe.z1-qe.z0,n=qe.h,s=Rn(e*80,n*80,(o,a,c)=>{o.scale(80,80),o.fillStyle="#17315f",o.fillRect(0,0,e,n);let l=(h,f)=>{o.fillStyle=h,o.beginPath(),f(),o.closePath(),o.fill()};l("#1f8fb5",()=>{o.moveTo(0,5),o.lineTo(0,2.2),o.bezierCurveTo(3,1,4.5,4,8,5)}),l("#e8483f",()=>{o.moveTo(16,0),o.lineTo(9.5,0),o.bezierCurveTo(10,2.4,13,2.2,16,4)}),l("#ffc23a",()=>{o.moveTo(16,5),o.lineTo(11,5),o.bezierCurveTo(12,3.6,14,3.2,16,3.3)}),l("#ff8a3d",()=>{o.moveTo(0,0),o.lineTo(4.6,0),o.bezierCurveTo(4,1.6,1.6,1.8,0,1.7)}),o.save(),o.translate(3.2,2.7),o.rotate(-.25),Ur(o,1.5,"#f4f0e6"),Ur(o,1.25,"#e8483f"),o.restore(),o.save(),o.translate(13.3,2.1),o.rotate(.3),Ur(o,1.1,"#17315f"),Ur(o,.9,"#ffc23a"),o.restore(),o.textAlign="center",o.textBaseline="middle",o.lineJoin="round",o.font="400 1.75px "+ya,o.lineWidth=.28,o.strokeStyle="#0c1c3d",o.fillStyle="#fff",o.strokeText("THE 6IX",8.1,1.5,7),o.fillText("THE 6IX",8.1,1.5,7),o.font="400 1.0px "+ya,o.lineWidth=.2,o.strokeText("PLAYS HERE",8.1,3.1),o.fillStyle="#ffc23a",o.fillText("PLAYS HERE",8.1,3.1);let A=Ms(21);for(let h=0;h<160;h++)o.globalAlpha=.25+A()*.5,o.fillStyle=["#fff","#ffc23a","#1f8fb5","#e8483f"][A()*4|0],o.beginPath(),o.arc(A()*e,A()*n,A()*.06,0,7),o.fill();o.globalAlpha=.1,o.fillStyle="#000";for(let h=0;h<n;h+=.2)o.fillRect(0,h,e,.012);for(let h=0,f=0;h<n;h+=.2,f++)for(let u=f%2*.2;u<e;u+=.4)o.fillRect(u,h,.012,.2);o.globalAlpha=1}),r=new Yt(new Ie(e,n),ls({map:s,roughness:.62,emissive:"#fff",emissiveMap:s,emissiveIntensity:.13}));r.position.set(qe.x,n/2,(qe.z0+qe.z1)/2),r.rotation.y=-ce/2,r.receiveShadow=!0,i.add(r),t.push(ye(1,n+.02,e+.2,qe.x+.53,n/2,r.position.z,"#5a3530"),ye(1.3,.2,e+.5,qe.x+.45,n+.1,r.position.z,"#e9ddcb"));for(let o=0;o<4;o++){let a=qe.z0+2+o*4;t.push(ye(.7,.05,.05,qe.x-.3,n+.42,a,"#23222e"),ye(.22,.14,.3,qe.x-.68,n+.38,a,"#23222e"))}}function Rb(i,t,e,n){let s=Ms(17),r=["#d8431f","#ef7a1a","#f6a821","#c32a22","#e85a1c","#ffc53a"],o=[],a=[],c=new Ze,l=new R,A=new xt;for(let[g,p,m,x]of n){let y=x?3.1:2.5;t.push(wn(.1*m,.17*m,y*m,g,y*m/2,p,"#4a352e",8));for(let v=0;v<5;v++){let w=v*1.26+s(),B=1.3*m,P=new Pn(.03*m,.07*m,B,5);P.translate(0,B/2,0),P.rotateZ(.75),P.rotateY(w),P.translate(g,(y-.35)*m,p),t.push(rr(P,"#4a352e"))}let b=[r[s()*6|0],r[s()*6|0]],T=[];for(let v=0;v<(x?9:6);v++){let w=s()*7,B=v?(.55+s()*.65)*m:0;T.push([Zl(w)*B*1.15,(y+.55+s()*1.1)*m,Kl(w)*B*1.15,(.75+s()*.45)*m])}let S=x?1100:420;for(let v=0;v<S;v++){let w=T[v%T.length];l.set(s()-.5,s()-.42,s()-.5).normalize();let B=w[3]*(.72+s()*.34);c.position.set(g+w[0]+l.x*B,w[1]+l.y*B*.85,p+w[2]+l.z*B),c.up.set(s()-.5,s()-.5,s()-.5).normalize(),l.x+=(s()-.5)*.9,l.y+=(s()-.5)*.9+.25,l.z+=(s()-.5)*.9,c.lookAt(c.position.x+l.x,c.position.y+l.y,c.position.z+l.z),c.scale.setScalar(m*(.26+s()*.18)),c.updateMatrix(),o.push(c.matrix.clone()),A.set(b[s()<.7?0:1]).offsetHSL((s()-.5)*.03,0,(s()-.5)*.12);let P=.55+.45*Mb(0,Sb(1,(c.position.y-y*m)/(2*m)));a.push([A.r*P,A.g*P,A.b*P])}}let h=Rn(64,64,g=>{g.clearRect(0,0,64,64),g.translate(32,32),Ur(g,31,"#fff")}),f=new io({map:h,alphaTest:.5,side:en});f.onBeforeCompile=g=>{g.uniforms.uT=e.time,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float w=uT*1.7+instanceMatrix[3][0]*2.+instanceMatrix[3][1]*3.;transformed.x+=sin(w)*.10*position.y;transformed.z+=cos(w*1.3)*.16*position.y;`)};let u=new vs(new Ie(1,1),f,o.length);o.forEach((g,p)=>{u.setMatrixAt(p,g),u.setColorAt(p,A.setRGB(...a[p]))}),u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1;let d=new na({depthPacking:iu,map:h,alphaTest:.5});return u.customDepthMaterial=d,i.add(u),u}function Ib(){let i=new pn,t=[];t.push(ye(2.3,.35,13,0,.45,0,"#1c1a22"),ye(2.42,1.05,13.2,0,1.12,0,"#c8241f"),ye(2.44,.12,13.22,0,1.7,0,"#f4f0e6"),ye(2.36,.95,13.1,0,2.2,0,"#1a1d2c"),ye(2.42,.35,13.2,0,2.82,0,"#f4f0e6"),ye(1.5,.25,8,0,3.1,0,"#8f8a92"),ye(.06,1.1,.06,0,3.75,1,"#23222e")),i.add(new Yt(Wi(t),ls({vertexColors:!0,roughness:.35,metalness:.1})));let e=Rn(1024,96,r=>{r.fillStyle="#10131f",r.fillRect(0,0,1024,96);let o=Ms(6);for(let a=0;a<10;a++)r.fillStyle="#ffe2a6",r.fillRect(8+a*102,8,86,80),o()<.6&&(r.fillStyle="#3a2a3a",r.beginPath(),r.arc(40+a*102+o()*20,56,13,0,7),r.fill(),r.fillRect(24+a*102,66,40,24))}),n=new xe({map:e,color:new xt(1.15,1.05,.95)});for(let r of[1,-1]){let o=new Yt(new Ie(12.6,.86),n);o.position.set(r*1.2,2.2,0),o.rotation.y=r*ce/2,i.add(o)}let s=Rn(256,64,r=>{r.fillStyle="#120d08",r.fillRect(0,0,256,64),r.fillStyle="#ffb02e",r.font="400 40px "+ya,r.textAlign="center",r.textBaseline="middle",r.fillText("6 KICKADEMY",128,34,240)});for(let r of[1,-1]){let o=new Yt(new Ie(1.7,.42),new xe({map:s}));o.position.set(0,2.62,r*6.62),o.rotation.y=r>0?0:ce,i.add(o);let a=new Yt(new Ie(2,.75),new xe({color:"#33405f"}));a.position.set(0,2,r*6.62),a.rotation.y=o.rotation.y,i.add(a);for(let c of[-.8,.8]){let l=new Yt(new xs(.13,12),new xe({color:new xt(3,2.8,2.2)}));l.position.set(c,.95,r*6.63),l.rotation.y=o.rotation.y,i.add(l)}}return i}function Db(){let i=[],t="#5b4a6e";i.push(wn(.8,3.6,52,-26,26,112,t,12),wn(5.6,4,2.2,-26,45,112,"#4d3f62",20),wn(5.9,5.6,1.6,-26,46.9,112,"#7a5a72",20),wn(3.2,5.4,2.2,-26,48.7,112,"#4d3f62",20),wn(.14,.7,20,-26,61,112,t,8));let s=new pn;s.add(new Yt(Wi(i),new xe({vertexColors:!0,fog:!1})));let r=new Yt(new Pn(5.95,5.95,.5,24,1,!0),new xe({color:new xt(2.4,.5,.4),fog:!1}));return r.position.set(-26,46.9,112),s.add(r),s}function rg(i){let t={time:{value:0},hype:{value:.1}},e=[],n=[],s=(I,X,st={})=>{let _t=new Yt(I,X);return _t.receiveShadow=st.rs!==!1,_t.castShadow=!!st.cs,i.add(_t),_t};i.add(y0());let r=w0();r.position.set(0,0,10),i.add(r),i.add(Db()),i.add(Tb());let o=Eb();o.receiveShadow=!0,i.add(o),s(new Ie(260,260).rotateX(-ce/2).translate(0,-.06,0),ls({color:"#2b2833",roughness:.95})),s(new Ie(9,150).rotateX(-ce/2).translate(-25.7,-.03,10),ls({color:"#3a3743",roughness:.7})),e.push(ye(.35,.16,56,-21,.04,-13.5,"#b9aea6"));for(let I of[-24.9,-26.4])n.push(ye(.08,.02,150,I,-.01,10,"#c9c4cc"));for(let I=0;I<24;I++)e.push(ye(.12,.01,2,-28.9,-.02,-60+I*6,"#e9dfc8"));let a=[{x:19.3,z:-36,ry:-ce/2,w:12.4,h:10,brick:"#8a4636",trim:"#e9ddcb",sign:["MAPLE BAKERY","#f4f0e6","#c3322a"],awning:"#c3322a",seed:2},{x:19.3,z:-7.4,ry:-ce/2,w:10.6,h:12.6,brick:"#6f3a3c",trim:"#d9c6b0",sign:["KICKADEMY SPORTS","#17315f","#ffc23a"],awning:"#17315f",stairs:1,seed:3},{x:19.3,z:4.4,ry:-ce/2,w:12.8,h:9.4,brick:"#a5673f",trim:"#efe2cd",sign:["NOODLE CORNER","#d9372f","#fff2d0"],awning:"#ffc23a",seed:5},{x:19.3,z:17,ry:-ce/2,w:12,h:14,brick:"#59424f",trim:"#cdb9b2",sign:["RECORDS","#1f8fb5","#ffffff"],seed:6},{x:13.2,z:-41,ry:0,w:12.6,h:11.4,brick:"#7b4a3a",trim:"#e9ddcb",sign:["CORNER STORE","#2f7a5a","#fff2d0"],awning:"#2f7a5a",seed:7},{x:.8,z:-41,ry:0,w:12.2,h:13.6,brick:"#93503a",trim:"#f1e4d0",sign:["JOLLOF & GRILL","#ffc23a","#5a2414"],awning:"#e8483f",stairs:1,seed:8},{x:-11.7,z:-41,ry:0,w:12.8,h:10.4,brick:"#5e4350",trim:"#d9c6b0",sign:["BIKE REPAIR","#f4f0e6","#17315f"],awning:"#1f8fb5",seed:9},{x:-31.6,z:-34,ry:ce/2,w:13,h:12.5,brick:"#83483a",trim:"#e9ddcb",sign:["LIBRARY","#23406f","#fff"],seed:10},{x:-31.6,z:-21,ry:ce/2,w:12.8,h:15.6,brick:"#6a4048",trim:"#d9c6b0",sign:["EMPANADA HOUSE","#e8483f","#fff2d0"],awning:"#ffc23a",stairs:1,seed:12},{x:-31.6,z:-8,ry:ce/2,w:13,h:10.6,brick:"#a0603d",trim:"#efe2cd",sign:["GAME CAFE","#7b4dff","#fff"],awning:"#23406f",seed:13},{x:-31.6,z:5,ry:ce/2,w:13,h:13.2,brick:"#72403a",trim:"#e9ddcb",sign:["BARBER","#c3322a","#fff"],seed:14},{x:-31.6,z:18,ry:ce/2,w:13,h:11,brick:"#5e4350",trim:"#cdb9b2",sign:["SAMOSA KING","#ff8a3d","#3a1a10"],awning:"#e8483f",seed:15}];for(let I of a)Pb(i,e,I);Bb(i,e);{let[I,X]=[-15.6,-34.2];e.push(ye(5.6,1.9,2.2,I,1.55,X,"#1f8fb5"),ye(5.62,.35,2.22,I,.85,X,"#f4f0e6"),ye(5.3,.12,2,I,2.56,X,"#f4f0e6"),ye(5.5,.4,2.1,I,.42,X,"#1c1a22"));for(let j of[-1.8,1.7])for(let bt of[-1,1]){let pe=new Pn(.38,.38,.24,16);pe.rotateX(ce/2),pe.translate(I+j,.38,X+bt*1.05),e.push(rr(pe,"#17151c"))}for(let j=0;j<10;j++){let bt=new Bi(.32,.05,1.1);bt.rotateX(.3),bt.translate(I-1.45+j*.32,2.42,X+1.55),e.push(rr(bt,j%2?"#f6efe2":"#e8483f"))}e.push(ye(3.2,.06,.4,I,1.35,X+1.28,"#e9ddcb"));let st=Rn(640,200,j=>{j.fillStyle="#ffdf9e",j.fillRect(0,0,640,200),j.fillStyle="#7a3a22",j.fillRect(0,120,640,80);for(let bt=0;bt<8;bt++)j.fillStyle=["#e8483f","#ffc23a","#2f7a5a"][bt%3],j.beginPath(),j.arc(40+bt*80,112,17,ce,0),j.fill();j.fillStyle="#c3322a",j.font="400 64px "+ya,j.textAlign="center",j.fillText("POUTINE",320,74)});s(new Ie(3.1,.95),new xe({map:st,color:new xt(1.1,1.05,1)}),{rs:!1}).position.set(I,1.86,X+1.115)}e.push(wn(1.75,1.8,.12,Mi[0],.44,Mi[1],"#a8703f",28),wn(1.45,1.5,.42,Mi[0],.21,Mi[1],"#cfc3b8",28),wn(1.2,1.2,.1,Mi[0],.5,Mi[1],"#3b2a24",24));for(let[I,X,st]of Jl.slice(1,8))e.push(wn(.55,.46,.62,I,.31,X,"#cfc3b8",12),wn(.47,.47,.06,I,.62,X,"#3b2a24",12));for(let[I,X,st,_t]of xd.slice(8)){let j=st>_t?0:ce/2;for(let bt=0;bt<3;bt++)e.push(ye(2.1,.05,.13,0,.46,-.16+bt*.16,"#a8703f").rotateY(j).translate(I,0,X));for(let bt=0;bt<2;bt++)e.push(ye(2.1,.12,.04,0,.66+bt*.18,-.3,"#a8703f").rotateY(j).translate(I,0,X));for(let bt of[-.85,.85])n.push(ye(.06,.46,.5,bt,.23,0,"#23222e").rotateY(j).translate(I,0,X))}e.push(wn(.3,.27,.95,-18.2,.48,-20,"#2f7a5a",12),wn(.3,.27,.95,16.9,.48,-12.4,"#2f7a5a",12),ye(.6,1.1,.55,17.4,.6,-30.6,"#c3322a"),wn(.14,.17,.6,-18.6,.3,-8,"#ffc23a",8));let c=Rb(i,e,t,[[Mi[0],Mi[1],1.5,1],...Jl.slice(1,8).map(([I,X],st)=>[I,X,.92+.12*(st%3),0]),[-20,-20,1.3,0],[-20,-1,1.35,0]]),l=[["#ffc23a","#17315f"],["#17315f","#ffffff"],["#d9372f","#ffffff"],["#1f8fb5","#ffffff"]],A=x0(["KICKADEMY","PITCH CREW","PLAY FAIR","THE CAGE"],l),h=ls({map:A,roughness:.42,emissive:"#fff",emissiveMap:A,emissiveIntensity:.3}),f=v0();f.wrapS=f.wrapT=xr;let u=(I,X)=>{let st=f.clone();return st.repeat.set(I*2.6,X*2.6),st.needsUpdate=!0,ls({map:st,transparent:!0,alphaTest:.02,opacity:.55,roughness:.5,metalness:.6,depthWrite:!1,side:en})},d=[],g=(I,X,st,_t,j)=>{let bt=s(new Ie(I,er),h);bt.position.set(X,er/2,st),bt.rotation.y=_t;let pe=s(new Ie(I,er),h);pe.position.set(X-Kl(_t)*.04,er/2,st-Zl(_t)*.04),pe.rotation.y=_t+ce;let kt=s(new Ie(I,3),u(I,3),{rs:!1});kt.position.set(X,er+1.5,st),kt.rotation.y=_t,kt.renderOrder=3,j&&d.push(bt,kt)};g(lt*2,Nt,0,-ce/2),g(lt*2,-Nt,0,ce/2);let p=Nt-be;for(let I of[1,-1])for(let X of[1,-1])g(p,X*(be+p/2),I*lt,I>0?ce:0,I<0);for(let I of[1,-1]){let X=s(new Ie(be*2,4-Te+.05),u(be*2,2),{rs:!1});X.position.set(0,Te+1.05,I*lt),X.renderOrder=3,I<0&&d.push(X)}for(let I of[-Nt-.06,Nt+.06]){for(let st=-lt;st<=lt+.01;st+=3)n.push(wn(.055,.055,4.15,I,2.07,st,"#39406b",8));let X=new Pn(.05,.05,lt*2,8);X.rotateX(ce/2),X.translate(I,4.12,0),n.push(rr(X,"#39406b"))}for(let I of[-lt-.08,lt+.08]){for(let st of[-Nt,-be-1.4,be+1.4,Nt])n.push(wn(.055,.055,4.15,st,2.07,I,"#39406b",8));let X=new Pn(.05,.05,Nt*2,8);X.rotateZ(ce/2),X.translate(0,4.12,I),n.push(rr(X,"#39406b"))}let m=b0(i,s),x=Jl.slice(8),y=[],b=[],T=[];for(let[I,X]of x){n.push(wn(.05,.09,5,I,2.5,X,"#23222e",8),wn(.16,.2,.3,I,.15,X,"#23222e",8));let st=new ki(.2,12,8);st.translate(I,5.1,X),T.push(st)}s(Wi(T),new xe({color:new xt(3.4,2.7,1.8)}),{rs:!1});let S=[[Nt+1.6,lt+1.6],[-Nt-1.6,lt+1.6],[Nt+1.6,-lt+3],[-Nt-1.6,-lt+3]],v=[];for(let[I,X]of S){n.push(wn(.09,.14,8,I,4,X,"#2a2f4f",8));let st=Math.atan2(-I,-X*.6);n.push(rr(new Bi(1.7,.9,.2).rotateX(.45).rotateY(st).translate(I,8.2,X),"#2a2f4f"));for(let _t=0;_t<3;_t++)for(let j=0;j<2;j++)v.push(new xs(.17,10).translate((_t-1)*.5,(j-.5)*.42,.12).rotateX(.45).rotateY(st).translate(I,8.2,X))}s(Wi(v),new xe({color:new xt(4,3.8,3.4)}),{rs:!1});let w=Rn(128,128,I=>{let X=I.createRadialGradient(64,64,0,64,64,64);X.addColorStop(0,"rgba(255,238,204,.75)"),X.addColorStop(.25,"rgba(255,214,160,.22)"),X.addColorStop(1,"rgba(255,200,140,0)"),I.fillStyle=X,I.fillRect(0,0,128,128)});for(let[I,X,st,_t]of[...x.map(j=>[j[0],5.1,j[1],3]),...S.map(j=>[j[0]*.98,8.2,j[1]*.98,5])]){let j=new wr(new Vs({map:w,blending:es,depthWrite:!1,fog:!1}));j.position.set(I,X,st),j.scale.setScalar(_t),i.add(j)}let B=(I,X,st)=>{let _t=[];for(let j=0;j<=20;j++){let bt=j/20,pe=new R(I[0]+(X[0]-I[0])*bt,I[1]+(X[1]-I[1])*bt-st*4*bt*(1-bt),I[2]+(X[2]-I[2])*bt);_t.push(pe),j%1===0&&y.push([pe.x,pe.y-.08,pe.z,j])}b.push(new ta(new eo(_t),20,.01,3))},P=[Mi[0],6.1,Mi[1]];for(let[I,X]of x)B([I,5,X],P,1);B([8.2,5,-10.8],[-8.2,5,-10.8],1),B([13.2,5,-31.8],[-13.4,5,-30.6],1.3);let F=s(Wi(b),new xe({color:"#10132a"}),{rs:!1}),N=new vs(new ki(.06,8,6),new xe({color:"#fff"}),y.length),G=new Gt,E=new xt;y.forEach((I,X)=>{N.setMatrixAt(X,G.makeTranslation(I[0],I[1],I[2])),N.setColorAt(X,E.set(["#ffd27a","#ffb35c","#fff0cf"][I[3]%3]).multiplyScalar(2.6))}),N.frustumCulled=!1,i.add(N);let O=Ms(31),H=[];for(let I=0;I<2;I++)for(let X of[-1,1])for(let st=0;st<13;st++)O()<.8&&H.push([X*(Nt+1.1+I*.9),.02+I*.35,-lt+1.5+st*1.25+(O()-.5)*.5,-X*ce/2]);for(let I=0;I<9;I++)H.push([-Nt+.7+I*1.2,.02,lt+1.1+(O()-.5)*.4,ce]);for(let I of[-1,1])e.push(ye(.9,.35,lt*2-1,I*(Nt+2),.175,.3,"#4a4553"));for(let[I,X,st]of[[-14.6,-32.2,ce],[-15.7,-32,ce],[-16.9,-31.7,ce*.9],[-15.9,-9.6,0],[-15,-9.7,.2],[16,-33.6,0],[17,-27.5,-2.4],[-27.5,-30,1.6],[-28.6,-17,1.6],[17.4,-1.5,-1.7],[17.2,2.2,-1.5]])H.push([I,0,X,st]);i.add(_0(t,H.length,H)),s(Wi(e),ls({vertexColors:!0,roughness:.78,envMapIntensity:.55}),{cs:!0}),s(Wi(n),ls({vertexColors:!0,roughness:.4,metalness:.65}),{cs:!0});let k=Ib();k.position.set(-25.6,0,-80),i.add(k);let J=new ro("#ffe2bd",2.7);J.castShadow=!0,J.shadow.mapSize.set(2048,2048),Object.assign(J.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:2,far:46}),J.shadow.normalBias=.03,J.shadow.bias=-4e-4,J.shadow.radius=3,i.add(J,J.target);let V=new ro("#ff8f5a",1.2);V.position.set(-11,4,11),i.add(V),i.add(new ia("#96a4ff","#5a4048",.95));let K=[];i.traverse(I=>{I.isInstancedMesh&&I.geometry.attributes.iP&&K.push([I,I.count])});let nt=-80,Mt=0,Wt=c.count;return{u:t,nets:m,key:J,near:d,tram:k,strings(I){F.visible=N.visible=I},share(I){for(let[X,st]of K)X.count=Math.round(st*I);c.count=Math.round(Wt*(.45+.55*I))},hitNet(I,X,st,_t){let j=m.find(bt=>bt.k===I);j.u.hit.value.set(X,st,I*1.15),j.u.amp.value=_t,j.u.ht.value=0},update(I,X){t.time.value+=I;for(let st of m)st.u.ht.value+=I;J.position.set(X.x+9,15,X.z-8),J.target.position.set(X.x,0,X.z),J.target.updateMatrixWorld(),Mt>0?Mt-=I:(nt+=I*7.5,nt>95&&(nt=-85,Mt=9)),k.position.z=nt}}}var{sin:Ln,cos:Ai,abs:wa,min:_n,max:ci,hypot:Ae,atan2:Nr,PI:Es,sign:_o,sqrt:Lb,exp:Hh}=Math,og=(i,t,e,n,s={})=>({id:i,x:t,z:e,vx:0,vz:0,yaw:n,ph:Math.random(),act:null,cool:0,lean:0,v:0,near:0,mx:0,mz:0,top:3,team:0,...s});function yd(i,t,e=0){let n=null;for(let[r,o,a,c,l]of xd){if(e>l)continue;let A=i.x-r,h=i.z-o,f=a+t-wa(A),u=c+t-wa(h);f>0&&u>0&&(f<u?(i.x+=(_o(A)||1)*f,n=[_o(A)||1,0]):(i.z+=(_o(h)||1)*u,n=[0,_o(h)||1]))}for(let[r,o,a,c]of Jl){if(e>c)continue;let l=i.x-r,A=i.z-o,h=Ae(l,A)||.01,f=a+t-h;f>0&&(i.x+=l/h*f,i.z+=A/h*f,n=[l/h,A/h])}let s=sg;return i.x<s.x0+t&&(i.x=s.x0+t,n=[1,0]),i.x>s.x1-t&&(i.x=s.x1-t,n=[-1,0]),i.z<s.z0+t&&(i.z=s.z0+t,n=[0,1]),i.z>s.z1-t&&(i.z=s.z1-t,n=[0,-1]),n}var Vh=[[3.5,-33.2,1.45],[9.6,-32.3,1],[14.2,-26.6,.2],[12.6,-18.6,-.35],[6.4,-14.6,-1.2],[-3.4,-13.6,-1.65],[-12.6,-11.6,-1.5],[-15.8,-19.6,Es-.1],[-13.6,-29.2,2.3],[-4.2,-31,1.75]].map(([i,t,e])=>({x:i,z:t,a:e})),Fb=[[11.9,-29.6],[-8.2,-12.6],[-15,-24.6]],Qh=[60,32,24],jl=[4,7,10],$l=[5,10,16],zb=[[0,1,.62],[-3.6,1.5,.55],[3.6,1.5,.55],[-5.6,.7,.5],[5.6,.7,.5],[-2.2,2.5,.5],[2.2,2.5,.5],[0,2.9,.45]],Wh=class{constructor(t=Math.random){this.rand=t,this.t=0,this.events=[],this.p=[og(1,0,-34.5,0)],this.hero=this.p[0],this.ball={x:0,y:Dt,z:-34,vx:0,vy:0,vz:0,curl:0,owner:this.hero,free:0,last:this.hero,target:null,shot:null},this.game=null,this.energy=1,this.lost=0,this.pw={shot:0,dribble:0,pass:0,speed:0}}say(t,e={}){this.events.push({type:t,...e})}busy(t){return t.act&&["strike","stumble"].includes(t.act.type)}add(t,e,n,s,r){let o=og(t,e,n,s,r);return this.p.push(o),o}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=ci(0,xi[e.style]-e.t),o=(e.style==="pass"?.4:.38)+_n(.5,r*rt(e.style==="pass"?2.6:1.9,_n(4,t.v||0),.35)),a=Ai(t.yaw),c=Ln(t.yaw);return[t.x+s*a+o*c,t.z-s*c+o*a]}flight(t,e,n,s){let r=this.ball,o=t[0]-r.x,a=t[2]-r.z,c=Ae(o,a)||1,l=(1+.18*this.pw.shot)*(e==="chip"?rt(8.5,11,n):e==="curl"?rt(12,16.5,n):rt(14,22,n)),A=c/l,h=e==="curl"?s*rt(5,8.5,n)*_n(1,c/7):0,f=a/c,u=-o/c;return{T:A,c:h,nx:f,nz:u,vx:o/A-f*h*A/2,vz:a/A-u*h*A/2,vy:(t[1]-Dt)/A+as*A/2,sp:l}}aimAt(t,e,n,s){return e[1]>1.15&&s<.55?"chip":wa(n)>.75&&s<.86?"curl":"laces"}path(t,e,n,s=22){let r=this.ball,o=this.aimAt(null,t,e,n),a=this.flight(t,o,n,_o(e)||1),c=[];for(let l=0;l<=s;l++){let A=a.T*l/s,h=a.c*A*A/2;c.push([r.x+a.vx*A+a.nx*h,ci(Dt*.7,Dt+a.vy*A-as*A*A/2),r.z+a.vz*A+a.nz*h])}return{style:o,pts:c}}shoot(t,e,n){let s=this.hero;if(this.ball.owner!==s||this.busy(s))return!1;let o=this.aimAt(s,t,e,n),a=Nr(t[0]-s.x,t[2]-s.z),c=_o(e)||1,l=o==="curl"?-c:(wa(Bn(s.yaw,a))>.5?-_o(Bn(s.yaw,a)):-1)||-1;return s.act={type:"strike",style:o,foot:l,pow:n,t:0,shot:{yaw:a,style:o,pow:n,P:t,side:c},face:a-l*(o==="curl"?.3:.16),hit:!1,h:an(t[1]/2)},!0}passTo(t,e){if(this.ball.owner!==t||this.busy(t))return!1;let n=e.x+e.vx*.4,s=e.z+e.vz*.4,r=Nr(n-t.x,s-t.z),o=Bn(t.yaw,r)>0?-1:1;return t.act={type:"strike",style:"pass",foot:o,pow:.4,t:0,pass:{q:e},face:r-o*.35,hit:!1,h:0},!0}skill(){let t=this.hero;if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=t.v>2.2&&this.rand()<.55;return t.act={type:e?"spin":"step",t:0,side:this.rand()<.5?1:-1,yaw0:t.yaw,len:e?.52:.42},t.safe=1+.45*this.pw.dribble,t.skillCool=1.4-.65*this.pw.dribble,t.burst=.7+.35*this.pw.dribble,this.say("skill",{p:t.id}),!0}strike(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.4,n.free=.08,n.curl=0,n.target=null,n.y=Dt,e.pass){let r=e.pass.q,o=Ae(r.x-n.x,r.z-n.z),a=rt(5.2,7,an(o/12))*(t===this.hero?1+.22*this.pw.pass:1),c=Lb(a*a+4*o),l=(c-a)/2+.02,A=r.x+r.vx*l*.8-n.x,h=r.z+r.vz*l*.8-n.z,f=Ae(A,h)||1;n.vx=A/f*c,n.vz=h/f*c,n.vy=0,n.target=r,n.passT=0,this.say("pass",{p:t.id});return}let s=this.flight(e.shot.P,e.style,e.pow,e.shot.side);n.vx=s.vx,n.vz=s.vz,n.vy=s.vy,n.cx=s.nx*s.c,n.cz=s.nz*s.c,n.curl=s.c,n.shot={P:e.shot.P,t:0,T:s.T},this.say("shot",{style:e.style,pow:e.pow,kmh:Math.round(s.sp*4.2)})}step(t,e){this.t+=t;let n=this.ball,s=this.hero;for(let r of this.p){r.cool=ci(0,r.cool-t),r.safe=ci(0,(r.safe||0)-t),r.skillCool=ci(0,(r.skillCool||0)-t),r.burst=ci(0,(r.burst||0)-t);let o=r.act;if(o)if(o.t+=t,o.type==="strike"){let a=xi[o.style];r.yaw+=Bn(r.yaw,o.face)*(1-Hh(-t*(o.t<a?17:2))),!o.hit&&n.owner!==r?r.act=null:(!o.hit&&o.t>=a&&(o.hit=!0,this.strike(r,o)),o.t>=uo[o.style]&&(r.act=null))}else(o.len&&o.t>=o.len||(o.type==="spin"||o.type==="step")&&n.owner!==r)&&(r.act=null)}if(s.act&&s.act.type==="cheer")s.mx=s.mz=0;else{s.mx=e.mx,s.mz=e.mz;let r=e.run&&this.energy>.02;this.energy=an(this.energy+t*(r&&s.v>2?-.3:.24)),s.top=(n.owner===s?5:5.6)*(1+.15*this.pw.speed)*(r?1.28:1)*(s.burst>0?1.15:1)*(e.aim?.4:1)}this.game?this.game.step(t):this.friends(t);for(let r of this.p)this.move(r,t);for(let r=0;r<this.p.length;r++)for(let o=r+1;o<this.p.length;o++){let a=this.p[r],c=this.p[o],l=c.x-a.x,A=c.z-a.z,h=Ae(l,A)||.01,f=.6-h;if(f>0){let u=c.fix?1:a.fix?0:.5;a.x-=l/h*f*u,a.z-=A/h*f*u,c.x+=l/h*f*(1-u),c.z+=A/h*f*(1-u)}}this.moveBall(t),this.take(t)}friends(t){for(let e of this.p)if(e.friend){let n=this.hero,s=this.ball,r=n.x-1.9*Ai(n.yaw)-1.5*Ln(n.yaw)-e.x,o=n.z+1.9*Ln(n.yaw)-1.5*Ai(n.yaw)-e.z,a=Ae(r,o);if(e.top=a>4?5.8:3.6,s.target===e||!s.owner&&s.last===n&&!s.shot&&Ae(s.x-e.x,s.z-e.z)<3){let c=s.x+s.vx*.3-e.x,l=s.z+s.vz*.3-e.z,A=Ae(c,l)||1;e.mx=c/A,e.mz=l/A,e.top=5}else{let c=a>.7?_n(1,a/1.6):0;e.mx=r/(a||1)*c,e.mz=o/(a||1)*c}s.owner===e&&!e.act&&(e.hold=(e.hold||0)+t)>.5&&(e.hold=0,this.passTo(e,n))}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=t.top,a=Ae(s,r);a>1&&(s/=a,r/=a);let c=14;if(t.fix&&(s=r=0),n){if(n.type==="strike"){let p=xi[n.style],m=n.style==="pass"?2.2:n.t<p?1.9:.9;s=Ln(n.face),r=Ai(n.face),o=m,c=18}else if(n.type==="stumble")o=1;else if(n.type==="cheer"||n.type==="talk")o=0;else if(n.type==="spin"||n.type==="step"){o=4.4;let p=Ai(n.yaw0),m=Ln(n.yaw0);a<.2&&(s=m,r=p),s+=p*n.side*.5,r-=m*n.side*.5;let x=Ae(s,r);s/=x,r/=x}}let l=s*o-t.vx,A=r*o-t.vz,h=Ae(l,A),f=c*e,u=t.vx,d=t.vz;if(h>f?(t.vx+=l/h*f,t.vz+=A/h*f):(t.vx=s*o,t.vz=r*o),t.x+=t.vx*e,t.z+=t.vz*e,!t.fix){let p=yd(t,.32);if(p){let m=t.vx*p[0]+t.vz*p[1];m<0&&(t.vx-=p[0]*m,t.vz-=p[1]*m)}}if(t.v=Ae(t.vx,t.vz),!n||n.type==="stumble"||n.type==="talk"){let p=t.look||(this.ball.owner!==t?this.ball:null),m=t.yaw;t.v>.5?m=Nr(t.vx,t.vz):p&&Ae(p.x-t.x,p.z-t.z)<(t.see||30)?m=Nr(p.x-t.x,p.z-t.z):t.home!==void 0&&(m=t.home),t.yaw+=Bn(t.yaw,m)*(1-Hh(-e*(t.fix?4:11)))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*Es*Ut(0,1,n.t/n.len));let g=((t.vx-u)*Ai(t.yaw)-(t.vz-d)*Ln(t.yaw))/ci(e,.001);t.lean=rt(t.lean,ci(-1,_n(1,g/13)),1-Hh(-e*8))}moveBall(t){let e=this.ball,n=e.owner;if(e.free=ci(0,e.free-t),n){let a,c,l=n.act,A=Ln(n.yaw),h=Ai(n.yaw);if(l&&l.type==="strike")[a,c]=this.spot(n,l);else{let d=an(n.v/5),g=l&&(l.type==="spin"||l.type==="step")?.37:.4+.1*d+.3*d*Ln(Es*((n.ph*2+.15)%1));a=n.x+A*g-Ai(n.yaw)*.09,c=n.z+h*g+Ln(n.yaw)*.09}let f=1-Hh(-t*(l&&l.type==="strike"?34:19)),u={x:rt(e.x,a,f),z:rt(e.z,c,f)};yd(u,Dt),e.vx=(u.x-e.x)/t,e.vz=(u.z-e.z)/t,e.vy=0,e.x=u.x,e.z=u.z,e.y=rt(e.y,Dt,f),this.lost=0;return}if(e.target){e.passT+=t;let a=e.target,c=Ae(e.vx,e.vz),l=Nr(e.vx,e.vz),A=ci(-2.4*t,_n(2.4*t,Bn(l,Nr(a.x-e.x,a.z-e.z))));e.passT>2.5||c<.5?e.target=null:(e.vx=Ln(l+A)*c,e.vz=Ai(l+A)*c)}let s=ci(1,Math.ceil(Ae(e.vx,e.vy,e.vz)*t/.08)),r=t/s;for(let a=0;a<s;a++){e.vy-=as*r,e.curl&&(e.vx+=e.cx*r,e.vz+=e.cz*r);let c=e.x;if(e.x+=e.vx*r,e.y+=e.vy*r,e.z+=e.vz*r,e.y<Dt&&(e.y=Dt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl=0),e.y<=Dt+.01){let A=Ae(e.vx,e.vz),h=ci(0,A-1.9*r)/(A||1);e.vx*=h,e.vz*=h}if(this.game&&this.game.ball&&this.game.ball(e))continue;let l=yd(e,Dt,e.y);if(l){let A=e.vx*l[0]+e.vz*l[1];A<0&&(A<-2&&this.say("wall",{v:-A,x:e.x,y:e.y,z:e.z}),e.vx-=1.62*A*l[0],e.vz-=1.62*A*l[1],e.curl=0,e.shot&&(e.shot=null))}}this.lost+=t;let o=this.hero;(this.lost>5||this.lost>1.3&&Ae(e.x-o.x,e.z-o.z)>17)&&!(this.game&&this.game.keepBall)&&(this.lost=0,e.owner=o,e.shot=null,e.target=null,e.x=o.x+Ln(o.yaw)*.4,e.z=o.z+Ai(o.yaw)*.4,e.y=Dt,this.say("back"))}take(t){let e=this.ball;if(e.owner||e.free>0||e.y>1.2)return;let n=null,s=.62;for(let r of this.p){if(r.fix||r.cool>0||this.busy(r)||r.act&&r.act.type==="cheer")continue;let o=Ae(e.x-r.x,e.z-r.z)-(e.target===r?.4:0)+(r.team===1?.22:0);o<s&&(s=o,n=r)}n&&(e.owner=n,e.last=n,e.target=null,e.shot=null,e.curl=0,n.hold=0,this.say("trap",{p:n.id}),this.game&&this.game.got&&this.game.got(n))}give(t,e,n,s){Object.assign(t,{x:e,z:n,yaw:s,vx:0,vz:0,v:0,act:null,cool:0})}start(t,e){let n=this.hero,s=this.ball;this.end();let r={gates:wd,aim:_d,pass:bd}[t];return this.game=new r(this),s.owner=n,s.shot=s.target=null,s.x=n.x+Ln(n.yaw)*.4,s.z=n.z+Ai(n.yaw)*.4,s.y=Dt,this.energy=1,this.game}end(){if(this.game){this.p=this.p.filter(e=>!e.game),this.game=null,this.hero.look=null;let t=this.ball;(t.owner&&t.owner.game||!t.owner)&&(t.owner=this.hero),t.target=t.shot=null}}},wd=class{constructor(t){this.kind="gates",this.r=t,this.t=0,this.n=0,this.over=!1,t.give(t.hero,-.6,-34.2,Es/2),this.guards=Fb.map(([e,n],s)=>t.add(20+s,e,n,Es,{game:!0,team:1,hx:e,hz:n}))}step(t){let e=this.r,n=e.hero,s=e.ball;if(this.wait>0||this.over){for(let A of this.guards)A.mx=A.mz=0;this.wait>0&&(this.wait-=t,n.mx=n.mz=0);return}this.t+=t;let r=Vh[this.n],o=Ln(r.a),a=Ai(r.a),c=(n.x-r.x)*o+(n.z-r.z)*a,l=wa((n.x-r.x)*a-(n.z-r.z)*o);s.owner===n&&c>-.1&&this.pre<=-.1&&l<1.35?(this.n++,e.say("gate",{n:this.n,x:r.x,z:r.z}),this.pre=-9,this.n>=Vh.length&&(this.over=!0,e.say("done",{score:this.t,stars:this.t<Qh[2]?3:this.t<Qh[1]?2:1}))):this.pre=c;for(let A of this.guards){let h=Ae(n.x-A.x,n.z-A.z),f=Ae(A.x-A.hx,A.z-A.hz),u=A.hx+Ln(this.t*1.6+A.id*2)*.9-A.x,d=A.hz-A.z;A.top=2.2,h<3.4&&!(A.wait>0)&&Ae(n.x-A.hx,n.z-A.hz)<4.4&&(u=n.x+n.vx*.15-A.x,d=n.z+n.vz*.15-A.z,A.top=3.3),A.wait=ci(0,(A.wait||0)-t);let g=Ae(u,d)||1,p=_n(1,g/.6);if(A.mx=u/g*p,A.mz=d/g*p,s.owner===n&&!(A.wait>0)&&Ae(s.x-A.x,s.z-A.z)<.62){if(n.safe>0)A.wait=2.4,A.act={type:"stumble",t:0,len:.75},e.say("beat");else if(!e.busy(n)){A.wait=1.8,s.owner=null,s.free=.35,s.last=A,n.cool=.5,n.act={type:"stumble",t:0,len:.6},A.act={type:"poke",t:0,foot:-1,len:.42};let m=Nr(n.x-A.x,n.z-A.z)+(e.rand()-.5)*1.6;s.vx=Ln(m)*4.6,s.vz=Ai(m)*4.6,s.vy=.6,e.say("stolen")}}s.owner===A&&(s.owner=null,A.cool=1.2,s.free=.2,s.vx=(n.x-s.x)*1.4,s.vz=(n.z-s.z)*1.4)}}},_d=class{constructor(t){this.kind="aim",this.r=t,this.balls=10,this.score=0,this.over=!1,this.keepBall=!0,this.live=[],this.t=0,this.streak=0,t.give(t.hero,8.8,-21,Es/2),this.next()}zone(){return{x:qe.x-.02,z:(qe.z0+qe.z1)/2}}next(){let t=10-this.balls,e=this.r.rand,n=t<3?[0,1,2]:t<6?[1,2,3,4]:[3,4,5,6,7],s=n[e()*n.length|0];s===this.last&&(s=n[(n.indexOf(s)+1)%n.length]),this.last=s;let[r,o,a]=zb[s];this.live=[{u:r,y:o,q:a,move:t>=5?1:0,t0:this.t,pts:t<6?1:2}],this.gone=0,this.fired=!1}pos(t){return{u:t.u+(t.move?Ln((this.t-t.t0)*1.5)*1.3:0),y:t.y}}step(t){this.t+=t;let e=this.r,n=e.hero,s=e.ball;if(n.x=ci(6.9,_n(10.2,n.x)),n.z=ci(-27.5,_n(-14.5,n.z)),n.look={x:qe.x,z:n.z},!this.over&&(s.owner||(this.fired=!0),this.fired&&(this.gone+=t,this.gone>1.25||this.scored&&this.gone>1))){if(this.scored||(this.streak=0,e.say("missed")),this.scored=!1,this.balls--,this.balls<=0){this.over=!0;let r=this.score;e.say("done",{score:r,stars:r>=jl[2]?3:r>=jl[1]?2:r>=jl[0]?1:0}),s.owner=n;return}s.owner=n,n.act=null,n.yaw=Es/2,n.vx=n.vz=0,s.x=n.x+.4,s.z=n.z,s.y=Dt,s.vx=s.vy=s.vz=0,s.shot=null,s.curl=0,s.free=0,this.next()}}ball(t){if(t.x>qe.x-Dt-.05&&t.vx>0&&!this.scored&&!this.over){let e=this.zone().z;for(let n of this.live){let s=this.pos(n);if(Ae(t.z-(e-s.u),t.y-s.y)<n.q+Dt*.9){let r=Ae(t.z-(e-s.u),t.y-s.y)<n.q*.45;this.scored=!0,this.streak++;let o=n.pts+(r?1:0);this.score+=o,this.live=[],this.gone=0,t.shot=null,this.r.say("hit",{n:o,bull:r,x:t.x,y:t.y,z:t.z,streak:this.streak})}}}return!1}got(){}},bd=class{constructor(t){this.kind="pass",this.r=t,this.t=0,this.clock=45,this.n=0,this.over=!1,this.keepBall=!0;let[e,n,s]=wo;t.give(t.hero,e,n-4.2,0),this.mates=[[e+4,n+2.4],[e-4,n+2.4]].map(([r,o],a)=>t.add(30+a,r,o,Es,{game:!0,mate:!0})),this.foes=[t.add(40,e,n+.6,Es,{game:!0,team:1})],this.lives=3}step(t){let e=this.r,n=e.hero,s=e.ball,[r,o,a]=wo,c=A=>{let h=A.x-r,f=A.z-o,u=Ae(h,f);u>a-.3&&(A.x=r+h/u*(a-.3),A.z=o+f/u*(a-.3))};for(let A of[n,...this.mates,...this.foes])c(A);if(this.over){for(let A of[...this.mates,...this.foes])A.mx=A.mz=0;return}if(this.wait>0){this.wait-=t;for(let A of[...this.mates,...this.foes])A.mx=A.mz=0;n.mx=n.mz=0;return}if(this.t+=t,this.clock-=t,this.clock<=0)return this.finish();this.n>=7&&this.foes.length<2&&(this.foes.push(e.add(41,r+1,o,0,{game:!0,team:1})),e.say("second"));let l=s.owner||s;for(let[A,h]of this.foes.entries()){let u=l.x+(l.vx||0)*.25,d=l.z+(l.vz||0)*.25,g=u,p=d;if(A){let y=this.mates.concat(n).filter(b=>b!==s.owner).sort((b,T)=>Ae(b.x-h.x,b.z-h.z)-Ae(T.x-h.x,T.z-h.z))[0];g=rt(l.x,y.x,.5),p=rt(l.z,y.z,.5)}let m=Ae(g-h.x,p-h.z)||1,x=_n(1,m/.7);if(h.mx=(g-h.x)/m*x,h.mz=(p-h.z)/m*x,h.top=_n(3.9,1.9+this.n*.11),s.owner&&s.owner!==h&&!e.busy(s.owner)&&h.cool<=0&&Ae(s.x-h.x,s.z-h.z)<.58)if(s.owner.safe>0)h.act={type:"stumble",t:0,len:.7},h.cool=1.2,e.say("beat");else return this.lose(h)}for(let[A,h]of this.mates.entries()){if(s.owner===h){h.mx=h.mz=0,h.hold+=t;let T=_n(...this.foes.map(S=>Ae(S.x-h.x,S.z-h.z)));if(!h.act&&(h.hold>1||h.hold>.35&&T<1.6)){let S=this.mates[1-A],v=B=>_n(...this.foes.map(P=>ag(h,B,P))),w=v(n)>.75||v(n)>=v(S)?n:S;e.passTo(h,w)}continue}if(s.target===h){let T=s.x+s.vx*.25-h.x,S=s.z+s.vz*.25-h.z,v=Ae(T,S)||1;h.mx=T/v*_n(1,v),h.mz=S/v*_n(1,v),h.top=4.4;continue}let f=this.foes[0],u=Nr(h.x-r,h.z-o),d=s.owner||n,g=u,p=-9;for(let T=-3;T<=3;T++){let S=u+T*.28,v={x:r+Ln(S)*4.7,z:o+Ai(S)*4.7},w=_n(1.6,ag(d,v,f))*1.5-wa(T)*.12+_n(3,Ae(v.x-d.x,v.z-d.z))*.35+_n(3,Ae(v.x-this.mates[1-A].x,v.z-this.mates[1-A].z))*.3;w>p&&(p=w,g=S)}let m=r+Ln(g)*4.7-h.x,x=o+Ai(g)*4.7-h.z,y=Ae(m,x)||1,b=_n(1,y/.8);h.mx=m/y*b,h.mz=x/y*b,h.top=3.3}!s.owner&&Ae(s.x-r,s.z-o)>a+.4&&this.lose(null)}got(t){if(!this.over){if(t.team===1)return this.lose(t);this.from&&this.from!==t&&(this.n++,this.r.say("passed",{n:this.n})),this.from=t}}lose(t){let e=this.r,n=e.ball;if(this.lives--,e.say("intercept",{lives:this.lives}),this.from=null,t&&(t.act={type:"poke",t:0,foot:-1,len:.42}),this.lives<=0)return this.finish();let[s,r]=wo;e.give(e.hero,s,r-4.4,0);for(let[o,a]of this.foes.entries())e.give(a,s+o,r+1.4,Es);n.owner=e.hero,n.target=null,n.vx=n.vz=0,n.x=s,n.z=r-4,this.wait=.9}finish(){this.over=!0;let t=this.n;this.r.say("done",{score:t,stars:t>=$l[2]?3:t>=$l[1]?2:t>=$l[0]?1:0})}},ag=(i,t,e)=>{let n=t.x-i.x,s=t.z-i.z,r=n*n+s*s||1,o=an(((e.x-i.x)*n+(e.z-i.z)*s)/r);return Ae(e.x-i.x-n*o,e.z-i.z-s*o)};var{abs:GE,sign:HE}=Math,Ub=new Set([1,3,5,7]),Xh=class extends Ph{constructor(t,e,n=1,s=3,r){super(t,e,n,r),this.to=s,this.clock=100;for(let o of this.p)o.out=!Ub.has(o.id);this.park()}park(){for(let t of this.p)t.out&&(t.x=60+t.id*3,t.z=60,t.vx=t.vz=t.v=0,t.act=null)}kickoff(t){super.kickoff(t),this.to&&this.park();let e=this.p[1],n=this.p[5];(t?e:n).x=0,(t?e:n).z=(t?-1:1)*4}move(t,e){t.out||super.move(t,e)}think(t,e){t.out||super.think(t,e)}pick(){return null}switchTo(){}celebrate(){super.celebrate(),this.park()}finish(){super.finish(),this.park()}step(t,e){super.step(t,e),this.park()}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=this.to||this.score[1]>=this.to?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}};var{ss:Nb,sat:Ld,mix:Rs,angle:rf}=Ol,{sin:He,cos:$n,abs:cr,min:bn,max:Mn,PI:Zn,hypot:Si,atan2:Gr,exp:jh,sign:tf}=Math,Ct=i=>document.querySelector(i),of=location.hash.includes("test"),Jt=D0,gg="kickademy.pitchCrew2."+(window.name||"me"),At={skin:1,hair:0,hairColor:0,kit:0,number:10,name:"",sound:!0,music:!0,stars:{},best:{},stick:[],crew:[],met:!1,seen:{},xp:0,coins:0,own:[],moved:null};try{let i=JSON.parse(localStorage.getItem("kickademy.street3v3."+(window.name||"me"))||localStorage.getItem("kickademy.street3v3.me")||"{}");for(let t of["skin","hair","hairColor","kit","number","name"])i[t]!==void 0&&(At[t]=i[t]);At={...At,...JSON.parse(localStorage.getItem(gg)||"{}")}}catch{}var hs=()=>{try{localStorage.setItem(gg,JSON.stringify(At))}catch{}};if(!At.moved){let i=null;try{i=JSON.parse(localStorage.getItem("kickademy.pitch.1."+(window.name&&window.name.startsWith("pitch/")?window.name:"unlinked")))}catch{}let t=e=>Number.isFinite(+e)?Math.max(0,Math.min(99999,Math.floor(+e))):0;At.moved=i?{xp:t(i.club&&i.club.xp),coins:t(i.bank)+20*(Array.isArray(i.own)?Math.min(60,i.own.length):0)}:{xp:0,coins:0},At.xp+=At.moved.xp,At.coins+=At.moved.coins,hs()}var Hr=null,Ps=null,sc="",vg="Menu";addEventListener("message",i=>{i.source!==parent||i.data!=="rush-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(Hr=i.ports[0],Hr.onmessage=t=>{let e=t.data;if(!(!e||typeof e!="object"))if(e.type==="points"){if(typeof e.text=="string"){sc=e.text;let n=Ct("#board");n&&(n.textContent=e.text)}}else e.status==="open"?cg():typeof e.status=="string"&&(Ps=e.status==="live"?e:e.status==="offline"&&Ps&&Ps.status==="live"?Ps:e,Pt==="title"&&Ma(),Ct("#marks")&&cg())},cc(vg))});var cc=i=>{vg=i;try{Hr&&Hr.postMessage({type:"where",place:i})}catch{}},xg=i=>{if(!Hr)return"";sc=Ps&&Ps.status==="practice"?"Practice copy: no board points.":"Saving board points\u2026";try{Hr.postMessage({type:"win",ref:i})}catch{}return`<p id="board" role="status">${sc}</p>`},yg=()=>At.xp+(Ps&&Number.isFinite(Ps.xp)?Ps.xp:0),wg=()=>1+Math.floor(yg()/50),kr=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],kb=["short","side","curly","flat","tail","none"];var Or=["#17100c","#3a2215","#7a4522","#c98a3a","#e8c56a","#b03a24","#2f6fe0"],Ac=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#ffffff",b:"#ff3d8b",shorts:"#ff3d8b",socks:"#ffffff",style:"hoops",ink:"#1b1f3a",outline:"#ffffff"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#c3322a",b:"#f4f0e6",shorts:"#17151d",socks:"#c3322a",style:"hoops",cost:60,n:"Maple"},{a:"#0b1f4d",b:"#19e0ff",shorts:"#0b1f4d",socks:"#19e0ff",style:"bolt",cost:120,n:"Night"},{a:"#17151d",b:"#ffc23a",shorts:"#17151d",socks:"#ffc23a",style:"stripes",ink:"#ffe9a8",cost:200,n:"Gold"}],Ob=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#f4f0e6","#19e0ff","#ffc23a"],Ar=kb[At.hair]==="tail"?"ruby":"kian",Gb=()=>({...ql(Ar).look,...Ac[At.kit],boots:Ob[At.kit],number:At.number,name:At.name||ql(Ar).name,band:Hb(),scale:1}),Hb=()=>ql(Ar).look.hair==="tail"?Ac[At.kit].b:null,Vb={a:"#17151d",b:"#ffc23a",shorts:"#17151d",socks:"#ffc23a",style:"bolt",ink:"#ffe9a8",boots:"#ffc23a"},Qb={a:"#8a93a6",b:"#f4f7fb",shorts:"#2f3646",socks:"#8a93a6",style:"half",boots:"#ff5a1f"},_g={a:"#1f8fb5",b:"#f4f0e6",shorts:"#17315f",socks:"#1f8fb5",style:"sash",boots:"#ffe600"},ui={maya:{id:2,name:"Coach Maya",x:-2.7,z:-32.6,yaw:2.4,look:{skin:kr[4],hair:"curly",hairColor:Or[0],girl:1,a:"#d9372f",b:"#ffffff",shorts:"#17151d",socks:"#17151d",style:"plain",boots:"#f4f7fb",number:"M",name:"Coach",scale:1.09}},mia:{id:3,name:"Mia",x:6.4,z:-35.6,yaw:0,ring:[6.4,-34.1],kind:"gates",look:{skin:kr[0],hair:"tail",hairColor:Or[5],girl:1,..._g,band:"#ffc23a",number:7,name:"Mia"}},omid:{id:4,name:"Omid",x:11.6,z:-12.4,yaw:Zn,ring:[10.4,-13.7],kind:"aim",look:{skin:kr[1],hair:"side",hairColor:Or[1],a:"#ff7a1a",b:"#fff2d0",shorts:"#2a1608",socks:"#ff7a1a",style:"hoops",boots:"#7b4dff",number:9,name:"Omid",scale:1.03}},lou:{id:5,name:"Lou",x:-10.6,z:-13.2,yaw:Zn,ring:[-9.4,-14.1],kind:"pass",look:{skin:kr[3],hair:"flat",hairColor:Or[0],a:"#2f7a5a",b:"#ffc23a",shorts:"#173d2d",socks:"#ffc23a",style:"chev",boots:"#ff2e88",number:8,name:"Lou"}},juno:{id:6,name:"Captain Juno",x:2,z:-10.4,yaw:Zn,ring:[0,-10.7],kind:"duel",look:{skin:kr[2],hair:"tail",hairColor:Or[0],girl:1,...Vb,band:"#ffc23a",number:10,name:"Juno",scale:1.05}}},Vr={gates:{t:"Street Slalom",by:"mia",how:"Dribble through ten gates. Defenders wait at three of them, so use SKILL to get past.",info:"Fast legs, close ball."},aim:{t:"Paint the Wall",by:"omid",how:"Ten balls. Hold SHOOT, slide to aim, let go. The middle of a target is worth more.",info:"Hit it where it hurts the paint."},pass:{t:"Keep It",by:"lou",how:"Point the stick at a friend and tap PASS. Do not let the chaser touch the ball.",info:"One touch, look up, move."},duel:{t:"The Cage: Juno",by:"juno",how:"One against one, with keepers. First to three goals.",info:"First to three."}},Wb={id:"juno",name:"Juno",stars:3,sp:.9,think:.52,tackle:.3,aim:.42,gk:.55,press:.8},rc=3,Fd=[[-17.9,-36.4],[17,-14.9],[-18,-12.2],[11.6,9.6],[-12.4,9.8],[2.6,-24.6]],oc=()=>["gates","aim","pass"].reduce((i,t)=>i+(At.stars[t]||0),0),Qr=()=>oc()>=rc,Ta=()=>At.crew.includes("juno");function Xb(i){if(i===An())return Gb();if(Pt==="duel"||Pt==="end"){if(i.id===5)return ui.juno.look;let e=i.team;return{skin:kr[e?1:4],hair:e?"short":"flat",hairColor:Or[0],a:e?"#c93a7b":"#22c7b8",b:"#10142e",shorts:"#10142e",socks:e?"#c93a7b":"#22c7b8",style:"plain",boots:"#f4f7fb",gloves:"#ffffff",sleeves:!0,number:1,name:""}}for(let e of Object.values(ui))if(e.id===i.id)return e.look;if(i.mate)return i.id===30?{...ui.mia.look,number:7}:{skin:kr[4],hair:"short",hairColor:Or[0],..._g,number:11,name:"Bo"};let t=i.id%3;return{skin:kr[[1,5,3][t]],hair:["side","flat","curly"][t],hairColor:Or[[1,0,2][t]],...Qb,number:[4,5,6][t],name:"Block"}}var Yb=Ct("#c"),Is=new Ah({canvas:Yb,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:of});Is.toneMapping=lo;Is.toneMappingExposure=1.12;Is.shadowMap.enabled=!0;Is.shadowMap.type=oo;var cn=new Zo;cn.fog=new ja("#8f5a70",42,150);var fi=new ii(50,1,.1,280),zd=[{pr:1.75,bloom:1},{pr:1.35,bloom:1},{pr:1.2,bloom:0},{pr:.95,bloom:0},{pr:.75,bloom:0}],Bs=of?0:(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4?2:0,or,jn,ar,hr,Wr,Pt="load",fs=!1,tc,Xi,As,Pd,ec,ic,Lt=null,te=null,Xe=null,lr=new Map;bi.scene=cn;Object.defineProperty(bi,"sim",{get:()=>Xe});var An=()=>Xe===te&&te?te.p[1]:Lt.hero;function qb(){let i=new Zo,t=new Yt(new ki(10,24,16),new Oe({side:mn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Rh+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.42,.28,.28),vec3(.24,.17,.20),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(t);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let o=new Yt(new Ie(2.2,1.1),new xe({color:new xt(13,11,8.5),side:en}));o.position.set(s,5.2,r),o.lookAt(0,0,0),i.add(o)}let e=new Aa(Is),n=e.fromScene(i,.02).texture;return e.dispose(),n}function ef(){let i=innerWidth,t=innerHeight,e=zd[Bs];if(Is.setPixelRatio(bn(devicePixelRatio||1,e.pr)),Is.setSize(i,t,!1),or&&(or.setPixelRatio(bn(devicePixelRatio||1,e.pr)),or.setSize(i,t)),fi.aspect=i/t,fi.updateProjectionMatrix(),jn){jn.share(Bs<2?1:Bs<4?.65:.4);let n=Bs<3?2048:1024;jn.key.shadow.mapSize.x!==n&&(jn.key.shadow.mapSize.set(n,n),jn.key.shadow.map&&(jn.key.shadow.map.dispose(),jn.key.shadow.map=null))}}var bg=()=>{zd[Bs].bloom&&or?or.render():Is.render(cn,fi)},Ge=()=>innerWidth/innerHeight<.8,Ud={},Mg=[],Mo,Sg=[];async function Jb(){let i=window.__data?Promise.resolve(window.__data()):fetch("../street-3v3/player.bin?v=2").then(o=>o.arrayBuffer()),[t]=await Promise.all([i,document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);p0(t),cn.environment=qb(),cn.environmentIntensity=.66,jn=rg(cn),ar=M0(Dt),cn.add(ar),hr=S0(),cn.add(hr),Wr=T0(),cn.add(Wr);let e=(o,a,c,l=1)=>{let A=new Yt(new no(o,a,40).rotateX(-Zn/2),new xe({color:c,transparent:!0,opacity:l,depthWrite:!1}));return A.renderOrder=2,A.visible=!1,cn.add(A),A};Pd=e(.36,.46,"#d6ff3a"),ec=e(.34,.42,"#ffffff",.8),ic=new Yt(new $o(.12,.2,4).rotateX(Zn),new xe({color:"#d6ff3a"})),ic.visible=!1,cn.add(ic),Xi=new vs(new ki(.05,10,8),new xe({color:"#fff",transparent:!0,opacity:.95}),23),Xi.frustumCulled=!1,Xi.visible=!1,cn.add(Xi),As=new pn;let n=new xe({color:"#ffd23f",side:en,transparent:!0,depthTest:!1});As.add(new Yt(new no(.21,.27,32),n),new Yt(new xs(.055,16),n)),As.visible=!1,As.children.forEach(o=>o.renderOrder=8),cn.add(As);let s=Rn(64,64,o=>{let a=o.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(12,6,24,.75)"),a.addColorStop(1,"rgba(12,6,24,0)"),o.fillStyle=a,o.fillRect(0,0,64,64)});tc=Array.from({length:30},()=>{let o=new Yt(new Ie(1,1).rotateX(-Zn/2),new xe({map:s,transparent:!0,depthWrite:!1}));return o.renderOrder=1,o.visible=!1,cn.add(o),o}),Kb();let r=new tn(4,4,{type:gn,samples:4});or=new ph(Is,r),or.addPass(new mh(cn,fi)),or.addPass(new ua(new yt(256,256),.34,.55,.92)),or.addPass(new gh),rd(At.sound),ad(At.music),Zb(),ef(),addEventListener("resize",ef),nM(),Eg(),Ct("#load").remove(),of||requestAnimationFrame(Bg)}var lg="Lilita One, Arial Black, sans-serif";function Kb(){let i=s=>new Oe({transparent:!0,depthWrite:!1,side:en,blending:es,uniforms:{c:{value:new xt(s)},t:jn.u.time},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float t;void main(){float a=pow(max(0.,1.-u.y),2.2)*(.40+.12*sin(t*3.+u.x*25.));gl_FragColor=vec4(c,a);}"});for(let[s,r]of Object.entries(ui))if(r.ring){let o=new pn,a=s==="juno"?"#ffc23a":"#3fd0ff";o.position.set(r.ring[0],0,r.ring[1]),o.add(new Yt(new Pn(.85,.85,1.7,32,1,!0).translate(0,.85,0),i(a)));let c=new Yt(new no(.74,.86,40).rotateX(-Zn/2).translate(0,.02,0),new xe({color:a,transparent:!0,depthWrite:!1}));c.renderOrder=2,o.add(c);let l=new wr(new Vs({map:null,transparent:!0,depthWrite:!1}));l.scale.set(2,.75,1),l.position.y=2.75,l.renderOrder=7,o.add(l),cn.add(o),Ud[s]={g:o,s:l,q:c}}let t=new $o(.13,.36,12).translate(0,.18,0),e=new cl(1.25,.045,8,32,Zn);for(let s of Vh){let r=new pn,o=new xe({color:"#ffc23a",transparent:!0});r.position.set(s.x,0,s.z),r.rotation.y=s.a;for(let c of[1,-1]){let l=new Yt(t,new Oi({color:"#ff5a1f",roughness:.6}));l.position.x=c*1.25,l.castShadow=!0,r.add(l)}let a=new Yt(e,o);a.position.y=.34,r.add(a),r.visible=!1,cn.add(r),Mg.push({g:r,m:o})}Mo=new Yt(new xs(1,40),new xe({map:Rn(256,256,s=>{[["#ffffff",126],["#e8483f",112],["#ffffff",84],["#e8483f",57],["#ffc23a",31]].forEach(([r,o])=>{s.fillStyle=r,s.beginPath(),s.arc(128,128,o,0,7),s.fill()})}),transparent:!0,color:new xt(1.35,1.35,1.35)})),Mo.rotation.y=-Zn/2,Mo.visible=!1,cn.add(Mo);let n=Rn(128,128,s=>{s.translate(64,64),s.fillStyle="#fff",s.beginPath();for(let r=0;r<10;r++){let o=r*Zn/5-Zn/2,a=r%2?27:60;s.lineTo($n(o)*a,He(o)*a)}s.fill(),s.fillStyle="#ffc23a",s.beginPath();for(let r=0;r<10;r++){let o=r*Zn/5-Zn/2,a=r%2?21:49;s.lineTo($n(o)*a,He(o)*a)}s.fill()});Fd.forEach(([s,r],o)=>{let a=new Yt(new Ie(.62,.62),new xe({map:n,transparent:!0,alphaTest:.3,side:en,color:new xt(1.5,1.4,1.1)}));a.position.set(s,.85,r),a.visible=!At.stick.includes(o),cn.add(a),Sg.push(a)}),af()}function af(){for(let[i,t]of Object.entries(Ud)){let e=ui[i].kind,n=At.stars[e]||0,s=e==="duel"&&!Qr(),r=Rn(512,192,o=>{if(o.fillStyle=s?"rgba(20,18,34,.86)":e==="duel"?"#ffc23a":"#17315f",o.beginPath(),o.roundRect(6,6,500,150,44),o.fill(),o.beginPath(),o.moveTo(226,154),o.lineTo(286,154),o.lineTo(256,186),o.fill(),o.fillStyle=e==="duel"&&!s?"#2b1c00":"#fff",o.textAlign="center",o.textBaseline="middle",o.font="400 60px "+lg,o.fillText(Vr[e].t,256,58,460),o.font="400 46px "+lg,s)o.fillText(`${oc()} / ${rc} stars`,256,118);else for(let a=0;a<3;a++)o.fillStyle=a<n?e==="duel"?"#c3322a":"#ffc23a":e==="duel"?"rgba(60,30,0,.25)":"rgba(255,255,255,.28)",o.fillText("\u2605",206+a*50,118)});t.s.material.map&&t.s.material.map.dispose(),t.s.material.map=r,t.s.material.needsUpdate=!0}}function Zb(){Lt=new Wh,Lt.pw=Yl(Ar),Xe=Lt;for(let[i,t]of Object.entries(ui))i==="juno"&&Ta()?Lt.add(t.id,2,-32,0,{friend:!0}):Lt.add(t.id,t.x,t.z,t.yaw,{fix:!0,home:t.yaw,see:7,look:Lt.hero})}function Ea(){let i=new Set;for(let t of Xe.p)if(!t.out&&(i.add(t),!lr.has(t))){let e=new Oh(Xb(t));e.pl.detail(Bs<2&&(t===An()||Pt==="duel")),Vi(e.pose,0,t.id,.1),lr.set(t,e)}for(let[t,e]of lr)i.has(t)||(e.dispose(),lr.delete(t))}function Md(){Lt.pw=Yl(Ar);let i=Lt.hero,t=lr.get(i);t&&(t.dispose(),lr.delete(i)),Ea()}var je={p:new R(0,3,-41),t:new R(0,1,-30),f:50,shake:0},Le=new R,sn=new R,Tg=new R,us=!0,Hn=0,$h=0;function _a(i,t){let e=us?1:1-jh(-i*(t.k||4.5));je.p.lerp(t.p,e),je.t.lerp(t.t,us?1:1-jh(-i*(t.kt||t.k||6))),je.f+=(t.f-je.f)*e,us=!1,je.shake*=jh(-i*7),fi.position.copy(je.p),je.shake>.002&&fi.position.add(Tg.set((Math.random()-.5)*je.shake,(Math.random()-.5)*je.shake,0)),fi.lookAt(je.t),cr(fi.fov-je.f)>.01&&(fi.fov=je.f,fi.updateProjectionMatrix())}var Nd=i=>(i.x=Mn(-20.6,bn(17.7,i.x)),i.z=Mn(-39.9,bn(13.6,i.z)),cr(i.x)<Nt+.5&&i.z>-lt-.6&&Pt!=="duel"&&(i.z=-lt-.6),i);function jb(i){let t=Lt.hero,e=Si(Fe.sx,Fe.sy);if($h=Mn(0,$h-i),!$h&&t.v>1&&e>.3){let a=rf(Hn,t.yaw);cr(a)<2.5&&(Hn+=a*(1-jh(-i*1.35*bn(1,cr(Fe.sx)/e*1.3+.12))))}let n=Lt.game;if(n&&n.kind==="pass"){let[a,c]=wo;return Le.set(Rs(a,t.x,.35),Ge()?10.5:7.6,c-(Ge()?9.4:10.2)+(t.z-c)*.2),sn.set(Rs(a,t.x,.3),.2,c+.6),Hn=0,{p:Le,t:sn,f:Ge()?58:37,k:5}}let r=Ge()?5.4:5,o=Ge()?3.1:2.35;return Le.set(t.x-He(Hn)*r+t.vx*.05,o,t.z-$n(Hn)*r+t.vz*.05),sn.set(t.x+He(Hn)*2.6,1.15,t.z+$n(Hn)*2.6),Nd(Le),{p:Le,t:sn,f:(Ge()?60:52)+(t.v>5.8?5:0),k:9}}function $b(){let i=An(),t=wt.yaw,e=He(t),n=$n(t),s=Ge(),r=wt.sideX,o=s?3.6:3.3;Le.set(i.x-e*o+n*r*.95,s?1.8:1.5,i.z-n*o-e*r*.95);let a=Pt==="duel"?.45:.5;return sn.set(Rs(i.x+e*3,wt.P[0],a),s?.7:.95,Rs(i.z+n*3,wt.P[2],a)),Pt!=="duel"&&Nd(Le),{p:Le,t:sn,f:s?58:46,k:9}}function tM(){let i=te.ball,t=An(),e=Rs(i.x,t.x,.35),n=Rs(i.z,t.z,.35)+i.vz*.1;return Ge()?(Le.set(e*.82,7,Mn(-lt-5.2,n-6.6)),sn.set(e*.8,.3,n+2.2),{p:Le,t:sn,f:58,k:4.2}):(Le.set(e*.6,5.2,Mn(-lt-4.6,n-7.6)),sn.set(e*.72,.4,n+2.4),{p:Le,t:sn,f:43,k:4.2})}var Fe={mx:0,mz:0,sx:0,sy:0,jx:0,jy:0,aim:!1,run:!1},hi={},wt={on:!1,t:0,dx:0,dy:0,base:0,P:[0,0,0],off:0,pow:.35,yaw:0,sideX:1},Sd=1,ba=null,So=()=>Xe.ball.owner===An(),Ds=()=>(Pt==="roam"||Pt==="game"||Pt==="duel")&&!fs&&!Ct("#say:not([hidden])");function eM(){let i=An();if(!(!Ds()||Xe.ball.owner!==i||Xe.busy(i)||Pt==="duel"&&te.phase!=="play"||Pt==="game"&&Lt.game.kind!=="aim")){if(wt.on=!0,wt.t=0,wt.dx=wt.dy=0,Pt==="duel"){let t=te.p[7];wt.base=(t.x>i.x*.25?-1:1)*1.05,wt.sideX=i.x>0?1:-1}else if(wt.base=0,wt.sideX=-1,Pt==="game"){let t=Lt.game.live[0];t&&(wt.base=(Lt.game.zone().z-Lt.game.pos(t).u-i.z)*.5)}kd()}}function kd(){let i=An();wt.pow=bn(1,.3+wt.t*.95);let t=Mn(.14,bn(4.6,.55-wt.dy/62));if(Pt==="duel"){let e=d0(wt.base,wt.dx),n=bn(2.7,t);cr(e)>be-.22&&cr(e)<be+.25&&(e=tf(e)*(be-.24)),n>Te-.24&&n<Te+.22&&(n=Te-.26),wt.P=[e,n,lt],wt.off=e-i.x,wt.yaw=Gr(e*.5-i.x,lt-i.z)}else if(Pt==="game"){let e=wt.base+wt.dx/44+tf(wt.dx)*Mn(0,cr(wt.dx)-20)**2/1100,n=Mn(qe.z0+.4,bn(qe.z1-.4,i.z+e)),s=Mn(.2,bn(3.9,.7-wt.dy/42));wt.P=[qe.x-.02,s,n],wt.off=i.z-n,wt.yaw=Zn/2}else{let e=wt.dx/40,n=[He(Hn),$n(Hn)];wt.P=[i.x+n[0]*13-n[1]*e,t,i.z+n[1]*13+n[0]*e],wt.off=-e,wt.yaw=Hn}}function nf(i=!0){if(!wt.on)return;let t=wt.t<.16;kd(),wt.on=!1,i&&(t&&(wt.pow=.78),Pt==="duel"?(t&&(wt.P=[tf(wt.base)*1.62,.35+Math.random()*.7,lt]),te.shoot(An(),wt.P[0],wt.P[1],wt.pow)):Lt.shoot(wt.P,wt.off,wt.pow))}function Bd(){Ds()&&(Pt==="duel"&&te.phase==="play"&&!So()?te.tackle(An(),Si(te.ball.x-An().x,te.ball.z-An().z)>1.4):eM())}function nc(i){if(!i){Fe.run=!1;return}if(Ds())if(Lt.game&&Pt==="game"&&Lt.game.kind==="pass"){let t=Lt.hero;if(!So())return;let e=null,n=9,s=Si(Fe.mx,Fe.mz)>.25?Gr(Fe.mx,Fe.mz):t.yaw;for(let r of Lt.game.mates){let o=cr(rf(s,Gr(r.x-t.x,r.z-t.z)));o<n&&(n=o,e=r)}Lt.passTo(t,e)}else if(Pt==="duel"){let t=An();!(t.skillCool>0)&&!(t.burst>0)&&(t.burst=1.1,t.skillCool=2.2,Jt.skill())}else Ta()&&Pt==="roam"&&So()&&An().v<1.2?Lt.passTo(Lt.hero,Lt.p.find(t=>t.friend)):Fe.run=!0}function Rd(){Ds()&&So()&&(wt.on&&(wt.on=!1),Xe.skill(An()))}function nM(){let i=Ct("#stick"),t=Ct("#knob"),e=Ct("#pad");for(let d of["pointerdown","pointerup","touchend","keydown"])addEventListener(d,()=>sd(),{passive:!0});e.addEventListener("pointerdown",d=>{ba===null&&(d.preventDefault(),ba=d.pointerId,e.setPointerCapture(ba),i.style.left=d.clientX+"px",i.style.top=d.clientY+"px",i.dataset.x=d.clientX,i.dataset.y=d.clientY,i.classList.add("on"))}),e.addEventListener("pointermove",d=>{if(d.pointerId!==ba)return;let g=d.clientX-i.dataset.x,p=d.clientY-i.dataset.y,m=Si(g,p),x=52;m>x&&(g*=x/m,p*=x/m),t.style.transform=`translate(${g}px,${p}px)`;let y=m<8?0:1;Fe.jx=g/x*y,Fe.jy=p/x*y});let n=d=>{d.pointerId===ba&&(ba=null,Fe.jx=Fe.jy=0,t.style.transform="",i.classList.remove("on"))};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);let s=Ct("#look"),r=null,o;s.addEventListener("pointerdown",d=>{r===null&&(r=d.pointerId,o=d.clientX,s.setPointerCapture(r))}),s.addEventListener("pointermove",d=>{d.pointerId===r&&(Hn-=(d.clientX-o)*.0065,o=d.clientX,$h=1.6)});let a=d=>{d.pointerId===r&&(r=null)};s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a);let c=Ct("#shoot"),l=null,A,h;c.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),c.setPointerCapture(d.pointerId),l=d.pointerId,A=d.clientX,h=d.clientY,Bd()}),c.addEventListener("pointermove",d=>{d.pointerId===l&&wt.on&&(wt.dx=d.clientX-A,wt.dy=d.clientY-h)});let f=d=>{d.pointerId===l&&(l=null,nf(d.type==="pointerup"))};c.addEventListener("pointerup",f),c.addEventListener("pointercancel",f);let u=Ct("#pass");u.addEventListener("pointerdown",d=>{d.preventDefault(),u.setPointerCapture(d.pointerId),nc(!0)});for(let d of["pointerup","pointercancel"])u.addEventListener(d,()=>nc(!1));Ct("#skill").addEventListener("pointerdown",d=>{d.preventDefault(),Rd()}),addEventListener("keydown",d=>{if(!d.repeat){if(hi[d.code]=1,!Ct("#say").hidden&&["Space","Enter"].includes(d.code))return d.preventDefault(),sf();["Space","KeyJ"].includes(d.code)&&Ds()&&(d.preventDefault(),Bd()),(d.code==="KeyK"||d.code==="ShiftLeft")&&nc(!0),d.code==="KeyL"&&Rd(),d.code==="KeyE"&&lc&&Gd(lc),(d.code==="Escape"||d.code==="KeyP")&&Sa(!fs)}}),addEventListener("keyup",d=>{hi[d.code]=0,["Space","KeyJ"].includes(d.code)&&nf(),(d.code==="KeyK"||d.code==="ShiftLeft")&&nc(!1)}),document.addEventListener("visibilitychange",()=>{R0(document.hidden),document.hidden&&Ds()&&Sa(!0)}),document.addEventListener("contextmenu",d=>d.preventDefault()),Ct("#pause").onclick=()=>Sa(!0),Ct("#say").onclick=sf}function iM(){let i=Fe.jx,t=Fe.jy;(hi.ArrowLeft||hi.KeyA)&&(i-=1),(hi.ArrowRight||hi.KeyD)&&(i+=1),(hi.ArrowUp||hi.KeyW)&&(t-=1),(hi.ArrowDown||hi.KeyS)&&(t+=1),wt.on&&(hi.ArrowLeft||hi.ArrowRight||hi.ArrowUp||hi.ArrowDown)&&(wt.dx+=i*3,wt.dy+=t*3);let e=Si(i,t);e>1&&(i/=e,t/=e),Fe.sx=i,Fe.sy=t;let n=Pt==="duel"?0:Hn;Fe.mx=-$n(n)*i-He(n)*t,Fe.mz=He(n)*i-$n(n)*t,Fe.aim=wt.on,Ds()||(Fe.mx=Fe.mz=0)}var Yi=null;function Od(i,t,e){let n=ui[i];Yi={who:i,lines:t.slice(),then:e,p:Xe.p.find(s=>s.id===n.id)},Ct("#say").hidden=!1,Ct("#say b").textContent=n.name,Ct("#btns").hidden=Ct("#stick").hidden=!0,wt.on=!1,AM(),sf(!0)}function sf(i){if(!Yi)return;i!==!0&&Jt.ui();let t=Yi.lines.shift();if(t===void 0){let e=Yi.then;Yi=null,Ct("#say").hidden=!0,Ct("#btns").hidden=Ct("#stick").hidden=!1,us=!1,e&&e();return}Ct("#say p").textContent=t}function sM(){let i=Yi.p,t=An(),e=Gr(t.x-i.x,t.z-i.z)+.42;return Le.set(i.x+He(e)*2.5,1.42,i.z+$n(e)*2.5),sn.set(i.x-(Ge()?0:$n(e)*.45),Ge()?1.05:1.18,i.z+(Ge()?0:He(e)*.45)),{p:Le,t:sn,f:Ge()?52:40,k:6}}var rM=()=>At.name||"champ";function Eg(){Pt="title",Lt.give(Lt.hero,0,-33.6,Zn),Object.assign(Lt.ball,{owner:Lt.hero,x:0,z:-34,y:Dt}),us=!0,Ca(""),qi(""),Ea(),ac=!1,Ma(),Dh("menu"),cc("Menu")}var ac=!1;function Ma(){let i=Ct("#menu");i.hidden=!1,i.innerHTML='<header><h1><small>KICKADEMY</small>PITCH <em>CREW</em></h1></header><div class="sp"></div>'+(ac?`<section class="room"><label>Your player</label>${ig(Ar,"../street-3v3/")}<label>Kit <em>${At.coins} coins</em></label><div class="sw">${Ac.map((t,e)=>{let n=t.cost&&!At.own.includes(e);return`<button data-k="kit" data-v="${e}" style="background:linear-gradient(115deg,${t.a} 55%,${t.b} 55%)" class="${At.kit===e?"on":""} ${n?"lock":""}" aria-label="${t.n||"Kit "+(e+1)}${n?", "+t.cost+" coins":""}">${n?t.cost:""}</button>`}).join("")}</div><div class="row"><button data-a="num" class="alt">Number ${At.number}</button><button data-a="done" class="big">DONE</button></div></section>`:`<section><p class="me"><b>Level ${wg()}</b>${yg()} XP \xB7 ${At.coins} coins</p><p class="chap"><b>Toronto</b><span>Win stars on the block. Beat Captain Juno. Build your crew.</span></p><div class="row"><button data-a="room" class="alt">${ql(Ar).name} \xB7 Lv ${Yl(Ar).level}</button><button data-a="play" class="big">${At.met?"KEEP PLAYING":"PLAY"}</button></div></section>`)}function Cg(){Ct("#menu").hidden=!0,qi(""),Pt="roam",Xe=Lt,fs=!1,Ca("roam"),Ea(),us=!1,Hn=Lt.hero.yaw,Dh("play"),af(),cc("The block"),At.met||Od("maya",[`Hey ${rM()}! Welcome to the new Pitch Crew.`,...At.moved&&(At.moved.xp||At.moved.coins)?[`I kept everything you earned before: ${At.moved.xp} XP and ${At.moved.coins} coins.`]:[],"Mia, Omid and Lou run the best street games in the city. Beat them and you win stars.",`Bring ${rc} stars to the cage and Captain Juno will play you.`],()=>{At.met=!0,hs(),Fn("EXPLORE","follow the arrow")})}var lc=null;function Gd(i){let t=ui[i],e=t.kind;if(e==="duel"&&!Qr())return;lf(null);let n=()=>e==="duel"?Vd():Hd(e);At.seen[e]?n():(At.seen[e]=1,hs(),Od(Ta()&&i==="juno"?"maya":i,e==="duel"?["So you are the one everybody is talking about.","My cage, my rules. First to three goals.","Show me what you have got!"]:[Vr[e].info,Vr[e].how],n))}function Hd(i){Pt="game",qi("");let t=Lt.start(i);Ca(i),Ea(),Hn=Lt.hero.yaw,us=!0,hr.clear(),t.wait=i==="aim"?0:1.1,Fn(Vr[i].t.toUpperCase(),i==="gates"?"Go!":i==="aim"?"Hold SHOOT, slide up to aim high":"Pass and move"),Jt.whistle(),Dh("play"),cc(Vr[i].t)}function Vd(){Pt="duel",te=new Xh(Wb,Math.random,1,3,Yl(Ar)),Xe=te,Ea(),Ca("duel"),qi(""),us=!0,hr.clear(),Cs=0,Ct("#n0").textContent=(At.name||"YOU").toUpperCase().slice(0,8),Ct("#n1").textContent="JUNO",Ct("#hud").style.setProperty("--h",Ac[At.kit].a),Ct("#hud").style.setProperty("--r","#ffc23a"),Fn("FIRST TO 3","Kick off!"),cc("The Cage")}function Pg(i,t,e){Lt.end(),te=null,Xe=Lt;let n=Lt.hero;i!==void 0&&Lt.give(n,i,t,e),n.act=null;let s=Lt.ball;Object.assign(s,{owner:n,x:n.x+He(n.yaw)*.4,z:n.z+$n(n.yaw)*.4,y:Dt,vx:0,vy:0,vz:0,curl:0,shot:null,target:null}),us=!0,hr.clear(),Cg()}var oM=i=>`<div class="stars">${[0,1,2].map(t=>`<i class="${t<i?"on":""}" style="--d:${t*.22}s">\u2605</i>`).join("")}</div>`;function aM(i){let t=Lt.game.kind,e=Qr(),n=At.stars[t]||0,s=i.score;At.stars[t]=Mn(n,i.stars);let r=Mn(0,i.stars-n),o=i.stars?r*25+10:0,a=r*15;At.xp+=o,At.coins+=a;let c=i.stars?`<p class="got">+${o} XP${a?` \xB7 +${a} coins`:""}</p>`+xg({gates:"slalom",aim:"wall",pass:"keep"}[t]):"",l=At.best[t]===void 0||(t==="gates"?s<At.best[t]:s>At.best[t]);l&&(At.best[t]=s),hs(),af();let A=Lt.hero;A.act={type:"cheer",kind:i.stars?"jump":"sad",t:0,len:99},i.stars?Jt.win():Jt.lose(),i.stars&&Wd(A.x,A.z);let h=d=>t==="gates"?d.toFixed(1)+" s":t==="aim"?d+" points":d+" passes",f={gates:i.stars<3?`${Qh[i.stars]} s for ${i.stars+1} stars`:"",aim:i.stars<3?`${jl[i.stars]} points for ${i.stars+1} star${i.stars?"s":""}`:"",pass:i.stars<3?`${$l[i.stars]} passes for ${i.stars+1} star${i.stars?"s":""}`:""}[t],u=!e&&Qr();Pt="end",Ca(""),setTimeout(()=>{Pt==="end"&&qi(`<h2>${i.stars===3?"Perfect!":i.stars?"Nice one!":"Nearly!"}</h2>${oM(i.stars)}<div class="fin">${h(s)}</div>${c.replace(/(<p id="board" role="status">)[^<]*/,(d,g)=>g+sc)}<p>${u?"Juno has opened the cage for you.":f?f+".":l?"New best.":"Best: "+h(At.best[t])+"."}</p><div class="row"><button data-a="again" data-g="${t}">Again</button><button class="big" data-a="block" data-g="${t}">Back to the block</button></div>`)},i.stars?1500:1100)}function lM(i){if(Pt="end",Ca(""),Cs=0,i){At.stars.duel=3;let t=!Ta();t&&At.crew.push("juno"),At.wins=(At.wins||0)+1;let e=t?100:25,n=t?50:5;At.xp+=e,At.coins+=n,hs();let s=`<p class="got">+${e} XP \xB7 +${n} coins</p>`+xg("juno");af(),Jt.win(),Wd(0,te.p[1].z),setTimeout(()=>{te&&qi(`<h2>${t?"Juno joins your crew!":"You win!"}</h2><div class="fin">${te.score[0]} \u2013 ${te.score[1]}</div><p>${t?"She walks with you now. Stand still and tap PASS to play a one-two.":"The cage is still yours."}</p>${s.replace(/(<p id="board" role="status">)[^<]*/,(r,o)=>o+sc)}<div class="row"><button data-a="again" data-g="duel">Again</button><button class="big" data-a="block" data-g="${t?"join":"duel"}">Back to the block</button></div>`)},1900)}else Jt.lose(),setTimeout(()=>{te&&qi(`<h2>So close!</h2><div class="fin">${te.score[0]} \u2013 ${te.score[1]}</div><p>Juno goes left a lot. Tackle just as she turns.</p><div class="row"><button data-a="block" data-g="duel">Back to the block</button><button class="big" data-a="again" data-g="duel">Again</button></div>`)},1500)}function Id(i){if(i==="join"){let r=Lt.p.findIndex(o=>o.id===6);r>=0&&Lt.p.splice(r,1),Lt.add(6,1.5,-12.4,Zn,{friend:!0})}let t=Object.values(ui).find(r=>r.kind===(i==="join"?"duel":i)),[e,n]=t.ring,s=Gr(Mi[0]-e,Mi[1]-n);Pg(e+He(s)*1.6,n+$n(s)*1.6,s),i==="join"?Od("juno",["Alright. Nobody has beaten me in there all year.","You need a striker for the next neighbourhood? You have got one."],()=>Fn("CREW 1","Juno")):Qr()&&!Ta()&&!At.told&&(At.told=1,hs(),Fn("THE CAGE IS OPEN","Juno is waiting"))}function Sa(i){i&&!Ds()||(fs=i,i?(wt.on=!1,qi(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><div class="row"><button data-a="mus">${At.music?"Music: on":"Music: off"}</button><button data-a="snd">${At.sound?"Sound: on":"Sound: off"}</button></div><button data-a="how">How to play</button>${Pt==="roam"?'<button data-a="menu">Main menu</button>':'<button data-a="quit">Leave this game</button>'}`)):qi(""))}function cg(){if(Pt!=="title"&&!fs){if(!Ds())return;fs=!0,wt.on=!1}let i=Ps,t=i&&i.rows||[],e=!i||i.status==="practice"?"Practice copy. Training XP starts with an approved player.":i.status==="denied"?"This family can\u2019t open the coach\u2019s grades right now.":i.status==="offline"?"No connection. The grades will show when you are back online.":t.length?"Each grade point from your coach adds 10 XP.":"No grades yet. They show up here after training.";qi(`<h2>Training XP</h2><div class="fin">${i&&i.xp||0} <small>+ ${At.xp} from games</small></div><p id="marks">${e}</p><ul class="marks"></ul><button class="big" data-a="${Pt==="title"?"shut":"go"}">OK</button>`);let n=Ct(".marks");for(let s of t.slice(0,24)){let r=document.createElement("li"),o=document.createElement("b");o.textContent=`${s.grade} / 5`,r.append(o,` ${s.label}`),n.append(r)}try{Hr&&Hr.postMessage("refresh")}catch{}}var cM=()=>qi('<h2>How to play</h2><ul><li><b>Move</b> Slide your left thumb.</li><li><b>Look</b> Slide on the right side to turn.</li><li><b>Shoot</b> Hold, slide to aim, let go.</li><li><b>Sprint</b> Hold it to run faster.</li><li><b>Skill</b> A trick that gets you past a defender.</li><li><b>Games</b> Walk into a glowing ring.</li></ul><button class="big" data-a="go">Got it</button>'),qi=i=>{let t=Ct("#sheet");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.hidden=!i};function Ca(i){document.body.dataset.ui=i,Ct("#hud").hidden=!i,Ct("#score").hidden=i!=="duel",Ct("#info").hidden=!["gates","aim","pass"].includes(i),Ct("#obj").hidden=i!=="roam",Ct("#chip").hidden=i!=="roam",lf(null),bo=""}function AM(){lf(null),Ct("#aim").hidden=!0,Xi.visible=As.visible=!1}var Ag;function Fn(i,t){let e=Ct("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}function lf(i){if(lc===i)return;lc=i;let t=Ct("#prompt");if(t.hidden=!i,!i)return;let e=ui[i].kind,n=e==="duel"&&!Qr(),s=At.stars[e]||0;t.innerHTML=`<span><b>${Vr[e].t}</b><i>${n?`Win ${rc-oc()} more star${rc-oc()>1?"s":""}`:[0,1,2].map(r=>`<u class="${r<s?"on":""}">\u2605</u>`).join("")}</i></span>${n?"":`<button data-go="${i}">PLAY</button>`}`,Jt.tick()}var bo="";function hM(i){let t=So(),e;if(Pt==="duel"){let n=Math.ceil(te.clock);e=["d",te.score,n,t,te.golden].join(),e!==bo&&(bo=e,Ct("#s0").textContent=te.score[0],Ct("#s1").textContent=te.score[1],Ct("#clk").textContent=te.golden?"GOLD":(n/60|0)+":"+String(n%60).padStart(2,"0"),Ct("#clk").classList.toggle("hot",n<=10),fg(t?"SHOOT":"TACKLE","SPRINT","SKILL"),Ct("#btns").classList.toggle("def",!t))}else if(Pt==="game"){let n=Lt.game;e=n.kind==="gates"?`<b>${n.t.toFixed(1)}</b><span>Gate ${bn(10,n.n+1)} / 10</span>`:n.kind==="aim"?`<b>${n.score}</b><span>${n.balls} ball${n.balls===1?"":"s"} left</span>`:`<b>${n.n}</b><span>${Math.ceil(Mn(0,n.clock))} s</span><i>${"\u25CF".repeat(Mn(0,n.lives))}</i>`,e!==bo&&(bo=e,Ct("#info").innerHTML=e)}else if(Pt==="roam"){let n=Lt.hero,s=null,r=1e9;for(let[a,c]of Object.entries(ui))if(c.ring){if(c.kind==="duel"?!Qr()||At.stars.duel:(At.stars[c.kind]||0)>0||Qr()&&!At.stars.duel)continue;let l=Si(c.ring[0]-n.x,c.ring[1]-n.z);l<r&&(r=l,s=a)}if(!s){let a=["gates","aim","pass"].filter(c=>(At.stars[c]||0)<3);for(let[c,l]of Object.entries(ui))if(a.includes(l.kind)){let A=Si(l.ring[0]-n.x,l.ring[1]-n.z);A<r&&(r=A,s=c)}}let o=Ct("#obj");if(o.hidden=!s||!!Yi,s){let a=ui[s],c=rf(Hn,Gr(a.ring[0]-n.x,a.ring[1]-n.z));Ct("#obj i").style.transform=`rotate(${-c}rad)`,e=Vr[a.kind].t+"|"+Math.round(r),e!==bo&&(bo=e,Ct("#obj span").innerHTML=`<b>${Vr[a.kind].t}</b>${Math.round(r)} m`)}Ct("#chip").textContent=`Lv ${wg()}   \u2605 ${oc()} / 9   Stickers ${At.stick.length} / ${Fd.length}`}if(Pt!=="duel"){let n=Pt==="game"&&Lt.game.kind;Ct("#btns").classList.remove("def"),fg("SHOOT",n==="pass"||Ta()&&Pt==="roam"&&An().v<1.2?"PASS":"SPRINT","SKILL"),Ct("#shoot").hidden=n==="gates"||n==="pass",Ct("#pass").hidden=n==="aim",Ct("#skill").hidden=n==="aim",Ct("#btns").classList.toggle("mid",n==="gates"||n==="pass"),Ct("#pass").style.setProperty("--cd",n==="pass"?0:1-Lt.energy)}else Ct("#shoot").hidden=Ct("#pass").hidden=Ct("#skill").hidden=!1,Ct("#btns").classList.remove("mid"),Ct("#pass").style.setProperty("--cd",0);Ct("#skill").style.setProperty("--cd",Ld((An().skillCool||0)/1.5))}var hg="";function fg(i,t,e){let n=i+t+e;n!==hg&&(hg=n,Ct("#shoot b").textContent=i,Ct("#pass b").textContent=t,Ct("#skill b").textContent=e)}var cs=.12,Cs=0,Qd=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"],Wd=(i,t)=>Wr.emit(0,0,0,130,()=>({x:i+(Math.random()-.5)*8,y:3+Math.random()*3,z:t+(Math.random()-.5)*6,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:Qd[Math.random()*6|0]})),ug=(i,t,e,n="#e8d6cf")=>Wr.emit(0,0,0,e,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:t+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n})),Dd=(i,t,e,n,s)=>Wr.emit(0,0,0,n,()=>({x:i,y:t,z:e,vx:(Math.random()-.5)*6,vy:(Math.random()-.3)*6,vz:(Math.random()-.5)*6,g:6,d:1.6,l:.6+Math.random()*.4,s:.12,w:9,q:1,c:s||Qd[Math.random()*6|0]}));function dg(){for(let i of Xe.events){let t=Xe.ball;switch(i.type){case"shot":Jt.kick(i.pow),je.shake=.05+.1*i.pow,cs=Mn(cs,.45),ug(t.x,t.z,8),hr.clear(),hr.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),Pt==="duel"&&Xe.p[i.p].team===0&&Fn(i.style==="curl"?"CURLER":i.style==="chip"?"CHIP":"POWER SHOT",i.kmh+" km/h");break;case"pass":case"throw":Jt.pass();break;case"trap":Jt.tap();break;case"bounce":Jt.bounce(i.v);break;case"wall":Jt.wall(bn(16,i.v));break;case"fence":Jt.fence(i.v);break;case"back":Jt.pass();break;case"whistle":Jt.whistle();break;case"skill":Jt.skill();{let e=An();Wr.emit(0,0,0,14,()=>({x:e.x,y:.2+Math.random()*.5,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:Qd[Math.random()*6|0]}))}break;case"beat":Fn("BEATEN!",""),Jt.ooh(),cs=.7;break;case"stolen":Jt.tackle(),Fn("LOST IT","use SKILL");break;case"gate":Jt.tick(),Jt.ui(),Dd(i.x,1,i.z,18,"#ffc23a");break;case"hit":Jt.net(),Jt.ooh(),je.shake=.1,cs=.9,Dd(i.x-.2,i.y,i.z,40),Fn(i.bull?"BULLSEYE!":"HIT!","+"+i.n);break;case"missed":Jt.tick();break;case"passed":i.n%5===0&&(Fn(i.n+" PASSES",""),Jt.clap(),cs=.7);break;case"second":Fn("SECOND CHASER",""),Jt.whistle();break;case"intercept":Jt.tackle(),Fn("LOST IT",i.lives?i.lives+" left":"");break;case"done":wt.on=!1,aM(i);break;case"post":Jt.post(),Jt.ooh(),je.shake=.12,Fn("POST!","");break;case"dive":Jt.dive();break;case"save":case"catch":Jt.save(),i.type==="save"&&(Jt.ooh(),Fn("SAVED!",""));break;case"miss":Jt.ooh();break;case"block":Jt.bounce(6);break;case"slide":Jt.tackle(),ug(Xe.p[i.p].x,Xe.p[i.p].z,12);break;case"tackle":case"steal":i.won!==!1&&(Jt.tackle(),Xe.p[i.p].team===0&&Fn("STOLEN!",""));break;case"ten":Jt.tick();break;case"golden":Jt.whistle(2),Fn("GOLDEN GOAL","next goal wins");break;case"goal":Jt.net(),Jt.goal(),cs=1,je.shake=.2,jn.hitNet(i.team?-1:1,t.x,t.y,.55),Wd(0,i.team?-lt+2:lt-2),wt.on=!1,Cs=0,Fn(i.team?"JUNO SCORES":"GOAL!",`${te.score[0]} \u2013 ${te.score[1]}`);break;case"end":Jt.whistle(3),lM(i.win);break}}Xe.events.length=0}var Td=new R,Ed=new R,Yh=new Ke,fM=new Gt,uM=new R,dM=new Ke;function pM(i){let t=Xe.ball;Td.copy(ar.position),ar.position.set(t.x,t.y,t.z);let e=t.x-Td.x,n=t.z-Td.z,s=Si(e,n);s>1e-5&&s<2&&(Ed.set(n/s,0,-e/s),Yh.setFromAxisAngle(Ed,s/Dt),ar.quaternion.premultiply(Yh)),t.curl&&(Yh.setFromAxisAngle(Ed.set(0,1,0),tf(t.curl)*i*26),ar.quaternion.premultiply(Yh));let r=Si(t.vx,t.vy,t.vz);hr.push(t.x,t.y,t.z,!t.owner&&r>9.5?Ld((r-9)/5):0)}function mM(i){let t=An(),e=Ds()&&!Yi;if(Pd.visible=ic.visible=e&&(Pt==="duel"||Pt==="game"&&Lt.game.kind==="pass"),Pd.position.set(t.x,.02,t.z),ic.position.set(t.x,1.98+.05*He(i*5),t.z),ec.visible=!1,Pt==="game"&&Lt.game.kind==="pass"&&So()){let o=Si(Fe.mx,Fe.mz)>.25?Gr(Fe.mx,Fe.mz):t.yaw,a=null,c=9;for(let l of Lt.game.mates){let A=cr(rf(o,Gr(l.x-t.x,l.z-t.z)));A<c&&(c=A,a=l)}ec.visible=!0,ec.position.set(a.x,.02,a.z),ec.scale.setScalar(1.3+.1*He(i*9))}if(Xi.visible=As.visible=wt.on&&wt.t>.1,Xi.visible){let o;Pt==="duel"?o=te.path(t,wt.P[0],wt.P[1],wt.pow):o=Lt.path(wt.P,wt.off,wt.pow);let a=o.style==="curl"?"#19e0ff":o.style==="chip"?"#b6ff2e":"#ffc02e";Xi.material.color.set(a),As.children[0].material.color.set(a),o.pts.forEach((c,l)=>{Xi.setMatrixAt(l,fM.compose(Tg.set(c[0],c[1],c[2]),dM,uM.setScalar(l?.55+.75*(1-l/22)+.18*He(i*11-l*.7):.001)))}),Xi.instanceMatrix.needsUpdate=!0,As.position.set(...wt.P),As.rotation.y=Pt==="duel"?0:wt.yaw,As.scale.setScalar(1+.1*He(i*8)),Ct("#how").innerHTML=`<b style="color:${a}">${o.style==="curl"?"INSIDE OF THE FOOT":o.style==="chip"?"UNDER THE BALL":"LACES"}</b>`,Ct("#pw i").style.width=wt.pow*100+"%"}Ct("#aim").hidden=!Xi.visible,Ct("#btns").classList.toggle("aiming",Xi.visible);for(let[o,a]of Object.entries(Ud)){let c=ui[o];a.g.visible=Pt==="roam"&&!Yi,a.s.position.y=2.75+.07*He(i*2+c.id);let l=Si(fi.position.x-c.ring[0],fi.position.z-c.ring[1]),A=Mn(1,bn(2.6,l/9));a.s.scale.set(2*A,.75*A,1),a.s.visible=lc!==o&&l>4.2,a.q.scale.setScalar(1+.05*He(i*4))}let n=Pt==="game"&&Lt.game.kind==="gates"?Lt.game:null;Mg.forEach((o,a)=>{if(o.g.visible=!!n&&a>=n.n&&a<n.n+3,o.g.visible){let c=a===n.n;o.m.color.set(c?"#ffc23a":"#9fd8ff").multiplyScalar(c?1.6+.4*He(i*9):.8),o.m.opacity=c?1:.35}});let s=Pt==="game"&&Lt.game.kind==="aim"?Lt.game:null,r=s&&s.live[0];if(Mo.visible=!!r,r){let o=s.pos(r);Mo.position.set(qe.x-.06,o.y,s.zone().z-o.u);let a=r.q*(1+.05*He(i*6))*Nb(0,.25,s.t-r.t0+.05);Mo.scale.set(a,a,1)}Sg.forEach((o,a)=>{o.visible&&(o.rotation.y=i*2,o.position.y=.85+.08*He(i*3+a),Pt==="roam"&&Si(o.position.x-t.x,o.position.z-t.z)<.95&&(o.visible=!1,At.stick.push(a),At.xp+=10,At.coins+=5,hs(),Jt.win(),Dd(o.position.x,1,o.position.z,40),Fn("STICKER!",`${At.stick.length} of ${Fd.length}`)))})}function gM(){let i=0,t=(e,n,s,r)=>{if(i>=tc.length)return;let o=tc[i++];o.visible=!0,o.position.set(e,.02,n),o.scale.set(r,1,r),o.material.opacity=Mn(0,1-s*1.6)};for(let e of lr.values()){let n=e.pl.group.position,s=e.pl.group.rotation.y,r=e.pose;if(!(Si(n.x-je.t.x,n.z-je.t.z)>22))for(let o of[D.L,D.R]){let a=r[o],c=r[o+2]+.03;t(n.x+a*$n(s)+c*He(s),n.z-a*He(s)+c*$n(s),r[o+1]-.085+r[D.ry],.42)}}for(t(ar.position.x,ar.position.z,(ar.position.y-Dt)*.35,.42);i<tc.length;i++)tc[i].visible=!1}var pg=0,qh=0,Jh=0;function Bg(i){requestAnimationFrame(Bg);let t=bn(.5,(i-pg)/1e3||.016),e=bn(.05,t);if(pg=i,!document.hidden&&(Rg(e),bg(),qh+=t,Jh++,Jh>=70||qh>1.6)){let n=qh/Jh;qh=Jh=0,n>.0265&&Bs<zd.length-1&&Pt!=="load"&&(Bs++,ef())}}var Kh=0,Zh=0,mg=0,Cd=0;function Rg(i){if(fs||Pt==="load")return;Zh+=i,iM();let t=An();wt.on&&(wt.t+=i,kd(),So()?wt.t>(Pt==="duel"?3:8)&&nf():wt.on=!1);let e=t.act&&t.act.type==="strike"&&t.act.shot?t.act:null,n=Pt==="duel"&&te.phase==="goal"?Cs<.7?.45:1:wt.on&&wt.t>.12?.16:e&&e.t<xi[e.style]+.05&&e.pow>.5?.55:1;Sd+=(n-Sd)*bn(1,i*16);let s=i*Sd;Kh+=s;let r=0;for(;Kh>=1/90&&r++<8;)Xe.step(1/90,Fe),Kh-=1/90;r>8&&(Kh=0),Ea();for(let c of Xe.p){let l=lr.get(c);l&&l.update(c,s)}if(pM(s),Xe.events.length&&dg(),!Xe)return;if(Pt==="duel"&&te.phase==="goal"&&(Cs+=i,Cs>.8&&!te.cele&&(te.cele=!0,te.celebrate()),Cs>2.9&&(te.cele=!1,Cs=0,us=!0,te.restart(),dg())),Pt==="title"){let c=Zh*.06+.35,l=Lt.hero;ac?(Le.set(l.x+(Ge()?0:1.35),1.25,l.z-(Ge()?5.4:4.4)),sn.set(l.x+(Ge()?0:1.35),Ge()?-.35:.78,l.z)):(Le.set(l.x+He(c)*.5+(Ge()?0:.9),1.15,l.z-4.3),sn.set(l.x+(Ge()?0:.9),Ge()?.6:1.15,l.z)),_a(i,{p:Le,t:sn,f:Ge()?50:36,k:3})}else if(Yi)_a(i,sM());else if(Pt==="end"){let c=t,l=c.yaw+.4+Zh*.15;Le.set(c.x+He(l)*3.7,1.45,c.z+$n(l)*3.7),te||Nd(Le),sn.set(c.x,Ge()?.75:.95,c.z),_a(i,{p:Le,t:sn,f:Ge()?58:40,k:4})}else if(Pt==="duel"&&te.phase==="goal"&&Cs>.8){let c=te.scorer,l=.6+Cs*.35;Le.set(c.x+He(c.yaw+l)*3.4,1.5,c.z+$n(c.yaw+l)*3.4),Le.x=Mn(-Nt+.4,bn(Nt-.4,Le.x)),Le.z=Mn(-lt+.5,bn(lt-.5,Le.z)),sn.set(c.x,.95,c.z),_a(i,{p:Le,t:sn,f:Ge()?56:40,k:5})}else wt.on&&wt.t>.12||e&&e.t<.6?_a(i,$b()):_a(i,Pt==="duel"?tM():Pt==="game"&&Lt.game.kind==="aim"?vM():jb(i));if(Pt==="roam"&&!Yi){let c=null;for(let[l,A]of Object.entries(ui))A.ring&&Si(A.ring[0]-t.x,A.ring[1]-t.z)<1.05&&(c=l);lf(c)}if(mM(Zh),gM(),hr.draw(fi),Cd-=i,Cd<0&&Bs<4){Cd=.22;let c=je.t;Wr.emit(0,0,0,1,()=>({x:c.x+(Math.random()-.5)*16,y:3.5+Math.random()*2.5,z:c.z+(Math.random()-.5)*16,vx:-.5+Math.random()*.3,vy:-.4,vz:(Math.random()-.5)*.6,g:.28,d:.25,l:5,s:.14,w:(Math.random()-.5)*4,q:1,c:["#ef7a1a","#d8431f","#f6a821"][Math.random()*3|0]}))}Wr.update(s),cs=Mn(Pt==="duel"?.14:.05,cs-i*.22),jn.u.hype.value+=(cs-jn.u.hype.value)*bn(1,i*6),I0(Pt==="duel"?cs:cs*.5),jn.update(i,{x:Rs(t.x,je.t.x,.5),z:Rs(t.z,je.t.z,.5)});let o=Pt!=="duel"&&!(Pt==="end"&&te)||fi.position.z>-lt+.1;for(let c of jn.near)c.visible=o;jn.strings(!(Lt.game&&Lt.game.kind==="pass"));let a=Math.floor(t.ph*2);a!==mg&&(mg=a,t.v>1.5&&Pt!=="title"&&Jt.step(Ld(t.v/5.5))),Pt!=="title"&&Pt!=="end"&&hM(i)}function vM(){let i=Lt.hero;return Le.set(i.x-(Ge()?6.2:5.2),Ge()?2.7:2.2,Rs(i.z,-21,.3)),sn.set(qe.x-3,1.7,Rs(i.z,-21,.55)),{p:Le,t:sn,f:Ge()?62:48,k:6}}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.a;if(sd(),(e||t.dataset.k||t.dataset.go)&&Jt.ui(),t.dataset.go)return Gd(t.dataset.go);if(t.dataset.hero){ng(t.dataset.hero),Jt.ui(),Md(),Ma();return}if(t.dataset.k){let n=+t.dataset.v,s=Ac[n];if(t.dataset.k==="kit"&&s.cost&&!At.own.includes(n)){if(At.coins<s.cost)return t.textContent=`+${s.cost-At.coins}`,t.classList.add("no"),Jt.lose();At.coins-=s.cost,At.own.push(n),Jt.win()}At[t.dataset.k]=n,hs(),Md(),Ma()}if(e==="play"&&Pg(0,-33.6,0),e==="room"&&(ac=!0,Ma()),e==="done"&&(ac=!1,Ma()),e==="num"&&(At.number=At.number%99+1,hs(),t.textContent="Number "+At.number,clearTimeout(Ag),Ag=setTimeout(Md,250)),e==="go"&&Sa(!1),e==="shut"&&qi(""),e==="how"&&cM(),e==="mus"&&(At.music=!At.music,hs(),ad(At.music),fs=!1,Sa(!0)),e==="snd"&&(At.sound=!At.sound,hs(),rd(At.sound),fs=!1,Sa(!0)),e==="again"){let n=t.dataset.g;Lt.end(),n==="duel"?Vd():Hd(n)}e==="block"&&Id(t.dataset.g),e==="quit"&&(fs=!1,Id(Pt==="duel"?"duel":Lt.game.kind)),e==="menu"&&(fs=!1,Eg())});Jb().catch(i=>{console.error(i),Ct("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});of&&(window.__g={scene:cn,cam:fi,S:At,C:je,inp:Fe,keys:hi,aim:wt,world:()=>jn,tick:Rg,draw:bg,go:Gd,leave:Id,startGame:Hd,startDuel:Vd,toBlock:Cg,nextLine:sf,shootDown:Bd,endAim:nf,midDown:nc,skillDown:Rd,setLv(i){Bs=i,ef()},info:Is.info,get cy(){return Hn},set cy(i){Hn=i},set snap(i){us=i},get mode(){return Pt},get roam(){return Lt},get duel(){return te},get cur(){return Xe},get talk(){return Yi},actors:lr});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
