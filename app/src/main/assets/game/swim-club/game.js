(()=>{var Ax=Object.defineProperty;var Ex=(i,e)=>{for(var t in e)Ax(i,t,{get:e[t],enumerable:!0})};var am=0,xf=1,om=2;var mr=1,lm=2,ga=3,Os=0,bn=1,Bn=2,gr=0,xa=1,yf=2,vf=3,_f=4,cm=5;var xr=100,hm=101,um=102,fm=103,dm=104,pm=200,mm=201,gm=202,xm=203,bf=204,Sf=205,ym=206,vm=207,_m=208,bm=209,Sm=210,Mm=211,wm=212,Tm=213,Am=214,ac=0,oc=1,lc=2,ea=3,cc=4,hc=5,uc=6,fc=7,Mf=0,Em=1,Rm=2,zi=0,wf=1,Tf=2,Af=3,Ef=4,Rf=5,Cf=6,zo=7,sf="attached",Cm="detached",If=300,yr=301,ya=302,Wc=303,Xc=304,ta=1e3,ki=1001,dc=1002,pn=1003,Im=1004;var Go=1005;var mn=1006,qc=1007;var ds=1008;var Cn=1009,Lf=1010,Pf=1011,va=1012,Yc=1013,wi=1014,$n=1015,Zn=1016,$c=1017,Zc=1018,vr=1020,Df=35902,Nf=35899,Ff=1021,Uf=1022,oi=1023,os=1026,ps=1027,Kc=1028,Jc=1029,Bs=1030,jc=1031;var Qc=1033,Vo=33776,Ho=33777,Wo=33778,Xo=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,ah=37496,oh=37488,lh=37489,qo=37490,ch=37491,hh=37808,uh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,yh=37816,vh=37817,_h=37818,bh=37819,Sh=37820,Mh=37821,wh=36492,Th=36494,Ah=36495,Eh=36283,Rh=36284,Yo=36285,Ch=36286;var oo=2300,pc=2301,sc=2302,rf=2303,af=2400,of=2401,lf=2402;var Lm=3200;var Ih=0,Pm=1,ms="",sn="srgb",lo="srgb-linear",co="linear",_t="srgb";var rc=7680;var Dm=519,Nm=512,Fm=513,Um=514,kf=515,km=516,Om=517,Of=518,Bf=519,Bm=35044,Lh=35048;var zf="300 es",ri=2e3,na=2001;function Rx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=ho("canvas");return i.style.display="block",i}var Sp={},ia=null;function Gf(...i){let e="THREE."+i.shift();ia?ia("log",e,...i):console.log(e,...i)}function Gm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Gm(i);let e="THREE."+i.shift();if(ia)ia("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Gm(i);let e="THREE."+i.shift();if(ia)ia("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ur(...i){let e=i.join(" ");e in Sp||(Sp[e]=!0,Ve(...i))}function Vm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hm={[ac]:ac,[lc]:uc,[cc]:cc,[ea]:hc,[oc]:oc,[uc]:lc,[fc]:fc,[hc]:ea},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Iu=Math.PI/180,mc=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Ix(i,e){return(i%e+e)%e}function Lu(i,e,t){return(1-t)*i+t*e}function Wm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lx(i,e){if(e.constructor===Float32Array)return i;let t=Vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Px(i,e){if(e.constructor===Float32Array)return i;let t=Vf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $f=class $f{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$f.prototype.isVector2=!0;var pe=$f,rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==d||h!==m){let g=c*u+l*d+h*m+f*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+y*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+y*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zf=class Zf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zf.prototype.isVector3=!0;var N=Zf,Pu=new N,Mp=new rn,Kf=class Kf{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],v=s[1],w=s[4],_=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*y+o*v+c*A,r[3]=a*g+o*w+c*T,r[6]=a*p+o*_+c*x,r[1]=l*y+h*v+f*A,r[4]=l*g+h*w+f*T,r[7]=l*p+h*_+f*x,r[2]=u*y+d*v+m*A,r[5]=u*g+d*w+m*T,r[8]=u*p+d*_+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(e,t)),this}rotate(e){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-e)),this}translate(e,t){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kf.prototype.isMatrix3=!0;var $e=Kf,Du=new $e,wp=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dx(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:e,whitePoint:n,transfer:co,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var pt=Dx();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=ho("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(as(t[n]/255)*255):t[n]=as(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nx=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nu(s[a].image)):r.push(Nu(s[a]))}else r=Nu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Fx=0,Fu=new N,Un=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=mn,a=ds,o=oi,c=Cn,l=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=_r(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fu).x}get height(){return this.source.getSize(Fu).y}get depth(){return this.source.getSize(Fu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==If)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=If;Un.DEFAULT_ANISOTROPY=1;var Jf=class Jf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(d+1)/2,A=(p+1)/2,T=(h+u)/4,x=(f+y)/4,M=(m+g)/4;return w>_&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=x/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jf.prototype.isVector4=!0;var ht=Jf,xc=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Hc=class Hc{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,y,g)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zr.setFromMatrixColumn(e,0).length(),r=1/zr.setFromMatrixColumn(e,1).length(),a=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u+y*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u-y*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,y=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ux,e,kx)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Rs.crossVectors(n,Hn),Rs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Rs.crossVectors(n,Hn)),Rs.normalize(),Pl.crossVectors(Hn,Rs),s[0]=Rs.x,s[4]=Pl.x,s[8]=Hn.x,s[1]=Rs.y,s[5]=Pl.y,s[9]=Hn.y,s[2]=Rs.z,s[6]=Pl.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],v=n[3],w=n[7],_=n[11],A=n[15],T=s[0],x=s[4],M=s[8],L=s[12],R=s[1],P=s[5],k=s[9],X=s[13],C=s[2],z=s[6],$=s[10],Y=s[14],O=s[3],U=s[7],G=s[11],V=s[15];return r[0]=a*T+o*R+c*C+l*O,r[4]=a*x+o*P+c*z+l*U,r[8]=a*M+o*k+c*$+l*G,r[12]=a*L+o*X+c*Y+l*V,r[1]=h*T+f*R+u*C+d*O,r[5]=h*x+f*P+u*z+d*U,r[9]=h*M+f*k+u*$+d*G,r[13]=h*L+f*X+u*Y+d*V,r[2]=m*T+y*R+g*C+p*O,r[6]=m*x+y*P+g*z+p*U,r[10]=m*M+y*k+g*$+p*G,r[14]=m*L+y*X+g*Y+p*V,r[3]=v*T+w*R+_*C+A*O,r[7]=v*x+w*P+_*z+A*U,r[11]=v*M+w*k+_*$+A*G,r[15]=v*L+w*X+_*Y+A*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],v=c*d-l*u,w=o*d-l*f,_=o*u-c*f,A=a*d-l*h,T=a*u-c*h,x=a*f-o*h;return t*(y*v-g*w+p*_)-n*(m*v-g*A+p*T)+s*(m*w-y*A+p*x)-r*(m*_-y*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=t*o-n*a,w=t*c-s*a,_=t*l-r*a,A=n*c-s*o,T=n*l-r*o,x=s*l-r*c,M=h*y-f*m,L=h*g-u*m,R=h*p-d*m,P=f*g-u*y,k=f*p-d*y,X=u*p-d*g,C=v*X-w*k+_*P+A*R-T*L+x*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return e[0]=(o*X-c*k+l*P)*z,e[1]=(s*k-n*X-r*P)*z,e[2]=(y*x-g*T+p*A)*z,e[3]=(u*T-f*x-d*A)*z,e[4]=(c*R-a*X-l*L)*z,e[5]=(t*X-s*R+r*L)*z,e[6]=(g*_-m*x-p*w)*z,e[7]=(h*x-u*_+d*w)*z,e[8]=(a*k-o*R+l*M)*z,e[9]=(n*R-t*k-r*M)*z,e[10]=(m*T-y*_+p*v)*z,e[11]=(f*_-h*T-d*v)*z,e[12]=(o*L-a*P-c*M)*z,e[13]=(t*P-n*L+s*M)*z,e[14]=(y*w-m*A-g*v)*z,e[15]=(h*A-f*w+u*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,y=a*h,g=a*f,p=o*f,v=c*l,w=c*h,_=c*f,A=n.x,T=n.y,x=n.z;return s[0]=(1-(y+p))*A,s[1]=(d+_)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+w)*x,s[9]=(g-v)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),c=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let l=1/a,h=1/o,f=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===ri)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===na)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===ri)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===na)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hc.prototype.isMatrix4=!0;var Ze=Hc,zr=new N,yi=new Ze,Ux=new N(0,0,0),kx=new N(1,1,1),Rs=new N,Pl=new N,Hn=new N,Ap=new Ze,Ep=new rn,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ox=0,Rp=new N,Gr=new rn,ts=new Ze,Dl=new N,Ja=new N,Bx=new N,zx=new rn,Cp=new N(1,0,0),Ip=new N(0,1,0),Lp=new N(0,0,1),Pp={type:"added"},Gx={type:"removed"},Vr={type:"childadded",child:null},Uu={type:"childremoved",child:null},gn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Si,n=new rn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new $e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Ip,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Ip,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Ja,Dl,this.up):ts.lookAt(Dl,Ja,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(ts),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gx),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,zx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new N(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Ix(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ku(a,r,e+1/3),this.g=ku(a,r,e),this.b=ku(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Xm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return pt.workingToColorSpace(Rn.copy(this),e),Math.round(ot(Rn.r*255,0,255))*65536+Math.round(ot(Rn.g*255,0,255))*256+Math.round(ot(Rn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=sn){pt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cs),this.setHSL(Cs.h+e,Cs.s+t,Cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cs),e.getHSL(Nl);let n=Lu(Cs.h,Nl.h,t),s=Lu(Cs.s,Nl.s,t),r=Lu(Cs.l,Nl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new We;We.NAMES=Xm;var ls=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new N,ns=new N,Ou=new N,is=new N,Hr=new N,Wr=new N,Dp=new N,Bu=new N,zu=new N,Gu=new N,Vu=new ht,Hu=new ht,Wu=new ht,Ds=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),ns.subVectors(n,t),Ou.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(ns),c=vi.dot(Ou),l=ns.dot(ns),h=ns.dot(Ou),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(a,is.y),c.addScaledVector(o,is.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vu.setScalar(0),Hu.setScalar(0),Wu.setScalar(0),Vu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vu,r.x),a.addScaledVector(Hu,r.y),a.addScaledVector(Wu,r.z),a}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),ns.subVectors(e,t),vi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),vi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hr.subVectors(s,n),Wr.subVectors(r,n),Bu.subVectors(e,n);let c=Hr.dot(Bu),l=Wr.dot(Bu);if(c<=0&&l<=0)return t.copy(n);zu.subVectors(e,s);let h=Hr.dot(zu),f=Wr.dot(zu);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hr,a);Gu.subVectors(e,r);let d=Hr.dot(Gu),m=Wr.dot(Gu);if(m>=0&&d<=m)return t.copy(r);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Wr,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Dp.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Dp,o);let p=1/(g+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Hr,a).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Ul.subVectors(this.max,ja),Xr.subVectors(e.a,ja),qr.subVectors(e.b,ja),Yr.subVectors(e.c,ja),Is.subVectors(qr,Xr),Ls.subVectors(Yr,qr),ar.subVectors(Xr,Yr);let t=[0,-Is.z,Is.y,0,-Ls.z,Ls.y,0,-ar.z,ar.y,Is.z,0,-Is.x,Ls.z,0,-Ls.x,ar.z,0,-ar.x,-Is.y,Is.x,0,-Ls.y,Ls.x,0,-ar.y,ar.x,0];return!Xu(t,Xr,qr,Yr,Ul)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,Xr,qr,Yr,Ul))?!1:(kl.crossVectors(Is,Ls),t=[kl.x,kl.y,kl.z],Xu(t,Xr,qr,Yr,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new N,new N,new N,new N,new N,new N,new N,new N],_i=new N,Fl=new Mi,Xr=new N,qr=new N,Yr=new N,Is=new N,Ls=new N,ar=new N,ja=new N,Ul=new N,kl=new N,or=new N;function Xu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),h=n.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var nn=new N,Ol=new pe,Hx=0,Tt=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bm,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Vf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Px(e,this.array)}};var po=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wx=new Mi,Qa=new N,qu=new N,Xn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(qu)),this.expandByPoint(Qa.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xx=0,si=new Ze,Yu=new gn,$r=new N,Wn=new Mi,eo=new Mi,dn=new N,Vt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?mo:po)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Wn.min,eo.min),Wn.expandByPoint(dn),dn.addVectors(Wn.max,eo.max),Wn.expandByPoint(dn)):(Wn.expandByPoint(eo.min),Wn.expandByPoint(eo.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&($r.fromBufferAttribute(e,l),dn.add($r)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,c[L]=new N;let h=new N,f=new N,u=new N,d=new pe,m=new pe,y=new pe,g=new N,p=new N;function v(L,R,P){l[L]=l[R]=l[P]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,P),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(k),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(k),o[L].add(g),o[R].add(g),o[P].add(g),c[L].add(p),c[R].add(p),c[P].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,R=w.length;L<R;++L){let P=w[L],k=P.start,X=P.count;for(let C=k,z=k+X;C<z;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new N,A=new N,T=new N,x=new N;function M(L){T.fromBufferAttribute(s,L),x.copy(T);let R=o[L];_.copy(R),_.sub(T.multiplyScalar(T.dot(R))).normalize(),A.crossVectors(x,R);let k=A.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,k)}for(let L=0,R=n.count;L<R;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new Tt(u,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $u=new N,qx=new N,Yx=new $e,bi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$u.subVectors(n,t).cross(qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yx.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$x=0,cs=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=xa,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=Sf,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new N,Zu=new N,Bl=new N,zl=new N,aa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zu.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(Zu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bl),o=zl.dot(this.direction),c=-zl.dot(Bl),l=zl.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zu).addScaledVector(Bl,u),d}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,_=Math.abs(c),A=Math.abs(l),T=Math.abs(h),x,M,L,R,P,k,X,C,z,$,Y,O;if(_>=A&&_>=T?(L=c,k=f,z=m,O=p,c>=0?(x=l,M=h,R=u,P=d,X=y,C=g,$=v,Y=w):(x=h,M=l,R=d,P=u,X=g,C=y,$=w,Y=v)):A>=T?(L=l,k=u,z=y,O=v,l>=0?(x=h,M=c,R=d,P=f,X=g,C=m,$=w,Y=p):(x=c,M=h,R=f,P=d,X=m,C=g,$=p,Y=w)):(L=h,k=d,z=g,O=w,h>=0?(x=c,M=l,R=f,P=u,X=m,C=y,$=p,Y=v):(x=l,M=c,R=u,P=f,X=y,C=m,$=v,Y=p)),L===0)return null;let U=x/L,G=M/L,V=1/L,le=R-U*k,De=P-G*k,j=X-U*z,ve=C-G*z,Re=$-U*O,Be=Y-G*O,we=Re*ve-Be*j,ze=le*Be-De*Re,Ut=j*De-ve*le;if(s){if(we<0||ze<0||Ut<0)return null}else if((we<0||ze<0||Ut<0)&&(we>0||ze>0||Ut>0))return null;let He=we+ze+Ut;if(He===0)return null;let rt=V*(we*k+ze*z+Ut*O);return(He>0?rt<0:rt>0)?null:this.at(rt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oa=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Np=new Ze,lr=new aa,Gl=new Xn,Fp=new N,Vl=new N,Hl=new N,Wl=new N,Ku=new N,Xl=new N,Up=new N,ql=new N,Rt=class extends gn{constructor(e=new Vt,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ku.fromBufferAttribute(f,e),a?Xl.addScaledVector(Ku,h):Xl.addScaledVector(Ku.sub(t),h))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Gl.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Gl,Fp)===null||lr.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Np.copy(r).invert(),lr.copy(e.ray).applyMatrix4(Np),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,A=w;_<A;_+=3){let T=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);s=Yl(this,p,e,n,l,h,f,T,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=o.getX(g),w=o.getX(g+1),_=o.getX(g+2);s=Yl(this,a,e,n,l,h,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,A=w;_<A;_+=3){let T=_,x=_+1,M=_+2;s=Yl(this,p,e,n,l,h,f,T,x,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=g,w=g+1,_=g+2;s=Yl(this,a,e,n,l,h,f,v,w,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zx(i,e,t,n,s,r,a,o){let c;if(e.side===bn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Os,o),c===null)return null;ql.copy(o),ql.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ql);return l<t.near||l>t.far?null:{distance:l,point:ql.clone(),object:i}}function Yl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Vl),i.getVertexPosition(c,Hl),i.getVertexPosition(l,Wl);let h=Zx(i,e,t,n,Vl,Hl,Wl,Up);if(h){let f=new N;Ds.getBarycoord(Up,Vl,Hl,Wl,f),s&&(h.uv=Ds.getInterpolatedAttribute(s,o,c,l,f,new pe)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,o,c,l,f,new pe)),a&&(h.normal=Ds.getInterpolatedAttribute(a,o,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ds.getNormal(Vl,Hl,Wl,u.normal),h.face=u,h.barycoord=f}return h}var to=new ht,kp=new ht,Op=new ht,Kx=new ht,Bp=new Ze,$l=new N,Ju=new Xn,zp=new Ze,ju=new aa,go=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$l),this.boundingSphere.expandByPoint($l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(s),e.ray.intersectsSphere(Ju)!==!1&&(zp.copy(s).invert(),ju.copy(e.ray).applyMatrix4(zp),!(this.boundingBox!==null&&ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kp.fromBufferAttribute(s.attributes.skinIndex,e),Op.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(to.copy(t),t.set(0,0,0,0)):(to.set(t.x,t.y,t.z,1),t.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Op.getComponent(r);if(a!==0){let o=kp.getComponent(r);Bp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Kx.copy(to).applyMatrix4(Bp),a)}}return t.isVector4&&(t.w=to.w),t.applyMatrix4(this.bindMatrixInverse)}},la=class extends gn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ca=class extends Un{constructor(e=null,t=1,n=1,s,r,a,o,c,l=pn,h=pn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new Ze,Jx=new Ze,xo=class i{constructor(e=[],t=[]){this.uuid=_r(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Jx;Gp.multiplyMatrices(o,t[r]),Gp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ca(t,e,e,oi,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new la),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},hs=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Ze,Vp=new Ze,Zl=[],Hp=new Mi,jx=new Ze,no=new Rt,io=new Xn,yo=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Hp.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),io.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),Vp.multiplyMatrices(n,Zr),no.matrixWorld=Vp,no.raycast(e,Zl);for(let a=0,o=Zl.length;a<o;a++){let c=Zl[a];c.instanceId=r,c.object=this,t.push(c)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Kc,$n));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new Xn,Qx=new pe(.5,.5),Kl=new N,Ns=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],w=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,p-m,A-v).normalize(),s[1].setComponents(l+a,d+h,p+m,A+v).normalize(),s[2].setComponents(l+o,d+f,p+y,A+w).normalize(),s[3].setComponents(l-o,d-f,p-y,A-w).normalize(),n)s[4].setComponents(c,u,g,_).normalize(),s[5].setComponents(l-c,d-u,p-g,A-_).normalize();else if(s[4].setComponents(l-c,d-u,p-g,A-_).normalize(),t===ri)s[5].setComponents(l+c,d+u,p+g,A+_).normalize();else if(t===na)s[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=Qx.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Kl.x=s.normal.x>0?e.max.x:e.min.x,Kl.y=s.normal.y>0?e.max.y:e.min.y,Kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wp=new Ze,vc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _c=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xp=new Ze,cf=new aa,Jl=new Xn,jl=new N,vo=class extends gn{constructor(e=new Vt,t=new _c){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jl.copy(n.boundingSphere),Jl.applyMatrix4(s),Jl.radius+=r,e.ray.intersectsSphere(Jl)===!1)return;Xp.copy(s).invert(),cf.copy(e.ray).applyMatrix4(Xp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,y=d;m<y;m++){let g=l.getX(m);jl.fromBufferAttribute(f,g),qp(jl,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,y=d;m<y;m++)jl.fromBufferAttribute(f,m),qp(jl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qp(i,e,t,n,s,r,a){let o=cf.distanceSqToPoint(i);if(o<t){let c=new N;cf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _o=class extends Un{constructor(e=[],t=yr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends Un{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Un{constructor(e,t,n=wi,s,r,a,o=pn,c=pn,l,h=os,f=1){if(h!==os&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bo=class extends us{constructor(e,t=wi,n=yr,s,r,a=pn,o=pn,c,l=os){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},So=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fs=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function m(y,g,p,v,w,_,A,T,x,M,L){let R=_/x,P=A/M,k=_/2,X=A/2,C=T/2,z=x+1,$=M+1,Y=0,O=0,U=new N;for(let G=0;G<$;G++){let V=G*P-X;for(let le=0;le<z;le++){let De=le*R-k;U[y]=De*v,U[g]=V*w,U[p]=C,l.push(U.x,U.y,U.z),U[y]=0,U[g]=0,U[p]=T>0?1:-1,h.push(U.x,U.y,U.z),f.push(le/x),f.push(1-G/M),Y+=1}}for(let G=0;G<M;G++)for(let V=0;V<x;V++){let le=u+V+z*G,De=u+V+z*(G+1),j=u+(V+1)+z*(G+1),ve=u+(V+1)+z*G;c.push(le,De,ve),c.push(De,j,ve),O+=6}o.addGroup(d,O,L),d+=O,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ha=class i extends Vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=n*2+r,y=s+1,g=new N,p=new N;for(let v=0;v<=m;v++){let w=0,_=0,A=0,T=0;if(v<=n){let L=v/n,R=L*Math.PI/2;_=-h-e*Math.cos(R),A=e*Math.sin(R),T=-e*Math.cos(R),w=L*f}else if(v<=n+r){let L=(v-n)/r;_=-h+L*t,A=e,T=0,w=f+L*u}else{let L=(v-n-r)/n,R=L*Math.PI/2;_=h+e*Math.sin(R),A=e*Math.cos(R),T=e*Math.sin(R),w=f+u+L*f}let x=Math.max(0,Math.min(1,w/d)),M=0;v===0?M=.5/s:v===m&&(M=-.5/s);for(let L=0;L<=s;L++){let R=L/s,P=R*Math.PI*2,k=Math.sin(P),X=Math.cos(P);p.x=-A*X,p.y=_,p.z=A*k,o.push(p.x,p.y,p.z),g.set(-A*X,T,A*k),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+M,x)}if(v>0){let L=(v-1)*y;for(let R=0;R<s;R++){let P=L+R,k=L+R+1,X=v*y+R,C=v*y+R+1;a.push(P,k,X),a.push(k,C,X)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mo=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fr=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],g=n/2,p=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function v(){let _=new N,A=new N,T=0,x=(t-e)/n;for(let M=0;M<=r;M++){let L=[],R=M/r,P=R*(t-e)+e;for(let k=0;k<=s;k++){let X=k/s,C=X*c+o,z=Math.sin(C),$=Math.cos(C);A.x=P*z,A.y=-R*n+g,A.z=P*$,f.push(A.x,A.y,A.z),_.set(z,x,$).normalize(),u.push(_.x,_.y,_.z),d.push(X,1-R),L.push(m++)}y.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let R=y[L][M],P=y[L+1][M],k=y[L+1][M+1],X=y[L][M+1];(e>0||L!==0)&&(h.push(R,P,X),T+=3),(t>0||L!==r-1)&&(h.push(P,k,X),T+=3)}l.addGroup(p,T,0),p+=T}function w(_){let A=m,T=new pe,x=new N,M=0,L=_===!0?e:t,R=_===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),m++;let P=m;for(let k=0;k<=s;k++){let C=k/s*c+o,z=Math.cos(C),$=Math.sin(C);x.x=L*$,x.y=g*R,x.z=L*z,f.push(x.x,x.y,x.z),u.push(0,R,0),T.x=z*.5+.5,T.y=$*.5*R+.5,d.push(T.x,T.y),m++}for(let k=0;k<s;k++){let X=A+k,C=P+k;_===!0?h.push(C,C+1,X):h.push(C+1,C,X),M+=3}l.addGroup(p,M,_===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bc=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new N,_=new N,A=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],w),d(t[T+1],_),d(t[T+2],A),c(w,_,A,v)}function c(v,w,_,A){let T=A+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let L=v.clone().lerp(_,M/T),R=w.clone().lerp(_,M/T),P=T-M;for(let k=0;k<=P;k++)k===0&&M===T?x[M][k]=L:x[M][k]=L.clone().lerp(R,k/P)}for(let M=0;M<T;M++)for(let L=0;L<2*(T-M)-1;L++){let R=Math.floor(L/2);L%2===0?(u(x[M][R+1]),u(x[M+1][R]),u(x[M][R])):(u(x[M][R+1]),u(x[M+1][R+1]),u(x[M+1][R]))}}function l(v){let w=new N;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let v=new N;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=g(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(_,1-A)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let w=a[v+0],_=a[v+2],A=a[v+4],T=Math.max(w,_,A),x=Math.min(w,_,A);T>.9&&x<.1&&(w<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,w){let _=v*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function m(){let v=new N,w=new N,_=new N,A=new N,T=new pe,x=new pe,M=new pe;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),A.copy(v).add(w).add(_).divideScalar(3);let P=g(A);y(T,R+0,v,P),y(x,R+2,w,P),y(M,R+4,_,P)}}function y(v,w,_,A){A<0&&v.x===1&&(a[w]=v.x-1),_.x===0&&_.z===0&&(a[w]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new Ze;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends ua{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yp=new N,$p=new N,Qu=new Hf,ef=new Hf,tf=new Hf,Mc=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:($p.subVectors(s[0],s[1]).add(s[0]),l=$p);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Qu.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,y,g),ef.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,y,g),tf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Qu.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ef.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),tf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Qu.calc(c),ef.calc(c),tf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function ey(i,e){let t=1-i;return t*t*e}function ty(i,e){return 2*(1-i)*i*e}function ny(i,e){return i*i*e}function ro(i,e,t,n){return ey(i,e)+ty(i,t)+ny(i,n)}function iy(i,e){let t=1-i;return t*t*t*e}function sy(i,e){let t=1-i;return 3*t*t*i*e}function ry(i,e){return 3*(1-i)*i*i*e}function ay(i,e){return i*i*i*e}function ao(i,e,t,n,s){return iy(i,e)+sy(i,t)+ry(i,n)+ay(i,s)}var wo=class extends qn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(e,s.x,r.x,a.x,o.x),ao(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends qn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ao(e,s.x,r.x,a.x,o.x),ao(e,s.y,r.y,a.y,o.y),ao(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends qn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends qn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(e,s.x,r.x,a.x),ro(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends qn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(e,s.x,r.x,a.x),ro(e,s.y,r.y,a.y),ro(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Zp(o,c.x,l.x,h.x,f.x),Zp(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},hf=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:Mc,CubicBezierCurve:wo,CubicBezierCurve3:wc,EllipseCurve:ua,LineCurve:To,LineCurve3:Tc,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Ac,SplineCurve:Eo}),Ec=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ro=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new To(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ao(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wo(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ua(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fa=class extends Ro{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ro().fromJSON(s))}return this}};function oy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=fy(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,f=c;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>f&&(f=m)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return Co(r,a,t,o,c,l,0),a}function qm(i,e,t,n,s){let r;if(s===My(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Kp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Kp(a/n|0,i[a],i[a+1],r);return r&&da(r,r.next)&&(Lo(r),r=r.next),r}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(da(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Co(i,e,t,n,s,r,a){if(!i)return;!a&&r&&xy(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?cy(i,n,s,r):ly(i)){e.push(c.i,i.i,l.i),Lo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=hy(dr(i),e),Co(i,e,t,n,s,r,2)):a===2&&uy(i,e,t,n,s,r):Co(dr(i),e,t,n,s,r,1);break}}}function ly(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&so(s,o,r,c,a,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,c,l),m=Math.min(h,f,u),y=Math.max(o,c,l),g=Math.max(h,f,u),p=uf(d,m,e,t,n),v=uf(y,g,e,t,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=v;){if(w.x>=d&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&so(o,h,c,f,l,u,w.x,w.y)&&Gt(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&so(o,h,c,f,l,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&so(o,h,c,f,l,u,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&so(o,h,c,f,l,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!da(n,s)&&$m(n,t,t.next,s)&&Io(n,s)&&Io(s,n)&&(e.push(n.i,t.i,s.i),Lo(t),Lo(t.next),t=i=s),t=t.next}while(t!==i);return dr(t)}function uy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_y(a,o)){let c=Zm(a,o);a=dr(a,a.next),c=dr(c,c.next),Co(a,e,t,n,s,r,0),Co(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fy(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=qm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(vy(l))}s.sort(dy);for(let r=0;r<s.length;r++)t=py(s[r],t);return t}function dy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function py(i,e){let t=my(i,e);if(!t)return e;let n=Zm(t,i);return dr(n,n.next),dr(t,t.next)}function my(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(da(i,t))return t;do{if(da(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ym(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Io(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&gy(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function gy(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function xy(i,e,t,n){let s=i;do s.z===0&&(s.z=uf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yy(s)}function yy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function uf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ym(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function so(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ym(i,e,t,n,s,r,a,o)}function _y(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!by(i,e)&&(Io(i,e)&&Io(e,i)&&Sy(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||da(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function da(i,e){return i.x===e.x&&i.y===e.y}function $m(i,e,t,n){let s=ec(Gt(i,e,t)),r=ec(Gt(i,e,n)),a=ec(Gt(t,n,i)),o=ec(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ql(i,t,e)||r===0&&Ql(i,n,e)||a===0&&Ql(t,i,n)||o===0&&Ql(t,e,n))}function Ql(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ec(i){return i>0?1:i<0?-1:0}function by(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$m(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Io(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Sy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zm(i,e){let t=ff(i.i,i.x,i.y),n=ff(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kp(i,e,t,n){let s=ff(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ff(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function My(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var df=class{static triangulate(e,t,n=2){return oy(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jp(e),jp(n,e);let a=e.length;t.forEach(Jp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,jp(n,t[c]);let o=df.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Jp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Po=class i extends Vt{constructor(e=new fa([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:wy,w,_=!1,A,T,x,M;if(p){w=p.getSpacedPoints(h),_=!0,u=!1;let re=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,re),T=new N,x=new N,M=new N}u||(g=0,d=0,m=0,y=0);let L=o.extractPoints(l),R=L.shape,P=L.holes;if(!hr.isClockWise(R)){R=R.reverse();for(let re=0,me=P.length;re<me;re++){let ue=P[re];hr.isClockWise(ue)&&(P[re]=ue.reverse())}}function X(re){let ue=10000000000000001e-36,Ce=re[0];for(let Me=1;Me<=re.length;Me++){let Qe=Me%re.length,Fe=re[Qe],ct=Fe.x-Ce.x,ut=Fe.y-Ce.y,xt=ct*ct+ut*ut,F=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ce.x),Math.abs(Ce.y)),en=ue*F*F;if(xt<=en){re.splice(Qe,1),Me--;continue}Ce=Fe}}X(R),P.forEach(X);let C=P.length,z=R;for(let re=0;re<C;re++){let me=P[re];R=R.concat(me)}function $(re,me,ue){return me||Xe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(me,ue)}let Y=R.length;function O(re,me,ue){let Ce,Me,Qe,Fe=re.x-me.x,ct=re.y-me.y,ut=ue.x-re.x,xt=ue.y-re.y,F=Fe*Fe+ct*ct,en=Fe*xt-ct*ut;if(Math.abs(en)>Number.EPSILON){let at=Math.sqrt(F),It=Math.sqrt(ut*ut+xt*xt),_e=me.x-ct/at,Wt=me.y+Fe/at,Ge=ue.x-xt/It,Ye=ue.y+ut/It,E=((Ge-_e)*xt-(Ye-Wt)*ut)/(Fe*xt-ct*ut);Ce=_e+Fe*E-re.x,Me=Wt+ct*E-re.y;let b=Ce*Ce+Me*Me;if(b<=2)return new pe(Ce,Me);Qe=Math.sqrt(b/2)}else{let at=!1;Fe>Number.EPSILON?ut>Number.EPSILON&&(at=!0):Fe<-Number.EPSILON?ut<-Number.EPSILON&&(at=!0):Math.sign(ct)===Math.sign(xt)&&(at=!0),at?(Ce=-ct,Me=Fe,Qe=Math.sqrt(F)):(Ce=Fe,Me=ct,Qe=Math.sqrt(F/2))}return new pe(Ce/Qe,Me/Qe)}let U=[];for(let re=0,me=z.length,ue=me-1,Ce=re+1;re<me;re++,ue++,Ce++)ue===me&&(ue=0),Ce===me&&(Ce=0),U[re]=O(z[re],z[ue],z[Ce]);let G=[],V,le=U.concat();for(let re=0,me=C;re<me;re++){let ue=P[re];V=[];for(let Ce=0,Me=ue.length,Qe=Me-1,Fe=Ce+1;Ce<Me;Ce++,Qe++,Fe++)Qe===Me&&(Qe=0),Fe===Me&&(Fe=0),V[Ce]=O(ue[Ce],ue[Qe],ue[Fe]);G.push(V),le=le.concat(V)}let De;if(g===0)De=hr.triangulateShape(z,P);else{let re=[],me=[];for(let ue=0;ue<g;ue++){let Ce=ue/g,Me=d*Math.cos(Ce*Math.PI/2),Qe=m*Math.sin(Ce*Math.PI/2)+y;for(let Fe=0,ct=z.length;Fe<ct;Fe++){let ut=$(z[Fe],U[Fe],Qe);ze(ut.x,ut.y,-Me),Ce===0&&re.push(ut)}for(let Fe=0,ct=C;Fe<ct;Fe++){let ut=P[Fe];V=G[Fe];let xt=[];for(let F=0,en=ut.length;F<en;F++){let at=$(ut[F],V[F],Qe);ze(at.x,at.y,-Me),Ce===0&&xt.push(at)}Ce===0&&me.push(xt)}}De=hr.triangulateShape(re,me)}let j=De.length,ve=m+y;for(let re=0;re<Y;re++){let me=u?$(R[re],le[re],ve):R[re];_?(x.copy(A.normals[0]).multiplyScalar(me.x),T.copy(A.binormals[0]).multiplyScalar(me.y),M.copy(w[0]).add(x).add(T),ze(M.x,M.y,M.z)):ze(me.x,me.y,0)}for(let re=1;re<=h;re++)for(let me=0;me<Y;me++){let ue=u?$(R[me],le[me],ve):R[me];_?(x.copy(A.normals[re]).multiplyScalar(ue.x),T.copy(A.binormals[re]).multiplyScalar(ue.y),M.copy(w[re]).add(x).add(T),ze(M.x,M.y,M.z)):ze(ue.x,ue.y,f/h*re)}for(let re=g-1;re>=0;re--){let me=re/g,ue=d*Math.cos(me*Math.PI/2),Ce=m*Math.sin(me*Math.PI/2)+y;for(let Me=0,Qe=z.length;Me<Qe;Me++){let Fe=$(z[Me],U[Me],Ce);ze(Fe.x,Fe.y,f+ue)}for(let Me=0,Qe=P.length;Me<Qe;Me++){let Fe=P[Me];V=G[Me];for(let ct=0,ut=Fe.length;ct<ut;ct++){let xt=$(Fe[ct],V[ct],Ce);_?ze(xt.x,xt.y+w[h-1].y,w[h-1].x+ue):ze(xt.x,xt.y,f+ue)}}}Re(),Be();function Re(){let re=s.length/3;if(u){let me=0,ue=Y*me;for(let Ce=0;Ce<j;Ce++){let Me=De[Ce];Ut(Me[2]+ue,Me[1]+ue,Me[0]+ue)}me=h+g*2,ue=Y*me;for(let Ce=0;Ce<j;Ce++){let Me=De[Ce];Ut(Me[0]+ue,Me[1]+ue,Me[2]+ue)}}else{for(let me=0;me<j;me++){let ue=De[me];Ut(ue[2],ue[1],ue[0])}for(let me=0;me<j;me++){let ue=De[me];Ut(ue[0]+Y*h,ue[1]+Y*h,ue[2]+Y*h)}}n.addGroup(re,s.length/3-re,0)}function Be(){let re=s.length/3,me=0;we(z,me),me+=z.length;for(let ue=0,Ce=P.length;ue<Ce;ue++){let Me=P[ue];we(Me,me),me+=Me.length}n.addGroup(re,s.length/3-re,1)}function we(re,me){let ue=re.length;for(;--ue>=0;){let Ce=ue,Me=ue-1;Me<0&&(Me=re.length-1);for(let Qe=0,Fe=h+g*2;Qe<Fe;Qe++){let ct=Y*Qe,ut=Y*(Qe+1),xt=me+Ce+ct,F=me+Me+ct,en=me+Me+ut,at=me+Ce+ut;He(xt,F,en,at)}}}function ze(re,me,ue){c.push(re),c.push(me),c.push(ue)}function Ut(re,me,ue){rt(re),rt(me),rt(ue);let Ce=s.length/3,Me=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);lt(Me[0]),lt(Me[1]),lt(Me[2])}function He(re,me,ue,Ce){rt(re),rt(me),rt(Ce),rt(me),rt(ue),rt(Ce);let Me=s.length/3,Qe=v.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);lt(Qe[0]),lt(Qe[1]),lt(Qe[3]),lt(Qe[1]),lt(Qe[2]),lt(Qe[3])}function rt(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function lt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ty(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hf[s.type]().fromJSON(s)),new i(n,e.options)}},wy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-f),new pe(u,1-m),new pe(y,1-p)]:[new pe(o,1-c),new pe(h,1-f),new pe(d,1-m),new pe(g,1-p)]}};function Ty(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Do=class i extends bc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let w=0;w<l;w++){let _=w*f-r;m.push(_,-v,0),y.push(0,0,1),g.push(w/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let w=v+l*p,_=v+l*(p+1),A=v+1+l*(p+1),T=v+1+l*p;d.push(w,_,T),d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pa=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new N,u=new N,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let v=[],w=p/n,_=a+w*o,A=e*Math.cos(_),T=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let L=M/t,R=s+L*r;f.x=-T*Math.cos(R),f.y=A,f.z=T*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(L+x,1-w),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let w=h[p][v+1],_=h[p][v],A=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&d.push(w,_,T),(p!==n-1||c<Math.PI)&&d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qp(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ay(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Km={clone:br,merge:In},Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Ay(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},On=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends On{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ur('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ur('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cc=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case of:r=e,o=2*t-n;break;case lf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case of:a=e,c=2*n-t;break;case lf:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,w=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[l+A]+w*a[c+A]+_*a[f+A];return r}},Pc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Dc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nc=class extends Fs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*y+a[c+g]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let y=a[l+m],g=a[c+m],p=d*u+m*2,v=f[p],w=f[p+1],_=e*u+m*2,A=h[_],T=h[_+1],x=Iy(n,t,v,A,s);r[m]=Jm(x,y,w,T,g)}return r}};function Jm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Iy(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Cy(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tc(e.settings)&&(n.settings={inTangents:Kr(e.settings.inTangents,Array),outTangents:Kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case pc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case rf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tc(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tc(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Cx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function em(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=pc;var Us=class extends Yn{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=oo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="color";var Uc=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="number";var kc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Yn{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=oo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Oc.prototype.ValueTypeName="vector";var Bc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new Bc,zc=class{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ko=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nf=new Ze,nm=new N,im=new N,Gc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(nm),im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===na||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new N,ic=new rn,Ui=new N,Oo=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new N,sm=new pe,rm=new pe,Nn=class extends Oo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Iu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,sm,rm),t.subVectors(rm,sm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Iu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends Oo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pf=class extends Gc{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jr=-90,jr=1,ma=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Jr,jr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Jr,jr,e,t);r.layers=this.layers,this.add(r);let a=new Nn(Jr,jr,e,t);a.layers=this.layers,this.add(a);let o=new Nn(Jr,jr,e,t);o.layers=this.layers,this.add(o);let c=new Nn(Jr,jr,e,t);c.layers=this.layers,this.add(c);let l=new Nn(Jr,jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vc=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xf="\\[\\]\\.:\\/",Ly=new RegExp("["+Xf+"]","g"),qf="[^"+Xf+"]",Py="[^"+Xf.replace("\\.","")+"]",Dy=/((?:WC+[\/:])*)/.source.replace("WC",qf),Ny=/(WCOD+)?/.source.replace("WCOD",Py),Fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),ky=new RegExp("^"+Dy+Ny+Fy+Uy+"$"),Oy=["material","materials","bones","map"],mf=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ly,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=mf;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mw=new Float32Array(1);var jf=class jf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};jf.prototype.isMatrix2=!0;var gf=jf;function Yf(i,e,t,n){let s=By(n);switch(t){case Ff:return i*e;case Kc:return i*e/s.components*s.byteLength;case Jc:return i*e/s.components*s.byteLength;case Bs:return i*e*2/s.components*s.byteLength;case jc:return i*e*2/s.components*s.byteLength;case Uf:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Qc:return i*e*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(i,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(i,8)*Math.max(e,8)/2;case sh:case rh:case oh:case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ah:case qo:case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eh:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function By(i){switch(i){case Cn:case Lf:return{byteLength:1,components:1};case va:case Pf:case Zn:return{byteLength:2,components:1};case $c:case Zc:return{byteLength:2,components:4};case wi:case Yc:case $n:return{byteLength:4,components:1};case Df:case Nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yy(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zy=`#ifdef USE_ALPHAHASH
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
#endif`,Ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xv=`#define PI 3.141592653589793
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
} // validated`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,Fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ENVMAP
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`uniform sampler2D dfgLUT;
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
}`,qv=`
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o_=`#if defined( USE_MORPHCOLORS )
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
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,t1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,_1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,T1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:$y,alphahash_pars_fragment:Zy,alphamap_fragment:Ky,alphamap_pars_fragment:Jy,alphatest_fragment:jy,alphatest_pars_fragment:Qy,aomap_fragment:ev,aomap_pars_fragment:tv,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:sv,beginnormal_vertex:rv,bsdfs:av,iridescence_fragment:ov,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:uv,clipping_planes_vertex:fv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:xv,defaultnormal_vertex:yv,displacementmap_pars_vertex:vv,displacementmap_vertex:_v,emissivemap_fragment:bv,emissivemap_pars_fragment:Sv,colorspace_fragment:Mv,colorspace_pars_fragment:wv,envmap_fragment:Tv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Ev,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:Bv,envmap_vertex:Cv,fog_vertex:Iv,fog_pars_vertex:Lv,fog_fragment:Pv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:Fv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:kv,lights_pars_begin:Ov,lights_toon_fragment:zv,lights_toon_pars_fragment:Gv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:$v,lightprobes_pars_fragment:Zv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:jv,logdepthbuf_vertex:Qv,map_fragment:e_,map_pars_fragment:t_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:a_,morphcolor_vertex:o_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:__,opaque_fragment:b_,packing:S_,premultiplied_alpha_fragment:M_,project_vertex:w_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:I_,shadowmap_vertex:L_,shadowmask_pars_fragment:P_,skinbase_vertex:D_,skinning_pars_vertex:N_,skinning_vertex:F_,skinnormal_vertex:U_,specularmap_fragment:k_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:z_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:H_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:$_,backgroundCube_vert:Z_,backgroundCube_frag:K_,cube_vert:J_,cube_frag:j_,depth_vert:Q_,depth_frag:e1,distance_vert:t1,distance_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:r1,linedashed_frag:a1,meshbasic_vert:o1,meshbasic_frag:l1,meshlambert_vert:c1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:_1,points_vert:b1,points_frag:S1,shadow_vert:M1,shadow_frag:w1,sprite_vert:T1,sprite_frag:A1},Ae={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Vi={basic:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:In([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:In([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new We(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:In([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:In([Ae.points,Ae.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:In([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:In([Ae.common,Ae.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:In([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:In([Ae.sprite,Ae.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:In([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:In([Ae.lights,Ae.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vi.physical={uniforms:In([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ph={r:0,b:0,g:0},E1=new Ze,b0=new $e;b0.set(-1,0,0,0,1,0,0,0,1);function R1(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let _=v.backgroundBlurriness>0;w=e.get(w,_)}return w}function m(v){let w=!1,_=d(v);_===null?g(a,o):_&&_.isColor&&(g(_,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,w){let _=d(w);_&&_.isCubeTexture?(l===void 0&&(l=new Rt(new fs(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:br(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(b0),l.material.toneMapped=pt.getTransfer(_.colorSpace)!==_t,(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Rt(new ai(2,2),new _n({name:"BackgroundMaterial",uniforms:br(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,w){v.getRGB(Ph,Wf(i)),t.buffers.color.setClear(Ph.r,Ph.g,Ph.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:y,dispose:p}}function C1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,k,X,C,z){let $=!1,Y=f(P,C,X,k);r!==Y&&(r=Y,l(r.object)),$=d(P,C,X,z),$&&m(P,C,X,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(P,k,X,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,k,X,C){let z=C.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let Y=P.isInstancedMesh===!0?P.id:0,O=$[Y];O===void 0&&(O={},$[Y]=O);let U=O[X.id];U===void 0&&(U={},O[X.id]=U);let G=U[z];return G===void 0&&(G=u(c()),U[z]=G),G}function u(P){let k=[],X=[],C=[];for(let z=0;z<t;z++)k[z]=0,X[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:C,object:P,attributes:{},index:null}}function d(P,k,X,C){let z=r.attributes,$=k.attributes,Y=0,O=X.getAttributes();for(let U in O)if(O[U].location>=0){let V=z[U],le=$[U];if(le===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),V===void 0||V.attribute!==le||le&&V.data!==le.data)return!0;Y++}return r.attributesNum!==Y||r.index!==C}function m(P,k,X,C){let z={},$=k.attributes,Y=0,O=X.getAttributes();for(let U in O)if(O[U].location>=0){let V=$[U];V===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let le={};le.attribute=V,V&&V.data&&(le.data=V.data),z[U]=le,Y++}r.attributes=z,r.attributesNum=Y,r.index=C}function y(){let P=r.newAttributes;for(let k=0,X=P.length;k<X;k++)P[k]=0}function g(P){p(P,0)}function p(P,k){let X=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;X[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),z[P]!==k&&(i.vertexAttribDivisor(P,k),z[P]=k)}function v(){let P=r.newAttributes,k=r.enabledAttributes;for(let X=0,C=k.length;X<C;X++)k[X]!==P[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function w(P,k,X,C,z,$,Y){Y===!0?i.vertexAttribIPointer(P,k,X,z,$):i.vertexAttribPointer(P,k,X,C,z,$)}function _(P,k,X,C){y();let z=C.attributes,$=X.getAttributes(),Y=k.defaultAttributeValues;for(let O in $){let U=$[O];if(U.location>=0){let G=z[O];if(G===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let V=G.normalized,le=G.itemSize,De=e.get(G);if(De===void 0)continue;let j=De.buffer,ve=De.type,Re=De.bytesPerElement,Be=ve===i.INT||ve===i.UNSIGNED_INT||G.gpuType===Yc;if(G.isInterleavedBufferAttribute){let we=G.data,ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Ut=G.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let He=0;He<U.locationSize;He++)p(U.location+He,we.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let He=0;He<U.locationSize;He++)g(U.location+He);i.bindBuffer(i.ARRAY_BUFFER,j);for(let He=0;He<U.locationSize;He++)w(U.location+He,le/U.locationSize,ve,V,ze*Re,(Ut+le/U.locationSize*He)*Re,Be)}else{if(G.isInstancedBufferAttribute){for(let we=0;we<U.locationSize;we++)p(U.location+we,G.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let we=0;we<U.locationSize;we++)g(U.location+we);i.bindBuffer(i.ARRAY_BUFFER,j);for(let we=0;we<U.locationSize;we++)w(U.location+we,le/U.locationSize,ve,V,le*Re,le/U.locationSize*we*Re,Be)}}else if(Y!==void 0){let V=Y[O];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(U.location,V);break;case 3:i.vertexAttrib3fv(U.location,V);break;case 4:i.vertexAttrib4fv(U.location,V);break;default:i.vertexAttrib1fv(U.location,V)}}}}v()}function A(){L();for(let P in n){let k=n[P];for(let X in k){let C=k[X];for(let z in C){let $=C[z];for(let Y in $)h($[Y].object),delete $[Y];delete C[z]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let X in k){let C=k[X];for(let z in C){let $=C[z];for(let Y in $)h($[Y].object),delete $[Y];delete C[z]}}delete n[P.id]}function x(P){for(let k in n){let X=n[k];for(let C in X){let z=X[C];if(z[P.id]===void 0)continue;let $=z[P.id];for(let Y in $)h($[Y].object),delete $[Y];delete z[P.id]}}}function M(P){for(let k in n){let X=n[k],C=P.isInstancedMesh===!0?P.id:0,z=X[C];if(z!==void 0){for(let $ in z){let Y=z[$];for(let O in Y)h(Y[O].object),delete Y[O];delete z[$]}delete X[C],Object.keys(X).length===0&&delete n[k]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function I1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==$n&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:A,samples:T}}function P1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bi,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,w=v*4,_=p.clippingState||null;c.value=_,_=h(m,u,w,d);for(let A=0;A!==w;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=d+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,_=d;w!==y;++w,_+=4)a.copy(f[w]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Ko=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:gr});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===ds&&(t.minFilter=mn),new ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qm=256,D1=3,N1=20,S0=256,M0=16,F1=3,U1=new N,k1=new We,ba=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ma(1,10,null),this._boxMesh=new Rt(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=U1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(k1));let g=new ma(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qm,Wm(e))}_fromTexture(e,t){e.mapping===yr||e.mapping===ya?this._setSize(e.image.length===0?Qm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e0(e,!1,!1),n=Math.log2(e)-D1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yr||e.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O1(),this._integrationMaterial=B1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/M0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-F1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(S0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function e0(i,e,t){return new Ko(i,{minFilter:ds,generateMipmaps:e,type:Zn,colorSpace:lo,depthBuffer:t})}function Jo(i,e,t){return new _n({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:bn,blending:gr,depthTest:!1,depthWrite:!1})}function O1(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function B1(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function z1(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function t0(){return Jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n0(){return Jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Wc||d===Xc)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Ko(m.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Wc||d===Xc,y=d===yr||d===ya;if(m||y){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ba(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new ba(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Wc?u.mapping=yr:d===Xc&&(u.mapping=ya),u}function c(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function V1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ur("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?mo:po,_=new w(Math.ceil(v/3)*6,1),A=_.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,L=0;M<v;M+=3){let R=x[M+0],P=x[M+1],k=x[M+2];A[L++]=R,A[L++]=P,A[L++]=P,A[L++]=k,A[L++]=k,A[L++]=R}}else{p=g.version;for(let x=0,M=0;x<v;x+=3){let L=x+0,R=x+1,P=x+2;A[M++]=L,A[M++]=R,A[M++]=R,A[M++]=P,A[M++]=P,A[M++]=L}}_.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,_)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function W1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function X1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q1(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let _=o.attributes.position.count*w,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*f),x=new uo(T,_,A,f);x.type=$n,x.needsUpdate=!0;let M=w*4;for(let R=0;R<f;R++){let P=g[R],k=p[R],X=v[R],C=_*A*4*R;for(let z=0;z<P.count;z++){let $=z*M;d===!0&&(s.fromBufferAttribute(P,z),T[C+$+0]=s.x,T[C+$+1]=s.y,T[C+$+2]=s.z,T[C+$+3]=0),m===!0&&(s.fromBufferAttribute(k,z),T[C+$+4]=s.x,T[C+$+5]=s.y,T[C+$+6]=s.z,T[C+$+7]=0),y===!0&&(s.fromBufferAttribute(X,z),T[C+$+8]=s.x,T[C+$+9]=s.y,T[C+$+10]=s.z,T[C+$+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new pe(_,A)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y1(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $1={[wf]:"LINEAR_TONE_MAPPING",[Tf]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[Ef]:"ACES_FILMIC_TONE_MAPPING",[Cf]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[Rf]:"CUSTOM_TONE_MAPPING"};function Z1(i,e,t,n,s,r){let a=new kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Vt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,f),d=new pr(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,v=null,w=[],_=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(A,T)}},this.setEffects=function(A){w=A,_=w.length>0&&w[0].isRenderPass===!0;let T=a.width,x=a.height;w.length>0&&o===null&&(o=new kn(T,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new kn(T,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new us(T,x),r===!0&&(l.format=ps,l.type=vr)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<w.length;L++){let R=w[L];R.setSize&&R.setSize(T,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,T){if(g||A.toneMapping===zi&&w.length===0)return!1;if(v=T,T!==null){let x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return _===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=zi,!0},this.hasRenderPass=function(){return _},this.end=function(A,T){A.toneMapping=p,g=!0;let x=a,M=o;for(let L=0;L<w.length;L++){let R=w[L];R.enabled!==!1&&(R.render(A,M,x,T),R.needsSwap!==!1&&(x=M,M=M===o?c:o))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,f.defines={},pt.getTransfer(m)===_t&&(f.defines.SRGB_TRANSFER="");let L=$1[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var w0=new Un,T0=new us(1,1),A0=new bo(1),E0=new uo,R0=new yc,C0=new _o,i0=[],s0=[],r0=new Float32Array(16),a0=new Float32Array(9),o0=new Float32Array(4);function Sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=i0[s];if(r===void 0&&(r=new Float32Array(s),i0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fh(i,e){let t=s0[e];t===void 0&&(t=new Int32Array(e),s0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),on(t,n)}}function tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),on(t,n)}}function nb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),on(t,n)}}function ib(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function ob(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Uh(i){return i.version===0&&(i.compareFunction=Bf,i.needsUpdate=!0),i}function ub(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uh(T0):r=w0,t.setTexture2D(e||r,s)}function fb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||R0,s)}function db(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uh(A0):r=C0,t.setTextureCube(e||r,s)}function pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function mb(i){switch(i){case 5126:return K1;case 35664:return J1;case 35665:return j1;case 35666:return Q1;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(i,e){i.uniform1fv(this.addr,e)}function xb(i,e){let t=Sa(e,this.size,2);i.uniform2fv(this.addr,t)}function yb(i,e){let t=Sa(e,this.size,3);i.uniform3fv(this.addr,t)}function vb(i,e){let t=Sa(e,this.size,4);i.uniform4fv(this.addr,t)}function _b(i,e){let t=Sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bb(i,e){let t=Sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sb(i,e){let t=Sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mb(i,e){i.uniform1iv(this.addr,e)}function wb(i,e){i.uniform2iv(this.addr,e)}function Tb(i,e){i.uniform3iv(this.addr,e)}function Ab(i,e){i.uniform4iv(this.addr,e)}function Eb(i,e){i.uniform1uiv(this.addr,e)}function Rb(i,e){i.uniform2uiv(this.addr,e)}function Cb(i,e){i.uniform3uiv(this.addr,e)}function Ib(i,e){i.uniform4uiv(this.addr,e)}function Lb(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uh(T0):a=w0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Pb(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||R0,r[a])}function Db(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uh(A0):a=C0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Nb(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function Fb(i){switch(i){case 5126:return gb;case 35664:return xb;case 35665:return yb;case 35666:return vb;case 35674:return _b;case 35675:return bb;case 35676:return Sb;case 5124:case 35670:return Mb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Rb;case 36295:return Cb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Nb}}var td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mb(t.type)}},nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fb(t.type)}},id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Qf=/(\w+)(\])?(\[|\.)?/g;function l0(i,e){i.seq.push(e),i.map[e.id]=e}function Ub(i,e,t){let n=i.name,s=n.length;for(Qf.lastIndex=0;;){let r=Qf.exec(n),a=Qf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){l0(t,l===void 0?new td(o,i,e):new nd(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new id(o),l0(t,f)),t=f}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ub(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function c0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kb=37297,Ob=0;function Bb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var h0=new $e;function zb(i){pt._getMatrix(h0,pt.workingColorSpace,i);let e=`mat3( ${h0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function u0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bb(i.getShaderSource(e),o)}else return r}function Gb(i,e){let t=zb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vb={[wf]:"Linear",[Tf]:"Reinhard",[Af]:"Cineon",[Ef]:"ACESFilmic",[Cf]:"AgX",[zo]:"Neutral",[Rf]:"Custom"};function Hb(i,e){let t=Vb[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new N;function Wb(){pt.getLuminanceCoefficients(Dh);let i=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function qb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zo(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace($b,Zb)}function Zb(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sd(t)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(i){return i.replace(Kb,Jb)}function Jb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var jb={[mr]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function Qb(i){return jb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eS={[ya]:"ENVMAP_MODE_REFRACTION"};function tS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nS={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[Em]:"ENVMAP_BLENDING_MIX",[Rm]:"ENVMAP_BLENDING_ADD"};function iS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nS[i.combine]||"ENVMAP_BLENDING_NONE"}function sS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Qb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tS(t),f=iS(t),u=Xb(t),d=qb(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zo).join(`
`),g.length>0&&(g+=`
`)):(y=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),g=[m0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?st.tonemapping_pars_fragment:"",t.toneMapping!==zi?Hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Gb("linearToOutputTexel",t.outputColorSpace),Wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),a=sd(a),a=f0(a,t),a=d0(a,t),o=sd(o),o=f0(o,t),o=d0(o,t),a=p0(a),o=p0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+y+a,w=p+g+o,_=c0(s,s.VERTEX_SHADER,v),A=c0(s,s.FRAGMENT_SHADER,w);s.attachShader(m,_),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(_)||"",X=s.getShaderInfoLog(A)||"",C=P.trim(),z=k.trim(),$=X.trim(),Y=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,A);else{let U=u0(s,_,"vertex"),G=u0(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+U+`
`+G)}else C!==""?Ve("WebGLProgram: Program Info Log:",C):(z===""||$==="")&&(O=!1);O&&(R.diagnostics={runnable:Y,programLog:C,vertexShader:{log:z,prefix:y},fragmentShader:{log:$,prefix:g}})}s.deleteShader(_),s.deleteShader(A),x=new _a(s,m),M=Yb(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,kb)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ob++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var rS=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ad(e),t.set(e,n)),n}},ad=class{constructor(e){this.id=rS++,this.code=e,this.usedTimes=0}};function aS(i){return i===Bs||i===qo||i===Yo}function oS(i,e,t,n,s,r){let a=new fo,o=new rd,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,L,R,P,k){let X=R.fog,C=P.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||z,$),O=u[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=G!==void 0?G.length:0,le=0;C.morphAttributes.position!==void 0&&(le=1),C.morphAttributes.normal!==void 0&&(le=2),C.morphAttributes.color!==void 0&&(le=3);let De,j,ve,Re;if(O){let Te=Vi[O];De=Te.vertexShader,j=Te.fragmentShader}else{De=x.vertexShader,j=x.fragmentShader;let Te=o.getVertexShaderStage(x),wt=o.getFragmentShaderStage(x);o.update(x,Te,wt),ve=Te.id,Re=wt.id}let Be=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,Ut=P.isBatchedMesh===!0,He=!!x.map,rt=!!x.matcap,lt=!!Y,re=lt&&Y.isPMREMTexture===!0,me=!!x.aoMap,ue=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Qe=!!x.displacementMap,Fe=!!x.emissiveMap,ct=!!x.metalnessMap,ut=!!x.roughnessMap,xt=x.anisotropy>0,F=x.clearcoat>0,en=x.diffuseRoughness>0,at=x.dispersion>0,It=x.retroreflectivity>0,_e=x.iridescence>0,Wt=x.sheen>0,Ge=x.transmission>0,Ye=xt&&!!x.anisotropyMap,E=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,W=F&&!!x.clearcoatRoughnessMap,ae=en&&!!x.diffuseRoughnessMap,se=_e&&!!x.iridescenceMap,fe=_e&&!!x.iridescenceThicknessMap,be=Wt&&!!x.sheenColorMap,Q=Wt&&!!x.sheenRoughnessMap,te=!!x.specularMap,ge=!!x.specularColorMap,I=!!x.specularIntensityMap,ne=Ge&&!!x.transmissionMap,J=Ge&&!!x.thicknessMap,xe=!!x.gradientMap,he=!!x.alphaMap,de=x.alphaTest>0,Ue=!!x.alphaHash,it=!!x.extensions,oe=zi;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Oe=re?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,nt={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:j,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Ut,batchingColor:Ut&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:rt,envMap:lt,envMapMode:lt&&Y.mapping,envMapPMREM:re,envMapMaxLod:re?Oe.length-1:null,envMapSize:re?Oe[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ce,normalMap:Me,displacementMap:Qe,emissiveMap:Fe,normalMapObjectSpace:Me&&x.normalMapType===Pm,normalMapTangentSpace:Me&&x.normalMapType===Ih,packedNormalMap:Me&&x.normalMapType===Ih&&aS(x.normalMap.format),metalnessMap:ct,roughnessMap:ut,anisotropy:xt,anisotropyMap:Ye,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:en,diffuseRoughnessMap:ae,dispersion:at,retroreflection:It,iridescence:_e,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:Wt,sheenColorMap:be,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ge,specularIntensityMap:I,transmission:Ge,transmissionMap:ne,thicknessMap:J,gradientMap:xe,opaque:x.transparent===!1&&x.blending===xa&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Ue,combine:x.combine,mapUv:He&&d(x.map.channel),aoMapUv:me&&d(x.aoMap.channel),lightMapUv:ue&&d(x.lightMap.channel),bumpMapUv:Ce&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:Qe&&d(x.displacementMap.channel),emissiveMapUv:Fe&&d(x.emissiveMap.channel),metalnessMapUv:ct&&d(x.metalnessMap.channel),roughnessMapUv:ut&&d(x.roughnessMap.channel),anisotropyMapUv:Ye&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:ge&&d(x.specularColorMap.channel),specularIntensityMapUv:I&&d(x.specularIntensityMap.channel),transmissionMapUv:ne&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:he&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Me||xt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(He||he),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:we,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bn,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)M.push(L),M.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let M=u[x.type],L;if(M){let R=Vi[M];L=Km.clone(R.uniforms)}else L=x.uniforms;return L}function w(x,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new sS(i,M,x,s),l.push(L),h.set(M,L)),L}function _(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:T}}function lS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function x0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,y,g,p){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function c(u,d,m,y,g,p,v){v.reversedDepth===!0&&(g=-g);let w=o(u,d,m,y,g,p);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function l(u,d,m,y,g,p){let v=o(u,d,m,y,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||cS),n.length>1&&n.sort(d||g0),s.length>1&&s.sort(d||g0)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function hS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new x0,i.set(n,[a])):s>=r.length?(a=new x0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new We};break;case"SpotLight":t={position:new N,direction:new N,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function fS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dS=0;function pS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mS(i){let e=new uS,t=fS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Ze,a=new Ze;function o(l){let h=0,f=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,v=0,w=0,_=0,A=0,T=0,x=0,M=0,L=0,R=0;l.sort(pS);for(let k=0,X=l.length;k<X;k++){let C=l[k],z=C.color,$=C.intensity,Y=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Bs?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*$,f+=z.g*$,u+=z.b*$;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],$);R++}else if(C.isSunLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,V=t.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=O;let le=G.getViewportCount();for(let De=0;De<le;De++)n.sunShadowMatrix[y+De]=G.getMatrix(De),n.sunShadowCascade[y+De]=G._cascadeData[De];y+=le,m++}n.sun[d]=U,d++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,V=t.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,A++}n.directional[g]=U,g++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(z).multiplyScalar($),U.distance=Y,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[v]=U;let G=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,G.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=G.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=O,x++}v++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(z).multiplyScalar($),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=U,w++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let G=C.shadow,V=t.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,T++}n.point[p]=U,p++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar($),U.groundColor.copy(C.groundColor).multiplyScalar($),n.hemi[_]=U,_++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==w||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==A||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=w,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=A,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=R,n.version=dS++)}function c(l,h){let f=0,u=0,d=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let _=l[v];if(_.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(_.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function y0(i){let e=new mS(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new y0(i),e.set(s,[o])):r>=a.length?(o=new y0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`,vS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],_S=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],v0=new Ze,$o=new N,ed=new N;function bS(i,e,t){let n=new Ns,s=new pe,r=new pe,a=new ht,o=new Cc,c=new Ic,l={},h=t.maxTextureSize,f={[Os]:bn,[bn]:Os,[Bn]:Bn},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:xS,fragmentShader:yS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Vt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Rt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(T,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===lm&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=p!==this.type;X&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=T.length;C<z;C++){let $=T[C],Y=$.shadow;if(Y===void 0){Ve("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let O=Y.getFrameExtents();s.multiply(O),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,Y.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=U,Y.map===null||X===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ga){if($.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new kn(s.x,s.y,{format:Bs,type:Zn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new us(s.x,s.y,$n),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=os,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn}else $.isPointLight?(Y.map=new Ko(s.x),Y.map.depthTexture=new bo(s.x,wi)):(Y.map=new kn(s.x,s.y),Y.map.depthTexture=new us(s.x,s.y,wi)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=os,this.type===mr?(Y.map.depthTexture.compareFunction=U?Of:kf,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=pn,Y.map.depthTexture.magFilter=pn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let G=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,M);let V=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:M.layers;for(let le=0;le<G;le++){let De=Y.getCamera(le);if($.isPointLight){let j=Y.camera,ve=Y.matrix,Re=$.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),$o.setFromMatrixPosition($.matrixWorld),j.position.copy($o),ed.copy(j.position),ed.add(vS[le]),j.up.copy(_S[le]),j.lookAt(ed),j.updateMatrixWorld(),ve.makeTranslation(-$o.x,-$o.y,-$o.z),v0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(v0,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,le),i.clear();else{le===0&&(i.setRenderTarget(Y.map),i.clear());let j=Y.getViewport(le);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}n=Y.getFrustum(le),_(x,M,De,$,V,this.type)}Y.isPointLightShadow!==!0&&this.type===ga&&v(Y,M),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(L,R,P)};function v(T,x){let M=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new kn(s.x,s.y,{format:Bs,type:Zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,d,y,null)}function w(T,x,M,L){let R=null,P=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=R.uuid,X=x.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let z=C[X];z===void 0&&(z=R.clone(),C[X]=z,x.addEventListener("dispose",A)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,L===ga?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=M}return R}function _(T,x,M,L,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===ga)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let C=e.update(T),z=T.material;if(Array.isArray(z)){let $=C.groups;for(let Y=0,O=$.length;Y<O;Y++){let U=$[Y],G=z[U.materialIndex];if(G&&G.visible){let V=w(T,G,L,P);T.onBeforeShadow(i,T,x,M,C,V,U),i.renderBufferDirect(M,null,C,V,T,U),T.onAfterShadow(i,T,x,M,C,V,U)}}}else if(z.visible){let $=w(T,z,L,P);T.onBeforeShadow(i,T,x,M,C,$,null),i.renderBufferDirect(M,null,C,$,T,null),T.onAfterShadow(i,T,x,M,C,$,null)}}let X=T.children;for(let C=0,z=X.length;C<z;C++)_(X[C],x,M,L,R,P)}function A(T){T.target.removeEventListener("dispose",A);for(let M in l){let L=l[M],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function SS(i,e){function t(){let I=!1,ne=new ht,J=null,xe=new ht(0,0,0,0);return{setMask:function(he){J!==he&&!I&&(i.colorMask(he,he,he,he),J=he)},setLocked:function(he){I=he},setClear:function(he,de,Ue,it,oe){oe===!0&&(he*=it,de*=it,Ue*=it),ne.set(he,de,Ue,it),xe.equals(ne)===!1&&(i.clearColor(he,de,Ue,it),xe.copy(ne))},reset:function(){I=!1,J=null,xe.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,J=null,xe=null,he=null;return{setReversed:function(de){if(ne!==de){let Ue=e.get("EXT_clip_control");de?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ne=de;let it=he;he=null,this.setClear(it)}},getReversed:function(){return ne},setTest:function(de){de?we(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(de){J!==de&&!I&&(i.depthMask(de),J=de)},setFunc:function(de){if(ne&&(de=Hm[de]),xe!==de){switch(de){case ac:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=de}},setLocked:function(de){I=de},setClear:function(de){he!==de&&(he=de,ne&&(de=1-de),i.clearDepth(de))},reset:function(){I=!1,J=null,xe=null,he=null,ne=!1}}}function s(){let I=!1,ne=null,J=null,xe=null,he=null,de=null,Ue=null,it=null,oe=null;return{setTest:function(Oe){I||(Oe?we(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!I&&(i.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,nt,Te){(J!==Oe||xe!==nt||he!==Te)&&(i.stencilFunc(Oe,nt,Te),J=Oe,xe=nt,he=Te)},setOp:function(Oe,nt,Te){(de!==Oe||Ue!==nt||it!==Te)&&(i.stencilOp(Oe,nt,Te),de=Oe,Ue=nt,it=Te)},setLocked:function(Oe){I=Oe},setClear:function(Oe){oe!==Oe&&(i.clearStencil(Oe),oe=Oe)},reset:function(){I=!1,ne=null,J=null,xe=null,he=null,de=null,Ue=null,it=null,oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,w=null,_=null,A=null,T=null,x=null,M=new We(0,0,0),L=0,R=!1,P=null,k=null,X=null,C=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),Y=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),Y=O>=2);let G=null,V={},le=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),j=new ht().fromArray(le),ve=new ht().fromArray(De);function Re(I,ne,J,xe){let he=new Uint8Array(4),de=i.createTexture();i.bindTexture(I,de),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<J;Ue++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ne+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return de}let Be={};Be[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(ea),Ce(!1),Me(xf),we(i.CULL_FACE),me(gr);function we(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ze(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,ne){return u[I]!==ne?(i.bindFramebuffer(I,ne),u[I]=ne,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function He(I,ne){let J=m,xe=!1;if(I){J=d.get(ne),J===void 0&&(J=[],d.set(ne,J));let he=I.textures;if(J.length!==he.length||J[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ue=he.length;de<Ue;de++)J[de]=i.COLOR_ATTACHMENT0+de;J.length=he.length,xe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,xe=!0);xe&&i.drawBuffers(J)}function rt(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let lt={[xr]:i.FUNC_ADD,[hm]:i.FUNC_SUBTRACT,[um]:i.FUNC_REVERSE_SUBTRACT};lt[fm]=i.MIN,lt[dm]=i.MAX;let re={[pm]:i.ZERO,[mm]:i.ONE,[gm]:i.SRC_COLOR,[bf]:i.SRC_ALPHA,[Sm]:i.SRC_ALPHA_SATURATE,[_m]:i.DST_COLOR,[ym]:i.DST_ALPHA,[xm]:i.ONE_MINUS_SRC_COLOR,[Sf]:i.ONE_MINUS_SRC_ALPHA,[bm]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[Mm]:i.CONSTANT_COLOR,[wm]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[Am]:i.ONE_MINUS_CONSTANT_ALPHA};function me(I,ne,J,xe,he,de,Ue,it,oe,Oe){if(I===gr){g===!0&&(ze(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),I!==cm){if(I!==p||Oe!==R){if((v!==xr||A!==xr)&&(i.blendEquation(i.FUNC_ADD),v=xr,A=xr),Oe)switch(I){case xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yf:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _f:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}w=null,_=null,T=null,x=null,M.set(0,0,0),L=0,p=I,R=Oe}return}he=he||ne,de=de||J,Ue=Ue||xe,(ne!==v||he!==A)&&(i.blendEquationSeparate(lt[ne],lt[he]),v=ne,A=he),(J!==w||xe!==_||de!==T||Ue!==x)&&(i.blendFuncSeparate(re[J],re[xe],re[de],re[Ue]),w=J,_=xe,T=de,x=Ue),(it.equals(M)===!1||oe!==L)&&(i.blendColor(it.r,it.g,it.b,oe),M.copy(it),L=oe),p=I,R=!1}function ue(I,ne){I.side===Bn?ze(i.CULL_FACE):we(i.CULL_FACE);let J=I.side===bn;ne&&(J=!J),Ce(J),I.blending===xa&&I.transparent===!1?me(gr):me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let xe=I.stencilWrite;o.setTest(xe),xe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Me(I){I!==am?(we(i.CULL_FACE),I!==k&&(I===xf?i.cullFace(i.BACK):I===om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),k=I}function Qe(I){I!==X&&(Y&&i.lineWidth(I),X=I)}function Fe(I,ne,J){I?(we(i.POLYGON_OFFSET_FILL),(C!==ne||z!==J)&&(C=ne,z=J,a.getReversed()&&(ne=-ne,J=-J),i.polygonOffset(ne,J))):ze(i.POLYGON_OFFSET_FILL)}function ct(I){I?we(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function ut(I){I===void 0&&(I=i.TEXTURE0+$-1),G!==I&&(i.activeTexture(I),G=I)}function xt(I,ne,J){J===void 0&&(G===null?J=i.TEXTURE0+$-1:J=G);let xe=V[J];xe===void 0&&(xe={type:void 0,texture:void 0},V[J]=xe),(xe.type!==I||xe.texture!==ne)&&(G!==J&&(i.activeTexture(J),G=J),i.bindTexture(I,ne||Be[I]),xe.type=I,xe.texture=ne)}function F(){let I=V[G];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function en(){try{i.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function It(){try{i.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function _e(){try{i.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ye(){try{i.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function ae(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function se(I,ne){f[I]!==ne&&(i.pixelStorei(I,ne),f[I]=ne)}function fe(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function be(I){ve.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function Q(I,ne){let J=l.get(ne);J===void 0&&(J=new WeakMap,l.set(ne,J));let xe=J.get(I);xe===void 0&&(xe=i.getUniformBlockIndex(ne,I.name),i.uniformBlockBinding(ne,xe,xe),J.set(I,xe))}function te(I,ne,J){let he=l.get(ne).get(I);c[he]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,J),c[he]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,V={},u={},c={},d=new WeakMap,m=[],y=null,g=!1,p=null,v=null,w=null,_=null,A=null,T=null,x=null,M=new We(0,0,0),L=0,R=!1,P=null,k=null,X=null,C=null,z=null,j.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ze,bindFramebuffer:Ut,drawBuffers:He,useProgram:rt,setBlending:me,setMaterial:ue,setFlipSided:Ce,setCullFace:Me,setLineWidth:Qe,setPolygonOffset:Fe,setScissorTest:ct,activeTexture:ut,bindTexture:xt,unbindTexture:F,compressedTexImage2D:en,compressedTexImage3D:at,texImage2D:b,texImage3D:W,pixelStorei:se,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:Ye,texStorage3D:E,texSubImage2D:It,texSubImage3D:_e,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ge,scissor:fe,viewport:be,reset:ge}}function MS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,b){return g?new OffscreenCanvas(E,b):ho("canvas")}function v(E,b,W){let ae=1,se=Ye(E);if((se.width>W||se.height>W)&&(ae=W/Math.max(se.width,se.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let fe=Math.floor(ae*se.width),be=Math.floor(ae*se.height);u===void 0&&(u=p(fe,be));let Q=b?p(fe,be):u;return Q.width=fe,Q.height=be,Q.getContext("2d").drawImage(E,0,0,fe,be),Ve("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+be+")."),Q}else return"data"in E&&Ve("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function w(E){return E.generateMipmaps}function _(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,b,W,ae,se,fe=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let be;ae&&(be=e.get("EXT_texture_norm16"),be||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&be&&(Q=be.R16_EXT),W===i.SHORT&&be&&(Q=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),b===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&be&&(Q=be.RG16_EXT),W===i.SHORT&&be&&(Q=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&be&&(Q=be.RGB16_EXT),W===i.SHORT&&be&&(Q=be.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){let te=fe?co:pt.getTransfer(se);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=te===_t?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&be&&(Q=be.RGBA16_EXT),W===i.SHORT&&be&&(Q=be.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(E,b){let W;return E?b===null||b===wi||b===vr?W=i.DEPTH24_STENCIL8:b===$n?W=i.DEPTH32F_STENCIL8:b===va&&(W=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===vr?W=i.DEPTH_COMPONENT24:b===$n?W=i.DEPTH_COMPONENT32F:b===va&&(W=i.DEPTH_COMPONENT16),W}function M(E,b){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function L(E){let b=new WeakRef(E);n.get(E).__ref=b,m.add(b),y.register(E,b,b)}function R(E){let b=n.get(E).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function P(E){X(E.target)}function k(E){C(E.target)}function X(E){E.removeEventListener("dispose",P),R(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function C(E){E.removeEventListener("dispose",k),R(E),O(E)}function z(){for(let E of m){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):X(b))}m.clear(),f.clear()}function $(E){let b=n.get(E);if(b.__webglInit===void 0)return;let W=E.source,ae=d.get(W);if(ae){let se=ae[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&Y(E),Object.keys(ae).length===0&&d.delete(W)}n.remove(E)}function Y(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let W=E.source,ae=d.get(W);delete ae[b.__cacheKey],a.memory.textures--}function O(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&X(W),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let fe=0;fe<b.__webglFramebuffer[se].length;fe++)i.deleteFramebuffer(b.__webglFramebuffer[se][fe]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=E.textures;for(let se=0,fe=ae.length;se<fe;se++){let be=n.get(ae[se]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ae[se])}n.remove(E)}let U=0;function G(){U=0}function V(){return U}function le(E){U=E}function De(){let E=U;return E>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,E}function j(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ve(E,b){let W=n.get(E);if(E.isVideoTexture&&Wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let ae=E.image;if(ae===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(W,E,b);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Re(E,b){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){ue(W,E,b);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Be(E,b){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){ue(W,E,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function we(E,b){let W=n.get(E);if(E.version>0&&W.__version!==E.version){Ce(W,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let ze={[ta]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[dc]:i.MIRRORED_REPEAT},Ut={[pn]:i.NEAREST,[Im]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[qc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},He={[Nm]:i.NEVER,[Bf]:i.ALWAYS,[Fm]:i.LESS,[kf]:i.LEQUAL,[Um]:i.EQUAL,[Of]:i.GEQUAL,[km]:i.GREATER,[Om]:i.NOTEQUAL};function rt(E,b){if(b.type===$n&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===qc||b.magFilter===Go||b.magFilter===ds||b.minFilter===mn||b.minFilter===qc||b.minFilter===Go||b.minFilter===ds)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ze[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ze[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ze[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ut[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ut[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,He[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Go&&b.minFilter!==ds||b.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(E,b){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",P),L(b));let ae=b.source,se=d.get(ae);se===void 0&&(se={},d.set(ae,se));let fe=j(b);if(fe!==E.__cacheKey){se[fe]===void 0&&(se[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[fe].usedTimes++;let be=se[E.__cacheKey];be!==void 0&&(se[E.__cacheKey].usedTimes--,be.usedTimes===0&&Y(b)),E.__cacheKey=fe,E.__webglTexture=se[fe].texture}return W}function re(E,b,W){return Math.floor(Math.floor(E/W)/b)}function me(E,b,W,ae){let fe=E.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ae,b.data);else{fe.sort((I,ne)=>I.start-ne.start);let be=0;for(let I=1;I<fe.length;I++){let ne=fe[be],J=fe[I],xe=ne.start+ne.count,he=re(J.start,b.width,4),de=re(ne.start,b.width,4);J.start<=xe+1&&he===de&&re(J.start+J.count-1,b.width,4)===he?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++be,fe[be]=J)}fe.length=be+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,ne=fe.length;I<ne;I++){let J=fe[I],xe=Math.floor(J.start/4),he=Math.ceil(J.count/4),de=xe%b.width,Ue=Math.floor(xe/b.width),it=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,de,Ue,it,oe,W,ae,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ue(E,b,W){let ae=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=i.TEXTURE_3D);let se=lt(E,b),fe=b.source;t.bindTexture(ae,E.__webglTexture,i.TEXTURE0+W);let be=n.get(fe);if(fe.version!==be.__version||se===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let oe=pt.getPrimaries(pt.workingColorSpace),Oe=b.colorSpace===ms?null:pt.getPrimaries(b.colorSpace),nt=b.colorSpace===ms||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let te=v(b.image,!1,s.maxTextureSize);te=Ge(b,te);let ge=r.convert(b.format,b.colorSpace),I=r.convert(b.type),ne=T(b.internalFormat,ge,I,b.normalized,b.colorSpace,b.isVideoTexture);rt(ae,b);let J,xe=b.mipmaps,he=b.isVideoTexture!==!0,de=be.__version===void 0||se===!0,Ue=fe.dataReady,it=M(b,te);if(b.isDepthTexture)ne=x(b.format===ps,b.type),de&&(he?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ge,I,null));else if(b.isDataTexture)if(xe.length>0){he&&de&&t.texStorage2D(i.TEXTURE_2D,it,ne,xe[0].width,xe[0].height);for(let oe=0,Oe=xe.length;oe<Oe;oe++)J=xe[oe],he?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,ge,I,J.data):t.texImage2D(i.TEXTURE_2D,oe,ne,J.width,J.height,0,ge,I,J.data);b.generateMipmaps=!1}else he?(de&&t.texStorage2D(i.TEXTURE_2D,it,ne,te.width,te.height),Ue&&me(b,te,ge,I)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ge,I,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ne,xe[0].width,xe[0].height,te.depth);for(let oe=0,Oe=xe.length;oe<Oe;oe++)if(J=xe[oe],b.format!==oi)if(ge!==null)if(he){if(Ue)if(b.layerUpdates.size>0){let nt=Yf(J.width,J.height,b.format,b.type);for(let Te of b.layerUpdates){let wt=J.data.subarray(Te*nt/J.data.BYTES_PER_ELEMENT,(Te+1)*nt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Te,J.width,J.height,1,ge,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ne,J.width,J.height,te.depth,0,J.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,te.depth,ge,I,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ne,J.width,J.height,te.depth,0,ge,I,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{he&&de&&t.texStorage2D(i.TEXTURE_2D,it,ne,xe[0].width,xe[0].height);for(let oe=0,Oe=xe.length;oe<Oe;oe++)J=xe[oe],b.format!==oi?ge!==null?he?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ne,J.width,J.height,0,J.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,J.width,J.height,ge,I,J.data):t.texImage2D(i.TEXTURE_2D,oe,ne,J.width,J.height,0,ge,I,J.data)}else if(b.isDataArrayTexture)if(he){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ne,te.width,te.height,te.depth),Ue)if(b.layerUpdates.size>0){let oe=Yf(te.width,te.height,b.format,b.type);for(let Oe of b.layerUpdates){let nt=te.data.subarray(Oe*oe/te.data.BYTES_PER_ELEMENT,(Oe+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,te.width,te.height,1,ge,I,nt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,I,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ge,I,te.data);else if(b.isData3DTexture)he?(de&&t.texStorage3D(i.TEXTURE_3D,it,ne,te.width,te.height,te.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,I,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ge,I,te.data);else if(b.isFramebufferTexture){if(de)if(he)t.texStorage2D(i.TEXTURE_2D,it,ne,te.width,te.height);else{let oe=te.width,Oe=te.height;for(let nt=0;nt<it;nt++)t.texImage2D(i.TEXTURE_2D,nt,ne,oe,Oe,0,ge,I,null),oe>>=1,Oe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),te.parentNode!==oe){oe.appendChild(te),f.add(b),oe.onpaint=Oe=>{let nt=Oe.changedElements;for(let Te of f)nt.includes(Te.image)&&(Te.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let nt=i.RGBA,Te=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Te,wt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&de){let oe=Ye(xe[0]);t.texStorage2D(i.TEXTURE_2D,it,ne,oe.width,oe.height)}for(let oe=0,Oe=xe.length;oe<Oe;oe++)J=xe[oe],he?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge,I,J):t.texImage2D(i.TEXTURE_2D,oe,ne,ge,I,J);b.generateMipmaps=!1}else if(he){if(de){let oe=Ye(te);t.texStorage2D(i.TEXTURE_2D,it,ne,oe.width,oe.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,I,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,ge,I,te);w(b)&&b.mipmapsAutoUpdate===!0&&_(ae),be.__version=fe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ce(E,b,W){if(b.image.length!==6)return;let ae=lt(E,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let fe=n.get(se);if(se.version!==fe.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let be=pt.getPrimaries(pt.workingColorSpace),Q=b.colorSpace===ms?null:pt.getPrimaries(b.colorSpace),te=b.colorSpace===ms||be===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let Te=0;Te<6;Te++)!ge&&!I?ne[Te]=v(b.image[Te],!0,s.maxCubemapSize):ne[Te]=I?b.image[Te].image:b.image[Te],ne[Te]=Ge(b,ne[Te]);let J=ne[0],xe=r.convert(b.format,b.colorSpace),he=r.convert(b.type),de=T(b.internalFormat,xe,he,b.normalized,b.colorSpace),Ue=b.isVideoTexture!==!0,it=fe.__version===void 0||ae===!0,oe=se.dataReady,Oe=M(b,J);rt(i.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(de=x(b.format===ps,b.type),it)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,J.width,J.height,0,xe,he,null)}else if(ge){Ue&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,J.width,J.height);for(let Te=0;Te<6;Te++){nt=ne[Te].mipmaps;for(let wt=0;wt<nt.length;wt++){let un=nt[wt];b.format!==oi?xe!==null?Ue?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt,0,0,un.width,un.height,xe,un.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt,de,un.width,un.height,0,un.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt,0,0,un.width,un.height,xe,he,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt,de,un.width,un.height,0,xe,he,un.data)}}}else{if(nt=b.mipmaps,Ue&&it){nt.length>0&&Oe++;let Te=Ye(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(I){Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ne[Te].width,ne[Te].height,xe,he,ne[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,ne[Te].width,ne[Te].height,0,xe,he,ne[Te].data);for(let wt=0;wt<nt.length;wt++){let As=nt[wt].image[Te].image;Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt+1,0,0,As.width,As.height,xe,he,As.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt+1,de,As.width,As.height,0,xe,he,As.data)}}else{Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe,he,ne[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,xe,he,ne[Te]);for(let wt=0;wt<nt.length;wt++){let un=nt[wt];Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt+1,0,0,xe,he,un.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,wt+1,de,xe,he,un.image[Te])}}}w(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),fe.__version=se.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Me(E,b,W,ae,se,fe){let be=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),te=T(W.internalFormat,be,Q,W.normalized,W.colorSpace),ge=n.get(b),I=n.get(W);if(I.__renderTarget=b,!ge.__hasExternalTextures){let ne=Math.max(1,b.width>>fe),J=Math.max(1,b.height>>fe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,te,ne,J,b.depth,0,be,Q,null):t.texImage2D(se,fe,te,ne,J,0,be,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,I.__webglTexture,0,It(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,I.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(E,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ae=b.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,fe=x(b.stencilBuffer,se),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(b),fe,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,E)}else{let ae=b.textures;for(let se=0;se<ae.length;se++){let fe=ae[se],be=r.convert(fe.format,fe.colorSpace),Q=r.convert(fe.type),te=T(fe.internalFormat,be,Q,fe.normalized,fe.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(b),te,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,b,W){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let fe=ae?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||fe.width!==b.width||fe.height!==b.height)&&(fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0),ae?we(b.depthTexture,0):ve(b.depthTexture,0);let be=se.__webglTexture,Q=It(b),te=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ge=b.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===os)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,be,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,be,0);else if(b.depthTexture.format===ps)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,be,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(E){let b=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ae=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=ae}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)Fe(b.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],E,0):Fe(b.__webglFramebuffer,E,0);else if(W){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=i.createRenderbuffer(),Qe(b.__webglDepthbuffer[ae],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qe(b.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,b,W){let ae=n.get(E);b!==void 0&&Me(ae.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ct(E)}function xt(E){let b=E.texture,W=n.get(E),ae=n.get(b);E.addEventListener("dispose",k),L(E);let se=E.textures,fe=E.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=b.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let te=0;te<b.mipmaps.length;te++)W.__webglFramebuffer[Q][te]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let Q=0,te=se.length;Q<te;Q++){let ge=n.get(se[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&_e(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let te=se[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let ge=r.convert(te.format,te.colorSpace),I=r.convert(te.type),ne=T(te.internalFormat,ge,I,te.normalized,te.colorSpace,E.isXRRenderTarget===!0),J=It(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,ne,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),rt(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Me(W.__webglFramebuffer[Q][te],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else Me(W.__webglFramebuffer[Q],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Q=0,te=se.length;Q<te;Q++){let ge=se[Q],I=n.get(ge),ne=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,I.__webglTexture),rt(ne,ge),Me(W.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+Q,ne,0),w(ge)&&_(ne)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),rt(Q,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Me(W.__webglFramebuffer[te],E,b,i.COLOR_ATTACHMENT0,Q,te);else Me(W.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Q,0);w(b)?_(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ct(E)}function F(E){let b=E.textures;for(let W=0,ae=b.length;W<ae;W++){let se=b[W];if(w(se)&&se.mipmapsAutoUpdate===!0){let fe=A(E),be=n.get(se).__webglTexture;t.bindTexture(fe,be),_(fe),t.unbindTexture()}}}let en=[];function at(E){if(E.samples>0){if(_e(E)===!1){let b=E.textures,W=E.width,ae=E.height,se=i.COLOR_BUFFER_BIT,fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(E),Q=b.length>1;if(Q)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let I=n.get(b[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,se,i.NEAREST),c===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&en.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let I=n.get(b[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function It(E){return Math.min(s.maxSamples,E.samples)}function _e(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Ge(E,b){let W=E.colorSpace,ae=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==lo&&W!==ms&&(pt.getTransfer(W)===_t?(ae!==oi||se!==Cn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),b}function Ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=G,this.getTextureUnits=V,this.setTextureUnits=le,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=we,this.rebindTextures=ut,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=z}function wS(i,e){function t(n,s=ms){let r,a=pt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lf)return i.BYTE;if(n===Pf)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Ff)return i.ALPHA;if(n===Uf)return i.RGB;if(n===oi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Wo||n===Xo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eh||n===th||n===nh||n===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sh||n===rh||n===ah||n===oh||n===lh||n===qo||n===ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sh||n===rh)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ah)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oh)return r.COMPRESSED_R11_EAC;if(n===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qo)return r.COMPRESSED_RG11_EAC;if(n===ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===vh||n===_h||n===bh||n===Sh||n===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ph)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wh||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wh)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Rh||n===Yo||n===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:TS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new od,p={},v=t.getContextAttributes(),w=null,_=null,A=[],T=[],x=new pe,M=null,L=null,R=new Nn;R.viewport=new ht;let P=new Nn;P.viewport=new ht;let k=[R,P],X=new Vc,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ve=A[j];return ve===void 0&&(ve=new ra,A[j]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(j){let ve=A[j];return ve===void 0&&(ve=new ra,A[j]=ve),ve.getGripSpace()},this.getHand=function(j){let ve=A[j];return ve===void 0&&(ve=new ra,A[j]=ve),ve.getHandSpace()};function $(j){let ve=T.indexOf(j.inputSource);if(ve===-1)return;let Re=A[ve];Re!==void 0&&(Re.update(j.inputSource,j.frame,l||a),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",O);for(let j=0;j<A.length;j++){let ve=T[j];ve!==null&&(T[j]=null,A[j].disconnect(ve))}C=null,z=null,g.reset();for(let j in p)delete p[j];if(e.setRenderTarget(w),d=null,u=null,f=null,s=null,_=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?ps:os,Be=v.stencil?vr:wi);let ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new kn(u.textureWidth,u.textureHeight,{format:oi,type:Cn,depthTexture:new us(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new kn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(j){for(let ve=0;ve<j.removed.length;ve++){let Re=j.removed[ve],Be=T.indexOf(Re);Be>=0&&(T[Be]=null,A[Be].disconnect(Re))}for(let ve=0;ve<j.added.length;ve++){let Re=j.added[ve],Be=T.indexOf(Re);if(Be===-1){for(let ze=0;ze<A.length;ze++)if(ze>=T.length){T.push(Re),Be=ze;break}else if(T[ze]===null){T[ze]=Re,Be=ze;break}if(Be===-1)break}let we=A[Be];we&&we.connect(Re)}}function U(j,ve){ve===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ve.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ve=j.near,Re=j.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),X.near=P.near=R.near=ve,X.far=P.far=R.far=Re,(C!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),C=X.near,z=X.far),X.layers.mask=j.layers.mask|6,R.layers.mask=X.layers.mask&-5,P.layers.mask=X.layers.mask&-3;let Be=j.parent,we=X.cameras;U(X,Be);for(let ze=0;ze<we.length;ze++)U(we[ze],Be);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),G(j,X,Be)};function G(j,ve,Re){Re===null?j.matrix.copy(ve.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(ve.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ve.projectionMatrix),j.projectionMatrixInverse.copy(ve.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=mc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(j){return p[j]};let V=null;function le(j,ve){if(h=ve.getViewerPose(l||a),m=ve,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Be=!1;Re.length!==X.cameras.length&&(X.cameras.length=0,Be=!0);for(let He=0;He<Re.length;He++){let rt=Re[He],lt=null;if(d!==null)lt=d.getViewport(rt);else{let me=f.getViewSubImage(u,rt);lt=me.viewport,He===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let re=k[He];re===void 0&&(re=new Nn,re.layers.enable(He),re.viewport=new ht,k[He]=re),re.matrix.fromArray(rt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(rt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(lt.x,lt.y,lt.width,lt.height),He===0&&(X.matrix.copy(re.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Be===!0&&X.cameras.push(re)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let He=f.getDepthInformation(Re[0]);He&&He.isValid&&He.texture&&g.init(He,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let He=0;He<Re.length;He++){let rt=Re[He].camera;if(rt){let lt=p[rt];lt||(lt=new So,p[rt]=lt);let re=f.getCameraImage(rt);lt.sourceTexture=re}}}}for(let Re=0;Re<A.length;Re++){let Be=T[Re],we=A[Re];Be!==null&&we!==void 0&&we.update(Be,ve,l||a)}V&&V(j,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}let De=new _0;De.setAnimationLoop(le),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}},ES=new Ze,I0=new $e;I0.set(-1,0,0,0,1,0,0,0,1);function RS(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,w,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),w=v.envMap,_=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(I0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CS(i,e,t,n){let s={},r={};function a(v,w){let _=w.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,w){let _=s[v.id];_===void 0&&(m(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let w=i.createBuffer(),_=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,_,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(v){let w=s[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,x=_.length;T<x;T++){let M=_[T];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)h(M[L],T,L,A);else h(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,_,A){if(u(v,w,_,A)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let L=0;L<x.length;L++){let R=x[L],P=y(R,!0);f(R,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,w,_){typeof v=="number"||typeof v=="boolean"?w[_]=v:v.isMatrix3?(w[_]=v.elements[0],w[_+1]=v.elements[1],w[_+2]=v.elements[2],w[_+3]=0,w[_+4]=v.elements[3],w[_+5]=v.elements[4],w[_+6]=v.elements[5],w[_+7]=0,w[_+8]=v.elements[6],w[_+9]=v.elements[7],w[_+10]=v.elements[8],w[_+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-_),_):v.toArray(w,_)}function u(v,w,_,A){let T=v.value,x=w+"_"+_;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let M=A[x],L=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(L=!0);return L}return d(T,A,x)}function d(v,w,_){if(w[_]===void 0)return typeof v=="number"||typeof v=="boolean"?w[_]=v:ArrayBuffer.isView(v)?w[_]=v.slice():w[_]=v.clone(),!0;{let A=w[_];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let w=v.uniforms,_=0,A=16;for(let x=0,M=w.length;x<M;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,P=L.length;R<P;R++){let k=L[R],X=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(w[x])||Array.isArray(k.value),z=_;for(let Y=0,O=X.length;Y<O;Y++){let U=X[Y],G=y(U,C),V=_%A,le=V%G.boundary,De=V+le;_+=le,De!==0&&A-De<G.storage&&(_+=A-De),Y===0&&(z=_),_+=G.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((_-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let T=_%A;return T>0&&(_+=A-T),v.__size=_,v.__cache={},this}function y(v,w){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var IS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function LS(){return Gi===null&&(Gi=new ca(IS,16,16,Bs,Zn),Gi.name="DFG_LUT",Gi.minFilter=mn,Gi.magFilter=mn,Gi.wrapS=ki,Gi.wrapT=ki,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Nh=class{constructor(e={}){let{canvas:t=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,g=new Set([Qc,jc,Jc]),p=new Set([Cn,wi,va,vr,$c,Zc]),v=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,k=null,X=null,C=null,z=null;this._outputColorSpace=sn;let $=0,Y=0,O=null,U=-1,G=null,V=new ht,le=new ht,De=null,j=new We(0),ve=0,Re=t.width,Be=t.height,we=1,ze=null,Ut=null,He=new ht(0,0,Re,Be),rt=new ht(0,0,Re,Be),lt=!1,re=new Ns,me=new vc,ue=!1,Ce=!1,Me=new Ze,Qe=new N,Fe=new ht,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function xt(){return O===null?we:1}let F=n;function en(S,D){return t.getContext(S,D)}let at,It,_e,Wt,Ge,Ye,E,b,W,ae,se,fe,be,Q,te,ge,I,ne,J,xe,he,de,Ue;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){let D="webgl2";if(F=en(D,S),F===null)throw en(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(S){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+S.message),S}function it(){at=new V1(F),at.init(),he=new wS(F,at),It=new L1(F,at,e,he),_e=new SS(F,at),It.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),X=F.createFramebuffer(),C=F.createFramebuffer(),z=F.createFramebuffer(),Wt=new X1(F),Ge=new lS,Ye=new MS(F,at,_e,Ge,It,he,Wt),E=new G1(R),b=new Yy(F),de=new C1(F,b),W=new H1(F,b,Wt,de),ae=new Y1(F,W,b,de,Wt),ne=new q1(F,It,Ye),te=new P1(Ge),se=new oS(R,E,at,It,de,te),fe=new RS(R,Ge),be=new hS,Q=new gS(at),I=new R1(R,E,_e,ae,m,c),ge=new bS(R,ae,It),Ue=new CS(F,Wt,It,_e),J=new I1(F,at,Wt),xe=new W1(F,at,Wt),Wt.programs=se.programs,R.capabilities=It,R.extensions=at,R.properties=Ge,R.renderLists=be,R.shadowMap=ge,R.state=_e,R.info=Wt}y!==Cn&&(L=new Z1(y,t.width,t.height,o,s,r));let oe=new ld(R,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(S){S!==void 0&&(we=S,this.setSize(Re,Be,!1))},this.getSize=function(S){return S.set(Re,Be)},this.setSize=function(S,D,Z=!0){if(oe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=S,Be=D,t.width=Math.floor(S*we),t.height=Math.floor(D*we),Z===!0&&(t.style.width=S+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Re*we,Be*we).floor()},this.setDrawingBufferSize=function(S,D,Z){Re=S,Be=D,we=Z,t.width=Math.floor(S*Z),t.height=Math.floor(D*Z),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(y===Cn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(V)},this.getViewport=function(S){return S.copy(He)},this.setViewport=function(S,D,Z,H){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,D,Z,H),_e.viewport(V.copy(He).multiplyScalar(xt()).round())},this.getScissor=function(S){return S.copy(rt)},this.setScissor=function(S,D,Z,H){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,D,Z,H),_e.scissor(le.copy(rt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(S){_e.setScissorTest(lt=S)},this.setOpaqueSort=function(S){ze=S},this.setTransparentSort=function(S){Ut=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,Z=!0){let H=0;if(S){let q=!1;if(O!==null){let Se=O.texture.format;q=g.has(Se)}if(q){let Se=O.texture.type,Ie=p.has(Se),ye=I.getClearColor(),Ee=I.getClearAlpha(),Ne=ye.r,je=ye.g,ft=ye.b;Ie?(v[0]=Ne,v[1]=je,v[2]=ft,v[3]=Ee,F.clearBufferuiv(F.COLOR,0,v)):(w[0]=Ne,w[1]=je,w[2]=ft,w[3]=Ee,F.clearBufferiv(F.COLOR,0,w))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),I.dispose(),be.dispose(),Q.dispose(),Ye.dispose(),Ge.dispose(),E.dispose(),ae.dispose(),W.dispose(),de.dispose(),Ue.dispose(),se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",fp),oe.removeEventListener("sessionend",dp),ir.stop()};function Oe(S){S.preventDefault(),Gf("WebGLRenderer: Context Lost."),P=!0}function nt(){Gf("WebGLRenderer: Context Restored."),P=!1;let S=Wt.autoReset,D=ge.enabled,Z=ge.autoUpdate,H=ge.needsUpdate,q=ge.type;it(),Wt.autoReset=S,ge.enabled=D,ge.autoUpdate=Z,ge.needsUpdate=H,ge.type=q}function Te(S){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wt(S){let D=S.target;D.removeEventListener("dispose",wt),un(D)}function un(S){As(S),Ge.remove(S)}function As(S){let D=Ge.get(S).programs;D!==void 0&&(D.forEach(function(Z){se.releaseProgram(Z)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,Z,H,q,Se){D===null&&(D=ct);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=Mx(S,D,Z,H,q);_e.setMaterial(H,Ie);let Ee=Z.index,Ne=1;if(H.wireframe===!0){if(Ee=W.getWireframeAttribute(Z),Ee===void 0)return;Ne=2}let je=Z.drawRange,ft=Z.attributes.position,Le=je.start*Ne,dt=(je.start+je.count)*Ne;Se!==null&&(Le=Math.max(Le,Se.start*Ne),dt=Math.min(dt,(Se.start+Se.count)*Ne)),Ee!==null?(Le=Math.max(Le,0),dt=Math.min(dt,Ee.count)):ft!=null&&(Le=Math.max(Le,0),dt=Math.min(dt,ft.count));let tn=dt-Le;if(tn<0||tn===1/0)return;de.setup(q,H,ye,Z,Ee);let Dt,Lt=J;if(Ee!==null&&(Dt=b.get(Ee),Lt=xe,Lt.setIndex(Dt)),q.isMesh)H.wireframe===!0?(_e.setLineWidth(H.wireframeLinewidth*xt()),Lt.setMode(F.LINES)):Lt.setMode(F.TRIANGLES);else if(q.isLine){let Tn=H.linewidth;Tn===void 0&&(Tn=1),_e.setLineWidth(Tn*xt()),q.isLineSegments?Lt.setMode(F.LINES):q.isLineLoop?Lt.setMode(F.LINE_LOOP):Lt.setMode(F.LINE_STRIP)}else q.isPoints?Lt.setMode(F.POINTS):q.isSprite&&Lt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Tn=q._multiDrawStarts,Pe=q._multiDrawCounts,Dn=q._multiDrawCount,yt=Ee?b.get(Ee).bytesPerElement:1,sr=Ge.get(H).currentProgram.getUniforms();for(let An=0;An<Dn;An++)sr.setValue(F,"_gl_DrawID",An),Lt.render(Tn[An]/yt,Pe[An])}else if(q.isInstancedMesh)Lt.renderInstances(Le,tn,q.count);else if(Z.isInstancedBufferGeometry){let Tn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Tn);Lt.renderInstances(Le,tn,Pe)}else Lt.render(Le,tn)};function up(S,D,Z,H){k!==null&&S.isNodeMaterial&&k.setObject(H,S),ue===!0&&te.setState(S,Z,!1),S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=bn,S.needsUpdate=!0,Ka(S,D,H),S.side=Os,S.needsUpdate=!0,Ka(S,D,H),S.side=Bn):Ka(S,D,H)}this.compile=function(S,D,Z=null){Z===null&&(Z=S),k!==null&&k.renderStart(S,D,Z),T=Q.get(Z),T.init(D),M.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),S!==Z&&S.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,ue=te.init(this.clippingPlanes,Ce),ue===!0&&te.setGlobalState(this.clippingPlanes,D),k!==null&&ge.render(T.state.shadowsArray,Z,D);let H=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let ye=Se[Ie];up(ye,Z,D,q),H.add(ye)}else up(Se,Z,D,q),H.add(Se)}),T=M.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(S,D,Z=null){let H=this.compile(S,D,Z);return new Promise(q=>{function Se(){if(H.forEach(function(Ie){let Ee=Ge.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Ie)}),H.size===0){q(S);return}setTimeout(Se,10)}at.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ru=null;function bx(S){Ru&&Ru(S)}function fp(){ir.stop()}function dp(){ir.start()}let ir=new _0;ir.setAnimationLoop(bx),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(S){Ru=S,oe.setAnimationLoop(S),S===null?ir.stop():ir.start()},oe.addEventListener("sessionstart",fp),oe.addEventListener("sessionend",dp),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(S,D);let Z=oe.enabled===!0&&oe.isPresenting===!0,H=L!==null&&(O===null||Z)&&L.begin(R,O);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,O),T=Q.get(S,M.length),T.init(D),T.state.textureUnits=Ye.getTextureUnits(),M.push(T),Me.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?me.setFromArrayCamera(D):re.setFromProjectionMatrix(Me,ri,D.reversedDepth),Ce=this.localClippingEnabled,ue=te.init(this.clippingPlanes,Ce),A=be.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Cu(Ie,D,-1/0,R.sortObjects)}Cu(S,D,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(ze,Ut),ut=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ut&&I.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),ue===!0&&te.beginShadows();let q=T.state.shadowsArray;if(ge.render(q,S,D),ue===!0&&te.endShadows(),(H&&L.hasRenderPass())===!1){let Ie=A.opaque,ye=A.transmissive;if(T.setupLights(),D.isArrayCamera){let Ee=D.cameras;if(ye.length>0)for(let Ne=0,je=Ee.length;Ne<je;Ne++){let ft=Ee[Ne];mp(Ie,ye,S,ft)}ut&&I.render(S);for(let Ne=0,je=Ee.length;Ne<je;Ne++){let ft=Ee[Ne];pp(A,S,ft,ft.viewport)}}else ye.length>0&&mp(Ie,ye,S,D),ut&&I.render(S),pp(A,S,D)}O!==null&&Y===0&&(Ye.updateMultisampleRenderTarget(O),Ye.updateRenderTargetMipmap(O)),H&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),de.resetDefaultState(),U=-1,G=null,M.pop(),M.length>0?(T=M[M.length-1],Ye.setTextureUnits(T.state.textureUnits),ue===!0&&te.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function Cu(S,D,Z,H){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ie=D.isArrayCamera?me:re;if(!S.frustumCulled||S.intersectsFrustum(Ie)){H&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Me);let ye=ae.update(S),Ee=S.material;Ee.visible&&A.push(S,ye,Ee,Z,Fe.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ie=D.isArrayCamera?me:re;if(!S.frustumCulled||S.intersectsFrustum(Ie)){let ye=ae.update(S),Ee=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Fe.copy(ye.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(Me)),Array.isArray(Ee)){let Ne=ye.groups;for(let je=0,ft=Ne.length;je<ft;je++){let Le=Ne[je],dt=Ee[Le.materialIndex];dt&&dt.visible&&A.push(S,ye,dt,Z,Fe.z,Le,D)}}else Ee.visible&&A.push(S,ye,Ee,Z,Fe.z,null,D)}}}let Se=S.children;for(let Ie=0,ye=Se.length;Ie<ye;Ie++)Cu(Se[Ie],D,Z,H)}function pp(S,D,Z,H){let{opaque:q,transmissive:Se,transparent:Ie}=S;T.setupLightsView(Z),ue===!0&&te.setGlobalState(R.clippingPlanes,Z),H&&_e.viewport(V.copy(H)),q.length>0&&Il(q,D,Z),Se.length>0&&Il(Se,D,Z),Ie.length>0&&Il(Ie,D,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function mp(S,D,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Le=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new kn(1,1,{generateMipmaps:!0,type:Le?Zn:Cn,minFilter:ds,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Se=T.state.transmissionRenderTarget[H.id],Ie=H.viewport||V;Se.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(j),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),ut&&I.render(Z);let je=R.toneMapping;R.toneMapping=zi;let ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ue===!0&&te.setGlobalState(R.clippingPlanes,H),Il(S,Z,H),Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se),at.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let dt=0,tn=D.length;dt<tn;dt++){let Dt=D[dt],{object:Lt,geometry:Tn,material:Pe,group:Dn}=Dt;if(Pe.side===Bn&&Lt.layers.test(H.layers)){let yt=Pe.side;Pe.side=bn,Pe.needsUpdate=!0,gp(Lt,Z,H,Tn,Pe,Dn),Pe.side=yt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(Ye.updateMultisampleRenderTarget(Se),Ye.updateRenderTargetMipmap(Se))}R.setRenderTarget(ye,Ee,Ne),R.setClearColor(j,ve),ft!==void 0&&(H.viewport=ft),R.toneMapping=je}function Il(S,D,Z){let H=D.isScene===!0?D.overrideMaterial:null;for(let q=0,Se=S.length;q<Se;q++){let Ie=S[q],{object:ye,geometry:Ee,group:Ne}=Ie,je=Ie.material;je.allowOverride===!0&&H!==null&&(je=H),ye.layers.test(Z.layers)&&gp(ye,D,Z,Ee,je,Ne)}}function gp(S,D,Z,H,q,Se){k!==null&&q.isNodeMaterial&&k.setObject(S,q),S.onBeforeRender(R,D,Z,H,q,Se),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(R,D,Z,H,S,Se),q.transparent===!0&&q.side===Bn&&q.forceSinglePass===!1?(q.side=bn,q.needsUpdate=!0,R.renderBufferDirect(Z,D,H,q,S,Se),q.side=Os,q.needsUpdate=!0,R.renderBufferDirect(Z,D,H,q,S,Se),q.side=Bn):R.renderBufferDirect(Z,D,H,q,S,Se),S.onAfterRender(R,D,Z,H,q,Se)}function xp(S){let D=0;for(let Z of S)Z.texture!==null&&D++;return D}function Ka(S,D,Z){D.isScene!==!0&&(D=ct);let H=Ge.get(S),q=T.state.lights,Se=T.state.shadowsArray,Ie=q.state.version,ye=se.getParameters(S,q.state,Se,D,Z,T.state.lightProbeGridArray),Ee=se.getProgramCacheKey(ye),Ne=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=E.get(S.envMap||H.environment,je),H.envMapRotation=H.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",wt),Ne=new Map,H.programs=Ne,H.programVariants=new Map);let ft=Ne.get(Ee);if(ft!==void 0){if(H.currentProgram===ft&&H.lightsStateVersion===Ie)return vp(S,ye),ft}else ye.uniforms=se.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,Z,ye),S.onBeforeCompile(ye,R),ft=se.acquireProgram(ye,Ee),Ne.set(Ee,ft),H.uniforms=ye.uniforms;let Le=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=te.uniform),vp(S,ye),H.needsLights=Tx(S),H.lightsStateVersion=Ie,H.needsLights&&(Le.ambientLightColor.value=q.state.ambient,Le.lightProbe.value=q.state.probe,Le.sunLights.value=q.state.sun,Le.sunLightShadows.value=q.state.sunShadow,Le.directionalLights.value=q.state.directional,Le.directionalLightShadows.value=q.state.directionalShadow,Le.spotLights.value=q.state.spot,Le.spotLightShadows.value=q.state.spotShadow,Le.rectAreaLights.value=q.state.rectArea,Le.ltc_1.value=q.state.rectAreaLTC1,Le.ltc_2.value=q.state.rectAreaLTC2,Le.pointLights.value=q.state.point,Le.pointLightShadows.value=q.state.pointShadow,Le.hemisphereLights.value=q.state.hemi,Le.sunShadowMatrix.value=q.state.sunShadowMatrix,Le.sunShadowCascade.value=q.state.sunShadowCascade,Le.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Le.spotLightMatrix.value=q.state.spotLightMatrix,Le.spotLightMap.value=q.state.spotLightMap,Le.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=xp(T.state.lightProbeGridArray),H.currentProgram=ft,H.uniformsList=null,ft}function Sx(S,D,Z,H,q){let Se=Ge.get(S),Ie=Se.currentProgram.id+","+H+","+q,ye=Se.programVariants.get(Ie);return ye===void 0?(ye=Ka(S,D,Z),Se.programVariants.set(Ie,ye)):(Se.currentProgram=ye,Se.uniformsList=null,Se.outputColorSpace=H,Se.toneMapping=q),ye}function yp(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=_a.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function vp(S,D){let Z=Ge.get(S);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Mx(S,D,Z,H,q){D.isScene!==!0&&(D=ct),Ye.resetTextureUnits();let Se=D.fog,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,ye=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:pt.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=E.get(H.envMap||Ie,Ee),je=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ft=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,tn=!!Z.morphAttributes.color,Dt=zi;H.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tn=Lt!==void 0?Lt.length:0,Pe=Ge.get(H),Dn=T.state.lights;if(ue===!0&&(Ce===!0||S!==G)){let zt=S===G&&H.id===U;te.setState(H,S,zt)}let yt=!1,sr=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Dn.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==Ne||H.fog===!0&&Pe.fog!==Se||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==te.numPlanes||Pe.numIntersection!==te.numIntersection)||Pe.vertexAlphas!==je||Pe.vertexTangents!==ft||Pe.morphTargets!==Le||Pe.morphNormals!==dt||Pe.morphColors!==tn||Pe.morphTargetsCount!==Tn||Pe.numLightProbeGrids!==xp(T.state.lightProbeGridArray)?yt=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==Dt)&&(sr=!0):(yt=!0,Pe.__version=H.version);let An=Pe.currentProgram;(yt===!0||sr===!0)&&(An=sr===!0?Sx(H,D,q,ye,Dt):Ka(H,D,q),k&&H.isNodeMaterial&&k.onUpdateProgram(H,An,Pe));let Ll=!1,Es=!1,rr=!1,gt=An.getUniforms(),vn=Pe.uniforms;if(_e.useProgram(An.program)&&(Ll=!0,Es=!0,rr=!0),H.id!==U&&(U=H.id,Es=!0),Ll||G!==S){_e.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(F,"projectionMatrix",S.projectionMatrix),gt.setValue(F,"viewMatrix",S.matrixWorldInverse);let fn=gt.map.cameraPosition;fn!==void 0&&fn.setValue(F,Qe.setFromMatrixPosition(S.matrixWorld)),It.logarithmicDepthBuffer&&gt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,Es=!0,rr=!0)}if(Pe.needsLights&&(Dn.state.sunShadowMap.length>0&&gt.setValue(F,"sunShadowMap",Dn.state.sunShadowMap,Ye),Dn.state.directionalShadowMap.length>0&&gt.setValue(F,"directionalShadowMap",Dn.state.directionalShadowMap,Ye),Dn.state.spotShadowMap.length>0&&gt.setValue(F,"spotShadowMap",Dn.state.spotShadowMap,Ye),Dn.state.pointShadowMap.length>0&&gt.setValue(F,"pointShadowMap",Dn.state.pointShadowMap,Ye)),q.isSkinnedMesh){gt.setOptional(F,q,"bindMatrix"),gt.setOptional(F,q,"bindMatrixInverse");let zt=q.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),gt.setValue(F,"boneTexture",zt.boneTexture,Ye))}q.isBatchedMesh&&(gt.setOptional(F,q,"batchingTexture"),gt.setValue(F,"batchingTexture",q._matricesTexture,Ye),gt.setOptional(F,q,"batchingIdTexture"),gt.setValue(F,"batchingIdTexture",q._indirectTexture,Ye),gt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&gt.setValue(F,"batchingColorTexture",q._colorsTexture,Ye));let xi=Z.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ne.update(q,Z,An),(Es||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,gt.setValue(F,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(vn.envMapIntensity.value=D.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=LS()),Es){if(gt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&wx(vn,rr),Se&&H.fog===!0&&fe.refreshFogUniforms(vn,Se),fe.refreshMaterialUniforms(vn,H,we,Be,T.state.transmissionRenderTarget[S.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let zt=_,fn=0;for(let es of T.state.lightProbeGridArray)es.texture!==null&&(zt.textures[fn]=es.texture,zt.min[fn]=es.boundingBox.min,zt.max[fn]=es.boundingBox.max,zt.resolution[fn]=es.resolution,fn++);for(let es in zt)zt[es].length=fn;vn.probesSH.value=zt.textures,vn.probesMin.value=zt.min,vn.probesMax.value=zt.max,vn.probesResolution.value=zt.resolution}_a.upload(F,yp(Pe),vn,Ye)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_a.upload(F,yp(Pe),vn,Ye),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(F,"center",q.center),gt.setValue(F,"modelViewMatrix",q.modelViewMatrix),gt.setValue(F,"normalMatrix",q.normalMatrix),gt.setValue(F,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let zt=H.uniformsGroups;for(let fn=0,es=zt.length;fn<es;fn++){let bp=zt[fn];Ue.update(bp,An),Ue.bind(bp,An)}}return An}function wx(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Tx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(S,D,Z){let H=Ge.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(S.texture).__webglTexture=D,Ge.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let Z=Ge.get(S);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,Z=0){O=S,$=D,Y=Z;let H=null,q=!1,Se=!1;if(S){let ye=Ge.get(S);if(ye.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,ye.__webglFramebuffer),V.copy(S.viewport),le.copy(S.scissor),De=S.scissorTest,_e.viewport(V),_e.scissor(le),_e.setScissorTest(De),U=-1;return}else if(ye.__webglFramebuffer===void 0)Ye.setupRenderTarget(S);else if(ye.__hasExternalTextures)Ye.rebindTextures(S,Ge.get(S.texture).__webglTexture,Ge.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let je=S.depthTexture;if(ye.__boundDepthTexture!==je){if(je!==null&&Ge.has(je)&&(S.width!==je.image.width||S.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(S)}}let Ee=S.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Ne=Ge.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[D])?H=Ne[D][Z]:H=Ne[D],q=!0):S.samples>0&&Ye.useMultisampledRTT(S)===!1?H=Ge.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[Z]:H=Ne,V.copy(S.viewport),le.copy(S.scissor),De=S.scissorTest}else V.copy(He).multiplyScalar(we).floor(),le.copy(rt).multiplyScalar(we).floor(),De=lt;if(Z!==0&&(H=X),_e.bindFramebuffer(F.FRAMEBUFFER,H)&&_e.drawBuffers(S,H),_e.viewport(V),_e.scissor(le),_e.setScissorTest(De),q){let ye=Ge.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,Z)}else if(Se){let ye=D;for(let Ee=0;Ee<S.textures.length;Ee++){let Ne=Ge.get(S.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,Z,ye)}}else if(S!==null&&Z!==0){let ye=Ge.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,Z)}U=-1};function _p(S){let D=Ge.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=It.textureFormatReadable(S.format),D.__typeReadable=It.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,Z,H,q,Se,Ie,ye=0){if(!(S&&S.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){_e.bindFramebuffer(F.FRAMEBUFFER,Ee);try{let Ne=S.textures[ye],je=Ne.format,ft=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let Le=_p(Ne);if(Le.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-H&&Z>=0&&Z<=S.height-q&&F.readPixels(D,Z,H,q,he.convert(je),he.convert(ft),Se)}finally{let Ne=O!==null?Ge.get(O).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,D,Z,H,q,Se,Ie,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(D>=0&&D<=S.width-H&&Z>=0&&Z<=S.height-q){_e.bindFramebuffer(F.FRAMEBUFFER,Ee);let Ne=S.textures[ye],je=Ne.format,ft=Ne.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ye);let Le=_p(Ne);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(D,Z,H,q,he.convert(je),he.convert(ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let tn=O!==null?Ge.get(O).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,tn);let Dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vm(F,Dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(dt),F.deleteSync(Dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(S.image.width*H),Se=Math.floor(S.image.height*H),Ie=D!==null?D.x:0,ye=D!==null?D.y:0;Ye.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ie,ye,q,Se),_e.unbindTexture()},this.copyTextureToTexture=function(S,D,Z=null,H=null,q=0,Se=0){let Ie,ye,Ee,Ne,je,ft,Le,dt,tn,Dt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(Z!==null)Ie=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,je=Z.min.y,ft=Z.isBox3?Z.min.z:0;else{let gt=Math.pow(2,-q);Ie=Math.floor(Dt.width*gt),ye=Math.floor(Dt.height*gt),S.isDataArrayTexture?Ee=Dt.depth:S.isData3DTexture?Ee=Math.floor(Dt.depth*gt):Ee=1,Ne=0,je=0,ft=0}H!==null?(Le=H.x,dt=H.y,tn=H.z):(Le=0,dt=0,tn=0);let Lt=he.convert(D.format),Tn=he.convert(D.type),Pe;D.isData3DTexture?(Ye.setTexture3D(D,0),Pe=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ye.setTexture2DArray(D,0),Pe=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(D,0),Pe=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Dn=_e.getParameter(F.UNPACK_ROW_LENGTH),yt=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),sr=_e.getParameter(F.UNPACK_SKIP_PIXELS),An=_e.getParameter(F.UNPACK_SKIP_ROWS),Ll=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),_e.pixelStorei(F.UNPACK_SKIP_ROWS,je),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,ft);let Es=S.isDataArrayTexture||S.isData3DTexture,rr=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let gt=Ge.get(S),vn=Ge.get(D),xi=Ge.get(gt.__renderTarget),zt=Ge.get(vn.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let fn=0;fn<Ee;fn++)Es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(S).__webglTexture,q,ft+fn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(D).__webglTexture,Se,tn+fn)),F.blitFramebuffer(Ne,je,Ne+Ie,je+ye,Le,dt,Le+Ie,dt+ye,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Ge.has(S)){let gt=Ge.get(S),vn=Ge.get(D);_e.bindFramebuffer(F.READ_FRAMEBUFFER,C),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let xi=0;xi<Ee;xi++)Es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.__webglTexture,q,ft+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q),rr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,Se,tn+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,Se),q!==0?F.blitFramebuffer(Ne,je,Ne+Ie,je+ye,Le,dt,Le+Ie,dt+ye,F.COLOR_BUFFER_BIT,F.NEAREST):rr?F.copyTexSubImage3D(Pe,Se,Le,dt,tn+xi,Ne,je,Ie,ye):F.copyTexSubImage2D(Pe,Se,Le,dt,Ne,je,Ie,ye);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rr?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Pe,Se,Le,dt,tn,Ie,ye,Ee,Lt,Tn,Dt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,Se,Le,dt,tn,Ie,ye,Ee,Lt,Dt.data):F.texSubImage3D(Pe,Se,Le,dt,tn,Ie,ye,Ee,Lt,Tn,Dt):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,Le,dt,Ie,ye,Lt,Tn,Dt.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,Le,dt,Dt.width,Dt.height,Lt,Dt.data):F.texSubImage2D(F.TEXTURE_2D,Se,Le,dt,Ie,ye,Lt,Tn,Dt);_e.pixelStorei(F.UNPACK_ROW_LENGTH,Dn),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,sr),_e.pixelStorei(F.UNPACK_SKIP_ROWS,An),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,Ll),Se===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Pe),_e.unbindTexture()},this.initRenderTarget=function(S){Ge.get(S).__webglFramebuffer===void 0&&Ye.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ye.setTextureCube(S,0):S.isData3DTexture?Ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ye.setTexture2DArray(S,0):Ye.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){$=0,Y=0,O=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var jo={names:["hips","spine","chest","neck","head","clavL","arm1L","arm2L","fore1L","fore2L","handL","thighL","shinL","footL","toeL","clavR","arm1R","arm2R","fore1R","fore2R","handR","thighR","shinR","footR","toeR"],who:{man:{bones:{jaw:[0,1.70955,.06566],lipU:[0,1.66679,.16829],lipD:[0,1.67472,.17362],clavL:[.02454,1.51826,.0266],arm1L:[.21829,1.48806,.02116],fore1L:[.40128,1.28451,.01883],handL:[.54553,1.14703,.22381],arm2L:[.26952,1.43328,.01752],fore2L:[.47341,1.21577,.12132],thighL:[.11671,1.00298,-.00592],shinL:[.15681,.55191,.03101],footL:[.21192,.07687,.0183],toeL:[.22604,.02987,.16712],tipL:[.64517,1.03569,.40348],toetipL:[.2113,.01508,.23053],clavR:[-.02454,1.51826,.0266],arm1R:[-.21829,1.48806,.02116],fore1R:[-.40128,1.28451,.01883],handR:[-.54553,1.14703,.22381],arm2R:[-.26952,1.43328,.01752],fore2R:[-.47341,1.21577,.12132],thighR:[-.11671,1.00298,-.00592],shinR:[-.15681,.55191,.03101],footR:[-.21192,.07687,.0183],toeR:[-.22604,.02987,.16712],tipR:[-.64517,1.03569,.40348],toetipR:[-.2113,.01508,.23053],hips:[0,1.04025,-.00592],spine:[0,1.10094,-.02875],chest:[0,1.23,-.02794],neck:[0,1.5983,.01438],head:[0,1.70174,.05056]},H:1.86,lod:[{n:17891,t:35060,pos:0,nrm:107348,za:178912,si:250476,sw:322040,idx:393604},{n:3696,t:7005,pos:603964,nrm:626140,za:640924,si:655708,sw:670492,idx:685276},{n:1440,t:2618,pos:727308,nrm:735948,za:741708,si:747468,sw:753228,idx:758988}],eye:[.0312,1.7448,.1369]},woman:{bones:{jaw:[0,1.59217,.05967],lipU:[0,1.5577,.15285],lipD:[0,1.56707,.15885],clavL:[.02625,1.39211,.02287],arm1L:[.17004,1.37436,.0226],fore1L:[.34266,1.18772,.02677],handL:[.46387,1.05367,.17746],arm2L:[.23062,1.31069,.02019],fore2L:[.40327,1.12069,.10211],thighL:[.09869,.90581,.01742],shinL:[.1439,.51487,.05196],footL:[.1716,.07155,.02714],toeL:[.18576,.02559,.15223],tipL:[.54541,.95301,.31419],toetipL:[.17398,.01224,.20437],clavR:[-.02625,1.39211,.02287],arm1R:[-.17004,1.37436,.0226],fore1R:[-.34266,1.18772,.02677],handR:[-.46387,1.05367,.17746],arm2R:[-.23062,1.31069,.02019],fore2R:[-.40327,1.12069,.10211],thighR:[-.09869,.90581,.01742],shinR:[-.1439,.51487,.05196],footR:[-.1716,.07155,.02714],toeR:[-.18576,.02559,.15223],tipR:[-.54541,.95301,.31419],toetipR:[-.17398,.01224,.20437],hips:[0,.94379,.01742],spine:[0,.99376,-.0274],chest:[0,1.14709,.00927],neck:[-0,1.46918,-.00137],head:[0,1.59021,.04435]},H:1.74,lod:[{n:17888,t:35050,pos:774696,nrm:882024,za:953576,si:1025128,sw:1096680,idx:1168232},{n:3688,t:7002,pos:1378532,nrm:1400660,za:1415412,si:1430164,sw:1444916,idx:1459668},{n:1441,t:2618,pos:1501680,nrm:1510328,za:1516092,si:1521856,sw:1527620,idx:1533384}],eye:[.031,1.6261,.1199]}}};var kh={F:96,bones:["hips","spine","chest","neck","head","clavL","armL","foreL","handL","thighL","shinL","footL","clavR","armR","foreR","handR","thighR","shinR","footR"],strokes:{}};var wa=N,Sr=rn,Ma=jo.names,Hi=i=>Ma.indexOf(i),N0={};function F0(i){for(let e in jo.who)N0[e]=jo.who[e].lod.map(t=>{let n=new Vt,s=new Int16Array(i,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let a=0;a<r.length;a++)r[a]=s[a]/16e3;n.setAttribute("position",new Tt(r,3)),n.setAttribute("normal",new Tt(new Int8Array(i,t.nrm,t.n*4),4,!0));{let a=new Int8Array(i,t.nrm,t.n*4),o=new Uint8Array(t.n);for(let c=0;c<t.n;c++)o[c]=a[c*4+3]*2;n.setAttribute("jaw",new Tt(o,1,!0))}return n.setAttribute("za",new Tt(new Uint8Array(i,t.za,t.n*4),4)),n.setAttribute("skinIndex",new Tt(new Uint8Array(i,t.si,t.n*4),4)),n.setAttribute("skinWeight",new Tt(new Uint8Array(i,t.sw,t.n*4),4,!0)),n.setIndex(new Tt(new Uint16Array(i,t.idx,t.t*3),1)),n.boundingSphere=new Xn(new wa(0,.9,0),3),n})}var Ta=kh.bones,Kn=i=>Ta.indexOf(i),NS=Ta.length,FS=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);let n=new Int16Array(t.buffer),s=new Float32Array(n.length);for(let r=0;r<n.length;r++)s[r]=n[r]/32e3;return s},US={};for(let i in kh.strokes)US[i]=FS(kh.strokes[i].d);var gs=()=>Array.from({length:NS},()=>new Sr),A2=new Sr,E2=new Sr;var Ti={spine:"hips",chest:"spine",neck:"chest",head:"neck"};for(let i of"LR")Ti["clav"+i]="chest",Ti["arm1"+i]="clav"+i,Ti["arm2"+i]="arm1"+i,Ti["fore1"+i]="arm2"+i,Ti["fore2"+i]="fore1"+i,Ti["hand"+i]="fore2"+i,Ti["thigh"+i]="hips",Ti["shin"+i]="thigh"+i,Ti["foot"+i]="shin"+i,Ti["toe"+i]="foot"+i;var L0=(i,e,t)=>{let n=e.x*t.x+e.y*t.y+e.z*t.z;return i.set(t.x*n,t.y*n,t.z*n,e.w),i.length()<1e-6?i.identity():i.normalize()},P0=new Sr,D0=new wa,Oh=new Sr,Bh=new Sr,cd=new Sr,zh=class{constructor(e){this.look=e;let t=e.girl?"woman":"man",n=jo.who[t];this.J=Ma.map(r=>new wa(...n.bones[r])),this.H=n.H,this.M=n,this.bones=Ma.map((r,a)=>{let o=new la;return o.name=r,o.position.copy(this.J[a]),o}),this.par=Ma.map(r=>Hi(Ti[r]||"x")),this.group=new Fn;for(let r of this.bones)this.group.add(r);this.skel=new xo(this.bones,this.J.map(r=>new Ze().makeTranslation(-r.x,-r.y,-r.z))),this.mat=OS(e,n),this.geo=N0[t],this.mesh=new go(this.geo[e.lod||0],this.mat),this.mesh.bind(this.skel,new Ze),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.group.add(this.mesh),this.order=[];let s=new Set;for(;this.order.length<Ma.length;)Ma.forEach((r,a)=>{!s.has(a)&&(this.par[a]<0||s.has(this.par[a]))&&(s.add(a),this.order.push(a))});this.ax={};for(let r of"LR")this.ax["arm"+r]=this.J[Hi("fore1"+r)].clone().sub(this.J[Hi("arm1"+r)]).normalize(),this.ax["fore"+r]=this.J[Hi("hand"+r)].clone().sub(this.J[Hi("fore1"+r)]).normalize()}lod(e){this.mesh.geometry=this.geo[e]}set(e,t){let n=this.bones,s=(a,o)=>n[Hi(a)].quaternion.copy(o),r=a=>e[Kn(a)];for(let a of["hips","spine","chest","neck","head"])s(a,r(a));for(let a of"LR"){s("clav"+a,r("clav"+a)),s("thigh"+a,r("thigh"+a)),s("shin"+a,r("shin"+a)),s("foot"+a,r("foot"+a)),s("toe"+a,r("foot"+a));let o=r("arm"+a),c=r("clav"+a);Oh.copy(c).invert().multiply(o),L0(Bh,Oh,this.ax["arm"+a]),cd.slerpQuaternions(P0,Bh,-0+.55).invert(),n[Hi("arm1"+a)].quaternion.copy(o).multiply(cd),s("arm2"+a,o);let l=r("fore"+a),h=r("hand"+a);Oh.copy(l).invert().multiply(h),L0(Bh,Oh,this.ax["fore"+a]),s("fore1"+a,l),n[Hi("fore2"+a)].quaternion.copy(l).multiply(cd.slerpQuaternions(P0,Bh,.6)),s("hand"+a,h)}for(let a of this.order){let o=this.par[a];if(o<0){n[a].position.copy(t);continue}D0.copy(this.J[a]).sub(this.J[o]).applyQuaternion(n[o].quaternion),n[a].position.copy(n[o].position).add(D0)}}at(e,t=new wa){if(e.startsWith("toetip")){let n=e.at(-1),s=Hi("toe"+n),r=this.M.bones[e];return t.set(...r||[this.J[s].x,.01,this.J[s].z+.07]).sub(this.J[s]),t.applyQuaternion(this.bones[s].quaternion).add(this.bones[s].position)}return t.copy(this.bones[Hi(e)].position)}dispose(){this.mat.dispose(),this.group.removeFromParent()}},kS=`varying vec3 vR;varying vec3 vRN;varying vec2 vZA;varying vec2 vLimb;uniform vec3 cSkin,cA,cB,cC,cCap,cLens;uniform vec4 fit;uniform vec4 knee;uniform float girl,style,open;uniform vec4 mouth;uniform sampler2D capTex;float gR=.5,gW=0.;
float ss(float a,float b,float x){return smoothstep(a,b,x);}float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 paint(){ float z=floor(vZA.x+.5);vec3 p=vR;float ax=abs(p.x),fw=max(length(vec2(dFdx(p.y),dFdy(p.y))),length(vec2(dFdx(p.x),dFdy(p.x))));vec3 c=cSkin; if(z<.5){ gR=.46;gW=1.; float m=vn(p.xy*38.)*.5+vn(p.zy*61.)*.5;c*=.95+.10*m;
  // hands, feet, elbows and knees are a little redder
  float ex=ss(.52,.60,ax)+ss(.10,.03,p.y);c=mix(c,c*vec3(1.08,.84,.78),.45*clamp(ex,0.,1.)); float lp=ss(.020,.010,length(vec2(ax*.62,p.y-fit.w)))*step(.05,p.z);c=mix(c,c*vec3(.98,.62,.62),.55*lp);
  {vec2 mq=vec2(p.x/.030,(p.y-mouth.x)/.022);float inm=ss(1.25,.8,length(mq))*ss(mouth.y-.013,mouth.y-.020,p.z);c=mix(c,vec3(.10,.012,.014),inm*ss(.02,.2,open));}
  // the suit: from the collar bones to above the knee, no sleeves
  float t=p.y; float neckY=p.z>0.?fit.y-.075:fit.y-.050; float open=length(vec2(p.x/.085,max(0.,t-neckY+.02)/.02))-1.; float hole=t>neckY-.02?length(vec2(max(0.,abs(p.x)-.0)/.078,1.)):0.; float s=t-knee.x; s=min(s,(.44-vLimb.x)*.11); s=min(s,(.30-vLimb.y)*.11); float cut=neckY+1.9*max(0.,ax-.060)-t; s=min(s,ax<.13?cut:9.); float on=ss(-fw,fw,s); vec3 k=cA; float side=ax-.62*fit.x-.02*sin((t-.8)*5.); 
  if(style<.5){k=mix(cA,cB,ss(-fw,fw,ax-(.105+.05*sin((t-.55)*4.4))));} else if(style<1.5){float w=p.x*.9+t;k=mix(cA,cB,ss(-fw,fw,sin(w*24.)-.55));k=mix(k,cA,step(1.15,t));} else if(style<2.5){k=mix(cA,cB,ss(-.25,.25,sin(t*7.+p.x*9.)+.7*sin(p.x*13.-t*5.)));} else {k=mix(cA,cB,ss(fit.y-.20,knee.x+.1,t));}
  float seam=ss(.0035+fw,.0015,abs(s-.006));k=mix(k,cC,seam*.9);k*=.93+.07*vn(p.xy*900.); gR=mix(gR,.38,on);gW=mix(gW,.6,on);c=mix(c,k,on); }
 else if(z<1.5){ gR=.24;gW=.2;c=cCap; vec2 uv=vec2((p.z*(p.x>0.?-1.:1.))/.20+.5,(p.y-fit.z+.055)/.13);if(abs(vRN.x)>.35&&uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec4 x=texture2D(capTex,uv);c=mix(c,x.rgb,x.a);} }
 else if(z<2.5){gR=.06;c=cLens*(.25+.75*ss(-.02,.02,p.y-fit.z));} else {gR=.35;c=cC*.9;} return c;}`;function OS(i,e){let t=e.bones,n={cSkin:{value:new We(i.skin)},cA:{value:new We(i.a)},cB:{value:new We(i.b)},cC:{value:new We(i.c||"#ffffff")},cCap:{value:new We(i.cap||i.a)},cLens:{value:new We(i.lens||"#1c3a8c")},fit:{value:new ht(t.arm1L[0]-.022,t.neck[1]-.03,e.eye[1],e.eye[1]-.075)},knee:{value:new ht(t.shinL[1]+.09,0,0,0)},girl:{value:i.girl?1:0},style:{value:i.style||0},capTex:{value:BS(i)},open:{value:0},hinge:{value:new wa(...t.jaw)},mouth:{value:new ht((t.lipU[1]+t.lipD[1])/2,Math.max(t.lipU[2],t.lipD[2]),0,0)},water:{value:-99},wet:{value:.75},time:{value:0},sunV:{value:new wa(0,1,0)}},s=new No({roughness:.5,clearcoat:0,envMapIntensity:1});return s.userData.u=n,s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 za;attribute float jaw;uniform float open;uniform vec3 hinge;varying vec3 vR;varying vec3 vRN;varying vec2 vZA;varying vec2 vLimb;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;vRN=normal;{float a=open*.42*jaw,c=cos(a),d=sin(a);vec3 h=transformed-hinge;transformed=hinge+vec3(h.x,c*h.y-d*h.z,d*h.y+c*h.z);transformed.z-=open*jaw*.004;}vZA=vec2(za.x,za.y/255.);vLimb=za.zw/255.;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+kS+`
varying vec3 vW;uniform float wet,time;`).replace("#include <color_fragment>","diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(gR,gR*.55,wet*step(vZA.x,.5));").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float ao=vZA.y;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;reflectedLight.directDiffuse*=mix(1.,ao,.35);if(vZA.x<.5)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.10,.028,.014)*ao*gW;`)},s.customProgramCacheKey=()=>"swimmer1",s}function BS(i){let e=document.createElement("canvas");e.width=256,e.height=168;let t=e.getContext("2d");t.clearRect(0,0,256,168),t.textAlign="center",t.textBaseline="middle",t.font='400 76px "Lilita One",Arial Black,sans-serif',t.fillStyle=i.capInk||"#fff",t.fillText(i.capText||"K",128,58);let n=new Bi(e);return n.colorSpace=sn,n}var xs=N,W0=rn,{PI:I2,cos:L2,sin:P2,min:D2,max:N2,exp:zS}=Math,Qo=[[0,[.12,.06,1],[-.04,-.32,.95],[-.03,-.36,.93],[0,-.93,-.36],.8,.1],[.08,[.05,-.02,1],[-.02,-.16,.99],[-.02,-.14,.99],[0,-.99,-.14],.95,-.1],[.2,[.02,-.06,1],[0,-.16,.98],[0,-.16,.98],[0,-.98,-.16],1,-.14],[.38,[.04,-.1,1],[.01,-.24,.97],[.01,-.32,.94],[0,-.94,-.32],1,-.14],[.445,[.26,-.2,.95],[.02,-.74,.67],[.02,-.88,.47],[0,-.47,-.88],.85,-.1],[.495,[.55,-.36,.75],[-.1,-.98,.16],[-.08,-.99,.04],[0,-.04,-1],.6,-.04],[.545,[.74,-.56,.14],[-.32,-.92,-.2],[-.26,-.96,.02],[0,.02,-1],.36,0],[.6,[.64,-.48,-.56],[-.26,-.78,-.56],[-.18,-.95,-.24],[-.05,.24,-.97],.18,.06],[.655,[.42,-.24,-.86],[-.06,-.46,-.88],[-.02,-.74,-.67],[-.1,.67,-.74],.05,.14],[.715,[.32,.2,-.92],[.02,-.36,-.93],[.02,-.4,-.91],[-.78,.6,-.18],0,.28],[.77,[.38,.54,-.75],[.1,-.42,-.9],[.08,-.44,-.89],[-.74,.66,-.1],.02,.4],[.82,[.44,.8,-.42],[.22,-.46,-.86],[.18,-.5,-.84],[-.66,.66,-.32],.08,.44],[.87,[.44,.9,.06],[.42,-.62,-.62],[.34,-.74,-.56],[-.5,.26,-.8],.18,.4],[.91,[.42,.82,.4],[.36,-.86,.24],[.28,-.94,.1],[-.24,-.04,-.97],.34,.32],[.955,[.28,.48,.84],[.1,-.62,.78],[.06,-.72,.68],[0,-.68,-.73],.6,.22]],el=120,GS=[];{let i=[];for(let t=0;t<el;t++){let n=t/el,s=Qo.length-1;for(;Qo[s][0]>n;)s--;let r=Qo[s],a=Qo[(s+1)%Qo.length],o=(n-r[0])/((a[0]-r[0]+1)%1),c=[];for(let l=1;l<5;l++)for(let h=0;h<3;h++)c.push(r[l][h]+(a[l][h]-r[l][h])*o);c.push(r[5]+(a[5]-r[5])*o,r[6]+(a[6]-r[6])*o),i.push(c)}let e=2;for(let t=0;t<el;t++){let n=new Array(14).fill(0),s=0;for(let r=-8;r<=8;r++){let a=zS(-r*r/2/e/e);s+=a;let o=i[(t+r+el)%el];for(let c=0;c<14;c++)n[c]+=o[c]*a}GS.push(n.map(r=>r/s))}}var F2=new Array(14);var X0=null,q0=i=>{X0=i},VS=new Ze,U0=new xs,tl=new xs,hd=new xs,k0=(i,e,t)=>(tl.copy(e).normalize(),hd.copy(t).addScaledVector(tl,-t.dot(tl)).normalize(),U0.crossVectors(tl,hd),i.setFromRotationMatrix(VS.makeBasis(U0,tl,hd))),O0=new W0,B0=new W0,ud=new xs,fd=new xs,z0=new xs,G0=new xs,V0=new xs,dd=(i,e,t,n,s)=>(k0(B0,e,t).invert(),k0(O0,n,s),i.copy(O0).multiply(B0));var H0=new xs;function Y0(i,e,t,n){let s=X0[e];ud.set(n[0]*t,n[1],n[2]).normalize(),fd.set(n[3]*t,n[4],n[5]).normalize(),z0.set(n[6]*t,n[7],n[8]).normalize(),G0.set(n[9]*t,n[10],n[11]).normalize(),H0.set(n[12]*t,n[13],n[14]),V0.copy(fd).sub(ud).addScaledVector(H0,.22);let r=V0.clone();dd(i[Kn("arm"+e)],s.up,s.bend,ud,r),dd(i[Kn("fore"+e)],s.fore,s.bend,fd,r),dd(i[Kn("hand"+e)],s.hand,s.palm,z0,G0)}var gd=N,xd=rn,{PI:wr,cos:HS,sin:Aa,abs:B2,max:il,min:sl,exp:ng,floor:Hh}=Math,WS=new gd(1,0,0),XS=new gd(0,1,0),pd=new gd(0,0,1),nl=new xd,li=Kn;function Vs(i,e=2,t=120){let n=i[0].flat().length-1,s=i.map(c=>c.flat()),r=[];for(let c=0;c<t;c++){let l=c/t,h=s.length-1;for(;s[h][0]>l;)h--;let f=s[h],u=s[(h+1)%s.length],d=(l-f[0])/(((u[0]-f[0])%1+1)%1||1);r.push(Array.from({length:n},(m,y)=>f[y+1]+(u[y+1]-f[y+1])*d))}let a=[];for(let c=0;c<t;c++){let l=new Array(n).fill(0),h=0;for(let f=-9;f<=9;f++){let u=ng(-f*f/2/e/e);h+=u;let d=r[(c+f+t)%t];for(let m=0;m<n;m++)l[m]+=d[m]*u}a.push(l.map(f=>f/h))}let o=new Array(n);return c=>{let l=(c%1+1)%1*t,h=Hh(l)%t,f=(h+1)%t,u=l-Hh(l);for(let d=0;d<n;d++)o[d]=a[h][d]*(1-u)+a[f][d]*u;return o}}var Gs=wr/180,Gh=(i,e,t)=>i+(e-i)*t,$0=Vs([[0,[.1,.06,1],[0,-.22,.97],[0,-.3,.95],[0,-.95,-.3],[-.3,-1,0],.85,.05],[.08,[.06,-.03,1],[.02,-.1,.99],[.02,-.08,.99],[0,-.99,-.1],[-.4,-1,0],1,-.1],[.22,[.04,-.08,1],[.02,-.11,.99],[.02,-.1,.99],[0,-.99,-.1],[-.4,-1,0],1,-.14],[.37,[.04,-.17,.98],[.02,-.2,.98],[.02,-.24,.97],[0,-.97,-.24],[-.4,-1,0],1,-.14],[.43,[.2,-.3,.93],[.1,-.42,.9],[.08,-.52,.85],[.02,-.85,-.52],[-.4,-1,0],.92,-.1],[.47,[.38,-.33,.86],[.05,-.8,.6],[.03,-.93,.35],[0,-.36,-.93],[-.5,-1,0],.78,-.06],[.505,[.54,-.38,.75],[-.06,-.98,.18],[-.05,-.99,.02],[0,-.02,-1],[-.6,-.8,-.2],.62,-.03],[.54,[.68,-.6,.42],[-.2,-.97,-.02],[-.15,-.98,-.05],[0,.05,-1],[-.8,-.5,-.3],.46,0],[.575,[.72,-.66,-.14],[-.3,-.95,.04],[-.22,-.97,.08],[0,-.08,-1],[-.9,-.3,.2],.32,.03],[.61,[.66,-.48,-.56],[-.28,-.95,-.04],[-.18,-.98,.02],[-.02,-.02,-1],[-.9,-.4,.4],.2,.07],[.645,[.54,-.22,-.8],[-.18,-.86,-.46],[-.1,-.88,-.46],[-.08,.46,-.88],[-.8,-.5,.2],.1,.14],[.68,[.4,-.02,-.92],[-.04,-.5,-.86],[0,-.56,-.83],[-.4,.74,-.52],[-.7,-.5,0],.04,.24],[.72,[.34,.24,-.91],[.02,-.28,-.96],[.02,-.28,-.96],[-.8,.56,-.18],[-.6,-.7,0],0,.34],[.77,[.42,.52,-.74],[.22,-.38,-.9],[.06,-.24,-.97],[-.72,.66,-.2],[-.4,-.9,0],.03,.42],[.815,[.54,.72,-.44],[.4,-.58,-.71],[.12,-.22,-.97],[-.6,.72,-.34],[-.2,-1,0],.08,.44],[.86,[.6,.8,-.02],[.5,-.8,-.3],[.2,-.62,-.76],[-.4,.56,-.72],[0,-1,0],.18,.4],[.9,[.54,.74,.38],[.4,-.84,.34],[.16,-.98,-.1],[-.18,.1,-.98],[0,-1,.1],.34,.32],[.945,[.32,.46,.83],[.18,-.56,.8],[.06,-.9,.42],[-.04,-.4,-.92],[-.1,-1,0],.62,.2]],1.7),Z0=Vs([[0,[-.15,0,.99],[-.3,-.03,.95],[-.24,-.03,.97],[0,-1,-.05],[-.9,-.4,0],1,-.1],[.07,[.18,-.04,.98],[.16,-.12,.98],[.16,-.14,.97],[.5,-.86,-.05],[-.6,-.8,0],1,-.1],[.13,[.5,-.14,.85],[.44,-.36,.82],[.4,-.46,.79],[.42,-.7,-.58],[-.4,-1,0],.85,-.05],[.19,[.72,-.4,.56],[.16,-.86,.48],[.1,-.93,.36],[.05,-.38,-.92],[-.6,-.8,0],.58,0],[.25,[.72,-.68,.04],[-.36,-.74,.56],[-.38,-.76,.52],[-.55,-.24,-.8],[-.7,-.3,.6],.35,0],[.31,[.46,-.88,-.02],[-.64,.02,.76],[-.62,.06,.78],[-.72,-.6,-.34],[-.5,.5,.8],.24,0],[.375,[.28,-.9,.32],[-.44,.34,.83],[-.42,.34,.84],[-.52,-.8,.1],[-.3,.8,.6],.3,0],[.445,[.2,-.78,.58],[-.38,.42,.82],[-.36,.38,.85],[-.3,-.9,.28],[-.3,.8,.5],.45,0],[.51,[.12,-.62,.77],[-.33,.3,.89],[-.31,.24,.92],[-.12,-.95,.22],[-.3,.8,.3],.68,-.05],[.56,[.03,-.44,.9],[-.29,.06,.95],[-.27,.02,.96],[0,-1,.02],[-.6,.7,0],.85,-.1],[.61,[-.08,-.28,.95],[-.27,-.2,.94],[-.25,-.24,.94],[0,-.97,-.24],[-.9,.5,0],.95,-.1],[.7,[-.13,-.16,.98],[-.3,-.16,.94],[-.24,-.18,.95],[0,-.98,-.18],[-1,.2,0],1,-.1],[.82,[-.15,-.05,.99],[-.3,-.06,.95],[-.24,-.06,.97],[0,-1,-.06],[-1,-.1,0],1,-.1]],1.7),K0=Vs([[0,0,-1,-4,-.095,.04,.09,.92,-.15,0,0,0],[.08,3,0,5,-.09,.05,.12,.85,-.15,0,0,0],[.13,10,3,20,-.085,.09,.2,.78,-.15,0,0,0],[.19,24,9,42,-.105,.16,.35,.68,-.14,0,0,.5],[.25,38,18,60,-.135,.25,.52,.5,-.11,0,0,1],[.31,44,25,66,-.165,.38,.87,.14,-.02,.06,.02,1],[.375,38,26,56,-.205,.51,1.36,-.08,.04,.16,.06,.6],[.41,32,24,40,-.24,.58,1.7,-.27,.08,.26,.08,.2],[.445,25,20,24,-.28,.66,2.02,-.36,.12,.36,.1,0],[.48,16,15,6,-.3,.73,2.38,-.36,.16,.52,.12,0],[.51,9,10,-8,-.3,.73,2.55,-.42,.2,.74,.16,0],[.54,3,6,-16,-.285,.72,2.42,-.45,.26,.98,.26,0],[.575,-2,2,-20,-.245,.64,1.7,-.46,.36,1.06,.44,0],[.61,-5,-1,-20,-.19,.5,.92,-.38,.42,.92,.44,0],[.65,-6,-3,-17,-.145,.3,.28,.2,.38,.46,.2,0],[.69,-5,-3,-13,-.115,.18,.08,.55,.28,.16,.06,0],[.74,-3,-2,-10,-.105,.13,.05,.78,-.02,.05,.01,0],[.8,-1,-1,-7,-.1,.08,.06,.9,-.14,0,0,0]],1.5),J0=Vs([[0,[.14,.05,1],[.05,-.1,1],[.05,-.12,.99],[.3,-.95,-.1],[0,-1,0],1,.12],[.1,[.18,-.02,1],[.16,-.1,1],[.15,-.11,.99],[.2,-.97,-.1],[0,-1,0],1,-.1],[.2,[.4,-.08,.92],[.26,-.38,.89],[.2,-.52,.83],[.15,-.82,-.55],[-.2,-1,0],.95,-.12],[.285,[.68,-.22,.7],[-.04,-.96,.28],[-.04,-.99,.12],[0,-.12,-.99],[-.7,-.7,0],.65,-.05],[.365,[.74,-.52,.14],[-.42,-.89,-.16],[-.36,-.93,0],[-.05,0,-1],[-.9,-.4,0],.35,0],[.44,[.6,-.5,-.62],[-.3,-.74,-.6],[-.2,-.92,-.34],[0,.34,-.94],[-.8,-.3,.2],.15,.08],[.52,[.42,-.24,-.88],[.04,-.46,-.89],[.08,-.62,-.78],[.12,.77,-.62],[-.6,-.5,0],.05,.18],[.6,[.52,.16,-.84],[.4,-.1,-.91],[.4,-.12,-.91],[.2,.85,-.35],[-.2,-1,0],.05,.34],[.675,[.86,.34,-.38],[.88,-.02,-.47],[.86,-.1,-.5],[-.35,.3,-.88],[0,-1,-.1],.2,.42],[.75,[.95,.34,.1],[.95,-.1,.26],[.92,-.18,.3],[.25,-.3,-.92],[0,-1,.2],.45,.4],[.84,[.74,.28,.62],[.62,-.16,.77],[.56,-.2,.8],[.42,-.78,-.46],[0,-1,.1],.75,.3],[.93,[.34,.16,.93],[.22,-.13,.97],[.2,-.15,.97],[.35,-.92,-.14],[0,-1,0],.95,.2]],1.8),qS=Vs([[0,-6,9,-18,-.07,.54,1.18,1.12,0],[.045,-11,13,-20,-.045,.52,.62,1.1,0],[.1,-14,12,-18,-.025,.4,.1,1.05,0],[.16,-12,5,-13,-.025,.2,.03,1.08,0],[.23,-5,-3,0,-.04,0,.05,1.15,0],[.3,6,-1,22,-.05,-.02,.34,1.2,0],[.36,17,4,46,-.05,.2,.86,1.2,0],[.42,27,8,68,-.05,.4,.92,1.16,.5],[.47,33,11,80,-.055,.42,.46,1.1,1],[.52,37,11,84,-.065,.32,.08,1.05,1],[.59,38,8,84,-.08,.14,.02,1.08,1],[.67,34,6,76,-.095,0,.06,1.15,.9],[.74,26,6,54,-.105,-.02,.24,1.2,.4],[.81,16,7,18,-.105,.1,.66,1.2,0],[.88,6,8,-8,-.098,.3,1.12,1.18,0],[.945,-1,8,-16,-.085,.46,1.34,1.15,0]],1.5),j0=Vs([[0,[.08,.12,.99],[.05,.04,1],[.05,0,1],[1,-.1,0],[-.6,.8,0],1,-.05],[.07,[.18,-.2,.96],[.18,-.26,.95],[.2,-.3,.93],[.75,-.62,-.25],[-.2,1,.1],1,.1],[.15,[.44,-.44,.78],[.56,-.2,.8],[.62,-.22,.75],[.2,-.52,-.83],[.2,1,.2],.8,.15],[.23,[.66,-.62,.38],[.78,.3,.52],[.84,.3,.42],[-.1,-.2,-.97],[.3,1,.2],.55,.1],[.31,[.6,-.7,-.16],[.82,.5,.12],[.86,.46,.02],[0,-.1,-1],[.4,1,.3],.3,.05],[.39,[.46,-.58,-.66],[.66,.08,-.74],[.72,.02,-.68],[-.2,-.42,-.88],[.4,1,0],.15,0],[.47,[.3,-.42,-.86],[.2,-.34,-.92],[.18,-.34,-.92],[-.25,-.94,0],[-.2,1,0],.05,0],[.55,[.22,-.16,-.96],[.14,-.16,-.97],[.12,-.12,-.98],[-.95,-.25,0],[-.5,.8,0],.05,-.1],[.62,[.18,.26,-.95],[.13,.28,-.95],[.1,.06,-.99],[-1,0,0],[-.5,.8,.2],.1,-.25],[.7,[.15,.78,-.6],[.12,.8,-.58],[.1,.56,-.82],[-.98,.05,.05],[-.6,.4,.6],.25,-.32],[.78,[.13,.99,.05],[.11,.99,.08],[.09,.97,-.18],[-.3,0,-.95],[-.8,0,.5],.5,-.3],[.86,[.11,.78,.62],[.09,.77,.64],[.08,.84,.54],[.7,.3,-.6],[-1,0,0],.8,-.2],[.94,[.09,.4,.91],[.06,.36,.93],[.06,.33,.94],[.98,.1,-.15],[-.9,.4,0],.95,-.1]],1.8),Q0=new Map;function md(i,e,t,n,s,r){let a=t+n,o=Q0.get(a),c=["arm","fore","hand"].map(d=>Kn(d+n)),l=120;if(!o){let d=[];for(let m=0;m<l;m++)Y0(i,n,s,e(m/l).slice()),d.push(c.map(y=>i[y].clone()));o=d.map((m,y)=>c.map((g,p)=>{let v=d[y][p],w=[0,0,0,0];for(let _=-6;_<=6;_++){let A=d[(y+_+l)%l][p],T=ng(-_*_/2/2.1/2.1)*(v.dot(A)<0?-1:1);w[0]+=A.x*T,w[1]+=A.y*T,w[2]+=A.z*T,w[3]+=A.w*T}return new xd(...w).normalize()})),Q0.set(a,o)}let h=(r%1+1)%1*l,f=Hh(h)%l,u=h-Hh(h);for(let d=0;d<3;d++)i[c[d]].slerpQuaternions(o[f][d],o[(f+1)%l][d],u)}var Mr=(i,e,t,n)=>s=>{s=(s%1+1)%1;let r=(a,o,c)=>(c=sl(1,il(0,(c-a)/(o-a))),c*c*(3-2*c));return r(i,e,s)*(1-r(t,n,s))},Wi=(i,e,t,n)=>{for(let s=0;s<3;s++)i[e+s]=i[e+s]*(1-n)+t[s]*n},eg={straight:(i=>e=>t=>{let n=e(t).slice(),s=i(t);return Wi(n,3,[n[0]*.7,n[1]-.25,n[2]],s*.95),Wi(n,6,[n[0]*.7,n[1]-.25,n[2]],s*.95),n[1]-=.45*s,n})(Mr(.38,.46,.62,.7)),cross:(i=>e=>t=>{let n=e(t).slice(),s=i(((t+.1)%1+1)%1);for(let r of[0,3,6])n[r]-=s*(r?.5:.34);return n})(Mr(.02,.1,.5,.6)),bentarm:(i=>e=>t=>{let n=e(t).slice(),s=i(t);return Wi(n,3,[-.3,.35,.9],s*.85),Wi(n,6,[-.3,.2,.95],s*.85),n})(Mr(.6,.7,.86,.95)),lowarm:(i=>e=>t=>{let n=e(t).slice(),s=i(t);return Wi(n,3,[.35,-.85,.1],s*.85),Wi(n,6,[.3,-.9,-.1],s*.85),n[1]-=.25*s,n})(Mr(.56,.64,.84,.93)),bigpull:(i=>e=>t=>{let n=e(t).slice(),s=i(t);return Wi(n,0,[.35,-.35,-.88],s),Wi(n,3,[.12,-.28,-.95],s),Wi(n,6,[.1,-.25,-.96],s),Wi(n,9,[-.2,.6,-.7],s),n[15]*=1-s,n})(Mr(.16,.27,.34,.47))},tg={},Vh=(i,e)=>eg[e]?tg[e]=tg[e]||eg[e](i):i;function yd(i){let{PRONE:e,SUPINE:t,leg:n,flutter:s}=i,r=new xd,a=(l,h,f,u,d=0,m=0)=>l[li(h)].copy(f).premultiply(nl.setFromAxisAngle(WS,u)).premultiply(nl.setFromAxisAngle(pd,d)),o=(l,h,f,u,d=1)=>{let m=h==="L"?1:-1;l[li("clav"+h)].copy(l[li("chest")]).multiply(nl.setFromAxisAngle(XS,m*u)).multiply(nl.setFromAxisAngle(pd,m*(.02+.34*f*d+.25*il(0,u))))},c=(l,h,f,u)=>{let d=h(f).slice(),m=d[15],y=d[16];for(let g of"LR")o(l,g,m,y),md(l,h,u,g,g==="L"?1:-1,f)};return{freeArm(l,h,f,u){let d=Vh($0,u),m=d(f);o(l,h,m[15],m[16]),md(l,d,"free"+(d===$0?"":u),h,h==="L"?1:-1,f)},breast(l,h){let f=h.fault,u=K0(h.ph).slice();if(f==="early"){let g=K0(h.ph+.27).slice();for(let p=4;p<10;p++)u[p]=g[p]}if(f==="head"&&(u[2]=il(u[2],52)),f==="toes"&&(u[6]=il(u[6],1.05)),f==="wide"){let g=sl(1,u[5]*.8);u[7]+=.42*g,u[9]-=.1*g}h.part==="legs"&&(u[0]=0,u[1]*=.4,u[2]=-4,u[3]=-.1-.4*sl(0,u[3]+.1)*-1,u[10]=0);let d=Vh(Z0,f);l.dy=u[3],l.mouth=u[10];let m=u[0]*Gs,y=u[1]*Gs;a(l,"hips",e,-y),a(l,"spine",e,-(y*.35+m*.65)),a(l,"chest",e,-m),c(l,d,h.ph,"breast"+(d===Z0?"":f)),a(l,"head",e,-u[2]*Gs),l[li("neck")].slerpQuaternions(l[li("chest")],l[li("head")],.5),r.copy(e);for(let g of"LR")f==="scissor"&&g==="R"?n(l,g,r,u[4]*.25-.25*sl(1,u[5]),u[5]*.45,1.1,-.1,0,0):n(l,g,r,u[4],u[5],u[6],u[7],u[8],u[9]);return l},fly(l,h){let f=h.fault,u=qS(h.ph).slice(),d=h.breath===void 0?1:h.breath,m=(h.ph%1+1)%1;if(f==="onekick"){let v=Mr(.26,.36,.56,.66)(h.ph);u[4]=Gh(u[4],.02,v),u[5]=Gh(u[5],.05,v)}if(f==="flat"&&(u[0]=u[0]>0?u[0]*.35:0,u[1]=0,u[2]*=.6,u[4]*=.5),f==="headlate"){let v=Mr(.6,.68,.97,.999)(h.ph);u[2]=Gh(u[2],78,v),u[0]=Gh(u[0],26,v)}h.part==="legs"&&(u[0]>0&&(u[0]*=.1),u[2]=sl(u[2],0),u[7]=0);let y=Vh(J0,f==="bentarm"?"lowarm":f);l.dy=u[3],l.mouth=u[7]*d;let g=(u[0]>0?u[0]*(.55+.45*d):u[0])*Gs,p=-u[1]*Gs;if(a(l,"hips",e,-p*0+u[1]*Gs*.6),a(l,"spine",e,u[1]*Gs*.35-g*.45),a(l,"chest",e,-g),c(l,y,h.ph,"fly"+(y===J0?"":f)),a(l,"head",e,-(u[2]>0?u[2]*(.25+.75*d):u[2])*Gs),l[li("neck")].slerpQuaternions(l[li("chest")],l[li("head")],.5),r.copy(e),f==="apart")s(l,r,h.ph*2,1.25);else for(let v of"LR")n(l,v,r,u[4],u[5],u[6],-.105,-.03,0);return l},back(l,h){let f=h.fault,u=Vh(j0,f),d=h.ph,m=f==="flat"||h.part==="legs"?.08:h.roll??1,y=v=>Math.tanh(1.4*HS(2*wr*(d-v)))/.885,g=-.66*y(.72)*m,p=-.4*y(.7)*m;l.dy=-.145,l.mouth=.35+.35*Aa(2*wr*d*2),a(l,"hips",t,-.02,p),a(l,"spine",t,-.05,p*.5+g*.5),a(l,"chest",t,-.09,g);for(let v of"LR"){let w=u(v==="L"?d:d+.5).slice();o(l,v,w[15],w[16]),md(l,u,"back"+(u===j0?"":f),v,v==="L"?-1:1,v==="L"?d:d+.5)}a(l,"head",t,-.24),l[li("neck")].slerpQuaternions(l[li("chest")],l[li("head")],.55),r.copy(t).premultiply(nl.setFromAxisAngle(pd,p));for(let v of"LR"){let w=2*wr*h.kick+(v==="L"?0:wr),_=.8*(h.amp??1);n(l,v,r,-.03+.21*Aa(w)*_,.05+.5*il(0,Aa(w+1.3))*_,1.22+.14*Aa(w),-.105,-.05)}return l}}}var Wh={free:{T:1.52,v:1.5,surge:i=>1+.05*Aa(4*wr*i)},back:{T:1.7,v:1.32,surge:i=>1+.05*Aa(4*wr*i)},breast:{T:1.95,v:1.12,surge:Vs([[0,.98],[.15,.86],[.28,1.22],[.38,1.02],[.5,.52],[.58,.92],[.67,1.5],[.78,1.28]],3)},fly:{T:1.36,v:1.45,surge:Vs([[0,1.02],[.1,1.18],[.22,.96],[.36,1.1],[.5,1.26],[.65,.94],[.85,.74]],3)}},rl={free:[["REACH",0,.4,"One arm waits long in front"],["CATCH",.4,.48,"Elbow high, fingers down"],["PULL",.48,.6,"Under the body"],["PUSH",.6,.73,"All the way to the leg"],["RECOVER",.73,1,"Shoulder up, elbow first"]],back:[["REACH",0,.1,"Little finger goes in first"],["CATCH",.1,.22,"Bend the elbow under water"],["PULL",.22,.42,"Push the water to your feet"],["FINISH",.42,.6,"Arm straight by the leg"],["RECOVER",.6,1,"Straight arm up, thumb first"]],breast:[["OUT",.03,.18,"Hands open wide"],["PULL",.18,.38,"Hands in under the chin, breathe"],["SHOOT",.38,.54,"Arms forward, heels to the seat"],["KICK",.54,.76,"Turn the feet out and kick round"],["GLIDE",.76,1.03,"Long and straight"]],fly:[["ENTRY",-.05,.12,"Hands in, first kick"],["CATCH",.12,.3,"Chest down, elbows high"],["PULL",.3,.45,"Chin forward to breathe"],["PUSH",.45,.6,"Second kick"],["RECOVER",.6,.95,"Both arms over, head goes in first"]]};var ig={L:{up:[.6685,-.7436,-.0085],fore:[.5046,-.4809,.717],bend:[.0608,.0433,.9972],hand:[.4264,-.4765,.7689],palm:[-.7545,-.6562,.0118]},R:{up:[-.6685,-.7436,-.0085],fore:[-.5046,-.4809,.717],bend:[-.0608,.0433,.9972],hand:[-.4264,-.4765,.7689],palm:[.7545,-.6562,.0118]}};q0(Object.fromEntries(Object.entries(ig).map(([i,e])=>[i,Object.fromEntries(Object.entries(e).map(([t,n])=>[t,new N(...n)]))])));var{sin:Xi,cos:$S,PI:ci,max:Sd,min:Z2,abs:ZS,exp:K2}=Math,KS=(i,e,t)=>i+(e-i)*t;var jn=rn,Er=N,Jn=new Er(1,0,0),JS=new Er(0,1,0),al=new Er(0,0,1),Zt=new jn,sg=new jn,$t=i=>Kn(i),J2=Ta.map((i,e)=>e).filter(i=>/chest|neck|head|clav|arm|fore|hand/.test(Ta[i]));var j2=Ta.map((i,e)=>e);var ys=new jn().setFromAxisAngle(Jn,ci/2),Ra=new jn().setFromAxisAngle(new Er(0,0,1),ci).multiply(new jn().setFromAxisAngle(new Er(1,0,0),ci/2)),vd=new jn,_d=new jn;function Hs(i,e,t,n,s,r,a=0,o=0,c=0){let l=e==="L"?1:-1;vd.copy(t).multiply(Zt.setFromAxisAngle(al,l*a)).multiply(Zt.setFromAxisAngle(Jn,-n)).multiply(Zt.setFromAxisAngle(JS,l*o)),i[$t("thigh"+e)].copy(vd),_d.copy(vd).multiply(Zt.setFromAxisAngle(Jn,s)).multiply(Zt.setFromAxisAngle(al,l*c)),i[$t("shin"+e)].copy(_d),i[$t("foot"+e)].copy(_d).multiply(Zt.setFromAxisAngle(Jn,r))}function ol(i,e,t,n=1,s=!1){for(let r of"LR"){let a=2*ci*t+(r==="L"?0:ci),o=s?-1:1,c=(.115+.2*Xi(a))*n,l=(.16+.3*Sd(0,Xi(a+1.35+(s?ci*0:0))))*n+.03,h=1.24+.16*Xi(a+.6);Hs(i,r,e,s?c+.02:c,l,h,-.105,-.04)}}function Md(i,e,t,n=1){let s=2*ci*t;for(let r of"LR")Hs(i,r,e,(.02+.3*Xi(s-1.5))*n,(.1+.52*Sd(0,Xi(s-.1)))*n+.03,1+.18*Xi(s-.6),-.095,-.05)}var Q2=gs(),Ar=new jn,jS=i=>((i-.46)%1+1)%1;function QS(i,e){(e.fault==="flat"||e.part==="legs")&&(e.roll=.08);let t=jS(e.ph),n=u=>Math.tanh(1.5*$S(2*ci*(t-u)))/.905,s=n(.82),r=n(.81),a=e.roll??1,o=.92*s*a,c=.46*r*a,l=(u,d,m)=>i[$t(u)].copy(ys).premultiply(Zt.setFromAxisAngle(Jn,d)).premultiply(Zt.setFromAxisAngle(al,m));l("hips",-.03,c),l("spine",-.05,KS(c,o,.45)),l("chest",-.09,o),Ea=Ea||yd({PRONE:ys,SUPINE:Ra,leg:Hs,flutter:ol});for(let u of"LR")Ea.freeArm(i,u,u==="L"?t:t+.5,e.fault);Ar.copy(ys).premultiply(Zt.setFromAxisAngle(Jn,-.05)).premultiply(Zt.setFromAxisAngle(al,c)),ol(i,Ar,e.kick,.72*(e.amp??1));let h=e.breath||0,f=ZS(h);return i[$t("head")].copy(ys).premultiply(Zt.setFromAxisAngle(Jn,-.2*(1-f))).premultiply(Zt.setFromAxisAngle(al,h*1.78)).premultiply(Zt.setFromAxisAngle(Jn,.28*f)),i[$t("neck")].slerpQuaternions(i[$t("chest")],i[$t("head")],.5),i}var eM=[..."LR"].flatMap(i=>["clav","arm","fore","hand"].map(e=>Kn(e+i))),rg=new jn,tM=(i,e,t)=>{rg.copy(e[$t("chest")]).invert();for(let n of t)i[n].copy(i[$t("chest")]).multiply(Zt.copy(rg).multiply(e[n]))};function wd(i,e,t){i.dy=0,i.mouth=0,i.pitch=0,Ea=Ea||yd({PRONE:ys,SUPINE:Ra,leg:Hs,flutter:ol});let n=t.fault;e==="free"?QS(i,t):Ea[e](i,t);let s=e==="back",r=e==="free"||s;if(t.part==="legs"){let a=s?ke.lineUp:ke.line;if(tM(i,a,eM),e!=="fly")for(let o of["neck","head"])i[$t(o)].copy(a[$t(o)]);i.mouth=0}else if(t.part==="arms")for(let a of"LR")Ar.copy(i[$t("hips")]),Hs(i,a,Ar,s?-.02:.03,.05,1.15,-.125,-.03);if(!n)return i;if(Ar.copy(i[$t("hips")]),n==="knees")for(let a of"LR"){let o=2*ci*t.kick*.7+(a==="L"?0:ci);r&&Hs(i,a,Ar,.42+.4*Xi(o),.95+.55*Xi(o+.5),1.1,-.09,0)}if(n==="toes"&&e!=="breast")for(let a of"LR")i[$t("foot"+a)].copy(i[$t("shin"+a)]).multiply(Zt.setFromAxisAngle(Jn,.02));if(n==="headup")if(s){for(let[a,o]of[["neck",-.45],["head",-.95]])i[$t(a)].copy(Ra).premultiply(Zt.setFromAxisAngle(Jn,o));i.pitch=-.13,i.dy-=.03}else{for(let[a,o]of[["neck",-.55],["head",-1.12]])i[$t(a)].copy(ys).premultiply(Zt.setFromAxisAngle(Jn,o));i.pitch=-.17,i.dy-=.02}if(n==="sit"){for(let a of"LR"){let o=2*ci*t.kick+(a==="L"?0:ci);Hs(i,a,Ar,.5+.16*Xi(o),.45+.25*Sd(0,Xi(o+1.3)),1.2,-.1)}i[$t("hips")].premultiply(Zt.setFromAxisAngle(Jn,-.3)),i[$t("spine")].premultiply(Zt.setFromAxisAngle(Jn,-.16)),i.dy-=.14}return n==="sink"&&(i.pitch=-.24,i.dy-=.05),i}var Ea=null;var nM=new jn,ag=new Er,bd=new Er,eE=new jn,iM=new Si,Tr=(i,e=0,t=0)=>new jn().setFromEuler(iM.set(i,e,t,"YXZ")),og=null,lg=i=>{og=i};function Xt(i){let e=gs(),t=r=>e[$t(r)],n=(r,a,o)=>t(r).copy(a).multiply(o),s=new jn().copy(i.face==="up"?Ra:i.face==="stand"?nM:ys).premultiply(Tr(i.pitch||0));t("hips").copy(s),n("spine",s,Tr(i.spine||0,i.turn||0)),n("chest",t("spine"),Tr(i.chest||0,i.turn||0)),n("neck",t("chest"),Tr(i.neck||0,i.hy||0)),n("head",t("neck"),Tr(i.head||0,i.hy||0));for(let r of"LR"){let a=r==="L"?1:-1,o=i["arm"+r]||i.arm,c=i["leg"+r]||i.leg;n("clav"+r,t("chest"),Tr(0,0,a*(o.lift||0)));let l=(h,f,u)=>{ag.set(a*f[0],f[1],f[2]).normalize(),bd.copy(og[h+r]),Zt.setFromUnitVectors(bd,ag),sg.setFromAxisAngle(bd,a*u),t(h+r).copy(t("chest")).multiply(Zt).multiply(sg)};l("arm",o.u,o.t||0),l("fore",o.f||o.u,(o.t||0)+(o.ft||0)),t("hand"+r).copy(t("fore"+r)).multiply(Tr(o.w||0)),Hs(e,r,s,c[0],c[1],c[2],c[3]??-.095,c[4]||0)}return e}function Qn(i,e,t,n){for(let s=0;s<i.length;s++)i[s].slerpQuaternions(e[s],t[s],n);return i}var ll=(i,e)=>{for(let t=0;t<i.length;t++)i[t].copy(e[t]);return i},ke={};function cg(){let i={u:[-.13,1,.12],f:[-.3,1,.06],lift:.46,t:0,ft:0};return ke.line=Xt({arm:i,leg:[.05,.02,1.05],head:0,neck:.05}),ke.lineUp=Xt({face:"up",arm:i,leg:[.05,.02,1.05]}),ke.stand=Xt({face:"stand",arm:{u:[.22,-1,.05],f:[.14,-1,.22]},leg:[0,.02,0,.02]}),ke.marks=Xt({face:"stand",pitch:1.35,spine:.42,chest:.34,neck:.1,head:.25,arm:{u:[.1,-.25,1],f:[.02,-.12,1],t:0},legL:[1.35-.1,.62,-.52,.02],legR:[1.35-.72,1.05,.1,.02]}),ke.launch=Xt({face:"stand",pitch:1.12,spine:.06,chest:.02,neck:-.35,head:-.2,arm:{u:[.1,.35,1],f:[.02,.45,1],lift:.2},legL:[.28,.1,.55],legR:[-.1,.35,.8]}),ke.pike=Xt({arm:i,leg:[.42,.03,1.05],spine:.14,chest:.1}),ke.tuck=Xt({spine:.55,chest:.55,neck:.35,head:.35,arm:{u:[.22,-.35,.9],f:[.1,.75,.7]},leg:[2.05,2.15,.5,.02]}),ke.plant=Xt({face:"up",spine:.12,chest:.06,arm:{u:[.1,1,.25],f:[-.16,1,.1],lift:.36},leg:[1.45,1.72,-.1,.05]}),ke.touch=Xt({armL:{u:[.02,1,.1],f:[0,1,.06],lift:.42},armR:{u:[.18,-1,.12],f:[.08,-1,.18]},leg:[.02,.12,1],turn:.22,neck:-.2,head:-.35}),ke.hang=Xt({face:"stand",armL:{u:[.55,.1,1],f:[.05,.55,1],lift:.1},armR:{u:[.5,-.5,.5],f:[.35,-.1,.9]},legL:[.35,.7,.6,.1],legR:[.1,.45,.7,.08]}),ke.cheer=Xt({face:"stand",armL:{u:[.45,1,.12],f:[.18,1,.25],lift:.35,t:.6},armR:{u:[.7,-.1,.6],f:[.5,.25,.85]},neck:-.12,head:-.12,legL:[.35,.7,.6,.1],legR:[.1,.45,.7,.08]}),ke.push=Xt({face:"up",arm:i,leg:[.06,.06,.9]}),ke.pushB=Xt({face:"prone",arm:i,leg:[.06,.06,.9]}),ke.sloppy=Xt({armL:{u:[.75,1,.25],f:[.55,1,.1]},armR:{u:[.75,1,.25],f:[.55,1,.1]},legL:[.12,.35,.1,.22],legR:[.02,.25,.1,.22],neck:-.35,head:-.55}),ke.sloppyUp=Xt({face:"up",armL:{u:[.75,1,.25],f:[.55,1,.1]},armR:{u:[.75,1,.25],f:[.55,1,.1]},legL:[.28,.35,.1,.2],legR:[.2,.25,.1,.2],neck:.3,head:.35}),ke.touch2=Xt({arm:{u:[.1,1,.12],f:[.04,1,.1],lift:.4},leg:[.03,.1,1.1],neck:-.2,head:-.3}),ke.touchB=Xt({face:"up",armL:{u:[.02,1,.1],f:[0,1,.06],lift:.42},armR:{u:[.18,-1,.12],f:[.08,-1,.18]},leg:[.02,.1,1.1],turn:-.2}),ke.open=Xt({spine:.35,chest:.2,neck:-.2,head:-.3,armL:{u:[.1,1,.55],f:[.04,1,.4],lift:.2},armR:{u:[.3,-.6,.8],f:[.1,.2,1]},leg:[1.85,2.05,.3,.04]}),ke}var{sin:cl,cos:Xh,PI:Ca,max:nE,min:qh,abs:iE,random:Kt}=Math,hg=N,Bt={L:25,W:13.8,D:2.05,lane:2.3,n:6},Ws=i=>(i-(Bt.n-1)/2)*Bt.lane,At={sim:{value:null},time:{value:0},under:{value:0},cam:{value:new hg},sun:{value:new hg(.45,.78,-.42).normalize()},sh:{value:Array.from({length:6},()=>new ht(0,-99,0,0))},night:{value:0},tr:{value:new ht(0,-99,.3,0)}},sE=`vec2(${(Bt.W/2).toFixed(2)},${Bt.L.toFixed(2)})`,hl=`uniform sampler2D sim;uniform vec4 tr;uniform float time,under;uniform vec3 cam,sun;
vec2 wuv(vec2 p){return vec2(p.x/${Bt.W.toFixed(2)}+.5,p.y/${Bt.L.toFixed(2)});}
vec3 wave(vec2 p){float t=time;vec2 g=vec2(0.);float h=0.;vec2 d;float k,a,s;
 d=vec2(.80,.60);k=2.1;a=.010;s=dot(d,p)*k+t*1.7;h+=a*sin(s);g+=d*k*a*cos(s); d=vec2(-.55,.83);k=3.7;a=.006;s=dot(d,p)*k+t*2.3;h+=a*sin(s);g+=d*k*a*cos(s); d=vec2(.96,-.28);k=6.3;a=.0035;s=dot(d,p)*k+t*3.3;h+=a*sin(s);g+=d*k*a*cos(s); d=vec2(-.30,-.95);k=10.;a=.0020;s=dot(d,p)*k+t*4.4;h+=a*sin(s);g+=d*k*a*cos(s);{vec2 e=(p-tr.xy)/vec2(tr.z,tr.z*1.35);h-=tr.w*exp(-dot(e,e));}return vec3(g,h);}
float caus(vec2 p){float t=time*.62+23.;vec2 q=mod(p*2.6,6.28318)-250.;vec2 i=q;float c=1.;for(int n=0;n<4;n++){float s=t*(1.-3.5/float(n+1));i=q+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));c+=1./length(vec2(q.x/(sin(i.x+s)/.005),q.y/(cos(i.y+s)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
const vec3 DEEP=vec3(.012,.23,.40);const vec3 SHAL=vec3(.05,.52,.66);
// what the water does to something seen through it
vec3 inWater(vec3 c,vec3 p,float lit){ float d=max(0.,-p.y); vec3 ab=vec3(.52,.085,.045); c*=exp(-ab*d*.9); float path=under>.5?length(p-cam):d/max(.25,normalize(cam-p).y); c*=exp(-ab*path*(under>.5?.13:.42)); float f=1.-exp(-path*(under>.5?.042:.16)); return mix(c,under>.5?mix(DEEP,SHAL,clamp(1.+p.y*.42,0.,1.)*.75):SHAL*.85,f); }`;function Td(i,e=!0){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t.call(i,s,r),Object.assign(s.uniforms,{sim:At.sim,tr:At.tr,time:At.time,under:At.under,cam:At.cam,sun:At.sun}),s.vertexShader.includes("varying vec3 vW;")||(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`)),s.vertexShader=s.vertexShader.replace("void main() {",`uniform float under;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 q=modelMatrix*vec4(transformed,1.);if(under<.5&&q.y<0.){q.y*=.76;gl_Position=projectionMatrix*viewMatrix*q;}}`);let a=s.fragmentShader;a.includes("varying vec3 vW;")||(a=a.replace("#include <common>",`#include <common>
varying vec3 vW;`)),a=a.replace("uniform float wet,time;","uniform float wet;"),s.fragmentShader=a.replace("#include <common>",`#include <common>
`+hl).replace("#include <opaque_fragment>",`{float hw=wave(vW.xz).z+texture2D(sim,wuv(vW.xz)).r; if(vW.y<hw&&abs(vW.x)<${(Bt.W/2+.02).toFixed(2)}&&vW.z>-.02&&vW.z<${(Bt.L+.02).toFixed(2)}){ ${e?"float up=clamp(normalize(cross(dFdx(vW),dFdy(vW))).y*.6+.55,0.,1.);outgoingLight*=.62+2.0*caus(vW.xz+sun.xz*vW.y)*up;":""} outgoingLight=inWater(outgoingLight,vW,1.);} }
#include <opaque_fragment>`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>n+"|water"+e,i}var Ad=`float sh1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float sn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh1(i),sh1(i+vec2(1,0)),f.x),mix(sh1(i+vec2(0,1)),sh1(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d,vec3 sun){float y=max(d.y,0.);vec3 c=mix(vec3(.62,.83,.97),vec3(.09,.36,.80),pow(y,.55));vec2 p=d.xz/(y+.16);float n=sn(p*1.1)*.55+sn(p*2.4+7.)*.28+sn(p*5.1+3.)*.17;c=mix(c,vec3(1.,.99,.97),smoothstep(.50,.80,n)*smoothstep(.02,.22,y)*.85);float s=max(dot(d,sun),0.);c+=vec3(1.,.86,.6)*(pow(s,700.)*14.+pow(s,12.)*.16);return c;}`;function ug(i,e){let t=[],n=new Fn;e.add(n);let s=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),r=192,a=348,o=()=>new kn(r,a,{type:s?Zn:Cn,minFilter:mn,magFilter:mn,depthBuffer:!1,generateMipmaps:!1}),c=o(),l=o(),h=20,f=Array.from({length:h},()=>new ht),u=new Float32Array(h),d=0,m=new _n({depthTest:!1,depthWrite:!1,uniforms:{s:{value:null},px:{value:new pe(1/r,1/a)},dr:{value:f},fo:{value:u},n:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D s;uniform vec2 px;uniform vec4 dr[${h}];uniform float fo[${h}];uniform int n;void main(){vec4 c=texture2D(s,u);float l=texture2D(s,u-vec2(px.x,0)).r,r=texture2D(s,u+vec2(px.x,0)).r,d=texture2D(s,u-vec2(0,px.y)).r,t=texture2D(s,u+vec2(0,px.y)).r;float av=(l+r+d+t)*.25;c.g+=(av-c.r)*.85;c.g*=.972;c.r+=c.g;c.r*=.994;float f=(texture2D(s,u-vec2(px.x,0)).b+texture2D(s,u+vec2(px.x,0)).b+texture2D(s,u-vec2(0,px.y)).b+texture2D(s,u+vec2(0,px.y)).b)*.25;c.b=mix(c.b,f,.10)*.9875;vec2 p=vec2((u.x-.5)*${Bt.W.toFixed(2)},u.y*${Bt.L.toFixed(2)});for(int i=0;i<${h};i++){if(i>=n)break;float q=length(p-dr[i].xy)/dr[i].z;float e=exp(-q*q);c.g+=dr[i].w*e;c.b=max(c.b,fo[i]*e);}c.r=clamp(c.r,-.10,.12);c.b=clamp(c.b,0.,1.4);gl_FragColor=c;}`}),y=new ls,g=new pr(-1,1,1,-1,0,1);y.add(new Rt(new ai(2,2),m));let p=0;i.setRenderTarget(c),i.clear(),i.setRenderTarget(l),i.clear(),i.setRenderTarget(null),At.sim.value=c.texture;let v={g:n,drop(k,X,C,z,$=0){d<h&&s&&(f[d].set(k,X,C,z),u[d]=$,d++)},step(k){At.time.value+=k,p=qh(p+k,.05);let X=i.getRenderTarget(),C=i.shadowMap.autoUpdate,z=0;for(i.shadowMap.autoUpdate=!1;p>=1/60&&z<3;)p-=1/60,z++,m.uniforms.s.value=c.texture,m.uniforms.n.value=d,d=0,i.setRenderTarget(l),i.render(y,g),[c,l]=[l,c];i.setRenderTarget(X),i.shadowMap.autoUpdate=C,At.sim.value=c.texture},calm(){for(let k of[c,l])i.setRenderTarget(k),i.clear();i.setRenderTarget(null)}},w=[],_="varying vec3 p;varying vec3 nn;uniform float under;void main(){p=position;nn=normal;vec4 q=vec4(position,1.);if(under<.5&&q.y<0.)q.y*=.76;gl_Position=projectionMatrix*viewMatrix*q;}",A=Bt.W/2,T=Bt.L,x=Bt.D,M=new _n({side:Bn,uniforms:{...At},vertexShader:_,fragmentShader:hl+`uniform vec4 sh[6];varying vec3 p;varying vec3 nn;
 void main(){ vec3 q=p; if(under<.5){vec3 v=cam-p;vec2 e=p.xz+v.xz*(-p.y/max(.05,v.y));vec3 w=wave(e);vec2 u=wuv(e);float s=texture2D(sim,u+vec2(.008,0)).r-texture2D(sim,u-vec2(.008,0)).r,t=texture2D(sim,u+vec2(0,.0045)).r-texture2D(sim,u-vec2(0,.0045)).r;vec2 of=(w.xy*1.6+vec2(s,t)*3.2)*min(1.,-p.y)*.75;if(abs(nn.y)>.5)q.xz+=of;else q.y+=of.x*.5;}
  float fl=abs(nn.y)>.5?1.:0.,endw=abs(nn.z)>.5?1.:0.; vec2 uv=fl>.5?q.xz:(endw>.5?q.xy:q.zy); vec2 cell=uv/.30; float fw=max(length(fwidth(cell)),1e-4); vec2 a=abs(fract(cell)-.5); float gr=smoothstep(.485-fw*.5,.485+fw*.5,max(a.x,a.y))*clamp(1.-fw*1.6,0.,1.); vec3 c=mix(vec3(.60,.86,.90),vec3(.68,.91,.94),fract(sin(dot(floor(cell),vec2(12.9,78.2)))*43758.)); c=mix(c,vec3(.40,.68,.76),gr*.55);
  float lx=abs(mod(q.x+${(Bt.W/2).toFixed(2)},${Bt.lane.toFixed(2)})-${(Bt.lane/2).toFixed(2)}),aa=.012; if(fl>.5){float z=min(q.z,${T.toFixed(1)}-q.z);float ln=(1.-smoothstep(.125-aa,.125+aa,lx))*smoothstep(1.99,2.01,z);ln=max(ln,(1.-smoothstep(.5-aa,.5+aa,lx))*(1.-smoothstep(.125,.14,abs(z-2.12))));c=mix(c,vec3(.02,.06,.16),ln*.94);} else if(endw>.5){float y=q.y;float cr=(1.-smoothstep(.125-aa,.125+aa,lx))*smoothstep(-1.7,-1.68,y)*(1.-smoothstep(-.32,-.30,y));cr=max(cr,(1.-smoothstep(.30-aa,.30+aa,lx))*(1.-smoothstep(.12,.13,abs(y+.62))));c=mix(c,vec3(.02,.06,.16),cr*.94);}
  float lam=fl>.5?1.:.62; float ca=caus(q.xz+(fl>.5?vec2(0.):vec2(q.y*.8))); for(int i=0;i<6;i++){vec2 d=(q.xz-sh[i].xy-sun.xz*-1.2)*vec2(2.6,.95);float s=exp(-dot(d,d)*1.4)*sh[i].z;if(fl>.5){lam*=1.-.42*s;ca*=1.-.7*s;}} c*=lam*(.80+1.55*ca); if(p.y>-.0)c=vec3(.9)*lam; else c=inWater(c,p,1.); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),L=(k,X,C,z,$,Y,O)=>{let U=new ai(k,X,1,1);U.rotateX(Y),U.rotateY(O),U.translate(C,z,$);let G=new Rt(U,M);G.frustumCulled=!1,n.add(G)};L(2*A,T,0,-x,T/2,-Ca/2,0),L(2*A,x+.1,0,-x/2+.05,0,0,0),L(2*A,x+.1,0,-x/2+.05,T,0,Ca),L(T,x+.1,-A,-x/2+.05,T/2,0,Ca/2),L(T,x+.1,A,-x/2+.05,T/2,0,-Ca/2);let R=new ai(2*A,T,72,130);R.rotateX(-Ca/2),R.translate(0,0,T/2);let P=new Rt(R,new _n({transparent:!0,side:Bn,depthWrite:!1,uniforms:{...At},vertexShader:hl+"varying vec3 p;void main(){p=position;p.y+=wave(p.xz).z+texture2D(sim,wuv(p.xz)).r*.6;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:hl+Ad+`varying vec3 p;
 float fn(vec2 q){return sn(q)*.5+sn(q*2.3+4.)*.3+sn(q*5.1+9.)*.2;}
 void main(){ vec2 u=wuv(p.xz);vec4 s=texture2D(sim,u);float e=.0045;float sx=texture2D(sim,u+vec2(e*1.8,0)).r-texture2D(sim,u-vec2(e*1.8,0)).r,sz=texture2D(sim,u+vec2(0,e)).r-texture2D(sim,u-vec2(0,e)).r;vec3 w=wave(p.xz);vec2 gr=w.xy+clamp(vec2(sx,sz)*2.8,-.55,.55); float mr=(sn(p.xz*9.+time*1.3)-.5)*.05;gr+=mr;vec3 v=normalize(cam-p);vec3 n=normalize(vec3(-gr.x,1.,-gr.y)); float fo=s.b;float fx=fn(p.xz*5.+vec2(time*.12,0.))*.7+fn(p.xz*17.)*.45;float foam=smoothstep(.32,.95,fo*(.35+fx*1.05)); vec4 o;
  if(under<.5){ float f=.02+.98*pow(1.-max(dot(n,v),0.),5.);f=min(f*1.05,.85);vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rc=sky(r,sun)*.95; float st=smoothstep(.36,.10,r.y)*smoothstep(.2,.7,r.x);rc=mix(rc,vec3(.30,.38,.52),st*.7); vec3 hv=normalize(v+sun);float gl=pow(max(dot(n,hv),0.),520.)*2.4*(1.-min(fo,1.));float tint=.15+.05*clamp(s.r*8.,-1.,1.); vec3 c=(SHAL*1.25*tint*(1.-f)+rc*f)+vec3(1.,.95,.82)*gl;float al=clamp(tint*(1.-f)+f+gl,0.,1.);o=vec4(c/max(al,.001),al);vec3 fc=vec3(.93,.98,1.)*(.80+.25*max(dot(n,sun),0.));o=mix(o,vec4(fc,1.),foam*.94); }
  else { vec3 d=-v;vec3 nd=-n;vec3 t=refract(d,nd,1.333);float cs=abs(dot(v,n));vec3 dn=mix(DEEP,SHAL,.55);vec3 tir=mix(dn,SHAL*1.25,clamp(caus(p.xz*.8+gr*2.)*.55,0.,1.));vec3 c=tir;if(dot(t,t)>.1){float f=pow(1.-clamp((cs-.66)/.34,0.,1.),4.);vec3 sk=sky(normalize(vec3(t.x,abs(t.y),t.z)),sun)*1.15;c=mix(sk,tir,clamp(f,0.,1.));} c+=vec3(.8,.95,1.)*pow(max(dot(normalize(d+gr.x*.5),sun),0.),60.)*.8; float dist=length(p-cam);c=mix(c,vec3(.80,.94,.98),foam*.75);c=mix(c,mix(DEEP,SHAL,.7),1.-exp(-dist*.05));o=vec4(c,1.); }
  gl_FragColor=o;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));P.frustumCulled=!1,P.renderOrder=5,n.add(P);{let k=Td(new On({roughness:.35}),!0),X=document.createElement("canvas");X.width=8,X.height=2048;let C=X.getContext("2d"),z=208;for(let V=0;V<z;V++){let le=V/z*25,De=qh(le,25-le)<5;C.fillStyle=De?"#e8213c":(V>>2)%2?"#ffffff":"#1565e8",C.fillRect(0,V*2048/z,8,2048/z),C.fillStyle="rgba(0,10,40,.42)",C.fillRect(0,(V+.78)*2048/z,8,2048/z*.22)}let $=new Bi(X);$.colorSpace=sn,$.anisotropy=4,$.flipY=!1,k.map=$;let Y=k.onBeforeCompile;k.onBeforeCompile=(V,le)=>{Y(V,le),V.vertexShader=V.vertexShader.replace(`uniform float under;
void main() {`,"void main() {").replace("#include <common>",`#include <common>
`+hl).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=modelMatrix*vec4(position,1.);vec2 e=q.xz;transformed.y+=(wave(e).z+texture2D(sim,wuv(e+vec2(.08,0.))).r*.45)*smoothstep(0.,1.5,min(e.y,25.-e.y));}`)},k.customProgramCacheKey=()=>"rope";let O=new fr(.062,.062,T,8,160,!0);O.rotateX(Ca/2),O.translate(0,.012,T/2);let U=O.attributes.uv,G=O.attributes.position;for(let V=0;V<U.count;V++)U.setY(V,G.getZ(V)/T);for(let V=0;V<=Bt.n;V++){if(V===0||V===Bt.n)continue;let le=new Rt(O,k);t.push(le),le.position.x=-A+V*Bt.lane,le.castShadow=!1,n.add(le)}}return v.surf=P,v.hide=k=>{P.visible=!k;for(let X of t)X.visible=!k},v}function fg(i,e=1100){let t=new Float32Array(e*3),n=new Float32Array(e*4),s=new Vt;s.setAttribute("position",new Tt(t,3).setUsage(Lh)),s.setAttribute("d",new Tt(n,4).setUsage(Lh));let r={value:700},a=new _n({transparent:!0,depthWrite:!1,uniforms:{vh:r,under:At.under,cam:At.cam},vertexShader:"attribute vec4 d;varying vec4 v;uniform float vh,under;void main(){v=d;vec3 p=position;if(under<.5&&p.y<0.)p.y*=.76;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(d.x*vh*projectionMatrix[1][1]*.5/-q.z,220.);}",fragmentShader:`varying vec4 v;uniform float under;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;vec3 c;float a;if(v.z<.5){a=v.y*(1.-r*r)*.95;c=mix(vec3(.72,.90,.98),vec3(1.),smoothstep(.7,.0,length(p-vec2(-.12,-.14))*2.));}else if(v.z<1.5){a=v.y*pow(1.-r,1.6);c=vec3(.95,.985,1.);}else{float ed=smoothstep(.55,.95,r)*(1.-smoothstep(.95,1.,r));float hi=smoothstep(.32,.0,length(p-vec2(-.17,-.18)));a=v.y*(ed*.75+hi*.95+.12);c=mix(vec3(.60,.88,.96),vec3(1.),hi);if(under<.5)a*=.6;}gl_FragColor=vec4(c,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),o=new vo(s,a);o.frustumCulled=!1,o.renderOrder=6,i.add(o);let c=Array.from({length:e},()=>({l:0})),l=0;return{vh:r,pt:o,add(h,f,u,d,m,y,g,p,v,w=1){let _=c[l];l=(l+1)%e,_.t=h,_.x=f,_.y=u,_.z=d,_.vx=m,_.vy=y,_.vz=g,_.s=p,_.l=_.L=v,_.a=w},splash(h,f,u,d,m=0,y=0,g=.16){for(let p=0;p<u;p++){let v=Kt(),w=Kt()*6.28,_=(.3+Kt()*.8)*d;this.add(0,h+Xh(w)*g*Kt(),.02,f+cl(w)*g*Kt(),Xh(w)*_*.7+m*(.5+v),(1+Kt()*1.9)*d,cl(w)*_*.7+y*(.5+v),.012+.03*Kt()*Kt(),.9,1)}for(let p=0;p<(u/5|0);p++){let v=Kt()*6.28;this.add(1,h+Xh(v)*g,.05,f+cl(v)*g,Xh(v)*.5*d+m*.6,(.5+Kt()*.7)*d,cl(v)*.5*d+y*.6,.16+.22*Kt(),.45+Kt()*.25,.34)}},bubbles(h,f,u,d,m=.12,y=0,g=.022){for(let p=0;p<d;p++)this.add(2,h+(Kt()-.5)*m*2,f+(Kt()-.5)*m,u+(Kt()-.5)*m*2,(Kt()-.5)*.35,.2+Kt()*.3,(Kt()-.5)*.35+y,g*(.35+Kt()*Kt()*1.9),1.6+Kt()*1.3,.85)},step(h){for(let f=0;f<e;f++){let u=c[f],d=f*3,m=f*4;if(u.l<=0){n[m+1]=0,n[m]=0,t[d+1]=-99;continue}u.l-=h,u.t===2?(u.vy=qh(u.vy+h*1.6,.95),u.vx*=1-h*2,u.vz*=1-h*2,u.x+=(u.vx+cl(u.l*9+f)*.1)*h,u.z+=u.vz*h,u.y+=u.vy*h,u.y>-.02&&(u.l=0)):(u.vy-=(u.t?3.2:9.8)*h,u.t&&(u.s+=h*.55),u.x+=u.vx*h,u.y+=u.vy*h,u.z+=u.vz*h,u.y<0&&u.vy<0&&u.x>-6.9&&u.x<6.9&&u.z>0&&u.z<25&&(u.l=0)),t[d]=u.x,t[d+1]=u.y,t[d+2]=u.z,n[m]=u.s,n[m+1]=u.a*qh(1,u.l/u.L*2.2),n[m+2]=u.t}s.attributes.position.needsUpdate=!0,s.attributes.d.needsUpdate=!0},clear(){for(let h of c)h.l=0}}}function Ed(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Vt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=dg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][u]);let m=dg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function dg(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Tt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let y=h.getComponent(u,m);o.setComponent(u+f,m,y)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var{sin:hE,cos:uE,PI:Rd,random:fE}=Math,pg=7,qt=()=>(pg=pg*16807%2147483647)/2147483647,Cd=(i,e)=>{let t=new We(e),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return i.setAttribute("color",new Tt(s,3)),i.index?i.toNonIndexed():i},zn=(i,e,t,n,s,r,a,o=0,c=0)=>{let l=new fs(i,e,t);return o&&l.rotateX(o),c&&l.rotateY(c),l.translate(n,s,r),Cd(l,a)},hi=.7,mg=.1;function gg(i,e,t={}){let n=new Fn;e.add(n);let s=t.a||"#0b3fae",r=t.b||"#ffd23f",a=Bt.W/2,o=Bt.L,c=new Rt(new pa(150,32,20),new _n({side:bn,depthWrite:!1,uniforms:{sun:At.sun},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:Ad+`varying vec3 d;uniform vec3 sun;void main(){gl_FragColor=vec4(sky(normalize(d),sun),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));c.frustumCulled=!1,c.renderOrder=-5,n.add(c);{let O=new ls,U=c.clone();U.material=c.material.clone(),U.material.uniforms.sun=At.sun,O.add(U);let G=new Rt(new ai(300,300).rotateX(-Rd/2),new oa({color:"#6fb7cc"}));G.position.y=-1.5,O.add(G);let V=new ba(i);e.environment=V.fromScene(O,.03).texture,e.environmentIntensity=.62,V.dispose()}let l=new Bo("#fff0d6",2.9);l.castShadow=!0,l.shadow.mapSize.set(1024,1024),Object.assign(l.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40}),l.shadow.bias=-6e-4,l.shadow.normalBias=.02,e.add(l,l.target),e.add(new ko("#cfe9ff","#7fc4cf",.75));let h=document.createElement("canvas");h.width=h.height=256;{let O=h.getContext("2d");O.fillStyle="#cfc6b4",O.fillRect(0,0,256,256);for(let U=0;U<8;U++)for(let G=0;G<8;G++){let V=qt();O.fillStyle=`hsl(${36+V*6},${20+V*8}%,${77+V*7}%)`,O.fillRect(U*32+1,G*32+1,30,30)}}let f=new Bi(h);f.colorSpace=sn,f.wrapS=f.wrapT=ta,f.anisotropy=8;let u=new On({map:f,roughness:.55}),d=(O,U,G,V)=>{let le=new fs(U-O,.09,V-G),De=le.attributes.uv,j=le.attributes.position;for(let Re=0;Re<De.count;Re++)De.setXY(Re,(j.getX(Re)+(O+U)/2)/2.4,(j.getZ(Re)+(G+V)/2)/2.4);let ve=new Rt(le,u);ve.position.set((O+U)/2,mg-.045,(G+V)/2),ve.receiveShadow=!0,n.add(ve)};d(-40,40,-26,0),d(-40,40,o,o+26),d(-40,-a,0,o),d(a,40,0,o);let m=[];for(let[O,U,G,V]of[[0,-.14,2*a+.56,.28],[0,o+.14,2*a+.56,.28],[-a-.14,o/2,.28,o],[a+.14,o/2,.28,o]])m.push(zn(G,.05,V,O,mg+.02,U,"#1b63c9"));for(let O=0;O<Bt.n;O++)for(let U of[0,1]){let G=U?o:0,V=U?1:-1,le=Ws(O);m.push(zn(.62,.1,.86,le,hi-.06,G+V*.42,"#f4f7fb",U?-.12:.12),zn(.6,.02,.82,le,hi+0,G+V*.42,"#24344f",U?-.12:.12),zn(.34,hi-.1,.4,le,hi/2,G+V*.62,s),zn(.52,.05,.26,le,hi+.14,G+V*.76,"#24344f",U?.5:-.5))}let y=O=>{let U=document.createElement("canvas");U.width=U.height=128;let G=U.getContext("2d");G.fillStyle=s,G.fillRect(0,0,128,128),G.fillStyle="#fff",G.font='400 104px "Lilita One",Arial Black',G.textAlign="center",G.textBaseline="middle",G.fillText(O,64,70);let V=new Bi(U);return V.colorSpace=sn,V};for(let O=0;O<Bt.n;O++)for(let U of[0,1]){let G=new Rt(new ai(.32,.32),new On({map:y(O+1),roughness:.5}));G.position.set(Ws(O),hi/2+.05,U?o+.418:-.418),U?G.rotation.y=Rd:G.rotation.y=0,n.add(G)}let g=7,p=a+4.2;for(let O=0;O<g;O++)m.push(zn(.95,.42*(O+1)+.35,34,p+O*.95,(.42*(O+1)+.35)/2,o/2,O%2?"#e3e9f1":"#d5dde8"));m.push(zn(.12,1,34,p-.55,.55,o/2,s));for(let O=0;O<12;O++)m.push(zn(.1,5.2,.1,p+6.8,2.9,-3+O*2.8,"#e9eef5"));let v=zn(7.6,.12,35,p+3.6,5.75,o/2,"#ffffff");v.rotateZ,m.push(v);for(let O=0;O<26;O++){let U=O<15,G=U?26+qt()*22:-26-qt()*18,V=-34+qt()*95,le=U?9+qt()*20:5+qt()*9;m.push(zn(4+qt()*5,le,4+qt()*6,G,le/2,V,["#a9c1d8","#bccfe0","#94b2cd","#d6dfe8"][qt()*4|0]))}for(let O=0;O<46;O++){let U=O%2?1:-1,G=U>0?22+qt()*3:-14-qt()*9,V=-22+qt()*72,le=1.3+qt()*1.4,De=new Do(1.2+qt()*.9,1);De.scale(1,1.15,1),De.translate(G,le+1.2,V),m.push(Cd(De,["#3f9b4a","#2f8443","#59b152"][qt()*3|0]),zn(.22,le+.4,.22,G,le/2,V,"#7a5a3c"))}for(let O=0;O<2;O++)for(let U=0;U<9;U++)for(let G=0;G<2;G++);m.push(zn(.1,.9,o+8,-a-3.4,.55,o/2,"#ffffff"));for(let O=0;O<9;O++)m.push(zn(.06,.66,3.3,-a-3.47,.56,-1.5+O*3.55,O%2?s:r));for(let O of[5,o-5]){for(let U of[-a-.5,a+.5])m.push(zn(.05,1.9,.05,U,.95,O,"#e9eef5"));m.push(zn(2*a+1,.012,.012,0,1.86,O,"#ffffff"));for(let U=0;U<28;U++){let G=new Vt,V=-a+.1+U*.5;G.setAttribute("position",new Tt(new Float32Array([V,1.86,O,V+.34,1.86,O,V+.17,1.5,O,V+.34,1.86,O,V,1.86,O,V+.17,1.5,O]),3)),G.computeVertexNormals(),G.setAttribute("uv",new Tt(new Float32Array(12),2)),m.push(Cd(G,U%2?s:r))}}let w=new Rt(Ed(m),new On({vertexColors:!0,roughness:.6}));w.castShadow=!0,w.receiveShadow=!0,n.add(w);let _=new ha(.17,.34,3,8);_.translate(0,.36,0);let A=new pa(.125,10,8);A.translate(0,.86,0);let T=[-1,1].map(O=>{let U=new ha(.05,.34,2,5);return U.rotateZ(O*.35),U.translate(O*.25,.5,0),U}),x=Ed([_,...T,A].map((O,U)=>{let G=O.attributes.position.count,V=new Float32Array(G).fill(U===3?1:0);return O.setAttribute("hd",new Tt(V,1)),O})),M=(t.crowd||1)*330|0,L=new On({roughness:.8}),R={value:.15};L.onBeforeCompile=O=>{O.uniforms.time=At.time,O.uniforms.cheer=R,O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute float hd;attribute vec3 skin;attribute float ps;varying vec3 vs;varying float vh;uniform float time,cheer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vs=skin;vh=hd;{float j=abs(sin(time*(5.+ps*2.)+ps*20.));transformed.y+=j*.16*cheer*step(.25,ps);transformed.x+=sin(time*1.7+ps*30.)*.02;if(hd<.5&&abs(position.x)>.2&&cheer>.5&&ps>.4)transformed.y+=.5*position.y*cheer;}`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vs;varying float vh;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vh>.5)diffuseColor.rgb=vs;`)};let P=new yo(x,L,M),k=new Float32Array(M*3),X=new Float32Array(M),C=new Ze,z=new We,$=["#8a5638","#c98d68","#e8b894","#5c3a26","#f0c7a6"],Y=[s,r,"#ffffff","#e8213c","#19b8c9","#ff8a3d","#7b4dff","#2fbf71"];for(let O=0;O<M;O++){let U=qt()*g|0,G=-3.8+qt()*32.6;C.makeRotationY(-Rd/2+(qt()-.5)*.5),C.setPosition(p+U*.95-.05,.42*(U+1)+.34,Math.round(G/.62)*.62+(qt()-.5)*.12),P.setMatrixAt(O,C),P.setColorAt(O,z.set(Y[qt()*Y.length|0])),z.set($[qt()*5|0]),k.set([z.r,z.g,z.b],O*3),X[O]=qt()}return x.setAttribute("skin",new hs(k,3)),x.setAttribute("ps",new hs(X,1)),P.frustumCulled=!1,n.add(P),{g:n,sun:l,cheer:R,people:P,follow(O,U){l.target.position.set(O,0,U),l.position.set(O,0,U).addScaledVector(At.sun.value,18)}}}var Xs=25,ul=1.02,{abs:Pd,min:Gn,max:Ai,sin:xg,PI:Id,random:yg}=Math,sM=(i,e,t)=>Gn(t,Ai(e,i)),Rr=(i,e,t)=>i+(e-i)*t,vg={L:.7,R:.2},fl=1.35;var Ld={free:vg,back:{L:.1,R:.6},breast:{L:.04,R:.5},fly:{L:.95,R:.4}},rM={free:{ph:.95,n:"R"},back:{ph:.35,n:"R"},breast:{ph:.8,n:"L"},fly:{ph:.05,n:"R"}},aM={free:1,back:.88,breast:.74,fly:.94},oM={free:1,back:1.1,breast:1.22,fly:1.05},vs=i=>i==="breast"||i==="fly",lM=(i,e)=>{let t=Wh[i].surge(e);return typeof t=="number"?t:t[0]},Ia=class{constructor(e){Object.assign(this,{lane:0,me:!1,v0:1.58,th:.76,name:"",react:.2,ai:null,style:"free",off:0,base:0,breath2:0,n:{perfect:0,soon:0,good:0,late:0,early:0,wrong:0}},e),this.styles&&(this.style=this.styles[0]),this.reset(e.start||"block")}reset(e){this.st=e==="block"&&this.style!=="back"?"block":"push",this.gun=e==="block"&&this.st==="push",e=this.st,this.begin(),this.t=0,this.lap=0,this.x=e==="block"?-.3:.55,this.y=e==="block"?0:-.35,this.v=0,this.kick=0,this.flow=.55,this.energy=1,this.air=1,this.breath=0,this.bSide=0,this.wait=0,this.arrived=!1,this.buf=null,this.q=[],this.strokes=0,this.since=0,this.breaths=0,this.goodBreaths=0,this.time=0,this.splits=[],this.done=!1,this.sprint=!1,this.turns=[],this.kicks=[],this.kph=0,this.spin=0,this.startQ=0,this.ev=[],this.glide=0,this.gasp=0,this.first=!0,this.dolph=0}begin(){let e=rM[this.style];this.ph=e.ph,this.next=e.n,this.arrived=!1,this.wait=0,this.buf=null,this.first=!0,this.breath2=0,this.air2=!1}get dir(){return(this.lap+this.off)%2?-1:1}get z(){return this.dir>0?this.x:Xs-this.x}get total(){return this.base+this.lap*Xs+this.x}get toWall(){return Xs-this.x}emit(e,t){this.ev.push([e,t])}go(e){this.st!=="block"&&this.st!=="push"||(this.startQ=e,this.t=0,this.st==="block"?this.st="flight":(this.st="under",this.v=2.5+.35*e,this.uy=-.35,this.ul=this.gun?6.8:3.4,this.gun&&(this.v+=.35)),this.emit("go",e))}dolphin(e){if(this.kicks.push(e),this.glides){this.arrow=Gn(1,(this.arrow||0)+e/3),this.v+=.1*e,this.emit("dolphin",e);return}this.v+=.12+.34*e,this.dolph=1,this.emit("dolphin",e)}pull(e,t=!1){if(this.st!=="swim"||this.gasp>0)return null;if(e!==this.next)return this.n.wrong++,this.emit("wrong",e),this.flow=Ai(.2,this.flow-.06),"wrong";let n=this.Th,s=this.left(),r,a;if(this.arrived){let o=this.wait/n;r=o<.26?1:o<.6?.74:Ai(.35,.7-.25*(o-.6)),a=o<.26?"perfect":o<.6?"good":"late",this.stroke(e,t,r)}else{let o=s/n;if(o>.42)return this.n.early++,this.emit("early",e),this.flow=Ai(.2,this.flow-.1),this.q.push(.25),"early";r=o<.2?1:.72,a=o<.2?"perfect":"soon",this.buf={side:e,air:t,q:r}}return this.q.push(r),this.n[a]=(this.n[a]||0)+1,this.emit(a,e),a}stroke(e,t,n){this.arrived=!1,this.wait=0,this.buf=null;let s=this.style;(!vs(s)||(s==="breast"?e==="L":e==="R"))&&(this.strokes++,this.since++),this.flow=Rr(this.flow,n,.34),this.next=e==="L"?"R":"L",this.pulling=e,this.first=!1,s==="breast"?e==="L"&&(this.breaths++,this.goodBreaths++,this.since=0):s==="fly"?e==="R"?t&&(this.air2=!0,this.breaths++,this.emit("breath",e),this.since=0):this.air2=!1:t&&s==="free"&&(this.bSide=e==="L"?1:-1,this.breaths++,this.air<.9&&this.goodBreaths++,this.emit("breath",e),this.since=0,this.inhale=1),this.emit("pull",{side:e,q:n})}addAir(e){return this.part==="legs"||this.style==="back"||this.style==="breast"?!1:this.style==="fly"?this.buf&&this.buf.side==="R"&&!this.buf.air?(this.buf.air=!0,!0):this.pulling==="R"&&!this.air2&&this.st==="swim"&&this.ph>.38&&this.ph<.6?(this.air2=!0,this.breaths++,this.since=0,this.emit("breath",e),!0):!1:this.buf&&this.buf.side===e&&!this.buf.air?(this.buf.air=!0,!0):this.pulling===e&&!this.bSide&&this.st==="swim"&&(this.ph-vg[e]+1)%1<.26?(this.bSide=e==="L"?1:-1,this.breaths++,this.air<.9&&this.goodBreaths++,this.since=0,this.emit("breath",e),!0):!1}get Th(){return this.th*oM[this.style]*(this.sprint&&this.energy>.02?.8:1)*Rr(1.1,.96,this.flow)}left(){return((Ld[this.style][this.next]-this.ph)%1+1)%1/.5*this.Th}flip(e){this.st==="swim"&&(this.st="turn",this.t=0,this.open=vs(this.style),this.x0=this.x,this.tq=e,this.turns.push(e),this.splits.push(this.time),this.bSide=0,this.breath=0,this.emit("turn",e))}step(e){this.t+=e;let t=this.st;if(t!=="block"&&t!=="push"&&!this.done&&(this.time+=e),this.kick+=e*(t==="swim"?this.sprint?2.75:2.25:1.2),this.dolph*=Math.exp(-e*2.2),t==="flight"){let s=this.t/.86;this.x=-.3+3.15*Ai(0,(s-.22)/.78),s>=1&&(this.st="under",this.t=0,this.v=3.05+.35*this.startQ,this.uy=-.05,this.ul=7.6,this.emit("entry"))}else if(t==="under"){this.v=this.glides?Ai(.3,this.v-e*this.v*Rr(.5,.2,Gn(1,this.arrow||0))):Ai(1.35,this.v-e*(this.v-1.25)*.95),this.x+=this.v*e;let n=this.ul>4?-.78:-.52,s=this.t,r=sM((this.x-this.ul+1.6)/1.6,0,1);this.y=Rr(Rr(this.uy,n,1-Math.exp(-s*3.6)),-.06,r*r*(3-2*r)),this.air=Ai(.35,this.air-e*.03),this.x>this.ul&&(this.st="swim",this.y=-.06,this.begin(),this.t=0,this.emit("up"))}else if(t==="swim"){let n=this.Th;if(this.gasp>0&&(this.gasp-=e,this.air=Gn(1,this.air+e*.75),this.gasp<=0&&this.emit("gaspend")),this.arrived)this.wait+=e,this.ph=(Ld[this.style][this.next]+.028*(1-Math.exp(-this.wait*2.2)))%1,this.wait>n*(this.style==="breast"&&this.next==="L"?1.7:1.2)&&(this.flow=Ai(.12,this.flow-e*.38));else{let l=this.left(),h=e*.5/n;if(l<=e)if(this.ph=Ld[this.style][this.next],this.arrived=!0,this.wait=0,this.buf){let f=this.buf;this.stroke(f.side,f.air,f.q)}else this.emit("ready",this.next);else this.ph=(this.ph+h)%1}let s=this.ph;this.bSide&&(s-(this.bSide>0?.27:.77)+1.5)%1-.5>.2&&(s-(this.bSide>0?.27:.77)+1.5)%1-.5<.4&&(this.bSide=0);let r=this.bSide>0?Yh(s,.27):this.bSide<0?Yh(s,.77):0;if(this.breath+=(this.bSide*r-this.breath)*Gn(1,e*14),this.gasp>0&&(this.breath*=.8),this.style==="fly"){let l=this.air2&&s>.42&&s<.92;this.breath2+=((this.air2?1:0)-this.breath2)*Gn(1,e*9),l&&s<.8&&(this.air=Gn(1,this.air+e*2.6))}this.style==="back"||this.style==="breast"&&s>.16&&s<.42?this.air=Gn(1,this.air+e*3):this.style==="fly"&&this.air2&&s>.42&&s<.8||(Pd(this.breath)>.72?this.air=Gn(1,this.air+e*2.6):this.air=Ai(0,this.air-e*(this.sprint?.165:.125))),this.air<=0&&this.gasp<=0&&(this.gasp=1.5,this.flow=.25,this.emit("gasp")),this.sprint?this.energy=Ai(0,this.energy-e*.115):this.energy=Gn(1,this.energy+e*.012);let a=this.v0*aM[this.style]*(.52+.48*this.flow);this.sprint&&this.energy>.02&&(a*=1.13),this.gasp>0&&(a*=.6),a*=1-.02*Pd(this.breath);let o=this.style,c=this.arrived?o==="breast"&&this.next==="L"?-.2*Gn(1,this.wait*.8):-.42*Gn(1,this.wait):o==="free"||o==="back"?.07*xg(this.left()/n*Id):lM(o,s)-1;this.v+=(a*(1+c)-this.v)*(1-Math.exp(-e*2.6)),this.x+=this.v*e,this.lap+1<this.laps?this.toWall<(vs(o)?.94:.8)&&this.flip(.25):this.toWall<=ul+.02&&(this.st="touch",this.t=0,this.x0=this.x,this.done=!0,this.emit("touch"))}else if(t==="turn"){let[n,s,r]=this.open?[.62,.8,.96]:[.42,.6,.76],a=this.t;this.T1=n;let o=Xs-.5;if(a<n){let c=a/n;this.spin=Id*c*c*(3-2*c),this.x=Rr(this.x0,o,1-(1-c)*(1-c)),this.y=-.06-.34*xg(c*Id/2)}else this.turned||(this.turned=!0,this.lap++,this.styles&&(this.style=this.styles[this.lap]||this.style),this.x=.5,this.spin=0,this.emit("plant"));if(this.turned)if(a<s)this.y=-.42;else{let c=Gn(1,(a-s)/(r-s));this.x=.5+.45*c*c,c>=1&&(this.turned=!1,this.st="under",this.t=0,this.v=2.35+.55*this.tq,this.uy=-.44,this.ul=4.2,this.roll0=1,this.emit("push",this.tq))}}else t==="touch"&&(this.style==="back"&&(this.v*=.98),this.v*=Math.exp(-e*5),this.x=Gn(Xs-ul+.16,this.x+this.v*e*.3));this.only&&this.only!=="both"&&this.st==="swim"&&this.arrived&&this.next!==this.only&&this.stroke(this.next,this.style==="fly"&&this.since>=1,1),this.stopAt&&!this.done&&(this.total>=this.stopAt||this.glides&&this.st==="under"&&this.v<.42)&&(this.done=!0,this.emit("line")),this.ai&&this.think(e)}think(e){let t=this.ai;if(this.st==="under"&&(t.k=(t.k||0)-e,t.k<=0&&this.kicks.length<(t.kicks??2)&&(t.k=.42,this.dolphin(t.q))),this.st!=="swim")return;let n=this.laps*Xs-this.lap*Xs-this.x;if(this.sprint=n<(t.last??8)&&this.energy>.05,this.arrived&&this.wait>=(t.w??.03)*(1+yg())){let s=this.style==="fly"?this.since>=1:this.since>=2;this.pull(this.next,s),this.flow=Rr(this.flow,t.q,.5)}this.lap+1<this.laps&&this.toWall<fl-(t.tq>.7?0:.25)&&this.flip(t.tq??.7)}},Yh=(i,e)=>{let t=Pd(((i-e+.5)%1+1)%1-.5);return t<.1?1:t>.21?0:1-(t-.1)/.11},La=class{constructor(e){this.o=e;let t=e.dist/Xs;this.me=new Ia({...e.me,me:!0,lane:e.lane??2,start:e.start}),this.all=[this.me,...(e.rivals||[]).map(n=>new Ia({...n,start:e.start,ai:{q:.8,tq:.7,...n.ai}}))];for(let n of this.all)n.laps=t;this.clock=0,this.on=!1,this.order=[]}fire(){this.on=!0;for(let e of this.all)e.ai&&(e.goAt=e.react+yg()*.05)}step(e){this.on&&(this.clock+=e);for(let t of this.all){t.ai&&t.goAt!=null&&this.clock>=t.goAt&&(t.goAt=null,t.go(t.ai.q));let n=t.done;t.step(e),this.on&&!t.mid&&t.st!=="block"&&t.st!=="push"&&!n&&t.done&&(t.final=this.clock,this.order.push(t))}}place(e){let t=this.order.indexOf(e);return t>=0?t+1:1+this.all.filter(n=>n!==e&&(n.done||n.total>e.total)).length}};var{sin:qs,cos:bE,PI:Ys,min:Yi,max:pl,abs:Pa,random:Ln}=Math,$s=N,Mg=rn,Cr=(i,e,t)=>i+(e-i)*t,Jt=(i,e,t)=>(t=Yi(1,pl(0,(t-i)/(e-i))),t*t*(3-2*t)),_g=new $s,$h=new $s(1,0,0),cM=new $s(0,1,0),hM=new $s(0,0,1),dl=new Mg,bg=new Mg,qi=new $s,Sg=new $s,uM=fM();function fM(){return[..."LR"].flatMap(i=>["clav","arm","fore","hand"].map(e=>Kn(e+i)))}var Zh=class{constructor(e,t,n){this.b=new zh(t),Td(this.b.mat),e.add(this.b.group),ke.line||(lg(this.b.ax),cg(),ke.tuckUp=Xt({face:"up",spine:.55,chest:.55,neck:.35,head:.35,arm:{u:[.22,-.35,.9],f:[.1,.75,.7]},leg:[2.05,2.15,.5,.02]}),ke.open2=Xt({face:"up",spine:.35,chest:.2,neck:-.2,head:-.3,armL:{u:[.1,1,.55],f:[.04,1,.4],lift:.2},armR:{u:[.3,-.6,.8],f:[.1,.2,1]},leg:[1.85,2.05,.3,.04]}),ke.hangB=Xt({face:"up",spine:.12,chest:.06,arm:{u:[.25,-.25,1],f:[.15,.15,1]},leg:[1.45,1.72,-.1,.05]})),this.s=n,this.P=gs(),this.A=gs(),this.C=gs(),this.F=gs(),this.fade=1,this.st="",this.look=t,this.prev={},this.idle=Ln()*9,this.kickAmp=1,this.up=0}stand(e,t="L"){return this.b.set(e,_g),this.b.at("toetip"+t,qi),this.b.at("toe"+t,Sg),Yi(qi.y,Sg.y)}frame(e,t){let n=this.s,s=this.P,r=this.b.group;(n.st!==this.st||n.fault!==this.fa||n.style!==this.sy&&n.st==="swim")&&(this.fa=n.fault,this.sy=n.style,ll(this.F,this.last||s),this.fade=this.last?0:1,this.prevSt=this.st,this.st=n.st,this.ft={turn:.1,under:.12,swim:.34,touch:.3,flight:.01}[n.st]||.25,this.g0={p:r.position.clone(),q:r.quaternion.clone()});let a=n.dir>0?0:Ys,o=0,c=0,l=n.y,h=Ws(n.lane),f=n.z,u=y=>n.dir>0?y:25-y,d=n.style==="back",m=2*Ys*n.kick;if(n.st==="block"){let y=this.ready=Yi(1,pl(0,(this.ready||0)+(n.marks?e*2.6:-e*3)));Qn(s,ke.stand,ke.marks,Jt(0,1,y));let g=qs(t*1.7+this.idle)*.006,p=this.stand(s,"L");this.b.at("toetipL",qi),l=hi+.045-p+g*(1-y),f=u(-.03-qi.z)}else if(n.st==="push"){if(ll(s,ke.plant),c=0,l=-.42,f=u(.5),d&&n.gun){l=-.3;for(let y of uM)s[y].copy(ke.hangB[y])}}else if(n.st==="flight"){let y=n.t/.86,g=Jt(0,.26,y);if(y<.26){Qn(s,ke.marks,ke.launch,g);let p=this.stand(s,"R");this.b.at("toetipL",qi),l=hi+.045-this.stand(s,"L"),f=-.03-qi.z,this.lift={y:l,z:f},f=u(f)}else{let p=(y-.26)/.74,v=Jt(0,.55,p);Qn(s,ke.launch,p<.5?ke.pike:ke.line,1),Qn(s,ke.launch,ke.pike,v),p>.5&&Qn(s,ke.pike,ke.line,Jt(.5,.95,p)),o=Cr(-.02,.62,Jt(.05,1,p))*v;let w=this.lift||{y:1.4,z:0};f=u(Cr(w.z,2.85,p)),l=w.y+1.05*p*.74-(w.y+.05+1.05*.74)*p*p}}else if(n.st==="under"){let y=this.dph=(this.dph||0)+e*(1.5+n.dolph*1.2),g=.35+.9*n.dolph,p=Jt(0,1,(n.ul-n.x)/1.2),v=d?ke.lineUp:ke.line;if(n.glides){let A=Yi(1,n.arrow||0);Qn(s,d?ke.sloppyUp:ke.sloppy,v,Jt(0,1,A))}else ll(s,v);bg.copy(d?Ra:ys);let w=qs(2*Ys*y);for(let[A,T]of[[0,.13*qs(2*Ys*y-.9)],[1,.05*qs(2*Ys*y-.4)]])s[A].premultiply(dl.setFromAxisAngle($h,T*g));for(let A=2;A<s.length;A++)s[A].premultiply(dl.setFromAxisAngle($h,-.05*w*g));n.glides||(p>.5?Md(s,s[0],y,g):n.style==="breast"||(n.style==="fly"?Md(s,s[0],n.kick*.8,.7):ol(s,bg,n.kick,.8,d)));let _=(n.y-(this.ly??n.y))/pl(e,.001);this.vy=Cr(this.vy||0,_,Yi(1,e*8)),o=-Math.atan2(this.vy,pl(1,n.v))*.9,this.prevSt==="flight"&&(o=Cr(.62,o,Jt(0,.55,n.t))),(n.roll0&&n.lap>0||this.prevSt==="push"||this.prevSt==="turn")&&(d||(c=Ys*(1-Jt(.12,.75,n.t))))}else if(n.st==="swim"&&n.style&&n.style!=="free")wd(s,n.style,{ph:n.ph,kick:n.kick,breath:n.breath2,amp:1,part:n.part,fault:n.fault}),l=(s.dy||0)+.045,o+=s.pitch||0;else if(n.st==="swim"){let y=n.flow;if(wd(s,"free",{ph:n.ph,kick:n.kick,breath:n.breath,amp:n.sprint?1.15:.92,roll:1,part:n.part,fault:n.fault}),n.gasp>0){let g=Jt(0,.3,1.5-n.gasp)*Jt(0,.3,n.gasp);for(let p of[3,4])s[p].premultiply(dl.setFromAxisAngle($h,-.75*g*(p-2)/1));o=-.2*g}l=n.y+(.03*Pa(n.breath)+.022)*Yi(1,n.t*3)+.012*qs(4*Ys*n.ph),o+=-.03-.02*Pa(n.breath)+(s.pitch||0),l+=s.dy||0}else if(n.st==="turn"){let y=n.t,g=n.open,p=g?.62:.42;if(n.turned)y<p+.18?Qn(s,g?ke.open2:ke.tuckUp,ke.plant,Jt(p,p+.16,y)):Qn(s,ke.plant,ke.push,Jt(p+.18,p+.34,y));else if(g)Qn(s,ke.touch2,ke.open,Jt(.06,.4,y)),o=-n.spin;else{let v=Jt(0,.24,y);Qn(s,ke.touch,ke.tuck,v),o=n.spin}}else if(n.st==="touch"){let y=Jt(.05,.75,n.t),g=this.cheer?ke.cheer:ke.hang;Qn(s,d?ke.touchB:n.style==="breast"||n.style==="fly"?ke.touch2:ke.touch,g,y),l=Cr(-.08,-.62+.03*qs(t*2+this.idle),y),f=n.z+n.dir*.02*y,c=.05*qs(t*2.2+this.idle)*y,a+=this.cheer?Ys*0:0}if(this.ly=n.y,this.fade<1){this.fade=Yi(1,this.fade+e/this.ft);let y=Jt(0,1,this.fade);n.st==="turn"&&n.turned||Qn(s,this.F,s,y)}this.last=this.last||gs(),ll(this.last,s),r.position.set(h,l,f),r.quaternion.setFromAxisAngle(cM,a),o&&r.quaternion.multiply(dl.setFromAxisAngle($h,o)),c&&r.quaternion.multiply(dl.setFromAxisAngle(hM,c)),this.fade<1&&n.st==="swim"&&this.g0&&(r.position.y=Cr(this.g0.p.y,l,Jt(0,1,this.fade))),this.b.set(s,_g);{let y=n.style&&n.style!=="free",g=n.st==="swim"?y?s.mouth:Jt(.35,.9,Pa(n.breath)):n.st==="touch"?.55*Jt(.4,1,n.t)*(.7+.3*qs(t*5)):0;if(this.open=Cr(this.open||0,.6*(n.gasp>0?1:g),Yi(1,e*16)),n.me){let p=this.b.M.bones,v=this.b.bones[4];qi.set(0,(p.lipU[1]+p.lipD[1])/2-p.head[1],p.lipD[2]-p.head[2]).applyQuaternion(v.quaternion).add(v.position).applyQuaternion(r.quaternion).add(r.position),this.mouth=(this.mouth||new $s).copy(qi);let w=n.st==="swim"?y?n.style==="back"?.4:s.mouth:n.gasp>0?.6:Pa(n.breath):0;At.tr.value.set(qi.x+(y?0:Math.sign(n.breath)*n.dir*.05),qi.z,.26,.055*Jt(.25,.9,w))}this.b.mat.userData.u.open.value=this.open}}world(e,t=new $s){return this.b.at(e,t).applyQuaternion(this.b.group.quaternion).add(this.b.group.position)}water(e,t,n,s){let r=this.s,a=this.b.group.position,o=r.dir*r.v;At.sh.value[r.lane]?.set(a.x,a.z,r.st==="block"?0:a.y<.3?1:0,0);let c=l=>{let h=this.world(l),f=this.prev[l],u={y:h.y,vy:f?(h.y-f.y)/pl(e,.001):0,x:h.x,z:h.z,was:f?f.y:h.y};return this.prev[l]={y:h.y},u};if(r.st!=="block"){for(let l of["handL","handR"]){let h=c(l);r.st==="swim"&&(h.was>0&&h.y<=0?((r.style==="fly"||r.style==="back")&&(t.drop(h.x,h.z,.22,-.03,.7),n.splash(h.x,h.z,s?22:8,r.style==="fly"?.95:.7,0,r.dir*.6,.12)),t.drop(h.x,h.z,.15,-.018,.3),n.splash(h.x,h.z,s?9:4,.55,0,r.dir*.5,.08),s&&n.bubbles(h.x,-.12,h.z,10,.07,-r.dir*.2)):h.was<=0&&h.y>0?(t.drop(h.x,h.z,.15,.014,.26),n.splash(h.x,h.z,s?8:3,.6,0,-r.dir*.35,.09)):h.y>0&&h.y<.3&&s&&Ln()<e*30?n.add(0,h.x,h.y,h.z,0,-.2,o*.5,.012+Ln()*.012,.6,1):h.y<-.1&&s&&Ln()<e*16&&n.bubbles(h.x,h.y,h.z,1,.05,0,.014))}for(let l of["toeL","toeR"]){let h=c(l);if(!(r.style==="breast"&&h.y<-.06))if(r.style==="fly"&&h.was>-.06&&h.y<=-.06&&h.vy<-.5&&(t.drop(h.x,h.z,.34,.05,1),n.splash(h.x,h.z,s?30:12,1.05,0,-r.dir*.3,.18),s&&n.bubbles(h.x,-.25,h.z,26,.16,0,.026)),r.st==="swim"&&h.y>-.2){let f=Yi(1,Pa(h.vy)*.45);Ln()<e*42&&t.drop(h.x,h.z,.19,(Ln()-.35)*.03*f,.75+.35*f),h.y>-.13&&Ln()<e*(s?26:12)*f&&n.splash(h.x,h.z,r.sprint?9:6,r.sprint?1:.72,0,-r.dir*.25,.13),s&&Ln()<e*26&&n.bubbles(h.x,h.y-.06,h.z,2,.11,0,.018)}else r.st==="under"&&s&&Ln()<e*14*(.2+r.dolph)&&n.bubbles(h.x,h.y,h.z,1,.08,0,.018)}if(r.st==="swim"){let l=this.world("head");t.drop(l.x,l.z+r.dir*.18,.3,.0011*r.v,.34),s&&Ln()<e*22&&n.splash(l.x+(Ln()-.5)*.16,l.z+r.dir*.16,2,.42,0,-r.dir*.3,.08);{let h=this.world("arm1"+((r.ph-.46+1)%1>.6?"L":"R"));h.y>.02&&Ln()<e*30&&t.drop(h.x,h.z-r.dir*.1,.16,.004,.5)}t.drop(a.x,a.z,.3,-9e-4*r.v,.05),s&&r.style!=="back"&&(r.style&&r.style!=="free"?this.P.mouth<.15:Pa(r.breath)<.3)&&Ln()<e*(r.gasp>0?0:26)&&n.bubbles(l.x,l.y-.1,l.z+r.dir*.12,2,.035,-r.dir*.2,.017)}else if(r.st==="under"&&s&&Ln()<e*22){let l=this.world("head");n.bubbles(l.x,l.y-.05,l.z,1,.05,0,.016)}}}entry(e,t){let n=Ws(this.s.lane),s=this.s.z+this.s.dir*1;for(let r=0;r<5;r++)e.drop(n+(Ln()-.5)*.3,s-r*.28*this.s.dir,.34,r?.05:-.1,1.2);t.splash(n,s-.2,46,1.5,0,this.s.dir*.5,.22),t.splash(n,s-.9,30,1.15,0,this.s.dir*.3,.2),t.bubbles(n,-.35,s-.5,70,.24,this.s.dir*1,.03)}big(e,t,n=1){let s=this.world("foot"+(Ln()<.5?"L":"R"));e.drop(s.x,s.z,.4,.07*n,1.1),t.splash(s.x,s.z,28*n|0,1.1,0,0,.25),t.bubbles(s.x,Yi(s.y,-.3),s.z,36*n|0,.22,0,.028)}dispose(){this.b.dispose()}};var Ke=(i,e,t=.8,n={})=>({name:i,v0:e,ai:{q:t,tq:t>.8?.9:.6,...n}}),ee={end:["Finish the swim",i=>i.done],tech:i=>[`Timing ${i}% or better`,e=>e.tech>=i],br:i=>[`Breathe ${i} times`,e=>e.breaths>=i],calm:["Never run out of air",i=>i.gasps===0],place:i=>[i===1?"Finish first":i===2?"Finish in the top 2":"Finish in the top 3",e=>e.place<=i],st:i=>[`${i} strokes or fewer`,e=>e.strokes<=i],turn:["A quick turn",i=>i.turn>=.7],start:["A fast start",i=>i.start>=.7],time:i=>[`Under ${i} seconds`,e=>e.time<i],kick:["3 strong kicks under water",i=>i.kicks>=3]},wg=[{t:"Long arms",s:"Tap left, tap right",dist:25,start:"wall",auto:!0,slow:1,watch:"arms",cam:"under",goals:[ee.end,ee.tech(55),ee.tech(80)],coach:"Reach far in front, then pull all the way to your leg. Tap when the ring closes.",learn:"One arm always waits in front while the other one pulls."},{t:"Turn to breathe",s:"Swipe up to breathe",dist:25,start:"wall",slow:1,watch:"breath",cam:"front",goals:[ee.end,ee.br(4),ee.calm],coach:"Blow bubbles in the water. Then turn your head to the side for air. Swipe up instead of a tap.",learn:"Turn your head, do not lift it. One goggle stays in the water."},{t:"First race",s:"25 m against two friends",dist:25,start:"wall",rivals:[Ke("Finn",1.16),Ke("Coral",1.3)],goals:[ee.end,ee.place(1),ee.tech(75)],coach:"Your first race! Smooth arms are faster than quick arms.",learn:"Smooth and long beats fast and short."},{t:"The dive",s:"Blocks, dive, three kicks",dist:25,start:"block",watch:"dive",rivals:[Ke("Finn",1.22),Ke("Marina",1.36)],goals:[ee.start,ee.kick,ee.place(1)],coach:"Take your marks! Tap on the beep, fly like an arrow, then kick three times under water.",learn:"Hands together, arms behind your ears, body like an arrow."},{t:"The flip turn",s:"50 m, one turn",dist:50,start:"wall",watch:"turn",rivals:[Ke("Coral",1.26),Ke("Skipper",1.38)],goals:[ee.end,ee.turn,ee.place(1)],coach:"The flags mean five metres to the wall. Tap TURN on the black T, roll over and push!",learn:"Count your strokes from the flags to the wall. It is the same number every time."},{t:"Fewer strokes",s:"Long and strong",dist:25,start:"wall",goals:[ee.st(17),ee.st(15),ee.tech(80)],coach:"Swim the length with as few strokes as you can. Wait for the ring and glide a little.",learn:"Good swimmers go further with every stroke."},{t:"Fifty metres",s:"Full race, six lanes",dist:50,start:"block",rivals:[Ke("Finn",1.2),Ke("Coral",1.26),Ke("Skipper",1.32),Ke("Marina",1.36),Ke("River",1.4)],goals:[ee.place(3),ee.place(1),ee.calm],coach:"Dive, swim, turn, touch. Everything you learned, in one race.",learn:"Swim all the way into the wall. Do not slow down before you touch it."},{t:"Sprint finish",s:"Save it for the end",dist:50,start:"block",sprint:!0,rivals:[Ke("Coral",1.32),Ke("Skipper",1.36,.85,{last:14}),Ke("Marina",1.4),Ke("Tide",1.44,.85,{last:16}),Ke("River",1.42)],goals:[ee.place(3),ee.place(1),ee.calm],coach:"You have a SPRINT button now. Use it too early and your legs get tired.",learn:"A strong kick is fast, but it uses a lot of air and energy."},{t:"One hundred",s:"Four lengths, one plan",dist:100,start:"block",sprint:!0,rivals:[Ke("Marina",1.34),Ke("Tide",1.38),Ke("River",1.42),Ke("Skipper",1.3),Ke("Pearl",1.45)],goals:[ee.place(3),ee.calm,ee.place(1)],coach:"Four lengths. Start calm, breathe often, and finish strong.",learn:"Swim the second half as fast as the first. That is called pacing."},{t:"Storm",s:"The boss of lane three",dist:50,start:"block",sprint:!0,boss:!0,rivals:[Ke("River",1.4),{...Ke("Storm",1.56,.95,{last:12,tq:1,kicks:3}),lane:2,boss:!0},Ke("Tide",1.42),Ke("Pearl",1.44),Ke("Marina",1.38)],goals:[ee.place(2),ee.place(1),ee.tech(85)],coach:"Storm never lost a race here. Swim your own race. Long arms, calm breath, perfect turn.",learn:"You learned freestyle: reach, catch, pull, push, breathe, turn!"}];var jt={me:{girl:0,skin:"#c98d68",a:"#0b2f8a",b:"#19c3ff",c:"#ffffff",cap:"#ffd23f",capInk:"#0b2f8a",capText:"K",lens:"#12307c",style:0},Finn:{skin:"#e3b18c",a:"#1c7a4b",b:"#9be36b",cap:"#1c7a4b",capText:"F",style:1,lens:"#333c52"},Coral:{girl:1,skin:"#8a5638",a:"#d8355f",b:"#ff9a3d",cap:"#ff7a59",capText:"C",style:2,lens:"#7b2a3c"},Skipper:{skin:"#6b442d",a:"#20294a",b:"#ff5d3a",cap:"#ff5d3a",capText:"S",style:0,lens:"#20294a"},Marina:{girl:1,skin:"#d9a27c",a:"#0f8f93",b:"#b9f3e8",cap:"#ffffff",capInk:"#0f8f93",capText:"M",style:1,lens:"#0b5a66"},River:{skin:"#c4906a",a:"#3c2a86",b:"#8b7bff",cap:"#3c2a86",capText:"R",style:2,lens:"#1b1540"},Tide:{girl:1,skin:"#5c3a26",a:"#e0a500",b:"#fff0a8",cap:"#e0a500",capInk:"#3b2a00",capText:"T",style:0,lens:"#5a3f00"},Pearl:{girl:1,skin:"#efc6a4",a:"#c04a9a",b:"#ffd1ec",cap:"#ffd1ec",capInk:"#8a2468",capText:"P",style:3,lens:"#6a1f52"},Storm:{skin:"#b77f5c",a:"#14161f",b:"#e8213c",c:"#e8213c",cap:"#14161f",capInk:"#ff3b52",capText:"S",style:3,lens:"#c3122e"}};var Da={free:"Freestyle",back:"Backstroke",breast:"Breaststroke",fly:"Butterfly"};var Dd=i=>[`Glide ${i} metres`,e=>e.dist>=i],Tg=i=>[`Good kicks ${i}% of the time`,e=>e.tech>=i],Ag=i=>[`Stay on the line ${i}%`,e=>e.tech>=i],Nd=i=>[`${i} of 5 right`,e=>e.right>=i],dM=["Keep the cup on your head",i=>i.cup>0],pM=ee.turn,Kh=(i,e,t)=>({type:"race",glides:!0,style:i,dist:25,start:"wall",cam:"side",stop:12,t:"Like an arrow",s:"Push off and glide",auto:!0,goals:[Dd(6),Dd(8),Dd(9)],coach:e,learn:t}),Eg=(i,e,t,n)=>({type:"kick",style:i,t:e,s:"Tap left, right, left, right",dist:15,goals:[ee.end,Tg(55),Tg(80)],coach:t,learn:n}),Zs=(i,e,t,n,s)=>({type:"pick",style:i,f:e,t,s:"Which swimmer is right?",goals:[Nd(3),Nd(4),Nd(5)],coach:n,learn:s}),ml=(i,e,t,n)=>({type:"path",trace:i,style:i==="kick"?"breast":i,t:e,s:"Draw it with your finger",goals:[["Go round three times",s=>s.done],Ag(60),Ag(80)],coach:t,learn:n}),Sn=(i,e,t,n,s,r={})=>({type:"race",style:i,t:e,s:t,dist:25,start:"wall",coach:n,learn:s,goals:[ee.end,ee.tech(60),ee.tech(80)],...r}),Jh=i=>({type:"race",style:i,t:"Licence swim",s:"The coach looks at everything",dist:25,start:"wall",report:!0,licence:!0,boss:!0,coach:`This is your ${Da[i].toLowerCase()} test. Swim it calm and beautiful. Then we look at it together.`,learn:"You passed! Now you can race with this stroke.",goals:[ee.end,ee.tech(65),ee.tech(85)]}),jh={free:[Kh("free","Push off the wall. Tap for hands, head and toes, and become an arrow.","Hands together, arms by your ears, toes long."),Eg("free","Small fast kicks","Legs first! Tap left and right with small, fast kicks. Keep the needle in the green.","Kick from the hip. Small and fast is better than big and slow."),Zs("free",["knees","toes","headup"],"Look at the legs","Two swimmers. One is right, one is not. Tap the right one.","Long legs, loose ankles, eyes down."),ml("free","Draw the arm","Now the arms. Put your finger on the hand and pull it along the line.","Reach, catch, pull, push, recover. The hand never stops at the leg."),Sn("free","Arms only","Left and right","Only the arms now. Tap when the ring closes. One arm always waits in front.","One arm waits in front while the other one pulls.",{part:"arms",auto:!0,slow:1,watch:"arms",cam:"under"}),Sn("free","Turn to breathe","Swipe up to breathe","Blow bubbles in the water. Then turn your head to the side for air. Swipe up instead of a tap.","Turn your head, do not lift it. One goggle stays in the water.",{slow:1,watch:"breath",cam:"front",goals:[ee.end,ee.br(4),ee.calm]}),Zs("free",["cross","straight","flat","headup"],"Arms and breath","Look at the hands and the head. Which swimmer is right?","High elbow, straight reach, and roll with your arms."),Sn("free","Put it together","Kick, arms, breath","Legs, arms and breath together. Left, right, and breathe.","Kick all the time, pull long, breathe to the side.",{slow:1,goals:[ee.end,ee.tech(65),ee.calm]}),Sn("free","Fewer strokes","Long and strong","Swim the length with as few strokes as you can. Wait for the ring and glide a little.","Good swimmers go further with every stroke.",{goals:[ee.st(17),ee.st(15),ee.tech(80)]}),Jh("free")],back:[Kh("back","Push off on your back. Tap for hands, head and toes. Look at the sky.","Ears in the water, tummy up, toes long."),Eg("back","Make the water boil","On your back, tap left and right with small, fast kicks. Only your toes make the water boil.","Knees stay under the water. The kick comes from the hip."),Zs("back",["knees","sit","toes"],"Look at the legs","Which swimmer floats high with long legs? Tap the right one.","Hips up, knees under, toes long."),ml("back","Draw the arm","Put your finger on the hand. Little finger goes in first, thumb comes out first.","Straight arm over the water, bent arm under the water."),Sn("back","Arms only","Left and right","Only the arms. When one arm goes up, the other one pulls. Tap when the ring closes.","Your arms are always on opposite sides, like a windmill.",{part:"arms",slow:1,cam:"above"}),Zs("back",["bentarm","headup","flat"],"Arms and head","Look at the arms and the head. Which swimmer is right?","Straight arm up, head still, shoulders roll."),Sn("back","The cup","Swim with a cup on your head","There is a cup of water on your forehead! Smooth strokes, or it falls.","A still head keeps the whole body straight.",{cup:!0,cam:"front",goals:[ee.end,ee.tech(65),dM]}),Sn("back","Put it together","Kick and arms","Legs and arms together. Kick all the time and keep your hips up.","Breathe in with one arm and out with the other.",{goals:[ee.end,ee.tech(70),ee.tech(85)]}),Sn("back","Count from the flags","50 m, one turn","You cannot see the wall! Count your strokes from the flags, then turn.","Count from the flags to the wall. It is the same number every time.",{dist:50,goals:[ee.end,pM,ee.tech(80)]}),Jh("back")],breast:[Kh("breast","Breaststroke is all about the glide. Tap for hands, head and toes, and fly.","After every kick you are this arrow again."),ml("kick","Draw the kick","The kick is the engine. Put your finger on the foot. Heels up, feet out, round and close.","Heels to your seat, feet like a duck, push the water back."),Sn("breast","Kick only","One tap, one kick","Only the legs now. Tap when the ring closes, then glide like an arrow.","Close your legs fast, then wait and glide.",{part:"legs",only:"R",slow:1,cam:"behind",auto:!0}),Zs("breast",["toes","wide","scissor"],"Look at the kick","Which swimmer kicks like a frog should? Tap the right one.","Feet out, knees behind the hips, both legs the same."),ml("breast","Draw the arms","Now the arms make a small circle. Follow the line with your finger.","Out, round, in, and shoot forward. The hands stay in front of you."),Sn("breast","Pull and breathe","One tap, one pull","Only the arms. When you pull, your head comes up and you breathe.","Breathe in when you pull, blow out when you glide.",{part:"arms",only:"L",slow:1,cam:"front",auto:!0}),Zs("breast",["bigpull","early","head"],"Arms and timing","Now look at the arms and the timing. Which swimmer is right?","Pull first, then kick, then glide with your face in the water."),Sn("breast","Pull, kick, glide","Left is pull, right is kick","Say it with me. Pull, breathe, kick, glide. Left is pull and right is kick.","Pull, breathe, kick, glide!",{slow:1,cam:"above"}),Sn("breast","The long glide","Few strokes","Go far with every kick. Wait in the glide before you pull again.","The best part of breaststroke is when you do nothing.",{goals:[ee.st(10),ee.st(9),ee.tech(80)]}),Jh("breast")],fly:[{...Kh("fly","Push off, then wave like a dolphin. Tap KICK each time the ring closes.","The wave starts in the chest and ends at the toes."),glides:!1,waves:!0,t:"Dolphin wave",s:"Kick under water",stop:12,goals:[["Swim 12 metres under water",i=>i.done],["4 good kicks",i=>i.kicks>=4],["6 good kicks",i=>i.kicks>=6]]},Sn("fly","Dolphin legs","One tap, one kick","Legs together like a dolphin tail. Tap when the ring closes.","Both legs together, kick down and up.",{part:"legs",only:"both",slow:1,cam:"under",auto:!0}),Zs("fly",["apart","toes","flat"],"Look at the wave","Which swimmer moves like a dolphin? Tap the right one.","Legs together, long toes, chest down and hips up."),ml("fly","Draw the arms","Both arms fly together. Follow the hand with your finger.","Pull like a keyhole under water, then swing wide over the water."),Sn("fly","Two kicks","Hands in, kick. Hands out, kick.","Two kicks for every pull. Kick when the hands go in, and kick when they go out.","Kick the hands in, kick the hands out.",{slow:1,auto:!0,cam:"above"}),Sn("fly","Look forward and breathe","Swipe up on OUT","Swipe up on OUT to breathe. Look forward, then put your head down before the hands.","Breathe low, chin on the water.",{slow:1,cam:"front",goals:[ee.end,ee.br(4),ee.calm]}),Zs("fly",["onekick","headlate","bentarm"],"Arms, head and legs","Look carefully. Which swimmer is right?","Two kicks, head in first, wide arms."),Sn("fly","Put it together","In, out, breathe","Hands in, hands out, and breathe every second stroke. Stay soft and long.","Butterfly is rhythm, not power.",{goals:[ee.end,ee.tech(65),ee.calm]}),Sn("fly","Fly with a friend","25 m against Finn","A small race against Finn. Keep your rhythm and do not hurry.","Smooth butterfly is fast butterfly.",{rivals:[Ke("Finn",1.14)],goals:[ee.end,ee.place(1),ee.tech(75)]}),Jh("fly")]},mM=[[["Finn",1.14]],[["Finn",1.16],["Coral",1.26]],[["Coral",1.22],["Marina",1.32]],[["Coral",1.24],["Skipper",1.34]],[["Finn",1.18],["Coral",1.24],["Skipper",1.3],["Marina",1.34],["River",1.38]],[["Skipper",1.32],["Marina",1.38],["Tide",1.41],["River",1.4],["Coral",1.28]],[["Marina",1.34],["Tide",1.38],["River",1.42],["Skipper",1.3],["Pearl",1.43]],[["River",1.4],["Tide",1.42],["Pearl",1.45],["Marina",1.38],["Skipper",1.36]]],_s=i=>mM[i].map(e=>Ke(e[0],e[1],i>4?.85:.8)),Fd=(i,e)=>[{t:"First race",s:"25 m against Finn",dist:25,start:"wall",slow:1,rivals:_s(0),goals:[ee.end,ee.place(1),ee.tech(70)],...e[0]},{t:"Two friends",s:"25 m",dist:25,start:"wall",rivals:_s(1),goals:[ee.end,ee.place(1),ee.tech(78)],...e[1]},{t:i==="back"?"Start in the water":"From the block",s:"Listen for the beep",dist:25,start:"block",rivals:_s(2),goals:[ee.start,ee.kick,ee.place(1)],...e[2]},{t:"The turn",s:"50 m, one turn",dist:50,start:"wall",rivals:_s(3),goals:[ee.end,ee.turn,ee.place(1)],...e[3]},{t:"Fewer strokes",s:"Long and strong",dist:25,start:"wall",goals:[ee.st({back:17,breast:10,fly:9}[i]),ee.st({back:15,breast:9,fly:8}[i]),ee.tech(82)],...e[4]},{t:"Six lanes",s:"50 m",dist:50,start:"block",rivals:_s(4),goals:[ee.place(3),ee.place(1),ee.tech(80)],...e[5]},{t:"Sprint finish",s:"Save it for the end",dist:50,start:"block",sprint:!0,rivals:_s(5),goals:[ee.place(3),ee.place(1),ee.calm],...e[6]},{t:"One hundred",s:"Four lengths",dist:100,start:"block",sprint:!0,rivals:_s(6),goals:[ee.place(3),ee.calm,ee.place(1)],...e[7]},{t:"The final",s:"Fast friends",dist:50,start:"block",sprint:!0,rivals:_s(7),goals:[ee.place(3),ee.place(1),ee.tech(85)],...e[8]},{t:"Storm",s:"The boss",dist:50,start:"block",sprint:!0,boss:!0,rivals:[Ke("River",1.4),{...Ke("Storm",1.55,.95,{last:12,tq:1,kicks:3}),lane:2,boss:!0},Ke("Tide",1.41),Ke("Pearl",1.43),Ke("Marina",1.37)],goals:[ee.place(2),ee.place(1),ee.tech(86)],...e[9]}].map(t=>({type:"race",style:i,...t})),St=(i,e)=>({coach:i,learn:e}),Rg=[{k:"free",n:Da.free,l:wg.map(i=>({type:"race",style:"free",...i}))},{k:"back",n:Da.back,l:Fd("back",[St("Backstroke race! One arm up, one arm under. Tap when the ring closes.","Hips high and a steady head win races."),St("Two friends today. Keep your arms going like a windmill.","Never stop with both arms at your sides."),St("In backstroke we start in the water. Hold the block, and push on the beep.","Push up and back, then go under like an arrow."),St("Watch for the flags. Count your strokes, then turn.","From the flags, every swimmer has a number. What is yours?"),St("As few strokes as you can. Reach far behind your head.","A long arm is a fast arm."),St("Six lanes. Start fast, turn fast, stay calm.","Look up, swim straight, and use the rope as your guide."),St("Use SPRINT for the last ten metres.","Fast legs at the end make a fast finish."),St("Four lengths on your back. Find your rhythm.","Breathe in with one arm, out with the other."),St("This is the final. Everyone here is fast.","Reach for the wall with one long arm."),St("Storm is in the next lane. Do not look, just swim.","You are a backstroke champion!")])},{k:"breast",n:Da.breast,l:Fd("breast",[St("Breaststroke race! Pull, then kick, then glide.","Pull, breathe, kick, glide."),St("Do not hurry. The one who glides wins.","Fast arms do not help if there is no glide."),St("Take your marks. After the dive, one long glide, then swim.","Under water you are faster than on top."),St("In breaststroke you touch the wall with two hands, then turn.","Two hands on the wall at the same time. That is the rule."),St("As few strokes as you can. Glide after every kick.","Count to one in every glide."),St("Six lanes. Long glides at the start, quick kicks at the end.","Keep your eyes down when you glide."),St("Use SPRINT for the last ten metres.","In a sprint the glide gets shorter, but it never goes away."),St("Four lengths. Stay long and calm.","The same number of strokes in every length. That is pacing."),St("This is the final. Trust your kick.","Finish with two hands on the wall."),St("Storm has a big kick. You have better timing.","You are a breaststroke champion!")])},{k:"fly",n:Da.fly,l:Fd("fly",[St("Butterfly race! Kick the hands in, kick the hands out.","Two kicks, one pull."),St("Swipe up on OUT to breathe, every second stroke.","Head down before your hands go in."),St("Take your marks. Dolphin kicks under water are super fast.","Three strong dolphin kicks after every dive."),St("Touch the wall with two hands, then turn.","Two hands at the same time. That is the rule."),St("As few strokes as you can. Soft hands, long wave.","Let the wave carry you."),St("Six lanes. Keep your rhythm to the wall.","When you get tired, stay long. Do not get faster arms."),St("Use SPRINT only near the end. Butterfly takes a lot of energy.","Save your legs for the last ten metres."),St("One hundred metres of butterfly. Very few swimmers can do this!","Start easy. The first length should feel slow."),St("This is the final. Breathe low and swim long.","Reach for the wall. Do not take a tiny extra stroke."),St("Storm loves butterfly. Stay in your own rhythm.","You are a butterfly champion!")])}],ui=i=>({type:"race",start:"wall",dist:25,style:"free",...i}),$i=i=>[`Under ${i} seconds`,e=>e.time<i],gM=[ui({t:"Wait for the beep",s:"Dive and swim 12 m",start:"block",stop:12,watch:"dive",goals:[ee.end,ee.start,$i(7)],coach:"Take your marks. Nobody moves before the beep. Then fly!",learn:"Quiet body, fast ears."}),ui({t:"Three strong kicks",s:"Stay long under water",start:"block",stop:14,goals:[ee.start,ee.kick,$i(8)],coach:"After the dive, kick when the ring closes. Three times.",learn:"You are fastest right after the dive. Keep that speed."}),ui({t:"The flip turn",s:"Roll over at the wall",at:14,dist:50,stop:36,watch:"turn",goals:[ee.end,ee.turn,$i(16)],coach:"Tap TURN on the black T. Chin to chest, roll over, feet on the wall.",learn:"Look at your knees and the roll goes by itself."}),ui({t:"Flip and fly",s:"Turn, then three kicks",at:15,dist:50,stop:38,goals:[ee.turn,["2 strong kicks",i=>i.kicks>=2],$i(16)],coach:"A great turn has two parts. The roll, and the kicks after it.",learn:"Push off deep, where the water is quiet."}),ui({t:"Backstroke start",s:"Push from the wall",style:"back",start:"block",stop:12,goals:[ee.end,ee.start,$i(8.5)],coach:"Hold the block, feet on the wall. On the beep, push up and back.",learn:"Head back first, then the body follows."}),ui({t:"Two hand touch",s:"Breaststroke turn",style:"breast",at:14,dist:50,stop:35,goals:[ee.end,ee.turn,$i(21)],coach:"Touch with two hands. Knees in, turn, and push off.",learn:"Two hands together. If not, the judge lifts a flag."}),ui({t:"Dolphin start",s:"Butterfly",style:"fly",start:"block",stop:15,goals:[ee.start,ee.kick,$i(9)],coach:"Dive like a dolphin and kick like a dolphin.",learn:"Up to fifteen metres you may stay under water."}),ui({t:"Flags and back",s:"Backstroke turn",style:"back",at:14,dist:50,stop:36,goals:[ee.end,ee.turn,$i(18)],coach:"Flags over your head! Count, turn over and push off.",learn:"The flags are always five metres from the wall."}),ui({t:"Against Finn",s:"Dive to 15 m",start:"block",stop:15,rivals:[Ke("Finn",1.3)],goals:[ee.start,ee.place(1),$i(8)],coach:"Who is first at fifteen metres? The start decides.",learn:"A good start can win half a second."}),ui({t:"Butterfly turn",s:"Two hands",style:"fly",at:14,dist:50,stop:36,rivals:[Ke("Coral",1.3)],goals:[ee.turn,ee.place(1),$i(17)],coach:"Two hands on the wall, turn, push, and dolphin kick.",learn:"Come in fast. The wall gives your speed back."}),ui({t:"Two turns",s:"Down, back, down",at:15,dist:75,stop:62,rivals:[Ke("Skipper",1.36),Ke("Marina",1.42)],goals:[ee.end,ee.turn,ee.place(1)],coach:"Two turns in one swim. Make the second one as good as the first.",learn:"Good swimmers do not slow down before the wall."}),ui({t:"Master",s:"Dive and turn",start:"block",dist:50,stop:40,boss:!0,rivals:[Ke("River",1.42),{...Ke("Storm",1.55,.95,{tq:1,kicks:3}),lane:2,boss:!0}],goals:[ee.start,ee.turn,ee.place(1)],coach:"A perfect dive and a perfect turn. Show Storm how it is done.",learn:"You are a master of starts and turns!"})],Ud={b:"back",r:"breast",f:"fly",c:"free"},Cg=i=>[...i].map(e=>Ud[e]),fi=(i,e,t,n,s,r,a,o={})=>({type:"race",t:i,s:e,styles:Cg(t),style:Ud[t[0]],dist:25*t.length,start:"block",cup:null,rivals:_s(n),goals:[ee.place(s),ee.place(1),ee.tech(80)],coach:r,learn:a,sprint:n>4,...o}),xM=[fi("Bronze heat","Backstroke, freestyle","bc",4,4,"Two strokes in one race. First on your back, then on your front.","New stroke, new rhythm. Breathe once and start again."),fi("Bronze semi-final","Breaststroke, freestyle","rc",4,3,"Breaststroke first. Touch with two hands before you change.","The turn is where the stroke changes."),fi("Bronze final","Back, breast, free","brc",4,2,"Three strokes! Listen to the rhythm of each one.","Bronze Cup! You can swim three strokes."),fi("Silver heat","Butterfly, freestyle","fc",5,4,"Butterfly first. Stay soft, you need your arms later.","Easy butterfly saves energy for the end."),fi("Silver semi-final","Fly, back","fb",5,3,"After butterfly, roll over and breathe on your back.","Backstroke is a good place to rest your breath."),fi("Silver final","Fly, back, breast","fbr",5,2,"The first three strokes of the medley.","Silver Cup! Only one more stroke to go."),fi("Gold heat","The full medley","fbrc",5,4,"All four strokes. Butterfly, backstroke, breaststroke, freestyle.","Fly, back, breast, free. That is always the order."),fi("Gold semi-final","The full medley","fbrc",6,3,"Swim your best stroke calm and your weakest stroke smart.","Every swimmer has one weak stroke. Champions train it."),fi("Gold final","The full medley","fbrc",6,2,"Think of one thing for each stroke. Wave, hips, glide, reach.","Gold Cup! You are a medley swimmer."),fi("World heat","The full medley","fbrc",6,3,"The world is watching. Start easy.","Start easy, finish strong."),fi("World semi-final","The full medley","fbrc",7,2,"Now everybody is fast. Win it in the turns.","Three turns, three chances to win."),fi("World final","The champion","fbrc",7,2,"Storm waits in lane three. Four strokes, one champion.","World champion of the medley!",{boss:!0,rivals:[Ke("River",1.42),{...Ke("Storm",1.53,.95,{last:12,tq:1,kicks:3}),lane:2,boss:!0},Ke("Tide",1.43),Ke("Pearl",1.44),Ke("Marina",1.39)]})],yM={You:[4,4,4,4],Coral:[3,2,5,4],Finn:[2,5,2,3],Marina:[5,3,3,3],Skipper:[3,3,4,5],Pearl:[4,5,3,4],Tide:[5,3,4,4],River:[3,4,5,5]},kd=yM,Zi=(i,e,t,n,s,r,a,o,c={})=>({type:"relay",t:i,s:e,team:t,legs:Cg(n),style:Ud[n[0]],v:s,goals:[["Finish the relay",l=>l.done],ee.place(r),["3 good hand-overs",l=>l.over>=3]],coach:a,learn:o,dist:100,start:"block",...c}),vM=[Zi("First relay","Freestyle, 4 x 25 m",["You","Finn","Coral","Skipper"],"cccc",1.16,1,"Four friends, one race. The next one dives when the last one touches the wall.","Eyes on the hand of your friend, not on the other team."),Zi("Fast hands","Freestyle, 4 x 25 m",["You","Marina","Coral","Finn"],"cccc",1.24,1,"Tap GO at the touch. Too early and we lose time.","A good change-over is worth a whole stroke."),Zi("Two and two","Back and free",["You","Marina","Finn","Skipper"],"bbcc",1.24,1,"Who is best on the back? Look at the bars and put everyone in the right place.","A good team knows what everybody can do."),Zi("Frogs","Breast and free",["You","Finn","Pearl","Skipper"],"rrcc",1.27,1,"Two friends swim breaststroke. Choose well.","A strong team is not four stars. It is four friends in the right place."),Zi("Medley relay","All four strokes",["You","Marina","Finn","Coral"],"brfc",1.27,1,"The medley relay always starts with backstroke. Then breast, butterfly and free.","Back, breast, fly, free. Backstroke starts because it starts in the water."),Zi("City heat","Medley relay",["You","Tide","Finn","Coral"],"brfc",1.31,2,"Now it is serious. Pick the team, then swim every leg.","Shout for your friends. It really helps."),Zi("Dolphins","Fly and free",["You","River","Coral","Skipper"],"ffcc",1.31,1,"Two butterfly swimmers first. Easy arms, strong wave.","Butterfly first, when everyone is fresh."),Zi("City final","Medley relay",["You","Tide","Pearl","River"],"brfc",1.35,2,"The final. Three good change-overs and we win.","The fastest team is the one that trusts each other."),Zi("Province cup","Freestyle, 4 x 25 m",["You","River","Skipper","Tide"],"cccc",1.38,2,"Put your fastest swimmer last. That is the anchor.","The anchor brings the team home."),Zi("The big relay","Medley relay",["You","Tide","Pearl","River"],"brfc",1.42,2,"Everything you know, with your friends.","Champions together!",{boss:!0})],Ki=(i,e,t,n,s,r)=>({type:"eye",t:i,s:e,sts:t,style:t[0],goals:[["5 points",a=>a.pts>=5],["8 points",a=>a.pts>=8],["10 points",a=>a.pts>=10]],coach:s,learn:r,...n}),_M=[Ki("Freestyle legs and head","Slow and easy",["free"],{only:["headup","knees","toes"],speed:.5},"You are the coach today. Find what is wrong, then tell the swimmer what to do.","Good coaches look first and talk second."),Ki("Freestyle, all of it","Look everywhere",["free"],{speed:.6},"Look at one thing at a time. Head, arms, body, legs, feet.","Change the camera. Every mistake has a best side."),Ki("Backstroke","On the back",["back"],{speed:.6},"Now on the back. Are the hips up? Is the head still?","If the hips are low, look at the head first."),Ki("Breaststroke kick","Look from behind",["breast"],{only:["toes","wide","scissor"],speed:.5},"The kick is hard to see. Look from behind.","Feet out, knees in, both the same."),Ki("Breaststroke","Timing too",["breast"],{speed:.6},"Is the kick after the pull? That is what matters most.","Pull, then kick. Never together."),Ki("Butterfly","Count the kicks",["fly"],{speed:.5},"Count the kicks. One stroke has two.","If the kick is missing, everything else gets hard."),Ki("Two strokes","Free and back",["free","back"],{speed:.8},"Different swimmers now. Think about the stroke first.","Head up means legs down. In every stroke."),Ki("Short strokes","Breast and fly",["breast","fly"],{speed:.8},"Both arms and both legs move together here.","Together is a rule in breaststroke and butterfly."),Ki("Real speed","All four strokes",["free","back","breast","fly"],{speed:1,clean:!0},"Real speed now. And be careful, maybe nothing is wrong!","Sometimes the best thing to say is: great job!"),Ki("Head coach","Real speed, one look",["free","back","breast","fly"],{speed:1,clean:!0,noslow:!0,boss:!0},"You are the head coach. Real speed, no slow motion.","You have a real coach\u2019s eye!")],bM=[{t:"Club race",style:"free",v:1.06},{t:"Back night",style:"back",v:1.12},{t:"School cup",style:"breast",v:1.17},{t:"City heat",style:"free",v:1.23},{t:"Butterfly day",style:"fly",v:1.27},{t:"City final",style:"back",v:1.32},{t:"Province cup",style:"breast",v:1.37},{t:"Canada Games",style:"free",v:1.43}],Ji=(i,e,t,n)=>({id:i,title:e,sub:t,...n}),Od={"swim-free":Ji("swim-free","FREESTYLE SCHOOL","Legs, arms, breath, then swim",{style:"free",levels:jh.free,theme:"glory"}),"swim-back":Ji("swim-back","BACKSTROKE SCHOOL","Float, kick and look at the sky",{style:"back",levels:jh.back,theme:"samba"}),"swim-breast":Ji("swim-breast","BREASTSTROKE SCHOOL","Pull, breathe, kick, glide",{style:"breast",levels:jh.breast,theme:"victorylap"}),"swim-fly":Ji("swim-fly","BUTTERFLY SCHOOL","Move like a dolphin",{style:"fly",levels:jh.fly,theme:"cage"}),"swim-race":Ji("swim-race","SWIM RACE","40 races in four strokes",{style:"free",chapters:Rg,levels:Rg.flatMap(i=>i.l),theme:"floodlights"}),"coach-eye":Ji("coach-eye","COACH\u2019S EYE","Find the mistake and fix it",{style:"breast",levels:_M,theme:"twelveyards"}),"swim-coach":Ji("swim-coach","BE THE COACH","Train your swimmer and win",{style:"free",levels:bM,career:!0,theme:"derbyday"}),"swim-relay":Ji("swim-relay","RELAY TEAM","Four friends, one race",{style:"fly",levels:vM,theme:"theblock"}),"swim-turns":Ji("swim-turns","START AND TURN","Dive, flip, push off",{style:"free",levels:gM,theme:"floodlights"}),"swim-medley":Ji("swim-medley","MEDLEY CUP","Four strokes, one champion",{style:"fly",levels:xM,theme:"glory"})},Ks=Da;var Na={HEAD:"Head",ARMS:"Arms",BODY:"Body",LEGS:"Legs",FEET:"Feet"},Pn={free:{headup:{part:"HEAD",view:0,is:"Head up, looking forward",fix:"Look down at the black line",why:"When the head goes up, the legs go down."},knees:{part:"LEGS",view:2,is:"Knees bend like on a bike",fix:"Kick from the hip with long legs",why:"Bike legs push water the wrong way."},cross:{part:"ARMS",view:1,is:"Hands cross in front of the head",fix:"Reach straight, one hand on each rail",why:"Crossing arms make the body wiggle like a snake."},straight:{part:"ARMS",view:2,is:"Straight arm pushes down",fix:"Elbow high, fingers point to the bottom",why:"A bent arm holds more water and pulls you forward."},flat:{part:"BODY",view:1,is:"Body stays flat",fix:"Roll from side to side with your arms",why:"Rolling makes each arm longer and breathing easier."},toes:{part:"FEET",view:2,is:"Feet point down like hooks",fix:"Point your toes, loose ankles",why:"Hooked feet are like brakes in the water."}},back:{headup:{part:"HEAD",view:0,is:"Chin on the chest",fix:"Head back, ears in the water, look at the sky",why:"When the head lifts, the hips sink."},sit:{part:"BODY",view:2,is:"Sitting in the water",fix:"Push your tummy up to the sky",why:"Hips near the top make you flat and fast."},knees:{part:"LEGS",view:0,is:"Knees come out of the water",fix:"Keep your knees under, kick the water up with your toes",why:"Knees in the air stop the kick."},bentarm:{part:"ARMS",view:0,is:"Bent arm over the water",fix:"Straight arm up, brush your ear",why:"A straight arm goes in far behind the head."},flat:{part:"BODY",view:1,is:"Shoulders stay flat",fix:"Roll your shoulders, one up, one down",why:"Rolling lets the arm pull deep and strong."},toes:{part:"FEET",view:2,is:"Feet point up like hooks",fix:"Long feet, toes just make the water boil",why:"Hooked feet push you the wrong way."}},breast:{toes:{part:"FEET",view:6,is:"Pointed toes in the kick",fix:"Turn your feet out like a duck",why:"Flat feet push the water. Pointed feet slip through it."},wide:{part:"LEGS",view:6,is:"Knees too far apart",fix:"Knees behind your hips, feet go out wide",why:"Wide knees make a big wall of water."},scissor:{part:"LEGS",view:6,is:"One leg does something else",fix:"Both legs do the same, at the same time",why:"In breaststroke both legs must move together. That is a rule."},early:{part:"LEGS",view:2,is:"Kick and pull at the same time",fix:"Pull first, then kick",why:"Pull and kick together, and one stops the other."},bigpull:{part:"ARMS",view:5,is:"Hands go back to the hips",fix:"Small circle, hands stay in front of you",why:"Long pulls take too long to bring back."},head:{part:"HEAD",view:0,is:"Head stays up all the time",fix:"Face in the water when you kick and glide",why:"A long flat body glides further."}},fly:{onekick:{part:"LEGS",view:2,is:"Only one kick",fix:"Two kicks: hands in, kick. Hands out, kick",why:"The second kick lifts you up to breathe."},headlate:{part:"HEAD",view:0,is:"Head comes down too late",fix:"Head goes in before your hands",why:"When the head goes down first, the arms fly over easily."},apart:{part:"LEGS",view:2,is:"Legs kick one by one",fix:"Legs together like a dolphin tail",why:"In butterfly both legs must move together. That is a rule."},bentarm:{part:"ARMS",view:1,is:"Arms drag through the water",fix:"Wide arms, low over the water",why:"Air is easier to move through than water."},flat:{part:"BODY",view:2,is:"Body like a board, no wave",fix:"Press your chest down, hips up",why:"The wave starts in the chest and ends at the toes."},toes:{part:"FEET",view:2,is:"Feet like hooks",fix:"Point your toes like a dolphin tail",why:"Long feet are your fins."}}},Ig={free:{early:["straight","Your arms were in a hurry. Wait for the front hand, then pull."],late:["toes","You stopped between strokes. Keep one arm moving all the time."],air:["headup","You ran out of air and lifted your head. Breathe sooner, to the side."]},back:{early:["bentarm","Your arms were in a hurry. Let each arm go all the way over."],late:["sit","You stopped between strokes, so your hips went down. Keep both arms moving."],air:["headup","Keep your head back and breathe when you like."]},breast:{early:["early","You kicked before the pull was finished. Pull, breathe, then kick."],late:["wide","Your legs waited too long. Heels up, then kick right away."],air:["head","Breathe in every pull, then put your face back in."]},fly:{early:["onekick","A kick came too soon. Kick when the hands go in, and when they go out."],late:["flat","The wave stopped. Let each kick start the next arm move."],air:["headlate","You ran out of air. Look forward and breathe every second stroke."]}},Lg={free:"Long, smooth and calm. That is freestyle!",back:"Hips high, head still, straight arms. That is backstroke!",breast:"Pull, breathe, kick, glide. That is breaststroke!",fly:"Two kicks and flying arms. That is butterfly!"},Pg={free:{node:"handR",view:[-2.35,.3,.55,.36,40],off:.5,at:.4,parts:[[.4,.48,"CATCH","Elbow high, fingers down"],[.48,.6,"PULL","Under your body"],[.6,.74,"PUSH","All the way to your leg"],[.74,.95,"RECOVER","Elbow up, hand hangs loose"],[.95,1.4,"REACH","Long arm in front"]]},back:{node:"handR",view:[-2.35,.35,.55,.3,42],off:.5,at:.05,parts:[[.05,.18,"CATCH","Little finger first, then bend the elbow"],[.18,.42,"PULL","Push the water to your feet"],[.42,.6,"FINISH","Arm straight by your leg"],[.6,.94,"RECOVER","Straight arm up, thumb first"],[.94,1.05,"REACH","Far behind your head"]]},breast:{node:"handR",view:[-1,1.35,2.1,.35,42],off:0,at:.03,parts:[[.03,.18,"OUT","Hands open wide"],[.18,.36,"IN","Round and in, under your chin"],[.36,.62,"SHOOT","Hands go forward"],[.62,1.03,"GLIDE","Long and straight"]]},kick:{style:"breast",node:"footR",view:[-1.5,.95,-2,-.35,40],off:0,at:.24,parts:[[.24,.51,"HEELS UP","Heels to your seat"],[.51,.58,"TURN","Feet out like a duck"],[.58,.68,"ROUND","Out and round"],[.68,1.24,"CLOSE","Legs together, long toes"]]},fly:{node:"handR",view:[-1.3,1.25,2.3,.3,46],off:0,at:.1,parts:[[.1,.28,"CATCH","Press out, elbows high"],[.28,.46,"PULL","Hands come in under you"],[.46,.6,"PUSH","Push back past your hips"],[.6,.92,"RECOVER","Wide and low over the water"],[.92,1.1,"ENTRY","Hands in, in front of your shoulders"]]}};var $d={};Ex($d,{attach:()=>Wd,call:()=>au,chat:()=>UM,goalCall:()=>Og,has:()=>Lr,heard:()=>OM,hush:()=>bl,people:()=>kM,ready:()=>IM,rest:()=>CM,say:()=>Oa,setVoice:()=>Bg,soundOn:()=>Yd,speak:()=>DM,state:()=>zg,talking:()=>LM,theme:()=>TM,tune:()=>qd,tuneOn:()=>RM,voiceOn:()=>zM,voxBtn:()=>BM,warm:()=>FM});var Gd="../sound/",Qt=null,eu=null,Ua=null,tu=null,Ri=null,Bd=null,Fa=new Map,ka=()=>Qt.currentTime,js=Math.random,SM=(i,e)=>{try{let t=localStorage.getItem(i);return t===null?e:t==="1"}catch{return e}},MM=(i,e)=>{try{localStorage.setItem(i,e?"1":"0")}catch{}},Ei=SM("kickademy.voice",!0),Vd=!0,Hd=!0;function Wd(i,e){if(Qt!==i){Qt=i,eu=e,Ua=Qt.createGain(),Ua.gain.value=0,Ua.connect(eu),tu=Qt.createGain(),tu.gain.value=1.05,tu.connect(eu),EM(),Ba(),za();for(let t of["pointerup","keydown"])addEventListener(t,_l,{passive:!0})}}var Ba=()=>Bd=Bd||fetch(Gd+"voice.json?v=5").then(i=>i.ok?i.json():Promise.reject()).then(i=>Ri=i).catch(()=>{Bd=null,Ri=null}),wM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Ng="floodlights",gl=[],Yt=null,Dg=null,bs="",zd=!1,Xd=.3,vl=1,iu=0,Fg=!1,TM=i=>{Ng=i},AM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function EM(){Yt=new Audio,Yt.preload="auto",Yt.src=AM,Dg=Qt.createMediaElementSource(Yt),Dg.connect(Ua),Yt.addEventListener("ended",()=>{bs&&(clearTimeout(iu),iu=setTimeout(za,1800))}),Yt.play().catch(()=>{})}var Ug=()=>Vd&&!Fg&&!document.hidden,_l=()=>{Ug()&&Yt&&bs&&Yt.paused&&!Yt.ended&&Yt.play().catch(()=>{})};async function za(){if(!(!Qt||zd||!Ug())){zd=!0;try{nu||(gl=[Ng]),gl.length||(gl=wM.filter(n=>n!==nu).sort(()=>js()-.5));let i=gl[0],e=await fetch(Gd+i+".mp3?v=5");if(!e.ok)throw 0;let t=await e.blob();gl.shift(),nu=i,bs&&URL.revokeObjectURL(bs),bs=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),Yt.src=bs,Ir(!0),_l()}catch{clearTimeout(iu),iu=setTimeout(za,2e4)}finally{zd=!1}}}var nu="";function Ir(i){Ua&&Ua.gain.setTargetAtTime(Vd?Xd*vl:0,ka(),i?.05:.4)}function qd(i){Xd=i,Ir()}function RM(i){Vd=i,Ir(!0),Qt&&(i?bs&&!Yt.ended?_l():za():Yt.pause())}function Yd(i){Hd=i,Ir(!0),i||bl()}function CM(i){Fg=i,Qt&&(i?Yt.pause():bs&&!Yt.ended?_l():za())}document.addEventListener("visibilitychange",()=>{Yt&&(document.hidden?(Yt.pause(),bl()):bs&&!Yt.ended?_l():za())});function ou(i){let e=Ri&&Ri[i];if(!e||!Qt)return null;let t=Fa.get(e);return t||(t=fetch(Gd+"v/"+e+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>Qt.decodeAudioData(n,s,r))),Fa.set(e,t),t.catch(()=>Fa.delete(e)),Fa.size>90&&Fa.delete(Fa.keys().next().value)),t}var Lr=i=>!!(Ri&&Ri[i]),IM=i=>Ba().then(()=>{for(let e of i)ou(e)}),kg=[],yl=null,Js=-1,xl=0,su=0;function bl(){if(xl++,yl){try{yl.stop()}catch{}yl=null}Js=-1,vl=1,Ir()}var LM=()=>Js>=0;async function Oa(i,e=2,t=1){if(!Ei||!Hd||!Qt||document.hidden)return!1;await Ba(),i=[].concat(i);for(let s of i)Lr(s)||kg.push(s);if(i=i.filter(Lr),!i.length||Js>=0&&e<=Js&&e<3)return!1;bl();let n=xl;Js=e;try{for(let s of i){let r=await ou(s);if(n!==xl)return!1;if(r&&(vl=.42,Ir(),await new Promise(a=>{let o=Qt.createBufferSource(),c=Qt.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(tu),o.onended=a,setTimeout(a,r.duration*1e3+400),yl=o,o.start(),window.__snd&&window.__snd.said.push(s)}),n!==xl))return!1}}catch{}return n===xl&&(yl=null,Js=-1,vl=1,Ir(),su=Qt?ka():0),!0}var PM=i=>i.replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim(),DM=(i,e,t=2)=>Oa("t."+i+"."+PM(e),t),NM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},Qh={};function ru(i){if(!Ri)return null;let e=Qh[i];if(!e||!e.length){e=[];for(let n=0;Lr((i.includes(".")?i:"c."+i)+"."+n);n++)e.push(n);e.sort(()=>js()-.5),e.length>1&&e[0]===Qh[i+"!"]&&e.push(e.shift()),Qh[i]=e}if(!e.length)return null;let t=e.shift();return Qh[i+"!"]=t,(i.includes(".")?i:"c."+i)+"."+t}function au(i,e=[]){let t=NM[i]||[2,1,0];if(!Ei||!Qt||!Ri){Qt&&Ba();return}if(js()>t[1]||t[0]<3&&ka()-su<t[2])return;let n=[ru(i),...[].concat(e).map(s=>s&&(Lr(s)?s:ru(s)))].filter(Boolean);return Oa(n,t[0])}var FM=i=>Ba().then(()=>{if(!Ei)return;Object.keys(Ri||{}).filter(t=>i.some(n=>t.startsWith("c."+n+".")||t.startsWith(n+"."))).slice(0,70).forEach((t,n)=>setTimeout(()=>ou(t),n*60))});function Og(i,e,t,n){if(!i)return au("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],a=[];return e&&Lr("n."+e+".0")&&js()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&js()<.6&&a.push("again"),js()<.45&&a.push("emmagoal"),au({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}function UM(i){if(!Qt||!Ei||Js>=0||ka()-su<7.5)return;su=ka()+js()*4;let e=js();if(i&&e<.3)return Oa(ru("on."+i),0);Oa(ru(e<.65?"talk":"emma"),0)}async function kM(i,e=1,t={}){if(!Qt||!Hd)return null;await Ba();try{let n=await ou("x."+i);if(!n)return null;let s=Qt.createBufferSource(),r=Qt.createGain();return s.buffer=n,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||eu),s.start(ka()+(t.at||0)),{n:s,g:r}}catch{return null}}var OM=i=>Lr("x."+i),BM=(i="")=>`<button type="button" data-a="vox" class="${i}" aria-pressed="${Ei}">Voices ${Ei?"on":"off"}</button>`,zM=()=>Ei;function Bg(i){Ei=i,MM("kickademy.voice",i),i||bl()}document.addEventListener("click",i=>{let e=i.target.closest&&i.target.closest("[data-a=vox]");e&&(Bg(!Ei),e.textContent="Voices "+(Ei?"on":"off"),e.setAttribute("aria-pressed",Ei))});var zg=()=>({song:nu,playing:!!Yt&&!Yt.paused,time:Yt?Yt.currentTime:0,prio:Js,lvl:Xd,duck:vl,map:Ri?Object.keys(Ri).length:0});location.hash.startsWith("#test")&&(window.__snd={state:zg,say:Oa,call:au,goalCall:Og,said:[],get missing(){return[...new Set(kg)]}});var Mt=null,lu,Pr,Qs,cu,Vg,Hg,hu=!0,Va=Math.random,di=$d;function Ci(){if(Mt){Mt.state==="suspended"&&Mt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Mt=new i,lu=Mt.createGain(),lu.gain.value=.9,Pr=Mt.createBiquadFilter(),Pr.type="lowpass",Pr.frequency.value=18e3,Qs=Mt.createGain(),Qs.gain.value=hu?1:0,Qs.connect(Pr),Pr.connect(lu),lu.connect(Mt.destination),cu=Mt.createBuffer(1,Mt.sampleRate*2,Mt.sampleRate);let e=cu.getChannelData(0),t=0;for(let s=0;s<e.length;s++){let r=Va()*2-1;t=t*.5+r*.5,e[s]=t}Vg=Gg(620,.7,.035),Hg=Gg(300,.5,.05);let n=Mt.createGain();n.connect(Pr),Wd(Mt,n),qd(.2)}var Gg=(i,e,t)=>{let n=Mt.createBufferSource();n.buffer=cu,n.loop=!0;let s=Mt.createBiquadFilter();s.type="bandpass",s.frequency.value=i,s.Q.value=e;let r=Mt.createGain();return r.gain.value=t,n.connect(s),s.connect(r),r.connect(Qs),n.start(0,Va()),r};function Ga(i,e,t,n,s=.8,r="bandpass",a=0){if(!Mt||!hu)return;let o=Mt.currentTime+a,c=Mt.createBufferSource();c.buffer=cu;let l=Mt.createBiquadFilter();l.type=r,l.Q.value=s,l.frequency.setValueAtTime(i,o),l.frequency.exponentialRampToValueAtTime(e,o+t);let h=Mt.createGain();h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(n,o+Math.min(.03,t*.2)),h.gain.exponentialRampToValueAtTime(8e-4,o+t),c.connect(l),l.connect(h),h.connect(Qs),c.start(o,Va()*1.5,t+.05)}function ei(i,e,t,n,s="sine",r=0){if(!Mt||!hu)return;let a=Mt.currentTime+r,o=Mt.createOscillator(),c=Mt.createGain();o.type=s,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(e,a+t),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(n,a+.008),c.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(c),c.connect(Qs),o.start(a),o.stop(a+t+.02)}var qe={pull(i){Ga(900,260,.36,.2+.12*i),Ga(2600,900,.16,.07)},perfect(i){ei(520*Math.pow(1.06,Math.min(i,10)),760*Math.pow(1.06,Math.min(i,10)),.13,.1,"triangle")},miss(){ei(190,130,.16,.1,"triangle")},breath(){Ga(1500,3200,.3,.2,1.2)},bubble(){for(let i=0;i<4;i++)ei(260+Va()*300,620+Va()*400,.07,.05,"sine",i*.05+Va()*.03)},splash(i=1){Ga(1800,240,.75,.42*i,.6),Ga(5e3,1200,.35,.16*i,.6),ei(120,50,.28,.22*i)},beep(){ei(880,880,.42,.26,"square")},tick(){ei(660,660,.09,.12,"triangle")},push(){Ga(400,90,.4,.4),ei(110,60,.2,.2)},touch(){ei(300,180,.1,.2,"triangle"),ei(1046,1046,.3,.14,"triangle",.05),ei(1568,1568,.45,.14,"triangle",.16)},star(i){ei(784*[1,1.26,1.5][i],784*[1,1.26,1.5][i],.4,.16,"triangle")},whistle(){for(let i=0;i<3;i++)ei(2300+i*40,2350,.12,.07,"square",i*0)},tap(){ei(420,560,.06,.1,"triangle")}};function Wg(i){Mt&&(Pr.frequency.setTargetAtTime(i?520:18e3,Mt.currentTime,.06),Hg.gain.setTargetAtTime(i?.13:.045,Mt.currentTime,.1))}function Zd(i){Mt&&Vg.gain.setTargetAtTime(.02+.16*i,Mt.currentTime,.4)}function Kd(i){hu=i,Qs&&(Qs.gain.value=i?1:0),Yd(i)}var ie=i=>document.querySelector(i),Sl=location.hash.includes("test");function Xg(i){let e=null;window.addEventListener("message",n=>{n.source!==parent||n.data!=="kickademy-connect-v1"||!n.ports||!n.ports[0]||location.protocol!=="file:"&&n.origin!==location.origin||(e=n.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&i(r.text)})});let t=n=>{try{e&&e.postMessage(n)}catch{}};return{get on(){return!!e},award(n){return e?(t({type:"award",ref:n}),!0):!1},where(n){t({type:"where",place:n})}}}var qg=(i,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),n="kickademy."+i+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(n)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(n,JSON.stringify(s))}catch{}}]},Dr={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:xu,cos:VM,PI:jg,min:Ct,max:Ft,abs:yu,exp:Qg,round:Rl,random:ws}=Math,er=N,HM=(i,e,t)=>i+(e-i)*t,WM=(i,e,t)=>(t=Ct(1,Ft(0,(t-i)/(e-i))),t*t*(3-2*t)),ex=Od[window.GAME]?window.GAME:(location.hash.match(/g=([a-z-]+)/)||[])[1]||"swim-race",Mn=Od[ex],Ot=Mn.levels,XM=window.BASE||"",Jd=matchMedia("(pointer:coarse)").matches,[Je,Fi]=qg(ex,{stars:{},best:{},seen:{},cam:"",music:!0,sound:!0,tries:{},ch:0,c:null}),Nr="",ip=Xg(i=>{Nr=i;let e=ie("#pts"),t=ie("#sheet .ln");if(e&&(e.textContent=i,e.hidden=!1),t&&!ie("#sheet").hidden){let n=ie("#sheet .pt");n||(n=document.createElement("div"),n.className="pt",t.before(n)),n.textContent=i}}),wn=(i,e=2)=>{try{di.say("t.maya."+i,e)}catch{}},tx=[{pr:Jd?1.6:1.75,sh:1024},{pr:1.3,sh:1024},{pr:1.05,sh:512},{pr:.85,sh:512},{pr:.68,sh:0}],nx="kickademy.swim.quality",Ss=0;try{Ss=Sl?1:Ct(4,Ft(+localStorage.getItem(nx)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}var Ht=new Nh({canvas:ie("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Sl});Ht.toneMapping=zo;Ht.toneMappingExposure=1.02;Ht.shadowMap.enabled=!0;Ht.shadowMap.type=mr;var Li=new ls,ln=new Nn(42,1,.08,320),ni,ti,Pi,vt=[],K=null,B=null,Nt=0,ce="load",mi=0,ii=1,Di=null,vu=()=>innerHeight>innerWidth?.6:1;function Mu(){let i=innerWidth,e=innerHeight,t=tx[Ss];Ht.setPixelRatio(Ct(devicePixelRatio||1,t.pr)),Ht.setSize(i,e,!1),ln.aspect=Di?e>i?i/(e*vu()/2):i/2/e:i/e,ln.updateProjectionMatrix(),Pi&&(Pi.vh.value=e*Ht.getPixelRatio()),ti&&(Ht.shadowMap.enabled=!0,ti.sun.castShadow=t.sh>0,t.sh&&ti.sun.shadow.mapSize.x!==t.sh&&(ti.sun.shadow.mapSize.set(t.sh,t.sh),ti.sun.shadow.map?.dispose(),ti.sun.shadow.map=null)),document.body.classList.toggle("tall",e>i)}addEventListener("resize",Mu);function ix(){if(!Di){Ht.render(Li,ln);return}let i=innerWidth,e=innerHeight,t=e>i,n=e*vu()/2;Ht.setScissorTest(!0),Ht.shadowMap.autoUpdate=!0,vt.forEach((s,r)=>{vt.forEach((o,c)=>o.b.group.visible=r===c);let a=t?[0,e-(r+1)*n,i,n]:[r*i/2,0,i/2,e];Ht.setViewport(...a),Ht.setScissor(...a),Ht.render(Li,ln)}),t&&(Ht.setViewport(0,0,i,e-2*n),Ht.setScissor(0,0,i,e-2*n),Ht.setClearColor("#06283f"),Ht.clear()),vt.forEach(s=>s.b.group.visible=!0),Ht.setScissorTest(!1),Ht.setViewport(0,0,i,e)}var Ya=i=>{Di=i,document.body.classList.toggle("split",!!i),Mu(),et.snap=!0};ie("#c").addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()});var et={p:new er(0,3,-6),t:new er(0,0,4),f:42,snap:!0},xn=new er,yn=new er,gi="above";function qM(i){let e=K.me,t=vt[0].b.group.position,n=e.dir,s=n>0?0:25,r=ln.aspect<.85?1:0,a=r?1.45:1,o=r?54:42,c=4.5,l=!1,h=Ws(e.lane);if(ce==="path"){let y=Pt.T.view,g=Pt.m;xn.set(h+y[0]*g,y[1]*(r?1.25:1),t.z+y[2]*g+(Pt.dz||0)),yn.set(h,-.12,t.z+y[3]+(Pt.dz||0)),o=y[4],c=99}else if(Tl()){let y=Tu[tt.view],g=Di?ln.aspect>1.3?1:1.72:r?y[1]>2?1.5:2.5:1;xn.set(h+y[0]*g,y[1]*(y[1]>0&&r?y[1]>2||tt.view===1?1.5:2.7:1),t.z+y[2]*(tt.view===1?g:1)),yn.set(h,r?-.02:-.1,t.z+y[3]),o=y[4]*(Di?1.06:r?1.25:1),c=40,Di?yn.z-=.3:(ce==="eye"||ce==="report")&&(yn.y-=r?.42:.26),r&&y[1]<-1&&(xn.y=-1.7)}else if(ce==="menu"||ce==="career"){let y=mi*.1,g=mi%26>13;g?(xn.set(h-2.6*a,-.85,t.z+1.6*n+xu(y)*.8),yn.set(h,-.15,t.z+.1*n)):(xn.set(h-3.8*a,1.15+.3*xu(y),t.z+2.2*n*VM(y)),yn.set(h,0,t.z+.3*n)),c=et.un!==g?99:3,et.un=g,o=r?64:40}else if(e.st==="block")xn.set(h-3*a,hi+.75,s+3.4*a*n),yn.set(h+.25,hi+.55,s+.2*n),o=r?46:38,c=3;else if(e.st==="push")e.gun?(xn.set(h-2.6*a,1.15,s+2.9*a*n),yn.set(h,-.05,s+.8*n)):(xn.set(h-2.7*a,-.55,s+2.2*n),yn.set(h,-.35,s+1*n));else if(e.st==="flight")xn.set(h-4.6*a,1.35,s+3*n),yn.set(h,.75,t.z+.8*n),c=5;else if(e.st==="under")xn.set(h-2.9*a,-.75,t.z+1.15*n),yn.set(h,t.y*.8-.1,t.z+.25*n),l=!0,c=7;else if(e.st==="turn")xn.set(h-2.9*a,-.8,n>0&&!e.turned||n<0&&e.turned?22.6:2.4),yn.set(h,-.3,e.z),l=!0,c=7;else if(e.st==="touch")xn.set(h-2.6*a,1.2,e.z-n*3*a),yn.set(h,.15,e.z+n*.6),c=2.6,o=r?48:38;else if(gi==="under")xn.set(h-2.5*a,-.78,t.z+1.5*n),yn.set(h,-.13,t.z+.22*n),l=!0,o=r?60:42;else if(gi==="behind")xn.set(h-1.35*a,1.15,t.z-2.5*a*n),yn.set(h,-.12,t.z-.15*n),o=r?50:42;else if(gi==="front")xn.set(h-1.55*a,.62,t.z+2.6*a*n),yn.set(h+.05,-.02,t.z+.25*n),o=r?48:40;else{let y=WM(0,6,e.toWall);xn.set(h-2.75*a,1.02*(r?1.3:1),t.z-(.4+.4*(1-y))*n),yn.set(h+.5,-.1,t.z+(r?.35:1.15+.5*(1-y))*n),o=r?62:43}let f=et.p.y<0,u=xn.y<0;f!==u&&!et.snap&&(et.snap=!0,ie("#wash").classList.remove("go"),ie("#wash").offsetWidth,ie("#wash").classList.add("go"));let d=et.snap?1:1-Qg(-i*c/Math.max(.35,ii));et.p.lerp(xn,d),et.t.lerp(yn,d),et.f=HM(et.f,o,d),et.snap=!1,ce!=="path"&&et.p.y>-.22&&et.p.y<.3&&(et.p.y=u?-.3:.34),et.p.x=Ft(et.p.x,u||e.st==="swim"||e.st==="touch"||ce==="menu"||Tl()||ce==="path"?-6.7:-9),et.free&&(et.p.set(...et.free[0]),et.t.set(...et.free[1]),et.f=et.free[2]),ln.position.copy(et.p),ln.lookAt(et.t),yu(ln.fov-et.f)>.01&&(ln.fov=et.f,ln.updateProjectionMatrix()),ln.updateMatrixWorld(),At.cam.value.copy(ln.position);let m=ln.position.y<0?1:0;m!==At.under.value&&(At.under.value=m,Wg(!!m)),ti.follow(h,t.z)}function Ts(){for(let i of[...vt,...Qi])i.dispose();vt=[],Qi=[],mt=null,Fr&&(Li.remove(Fr),Fr=null),Vn&&(Li.remove(Vn),Vn=null),Di&&Ya(null),ni.hide(!1);for(let i of At.sh.value)i.set(0,-99,0,0);for(let i of["#eye","#trace","#kick","#show"])ie(i).hidden=!0;ie("#lab").hidden=!0}var Qi=[],mt=null,Fr=null,Vn=null,$a=(i,e,t)=>{let n=new Zh(Li,{...i,lod:Ss>2?1:0},e);return n.near=!!t,n};function sp(i,e={}){Ts(),Nt=i,B=e.L||Ot[i];let t=1,n=[2,3,4,5,0],s=(B.rivals||[]).map(l=>({...l,lane:l.lane??0})),r=new Set([t,...s.filter(l=>l.boss).map(l=>l.lane)]),a=0;for(let l of s)if(!l.boss){for(;r.has(n[a]);)a++;l.lane=n[a],r.add(n[a])}let o=(Je.tries[i]||0)>=3?.94:1,c={style:B.style||"free",styles:B.styles};for(let l of s)l.v0*=o,Object.assign(l,c);K=new La({dist:B.dist,start:B.start,lane:t,rivals:s,me:{name:"You",...c,part:B.part,only:B.only,glides:B.glides,...e.me}}),vt=K.all.map((l,h)=>{let f=$a(h?jt[l.name]:e.look||jt.me,l,!h||l.boss);return h&&!l.boss&&f.b.lod(Ss>1||l.lane>2?1:0),B.start==="block"&&l.st==="push"&&(l.gun=!0),B.stop&&(l.stopAt=B.stop),B.at&&(Object.assign(l,{st:"swim",x:B.at-(h?.2:0),y:-.06,v:1.35,flow:.8}),l.begin()),f}),K.gasps=0,K.cup=B.cup&&typeof B.cup=="boolean"?1:0,K.cup&&(Vn=YM(),Li.add(Vn)),B.type==="relay"&&ZM(e.order),Pi.clear(),ni.calm(),et.snap=!0,et.un=null,ii=1,ji=0,Ni.last="",ti.cheer.value=.15}function YM(){let i=new Fn,e=new Rt(new fr(.045,.034,.1,20,1,!0),new On({color:"#ff5d3a",roughness:.4,side:Bn})),t=new Rt(new Mo(.04,20).rotateX(-jg/2),new On({color:"#7fe3f5",roughness:.1}));e.position.y=.05,t.position.y=.085;let n=t.clone();return n.position.y=.004,n.scale.setScalar(.82),n.material=e.material,i.add(e,t,n),i}function $M(){let i=new fa,e=.15,t=.24;i.moveTo(-e,-t),i.lineTo(e,-t),i.lineTo(e,t*.45),i.quadraticCurveTo(e,t,0,t),i.quadraticCurveTo(-e,t,-e,t*.45),i.closePath();let n=new Po(i,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:3});return n.rotateX(jg/2),new Rt(n,new On({color:"#ff7a3a",roughness:.7}))}function ZM(i){let e=(i||B.team).map((r,a)=>({n:r,style:B.legs[a],v0:1.58*(.86+.035*kd[r]["back breast fly free".split(" ").indexOf(B.legs[a])]),look:r==="You"?jt.me:jt[r]})),t=[["#1c7a4b","#9be36b"],["#c1272d","#ffd1b0"],["#5a2ca0","#d9c2ff"]],n=["#e3b18c","#8a5638","#c4906a","#5c3a26"],s=[{lane:1,me:!0,legs:e},...[2,3,0].map((r,a)=>({lane:r,legs:B.legs.map((o,c)=>({n:["Otters","Sharks","Turtles"][a],style:o,v0:B.v*(1-[0,.035,.07][a])*(1+[0,-.02,.02,.01][(c+a)%4]),look:{skin:n[(c+a)%4],girl:(c+a)%2,a:t[a][0],b:t[a][1],cap:t[a][0],capText:["O","S","T"][a],style:c%4,lens:"#223"}}))}))];for(let r of vt)r.dispose();mt={teams:s,over:0,team:e},K.all=[],vt=[];for(let r of s)r.i=0,r.s=sx(r,0),r.s.gun=r.s.st==="push",K.all.push(r.s),vt.push($a(r.legs[0].look,r.s,r.me));K.me=K.all[0]}function sx(i,e){let t=i.legs[e],n=new Ia({me:!!i.me,lane:i.lane,name:t.n,style:t.style,v0:t.v0,start:"block",off:e%2,base:e*25,ai:i.me?null:{q:.82,tq:.7,kicks:2}});return n.laps=1,n.mid=e<3,n.st==="push"&&(n.gun=!0),n.leg=e,n}function KM(i){for(let e of mt.teams){let t=e.s,n=mt.teams.indexOf(e);if(e.i<3&&!e.out&&t.st==="swim"&&t.toWall<9){let s=sx(e,e.i+1);s.marks=!0,e.out={s,a:$a(e.legs[e.i+1].look,s,e.me)},Qi.push(e.out.a)}if(t.done&&e.out){let s=e.out;e.out=null,e.hang&&(e.hang.dispose(),Qi=Qi.filter(r=>r!==e.hang)),e.hang=vt[n],Qi.push(e.hang),Qi=Qi.filter(r=>r!==s.a),K.all[n]=e.s=s.s,vt[n]=s.a,e.i++,e.me?(K.me=s.s,mt.at=K.clock,qe.touch(),mt.pre!=null?(s.s.go(mt.pre),mt.pre=null):Et("GO!","p"),rx()):s.s.goAt=K.clock+.1+ws()*.22}}for(let e of Qi)e.s.step(i)}var rx=()=>{if(mt){let i=mt.teams[0];ie("#lv").textContent=`${i.i+1}. ${i.legs[i.i].n}: ${Ks[i.legs[i.i].style]}`}},ji=0,jd=0,Qd=null;var Ni={last:""},ep=()=>{let i=K.me;return B.auto?!1:i.style==="free"?i.since>=2:i.style==="fly"?i.since>=1&&i.next==="R":!1},rp={breast:{L:"PULL",R:"KICK"},fly:{L:"IN",R:"OUT"}},Ha=i=>B.only?{L:"PULL",R:"KICK",both:"KICK"}[B.only]:rp[K.me.style]?.[i]||i,Et=(i,e="")=>{let t=ie("#pop");t.textContent=i,t.className="",t.offsetWidth,t.className="go "+e};function Ms(i,e=2.6){ie("#tip").textContent=i,ie("#tip").hidden=!i,jd=e}function JM(){let i=K.me,e=vt[0];for(let t of[...K.all]){let n=vt[K.all.indexOf(t)];if(n){for(let[s,r]of t.ev)s==="entry"&&n.entry(ni,Pi),s==="plant"&&n.big(ni,Pi,.8),s==="push"&&n.near&&Pi.bubbles(n.b.group.position.x,-.45,n.b.group.position.z,30,.2,0,.026),s==="touch"&&n.near&&ni.drop(n.b.group.position.x,n.b.group.position.z,.6,.06,.7),!(t!==i||Tl()||ce==="path"||ce==="kick"||ce==="career"||ce==="menu")&&(Vn&&K.cup>0&&(s==="late"||s==="early"||s==="wrong"?(K.cup-=.36,At.kd=0,K.cup<=0&&(K.cup=0,Ni.cupv=0,Et("SPLASH! THE CUP","l"))):s==="perfect"&&(K.cup=Ct(1,K.cup+.12))),s==="pull"?qe.pull(r.q):s==="perfect"?(ji++,Et(ji>2?"PERFECT x"+ji:"PERFECT","p"),qe.perfect(ji),pu(r,"hit")):s==="soon"||s==="good"?(ji=0,Et("GOOD","g"),pu(r,"hit")):s==="late"?(ji=0,Et("A BIT LATE","l"),pu(r,"hit")):s==="early"?(ji=0,Et("TOO EARLY","l"),qe.miss()):s==="wrong"?(ji=0,Et(rp[i.style]?Ha(i.next)+" NEXT":"OTHER ARM","l"),qe.miss()):s==="breath"?(qe.breath(),Et("BREATHE","b")):s==="gasp"?(K.gasps++,ji=0,Et("NEED AIR","l"),Ms(i.style==="fly"?"Swipe up on OUT, every second stroke.":"Breathe before you need to. Swipe up on every third stroke.",3.2),qe.breath()):s==="entry"?(qe.splash(1),At.kd=0):s==="dolphin"?(qe.bubble(),Et(B.glides?r>.85?"PERFECT":r>.5?"GOOD":"NOT YET":r>.85?"STRONG KICK":r>.5?"KICK":"EARLY",r>.85?"p":"g")):s==="turn"?(qe.splash(.5),Et(r>.85?"PERFECT TURN":r>.6?"GOOD TURN":"LATE TURN",r>.6?"p":"l")):s==="push"?(qe.push(),Ni.kick0=K.clock):s==="up"?qe.splash(.3):s==="touch"?(qe.touch(),t.mid||$g()):s==="line"&&$g());t.ev.length=0}}}var pu=(i,e)=>{let t=ie(i==="L"?"#pl":"#pr");t.classList.remove(e),t.offsetWidth,t.classList.add(e)};function Yg(){let i=K.me,e=ce==="swim"&&i.st==="swim"&&!hn,t=wu(),n=B.only&&B.only;ie("#pads").classList.toggle("one",!!n);for(let[r,a]of[["#pl","L"],["#pr","R"]]){let o=ie(r),c=Ha(a);o.dataset.t!==c&&(o.dataset.t=c,o.querySelector("b").textContent=c,o.classList.toggle("w",c.length>1));let l=e&&!t&&(n?a==="R"&&(n==="both"||i.next===n):i.next===a)&&i.gasp<=0&&!i.buf;o.classList.toggle("act",l),o.classList.toggle("air",l&&ep());let h=1;l&&(h=i.arrived?1:1+Ct(1.1,i.left()/i.Th*1.15)),o.style.setProperty("--k",h.toFixed(3)),o.classList.toggle("now",l&&(i.arrived||i.left()/i.Th<.2))}ie("#pads").classList.toggle("off",!e||!!t);let s=ie("#mid");s.hidden=!t,t&&(s.dataset.t!==t.t&&(s.dataset.t=t.t,ie("#mid b").textContent=t.t),s.style.setProperty("--k",(1+Ft(0,Ct(1.1,t.k))).toFixed(3)),s.classList.toggle("now",t.k<=.12&&!t.w),s.classList.toggle("w",!!t.w))}function wu(){let i=K.me;if(ce!=="swim"||hn)return null;if(mt&&mt.teams[0].out&&i.st==="swim"&&i.toWall<3.4)return mt.pre!=null?{t:"READY",k:0,w:!0,f:"no"}:{t:"GO",k:(i.toWall-ul)*.5,f:"take",e:i.toWall-ul};if(i.st==="block"||i.st==="push"&&i.gun)return K.set||mt&&i.leg?{t:K.fired?"GO!":"WAIT",k:K.fired?0:-1,f:"go",w:!K.fired}:null;if(i.st==="push")return{t:"PUSH",k:0,f:"go"};if(i.st==="under"){let e=i.kicks.length-(i.lap&&K.k0||0),t=B.waves,n=B.glides?.45+e*.75:t?.55+e*.8:.34+e*.4;return e>=(t?99:3)||!t&&!B.glides&&i.ul-i.x<.7?null:{t:B.glides?["HANDS","HEAD","TOES"][e]:"KICK",k:(n-i.t)*(t||B.glides?1.6:2.4),f:"kick",e:i.t-n}}return i.st==="swim"&&i.lap+1<i.laps&&i.toWall<3.6?{t:"TURN",k:(i.toWall-(vs(i.style)?1.3:fl))*.55,f:"turn",e:i.toWall-(vs(i.style)?1.3:fl)}:null}function Wa(i,e,t){if(ce!=="swim"||hn)return;let n=K.me,s=wu();if(Ci(),B.only&&(i=B.only==="both"?n.next:B.only),s){if(s.f==="no")return;if(s.f==="take"){let a=s.e;if(a>.55){Et("TOO EARLY","l"),qe.miss();return}mt.pre=a<.22?1:.7,a<.22&&mt.over++,Et(a<.22?"PERFECT CHANGE":"GOOD CHANGE","p"),qe.perfect(3)}else if(s.f==="go")if(n.st==="block"||n.gun){if(mt&&n.leg){let o=K.clock-mt.at;o<.45&&mt.over++,n.go(o<.3?1:o<.6?.8:.4),Et(o<.45?"FAST CHANGE":"GO GO!","p");return}if(!K.fired){Et("WAIT FOR THE BEEP","l"),qe.miss(),K.falseStart=(K.falseStart||0)+1;return}let a=K.clock;n.react=a,n.go(a<.3?1:a<.55?.8:a<.9?.5:.2),Et(a<.3?"ROCKET START":a<.55?"GOOD START":"SLOW START",a<.55?"p":"l")}else K.on||K.fire(),K.fired=!0,n.go(1);else if(s.f==="kick"){let a=yu(s.e);if(s.e<(B.waves||B.glides?-.45:-.3))return;n.dolphin(a<.1?1:a<.2?.75:.4)}else if(s.f==="turn"){let a=s.e;if(a>1.6)return;n.flip(a<.34?1:a<.7?.8:a<1.1?.6:.4)}return}if(n.st!=="swim"||Qd&&Qd.block)return;let r=n.pull(i);return r&&r!=="early"&&r!=="wrong"&&B.auto&&(n.style==="fly"?n.since>=1&&i==="R":n.since>=2)&&n.addAir(i),r}var ap=new Map;ie("#c").addEventListener("pointerdown",i=>{if(ce==="watch"){ax();return}if(cw(i))return;let e=i.clientX<innerWidth/2?"L":"R";ap.set(i.pointerId,{side:e,y:i.clientY,t:performance.now()}),Wa(e)});addEventListener("pointermove",i=>{let e=ap.get(i.pointerId);!e||e.up||e.y-i.clientY<26||performance.now()-e.t>420||(e.up=!0,ce==="swim"&&K.me.st==="swim"&&!B.auto&&!hn&&K.me.addAir(e.side))});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>ap.delete(e.pointerId));addEventListener("keydown",i=>{if(i.repeat)return;let e=i.key;if(ce==="kick"){(e==="ArrowLeft"||e==="a")&&bu("L"),(e==="ArrowRight"||e==="d")&&bu("R");return}if(e==="ArrowLeft"||e==="a")Wa("L");else if(e==="ArrowRight"||e==="d")Wa("R");else if(e==="ArrowUp"||e==="w"){let t=K?.me;if(t&&ce==="swim"&&!t.addAir(t.pulling)){let n=t.next;Wa(n),B.auto||t.addAir(n)}}else e===" "?K&&wu()&&Wa("L"):e==="Shift"&&K&&B.sprint&&(K.me.sprint=!0)});addEventListener("keyup",i=>{i.key==="Shift"&&K&&(K.me.sprint=!1)});{let i=ie("#sprint"),e=t=>n=>{n.preventDefault(),n.stopPropagation(),K&&ce==="swim"&&(K.me.sprint=t)};i.addEventListener("pointerdown",e(!0));for(let t of["pointerup","pointercancel","pointerleave"])i.addEventListener(t,e(!1))}var jM={arms:{view:"under",dur:4.6,parts:[["REACH","Long arm in front"],["CATCH","Bend the elbow, hold the water"],["PULL","Pull back under your body"],["PUSH","All the way to your leg"],["RECOVER","Elbow high, hand soft"]]},breath:{view:"front",dur:4.4,parts:[["BLOW","Bubbles out in the water"],["TURN","Turn your head to the side"],["BREATHE","One goggle stays in the water"],["BACK","Face down again"]]},dive:{dur:6.5,parts:[["MARKS","Hold the block, hips high"],["FLY","Hands together"],["ARROW","Long and straight"],["KICK","Kick like a dolphin"]]},turn:{dur:6.5,parts:[["FLAGS","5 m to the wall"],["ROLL","Chin to chest, roll over"],["FEET","Feet on the wall"],["PUSH","Push off like an arrow"]]}},pi=null;function QM(i){let e=i==="stroke"?{view:"above",dur:4.3,parts:rl[B.style].map(n=>[n[0],n[3]])}:jM[i];ce="watch",pi={kind:i,w:e,t:0,i:-1,sw:0},ie("#watch").hidden=!1,ie("#watch ol").innerHTML=e.parts.map(n=>`<li><b>${n[0]}</b></li>`).join(""),ie("#watch h2").textContent=B.t,ie("#hud").classList.add("w"),gi=e.view||"above";let t=K.me;K.on=!0,i==="stroke"?Object.assign(t,{st:"swim",x:5,y:-.06,v:1.2,flow:.95,t:2,part:null}):i==="arms"||i==="breath"?(Object.assign(t,{st:"swim",x:5,y:-.06,v:1.2,flow:.9}),t.time=1,t.part=null):i==="dive"?t.marks=!0:i==="turn"&&Object.assign(t,{st:"swim",x:17.6,y:-.06,v:1.4,flow:.95}),et.snap=!0,wn(B.coach,4)}function ew(i){let e=K.me,t=pi.kind;pi.t+=i;let n=0;if(ii=t==="stroke"?.38:t==="arms"?.4:t==="breath"?.46:.5,t==="dive"&&(pi.t>1.9&&e.st==="block"&&e.go(1),e.st==="under"&&e.kicks.length<3&&e.t>.3+e.kicks.length*.42&&e.dolphin(1),n=e.st==="block"?0:e.st==="flight"?e.t<.5?1:2:e.t<.3?2:3),t==="stroke")Al(e,i),n=ox(B.style,e.ph);else if(e.st==="swim"){e.arrived&&e.pull(e.next,t==="breath"?e.next==="R":e.since>=2),t==="turn"&&e.lap===0&&e.toWall<fl&&e.flip(1);let s=e.ph;if(t==="arms"){let r=(s+.04)%1;n=r<.4?0:r<.48?1:r<.6?2:r<.73?3:4}else t==="breath"?n=yu(e.breath)>.8?2:yu(e.breath)>.15?(s-.5+1)%1<.27?1:3:0:n=0}t==="turn"&&e.st==="turn"&&(n=e.spin>0&&!e.turned?1:e.t<.62?2:3),t==="turn"&&e.lap&&(n=Ft(n,e.st==="turn"?2:3)),n!==pi.i&&(pi.i=n,[...ie("#watch ol").children].forEach((s,r)=>s.classList.toggle("on",r===n)),ie("#watch p").textContent=pi.w.parts[n][1]),pi.t>pi.w.dur&&ax()}function ax(){ce==="watch"&&(ie("#watch").hidden=!0,ie("#hud").classList.remove("w"),Je.seen["w"+Nt]=1,Fi(),di.hush(),sp(Nt),op())}function Ur(i,e){if(Ci(),di.hush(),ie("#menu").hidden=!0,ie("#sheet").hidden=!0,ie("#career").hidden=!0,ie("#hud").hidden=!1,hn=null,Nt=i,B=Ot[i],ip.where(Mn.title.toLowerCase()),ie("#sprint").hidden=!0,ie("#lv").textContent=(Ot.length>10&&Mn.chapters?i%10+1:i+1)+"  "+B.t,ie("#hud").classList.toggle("x",!["race","relay"].includes(B.type)),ie("#hud").classList.remove("n"),B.type==="relay"&&!e)return mw(i);if(B.type==="kick")return hw(i);if(B.type==="pick")return aw(i);if(B.type==="path")return fw(i);if(B.type==="eye")return ow(i);sp(i,e),rx(),ie("#sprint").hidden=!B.sprint,gi=B.cam||Je.cam||"above",K.me.v=K.me.st==="swim"?K.me.v:0;let t=B.watch||(B.slow&&B.style!=="free"&&!B.part?"stroke":"");t&&!tw?QM(t):op()}var tw=location.hash.includes("nowatch");function op(){if(ce="swim",ii=1,Qd=null,pi=null,gi=B.cam||Je.cam||"above",et.snap=!0,Ni.go=0,B.at){K.on=!0,K.fired=!0;for(let i of K.all)i.ai&&(i.ai.k=0)}B.watch||wn(B.coach,3),B.start==="block"?(K.t0=mi,Ms("Take your marks",2),K.marksAt=mi+1.1,K.beepAt=mi+2.6+ws()*.9,qe.whistle()):Ms(B.at?B.coach.split(". ")[0].replace(/[.!]*$/,"."):B.glides||B.waves?"Tap PUSH, then tap when the ring closes.":B.only?"Tap PUSH, then one tap for each ring.":rp[B.style]&&B.slow?`Tap PUSH. Then ${Ha("L")}, ${Ha("R")}, ${Ha("L")}, ${Ha("R")}.`:B.auto?"Tap to push off. Then left, right, left, right.":B.coach.split(". ")[0].replace(/[.!]*$/,"."),3.4),lx()}function $g(){if(ce!=="swim")return;ce="done",ii=.35;let i=K.me;ti.cheer.value=1,Zd(1),mu(()=>{ii=1},.9);let e=K.place(i),t=i.q,n={done:!0,time:i.final??K.clock,place:e,strokes:i.strokes,breaths:i.breaths,gasps:K.gasps,tech:Rl(100*(t.reduce((s,r)=>s+r,0)/Ft(1,t.length))),turn:i.turns.length?i.turns.reduce((s,r)=>s+r,0)/i.turns.length:0,start:i.startQ,kicks:i.kicks.filter(s=>s>.6).length,dist:i.total,cup:K.cup,over:mt?mt.over:0,n:i.n};B.at&&(n.time=K.clock),K.res=n,mu(()=>{vt[0].cheer=n.place===1||!B.rivals,di.call},.5),mu(()=>B.report?xx(n):hn?bw(n):kr(n),Sl?1:B.stop?1.8:3.4)}var Ml=[];function mu(i,e){Ml.push({f:i,t:e})}var Ii=(i,e,t)=>`<div class="br"><span>${i}</span><i><u style="width:${Rl(Ft(4,Ct(100,e)))}%"></u></i><b>${t}</b></div>`,nw=[["tech","Wait for the ring to close, then tap. No hurry."],["air","Breathe before you need air."],["turn","Tap TURN when you reach the black T on the wall."],["start","Listen for the beep. Your finger is ready, but it waits."]];var iw=i=>Mn.chapters?[i-i%10,i-i%10+10]:[0,Ot.length];function kr(i){if(ce==="card")return;ce="card",ie("#hud").hidden=!0,ie("#eye").hidden=!0;let e=B.goals.map(y=>({t:y[0],ok:!!y[1](i)})),t=e.filter(y=>y.ok).length,n=Je.stars[Nt]||0,s=B.boss&&B.rivals?i.place<=2:i.done&&t>0;Je.tries[Nt]=s&&t>=2?0:(Je.tries[Nt]||0)+1;let r=s&&!n;s&&t>n&&(Je.stars[Nt]=t);let a=B.type==="race"||B.type==="relay",o=a&&i.time&&(Je.best[Nt]===void 0||i.time<Je.best[Nt]);o&&(Je.best[Nt]=+i.time.toFixed(2)),Fi(),(r||s&&t>=2&&Ot.every((y,g)=>Je.stars[g]))&&ip.award("level-"+(Nt+1));let c=[i.tech/100,i.gasps?.2:1,B.dist>25&&a&&!mt?i.turn:1,B.start==="block"&&!mt?i.start:1],l=c.indexOf(Ct(...c)),h=a&&t<3&&c[l]<.85?nw[l][1]:B.learn,[,f]=iw(Nt),u=Nt+1<f&&(Je.stars[Nt]||0)>0,d=B.type==="relay"?Ii("Timing",i.tech,i.tech+"%")+Ii("Changes",i.over/3*100,i.over+"/3"):B.waves?Ii("Good kicks",i.kicks/6*100,i.kicks):B.glides?Ii("Glide",i.dist/12*100,i.dist.toFixed(1)+" m"):a?Ii(B.part==="legs"||B.waves?"Kick":"Timing",i.tech||0,(i.tech||0)+"%")+(B.style==="free"||B.style==="fly"?Ii("Air",i.gasps?30:100,i.breaths):"")+(B.stop?"":Ii("Strokes",Ct(100,B.dist/25*(vs(B.style)?11:15)/Ft(1,i.strokes)*100),i.strokes)):B.type==="eye"?Ii("Points",i.pts*10,i.pts+"/10"):B.type==="pick"?Ii("Right",i.right*20,i.right+"/5"):Ii(B.type==="kick"?"Rhythm":"On line",i.tech,i.tech+"%"),m=ie("#sheet");m.hidden=!1,m.innerHTML=`<div class="box"><div class="st">${[0,1,2].map(y=>`<i class="${y<t?"on":""}" style="--d:${y}"></i>`).join("")}</div><h2>${B.licence&&s?"You passed!":B.rivals||mt?["","First!","Second","Third","Fourth","Fifth","Sixth"][i.place]:t===3?"Perfect!":t?"Well done!":"Try again"}</h2>${a&&!B.glides?`<div class="tm"><b>${i.time.toFixed(2)}</b><span>seconds${o?", your best":""}</span></div>`:'<div class="tm"></div>'}<ul>${e.map(y=>`<li class="${y.ok?"ok":""}">${y.t}</li>`).join("")}</ul><div class="bars">${B.licence&&s?`<div class="lic"><b>${Ks[B.style]}</b><span>Swim licence</span></div>`:""}${d}</div><p class="ln">${h}</p><div class="bt"><button data-a="menu" class="q">Levels</button><button data-a="again" class="${u?"q":"p"}">Again</button>${u?'<button data-a="next" class="p">Next</button>':""}</div></div>`;for(let y=0;y<t;y++)setTimeout(()=>qe.star(y),350+y*300);wn(h,3)}ie("#sheet").onclick=i=>{let e=i.target.closest("[data-a]")?.dataset.a;e&&(Ci(),qe.tap(),e==="menu"&&(Mn.career?nr():Xa()),e==="career"&&nr(),e==="card"&&(ie("#sheet").hidden=!0,Cl(),kr(K.res)),e==="again"&&Ur(Nt,B.type==="relay"?{order:mt?.team.map(t=>t.n)}:void 0),e==="lineup"&&Ur(Nt),e==="next"&&Ur(Nt+1),e==="go"&&(ie("#sheet").hidden=!0,ce=Ni.was||"swim",di.rest(!1)))};ie("#back").onclick=()=>{if(!["swim","watch","kick","path","eye","pick"].includes(ce))return;Ni.was=ce,ce="pause",di.rest(!0);let i=ie("#sheet");i.hidden=!1,i.innerHTML=`<div class="box sm"><h2>Pause</h2><p class="ln">${B.coach||"Watch the swimmer and shout what you see."}</p><div class="bt"><button data-a="menu" class="q">${Mn.career?"Stop":"Levels"}</button>${Mn.career?"":'<button data-a="again" class="q">Again</button>'}<button data-a="go" class="p">Go on</button></div></div>`};document.addEventListener("visibilitychange",()=>{document.hidden&&["swim","kick"].includes(ce)&&ie("#back").click()});ie("#camb").onclick=()=>{if(Tl()){tt.view=(tt.view+1)%Tu.length,et.snap=!0,qe.tap();return}let i=["above","under","front","behind"];gi=i[(i.indexOf(gi)+1)%4],Je.cam=gi,B.cam="",Fi(),qe.tap()};function Xa(){if(Mn.career)return nr();Ts(),hn=null,di.hush(),ce="menu",ie("#hud").hidden=!0,ie("#sheet").hidden=!0;let i=ie("#menu");i.hidden=!1;let e=Je.ch||0,[t,n]=Mn.chapters?[e*10,e*10+10]:[0,Ot.length],s=t;for(;s<n-1&&Je.stars[s];)s++;let r=Object.values(Je.stars).reduce((c,l)=>c+l,0),a=Mn.chapters,o=a?a[e].k:Mn.style;i.innerHTML=`<header><div><h1>${Mn.title}</h1><p>${Mn.sub}</p></div><div class="ics"><span id="pts" ${Nr?"":"hidden"}>${Nr}</span><button class="ic" id="mu" aria-label="Music" aria-pressed="${Je.music}">${Dr.music}</button><button class="ic" id="so" aria-label="Sound" aria-pressed="${Je.sound}">${Dr.sound}</button></div></header><div class="sp"></div>${a?`<div class="tabs">${a.map((c,l)=>`<button data-c="${l}" class="${l===e?"on":""}">${c.n}</button>`).join("")}</div>`:""}<div class="row"><button id="go"><b>${r?"Go on":"Start"}</b><span>${s-t+1}. ${Ot[s].t}</span></button><button id="st"><b>Watch</b><span>${/school/i.test(Mn.title)?"See the whole stroke":"See all four strokes"}</span></button></div><div class="lane" role="list">${Ot.slice(t,n).map((c,l)=>{let h=t+l;return`<button role="listitem" class="buoy ${h<s?"done":h===s?"now":""} ${c.boss?"boss":""}" data-i="${h}" ${h>s?"disabled":""}><b>${l+1}</b><span>${c.t}</span><em>${[0,1,2].map(f=>`<i class="${(Je.stars[h]||0)>f?"on":""}"></i>`).join("")}</em></button>`}).join("")}</div><p class="safe">At the pool, always swim with a grown-up who is watching you.</p>`,i.onclick=c=>{let l=c.target.closest("button");l&&(Ci(),qe.tap(),l.id==="go"?Ur(s):l.id==="st"?lp(o):l.dataset.c?(Je.ch=+l.dataset.c,Fi(),Xa()):l.dataset.i?Ur(+l.dataset.i):tp(l))},i.querySelector(".now")?.scrollIntoView({inline:"center",block:"nearest"}),_u(o)}function tp(i){if(i.id==="mu")return Je.music=!Je.music,i.setAttribute("aria-pressed",Je.music),di.tuneOn(Je.music),Fi(),1;if(i.id==="so")return Je.sound=!Je.sound,i.setAttribute("aria-pressed",Je.sound),Kd(Je.sound),Fi(),1}function Or(i,e=jt.me,t={}){for(let n of vt)n.dispose();return B=B||Ot[0],K=new La({dist:1e6*25,start:"wall",lane:t.lane??1,me:{name:"You",style:i},rivals:[]}),vt=[$a(e,K.me,!0)],Object.assign(K.me,{st:"swim",x:t.x??7,y:-.06,v:1.2,flow:.95,t:2,ph:ws()}),K.on=!0,ni.calm(),Pi.clear(),et.snap=!0,K.me}function _u(i,e,t){Or(i,e,{x:4}),K.me.fault=t,et.un=null,ii=.8}var tt={k:"free",view:0,slow:.5,a:0},Tu=[[-2.1,.5,.95,.35,34],[-.55,.55,2.9,.35,34],[-2.3,-.62,1,.3,40],[2.1,.5,.95,.35,34],[-1,3,-.1,.15,40],[-.6,-1.55,1.7,.2,44],[-1.25,1.05,-2.35,-.15,38]],Tl=()=>ce==="show"||ce==="pick"||ce==="eye"||ce==="kick"||ce==="report";function lp(i=tt.k){tt.k=i,Ts(),ce="show",ii=1,tt.i=-1,ie("#menu").hidden=!0,ie("#sheet").hidden=!0,ie("#hud").hidden=!0;let e=ie("#show");e.hidden=!1,B=Ot[0],Or(i,jt.me,{lane:ln.aspect<.85?4:1}),e.innerHTML=`<div class="top"><button data-x="1" aria-label="Back"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="tabs">${Object.entries(Ks).map(([t,n])=>`<button data-k="${t}" class="${t===i?"on":""}">${n}</button>`).join("")}</div></div><div class="low"><ol>${rl[i].map(t=>`<li><b>${t[0]}</b></li>`).join("")}</ol><p></p><div class="ctl"><button data-v="1">Camera</button><button data-s="1">${tt.slow===1?"Normal":tt.slow===.5?"Slow":"Very slow"}</button></div></div>`,e.onclick=t=>{let n=t.target.closest("button");if(!n)return;Ci(),qe.tap();let s=n.dataset;s.x?(e.hidden=!0,Xa()):s.k?lp(s.k):s.v?(tt.view=(tt.view+1)%Tu.length,et.snap=!0):s.s&&(tt.slow=tt.slow===1?.5:tt.slow===.5?.2:1,n.textContent=tt.slow===1?"Normal":tt.slow===.5?"Slow":"Very slow")}}var ox=(i,e)=>{let t=i==="free"?(e+.04)%1:e;return Ft(0,rl[i].findIndex(n=>t>=n[1]&&t<n[2]||t+1>=n[1]&&t+1<n[2]||t-1>=n[1]&&t-1<n[2]))};function Al(i,e){let t=i.style,n=Wh[t],s=i.ph+e/n.T;s>=1&&(i.cy=(i.cy||0)+1),i.ph=s%1,i.kick+=e*2.2,i.t+=e;let r=n.surge(i.ph);if(i.v=n.v*(typeof r=="number"?r:r[0]),i.x+=i.v*e,i.y=-.06,i.st="swim",t==="free"&&(i.breath=(i.cy||0)%2||i.fault==="headup"?0:Yh(i.ph,.27)),t==="fly"&&(i.breath2=1),i.x>18.2){i.x-=11;for(let a of K.all)a!==i&&(a.x-=11);et.snap=!0,ni.calm()}}function sw(i){Al(K.me,i);let e=ox(tt.k,K.me.ph);e!==tt.i&&(tt.i=e,[...ie("#show ol").children].forEach((t,n)=>t.classList.toggle("on",n===e)),ie("#show p").textContent=rl[tt.k][e][3])}function lx(){let i=K.me,e=B.stop||B.dist,t=ce==="swim"?K.place(i):0;ie("#air u").style.transform=`scaleX(${i.air.toFixed(3)})`,ie("#air").classList.toggle("low",i.air<.3),ie("#air").hidden=!!B.auto||!!hn||i.style==="back"||i.style==="breast",ie("#clock").textContent=K.clock.toFixed(1),ie("#place").textContent=B.rivals||mt?t+"/"+K.all.length:B.glides?i.total.toFixed(1)+" m":B.part==="legs"?i.strokes+" kicks":i.strokes+" strokes";let n=ie("#bar");(n.childElementCount!==K.all.length||mt&&Ni.rl!==mt.teams[0].i)&&(Ni.rl=mt&&mt.teams[0].i,n.innerHTML=K.all.map((s,r)=>`<i style="background:${vt[r].look.cap}" class="${r?"":"me"}"></i>`).join("")),K.all.forEach((s,r)=>n.children[r].style.left=(Ct(1,s.total/e)*100).toFixed(1)+"%"),ie("#sprint").style.setProperty("--e",i.energy.toFixed(3)),ie("#sprint").classList.toggle("on",i.sprint)}var Zg=0;function cx(i){if(ce==="load")return;let e=i;for(let t=Ml.length-1;t>=0;t--)Ml[t].t-=i,Ml[t].t<=0&&Ml.splice(t,1)[0].f();if(ce!=="pause"){if(e*=ce==="show"||ce==="pick"||ce==="eye"||ce==="report"?tt.slow:ii,mi+=e,ce==="swim"&&B.start==="block"&&!K.fired){if(mi>K.marksAt&&!K.set){K.set=!0;for(let t of K.all)t.marks=!0;qe.tick()}mi>K.beepAt&&(K.fired=!0,K.clock=0,K.fire(),qe.beep(),Et("GO!","p"),Zd(.6))}if(ce==="swim"){let t=K.me;B.auto&&(t.air=1);let n=B.slow&&t.st==="swim"&&t.arrived&&t.strokes<(vs(t.style)?4:6)&&t.wait>.25;ii+=((n?.18:B.slow&&t.strokes<4?.72:1)-ii)*Ct(1,i*9),ie("#hand").hidden=!(B.slow&&t.st==="swim"&&t.strokes<(vs(t.style)?4:6)&&t.arrived&&(!B.only||B.only==="both"||t.next===B.only)),ie("#hand").className=(B.only?"r one":t.next==="L"?"l":"r")+(ep()?" up":""),B.slow&&!B.auto&&ep()&&t.breaths<2&&Ms(t.style==="fly"?"Swipe up on OUT to breathe":"Swipe up to breathe",.5),t.lap+1<t.laps&&t.st==="swim"&&t.toWall<5.2&&t.toWall>4.9&&t.lap===0&&Ms("Flags! 5 metres to the wall",1.6),t.st==="under"&&t.lap&&t.t<e*1.5&&(K.k0=t.kicks.length)}if(ce==="watch"&&ew(e),(ce==="menu"||ce==="career")&&Al(K.me,e),ce==="show"&&sw(e),ce==="pick"||ce==="eye"||ce==="report")for(let t of K.all)Al(t,e);if(ce==="kick"&&uw(e,i),ce==="path"&&pw(i),hn&&ce==="swim"&&vw(e),(mt&&ce==="swim"||mt&&ce==="done")&&KM(e),(B.waves||B.glides)&&K.me.st==="under"&&(K.me.ul=99),K.me.st==="turn"&&!K.me.turned&&(K.k0=K.me.kicks.length),Tl()||ce==="path"||ce==="menu"||ce==="career"||pi&&pi.kind==="stroke"&&ce==="watch"?K.clock+=e:K.step(e),JM(),ce!=="path")for(let t of vt)t.frame(e,mi),t.water(e,ni,Pi,(t.near||Ss<1)&&!Di);for(let t of Qi)t.frame(e,mi);if(rw(e),!Di){let t=K.me.st;for(let n of vt)n.s.lane===0&&(n.b.group.visible=!(t==="under"||t==="turn"||t==="block"||t==="flight"||gi!=="above"))}ni.step(e),Pi.step(e),qM(i),ce==="swim"||ce==="watch"?(Yg(),(Zg+=i)>.08&&(Zg=0,lx())):ce==="done"&&Yg(),jd>0&&(jd-=i)<=0&&(ie("#tip").hidden=!0),ce==="swim"&&(ti.cheer.value+=((K.o.dist-K.me.total<10&&(B.rivals||mt)?.8:.2)-ti.cheer.value)*e)}}var Au=null,Pt=null,cn=null,hn=null,qa=i=>i[ws()*i.length|0],El=i=>i.map(e=>[ws(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),Za=(i,e)=>{let t=ie("#lab");t.hidden=!i,t.innerHTML=i?`<b class="${i[1]||""}">${i[0]}</b><b class="${e[1]||""}">${e[0]}</b>`:""},Cl=()=>{Di&&Ya(null),Za()};function rw(i){if(Fr){let e=vt[0],t=e.world("handL",new er).add(e.world("handR",new er)).multiplyScalar(.5);Fr.position.set(t.x,Ft(.012,t.y+.03),t.z+.02)}if(Vn){let e=vt[0],t=e.world("head",new er),n=K.me;K.cup>0?(Vn.position.set(t.x,t.y+.128,t.z+.03*n.dir),Vn.rotation.set(.05*xu(mi*5)*(1.2-K.cup)*3,0,.06*xu(mi*4+1)*(1.2-K.cup)*4)):(Ni.cupv=(Ni.cupv||0)-9*i,Vn.position.x-=i*.5,Vn.position.y=Ft(-.02,Vn.position.y+Ni.cupv*i),Vn.rotation.z=Ct(1.7,Vn.rotation.z+i*7))}}function Eu(i,e,t,n={}){for(let a of vt)a.dispose();let s=i;K=new La({dist:1e6*25,start:"wall",lane:1,me:{name:"You",style:s},rivals:[{name:"B",style:s,lane:1}]}),K.all[1].lane=1,K.all[1].ai=null,K.on=!0;let r=ws();vt=K.all.map((a,o)=>(Object.assign(a,{st:"swim",x:7,y:-.06,v:1.2,flow:.95,t:2,ph:r,fault:o?t:e}),$a((n.looks||[jt.me,jt.Coral])[o],a,!o))),ni.calm(),Pi.clear(),Ya(!0)}function aw(i){Ts(),ce="pick",Nt=i,B=Ot[i],cn={r:0,right:0,list:[]};let e=El(B.f);for(;cn.list.length<5;)cn.list.push(e[cn.list.length%e.length]);tt.slow=.55,wn(B.coach,3),hx()}function hx(){let i=cn;if(i.r>=5)return Cl(),ie("#hud").hidden=!1,kr({done:!0,right:i.right,tech:i.right*20});i.f=i.list[i.r],i.good=ws()<.5?0:1,i.t=0,i.open=!0;let e=Pn[B.style][i.f];tt.view=e.view;let t=El(["Finn","Coral","Marina","River","Tide","Pearl"]);Eu(B.style,i.good?i.f:null,i.good?null:i.f,{looks:[jt[t[0]],jt[t[1]]]}),Za(["A"],["B"]),tr(`<p>${{HEAD:"Look at the head.",ARMS:"Look at the arms.",BODY:"Look at the body.",LEGS:"Look at the legs.",FEET:"Look at the feet."}[e.part]} Tap the right swimmer.</p><div class="ops two"><button data-p="0">A</button><button data-p="1">B</button></div>`,i.r,5,i.right)}function cp(i){let e=cn;if(ce!=="pick"||!e.open)return;e.open=!1;let t=i===e.good,n=Pn[B.style][e.f];t?(e.right++,qe.perfect(e.right),Et("RIGHT","p")):(qe.miss(),Et("LOOK AGAIN","l"));let s=["Right: "+n.fix,"ok"],r=[n.is,"no"];Za(e.good?r:s,e.good?s:r),tr(`<p>${n.why}</p><div class="ops one"><button data-n="1" class="p">Next</button></div>`,e.r+1,5,e.right),wn(n.fix,3),e.r++}var tr=(i,e,t,n)=>{let s=ie("#eye");s.hidden=!1,s.innerHTML=`<div class="dots">${Array.from({length:t},(r,a)=>`<i class="${a<e?"on":a===e?"now":""}"></i>`).join("")}${n===void 0?"":`<b>${n}</b>`}</div>${i}`};function ow(i){Ts(),ce="eye",Nt=i,B=Ot[i];let e=B.sts.flatMap(n=>Object.keys(Pn[n]).filter(s=>!B.only||B.only.includes(s)).map(s=>[n,s])),t=El(e).slice(0,5);for(;t.length<5;)t.push(qa(e));B.clean&&(t[1+ws()*4|0]=[qa(B.sts),null]),cn={r:0,pts:0,list:t},wn(B.coach,3),dx()}function ux(i,e,t={}){tt.view=0,tt.slow=t.speed||.6;for(let n of vt)n.dispose();vt=[],Di&&Ya(null),Za(),Or(i,jt[t.who||qa(["Finn","Coral","Skipper","Marina","River","Tide","Pearl"])]),K.me.fault=e,K.me.ph=0,Object.assign(cn,{st:i,f:e,step:1,o:t})}var lw=()=>`<div class="tl"><button data-v="1">Camera</button>${cn.o.noslow?"":`<button data-s="1">${tt.slow<=.3?"Faster":"Slower"}</button>`}</div>`;function fx(){let i=cn;tr(`<p>${Ks[i.st]}. ${i.o.q||"Where is the mistake?"}</p><div class="ops">${Object.keys(Na).map(e=>`<button data-w="${e}">${Na[e]}</button>`).join("")}${i.o.clean?'<button data-w="OK">All good</button>':""}</div>${lw()}`,i.o.i??i.r,i.o.n||5,i.pts)}function dx(){let i=cn;if(i.r>=5)return Cl(),kr({done:!0,pts:i.pts,tech:i.pts*10});let[e,t]=i.list[i.r];ux(e,t,B),fx()}function np(i){let e=cn;if(e){if(e.step===1){let t=e.f&&Pn[e.st][e.f],n=t?t.part:"OK",s=i===n;if(e.got=0,s?(e.pts++,e.got++,qe.perfect(2),Et("GOOD EYE","p")):(qe.miss(),Et(t?"IT IS THE "+Na[t.part].toUpperCase():"ALL GOOD","l")),!t){s&&(e.pts++,e.got++),e.step=3,wn("Great job! Keep swimming like that.",3),tr('<p>Nothing was wrong. A coach also says: great job!</p><div class="ops one"><button data-n="1" class="p">Next</button></div>',(e.o.i??e.r)+1,e.o.n||5,e.pts);return}e.step=2,tt.view=t.view,et.snap=!0;let r=El([e.f,...El(Object.keys(Pn[e.st]).filter(a=>a!==e.f)).slice(0,2)]);tr(`<p>${t.is}. What do you say?</p><div class="ops say">${r.map(a=>`<button data-c="${a}">${Pn[e.st][a].fix}</button>`).join("")}</div>`,e.o.i??e.r,e.o.n||5,e.pts)}else if(e.step===2){let t=Pn[e.st][e.f];i===e.f?(e.pts++,e.got++,qe.perfect(4),Et("GREAT COACH","p")):(qe.miss(),Et("NOT THIS ONE","l")),e.step=3,wn(t.fix,3);let s=vt[0].look;tt.view=t.view,tt.slow=.5,Eu(e.st,e.f,null,{looks:[s,s]}),Za(["Before","no"],["After","ok"]),tr(`<p><b>${t.fix}.</b> ${t.why}</p><div class="ops one"><button data-n="1" class="p">Next</button></div>`,(e.o.i??e.r)+1,e.o.n||5,e.pts)}}}ie("#eye").onclick=i=>{let e=i.target.closest("button");if(!e)return;Ci(),qe.tap();let t=e.dataset;t.p?cp(+t.p):t.w?np(t.w):t.c?np(t.c):t.v?(tt.view=(tt.view+1)%Tu.length,et.snap=!0):t.s?(tt.slow=tt.slow<=.3?cn.o.speed||.6:.25,e.textContent=tt.slow<=.3?"Faster":"Slower"):t.n?ce==="pick"?hx():cn.o.done?cn.o.done(cn.got):(cn.r++,dx()):t.call?_w(t.call):t.r&&(Cl(),ie("#eye").hidden=!0,kr(gx))};function cw(i){if(ce==="pick"){let e=innerHeight>innerWidth;return e&&i.clientY>innerHeight*vu()||cp(e?i.clientY<innerHeight*vu()/2?0:1:i.clientX<innerWidth/2?0:1),!0}return ce==="kick"?(bu(i.clientX<innerWidth/2?"L":"R"),!0):ce==="path"?(mx(i),!0):hn&&ce==="swim"?(K.me.toWall<9&&K.me.lap+1>=K.me.laps&&(hn.cheer=Ct(1,(hn.cheer||0)+.22),Et("GO GO GO!","p"),qe.tick()),!0):["eye","report","show","card","done","career"].includes(ce)}function hw(i){Ts(),ce="kick",Nt=i,B=Ot[i],Or(B.style,jt.me,{x:3});let e=K.me;e.part="legs",e.v=0,e.ph=.2,tt.view=0,tt.slow=1,ii=1,Au={rate:0,last:0,side:"",t:0,good:0,on:0,x:3,n:0,low:0},B.style!=="back"&&(Fr=$M(),Li.add(Fr)),ie("#kick").hidden=!1,ie("#hud").classList.add("x","n"),wn(B.coach,3)}function bu(i){let e=Au;if(ce!=="kick"||e.done)return;if(Ci(),pu(i,"hit"),i===e.side){Ms("Now the other leg",1);return}e.side=i;let t=e.t,n=t-e.last;e.last=t,n<1.5?e.rate+=(1/Ft(.08,n)-e.rate)*.42:e.rate=Ft(e.rate,1.2),e.n++,qe.bubble&&e.n%2&&qe.pull(.2)}function uw(i,e){let t=Au,n=K.me;t.t+=e;let s=t.t-t.last;s>.35&&(t.rate=Ct(t.rate,1/s)),t.n===0&&(t.rate=0);let r=t.rate,a=r>=2.8&&r<=6.2,o=a?.98:r<2.8?.12+r*.18:.62;n.v+=(o-n.v)*(1-Qg(-e*2.5)),n.kick+=e*(Ft(.35,r)/2),n.t+=e,n.x+=n.v*e,n.ph=.2,n.breath=0,n.flow=.9,t.low=r<2.2&&t.n>2?t.low+e:0,n.fault=t.low>.7?"knees":null,t.n>5&&(t.on+=e,a&&(t.good+=e)),ie("#kick i").style.left=(100*Ct(1,r/9)).toFixed(1)+"%",ie("#kick").classList.toggle("ok",a),ie("#kick span").textContent=t.n<4?"Tap left and right":a?"Small and fast. Yes!":r<2.8?"Faster, smaller kicks":"Too fast. Stay loose",ie("#clock").textContent=(n.x-3).toFixed(1)+" m",ie("#place").textContent=B.dist+" m";for(let[c,l]of[["#pl","L"],["#pr","R"]]){let h=ie(c);h.classList.toggle("act",t.side!==l),h.classList.toggle("w",!1),h.querySelector("b").textContent=l}ie("#pads").classList.remove("off","one"),n.x-3>=B.dist&&!t.done&&(t.done=!0,qe.touch(),mu(()=>{ie("#kick").hidden=!0,ie("#pads").classList.add("off"),kr({done:!0,tech:Rl(100*t.good/Ft(.1,t.on))})},.7))}function fw(i){Ts(),ce="path",Nt=i,B=Ot[i];let e=Pg[B.trace];Or(B.style,jt.me);let t=K.me;t.x=8,t.v=0,t.breath=0,t.fault=null,Pt={m:ln.aspect<.85?1.9:1.05,T:e,laps:0,good:0,n:0,i:0,p:null,part:-1,pts:null,on:!1,t:0},ni.hide(!0),tt.slow=1,ii=1,et.snap=!0,ie("#hud").classList.add("x","n"),ie("#pads").classList.add("off"),ie("#trace").hidden=!1,ie("#trace ol").innerHTML=e.parts.map(n=>`<li><b>${n[2]}</b></li>`).join(""),ie("#trace p").textContent="Put your finger on the yellow ring and follow the line",wn(B.coach,3),Su(e.at),Pt.build=3}var hp=96,px=i=>Pt.T.at+i/hp;function Su(i){let e=K.me,t=vt[0];e.ph=((B.style==="free"?i+.46+.5:i+Pt.T.off)%1+1)%1,e.kick=B.style==="free"||B.style==="back"?i*2:0,e.breath2=B.style==="fly"?1:0,e.breath=0,t.fade=1,t.st="swim",e.st="swim",t.fa=null,t.sy=e.style,t.frame(0,0)}var uu=new er;function dw(){let i=innerWidth,e=innerHeight,t=vt[0],n=[];ln.updateMatrixWorld();for(let a=0;a<hp;a++)Su(px(a)),t.world(Pt.T.node,uu),uu.project(ln),n.push([(uu.x*.5+.5)*i,(-uu.y*.5+.5)*e]);{let a=n.map(c=>c[0]),o=n.map(c=>c[1]);if((Ct(...a)<34||Ft(...a)>i-34||Ct(...o)<64||Ft(...o)>e-(e>i?150:78))&&Pt.m<5){let c=(Ct(...a)+Ft(...a))/2;e>i&&(Pt.dz=(Pt.dz||0)+(c-i/2)/i*.8),Pt.m*=1.07,et.snap=!0,Pt.build=2,Su(Pt.T.at);return}}Pt.pts=n,Pt.w=i,Pt.h=e;let s="M"+n.map(a=>a.map(o=>o.toFixed(1)).join(" ")).join("L")+"Z",r=ie("#trace svg");r.setAttribute("viewBox",`0 0 ${i} ${e}`),r.innerHTML=`<path d="${s}" class="a"/><path d="${s}" class="b"/><path d="" class="c"/><circle r="27" class="k"/><circle r="9" class="kk"/>`}function mx(i){Pt&&(Pt.p=[i.clientX,i.clientY],Pt.on=!0)}addEventListener("pointermove",i=>{ce==="path"&&Pt.on&&(Pt.p=[i.clientX,i.clientY])});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{Pt&&(Pt.on=!1)});function pw(i){let e=Pt;if(e.t+=i,e.build>0){e.build--,e.build||dw();return}if(!e.pts)return;if(e.w!==innerWidth||e.h!==innerHeight){et.snap=!0,e.build=2;return}let t=e.pts,n=hp,s=t[e.i%n],r=(u,d)=>Math.hypot(u[0]-d[0],u[1]-d[1]);if(e.done){if(e.i+=n*i/1.5,e.t>3.2){ie("#trace").hidden=!0,ni.hide(!1),kr({done:!0,tech:Rl(100*e.good/Ft(.1,e.n))});return}}else{let u=Ct(innerWidth,innerHeight)*.17,d=0;if(e.on&&e.p){let m=r(e.p,s),y=0,g=m;for(let p=1;p<=14;p++){let v=r(e.p,t[(e.i+p)%n]);v<g-.01&&(g=v,y=p)}g<u*1.5||m<u*1.5?(d=y,r(s,t[(e.i+6)%n])<10&&m<u*1.5&&(d=Ft(d,1)),e.n+=i,g<u*.55&&(e.good+=i)):e.i>0&&(e.n+=i*.5)}for(e.f=(e.f||0)+Ct(d,1.9*n*i/1.6);e.f>=1;)e.f-=1,e.i++;d||(e.f=0),e.i>=n*(e.laps+1)&&(e.laps++,qe.star(Ct(2,e.laps-1)),Et(e.laps>2?"BEAUTIFUL":e.laps+" OF 3","p"),e.laps>=3&&(e.done=!0,e.t=0,qe.touch()))}let a=e.i%n,o=px(a);Su(o);let c=t[a|0],l=ie("#trace svg");for(let u of[".k",".kk"]){let d=l.querySelector(u);d.setAttribute("cx",c[0]),d.setAttribute("cy",c[1])}let h=t.slice(0,(a|0)+1);l.querySelector(".c").setAttribute("d",h.length>1?"M"+h.map(u=>u.map(d=>d.toFixed(1)).join(" ")).join("L"):"");let f=e.T.parts.findIndex(u=>o>=u[0]&&o<u[1]);f!==e.part&&f>=0&&(e.i>0||e.on)&&(e.part=f,[...ie("#trace ol").children].forEach((u,d)=>u.classList.toggle("on",d===f)),ie("#trace p").textContent=e.T.parts[f][3],e.i>0&&qe.tick()),ie("#clock").textContent=Ct(3,e.laps)+"/3",ie("#place").textContent="rounds"}var gx=null;function xx(i){gx=i;let e=i.n,t=i.gasps?"air":e.early+e.wrong>=2?"early":e.late+e.good>=3?"late":"",n=B.style;ce="report",ie("#hud").hidden=!0;let s=t&&Ig[n][t],r=s?s[1]:Lg[n];s?(tt.view=Pn[n][s[0]].view,tt.slow=.5,Eu(n,s[0],null,{looks:[jt.me,jt.me]}),Za(["Not so good","no"],["Better","ok"])):(Ya(null),tt.view=0,tt.slow=.5,Or(n)),tr(`<p><b>${s?"The coach saw this:":"The coach smiles:"}</b> ${r}</p><div class="cnt"><span>${e.perfect||0} perfect</span><span>${(e.soon||0)+(e.good||0)} good</span><span>${e.late} late</span><span>${e.early+e.wrong} early</span></div><div class="ops one"><button data-r="1" class="p">See my stars</button></div>`,0,0),wn(r,3)}function mw(i){Ts(),ce="career",Nt=i,B=Ot[i],ie("#hud").hidden=!0,_u(B.style);let e=["back","breast","fly","free"],t=[...new Set(B.legs)],n=[],s=ie("#career");s.hidden=!1;let r=()=>{s.innerHTML=`<div class="box wide"><h2>${B.t}</h2><p class="ln">${B.coach}</p><div class="slots">${B.legs.map((a,o)=>`<button data-u="${o}" class="${n[o]?"on":""}"><i>${o+1}</i><b>${n[o]||"?"}</b><span>${Ks[a]}</span></button>`).join("")}</div><div class="team">${B.team.map(a=>`<button data-t="${a}" ${n.includes(a)?"disabled":""}><b>${a}</b>${t.map(o=>`<span>${Ks[o]}</span><em>${[1,2,3,4,5].map(c=>`<i class="${c<=kd[a][e.indexOf(o)]?"on":""}"></i>`).join("")}</em>`).join("")}</button>`).join("")}</div><div class="bt"><button data-a="m" class="q">Levels</button><button data-a="g" class="p" ${n.filter(Boolean).length<4?"disabled":""}>To the blocks</button></div></div>`};r(),wn(B.coach,3),s.onclick=a=>{let o=a.target.closest("button");if(!o)return;Ci(),qe.tap();let c=o.dataset;if(c.t){let l=[0,1,2,3].find(h=>!n[h]);n[l]=c.t,r()}else c.u?(n[+c.u]=void 0,r()):c.a==="m"?(s.hidden=!0,Xa()):c.a==="g"&&(s.hidden=!0,Ur(i,{order:n}))}}var Kg=[["Coral","Loves to fly",{arms:34,legs:28,head:30}],["Finn","Strong legs",{arms:27,legs:38,head:27}],["Marina","Calm and smart",{arms:30,legs:27,head:36}],["Tide","Never gives up",{arms:31,legs:31,head:31}]],wl={arms:["Arms",["ARMS","BODY"]],legs:["Legs",["LEGS","FEET"]],head:["Head and breath",["HEAD","BODY"]]},gw=i=>(i.arms+i.legs+i.head)/3,gu=i=>(.955+.0056*gw(i))*(.93+.07*i.energy/100);function nr(){Ts(),hn=null,di.hush(),ce="career",ie("#menu").hidden=!0,ie("#hud").hidden=!0,ie("#sheet").hidden=!0,ie("#eye").hidden=!0;let i=ie("#career"),e=Je.c;if(i.hidden=!1,B=Ot[0],!e){_u("free",jt.Coral),i.innerHTML=`<div class="top"><div><h1>${Mn.title}</h1><p>Choose your swimmer. You train together from the club race to the Canada Games.</p></div><div class="ics"><span id="pts" ${Nr?"":"hidden"}>${Nr}</span><button class="ic" id="mu" aria-label="Music" aria-pressed="${Je.music}">${Dr.music}</button><button class="ic" id="so" aria-label="Sound" aria-pressed="${Je.sound}">${Dr.sound}</button></div></div><div class="who">${Kg.map((o,c)=>`<button data-w="${c}" style="--k:${jt[o[0]].cap}"><b>${o[0]}</b><span>${o[1]}</span></button>`).join("")}</div>`,i.onclick=o=>{let c=o.target.closest("button");if(!c||tp(c))return;Ci(),qe.tap();let l=Kg[+c.dataset.w];Je.c={who:l[0],...l[2],energy:100,meet:0,day:0,medals:[]},Fi(),wn("You are the coach now. Train three days, then we race.",3),nr()};return}let t=Ot[Ct(e.meet,Ot.length-1)],n=e.meet>=Ot.length,s=t.v,r=gu(e)*1;_u(t.style,jt[e.who],e.day<3?qa(Object.keys(Pn[t.style])):null);let a=o=>`<div class="br"><span>${wl[o][0]}</span><i><u style="width:${e[o]}%"></u></i><b>${e[o]}</b></div>`;i.innerHTML=`<div class="top"><div><h1>${e.who}</h1><p>${n?"Canada Games champion!":`Next: ${t.t}, 50 m ${Ks[t.style]}`}</p></div><div class="ics"><span id="pts" ${Nr?"":"hidden"}>${Nr}</span><button class="ic" id="mu" aria-label="Music" aria-pressed="${Je.music}">${Dr.music}</button><button class="ic" id="so" aria-label="Sound" aria-pressed="${Je.sound}">${Dr.sound}</button></div></div><div class="desk"><div class="stats">${a("arms")}${a("legs")}${a("head")}<div class="br en"><span>Energy</span><i><u style="width:${e.energy}%"></u></i><b>${e.energy}</b></div><p>${n?"What a team you are.":r>s+.03?"She is ready to win. ".replace("She",e.who):r>s-.04?`${e.who} can do it with good coaching.`:`${e.who} needs more training.`}</p><div class="meds">${Ot.map((o,c)=>`<i class="m${e.medals[c]||0} ${c===e.meet?"now":""}" title="${o.t}">${e.medals[c]||""}</i>`).join("")}</div></div><div class="day"><h2>${n?"All done":e.day<3?`Training day ${e.day+1} of 3`:"Race day"}</h2>${n?'<button data-a="new" class="p">Train a new swimmer</button>':e.day<3?`<div class="cards">${Object.keys(wl).map(o=>`<button data-t="${o}"><b>${wl[o][0]}</b><span>up to +12, energy \u221222</span></button>`).join("")}<button data-t="rest"><b>Rest</b><span>energy +45</span></button></div>`:`<button data-a="race" class="p">Go to the ${t.t}</button>`}</div></div>`,i.onclick=o=>{let c=o.target.closest("button");if(!c||tp(c))return;Ci(),qe.tap();let l=c.dataset;l.t?yx(l.t):l.a==="race"?vx():l.a==="new"&&(Je.c=null,Fi(),nr())}}function yx(i){let e=Je.c,t=Ot[e.meet];if(i==="rest")return e.energy=Ct(100,e.energy+45),e.day++,Fi(),qe.star(1),wn("A good rest makes a swimmer stronger.",3),nr();let n=Object.keys(Pn[t.style]).filter(s=>wl[i][1].includes(Pn[t.style][s].part));ie("#career").hidden=!0,ce="eye",cn={r:0,pts:0,list:[]},Nt=e.meet,B=t,ux(t.style,qa(n.length?n:Object.keys(Pn[t.style])),{who:e.who,speed:.55,i:0,n:1,q:`What does ${e.who} do wrong?`,done(s){let r=Rl((4+s*4)*(.55+.45*e.energy/100)*(e[i]>85?.6:1));e[i]=Ct(99,e[i]+r),e.energy=Ft(5,e.energy-22),e.day++,Fi(),Cl(),ie("#eye").hidden=!0,nr(),xw(`${wl[i][0]} +${r}`)}}),fx()}var xw=i=>{let e=document.createElement("div");e.className="fly",e.textContent=i,document.body.append(e),setTimeout(()=>e.remove(),1700),qe.star(2)};function vx(){let i=Je.c,e=Ot[i.meet],t=e.v,n=["Finn","Coral","Skipper","Marina","River","Tide","Pearl","Storm"].filter(r=>r!==i.who).slice(0,5),s={type:"race",t:e.t,style:e.style,dist:50,start:"block",coach:"Watch and shout. When you see a mistake, tap the right word.",learn:"",goals:[],rivals:n.map((r,a)=>({name:r,v0:t+[0,-.03,-.07,-.12,.025][a],ai:{q:.82,tq:.75}}))};ie("#career").hidden=!0,ie("#hud").hidden=!1,ie("#hud").classList.remove("x"),Nt=i.meet,hn={next:2.6,f:null,t:0,ok:0,bad:0,boost:0,v:gu(i)},sp(Nt,{L:s,look:jt[i.who],me:{v0:gu(i),ai:{q:.8,tq:.8,kicks:3},name:i.who}}),hn.v=gu(i),ie("#lv").textContent=e.t,ie("#sprint").hidden=!0,gi="above",wn(s.coach,3),op(),yw()}var yw=()=>{tr(`<div class="ops call">${Object.keys(Na).map(i=>`<button data-call="${i}">${Na[i]}!</button>`).join("")}</div>`,0,0),ie("#eye").classList.add("c")};function vw(i){let e=hn,t=K.me,n=Pn[B.style];e.boost=Ft(0,e.boost-i),e.cheer=Ft(0,(e.cheer||0)-i*.5);let s=t.lap+1>=t.laps&&t.toWall<9;if(t.st==="swim"){if(e.f)e.t+=i,e.t>5.5&&(t.fault=null,e.f=null,e.bad++,e.next=1.8,Et("MISSED IT","l"));else if(!s&&(e.next-=i)<=0){let r=Object.keys(n).filter(a=>a!==e.last&&a!=="early");e.f=qa(r),e.last=e.f,e.t=0,t.fault=e.f,Ms(`Look! What is ${t.name} doing?`,1.6)}s&&(e.f&&(t.fault=null,e.f=null),e.e||(e.e=1,Ms("Last metres! Tap, tap, tap!",2.5)))}else t.st!=="swim"&&e.f&&(t.fault=null,e.f=null,e.next=1.5);t.v0=e.v*(e.f&&e.t>1?.9:1)*(e.boost>0?1.07:1)*(1+.08*(e.cheer||0))}function _w(i){let e=hn,t=K.me;if(!e||ce!=="swim")return;if(!e.f){Et("NOTHING TO FIX","l");return}let n=Pn[B.style][e.f];n.part===i?(e.ok++,e.boost=3.2,t.fault=null,e.f=null,e.next=2.4+ws()*1.2,Et("GOOD CALL","p"),qe.perfect(e.ok),Ms(n.fix+"!",2),wn(n.fix,3)):(e.t+=1.2,Et("LOOK AGAIN","l"),qe.miss())}function bw(i){ce="card";let e=Je.c,t=Ot[e.meet],n=i.place,s=n<=3,r=hn;if(ie("#hud").hidden=!0,ie("#eye").hidden=!0,ie("#eye").classList.remove("c"),s){let c=!e.medals[e.meet];e.medals[e.meet]=n,c&&ip.award("meet-"+(e.meet+1)),Je.stars[e.meet]=Ft(Je.stars[e.meet]||0,4-n),e.meet++}e.day=0,e.energy=Ct(100,Ft(40,e.energy+25)),Fi();let a=ie("#sheet");a.hidden=!1;let o=s?e.meet>=Ot.length?"Canada Games! From the club pool to the top, together.":"Medal! Every good call made the swimmer faster.":"No medal today. Train three more days and try again. That is what coaches do.";if(a.innerHTML=`<div class="box"><div class="st">${[0,1,2].map(c=>`<i class="${s&&c<4-n?"on":""}" style="--d:${c}"></i>`).join("")}</div><h2>${e.who}: ${["","First!","Second!","Third!","Fourth","Fifth","Sixth"][n]}</h2><div class="tm"><b>${i.time.toFixed(2)}</b><span>seconds</span></div><ul><li class="${s?"ok":""}">Finish in the top 3</li><li class="${r.ok>=3?"ok":""}">3 good calls</li><li class="${r.bad?"":"ok"}">Miss nothing</li></ul><div class="bars">${Ii("Calls",r.ok/Ft(1,r.ok+r.bad)*100,r.ok+"/"+(r.ok+r.bad))}</div><p class="ln">${o}</p><div class="bt"><button data-a="career" class="p">${s?"Next":"Back to training"}</button></div></div>`,s)for(let c=0;c<4-n;c++)setTimeout(()=>qe.star(c),350+c*300);wn(o,3)}var Jg=0,fu=0,du=0;function _x(i){requestAnimationFrame(_x);let e=Ct(.5,(i-Jg)/1e3||.016);if(Jg=i,!(document.hidden||Sl&&!window.__run)&&(cx(Ct(.05,e)),ix(),fu+=e,du++,du>=70||fu>1.6)){let t=fu/du;if(fu=du=0,t>.0265&&Ss<tx.length-1&&ce!=="load"){Ss++;try{localStorage.setItem(nx,String(Ss))}catch{}if(Mu(),Ss>2)for(let n of vt)n.b.lod(1)}}}(async()=>{try{let i=await fetch(XM+"swimmer.bin?v=3");F0(await i.arrayBuffer()),await document.fonts.load('20px "Lilita One"').catch(()=>{}),ti=gg(Ht,Li,{crowd:Jd?.7:1}),ni=ug(Ht,Li),Pi=fg(Li,Jd?800:1100),Mu(),di.theme(Mn.theme),Kd(Je.sound),di.tuneOn(Je.music),ie("#load").hidden=!0,Xa(),requestAnimationFrame(_x),window.__g={tick:cx,draw:ix,get mode(){return ce},get race(){return K},play:Ur,menu:Xa,show:lp,SH:tt,act:Wa,center:wu,setView:e=>{gi=e,Je.cam=e},get actors(){return vt},cam:ln,SV:Je,C:et,U:At,LEVELS:Ot,G:Mn,r:Ht,get L(){return B},get RL(){return mt},get E(){return cn},get TR(){return Pt},get K(){return Au},get CO(){return hn},kickTap:bu,FAULTS:Pn,choose:np,pickSide:cp,pathTo:mx,career:nr,train:yx,meet:vx,report:xx,setSplit:Ya,pair:Eu,solo:Or,puppet:Al,mk:$a,LOOKS:jt,scene:Li,place:ti}}catch(i){console.error(i),ie("#load").innerHTML="<b>One moment</b><span>The pool did not open. Tap to try again.</span>",ie("#load").onclick=()=>location.reload()}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
