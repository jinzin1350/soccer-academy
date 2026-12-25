(()=>{var gx=Object.defineProperty;var xx=(n,e)=>{for(var t in e)gx(n,t,{get:e[t],enumerable:!0})};var ud={};xx(ud,{CONTACT:()=>qh,DIVE_AT:()=>y0,KICKLEN:()=>sd,angle:()=>td,cheer:()=>hd,dive:()=>od,holdBall:()=>uS,idle:()=>_s,key:()=>xt,lerpPose:()=>fl,mix:()=>Ne,poke:()=>dS,run:()=>nd,sat:()=>Ws,slide:()=>ad,ss:()=>We,stepover:()=>cd,strideRate:()=>id,strike:()=>rd,stumble:()=>ld,throwBall:()=>fS});var $p=0,Qu=1,Zp=2;var Ur=1,Kp=2,Do=3,fr=0,sn=1,un=2,Fr=0,zo=1,zs=2,ef=3,tf=4,Jp=5;var Or=100,jp=101,Qp=102,em=103,tm=104,nm=200,im=201,sm=202,rm=203,nf=204,sf=205,om=206,am=207,lm=208,cm=209,hm=210,um=211,fm=212,dm=213,pm=214,fc=0,dc=1,pc=2,_o=3,mc=4,gc=5,xc=6,yc=7,Vc=0,mm=1,gm=2,gs=0,rf=1,of=2,af=3,lf=4,cf=5,hf=6,Za=7,Wu="attached",xm="detached",uf=300,Br=301,Uo=302,Hc=303,Wc=304,ds=1e3,fs=1001,vc=1002,Sn=1003,ym=1004;var Ka=1005;var Jn=1006,Xc=1007;var Qi=1008;var li=1009,ff=1010,df=1011,Fo=1012,qc=1013,es=1014,Si=1015,ts=1016,Yc=1017,$c=1018,Gr=1020,pf=35902,mf=35899,gf=1021,xf=1022,Fi=1023,ks=1026,Us=1027,Zc=1028,Kc=1029,dr=1030,Jc=1031;var jc=1033,Ja=33776,ja=33777,Qa=33778,el=33779,Qc=35840,eh=35841,th=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37488,ah=37489,tl=37490,lh=37491,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,yh=37817,vh=37818,_h=37819,bh=37820,Sh=37821,Mh=36492,wh=36494,Th=36495,Ah=36283,Eh=36284,nl=36285,Rh=36286;var Ra=2300,_c=2301,hc=2302,Xu=2303,qu=2400,Yu=2401,$u=2402;var vm=3200;var il=0,_m=1,Fs="",Rn="srgb",Ca="srgb-linear",Ia="linear",bt="srgb";var uc=7680;var bm=519,Sm=512,Mm=513,wm=514,yf=515,Tm=516,Am=517,vf=518,_f=519,bf=35044;var Sf="300 es",Di=2e3,bo=2001;function yx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=Pa("canvas");return n.style.display="block",n}var fp={},So=null;function La(...n){let e="THREE."+n.shift();So?So("log",e,...n):console.log(e,...n)}function Rm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Rm(n);let e="THREE."+n.shift();if(So)So("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Rm(n);let e="THREE."+n.shift();if(So)So("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ta(...n){let e=n.join(" ");e in fp||(fp[e]=!0,He(...n))}function Cm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Im={[fc]:fc,[pc]:xc,[mc]:mc,[_o]:gc,[dc]:dc,[xc]:pc,[yc]:yc,[gc]:_o},ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Aa=Math.PI/180,Mo=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Mf(n,e){return(n%e+e)%e}function _x(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function bx(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function Sx(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function Mx(n,e=1){return e-Math.abs(Mf(n,e*2)-e)}function wx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ax(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ex(n,e){return n+Math.random()*(e-n)}function Rx(n){return n*(.5-Math.random())}function Cx(n){n!==void 0&&(dp=n);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(n){return n*Aa}function Px(n){return n*Mo}function Lx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(n,e){if(e.constructor===Float32Array)return n;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Af(n,e){if(e.constructor===Float32Array)return n;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ih={DEG2RAD:Aa,RAD2DEG:Mo,generateUUID:Os,clamp:ht,euclideanModulo:Mf,mapLinear:_x,inverseLerp:bx,lerp:Ea,damp:Sx,pingpong:Mx,smoothstep:wx,smootherstep:Tx,randInt:Ax,randFloat:Ex,randFloatSpread:Rx,seededRandom:Cx,degToRad:Ix,radToDeg:Px,isPowerOfTwo:Lx,ceilPowerOfTwo:kx,floorPowerOfTwo:wf,setQuaternionFromProperEuler:Nx,normalize:Af,denormalize:Tf},Pf=class Pf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pf.prototype.isVector2=!0;var Ze=Pf,si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let S=Math.acos(g),E=Math.sin(S);p=Math.sin(p*S)/E,a=Math.sin(a*S)/E,l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+y*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lf=class Lf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lf.prototype.isVector3=!0;var z=Lf,bu=new z,pp=new si,kf=class kf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],S=s[1],E=s[4],M=s[7],R=s[2],A=s[5],x=s[8];return r[0]=o*y+a*S+l*R,r[3]=o*g+a*E+l*A,r[6]=o*p+a*M+l*x,r[1]=c*y+h*S+f*R,r[4]=c*g+h*E+f*A,r[7]=c*p+h*M+f*x,r[2]=u*y+d*S+m*R,r[5]=u*g+d*E+m*A,r[8]=u*p+d*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Su.makeScale(e,t)),this}rotate(e){return Ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return Ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kf.prototype.isMatrix3=!0;var Je=kf,Su=new Je,mp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dx(){let n={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ca]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var ct=Dx();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=Pa("canvas")),eo.width=e.width,eo.height=e.height;let s=eo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zx=0,wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Ux=0,wu=new z,Cn=class n extends ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fs,s=fs,r=Jn,o=Qi,a=Fi,l=li,c=n.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Os(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wu).x}get height(){return this.source.getSize(wu).y}get depth(){return this.source.getSize(wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=uf;Cn.DEFAULT_ANISOTROPY=1;var Nf=class Nf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(d+1)/2,R=(p+1)/2,A=(h+u)/4,x=(f+y)/4,b=(m+g)/4;return E>M&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=A/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nf.prototype.isVector4=!0;var Tt=Nf,Sc=class extends ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ka=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gc=class Gc{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fx,e,Ox)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),nr.crossVectors(i,yi),nr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),nr.crossVectors(i,yi)),nr.normalize(),Ul.crossVectors(yi,nr),s[0]=nr.x,s[4]=Ul.x,s[8]=yi.x,s[1]=nr.y,s[5]=Ul.y,s[9]=yi.y,s[2]=nr.z,s[6]=Ul.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],S=i[3],E=i[7],M=i[11],R=i[15],A=s[0],x=s[4],b=s[8],L=s[12],C=s[1],N=s[5],U=s[9],O=s[13],I=s[2],X=s[6],J=s[10],Z=s[14],re=s[3],k=s[7],B=s[11],q=s[15];return r[0]=o*A+a*C+l*I+c*re,r[4]=o*x+a*N+l*X+c*k,r[8]=o*b+a*U+l*J+c*B,r[12]=o*L+a*O+l*Z+c*q,r[1]=h*A+f*C+u*I+d*re,r[5]=h*x+f*N+u*X+d*k,r[9]=h*b+f*U+u*J+d*B,r[13]=h*L+f*O+u*Z+d*q,r[2]=m*A+y*C+g*I+p*re,r[6]=m*x+y*N+g*X+p*k,r[10]=m*b+y*U+g*J+p*B,r[14]=m*L+y*O+g*Z+p*q,r[3]=S*A+E*C+M*I+R*re,r[7]=S*x+E*N+M*X+R*k,r[11]=S*b+E*U+M*J+R*B,r[15]=S*L+E*O+M*Z+R*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],S=l*d-c*u,E=a*d-c*f,M=a*u-l*f,R=o*d-c*h,A=o*u-l*h,x=o*f-a*h;return t*(y*S-g*E+p*M)-i*(m*S-g*R+p*A)+s*(m*E-y*R+p*x)-r*(m*M-y*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],S=t*a-i*o,E=t*l-s*o,M=t*c-r*o,R=i*l-s*a,A=i*c-r*a,x=s*c-r*l,b=h*y-f*m,L=h*g-u*m,C=h*p-d*m,N=f*g-u*y,U=f*p-d*y,O=u*p-d*g,I=S*O-E*U+M*N+R*C-A*L+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/I;return e[0]=(a*O-l*U+c*N)*X,e[1]=(s*U-i*O-r*N)*X,e[2]=(y*x-g*A+p*R)*X,e[3]=(u*A-f*x-d*R)*X,e[4]=(l*C-o*O-c*L)*X,e[5]=(t*O-s*C+r*L)*X,e[6]=(g*M-m*x-p*E)*X,e[7]=(h*x-u*M+d*E)*X,e[8]=(o*U-a*C+c*b)*X,e[9]=(i*C-t*U-r*b)*X,e[10]=(m*A-y*M+p*S)*X,e[11]=(f*M-h*A-d*S)*X,e[12]=(a*L-o*N-l*b)*X,e[13]=(t*N-i*L+s*b)*X,e[14]=(y*E-m*R-g*S)*X,e[15]=(h*R-f*E+u*S)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,y=o*h,g=o*f,p=a*f,S=l*c,E=l*h,M=l*f,R=i.x,A=i.y,x=i.z;return s[0]=(1-(y+p))*R,s[1]=(d+M)*R,s[2]=(m-E)*R,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(u+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(m+E)*x,s[9]=(g-S)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=to.set(s[0],s[1],s[2]).length(),a=to.set(s[4],s[5],s[6]).length(),l=to.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qi.copy(this);let c=1/o,h=1/a,f=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,t.setFromRotationMatrix(qi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===bo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Di,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Di)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===bo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Gc.prototype.isMatrix4=!0;var et=Gc,to=new z,qi=new et,Fx=new z(0,0,0),Ox=new z(1,1,1),nr=new z,Ul=new z,yi=new z,xp=new et,yp=new si,Ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yp.setFromEuler(this),this.setFromQuaternion(yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bx=0,vp=new z,no=new si,As=new et,Fl=new z,ma=new z,Gx=new z,Vx=new si,_p=new z(1,0,0),bp=new z(0,1,0),Sp=new z(0,0,1),Mp={type:"added"},Hx={type:"removed"},io={type:"childadded",child:null},Tu={type:"childremoved",child:null},Kt=class n extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Ui,i=new si,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(_p,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_p,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fl.copy(e):Fl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(ma,Fl,this.up):As.lookAt(Fl,ma,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),no.setFromRotationMatrix(As),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mp),io.child=e,this.dispatchEvent(io),io.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),Tu.child=e,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mp),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new z(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Mf(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Au(o,r,e+1/3),this.g=Au(o,r,e),this.b=Au(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=Pm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ct.workingToColorSpace(Bn.copy(this),e),Math.round(ht(Bn.r*255,0,255))*65536+Math.round(ht(Bn.g*255,0,255))*256+Math.round(ht(Bn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Rn){ct.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Ol);let i=Ea(ir.h,Ol.h,t),s=Ea(ir.s,Ol.s,t),r=Ea(ir.l,Ol.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ce;Ce.NAMES=Pm;var Lr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=new z,Es=new z,Eu=new z,Rs=new z,so=new z,ro=new z,wp=new z,Ru=new z,Cu=new z,Iu=new z,Pu=new Tt,Lu=new Tt,ku=new Tt,Ps=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yi.subVectors(e,t),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yi.subVectors(s,t),Es.subVectors(i,t),Eu.subVectors(e,t);let o=Yi.dot(Yi),a=Yi.dot(Es),l=Yi.dot(Eu),c=Es.dot(Es),h=Es.dot(Eu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),ku.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(ku,r.z),o}static isFrontFacing(e,t,i,s){return Yi.subVectors(i,t),Es.subVectors(e,t),Yi.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Yi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;so.subVectors(s,i),ro.subVectors(r,i),Ru.subVectors(e,i);let l=so.dot(Ru),c=ro.dot(Ru);if(l<=0&&c<=0)return t.copy(i);Cu.subVectors(e,s);let h=so.dot(Cu),f=ro.dot(Cu);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(so,o);Iu.subVectors(e,r);let d=so.dot(Iu),m=ro.dot(Iu);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ro,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return wp.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(wp,a);let p=1/(g+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(so,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$i):$i.fromBufferAttribute(r,o),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Gl.subVectors(this.max,ga),oo.subVectors(e.a,ga),ao.subVectors(e.b,ga),lo.subVectors(e.c,ga),sr.subVectors(ao,oo),rr.subVectors(lo,ao),Rr.subVectors(oo,lo);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Rr.z,Rr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Rr.z,0,-Rr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Rr.y,Rr.x,0];return!Nu(t,oo,ao,lo,Gl)||(t=[1,0,0,0,1,0,0,0,1],!Nu(t,oo,ao,lo,Gl))?!1:(Vl.crossVectors(sr,rr),t=[Vl.x,Vl.y,Vl.z],Nu(t,oo,ao,lo,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new z,new z,new z,new z,new z,new z,new z,new z],$i=new z,Bl=new Ki,oo=new z,ao=new z,lo=new z,sr=new z,rr=new z,Rr=new z,ga=new z,Gl=new z,Vl=new z,Cr=new z;function Nu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cr.fromArray(n,r);let a=s.x*Math.abs(Cr.x)+s.y*Math.abs(Cr.y)+s.z*Math.abs(Cr.z),l=e.dot(Cr),c=t.dot(Cr),h=i.dot(Cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new z,Hl=new Ze,Xx=0,st=class extends ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var Da=class extends st{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var za=class extends st{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends st{constructor(e,t,i){super(new Float32Array(e),t,i)}},qx=new Ki,xa=new z,Du=new z,ri=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Du)),this.expandByPoint(xa.copy(e.center).sub(Du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yx=0,Ni=new et,zu=new Kt,co=new z,vi=new Ki,ya=new Ki,bn=new z,Ct=class n extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yx(e)?za:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(vi.min,ya.min),vi.expandByPoint(bn),bn.addVectors(vi.max,ya.max),vi.expandByPoint(bn)):(vi.expandByPoint(ya.min),vi.expandByPoint(ya.max))}vi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(e,c),bn.add(co)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new st(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new z,l[L]=new z;let h=new z,f=new z,u=new z,d=new Ze,m=new Ze,y=new Ze,g=new z,p=new z;function S(L,C,N){c[L]=c[C]=c[N]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let U=1/(m.x*y.y-y.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(U),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(U),a[L].add(g),a[C].add(g),a[N].add(g),l[L].add(p),l[C].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,C=E.length;L<C;++L){let N=E[L],U=N.start,O=N.count;for(let I=U,X=U+O;I<X;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new z,R=new z,A=new z,x=new z;function b(L){A.fromBufferAttribute(s,L),x.copy(A);let C=a[L];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),R.crossVectors(x,C);let U=R.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new st(u,h,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bf,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Os()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new z,ar=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Ch(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.data.array)}},Uu=new z,$x=new z,Zx=new Je,Zi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uu.subVectors(i,t).cross($x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zx.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kx=0,Ji=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=zo,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nr=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ho,va=new z,uo=new z,fo=new z,po=new Ze,_a=new Ze,Lm=new et,Wl=new z,ba=new z,Xl=new z,Ap=new Ze,Fu=new Ze,Ep=new Ze,Eo=class extends Kt{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new kr(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new ar(i,3,0,!1)),ho.setAttribute("uv",new ar(i,2,3,!1))}this.geometry=ho,this.material=e,this.center=new Ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),Lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ql(Wl.set(-.5,-.5,0),fo,o,uo,s,r),ql(ba.set(.5,-.5,0),fo,o,uo,s,r),ql(Xl.set(.5,.5,0),fo,o,uo,s,r),Ap.set(0,0),Fu.set(1,0),Ep.set(1,1);let a=e.ray.intersectTriangle(Wl,ba,Xl,!1,va);if(a===null&&(ql(ba.set(-.5,.5,0),fo,o,uo,s,r),Fu.set(0,1),a=e.ray.intersectTriangle(Wl,Xl,ba,!1,va),a===null))return;let l=e.ray.origin.distanceTo(va);l<e.near||l>e.far||t.push({distance:l,point:va.clone(),uv:Ps.getInterpolation(va,Wl,ba,Xl,Ap,Fu,Ep,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ql(n,e,t,i,s,r){po.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*po.x-s*po.y,_a.y=s*po.x+r*po.y):_a.copy(po),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Lm)}var Is=new z,Ou=new z,Yl=new z,$l=new z,Ro=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ou.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),$l.copy(this.origin).sub(Ou);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=$l.dot(this.direction),l=-$l.dot(Yl),c=$l.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ou).addScaledVector(Yl,u),d}intersectSphere(e,t){if(e.radius<0)return null;Is.subVectors(e.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,S=i.y-o.y,E=i.z-o.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),x,b,L,C,N,U,O,I,X,J,Z,re;if(M>=R&&M>=A?(L=l,U=f,X=m,re=p,l>=0?(x=c,b=h,C=u,N=d,O=y,I=g,J=S,Z=E):(x=h,b=c,C=d,N=u,O=g,I=y,J=E,Z=S)):R>=A?(L=c,U=u,X=y,re=S,c>=0?(x=h,b=l,C=d,N=f,O=g,I=m,J=E,Z=p):(x=l,b=h,C=f,N=d,O=m,I=g,J=p,Z=E)):(L=h,U=d,X=g,re=E,h>=0?(x=l,b=c,C=f,N=u,O=m,I=y,J=p,Z=S):(x=c,b=l,C=u,N=f,O=y,I=m,J=S,Z=p)),L===0)return null;let k=x/L,B=b/L,q=1/L,se=C-k*U,Re=N-B*U,Y=O-k*X,oe=I-B*X,be=J-k*re,Ie=Z-B*re,Te=be*oe-Ie*Y,Ye=se*Ie-Re*be,zt=Y*Re-oe*se;if(s){if(Te<0||Ye<0||zt<0)return null}else if((Te<0||Ye<0||zt<0)&&(Te>0||Ye>0||zt>0))return null;let Fe=Te+Ye+zt;if(Fe===0)return null;let ft=q*(Te*U+Ye*X+zt*re);return(Fe>0?ft<0:ft>0)?null:this.at(ft/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rp=new et,Ir=new Ro,Zl=new ri,Cp=new z,Kl=new z,Jl=new z,jl=new z,Bu=new z,Ql=new z,Ip=new z,ec=new z,vt=class extends Kt{constructor(e=new Ct,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Bu.fromBufferAttribute(f,e),o?Ql.addScaledVector(Bu,h):Ql.addScaledVector(Bu.sub(t),h))}t.add(Ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(Zl.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Zl,Cp)===null||Ir.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=S,R=E;M<R;M+=3){let A=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=tc(this,p,e,i,c,h,f,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let S=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=tc(this,o,e,i,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=S,R=E;M<R;M+=3){let A=M,x=M+1,b=M+2;s=tc(this,p,e,i,c,h,f,A,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let S=g,E=g+1,M=g+2;s=tc(this,o,e,i,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Jx(n,e,t,i,s,r,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===fr,a),l===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ec);return c<t.near||c>t.far?null:{distance:c,point:ec.clone(),object:n}}function tc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Kl),n.getVertexPosition(l,Jl),n.getVertexPosition(c,jl);let h=Jx(n,e,t,i,Kl,Jl,jl,Ip);if(h){let f=new z;Ps.getBarycoord(Ip,Kl,Jl,jl,f),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,l,c,f,new Ze)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,l,c,f,new Ze)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ps.getNormal(Kl,Jl,jl,u.normal),h.face=u,h.barycoord=f}return h}var Sa=new Tt,Pp=new Tt,Lp=new Tt,jx=new Tt,kp=new et,nc=new z,Gu=new ri,Np=new et,Vu=new Ro,Ua=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ki),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gu.copy(this.boundingSphere),Gu.applyMatrix4(s),e.ray.intersectsSphere(Gu)!==!1&&(Np.copy(s).invert(),Vu.copy(e.ray).applyMatrix4(Np),!(this.boundingBox!==null&&Vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Pp.fromBufferAttribute(s.attributes.skinIndex,e),Lp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sa.copy(t),t.set(0,0,0,0)):(Sa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);kp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(jx.copy(Sa).applyMatrix4(kp),o)}}return t.isVector4&&(t.w=Sa.w),t.applyMatrix4(this.bindMatrixInverse)}},Co=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Io=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Sn,h=Sn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dp=new et,Qx=new et,Fa=class n{constructor(e=[],t=[]){this.uuid=Os(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Qx;Dp.multiplyMatrices(a,t[r]),Dp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Io(t,e,e,Fi,Si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(He("Skeleton: No bone found with UUID:",r),o=new Co),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},oi=class extends st{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new et,zp=new et,ic=[],Up=new Ki,ey=new et,Ma=new vt,wa=new ri,Oa=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ey)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Up.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),wa.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),zp.multiplyMatrices(i,mo),Ma.matrixWorld=zp,Ma.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=r,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,Zc,Si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new ri,ty=new Ze(.5,.5),sc=new z,lr=class{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],S=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,p-m,R-S).normalize(),s[1].setComponents(c+o,d+h,p+m,R+S).normalize(),s[2].setComponents(c+a,d+f,p+y,R+E).normalize(),s[3].setComponents(c-a,d-f,p-y,R-E).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,p-g,R-M).normalize();else if(s[4].setComponents(c-l,d-u,p-g,R-M).normalize(),t===Di)s[5].setComponents(c+l,d+u,p+g,R+M).normalize();else if(t===bo)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=ty.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new et,wc=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new lr),i[s].setFromProjectionMatrix(Fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new lr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Tc=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Op=new et,Zu=new Ro,rc=new ri,oc=new z,Ba=class extends Kt{constructor(e=new Ct,t=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;Op.copy(s).invert(),Zu.copy(e.ray).applyMatrix4(Op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,y=d;m<y;m++){let g=c.getX(m);oc.fromBufferAttribute(f,g),Bp(oc,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,y=d;m<y;m++)oc.fromBufferAttribute(f,m),Bp(oc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bp(n,e,t,i,s,r,o){let a=Zu.distanceSqToPoint(n);if(a<t){let l=new z;Zu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ga=class extends Cn{constructor(e=[],t=Br,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends Cn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends Cn{constructor(e,t,i=es,s,r,o,a=Sn,l=Sn,c,h=ks,f=1){if(h!==ks&&h!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Va=class extends Ds{constructor(e,t=es,i=Br,s,r,o=Sn,a=Sn,l,c=ks){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function m(y,g,p,S,E,M,R,A,x,b,L){let C=M/x,N=R/b,U=M/2,O=R/2,I=A/2,X=x+1,J=b+1,Z=0,re=0,k=new z;for(let B=0;B<J;B++){let q=B*N-O;for(let se=0;se<X;se++){let Re=se*C-U;k[y]=Re*S,k[g]=q*E,k[p]=I,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[p]=A>0?1:-1,h.push(k.x,k.y,k.z),f.push(se/x),f.push(1-B/b),Z+=1}}for(let B=0;B<b;B++)for(let q=0;q<x;q++){let se=u+q+X*B,Re=u+q+X*(B+1),Y=u+(q+1)+X*(B+1),oe=u+(q+1)+X*B;l.push(se,Re,oe),l.push(Re,Y,oe),re+=6}a.addGroup(d,re,L),d+=re,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Po=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],g=i/2,p=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(d,2));function S(){let M=new z,R=new z,A=0,x=(t-e)/i;for(let b=0;b<=r;b++){let L=[],C=b/r,N=C*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,I=O*l+a,X=Math.sin(I),J=Math.cos(I);R.x=N*X,R.y=-C*i+g,R.z=N*J,f.push(R.x,R.y,R.z),M.set(X,x,J).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-C),L.push(m++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let C=y[L][b],N=y[L+1][b],U=y[L+1][b+1],O=y[L][b+1];(e>0||L!==0)&&(h.push(C,N,O),A+=3),(t>0||L!==r-1)&&(h.push(N,U,O),A+=3)}c.addGroup(p,A,0),p+=A}function E(M){let R=m,A=new Ze,x=new z,b=0,L=M===!0?e:t,C=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*C,0),u.push(0,C,0),d.push(.5,.5),m++;let N=m;for(let U=0;U<=s;U++){let I=U/s*l+a,X=Math.cos(I),J=Math.sin(I);x.x=L*J,x.y=g*C,x.z=L*X,f.push(x.x,x.y,x.z),u.push(0,C,0),A.x=X*.5+.5,A.y=J*.5*C+.5,d.push(A.x,A.y),m++}for(let U=0;U<s;U++){let O=R+U,I=N+U;M===!0?h.push(I,I+1,O):h.push(I+1,I,O),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let S=p*u-o;for(let E=0;E<c;E++){let M=E*f-r;m.push(M,-S,0),y.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let E=S+c*p,M=S+c*(p+1),R=S+1+c*(p+1),A=S+1+c*p;d.push(E,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new z,m=new Ze;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let p=0;p<i;p++){let S=p+g,E=S,M=S+i+1,R=S+i+2,A=S+1;a.push(E,M,A),a.push(M,R,A)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ji=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let S=[],E=p/i,M=o+E*a,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R),x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let L=b/t,C=s+L*r;f.x=-A*Math.cos(C),f.y=R,f.z=A*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(L+x,1-E),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let E=h[p][S+1],M=h[p][S],R=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&d.push(E,M,A),(p!==i-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(y,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gp(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let s in i)e[s]=i[s]}return e}function Gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ny(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ef(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var km={clone:Vr,merge:Hn},iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iy,this.fragmentShader=sy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=ny(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ms=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dr=class extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ec=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function go(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ac(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cc=class extends cr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yu:r=e,a=2*t-i;break;case $u:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yu:o=e,l=2*i-t;break;case $u:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,S=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,E=(-1-d)*g+(1.5+d)*y+.5*m,M=d*g-d*y;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+S*o[c+R]+E*o[l+R]+M*o[f+R];return r}},Ic=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Pc=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lc=class extends cr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],p=d*u+m*2,S=f[p],E=f[p+1],M=e*u+m*2,R=h[M],A=h[M+1],x=oy(i,t,S,R,s);r[m]=Nm(x,y,E,A,g)}return r}};function Nm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ry(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function oy(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Nm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=ry(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ac(e.settings)&&(i.settings={inTangents:go(e.settings.inTangents,Array),outTangents:go(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case Xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ac(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ac(this.settings)&&(Hp(this.settings.inTangents,e),Hp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Hp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=_c;var hr=class extends bi{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ra;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="color";var Nc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Nc.prototype.ValueTypeName="number";var Dc=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends bi{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ra;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dm=new Uc,Fc=class{constructor(e){this.manager=e!==void 0?e:Dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ko=class extends Xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hu=new et,Wp=new z,Xp=new z,Oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wp),Xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lc=new z,cc=new si,us=new z,qa=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,cc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,us.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(lc,cc,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new z,qp=new Ze,Yp=new Ze,Kn=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,qp,Yp),t.subVectors(Yp,qp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ya=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ku=class extends Oc{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ku}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $a=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xo=-90,yo=1,No=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(xo,yo,e,t);s.layers=this.layers,this.add(s);let r=new Kn(xo,yo,e,t);r.layers=this.layers,this.add(r);let o=new Kn(xo,yo,e,t);o.layers=this.layers,this.add(o);let a=new Kn(xo,yo,e,t);a.layers=this.layers,this.add(a);let l=new Kn(xo,yo,e,t);l.layers=this.layers,this.add(l);let c=new Kn(xo,yo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Bc=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rf="\\[\\]\\.:\\/",ay=new RegExp("["+Rf+"]","g"),Cf="[^"+Rf+"]",ly="[^"+Rf.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Cf),hy=/(WCOD+)?/.source.replace("WCOD",ly),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),dy=new RegExp("^"+cy+hy+uy+fy+"$"),py=["material","materials","bones","map"],Ju=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(e){let t=dy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);py.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ju;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var Df=class Df{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Df.prototype.isMatrix2=!0;var ju=Df;function If(n,e,t,i){let s=my(i);switch(t){case gf:return n*e;case Zc:return n*e/s.components*s.byteLength;case Kc:return n*e/s.components*s.byteLength;case dr:return n*e*2/s.components*s.byteLength;case Jc:return n*e*2/s.components*s.byteLength;case xf:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case jc:return n*e*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:case nh:return Math.max(n,16)*Math.max(e,8)/4;case Qc:case th:return Math.max(n,8)*Math.max(e,8)/2;case ih:case sh:case oh:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rh:case tl:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mh:case wh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nl:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function my(n){switch(n){case li:case ff:return{byteLength:1,components:1};case Fo:case df:case ts:return{byteLength:2,components:1};case Yc:case $c:return{byteLength:2,components:4};case es:case qc:case Si:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function i0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sy(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var My=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wy=`#ifdef USE_ALPHAHASH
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
#endif`,Ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cy=`#ifdef USE_AOMAP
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
#endif`,Iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Py=`#ifdef USE_BATCHING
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
#endif`,Ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Uy=`#ifdef USE_BUMPMAP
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qy=`#define PI 3.141592653589793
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
} // validated`,Yy=`vec3 transformedNormal = objectNormal;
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
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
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
#endif`,_v=`uniform sampler2D dfgLUT;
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
}`,bv=`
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lv=`#if defined( USE_POINTS_UV )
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
#endif`,kv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:My,alphahash_pars_fragment:wy,alphamap_fragment:Ty,alphamap_pars_fragment:Ay,alphatest_fragment:Ey,alphatest_pars_fragment:Ry,aomap_fragment:Cy,aomap_pars_fragment:Iy,batching_pars_vertex:Py,batching_vertex:Ly,begin_vertex:ky,beginnormal_vertex:Ny,bsdfs:Dy,iridescence_fragment:zy,bumpmap_pars_fragment:Uy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:Oy,clipping_planes_pars_vertex:By,clipping_planes_vertex:Gy,color_fragment:Vy,color_pars_fragment:Hy,color_pars_vertex:Wy,color_vertex:Xy,common:qy,defaultnormal_vertex:Yy,displacementmap_pars_vertex:$y,displacementmap_vertex:Zy,emissivemap_fragment:Ky,emissivemap_pars_fragment:Jy,colorspace_fragment:jy,colorspace_pars_fragment:Qy,envmap_fragment:ev,envmap_common_pars_fragment:tv,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:ov,fog_fragment:av,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:fv,lights_pars_begin:dv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:xv,lights_phong_pars_fragment:yv,lights_physical_fragment:vv,lights_physical_pars_fragment:_v,lights_fragment_begin:bv,lights_fragment_maps:Sv,lights_fragment_end:Mv,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Ev,logdepthbuf_vertex:Rv,map_fragment:Cv,map_pars_fragment:Iv,map_particle_fragment:Pv,map_particle_pars_fragment:Lv,metalnessmap_fragment:kv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Dv,morphcolor_vertex:zv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Fv,morphtarget_vertex:Ov,normal_fragment_begin:Bv,normal_fragment_maps:Gv,normal_pars_fragment:Vv,normal_pars_vertex:Hv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:Zv,opaque_fragment:Kv,packing:Jv,premultiplied_alpha_fragment:jv,project_vertex:Qv,dithering_fragment:e1,dithering_pars_fragment:t1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:o1,shadowmask_pars_fragment:a1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:y1,uv_pars_vertex:v1,uv_vertex:_1,worldpos_vertex:b1,background_vert:S1,background_frag:M1,backgroundCube_vert:w1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:E1,depth_vert:R1,depth_frag:C1,distance_vert:I1,distance_frag:P1,equirect_vert:L1,equirect_frag:k1,linedashed_vert:N1,linedashed_frag:D1,meshbasic_vert:z1,meshbasic_frag:U1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:B1,meshmatcap_frag:G1,meshnormal_vert:V1,meshnormal_frag:H1,meshphong_vert:W1,meshphong_frag:X1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:$1,meshtoon_frag:Z1,points_vert:K1,points_frag:J1,shadow_vert:j1,shadow_frag:Q1,sprite_vert:e_,sprite_frag:t_},we={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ys={basic:{uniforms:Hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ce(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Hn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Hn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Hn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Hn([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Hn([we.lights,we.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ys.physical={uniforms:Hn([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ph={r:0,b:0,g:0},n_=new et,s0=new Je;s0.set(-1,0,0,0,1,0,0,0,1);function i_(n,e,t,i,s,r){let o=new Ce(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let M=S.backgroundBlurriness>0;E=e.get(E,M)}return E}function m(S){let E=!1,M=d(S);M===null?g(o,a):M&&M.isColor&&(g(M,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,E){let M=d(E);M&&M.isCubeTexture?(c===void 0&&(c=new vt(new Vn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Vr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s0),c.material.toneMapped=ct.getTransfer(M.colorSpace)!==bt,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new hn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Vr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,E){S.getRGB(Ph,Ef(n)),t.buffers.color.setClear(Ph.r,Ph.g,Ph.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,g(o,a)},render:m,addToRenderList:y,dispose:p}}function s_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(N,U,O,I,X){let J=!1,Z=f(N,I,O,U);r!==Z&&(r=Z,c(r.object)),J=d(N,I,O,X),J&&m(N,I,O,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,M(N,U,O,I),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,U,O,I){let X=I.wireframe===!0,J=i[U.id];J===void 0&&(J={},i[U.id]=J);let Z=N.isInstancedMesh===!0?N.id:0,re=J[Z];re===void 0&&(re={},J[Z]=re);let k=re[O.id];k===void 0&&(k={},re[O.id]=k);let B=k[X];return B===void 0&&(B=u(l()),k[X]=B),B}function u(N){let U=[],O=[],I=[];for(let X=0;X<t;X++)U[X]=0,O[X]=0,I[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,U,O,I){let X=r.attributes,J=U.attributes,Z=0,re=O.getAttributes();for(let k in re)if(re[k].location>=0){let q=X[k],se=J[k];if(se===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;Z++}return r.attributesNum!==Z||r.index!==I}function m(N,U,O,I){let X={},J=U.attributes,Z=0,re=O.getAttributes();for(let k in re)if(re[k].location>=0){let q=J[k];q===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),X[k]=se,Z++}r.attributes=X,r.attributesNum=Z,r.index=I}function y(){let N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function g(N){p(N,0)}function p(N,U){let O=r.newAttributes,I=r.enabledAttributes,X=r.attributeDivisors;O[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),X[N]!==U&&(n.vertexAttribDivisor(N,U),X[N]=U)}function S(){let N=r.newAttributes,U=r.enabledAttributes;for(let O=0,I=U.length;O<I;O++)U[O]!==N[O]&&(n.disableVertexAttribArray(O),U[O]=0)}function E(N,U,O,I,X,J,Z){Z===!0?n.vertexAttribIPointer(N,U,O,X,J):n.vertexAttribPointer(N,U,O,I,X,J)}function M(N,U,O,I){y();let X=I.attributes,J=O.getAttributes(),Z=U.defaultAttributeValues;for(let re in J){let k=J[re];if(k.location>=0){let B=X[re];if(B===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let q=B.normalized,se=B.itemSize,Re=e.get(B);if(Re===void 0)continue;let Y=Re.buffer,oe=Re.type,be=Re.bytesPerElement,Ie=oe===n.INT||oe===n.UNSIGNED_INT||B.gpuType===qc;if(B.isInterleavedBufferAttribute){let Te=B.data,Ye=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,zt=B.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Fe=0;Fe<k.locationSize;Fe++)p(k.location+Fe,Te.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Fe=0;Fe<k.locationSize;Fe++)g(k.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Fe=0;Fe<k.locationSize;Fe++)E(k.location+Fe,se/k.locationSize,oe,q,Ye*be,(zt+se/k.locationSize*Fe)*be,Ie)}else{if(B.isInstancedBufferAttribute){for(let Te=0;Te<k.locationSize;Te++)p(k.location+Te,B.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Te=0;Te<k.locationSize;Te++)g(k.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Te=0;Te<k.locationSize;Te++)E(k.location+Te,se/k.locationSize,oe,q,se*be,se/k.locationSize*Te*be,Ie)}}else if(Z!==void 0){let q=Z[re];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(k.location,q);break;case 3:n.vertexAttrib3fv(k.location,q);break;case 4:n.vertexAttrib4fv(k.location,q);break;default:n.vertexAttrib1fv(k.location,q)}}}}S()}function R(){L();for(let N in i){let U=i[N];for(let O in U){let I=U[O];for(let X in I){let J=I[X];for(let Z in J)h(J[Z].object),delete J[Z];delete I[X]}}delete i[N]}}function A(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let O in U){let I=U[O];for(let X in I){let J=I[X];for(let Z in J)h(J[Z].object),delete J[Z];delete I[X]}}delete i[N.id]}function x(N){for(let U in i){let O=i[U];for(let I in O){let X=O[I];if(X[N.id]===void 0)continue;let J=X[N.id];for(let Z in J)h(J[Z].object),delete J[Z];delete X[N.id]}}}function b(N){for(let U in i){let O=i[U],I=N.isInstancedMesh===!0?N.id:0,X=O[I];if(X!==void 0){for(let J in X){let Z=X[J];for(let re in Z)h(Z[re].object),delete Z[re];delete X[J]}delete O[I],Object.keys(O).length===0&&delete i[U]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function r_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function o_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==li&&x!==Si&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:A}}function a_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Zi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,E=S*4,M=p.clippingState||null;l.value=M,M=h(m,u,E,d);for(let R=0;R!==E;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,M=d;E!==y;++E,M+=4)o.copy(f[E]).applyMatrix4(S,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ol=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ga(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Fr});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Jn),new No(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},zm=256,l_=3,c_=20,r0=256,o0=16,h_=3,u_=new z,f_=new Ce,Bo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new vt(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=u_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(f_));let g=new No(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zm,wf(e))}_fromTexture(e,t){e.mapping===Br||e.mapping===Uo?this._setSize(e.image.length===0?zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Um(e,!1,!1),i=Math.log2(e)-l_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Um(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Br||e.mapping===Uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=p_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/o0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-h_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(r0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Um(n,e,t){return new ol(n,{minFilter:Qi,generateMipmaps:e,type:ts,colorSpace:Ca,depthBuffer:t})}function al(n,e,t){return new Mn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:sn,blending:Fr,depthTest:!1,depthWrite:!1})}function d_(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r0}u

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
	`)}function p_(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o0}},`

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
	`)}function m_(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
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
	`)}function Fm(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Om(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Hc||d===Wc)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new ol(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Hc||d===Wc,y=d===Br||d===Uo;if(m||y){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Bo(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return m&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new Bo(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Hc?u.mapping=Br:d===Wc&&(u.mapping=Uo),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function x_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ta("WebGLRenderer: "+i+" extension not supported."),s}}}function y_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let S=y!==null?y.array.length:g.array.length/3-1,E=g.count>=65535?za:Da,M=new E(Math.ceil(S/3)*6,1),R=M.array;if(y!==null){let x=y.array;p=y.version;for(let b=0,L=0;b<S;b+=3){let C=x[b+0],N=x[b+1],U=x[b+2];R[L++]=C,R[L++]=N,R[L++]=N,R[L++]=U,R[L++]=U,R[L++]=C}}else{p=g.version;for(let x=0,b=0;x<S;x+=3){let L=x+0,C=x+1,N=x+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=N,R[b++]=N,R[b++]=L}}M.version=p;let A=r.get(m);A&&e.remove(A),r.set(m,M)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function v_(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function __(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function b_(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*R*4*f),x=new ka(A,M,R,f);x.type=Si,x.needsUpdate=!0;let b=E*4;for(let C=0;C<f;C++){let N=g[C],U=p[C],O=S[C],I=M*R*4*C;for(let X=0;X<N.count;X++){let J=X*b;d===!0&&(s.fromBufferAttribute(N,X),A[I+J+0]=s.x,A[I+J+1]=s.y,A[I+J+2]=s.z,A[I+J+3]=0),m===!0&&(s.fromBufferAttribute(U,X),A[I+J+4]=s.x,A[I+J+5]=s.y,A[I+J+6]=s.z,A[I+J+7]=0),y===!0&&(s.fromBufferAttribute(O,X),A[I+J+8]=s.x,A[I+J+9]=s.y,A[I+J+10]=s.z,A[I+J+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Ze(M,R)},i.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function S_(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[hf]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function w_(n,e,t,i,s,r){let o=new _i(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let f=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),d=new Ya(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,S=null,E=[],M=!1;this.setSize=function(R,A){o.setSize(R,A),a!==null&&a.setSize(R,A),l!==null&&l.setSize(R,A);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;let A=o.width,x=o.height;E.length>0&&a===null&&(a=new _i(A,x,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new _i(A,x,{type:ts,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ds(A,x),r===!0&&(c.format=Us,c.type=Gr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<E.length;L++){let C=E[L];C.setSize&&C.setSize(A,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,A){if(g||R.toneMapping===gs&&E.length===0)return!1;if(S=A,A!==null){let x=A.width,b=A.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&R.setRenderTarget(o),p=R.toneMapping,R.toneMapping=gs,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=p,g=!0;let x=o,b=a;for(let L=0;L<E.length;L++){let C=E[L];C.enabled!==!1&&(C.render(R,b,x,A),C.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(m!==R.outputColorSpace||y!==R.toneMapping){m=R.outputColorSpace,y=R.toneMapping,f.defines={},ct.getTransfer(m)===bt&&(f.defines.SRGB_TRANSFER="");let L=M_[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(S),R.render(u,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var a0=new Cn,l0=new Ds(1,1),c0=new Va(1),h0=new ka,u0=new Mc,f0=new Ga,Bm=[],Gm=[],Vm=new Float32Array(16),Hm=new Float32Array(9),Wm=new Float32Array(4);function Go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bm[s];if(r===void 0&&(r=new Float32Array(s),Bm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nh(n,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Wm.set(i),n.uniformMatrix2fv(this.addr,!1,Wm),dn(t,i)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Hm.set(i),n.uniformMatrix3fv(this.addr,!1,Hm),dn(t,i)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Vm.set(i),n.uniformMatrix4fv(this.addr,!1,Vm),dn(t,i)}}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Dh(n){return n.version===0&&(n.compareFunction=_f,n.needsUpdate=!0),n}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dh(l0):r=a0,t.setTexture2D(e||r,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||u0,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dh(c0):r=f0,t.setTextureCube(e||r,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||h0,s)}function W_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return k_;case 35668:case 35672:return N_;case 35669:case 35673:return D_;case 5125:return z_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return H_}}function X_(n,e){n.uniform1fv(this.addr,e)}function q_(n,e){let t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function Y_(n,e){let t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function Z_(n,e){let t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K_(n,e){let t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J_(n,e){let t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j_(n,e){n.uniform1iv(this.addr,e)}function Q_(n,e){n.uniform2iv(this.addr,e)}function eb(n,e){n.uniform3iv(this.addr,e)}function tb(n,e){n.uniform4iv(this.addr,e)}function nb(n,e){n.uniform1uiv(this.addr,e)}function ib(n,e){n.uniform2uiv(this.addr,e)}function sb(n,e){n.uniform3uiv(this.addr,e)}function rb(n,e){n.uniform4uiv(this.addr,e)}function ob(n,e,t){let i=this.cache,s=e.length,r=Nh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dh(l0):o=a0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ab(n,e,t){let i=this.cache,s=e.length,r=Nh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||u0,r[o])}function lb(n,e,t){let i=this.cache,s=e.length,r=Nh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Dh(c0):o=f0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function cb(n,e,t){let i=this.cache,s=e.length,r=Nh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||h0,r[o])}function hb(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return K_;case 35676:return J_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}var Ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}},Bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function Xm(n,e){n.seq.push(e),n.map[e.id]=e}function ub(n,e,t){let i=n.name,s=i.length;for(zf.lastIndex=0;;){let r=zf.exec(i),o=zf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xm(t,c===void 0?new Ff(a,n,e):new Of(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Bf(a),Xm(t,f)),t=f}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ub(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function qm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fb=37297,db=0;function pb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ym=new Je;function mb(n){ct._getMatrix(Ym,ct.workingColorSpace,n);let e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $m(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pb(n.getShaderSource(e),a)}else return r}function gb(n,e){let t=mb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xb={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[hf]:"AgX",[Za]:"Neutral",[cf]:"Custom"};function yb(n,e){let t=xb[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lh=new z;function vb(){ct.getLuminanceCoefficients(Lh);let n=Lh.x.toFixed(4),e=Lh.y.toFixed(4),t=Lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function bb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function rl(n){return n!==""}function Zm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Km(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(Mb,wb)}function wb(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gf(t)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(n){return n.replace(Tb,Ab)}function Ab(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Eb={[Ur]:"SHADOWMAP_TYPE_PCF",[Do]:"SHADOWMAP_TYPE_VSM"};function Rb(n){return Eb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cb={[Uo]:"ENVMAP_MODE_REFRACTION"};function Ib(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function Lb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[n.combine]||"ENVMAP_BLENDING_NONE"}function kb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ib(t),f=Lb(t),u=_b(t),d=bb(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rl).join(`
`),g.length>0&&(g+=`
`)):(y=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),g=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?rt.tonemapping_pars_fragment:"",t.toneMapping!==gs?yb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,gb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),o=Gf(o),o=Zm(o,t),o=Km(o,t),a=Gf(a),a=Zm(a,t),a=Km(a,t),o=Jm(o),a=Jm(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+y+o,E=p+g+a,M=qm(s,s.VERTEX_SHADER,S),R=qm(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",I=N.trim(),X=U.trim(),J=O.trim(),Z=!0,re=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,R);else{let k=$m(s,M,"vertex"),B=$m(s,R,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+k+`
`+B)}else I!==""?He("WebGLProgram: Program Info Log:",I):(X===""||J==="")&&(re=!1);re&&(C.diagnostics={runnable:Z,programLog:I,vertexShader:{log:X,prefix:y},fragmentShader:{log:J,prefix:g}})}s.deleteShader(M),s.deleteShader(R),x=new Oo(s,m),b=Sb(s,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,fb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var Nb=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hf(e),t.set(e,i)),i}},Hf=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Db(n){return n===dr||n===tl||n===nl}function zb(n,e,t,i,s,r){let o=new Na,a=new Vf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,L,C,N,U){let O=C.fog,I=N.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||X,J),re=u[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=B!==void 0?B.length:0,se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let Re,Y,oe,be;if(re){let Me=ys[re];Re=Me.vertexShader,Y=Me.fragmentShader}else{Re=x.vertexShader,Y=x.fragmentShader;let Me=a.getVertexShaderStage(x),wt=a.getFragmentShaderStage(x);a.update(x,Me,wt),oe=Me.id,be=wt.id}let Ie=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ye=N.isInstancedMesh===!0,zt=N.isBatchedMesh===!0,Fe=!!x.map,ft=!!x.matcap,gt=!!Z,ot=gt&&Z.isPMREMTexture===!0,$t=!!x.aoMap,Ut=!!x.lightMap,ii=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,hs=!!x.displacementMap,yn=!!x.emissiveMap,Ii=!!x.metalnessMap,Pi=!!x.roughnessMap,Li=x.anisotropy>0,F=x.clearcoat>0,ki=x.diffuseRoughness>0,Gt=x.dispersion>0,Vt=x.retroreflectivity>0,Se=x.iridescence>0,cn=x.sheen>0,Xe=x.transmission>0,je=Li&&!!x.anisotropyMap,T=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,ae=ki&&!!x.diffuseRoughnessMap,ie=Se&&!!x.iridescenceMap,de=Se&&!!x.iridescenceThicknessMap,ve=cn&&!!x.sheenColorMap,ee=cn&&!!x.sheenRoughnessMap,te=!!x.specularMap,me=!!x.specularColorMap,P=!!x.specularIntensityMap,ne=Xe&&!!x.transmissionMap,Q=Xe&&!!x.thicknessMap,ge=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Be=!!x.alphaHash,it=!!x.extensions,ce=gs;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ge=ot?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,nt={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:Y,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:zt,batchingColor:zt&&N._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&N.instanceColor!==null,instancingMorph:Ye&&N.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:ft,envMap:gt,envMapMode:gt&&Z.mapping,envMapPMREM:ot,envMapMaxLod:ot?Ge.length-1:null,envMapSize:ot?Ge[0].width:null,aoMap:$t,lightMap:Ut,bumpMap:ii,normalMap:qt,displacementMap:hs,emissiveMap:yn,normalMapObjectSpace:qt&&x.normalMapType===_m,normalMapTangentSpace:qt&&x.normalMapType===il,packedNormalMap:qt&&x.normalMapType===il&&Db(x.normalMap.format),metalnessMap:Ii,roughnessMap:Pi,anisotropy:Li,anisotropyMap:je,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:ki,diffuseRoughnessMap:ae,dispersion:Gt,retroreflection:Vt,iridescence:Se,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:cn,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:te,specularColorMap:me,specularIntensityMap:P,transmission:Xe,transmissionMap:ne,thicknessMap:Q,gradientMap:ge,opaque:x.transparent===!1&&x.blending===zo&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Be,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:$t&&d(x.aoMap.channel),lightMapUv:Ut&&d(x.lightMap.channel),bumpMapUv:ii&&d(x.bumpMap.channel),normalMapUv:qt&&d(x.normalMap.channel),displacementMapUv:hs&&d(x.displacementMap.channel),emissiveMapUv:yn&&d(x.emissiveMap.channel),metalnessMapUv:Ii&&d(x.metalnessMap.channel),roughnessMapUv:Pi&&d(x.roughnessMap.channel),anisotropyMapUv:je&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:ne&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(qt||Li),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Fe||ue),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:yn&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let b=u[x.type],L;if(b){let C=ys[b];L=km.clone(C.uniforms)}else L=x.uniforms;return L}function E(x,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new kb(n,b,x,s),c.push(L),h.set(b,L)),L}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function Ub(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function e0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,y,g,p){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},n[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=m,S.materialVariant=o(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=g,S.group=p),e++,S}function l(u,d,m,y,g,p,S){S.reversedDepth===!0&&(g=-g);let E=a(u,d,m,y,g,p);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,d,m,y,g,p){let S=a(u,d,m,y,g,p);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||Fb),i.length>1&&i.sort(d||Qm),s.length>1&&s.sort(d||Qm)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ob(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new e0,n.set(i,[o])):s>=r.length?(o=new e0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ce};break;case"SpotLight":t={position:new z,direction:new z,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Gb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vb=0;function Hb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wb(n){let e=new Bb,t=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new et,o=new et;function a(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,S=0,E=0,M=0,R=0,A=0,x=0,b=0,L=0,C=0;c.sort(Hb);for(let U=0,O=c.length;U<O;U++){let I=c[U],X=I.color,J=I.intensity,Z=I.distance,re=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===dr?re=I.shadow.map.texture:re=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=X.r*J,f+=X.g*J,u+=X.b*J;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],J);C++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=re;let se=B.getViewportCount();for(let Re=0;Re<se;Re++)i.sunShadowMatrix[y+Re]=B.getMatrix(Re),i.sunShadowCascade[y+Re]=B._cascadeData[Re];y+=se,m++}i.sun[d]=k,d++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=re,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=k,g++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(X).multiplyScalar(J),k.distance=Z,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[S]=k;let B=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,B.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[S]=B.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=re,x++}S++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(X).multiplyScalar(J),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=k,E++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=re,i.pointShadowMatrix[p]=I.shadow.matrix,A++}i.point[p]=k,p++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(J),k.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[M]=k,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let N=i.hash;(N.sunLength!==d||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==S||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==R||N.numPointShadows!==A||N.numSpotShadows!==x||N.numSpotMaps!==b||N.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=S,i.rectArea.length=E,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,N.sunLength=d,N.directionalLength=g,N.pointLength=p,N.spotLength=S,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=R,N.numPointShadows=A,N.numSpotShadows=x,N.numSpotMaps=b,N.numLightProbes=C,i.version=Vb++)}function l(c,h){let f=0,u=0,d=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let M=c[S];if(M.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function t0(n){let e=new Wb(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new t0(n),e.set(s,[a])):r>=o.length?(a=new t0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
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
}`,$b=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Zb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],n0=new et,sl=new z,Uf=new z;function Kb(n,e,t){let i=new lr,s=new Ze,r=new Ze,o=new Tt,a=new Ec,l=new Rc,c={},h=t.maxTextureSize,f={[fr]:sn,[sn]:fr,[un]:un},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:qb,fragmentShader:Yb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let p=this.type;this.render=function(A,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Kp&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Fr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(X=>X.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,X=A.length;I<X;I++){let J=A[I],Z=J.shadow;if(Z===void 0){He("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let re=Z.getFrameExtents();s.multiply(re),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,Z.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=k,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Do){if(J.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new _i(s.x,s.y,{format:dr,type:ts,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new Ds(s.x,s.y,Si),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=ks,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Sn,Z.map.depthTexture.magFilter=Sn}else J.isPointLight?(Z.map=new ol(s.x),Z.map.depthTexture=new Va(s.x,es)):(Z.map=new _i(s.x,s.y),Z.map.depthTexture=new Ds(s.x,s.y,es)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=ks,this.type===Ur?(Z.map.depthTexture.compareFunction=k?vf:yf,Z.map.depthTexture.minFilter=Jn,Z.map.depthTexture.magFilter=Jn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Sn,Z.map.depthTexture.magFilter=Sn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let B=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,b);let q=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let se=0;se<B;se++){let Re=Z.getCamera(se);if(J.isPointLight){let Y=Z.camera,oe=Z.matrix,be=J.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),sl.setFromMatrixPosition(J.matrixWorld),Y.position.copy(sl),Uf.copy(Y.position),Uf.add($b[se]),Y.up.copy(Zb[se]),Y.lookAt(Uf),Y.updateMatrixWorld(),oe.makeTranslation(-sl.x,-sl.y,-sl.z),n0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(n0,Y.coordinateSystem,Y.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,se),n.clear();else{se===0&&(n.setRenderTarget(Z.map),n.clear());let Y=Z.getViewport(se);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}i=Z.getFrustum(se),M(x,b,Re,J,q,this.type)}Z.isPointLightShadow!==!0&&this.type===Do&&S(Z,b),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(L,C,N)};function S(A,x){let b=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new _i(s.x,s.y,{format:dr,type:ts}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,b,d,y,null)}function E(A,x,b,L){let C=null,N=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,O=x.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let X=I[O];X===void 0&&(X=C.clone(),I[O]=X,x.addEventListener("dispose",R)),C=X}if(C.visible=x.visible,C.wireframe=x.wireframe,L===Do?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=b}return C}function M(A,x,b,L,C,N){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Do)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let I=e.update(A),X=A.material;if(Array.isArray(X)){let J=I.groups;for(let Z=0,re=J.length;Z<re;Z++){let k=J[Z],B=X[k.materialIndex];if(B&&B.visible){let q=E(A,B,L,N);A.onBeforeShadow(n,A,x,b,I,q,k),n.renderBufferDirect(b,null,I,q,A,k),A.onAfterShadow(n,A,x,b,I,q,k)}}}else if(X.visible){let J=E(A,X,L,N);A.onBeforeShadow(n,A,x,b,I,J,null),n.renderBufferDirect(b,null,I,J,A,null),A.onAfterShadow(n,A,x,b,I,J,null)}}let O=A.children;for(let I=0,X=O.length;I<X;I++)M(O[I],x,b,L,C,N)}function R(A){A.target.removeEventListener("dispose",R);for(let b in c){let L=c[b],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Jb(n,e){function t(){let P=!1,ne=new Tt,Q=null,ge=new Tt(0,0,0,0);return{setMask:function(ue){Q!==ue&&!P&&(n.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){P=ue},setClear:function(ue,pe,Be,it,ce){ce===!0&&(ue*=it,pe*=it,Be*=it),ne.set(ue,pe,Be,it),ge.equals(ne)===!1&&(n.clearColor(ue,pe,Be,it),ge.copy(ne))},reset:function(){P=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let P=!1,ne=!1,Q=null,ge=null,ue=null;return{setReversed:function(pe){if(ne!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ne=pe;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return ne},setTest:function(pe){pe?Te(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(pe){Q!==pe&&!P&&(n.depthMask(pe),Q=pe)},setFunc:function(pe){if(ne&&(pe=Im[pe]),ge!==pe){switch(pe){case fc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case pc:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case mc:n.depthFunc(n.EQUAL);break;case gc:n.depthFunc(n.GEQUAL);break;case xc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=pe}},setLocked:function(pe){P=pe},setClear:function(pe){ue!==pe&&(ue=pe,ne&&(pe=1-pe),n.clearDepth(pe))},reset:function(){P=!1,Q=null,ge=null,ue=null,ne=!1}}}function s(){let P=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Be=null,it=null,ce=null;return{setTest:function(Ge){P||(Ge?Te(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!P&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,nt,Me){(Q!==Ge||ge!==nt||ue!==Me)&&(n.stencilFunc(Ge,nt,Me),Q=Ge,ge=nt,ue=Me)},setOp:function(Ge,nt,Me){(pe!==Ge||Be!==nt||it!==Me)&&(n.stencilOp(Ge,nt,Me),pe=Ge,Be=nt,it=Me)},setLocked:function(Ge){P=Ge},setClear:function(Ge){ce!==Ge&&(n.clearStencil(Ge),ce=Ge)},reset:function(){P=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Be=null,it=null,ce=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,g=!1,p=null,S=null,E=null,M=null,R=null,A=null,x=null,b=new Ce(0,0,0),L=0,C=!1,N=null,U=null,O=null,I=null,X=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(k)[1]),Z=re>=1):k.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Z=re>=2);let B=null,q={},se=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Y=new Tt().fromArray(se),oe=new Tt().fromArray(Re);function be(P,ne,Q,ge){let ue=new Uint8Array(4),pe=n.createTexture();n.bindTexture(P,pe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Q;Be++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ne+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return pe}let Ie={};Ie[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(n.DEPTH_TEST),o.setFunc(_o),ii(!1),qt(Qu),Te(n.CULL_FACE),$t(Fr);function Te(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Ye(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function zt(P,ne){return u[P]!==ne?(n.bindFramebuffer(P,ne),u[P]=ne,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Fe(P,ne){let Q=m,ge=!1;if(P){Q=d.get(ne),Q===void 0&&(Q=[],d.set(ne,Q));let ue=P.textures;if(Q.length!==ue.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Be=ue.length;pe<Be;pe++)Q[pe]=n.COLOR_ATTACHMENT0+pe;Q.length=ue.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function ft(P){return y!==P?(n.useProgram(P),y=P,!0):!1}let gt={[Or]:n.FUNC_ADD,[jp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};gt[em]=n.MIN,gt[tm]=n.MAX;let ot={[nm]:n.ZERO,[im]:n.ONE,[sm]:n.SRC_COLOR,[nf]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[om]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[sf]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[am]:n.ONE_MINUS_DST_ALPHA,[um]:n.CONSTANT_COLOR,[fm]:n.ONE_MINUS_CONSTANT_COLOR,[dm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(P,ne,Q,ge,ue,pe,Be,it,ce,Ge){if(P===Fr){g===!0&&(Ye(n.BLEND),g=!1);return}if(g===!1&&(Te(n.BLEND),g=!0),P!==Jp){if(P!==p||Ge!==C){if((S!==Or||R!==Or)&&(n.blendEquation(n.FUNC_ADD),S=Or,R=Or),Ge)switch(P){case zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ef:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}E=null,M=null,A=null,x=null,b.set(0,0,0),L=0,p=P,C=Ge}return}ue=ue||ne,pe=pe||Q,Be=Be||ge,(ne!==S||ue!==R)&&(n.blendEquationSeparate(gt[ne],gt[ue]),S=ne,R=ue),(Q!==E||ge!==M||pe!==A||Be!==x)&&(n.blendFuncSeparate(ot[Q],ot[ge],ot[pe],ot[Be]),E=Q,M=ge,A=pe,x=Be),(it.equals(b)===!1||ce!==L)&&(n.blendColor(it.r,it.g,it.b,ce),b.copy(it),L=ce),p=P,C=!1}function Ut(P,ne){P.side===un?Ye(n.CULL_FACE):Te(n.CULL_FACE);let Q=P.side===sn;ne&&(Q=!Q),ii(Q),P.blending===zo&&P.transparent===!1?$t(Fr):$t(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ge=P.stencilWrite;a.setTest(ge),ge&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),yn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ii(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function qt(P){P!==$p?(Te(n.CULL_FACE),P!==U&&(P===Qu?n.cullFace(n.BACK):P===Zp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),U=P}function hs(P){P!==O&&(Z&&n.lineWidth(P),O=P)}function yn(P,ne,Q){P?(Te(n.POLYGON_OFFSET_FILL),(I!==ne||X!==Q)&&(I=ne,X=Q,o.getReversed()&&(ne=-ne,Q=-Q),n.polygonOffset(ne,Q))):Ye(n.POLYGON_OFFSET_FILL)}function Ii(P){P?Te(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function Pi(P){P===void 0&&(P=n.TEXTURE0+J-1),B!==P&&(n.activeTexture(P),B=P)}function Li(P,ne,Q){Q===void 0&&(B===null?Q=n.TEXTURE0+J-1:Q=B);let ge=q[Q];ge===void 0&&(ge={type:void 0,texture:void 0},q[Q]=ge),(ge.type!==P||ge.texture!==ne)&&(B!==Q&&(n.activeTexture(Q),B=Q),n.bindTexture(P,ne||Ie[P]),ge.type=P,ge.texture=ne)}function F(){let P=q[B];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ki(){try{n.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Gt(){try{n.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Vt(){try{n.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Se(){try{n.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function cn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function je(){try{n.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function T(){try{n.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function V(){try{n.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function ae(P){return f[P]!==void 0?f[P]:n.getParameter(P)}function ie(P,ne){f[P]!==ne&&(n.pixelStorei(P,ne),f[P]=ne)}function de(P){Y.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function ve(P){oe.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),oe.copy(P))}function ee(P,ne){let Q=c.get(ne);Q===void 0&&(Q=new WeakMap,c.set(ne,Q));let ge=Q.get(P);ge===void 0&&(ge=n.getUniformBlockIndex(ne,P.name),n.uniformBlockBinding(ne,ge,ge),Q.set(P,ge))}function te(P,ne,Q){let ue=c.get(ne).get(P);l[ue]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Q),l[ue]=Q)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,q={},u={},l={},d=new WeakMap,m=[],y=null,g=!1,p=null,S=null,E=null,M=null,R=null,A=null,x=null,b=new Ce(0,0,0),L=0,C=!1,N=null,U=null,O=null,I=null,X=null,Y.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:Ye,bindFramebuffer:zt,drawBuffers:Fe,useProgram:ft,setBlending:$t,setMaterial:Ut,setFlipSided:ii,setCullFace:qt,setLineWidth:hs,setPolygonOffset:yn,setScissorTest:Ii,activeTexture:Pi,bindTexture:Li,unbindTexture:F,compressedTexImage2D:ki,compressedTexImage3D:Gt,texImage2D:v,texImage3D:V,pixelStorei:ie,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:je,texStorage3D:T,texSubImage2D:Vt,texSubImage3D:Se,compressedTexSubImage2D:cn,compressedTexSubImage3D:Xe,scissor:de,viewport:ve,reset:me}}function jb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return g?new OffscreenCanvas(T,v):Pa("canvas")}function S(T,v,V){let ae=1,ie=je(T);if((ie.width>V||ie.height>V)&&(ae=V/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let de=Math.floor(ae*ie.width),ve=Math.floor(ae*ie.height);u===void 0&&(u=p(de,ve));let ee=v?p(de,ve):u;return ee.width=de,ee.height=ve,ee.getContext("2d").drawImage(T,0,0,de,ve),He("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ve+")."),ee}else return"data"in T&&He("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function E(T){return T.generateMipmaps}function M(T){n.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(T,v,V,ae,ie,de=!1){if(T!==null){if(n[T]!==void 0)return n[T];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===n.RED&&(V===n.FLOAT&&(ee=n.R32F),V===n.HALF_FLOAT&&(ee=n.R16F),V===n.UNSIGNED_BYTE&&(ee=n.R8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),V===n.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.R8UI),V===n.UNSIGNED_SHORT&&(ee=n.R16UI),V===n.UNSIGNED_INT&&(ee=n.R32UI),V===n.BYTE&&(ee=n.R8I),V===n.SHORT&&(ee=n.R16I),V===n.INT&&(ee=n.R32I)),v===n.RG&&(V===n.FLOAT&&(ee=n.RG32F),V===n.HALF_FLOAT&&(ee=n.RG16F),V===n.UNSIGNED_BYTE&&(ee=n.RG8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),V===n.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RG8UI),V===n.UNSIGNED_SHORT&&(ee=n.RG16UI),V===n.UNSIGNED_INT&&(ee=n.RG32UI),V===n.BYTE&&(ee=n.RG8I),V===n.SHORT&&(ee=n.RG16I),V===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),V===n.UNSIGNED_INT&&(ee=n.RGB32UI),V===n.BYTE&&(ee=n.RGB8I),V===n.SHORT&&(ee=n.RGB16I),V===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),V===n.UNSIGNED_INT&&(ee=n.RGBA32UI),V===n.BYTE&&(ee=n.RGBA8I),V===n.SHORT&&(ee=n.RGBA16I),V===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),V===n.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){let te=de?Ia:ct.getTransfer(ie);V===n.FLOAT&&(ee=n.RGBA32F),V===n.HALF_FLOAT&&(ee=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ee=te===bt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),V===n.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(T,v){let V;return T?v===null||v===es||v===Gr?V=n.DEPTH24_STENCIL8:v===Si?V=n.DEPTH32F_STENCIL8:v===Fo&&(V=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===es||v===Gr?V=n.DEPTH_COMPONENT24:v===Si?V=n.DEPTH_COMPONENT32F:v===Fo&&(V=n.DEPTH_COMPONENT16),V}function b(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Sn&&T.minFilter!==Jn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){let v=new WeakRef(T);i.get(T).__ref=v,m.add(v),y.register(T,v,v)}function C(T){let v=i.get(T).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function N(T){O(T.target)}function U(T){I(T.target)}function O(T){T.removeEventListener("dispose",N),C(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function I(T){T.removeEventListener("dispose",U),C(T),re(T)}function X(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):O(v))}m.clear(),f.clear()}function J(T){let v=i.get(T);if(v.__webglInit===void 0)return;let V=T.source,ae=d.get(V);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&Z(T),Object.keys(ae).length===0&&d.delete(V)}i.remove(T)}function Z(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let V=T.source,ae=d.get(V);delete ae[v.__cacheKey],o.memory.textures--}function re(T){let v=i.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&O(V),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let de=0;de<v.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(v.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=T.textures;for(let ie=0,de=ae.length;ie<de;ie++){let ve=i.get(ae[ie]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(T)}let k=0;function B(){k=0}function q(){return k}function se(T){k=T}function Re(){let T=k;return T>=s.maxTextures&&He("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function Y(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function oe(T,v){let V=i.get(T);if(T.isVideoTexture&&cn(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ae=T.image;if(ae===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(V,T,v);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function be(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Ut(V,T,v);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function Ie(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Ut(V,T,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function Te(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){ii(V,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let Ye={[ds]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},zt={[Sn]:n.NEAREST,[ym]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Xc]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},Fe={[Sm]:n.NEVER,[_f]:n.ALWAYS,[Mm]:n.LESS,[yf]:n.LEQUAL,[wm]:n.EQUAL,[vf]:n.GEQUAL,[Tm]:n.GREATER,[Am]:n.NOTEQUAL};function ft(T,v){if(v.type===Si&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Jn||v.magFilter===Xc||v.magFilter===Ka||v.magFilter===Qi||v.minFilter===Jn||v.minFilter===Xc||v.minFilter===Ka||v.minFilter===Qi)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Ye[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ye[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ye[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,zt[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,zt[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Sn||v.minFilter!==Ka&&v.minFilter!==Qi||v.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function gt(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",N),L(v));let ae=v.source,ie=d.get(ae);ie===void 0&&(ie={},d.set(ae,ie));let de=Y(v);if(de!==T.__cacheKey){ie[de]===void 0&&(ie[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[de].usedTimes++;let ve=ie[T.__cacheKey];ve!==void 0&&(ie[T.__cacheKey].usedTimes--,ve.usedTimes===0&&Z(v)),T.__cacheKey=de,T.__webglTexture=ie[de].texture}return V}function ot(T,v,V){return Math.floor(Math.floor(T/V)/v)}function $t(T,v,V,ae){let de=T.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,ae,v.data);else{de.sort((P,ne)=>P.start-ne.start);let ve=0;for(let P=1;P<de.length;P++){let ne=de[ve],Q=de[P],ge=ne.start+ne.count,ue=ot(Q.start,v.width,4),pe=ot(ne.start,v.width,4);Q.start<=ge+1&&ue===pe&&ot(Q.start+Q.count-1,v.width,4)===ue?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++ve,de[ve]=Q)}de.length=ve+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,ne=de.length;P<ne;P++){let Q=de[P],ge=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),pe=ge%v.width,Be=Math.floor(ge/v.width),it=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,pe,Be,it,ce,V,ae,v.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ut(T,v,V){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=gt(T,v),de=v.source;t.bindTexture(ae,T.__webglTexture,n.TEXTURE0+V);let ve=i.get(de);if(de.version!==ve.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=ct.getPrimaries(ct.workingColorSpace),Ge=v.colorSpace===Fs?null:ct.getPrimaries(v.colorSpace),nt=v.colorSpace===Fs||ce===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let te=S(v.image,!1,s.maxTextureSize);te=Xe(v,te);let me=r.convert(v.format,v.colorSpace),P=r.convert(v.type),ne=A(v.internalFormat,me,P,v.normalized,v.colorSpace,v.isVideoTexture);ft(ae,v);let Q,ge=v.mipmaps,ue=v.isVideoTexture!==!0,pe=ve.__version===void 0||ie===!0,Be=de.dataReady,it=b(v,te);if(v.isDepthTexture)ne=x(v.format===Us,v.type),pe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,P,null));else if(v.isDataTexture)if(ge.length>0){ue&&pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,P,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,P,Q.data);v.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,te.width,te.height),Be&&$t(v,te,me,P)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,P,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,ge[0].width,ge[0].height,te.depth);for(let ce=0,Ge=ge.length;ce<Ge;ce++)if(Q=ge[ce],v.format!==Fi)if(me!==null)if(ue){if(Be)if(v.layerUpdates.size>0){let nt=If(Q.width,Q.height,v.format,v.type);for(let Me of v.layerUpdates){let wt=Q.data.subarray(Me*nt/Q.data.BYTES_PER_ELEMENT,(Me+1)*nt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Q.width,Q.height,1,me,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,P,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,me,P,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],v.format!==Fi?me!==null?ue?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,Q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,P,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,P,Q.data)}else if(v.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,te.width,te.height,te.depth),Be)if(v.layerUpdates.size>0){let ce=If(te.width,te.height,v.format,v.type);for(let Ge of v.layerUpdates){let nt=te.data.subarray(Ge*ce/te.data.BYTES_PER_ELEMENT,(Ge+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,te.width,te.height,1,me,P,nt)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,P,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,me,P,te.data);else if(v.isData3DTexture)ue?(pe&&t.texStorage3D(n.TEXTURE_3D,it,ne,te.width,te.height,te.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,P,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,me,P,te.data);else if(v.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(n.TEXTURE_2D,it,ne,te.width,te.height);else{let ce=te.width,Ge=te.height;for(let nt=0;nt<it;nt++)t.texImage2D(n.TEXTURE_2D,nt,ne,ce,Ge,0,me,P,null),ce>>=1,Ge>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),f.add(v),ce.onpaint=Ge=>{let nt=Ge.changedElements;for(let Me of f)nt.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let nt=n.RGBA,Me=n.RGBA,wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,Me,wt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&pe){let ce=je(ge[0]);t.texStorage2D(n.TEXTURE_2D,it,ne,ce.width,ce.height)}for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,P,Q):t.texImage2D(n.TEXTURE_2D,ce,ne,me,P,Q);v.generateMipmaps=!1}else if(ue){if(pe){let ce=je(te);t.texStorage2D(n.TEXTURE_2D,it,ne,ce.width,ce.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,P,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,me,P,te);E(v)&&v.mipmapsAutoUpdate===!0&&M(ae),ve.__version=de.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ii(T,v,V){if(v.image.length!==6)return;let ae=gt(T,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let de=i.get(ie);if(ie.version!==de.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let ve=ct.getPrimaries(ct.workingColorSpace),ee=v.colorSpace===Fs?null:ct.getPrimaries(v.colorSpace),te=v.colorSpace===Fs||ve===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let Me=0;Me<6;Me++)!me&&!P?ne[Me]=S(v.image[Me],!0,s.maxCubemapSize):ne[Me]=P?v.image[Me].image:v.image[Me],ne[Me]=Xe(v,ne[Me]);let Q=ne[0],ge=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),pe=A(v.internalFormat,ge,ue,v.normalized,v.colorSpace),Be=v.isVideoTexture!==!0,it=de.__version===void 0||ae===!0,ce=ie.dataReady,Ge=b(v,Q);ft(n.TEXTURE_CUBE_MAP,v);let nt;if(v.isDepthTexture){if(pe=x(v.format===Us,v.type),it)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,Q.width,Q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,Q.width,Q.height,0,ge,ue,null)}else if(me){Be&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,Q.width,Q.height);for(let Me=0;Me<6;Me++){nt=ne[Me].mipmaps;for(let wt=0;wt<nt.length;wt++){let vn=nt[wt];v.format!==Fi?ge!==null?Be?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt,0,0,vn.width,vn.height,ge,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt,pe,vn.width,vn.height,0,vn.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt,0,0,vn.width,vn.height,ge,ue,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt,pe,vn.width,vn.height,0,ge,ue,vn.data)}}}else{if(nt=v.mipmaps,Be&&it){nt.length>0&&Ge++;let Me=je(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(P){Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ne[Me].width,ne[Me].height,ge,ue,ne[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,ne[Me].width,ne[Me].height,0,ge,ue,ne[Me].data);for(let wt=0;wt<nt.length;wt++){let er=nt[wt].image[Me].image;Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt+1,0,0,er.width,er.height,ge,ue,er.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt+1,pe,er.width,er.height,0,ge,ue,er.data)}}else{Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ge,ue,ne[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,ge,ue,ne[Me]);for(let wt=0;wt<nt.length;wt++){let vn=nt[wt];Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt+1,0,0,ge,ue,vn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,wt+1,pe,ge,ue,vn.image[Me])}}}E(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),de.__version=ie.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function qt(T,v,V,ae,ie,de){let ve=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),te=A(V.internalFormat,ve,ee,V.normalized,V.colorSpace),me=i.get(v),P=i.get(V);if(P.__renderTarget=v,!me.__hasExternalTextures){let ne=Math.max(1,v.width>>de),Q=Math.max(1,v.height>>de);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,ne,Q,v.depth,0,ve,ee,null):t.texImage2D(ie,de,te,ne,Q,0,ve,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,P.__webglTexture,0,Vt(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,P.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hs(T,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,de=x(v.stencilBuffer,ie),ve=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(v),de,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(v),de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,T)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let de=ae[ie],ve=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=A(de.internalFormat,ve,ee,de.normalized,de.colorSpace);Se(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Vt(v),te,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt(v),te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yn(T,v,V){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let de=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),ae?Te(v.depthTexture,0):oe(v.depthTexture,0);let ve=ie.__webglTexture,ee=Vt(v),te=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,me=v.depthTexture.format===Us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ks)Se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else if(v.depthTexture.format===Us)Se(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ii(T){let v=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)yn(v.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?yn(v.__webglFramebuffer[0],T,0):yn(v.__webglFramebuffer,T,0);else if(V){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),hs(v.__webglDepthbuffer[ae],T,!1);else{let ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),hs(v.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(T,v,V){let ae=i.get(T);v!==void 0&&qt(ae.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ii(T)}function Li(T){let v=T.texture,V=i.get(T),ae=i.get(v);T.addEventListener("dispose",U),L(T);let ie=T.textures,de=T.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,o.memory.textures++),de){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let te=0;te<v.mipmaps.length;te++)V.__webglFramebuffer[ee][te]=n.createFramebuffer()}else V.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)V.__webglFramebuffer[ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ee=0,te=ie.length;ee<te;ee++){let me=i.get(ie[ee]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Se(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];V.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let me=r.convert(te.format,te.colorSpace),P=r.convert(te.type),ne=A(te.internalFormat,me,P,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),Q=Vt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ne,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),hs(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ft(n.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)qt(V.__webglFramebuffer[ee][te],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else qt(V.__webglFramebuffer[ee],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,te=ie.length;ee<te;ee++){let me=ie[ee],P=i.get(me),ne=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,P.__webglTexture),ft(ne,me),qt(V.__webglFramebuffer,T,me,n.COLOR_ATTACHMENT0+ee,ne,0),E(me)&&M(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),ft(ee,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)qt(V.__webglFramebuffer[te],T,v,n.COLOR_ATTACHMENT0,ee,te);else qt(V.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ee,0);E(v)?M(ee):v.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ii(T)}function F(T){let v=T.textures;for(let V=0,ae=v.length;V<ae;V++){let ie=v[V];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let de=R(T),ve=i.get(ie).__webglTexture;t.bindTexture(de,ve),M(de),t.unbindTexture()}}}let ki=[];function Gt(T){if(T.samples>0){if(Se(T)===!1){let v=T.textures,V=T.width,ae=T.height,ie=n.COLOR_BUFFER_BIT,de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(T),ee=v.length>1;if(ee)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<v.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let P=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,ie,n.NEAREST),l===!0&&(ki.length=0,ki.push(n.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ki.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ki))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let P=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Vt(T){return Math.min(s.maxSamples,T.samples)}function Se(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function cn(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Xe(T,v){let V=T.colorSpace,ae=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Ca&&V!==Fs&&(ct.getTransfer(V)===bt?(ae!==Fi||ie!==li)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),v}function je(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=se,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=Ie,this.setTextureCube=Te,this.rebindTextures=Pi,this.setupRenderTarget=Li,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ii,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Se,this.dispose=X}function Qb(n,e){function t(i,s=Fs){let r,o=ct.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ff)return n.BYTE;if(i===df)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===gf)return n.ALPHA;if(i===xf)return n.RGB;if(i===Fi)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===Zc)return n.RED;if(i===Kc)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===Jc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===Ja||i===ja||i===Qa||i===el)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===eh||i===th||i===nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===sh||i===rh||i===oh||i===ah||i===tl||i===lh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ih||i===sh)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oh)return r.COMPRESSED_R11_EAC;if(i===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===bh||i===Sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ch)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_h)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mh||i===wh||i===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mh)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Eh||i===nl||i===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var eS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mn({vertexShader:eS,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends ps{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Wf,p={},S=t.getContextAttributes(),E=null,M=null,R=[],A=[],x=new Ze,b=null,L=null,C=new Kn;C.viewport=new Tt;let N=new Kn;N.viewport=new Tt;let U=[C,N],O=new Bc,I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=R[Y];return oe===void 0&&(oe=new To,R[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=R[Y];return oe===void 0&&(oe=new To,R[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=R[Y];return oe===void 0&&(oe=new To,R[Y]=oe),oe.getHandSpace()};function J(Y){let oe=A.indexOf(Y.inputSource);if(oe===-1)return;let be=R[oe];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||o),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",re);for(let Y=0;Y<R.length;Y++){let oe=A[Y];oe!==null&&(A[Y]=null,R[Y].disconnect(oe))}I=null,X=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Us:ks,Ie=S.stencil?Gr:es);let Ye={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new _i(u.textureWidth,u.textureHeight,{format:Fi,type:li,depthTexture:new Ds(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _i(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(Y){for(let oe=0;oe<Y.removed.length;oe++){let be=Y.removed[oe],Ie=A.indexOf(be);Ie>=0&&(A[Ie]=null,R[Ie].disconnect(be))}for(let oe=0;oe<Y.added.length;oe++){let be=Y.added[oe],Ie=A.indexOf(be);if(Ie===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=A.length){A.push(be),Ie=Ye;break}else if(A[Ye]===null){A[Ye]=be,Ie=Ye;break}if(Ie===-1)break}let Te=R[Ie];Te&&Te.connect(be)}}function k(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),O.near=N.near=C.near=oe,O.far=N.far=C.far=be,(I!==O.near||X!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,X=O.far),O.layers.mask=Y.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Ie=Y.parent,Te=O.cameras;k(O,Ie);for(let Ye=0;Ye<Te.length;Ye++)k(Te[Ye],Ie);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),B(Y,O,Ie)};function B(Y,oe,be){be===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Mo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function se(Y,oe){if(h=oe.getViewerPose(c||o),m=oe,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ie=!1;be.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Fe=0;Fe<be.length;Fe++){let ft=be[Fe],gt=null;if(d!==null)gt=d.getViewport(ft);else{let $t=f.getViewSubImage(u,ft);gt=$t.viewport,Fe===0&&(e.setRenderTargetTextures(M,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(M))}let ot=U[Fe];ot===void 0&&(ot=new Kn,ot.layers.enable(Fe),ot.viewport=new Tt,U[Fe]=ot),ot.matrix.fromArray(ft.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ft.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(gt.x,gt.y,gt.width,gt.height),Fe===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(ot)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Fe=f.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<be.length;Fe++){let ft=be[Fe].camera;if(ft){let gt=p[ft];gt||(gt=new Ha,p[ft]=gt);let ot=f.getCameraImage(ft);gt.sourceTexture=ot}}}}for(let be=0;be<R.length;be++){let Ie=A[be],Te=R[be];Ie!==null&&Te!==void 0&&Te.update(Ie,oe,c||o)}q&&q(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Re=new i0;Re.setAnimationLoop(se),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},nS=new et,d0=new Je;d0.set(-1,0,0,0,1,0,0,0,1);function iS(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ef(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),E=S.envMap,M=S.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(nS.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(d0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sS(n,e,t,i){let s={},r={};function o(S,E){let M=E.program;i.uniformBlockBinding(S,M,s[S.id])}function a(S,E){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",g));let R=E.program;i.updateUBOMapping(S,R);let A=e.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let E=n.createBuffer(),M=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],M=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,x=M.length;A<x;A++){let b=M[A];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],A,L,R);else h(b,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,E,M,R){if(u(S,E,M,R)===!0){let A=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let C=x[L],N=y(C,!0);f(C,S.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,S.__data)}}function f(S,E,M){typeof S=="number"||typeof S=="boolean"?E[M]=S:S.isMatrix3?(E[M]=S.elements[0],E[M+1]=S.elements[1],E[M+2]=S.elements[2],E[M+3]=0,E[M+4]=S.elements[3],E[M+5]=S.elements[4],E[M+6]=S.elements[5],E[M+7]=0,E[M+8]=S.elements[6],E[M+9]=S.elements[7],E[M+10]=S.elements[8],E[M+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-M),M):S.toArray(E,M)}function u(S,E,M,R){let A=S.value,x=E+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);let b=R[x],L=!1;for(let C=0;C<A.length;C++)d(A[C],b,C)===!0&&(L=!0);return L}return d(A,R,x)}function d(S,E,M){if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:ArrayBuffer.isView(S)?E[M]=S.slice():E[M]=S.clone(),!0;{let R=E[M];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function m(S){let E=S.uniforms,M=0,R=16;for(let x=0,b=E.length;x<b;x++){let L=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,N=L.length;C<N;C++){let U=L[C],O=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(E[x])||Array.isArray(U.value),X=M;for(let Z=0,re=O.length;Z<re;Z++){let k=O[Z],B=y(k,I),q=M%R,se=q%B.boundary,Re=q+se;M+=se,Re!==0&&R-Re<B.storage&&(M+=R-Re),Z===0&&(X=M),M+=B.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let A=M%R;return A>0&&(M+=R-A),S.__size=M,S.__cache={},this}function y(S,E){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):He("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(S){let E=S.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var rS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function oS(){return xs===null&&(xs=new Io(rS,16,16,dr,ts),xs.name="DFG_LUT",xs.minFilter=Jn,xs.magFilter=Jn,xs.wrapS=fs,xs.wrapT=fs,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var kh=class{constructor(e={}){let{canvas:t=Em(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=li}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=d,g=new Set([jc,Jc,Kc]),p=new Set([li,es,Fo,Gr,Yc,$c]),S=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,A=null,x=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,O=null,I=null,X=null;this._outputColorSpace=Rn;let J=0,Z=0,re=null,k=-1,B=null,q=new Tt,se=new Tt,Re=null,Y=new Ce(0),oe=0,be=t.width,Ie=t.height,Te=1,Ye=null,zt=null,Fe=new Tt(0,0,be,Ie),ft=new Tt(0,0,be,Ie),gt=!1,ot=new lr,$t=new wc,Ut=!1,ii=!1,qt=new et,hs=new z,yn=new Tt,Ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Li(){return re===null?Te:1}let F=i;function ki(_,D){return t.getContext(_,D)}let Gt,Vt,Se,cn,Xe,je,T,v,V,ae,ie,de,ve,ee,te,me,P,ne,Q,ge,ue,pe,Be;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let D="webgl2";if(F=ki(D,_),F===null)throw ki(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(_){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+_.message),_}function it(){Gt=new x_(F),Gt.init(),ue=new Qb(F,Gt),Vt=new o_(F,Gt,e,ue),Se=new Jb(F,Gt),Vt.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),O=F.createFramebuffer(),I=F.createFramebuffer(),X=F.createFramebuffer(),cn=new __(F),Xe=new Ub,je=new jb(F,Gt,Se,Xe,Vt,ue,cn),T=new g_(C),v=new Sy(F),pe=new s_(F,v),V=new y_(F,v,cn,pe),ae=new S_(F,V,v,pe,cn),ne=new b_(F,Vt,je),te=new a_(Xe),ie=new zb(C,T,Gt,Vt,pe,te),de=new iS(C,Xe),ve=new Ob,ee=new Xb(Gt),P=new i_(C,T,Se,ae,m,l),me=new Kb(C,ae,Vt),Be=new sS(F,cn,Vt,Se),Q=new r_(F,Gt,cn),ge=new v_(F,Gt,cn),cn.programs=ie.programs,C.capabilities=Vt,C.extensions=Gt,C.properties=Xe,C.renderLists=ve,C.shadowMap=me,C.state=Se,C.info=cn}y!==li&&(L=new w_(y,t.width,t.height,a,s,r));let ce=new Xf(C,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=Gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(_){_!==void 0&&(Te=_,this.setSize(be,Ie,!1))},this.getSize=function(_){return _.set(be,Ie)},this.setSize=function(_,D,K=!0){if(ce.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}be=_,Ie=D,t.width=Math.floor(_*Te),t.height=Math.floor(D*Te),K===!0&&(t.style.width=_+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(be*Te,Ie*Te).floor()},this.setDrawingBufferSize=function(_,D,K){be=_,Ie=D,Te=K,t.width=Math.floor(_*K),t.height=Math.floor(D*K),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(y===li){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(q)},this.getViewport=function(_){return _.copy(Fe)},this.setViewport=function(_,D,K,G){_.isVector4?Fe.set(_.x,_.y,_.z,_.w):Fe.set(_,D,K,G),Se.viewport(q.copy(Fe).multiplyScalar(Li()).round())},this.getScissor=function(_){return _.copy(ft)},this.setScissor=function(_,D,K,G){_.isVector4?ft.set(_.x,_.y,_.z,_.w):ft.set(_,D,K,G),Se.scissor(se.copy(ft).multiplyScalar(Li()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(_){Se.setScissorTest(gt=_)},this.setOpaqueSort=function(_){Ye=_},this.setTransparentSort=function(_){zt=_},this.getClearColor=function(_){return _.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,K=!0){let G=0;if(_){let H=!1;if(re!==null){let _e=re.texture.format;H=g.has(_e)}if(H){let _e=re.texture.type,Pe=p.has(_e),xe=P.getClearColor(),Ae=P.getClearAlpha(),De=xe.r,Qe=xe.g,at=xe.b;Pe?(S[0]=De,S[1]=Qe,S[2]=at,S[3]=Ae,F.clearBufferuiv(F.COLOR,0,S)):(E[0]=De,E[1]=Qe,E[2]=at,E[3]=Ae,F.clearBufferiv(F.COLOR,0,E))}else G|=F.COLOR_BUFFER_BIT}D&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),P.dispose(),ve.dispose(),ee.dispose(),je.dispose(),Xe.dispose(),T.dispose(),ae.dispose(),V.dispose(),pe.dispose(),Be.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",np),ce.removeEventListener("sessionend",ip),Tr.stop()};function Ge(_){_.preventDefault(),La("WebGLRenderer: Context Lost."),N=!0}function nt(){La("WebGLRenderer: Context Restored."),N=!1;let _=cn.autoReset,D=me.enabled,K=me.autoUpdate,G=me.needsUpdate,H=me.type;it(),cn.autoReset=_,me.enabled=D,me.autoUpdate=K,me.needsUpdate=G,me.type=H}function Me(_){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function wt(_){let D=_.target;D.removeEventListener("dispose",wt),vn(D)}function vn(_){er(_),Xe.remove(_)}function er(_){let D=Xe.get(_).programs;D!==void 0&&(D.forEach(function(K){ie.releaseProgram(K)}),_.isShaderMaterial&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,K,G,H,_e){D===null&&(D=Ii);let Pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=dx(_,D,K,G,H);Se.setMaterial(G,Pe);let Ae=K.index,De=1;if(G.wireframe===!0){if(Ae=V.getWireframeAttribute(K),Ae===void 0)return;De=2}let Qe=K.drawRange,at=K.attributes.position,Le=Qe.start*De,lt=(Qe.start+Qe.count)*De;_e!==null&&(Le=Math.max(Le,_e.start*De),lt=Math.min(lt,(_e.start+_e.count)*De)),Ae!==null?(Le=Math.max(Le,0),lt=Math.min(lt,Ae.count)):at!=null&&(Le=Math.max(Le,0),lt=Math.min(lt,at.count));let tn=lt-Le;if(tn<0||tn===1/0)return;pe.setup(H,G,xe,K,Ae);let Lt,Rt=Q;if(Ae!==null&&(Lt=v.get(Ae),Rt=ge,Rt.setIndex(Lt)),H.isMesh)G.wireframe===!0?(Se.setLineWidth(G.wireframeLinewidth*Li()),Rt.setMode(F.LINES)):Rt.setMode(F.TRIANGLES);else if(H.isLine){let Un=G.linewidth;Un===void 0&&(Un=1),Se.setLineWidth(Un*Li()),H.isLineSegments?Rt.setMode(F.LINES):H.isLineLoop?Rt.setMode(F.LINE_LOOP):Rt.setMode(F.LINE_STRIP)}else H.isPoints?Rt.setMode(F.POINTS):H.isSprite&&Rt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Un=H._multiDrawStarts,ke=H._multiDrawCounts,$n=H._multiDrawCount,yt=Ae?v.get(Ae).bytesPerElement:1,Ar=Xe.get(G).currentProgram.getUniforms();for(let Fn=0;Fn<$n;Fn++)Ar.setValue(F,"_gl_DrawID",Fn),Rt.render(Un[Fn]/yt,ke[Fn])}else if(H.isInstancedMesh)Rt.renderInstances(Le,tn,H.count);else if(K.isInstancedBufferGeometry){let Un=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,Un);Rt.renderInstances(Le,tn,ke)}else Rt.render(Le,tn)};function tp(_,D,K,G){U!==null&&_.isNodeMaterial&&U.setObject(G,_),Ut===!0&&te.setState(_,K,!1),_.transparent===!0&&_.side===un&&_.forceSinglePass===!1?(_.side=sn,_.needsUpdate=!0,pa(_,D,G),_.side=fr,_.needsUpdate=!0,pa(_,D,G),_.side=un):pa(_,D,G)}this.compile=function(_,D,K=null){K===null&&(K=_),U!==null&&U.renderStart(_,D,K),A=ee.get(K),A.init(D),b.push(A),K.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),_!==K&&_.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(A.pushLight(H),H.castShadow&&A.pushShadow(H))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),ii=this.localClippingEnabled,Ut=te.init(this.clippingPlanes,ii),Ut===!0&&te.setGlobalState(this.clippingPlanes,D),U!==null&&me.render(A.state.shadowsArray,K,D);let G=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];tp(xe,K,D,H),G.add(xe)}else tp(_e,K,D,H),G.add(_e)}),A=b.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(_,D,K=null){let G=this.compile(_,D,K);return new Promise(H=>{function _e(){if(G.forEach(function(Pe){let Ae=Xe.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Pe)}),G.size===0){H(_);return}setTimeout(_e,10)}Gt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let vu=null;function ux(_){vu&&vu(_)}function np(){Tr.stop()}function ip(){Tr.start()}let Tr=new i0;Tr.setAnimationLoop(ux),typeof self<"u"&&Tr.setContext(self),this.setAnimationLoop=function(_){vu=_,ce.setAnimationLoop(_),_===null?Tr.stop():Tr.start()},ce.addEventListener("sessionstart",np),ce.addEventListener("sessionend",ip),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(_,D);let K=ce.enabled===!0&&ce.isPresenting===!0,G=L!==null&&(re===null||K)&&L.begin(C,re);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,D,re),A=ee.get(_,b.length),A.init(D),A.state.textureUnits=je.getTextureUnits(),b.push(A),qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?$t.setFromArrayCamera(D):ot.setFromProjectionMatrix(qt,Di,D.reversedDepth),ii=this.localClippingEnabled,Ut=te.init(this.clippingPlanes,ii),R=ve.get(_,x.length),R.init(),x.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&_u(Pe,D,-1/0,C.sortObjects)}_u(_,D,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(A.state.lightsArray),C.sortObjects===!0&&R.sort(Ye,zt),Pi=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pi&&P.addToRenderList(R,_),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&te.beginShadows();let H=A.state.shadowsArray;if(me.render(H,_,D),Ut===!0&&te.endShadows(),(G&&L.hasRenderPass())===!1){let Pe=R.opaque,xe=R.transmissive;if(A.setupLights(),D.isArrayCamera){let Ae=D.cameras;if(xe.length>0)for(let De=0,Qe=Ae.length;De<Qe;De++){let at=Ae[De];rp(Pe,xe,_,at)}Pi&&P.render(_);for(let De=0,Qe=Ae.length;De<Qe;De++){let at=Ae[De];sp(R,_,at,at.viewport)}}else xe.length>0&&rp(Pe,xe,_,D),Pi&&P.render(_),sp(R,_,D)}re!==null&&Z===0&&(je.updateMultisampleRenderTarget(re),je.updateRenderTargetMipmap(re)),G&&L.end(C),_.isScene===!0&&_.onAfterRender(C,_,D),pe.resetDefaultState(),k=-1,B=null,b.pop(),b.length>0?(A=b[b.length-1],je.setTextureUnits(A.state.textureUnits),Ut===!0&&te.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,U!==null&&U.renderEnd()};function _u(_,D,K,G){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)K=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){let Pe=D.isArrayCamera?$t:ot;if(!_.frustumCulled||_.intersectsFrustum(Pe)){G&&yn.setFromMatrixPosition(_.matrixWorld).applyMatrix4(qt);let xe=ae.update(_),Ae=_.material;Ae.visible&&R.push(_,xe,Ae,K,yn.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Pe=D.isArrayCamera?$t:ot;if(!_.frustumCulled||_.intersectsFrustum(Pe)){let xe=ae.update(_),Ae=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),yn.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),yn.copy(xe.boundingSphere.center)),yn.applyMatrix4(_.matrixWorld).applyMatrix4(qt)),Array.isArray(Ae)){let De=xe.groups;for(let Qe=0,at=De.length;Qe<at;Qe++){let Le=De[Qe],lt=Ae[Le.materialIndex];lt&&lt.visible&&R.push(_,xe,lt,K,yn.z,Le,D)}}else Ae.visible&&R.push(_,xe,Ae,K,yn.z,null,D)}}}let _e=_.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)_u(_e[Pe],D,K,G)}function sp(_,D,K,G){let{opaque:H,transmissive:_e,transparent:Pe}=_;A.setupLightsView(K),Ut===!0&&te.setGlobalState(C.clippingPlanes,K),G&&Se.viewport(q.copy(G)),H.length>0&&Dl(H,D,K),_e.length>0&&Dl(_e,D,K),Pe.length>0&&Dl(Pe,D,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function rp(_,D,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Le=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new _i(1,1,{generateMipmaps:!0,type:Le?ts:li,minFilter:Qi,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let _e=A.state.transmissionRenderTarget[G.id],Pe=G.viewport||q;_e.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Ae=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(Y),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Pi&&P.render(K);let Qe=C.toneMapping;C.toneMapping=gs;let at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Ut===!0&&te.setGlobalState(C.clippingPlanes,G),Dl(_,K,G),je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let lt=0,tn=D.length;lt<tn;lt++){let Lt=D[lt],{object:Rt,geometry:Un,material:ke,group:$n}=Lt;if(ke.side===un&&Rt.layers.test(G.layers)){let yt=ke.side;ke.side=sn,ke.needsUpdate=!0,op(Rt,K,G,Un,ke,$n),ke.side=yt,ke.needsUpdate=!0,Le=!0}}Le===!0&&(je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e))}C.setRenderTarget(xe,Ae,De),C.setClearColor(Y,oe),at!==void 0&&(G.viewport=at),C.toneMapping=Qe}function Dl(_,D,K){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,_e=_.length;H<_e;H++){let Pe=_[H],{object:xe,geometry:Ae,group:De}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&G!==null&&(Qe=G),xe.layers.test(K.layers)&&op(xe,D,K,Ae,Qe,De)}}function op(_,D,K,G,H,_e){U!==null&&H.isNodeMaterial&&U.setObject(_,H),_.onBeforeRender(C,D,K,G,H,_e),_.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(C,D,K,G,_,_e),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,C.renderBufferDirect(K,D,G,H,_,_e),H.side=fr,H.needsUpdate=!0,C.renderBufferDirect(K,D,G,H,_,_e),H.side=un):C.renderBufferDirect(K,D,G,H,_,_e),_.onAfterRender(C,D,K,G,H,_e)}function ap(_){let D=0;for(let K of _)K.texture!==null&&D++;return D}function pa(_,D,K){D.isScene!==!0&&(D=Ii);let G=Xe.get(_),H=A.state.lights,_e=A.state.shadowsArray,Pe=H.state.version,xe=ie.getParameters(_,H.state,_e,D,K,A.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(xe),De=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Qe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=T.get(_.envMap||G.environment,Qe),G.envMapRotation=G.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,De===void 0&&(_.addEventListener("dispose",wt),De=new Map,G.programs=De,G.programVariants=new Map);let at=De.get(Ae);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===Pe)return cp(_,xe),at}else xe.uniforms=ie.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,K,xe),_.onBeforeCompile(xe,C),at=ie.acquireProgram(xe,Ae),De.set(Ae,at),G.uniforms=xe.uniforms;let Le=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Le.clippingPlanes=te.uniform),cp(_,xe),G.needsLights=mx(_),G.lightsStateVersion=Pe,G.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=ap(A.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function fx(_,D,K,G,H){let _e=Xe.get(_),Pe=_e.currentProgram.id+","+G+","+H,xe=_e.programVariants.get(Pe);return xe===void 0?(xe=pa(_,D,K),_e.programVariants.set(Pe,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=H),xe}function lp(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Oo.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function cp(_,D){let K=Xe.get(_);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function dx(_,D,K,G,H){D.isScene!==!0&&(D=Ii),je.resetTextureUnits();let _e=D.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,xe=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ct.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=T.get(G.envMap||Pe,Ae),Qe=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,tn=!!K.morphAttributes.color,Lt=gs;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Lt=C.toneMapping);let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Un=Rt!==void 0?Rt.length:0,ke=Xe.get(G),$n=A.state.lights;if(Ut===!0&&(ii===!0||_!==B)){let Yt=_===B&&G.id===k;te.setState(G,_,Yt)}let yt=!1,Ar=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==$n.state.version||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==De||G.fog===!0&&ke.fog!==_e||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==at||ke.morphTargets!==Le||ke.morphNormals!==lt||ke.morphColors!==tn||ke.morphTargetsCount!==Un||ke.numLightProbeGrids!==ap(A.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==xe||ke.toneMapping!==Lt)&&(Ar=!0):(yt=!0,ke.__version=G.version);let Fn=ke.currentProgram;(yt===!0||Ar===!0)&&(Fn=Ar===!0?fx(G,D,H,xe,Lt):pa(G,D,H),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Fn,ke));let zl=!1,tr=!1,Er=!1,mt=Fn.getUniforms(),En=ke.uniforms;if(Se.useProgram(Fn.program)&&(zl=!0,tr=!0,Er=!0),G.id!==k&&(k=G.id,tr=!0),zl||B!==_){Se.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",_.projectionMatrix),mt.setValue(F,"viewMatrix",_.matrixWorldInverse);let _n=mt.map.cameraPosition;_n!==void 0&&_n.setValue(F,hs.setFromMatrixPosition(_.matrixWorld)),Vt.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),B!==_&&(B=_,tr=!0,Er=!0)}if(ke.needsLights&&($n.state.sunShadowMap.length>0&&mt.setValue(F,"sunShadowMap",$n.state.sunShadowMap,je),$n.state.directionalShadowMap.length>0&&mt.setValue(F,"directionalShadowMap",$n.state.directionalShadowMap,je),$n.state.spotShadowMap.length>0&&mt.setValue(F,"spotShadowMap",$n.state.spotShadowMap,je),$n.state.pointShadowMap.length>0&&mt.setValue(F,"pointShadowMap",$n.state.pointShadowMap,je)),H.isSkinnedMesh){mt.setOptional(F,H,"bindMatrix"),mt.setOptional(F,H,"bindMatrixInverse");let Yt=H.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),mt.setValue(F,"boneTexture",Yt.boneTexture,je))}H.isBatchedMesh&&(mt.setOptional(F,H,"batchingTexture"),mt.setValue(F,"batchingTexture",H._matricesTexture,je),mt.setOptional(F,H,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",H._indirectTexture,je),mt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",H._colorsTexture,je));let Xi=K.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&ne.update(H,K,Fn),(tr||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,mt.setValue(F,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(En.envMapIntensity.value=D.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=oS()),tr){if(mt.setValue(F,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&px(En,Er),_e&&G.fog===!0&&de.refreshFogUniforms(En,_e),de.refreshMaterialUniforms(En,G,Te,Ie,A.state.transmissionRenderTarget[_.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Yt=M,_n=0;for(let Ts of A.state.lightProbeGridArray)Ts.texture!==null&&(Yt.textures[_n]=Ts.texture,Yt.min[_n]=Ts.boundingBox.min,Yt.max[_n]=Ts.boundingBox.max,Yt.resolution[_n]=Ts.resolution,_n++);for(let Ts in Yt)Yt[Ts].length=_n;En.probesSH.value=Yt.textures,En.probesMin.value=Yt.min,En.probesMax.value=Yt.max,En.probesResolution.value=Yt.resolution}Oo.upload(F,lp(ke),En,je)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Oo.upload(F,lp(ke),En,je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(F,"center",H.center),mt.setValue(F,"modelViewMatrix",H.modelViewMatrix),mt.setValue(F,"normalMatrix",H.normalMatrix),mt.setValue(F,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Yt=G.uniformsGroups;for(let _n=0,Ts=Yt.length;_n<Ts;_n++){let up=Yt[_n];Be.update(up,Fn),Be.bind(up,Fn)}}return Fn}function px(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function mx(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(_,D,K){let G=Xe.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xe.get(_.texture).__webglTexture=D,Xe.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let K=Xe.get(_);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,K=0){re=_,J=D,Z=K;let G=null,H=!1,_e=!1;if(_){let xe=Xe.get(_);if(xe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),q.copy(_.viewport),se.copy(_.scissor),Re=_.scissorTest,Se.viewport(q),Se.scissor(se),Se.setScissorTest(Re),k=-1;return}else if(xe.__webglFramebuffer===void 0)je.setupRenderTarget(_);else if(xe.__hasExternalTextures)je.rebindTextures(_,Xe.get(_.texture).__webglTexture,Xe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Qe=_.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&Xe.has(Qe)&&(_.width!==Qe.image.width||_.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(_)}}let Ae=_.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let De=Xe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(De[D])?G=De[D][K]:G=De[D],H=!0):_.samples>0&&je.useMultisampledRTT(_)===!1?G=Xe.get(_).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[K]:G=De,q.copy(_.viewport),se.copy(_.scissor),Re=_.scissorTest}else q.copy(Fe).multiplyScalar(Te).floor(),se.copy(ft).multiplyScalar(Te).floor(),Re=gt;if(K!==0&&(G=O),Se.bindFramebuffer(F.FRAMEBUFFER,G)&&Se.drawBuffers(_,G),Se.viewport(q),Se.scissor(se),Se.setScissorTest(Re),H){let xe=Xe.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,xe.__webglTexture,K)}else if(_e){let xe=D;for(let Ae=0;Ae<_.textures.length;Ae++){let De=Xe.get(_.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,De.__webglTexture,K,xe)}}else if(_!==null&&K!==0){let xe=Xe.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,K)}k=-1};function hp(_){let D=Xe.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=Vt.textureFormatReadable(_.format),D.__typeReadable=Vt.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,K,G,H,_e,Pe,xe=0){if(!(_&&_.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Se.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let De=_.textures[xe],Qe=De.format,at=De.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let Le=hp(De);if(Le.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-G&&K>=0&&K<=_.height-H&&F.readPixels(D,K,G,H,ue.convert(Qe),ue.convert(at),_e)}finally{let De=re!==null?Xe.get(re).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(_,D,K,G,H,_e,Pe,xe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(D>=0&&D<=_.width-G&&K>=0&&K<=_.height-H){Se.bindFramebuffer(F.FRAMEBUFFER,Ae);let De=_.textures[xe],Qe=De.format,at=De.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);let Le=hp(De);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(D,K,G,H,ue.convert(Qe),ue.convert(at),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let tn=re!==null?Xe.get(re).__webglFramebuffer:null;Se.bindFramebuffer(F.FRAMEBUFFER,tn);let Lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cm(F,Lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(lt),F.deleteSync(Lt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,K=0){let G=Math.pow(2,-K),H=Math.floor(_.image.width*G),_e=Math.floor(_.image.height*G),Pe=D!==null?D.x:0,xe=D!==null?D.y:0;je.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Pe,xe,H,_e),Se.unbindTexture()},this.copyTextureToTexture=function(_,D,K=null,G=null,H=0,_e=0){let Pe,xe,Ae,De,Qe,at,Le,lt,tn,Lt=_.isCompressedTexture?_.mipmaps[_e]:_.image;if(K!==null)Pe=K.max.x-K.min.x,xe=K.max.y-K.min.y,Ae=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,Qe=K.min.y,at=K.isBox3?K.min.z:0;else{let mt=Math.pow(2,-H);Pe=Math.floor(Lt.width*mt),xe=Math.floor(Lt.height*mt),_.isDataArrayTexture?Ae=Lt.depth:_.isData3DTexture?Ae=Math.floor(Lt.depth*mt):Ae=1,De=0,Qe=0,at=0}G!==null?(Le=G.x,lt=G.y,tn=G.z):(Le=0,lt=0,tn=0);let Rt=ue.convert(D.format),Un=ue.convert(D.type),ke;D.isData3DTexture?(je.setTexture3D(D,0),ke=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(je.setTexture2DArray(D,0),ke=F.TEXTURE_2D_ARRAY):(je.setTexture2D(D,0),ke=F.TEXTURE_2D),Se.activeTexture(F.TEXTURE0),Se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),Se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Se.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let $n=Se.getParameter(F.UNPACK_ROW_LENGTH),yt=Se.getParameter(F.UNPACK_IMAGE_HEIGHT),Ar=Se.getParameter(F.UNPACK_SKIP_PIXELS),Fn=Se.getParameter(F.UNPACK_SKIP_ROWS),zl=Se.getParameter(F.UNPACK_SKIP_IMAGES);Se.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,De),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let tr=_.isDataArrayTexture||_.isData3DTexture,Er=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let mt=Xe.get(_),En=Xe.get(D),Xi=Xe.get(mt.__renderTarget),Yt=Xe.get(En.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,Xi.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let _n=0;_n<Ae;_n++)tr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(_).__webglTexture,H,at+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,_e,tn+_n)),F.blitFramebuffer(De,Qe,De+Pe,Qe+xe,Le,lt,Le+Pe,lt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Xe.has(_)){let mt=Xe.get(_),En=Xe.get(D);Se.bindFramebuffer(F.READ_FRAMEBUFFER,I),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let Xi=0;Xi<Ae;Xi++)tr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,H,at+Xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,H),Er?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,_e,tn+Xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,_e),H!==0?F.blitFramebuffer(De,Qe,De+Pe,Qe+xe,Le,lt,Le+Pe,lt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Er?F.copyTexSubImage3D(ke,_e,Le,lt,tn+Xi,De,Qe,Pe,xe):F.copyTexSubImage2D(ke,_e,Le,lt,De,Qe,Pe,xe);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Er?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(ke,_e,Le,lt,tn,Pe,xe,Ae,Rt,Un,Lt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,_e,Le,lt,tn,Pe,xe,Ae,Rt,Lt.data):F.texSubImage3D(ke,_e,Le,lt,tn,Pe,xe,Ae,Rt,Un,Lt):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Le,lt,Pe,xe,Rt,Un,Lt.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Le,lt,Lt.width,Lt.height,Rt,Lt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Le,lt,Pe,xe,Rt,Un,Lt);Se.pixelStorei(F.UNPACK_ROW_LENGTH,$n),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,Ar),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Fn),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,zl),_e===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),Se.unbindTexture()},this.initRenderTarget=function(_){Xe.get(_).__webglFramebuffer===void 0&&je.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?je.setTextureCube(_,0):_.isData3DTexture?je.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?je.setTexture2DArray(_,0):je.setTexture2D(_,0),Se.unbindTexture()},this.resetState=function(){J=0,Z=0,re=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Bs={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Qn=z,vs=si,lS=Ui,w={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},pn=.085,Kf=Bs.names,Bt=Kf.map(n=>new Qn(...Bs.bones[n])),jn=n=>Kf.indexOf(n),qf=new Qn(1,0,0),p0=new Qn(0,1,0),ll=new Qn(0,0,1),pr=35*Math.PI/180,In={th:Bt[jn("thighL")].distanceTo(Bt[jn("shinL")]),sh:Bt[jn("shinL")].distanceTo(Bt[jn("footL")]),ua:Bt[jn("armL")].distanceTo(Bt[jn("foreL")]),fa:Bt[jn("foreL")].distanceTo(Bt[jn("handL")])},Gs=new Qn,cl=new Qn,cS=new Qn,zh=new Qn,Yf=new Qn,Vs=new vs,hl=new vs,Uh=new vs,Fh=new lS,m0=new et;function Oh(n,e,t){zh.copy(e).negate(),Yf.crossVectors(zh,t).normalize();let i=cS.crossVectors(Yf,zh).normalize();return m0.makeBasis(Yf,zh,i),n.setFromRotationMatrix(m0)}var ns=()=>{let n=new Float32Array(w.N);return n[w.L]=.095,n[w.R]=-.095,n[w.L+1]=n[w.R+1]=pn,n};function Hh(){return Kf.map((n,e)=>{let t=new Co;return t.name=n,t.position.copy(Bt[e]),t})}var g0=()=>Bt.map(n=>new et().makeTranslation(-n.x,-n.y,-n.z)),ul=new vs,mr=new vs,$f=new vs,Zf=new vs,Ho=new Qn,Bh=new Qn,gr=new Qn,Gh=new vs,Oi=new Qn,Hs=new Qn;function Wh(n,e){ul.setFromEuler(Fh.set(e[w.ppitch],e[w.pyaw],e[w.proll],"YXZ")),mr.setFromEuler(Fh.set(e[w.cpitch],e[w.cyaw],e[w.croll],"YXZ")),$f.slerpQuaternions(ul,mr,.5);let t=n[0];t.position.copy(Bt[0]).add(Gs.set(e[w.px],e[w.py],e[w.pz])),t.quaternion.copy(ul);let i=n[1];i.position.copy(Bt[1]).sub(Bt[0]).applyQuaternion(ul).add(t.position),i.quaternion.copy($f);let s=n[2];s.position.copy(Bt[2]).sub(Bt[1]).applyQuaternion($f).add(i.position),s.quaternion.copy(mr),Zf.setFromEuler(Fh.set(e[w.hpitch],e[w.hyaw],0,"YXZ"));let r=n[3];r.position.copy(Bt[3]).sub(Bt[2]).applyQuaternion(mr).add(s.position),r.quaternion.slerpQuaternions(mr,Zf,.45);let o=n[4];o.position.copy(Bt[4]).sub(Bt[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Zf);for(let a=0;a<2;a++){let l=a?-1:1,c=a?w.R:w.L,h=a?"R":"L",f=a?Vh.R:Vh.L;Ho.copy(Bt[f]).sub(Bt[0]).applyQuaternion(ul).add(t.position),gr.set(e[c],e[c+1],e[c+2]),Oi.subVectors(gr,Ho);let u=Oi.length(),d=(In.th+In.sh)*.9995;u>d&&(Oi.multiplyScalar(d/u),gr.copy(Ho).add(Oi),u=d),Oi.divideScalar(u);let m=l*e[c+6];Hs.set(Math.sin(m),0,Math.cos(m)).applyQuaternion(Vs.setFromAxisAngle(p0,e[w.pyaw]*.6)),Hs.addScaledVector(Oi,-Hs.dot(Oi)),Hs.lengthSq()<.02&&Hs.set(0,Oi.z>0?1:-1,0).addScaledVector(Oi,-Oi.y*(Oi.z>0?1:-1)),Hs.normalize();let y=(In.th*In.th+u*u-In.sh*In.sh)/(2*u),g=Math.sqrt(Math.max(0,In.th*In.th-y*y));Bh.copy(Ho).addScaledVector(Oi,y).addScaledVector(Hs,g);let p=n[f],S=n[f+1],E=n[f+2],M=n[f+3];p.position.copy(Ho),Oh(p.quaternion,Gs.subVectors(Bh,Ho).normalize(),Hs),S.position.copy(Bh),Oh(S.quaternion,Gs.subVectors(gr,Bh).normalize(),Hs),Gh.setFromEuler(Fh.set(e[c+3],l*e[c+4],l*e[c+5],"YXZ")),E.position.copy(gr),E.quaternion.copy(Gh),M.position.copy(Bt[f+3]).sub(Bt[f+2]).applyQuaternion(Gh).add(gr);let R=gr.y<.24&&e[c+3]>0?Math.min(e[c+3],.75)*Ih.smoothstep(.26-gr.y,0,.08):0;M.quaternion.copy(Gh).multiply(Vs.setFromAxisAngle(qf,-R));let A=a?w.AR:w.AL,x=a?Vh.AR:Vh.AL,b=n[x],L=n[x+1],C=n[x+2];b.position.copy(Bt[x]).sub(Bt[2]).applyQuaternion(mr).add(s.position),hl.setFromAxisAngle(ll,l*e[A+1]).multiply(Vs.setFromAxisAngle(qf,-e[A])).multiply(Vs.setFromAxisAngle(p0,-l*e[A+2])),Uh.copy(mr).multiply(hl);let N=Vs.setFromAxisAngle(ll,-l*pr);if(b.quaternion.copy(Uh).multiply(N),Gs.set(0,-In.ua,0).applyQuaternion(Uh).add(b.position),L.position.copy(Gs),hl.copy(Uh).multiply(Vs.setFromAxisAngle(qf,-e[A+3])),L.quaternion.copy(hl).multiply(Vs.setFromAxisAngle(ll,-l*pr)),C.position.set(0,-In.fa,0).applyQuaternion(hl).add(L.position),C.quaternion.copy(L.quaternion),e[w.hold]>.001){let U=e[w.hold];cl.set(e[w.hx]+l*e[w.spread],e[w.hy],e[w.hz]).sub(b.position);let O=cl.length(),I=(In.ua+In.fa)*.995;O>I&&(cl.multiplyScalar(I/O),O=I);let X=cl.clone().divideScalar(O),J=new Qn(l*.75,-.55,-.35).applyQuaternion(mr);J.addScaledVector(X,-J.dot(X)).normalize();let Z=(In.ua**2+O*O-In.fa**2)/(2*O),re=Math.sqrt(Math.max(0,In.ua**2-Z*Z)),k=b.position.clone().addScaledVector(X,Z).addScaledVector(J,re),B=b.position.clone().add(cl),q=J.clone().negate(),se=Oh(new vs,k.clone().sub(b.position).normalize(),q).multiply(Vs.setFromAxisAngle(ll,-l*pr)),Re=Oh(new vs,B.clone().sub(k).normalize(),q).multiply(Vs.setFromAxisAngle(ll,-l*pr));b.quaternion.slerp(se,U),Gs.set(l*Math.sin(pr),-Math.cos(pr),0).applyQuaternion(b.quaternion),L.position.copy(b.position).addScaledVector(Gs,In.ua),L.quaternion.slerp(Re,U),Gs.set(l*Math.sin(pr),-Math.cos(pr),0).applyQuaternion(L.quaternion),C.position.copy(L.position).addScaledVector(Gs,In.fa),C.quaternion.copy(L.quaternion)}}}var Vh={L:jn("thighL"),R:jn("thighR"),AL:jn("armL"),AR:jn("armR")},ZT=jn("head"),KT=jn("handL"),JT=jn("handR");var{sin:ci,cos:jf,abs:Qf,min:ed,max:Xh,PI:Mi,exp:e3,sign:t3,hypot:n3,atan2:i3}=Math,Wo=Mi*2,Ws=n=>ed(1,Xh(0,n)),We=(n,e,t)=>(t=Ws((t-n)/(e-n)),t*t*(3-2*t)),Ne=(n,e,t)=>n+(e-n)*t,Jf=Mi/180,td=(n,e)=>{let t=(e-n)%Wo;return t>Mi&&(t-=Wo),t<-Mi&&(t+=Wo),t},fl=(n,e,t,i)=>{for(let s=0;s<w.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};function xt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[o,a]=n[i+1],l=o-s,c=(e-s)/l,h=i?(a-n[i-1][1])/(o-n[i-1][0])*l:0,f=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*l:0;return r+c*(h+c*(-3*r+3*a-2*h-f+c*(2*r-2*a+h+f)))}function _s(n,e,t=0,i=0){let s=ci(e*2.1+t*3);n.set(ns());let r=.03+i*.05;n[w.py]=-.035-i*.13+s*.004,n[w.px]=ci(e*.9+t)*.012,n[w.cpitch]=.05+i*.42+s*.012,n[w.ppitch]=i*.22,n[w.hpitch]=-i*.05,n[w.pz]=-i*.05;for(let[o,a]of[[w.L,1],[w.R,-1]])n[o]=a*(.105+r),n[o+1]=pn,n[o+2]=a*.03,n[o+4]=.22,n[o+6]=.2;for(let o of[w.AL,w.AR])n[o]=.12+i*.55+s*.02,n[o+1]=.16+i*.42,n[o+3]=.35+i*.55,n[o+2]=.3;return n}var x0=[0,0],is={y:0,d:0,t:0};function hS(n,e,t,i,s){if(n<e){let r=n/e;is.d=Ne(t,-t,r);let o=We(.62,1,r);is.y=pn+o*(.055+.045*s),is.t=o*(.75+.25*s)-We(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),o=r*r*(3-2*r)*.75+r*.25;is.d=Ne(-t,t*(1+.12*s*(1-r)),o);let a=ci(Mi*ed(1,r*1.18))*(1-r*.35);is.y=pn+.1*(1-We(0,.25,r))*1+i*a,is.t=Ne(1,-.28,We(.1,.75,r))+s*.55*a*(1-r)}}function nd(n,e,t,i,s,r={}){let o=We(1.2,5.2,e),a=.42+.17*e,l=Ne(.6,.36,We(.5,5,e)),c=a*l,h=Ne(.07,.36,o);n.set(ns());let f=jf(Wo*2*s),u=r.low||0,d=0;for(let[y,g]of[[w.L,1],[w.R,-1]]){let p=(s+d++*.5)%1;hS(p,l,c,h,o);let S=Ne(.095,.052,o)+Qf(t)*.05;n[y]=g*S+t*is.d,n[y+2]=i*is.d+.02*o,n[y+1]=is.y,n[y+3]=is.t*i,n[y+4]=.1,n[y+6]=.06,x0[d-1]=is.d/c}let m=x0[0];n[w.py]=-.04-.035*o+.024*o*-f*-1+.008*f-u*.08,n[w.pz]=-.02*o,n[w.pyaw]=-m*.17*o*i,n[w.ppitch]=.1*o,n[w.proll]=.05*o*ci(Wo*s+.6),n[w.cpitch]=Ne(.05,.27,o)*Xh(.25,i)+u*.25,n[w.cyaw]=m*.24*(.3+.7*o)*i,n[w.croll]=-n[w.proll]*.7,n[w.hpitch]=.02,n[w.hyaw]=0;for(let[y,g]of[[w.AL,-1],[w.AR,1]]){let p=g*m;n[y]=.12*o+p*Ne(.28,.92,o),n[y+1]=Ne(.14,.2,o)+(p<0?.1*o:0),n[y+3]=Ne(.35,1.55,o)+(p>0?.25*o:-.15*o),n[y+2]=.35*o+(p>0?.35*o:0)}return n}var id=n=>n/(2*(.42+.17*n)),qh={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},sd={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function rd(n,e,t){let i=qh[e.style],s=e.foot,r=s>0?w.L:w.R,o=s>0?w.R:w.L,a=s>0?w.AR:w.AL,l=s>0?w.AL:w.AR,c=t/i,h=e.pow??.8,f=ci(e.dir),u=jf(e.dir),d=u,m=-f,y=(X,J)=>[e.bx+f*X+d*J,e.bz+u*X+m*J],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,S=y(-.03,-s*.21);n[o]=S[0],n[o+2]=S[1]-(e.slip||0),n[o+1]=pn+.05*(1-We(.1,.5,c))+(c>1.5?.05*We(1.5,2,c)*h:0),n[o+3]=-.18*(1-We(.2,.55,c))+.5*We(1.35,2,c)*h,n[o+4]=-s*-e.dir*1+0,n[o+6]=.1;let E,M,R,A,x,b=0;g==="pass"?(E=xt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),M=xt([[0,s*.06],[1,0],[2.9,s*.1]],c),R=xt([[0,pn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,pn]],c),A=-.12,x=We(.2,.8,c)*(1-We(1.8,2.8,c))*78*Jf):g==="curl"?(E=xt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),M=xt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),R=xt([[0,pn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,pn]],c),A=xt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),x=We(.3,.9,c)*(1-We(1.3,2.4,c))*52*Jf,b=-.18*We(.6,1,c)*(1-We(1.3,2,c))):g==="chip"?(E=xt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),M=0,R=xt([[0,pn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,pn]],c),A=xt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),x=.12):(E=xt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),M=xt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),R=xt([[0,pn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,pn]],c),A=xt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),x=We(.4,.9,c)*(1-We(1.2,2,c))*.24);let L=y(E,M);n[r]=L[0],n[r+2]=L[1],n[r+1]=Xh(pn*.8,R),n[r+3]=A,n[r+4]=x+s*e.dir,n[r+5]=b,n[r+6]=x*.62+.12*We(.2,.6,c)*(1-We(.9,1.2,c));let C=g==="pass"?.45:g==="chip"?.6:1,N=xt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*C;n[w.pyaw]=e.dir*.8-s*-1*N*-1,n[w.cyaw]=e.dir*.7+s*xt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*C*1;let U=S[0]*.62,O=S[1]*.55;n[w.px]=Ne(n[w.px],U,We(0,.6,c)*(1-We(2,3,c))),n[w.pz]=Ne(n[w.pz],O-.13*We(.1,.6,c)*C+.12*We(1,1.7,c)*C,We(0,.6,c)*(1-We(2.2,3,c))),n[w.py]=-.075-.03*We(0,.7,c)*(1-We(1,1.6,c))+.03*We(1.1,1.8,c)*(1-We(2,2.8,c))*h,n[w.ppitch]=xt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*C],[3,.03]],c),n[w.proll]=s*xt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*C*(g==="curl"?1.35:1),n[w.cpitch]=xt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(e.h>.5?.4:1)-(e.h>.5?.1*We(.6,1.2,c):0),n[w.croll]=s*xt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*C*(g==="curl"?1.5:1),n[w.hyaw]=e.dir*.5*We(1.2,1.9,c),n[w.hpitch]=.42*We(.1,.5,c)*(1-We(1.25,1.7,c));let I=C;return n[a]=xt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),n[a+1]=xt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*I+(1-I)*.4,n[a+3]=xt([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),n[a+2]=0,n[l]=xt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*I,n[l+1]=xt([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*I,n[l+3]=.55,n[l+2]=0,n}var y0=.34;function od(n,e,t){let i=e.dir<0?-1:1,s=Qf(e.dir),r=We(0,.16,t),o=We(.12,.36,t),a=We(.42,.66,t),l=We(1.25,1.8,t),c=s*(72+14*a)*Jf*o*(1-l);_s(n,t,0,.9*(1-l));let h=e.high*.62*ci(Mi*Ws((t-.12)/.62))*s+(1-s)*e.high*.35*ci(Mi*Ws((t-.1)/.6)),f=s*(1-l);n[w.rroll]=-i*c,n[w.ry]=h+f*Ne(0,.115,o)*1;let u=i>0?w.L:w.R,d=i>0?w.R:w.L;return n[w.py]=Ne(n[w.py],-.05,o*f)-.08*r*(1-o),n[u+1]=Ne(n[u+1],.16,o*f),n[u+2]=Ne(n[u+2],-.18,o*f),n[u+3]=Ne(0,.7,o*f),n[d+1]=Ne(n[d+1],.34,o*f),n[d]=Ne(n[d],i*-.12,o*f),n[d+2]=Ne(n[d+2],.1,o*f),n[d+3]=Ne(0,.5,o*f),n[w.cpitch]=Ne(n[w.cpitch],.12,o),n[w.croll]=-i*.22*o*f,n[w.hpitch]=0,n[w.hold]=We(.06,.28,t)*(1-l),n[w.hx]=Ne(0,i*.05,s*o),n[w.hy]=Ne(.95+e.high*.75,1.72,s*o),n[w.hz]=Ne(.36,.2,o),n[w.spread]=.1,n}function uS(n,e=1){return n[w.hold]=e,n[w.hx]=0,n[w.hy]=1.02,n[w.hz]=.27,n[w.spread]=.105,n[w.cpitch]=Xh(n[w.cpitch],.1),n}function fS(n,e){let t=e/.5;return _s(n,e),n[w.AR]=xt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[w.AR]=xt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[w.AR+3]=xt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[w.AR+1]=.25,n[w.AL]=xt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[w.cyaw]=xt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[w.cpitch]=xt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[w.L+2]=.18,n[w.R+2]=-.16,n}function ad(n,e,t){let i=We(0,.16,t),s=We(.55,.95,t),r=i*(1-s),o=e.foot||1,a=o>0?w.L:w.R,l=o>0?w.R:w.L;return _s(n,t),n[w.py]=Ne(n[w.py],-.6,r),n[w.pz]=-.28*r,n[w.ppitch]=-.85*r,n[w.cpitch]=Ne(.05,-.52,r),n[w.hpitch]=.1,n[w.proll]=o*.25*r,n[a]=Ne(n[a],o*.04,r),n[a+1]=Ne(pn,.13,r),n[a+2]=Ne(0,.52,r),n[a+3]=Ne(0,-.5,r),n[l]=Ne(n[l],-o*.12,r),n[l+1]=Ne(pn,.1,r),n[l+2]=Ne(0,.1,r),n[l+3]=Ne(0,.5,r),n[l+6]=.9*r,n[w.AL]=Ne(.1,-.7,r),n[w.AR]=Ne(.1,-.7,r),n[w.AL+1]=n[w.AR+1]=Ne(.2,.85,r),n[w.AL+3]=n[w.AR+3]=.35,n}function dS(n,e,t){let i=We(0,.1,t)*(1-We(.22,.42,t)),s=e.foot>0?w.L:w.R;return n[s]=Ne(n[s],e.bx,i),n[s+2]=Ne(n[s+2],ed(.55,e.bz),i),n[s+1]=Ne(n[s+1],.12,i),n[s+3]=Ne(n[s+3],-.1,i),n[w.py]-=.1*i,n[w.pz]+=.1*i,n[w.cpitch]+=.2*i,n[w.AL+1]+=.5*i,n[w.AR+1]+=.5*i,n}function ld(n,e){let t=ci(Mi*Ws(e/.75));return n[w.cpitch]+=.7*t,n[w.py]-=.1*t,n[w.AL]+=1.1*t,n[w.AR]+=.9*t,n[w.AL+1]+=.7*t,n[w.AR+1]+=.8*t,n[w.hpitch]+=.2*t,n}function cd(n,e,t){let i=Ws(e/.42),s=ci(Mi*i),r=t>0?w.L:w.R,o=-Mi*.75+i*Wo*.8;return n[r]=Ne(n[r],t*(.02+.22*jf(o+Mi*.5)),s),n[r+2]=Ne(n[r+2],.36+.17*ci(o+Mi*.5),s),n[r+1]=Ne(n[r+1],.27,s),n[r+3]=Ne(n[r+3],.3,s),n[w.pyaw]+=-t*.35*s,n[w.cyaw]+=t*.45*s,n[w.croll]+=-t*.2*s,n[w.px]+=t*.06*s,n[w.py]-=.04*s,n[w.AL+1]+=.6*s,n[w.AR+1]+=.6*s,n}function hd(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,o=ci(Mi*Ws((r-.22)/.6));_s(n,t);let a=We(0,.18,r)*(1-We(.2,.3,r))+We(.82,.9,r)*(1-We(.92,1,r));n[w.ry]=.34*o,n[w.py]-=.13*a;for(let c of[w.L,w.R])n[c+3]=.8*o,n[c+1]=pn+.05*o,n[c+2]=-.14*o;let l=We(.12,.3,r)*(1-We(.85,1,r));n[w.AL]=Ne(1.2,2.9,l),n[w.AR]=Ne(1.2,2.9,l),n[w.AL+1]=n[w.AR+1]=.32,n[w.AL+3]=n[w.AR+3]=Ne(1.3,.35,l),n[w.hpitch]=-.25*o,n[w.cpitch]=-.1*o}else if(e==="slide"){let r=We(0,.3,t);_s(n,t),n[w.py]=Ne(-.035,-.4,r),n[w.ppitch]=-.22*r,n[w.cpitch]=-.42*r,n[w.hpitch]=-.35*r;for(let[a,l]of[[w.L,1],[w.R,-1]])n[a]=l*Ne(.1,.16,r),n[a+2]=Ne(0,-.38,r),n[a+1]=Ne(pn,.07,r),n[a+3]=1.45*r,n[a+6]=.25;let o=ci(t*9)*.08;n[w.AL]=n[w.AR]=Ne(.2,.55+o,r),n[w.AL+1]=n[w.AR+1]=Ne(.2,1.75+o,r),n[w.AL+3]=n[w.AR+3]=Ne(.4,.35,r)}else if(e==="pump"){_s(n,t);let r=Qf(ci(s*5));n[w.py]-=.03*r,n[w.AR]=Ne(1.9,2.6,r),n[w.AR+1]=.2,n[w.AR+3]=Ne(1.7,1,r),n[w.AL]=.5,n[w.AL+3]=1.4,n[w.AL+1]=.3,n[w.cyaw]=-.25,n[w.hpitch]=-.15,n[w.croll]=.08*ci(s*5)}else e==="sad"&&(_s(n,t),n[w.cpitch]=.22,n[w.hpitch]=.55,n[w.AL]=n[w.AR]=.5,n[w.AL+1]=n[w.AR+1]=.62,n[w.AL+3]=n[w.AR+3]=1.75,n[w.AL+2]=n[w.AR+2]=.9);return n}var{sin:r3,cos:o3,abs:a3,min:l3,max:c3,hypot:h3,atan2:u3,PI:f3,sign:d3,sqrt:p3,exp:m3}=Math,hi=8,j=14,v0=(n,e)=>{hi=n,j=e},Wn=2.05,rn=2,_0=4,b0=(n,e)=>{Wn=n,rn=e},dt=.115;var dl=1.05;var wi=1.15;var pS=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],S0=(n,e)=>{_0=n,pS=e};v0(17,26);b0(2.6,2.15);S0(11,Array.from({length:10},()=>[0,0]));var wn={},Xs=null,It=Bs.heads,M0=Object.keys(It.pos);function w0(n){for(let[o,a]of Object.entries(Bs.meshes)){let l=new Ct,c=new Int16Array(n,a.pos,a.n*3),h=new Float32Array(a.n*3);for(let f=0;f<h.length;f++)h[f]=c[f]/2e4;if(l.setAttribute("position",new st(h,3)),l.setAttribute("normal",new ar(new kr(new Int8Array(n,a.nrm,a.n*4),4),3,0,!0)),l.setAttribute("za",new st(new Uint8Array(n,a.za,a.n*2),2)),a.one||(l.setAttribute("skinIndex",new st(new Uint8Array(n,a.si,a.n*4),4)),l.setAttribute("skinWeight",new st(new Uint8Array(n,a.sw,a.n*4),4,!0))),a.one){let f=new Uint8Array(a.n*4),u=new Uint8Array(a.n*4);for(let g=0;g<a.n;g++)f[g*4]=a.one,u[g*4]=255;l.setAttribute("skinIndex",new st(f,4)),l.setAttribute("skinWeight",new st(u,4,!0)),l.setAttribute("can",new st(new Int16Array(n,a.can,a.n*3),3));let d=new Uint16Array(n,a.idx,a.t*3),m=d.length-a.dbl,y=new Uint16Array(d.length+m);y.set(d);for(let g=0;g<m;g+=3)y[d.length+g]=d[a.dbl+g],y[d.length+g+1]=d[a.dbl+g+2],y[d.length+g+2]=d[a.dbl+g+1];l.setIndex(new st(y,1))}else l.setIndex(new st(new Uint16Array(n,a.idx,a.t*3),1));l.boundingSphere=new ri(new z(0,.8,0),2.2),wn[o]=l}let e=It.n,t=(o,a,l,c)=>new st(new o(n,a,e*l),l,c),i={za:t(Uint8Array,It.za,2),skinIndex:t(Uint8Array,It.si,4),skinWeight:t(Uint8Array,It.sw,4,!0),can:t(Int16Array,It.can,3),dS:t(Int16Array,It.dS,3),dB:t(Int16Array,It.dB,3),nS:t(Int8Array,It.nS,4,!0)},s=[new st(new Uint16Array(n,It.idx,It.t*3),1),new st(new Uint16Array(n,It.lo,It.tl*3),1)];for(let o of M0){let a=new Int16Array(n,It.pos[o],e*3),l=new Float32Array(e*3);for(let f=0;f<l.length;f++)l[f]=a[f]/2e4;let c=new st(l,3),h=t(Int8Array,It.nrm[o],4,!0);s.forEach((f,u)=>{let d=new Ct;d.setAttribute("position",c),d.setAttribute("normal",h);for(let m in i)d.setAttribute(m,i[m]);d.setIndex(f),d.boundingSphere=new ri(new z(0,.8,0),2.2),wn["head_"+o+(u?"_lo":"")]=d})}Xs=new Cn,Xs.flipY=!1,Xs.generateMipmaps=!0,Xs.minFilter=Qi,Xs.anisotropy=4;let r=new Image;r.onload=()=>{Xs.image=r,Xs.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(n,It.mask[0],It.mask[1])],{type:"image/webp"})),Xs.userData.ready=r.decode().catch(()=>{})}var ui=null;function T0(n,e){ui={};let t=s=>new st(new Uint16Array(n,e[s][0],e[s][1]),1),i=(s,r)=>{let o=new Ct;for(let a in s.attributes)o.setAttribute(a,s.attributes[a]);return o.setIndex(t(r)),o.boundingSphere=s.boundingSphere,o};ui.body=i(wn.mid,"mid"),ui.low=i(wn.low,"low");for(let s of M0)ui["head_"+s]=i(wn["head_"+s],"head"),ui["head_"+s+"_lo"]=i(wn["head_"+s],"headS");for(let s in e)s.startsWith("hair_")&&(ui[s]=i(wn[s],s))}var A0=n=>wn[n];var mS={};function gS(n){if(wn["head_"+n])return n;let[e,t]=n.split("+"),[i,s]=t.split("*"),r=+s||.5;if(!It.pos[e]||!It.pos[i])return e;let o=(u,d,m,y)=>{let g=new y(u.length);for(let p=0;p<g.length;p++)g[p]=u[p]+(d[p]-u[p])*m;return g},a=wn["head_"+e].attributes,l=wn["head_"+i].attributes,c=new st(o(a.position.array,l.position.array,r,Float32Array),3),h=new st(o(a.normal.array,l.normal.array,r,Int8Array),4,!0),f=(u,d,m)=>{if(!u||!u[m])return;let y=new Ct;for(let g in u[m].attributes)y.setAttribute(g,u[m].attributes[g]);y.setAttribute("position",c),y.setAttribute("normal",h),y.setIndex(u[m].index),y.boundingSphere=u[m].boundingSphere,u[d]=y};for(let u of["","_lo"])f(wn,"head_"+n+u,"head_"+e+u),f(ui,"head_"+n+u,"head_"+e+u);return mS[n]=1,It.fit[n]={s:o(It.fit[e].s,It.fit[i].s,r,Array),o:o(It.fit[e].o,It.fit[i].o,r,Array)},n}var fd=n=>n.head&&n.head.includes("+")?gS(n.head):n.head&&It.pos[n.head]?n.head:(()=>{let e=new Ce(n.skin),t=e.r*.3+e.g*.6+e.b*.1;return n.girl?t<.2?"zuri":t<.48?"lina":"ruby":(t<.2?"kofi":t<.4?"lian":"kian").replace("lian","kian")})(),xS="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",yS=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;function vS(n){let e={cSkin:{value:new Ce(n.skin)},cA:{value:new Ce(n.a)},cB:{value:new Ce(n.b)},cShorts:{value:new Ce(n.shorts)},cSock:{value:new Ce(n.socks)},cBoot:{value:new Ce(n.boots)},cSole:{value:new Ce(n.sole||"#f4f7fb")},cHair:{value:new Ce(n.hairColor)},cIris:{value:new Ce(n.iris||"#5b3a1e")},mask:{value:Xs},freck:{value:n.freckles?1:0},curl:{value:/curly|flat|puffs/.test(n.hair)?1:0},hairS:{value:new z(...It.fit[fd(n)].s)},hairO:{value:new z(...It.fit[fd(n)].o)},cBand:{value:new Ce(n.band||"#ffffff")},kit:{value:n.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ze},girl:{value:n.girl?1:0},cGlove:{value:new Ce(n.gloves||"#ffffff")},gloved:{value:n.gloves?1:0},sleeves:{value:n.sleeves?1:0},rimC:{value:new Ce("#9cc8ff")},rimP:{value:.55},glow:{value:0}},t=new ms({roughness:.6,metalness:0,envMapIntensity:.9});return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+xS).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+yS).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"player4",t}function _S(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(n.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,f]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-h:h,f);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,n.a),h.addColorStop(1,n.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let a=String(n.number),l=n.ink||"#fff",c=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=c,s.strokeText(a,512/2,262),s.fillStyle=l,s.fillText(a,512/2,262),n.name&&(s.font="400 48px Lilita One, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=c,s.strokeText(a,512/2,235),s.fillStyle=l,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=l,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Ns(i);return r.colorSpace=Rn,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}var Yh=class{constructor(e){this.look=e;let t=this.mat=vS({...e,kit:_S(e)});this.bones=Hh(),this.group=new zi,this.tilt=new zi,this.group.add(this.tilt),this.skel=new Fa(this.bones,g0());for(let r of this.bones)this.tilt.add(r);let i=(r,o,a)=>{let l=new Ua(wn[r],o);return l.bind(this.skel,new et),l.frustumCulled=!1,l.castShadow=a,l.receiveShadow=!a,this.tilt.add(l),l};this.body=i("body",t,!1),this.hn="head_"+fd(e),this.head=i(this.hn,t,!1),e.hair&&e.hair!=="none"&&(this.hair=i("hair_"+e.hair,t,!1)),e.band&&i("band",t,!1);let s=new Gn({colorWrite:!1,depthWrite:!1});if(this.shadow=i("low",s,!0),this.headS=i(this.hn+"_lo",s,!0),this.headS.receiveShadow=!1,this.shadow.receiveShadow=!1,e.hair&&e.hair!=="none"){let r=this.hairS=i("hair_"+e.hair,s,!0);r.receiveShadow=!1}this.pose=ns(),this.group.scale.setScalar(e.scale||1),this.nextBlink=1+Math.random()*3}detail(e){if(ui&&e===0){this.body.geometry=ui.body,this.head.geometry=ui[this.hn],this.shadow.geometry=ui.low,this.headS.geometry=ui[this.hn+"_lo"],this.hair&&(this.hair.geometry=ui["hair_"+this.look.hair],this.hairS.visible=!1);return}ui&&(this.shadow.geometry=wn.low,this.headS.geometry=wn[this.hn+"_lo"],this.hair&&(this.hair.geometry=wn["hair_"+this.look.hair],this.hairS.visible=!0)),this.body.geometry=wn[e?"body":"mid"],this.head.geometry=wn[this.hn+(e?"":"_lo")]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[w.ry],this.tilt.rotation.set(e[w.rpitch],0,e[w.rroll]),Wh(this.bones,e)}face(e,t){this.nextBlink-=t;let i=this.mat.userData.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}};function ei(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=E0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let m=E0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function E0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new st(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let y=h.getComponent(u,m);a.setComponent(u+f,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var xr=(n,e,t,i=!0)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Ns(s);return i&&(r.colorSpace=Rn),r.anisotropy=8,r};function pl(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var bS="Lilita One, Arial Black, sans-serif";var SS=()=>xr(64,64,n=>{n.clearRect(0,0,64,64),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(0,0,64,64)});function R0(n,e){return xr(2048,128,(t,i,s)=>{let r=0;n.forEach((o,a)=>{let l=i/n.length;t.fillStyle=e[a%e.length][0],t.fillRect(r,0,l+1,s),t.fillStyle=e[a%e.length][1],t.font="400 84px "+bS,t.textAlign="center",t.textBaseline="middle",t.fillText(o,r+l/2,s/2+4,l-30),r+=l}),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,0,i,10)})}var C0="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function MS(n){let e=A0("crowd"),t=e.attributes.position.count,i=Hh();Wh(i,n);for(let m of i)m.updateMatrix();let s=Bs.names.map(m=>new z(...Bs.bones[m])),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),l=new z,c=new z,h=new z,f=new z,u=new z;for(let m=0;m<t;m++){l.fromBufferAttribute(e.attributes.position,m),f.fromBufferAttribute(e.attributes.normal,m),h.set(0,0,0),u.set(0,0,0);for(let y=0;y<4;y++){let g=e.attributes.skinWeight.getComponent(m,y);if(!g)continue;let p=e.attributes.skinIndex.getComponent(m,y);c.copy(l).sub(s[p]).applyMatrix4(i[p].matrix),h.addScaledVector(c,g),c.copy(f).applyQuaternion(i[p].quaternion),u.addScaledVector(c,g)}h.toArray(r,m*3),u.normalize().toArray(o,m*3),a[m]=e.attributes.za.getX(m)}let d=new Ct;return d.setAttribute("position",new st(r,3)),d.setAttribute("normal",new st(o,3)),d.setAttribute("zone",new st(a,1)),d.setIndex(e.index),d}function I0(n,e,t){let i=pl(3),s=new zi,r=t?t.slice():[];if(!t){let u=(d,m)=>{for(let y=0;y<d;y++)i()<.9&&r.push(m(y))};for(let d=0;d<3;d++)for(let m of[-1,1])u(26,y=>[m*(hi+1.5+d*.95),.35+d*.5,-j+1+y*1.07+(i()-.5)*.4,-m*Math.PI/2]);for(let d=0;d<3;d++)u(18,m=>[-hi+.5+m*.93+(i()-.5)*.3,.35+d*.5,j+2.6+d*.95,Math.PI])}for(let u=r.length-1;u>0;u--){let d=i()*(u+1)|0;[r[u],r[d]]=[r[d],r[u]]}r.length=Math.min(r.length,e);let o=[0,1,2].map(u=>{let d=ns();return d[w.py]=-.02,u===0&&(d[w.AL]=d[w.AR]=2.7,d[w.AL+1]=d[w.AR+1]=.35,d[w.AL+3]=d[w.AR+3]=.4),u===1&&(d[w.AL]=d[w.AR]=1,d[w.AL+3]=d[w.AR+3]=1.2,d[w.AL+2]=d[w.AR+2]=.7),u===2&&(d[w.AL]=.2,d[w.AR]=2.6,d[w.AR+1]=.3,d[w.AR+3]=.5,d[w.AL+3]=1),MS(d)}),a=new Dr;a.onBeforeCompile=u=>{u.uniforms.uT=n.time,u.uniforms.uH=n.hype,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let l=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],c=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],h=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new Ce;for(let u=0;u<3;u++){let d=r.filter((S,E)=>E%3===u),m=new Oa(o[u],a,d.length),y=[new Float32Array(d.length*3),new Float32Array(d.length*3),new Float32Array(d.length*3)],g=new Float32Array(d.length),p=new Kt;d.forEach((S,E)=>{p.position.set(S[0],S[1],S[2]),p.rotation.y=S[3]+(i()-.5)*.6,p.scale.setScalar(.92+i()*.2),p.updateMatrix(),m.setMatrixAt(E,p.matrix),f.set(l[i()*l.length|0]).toArray(y[0],E*3),f.set(c[i()*c.length|0]).toArray(y[1],E*3),f.set(h[i()*h.length|0]).toArray(y[2],E*3),g[E]=i()}),m.geometry.setAttribute("iA",new oi(y[0],3)),m.geometry.setAttribute("iB",new oi(y[1],3)),m.geometry.setAttribute("iC",new oi(y[2],3)),m.geometry.setAttribute("iP",new oi(g,1)),m.frustumCulled=!1,s.add(m)}return s}function P0(n,e){let t=r=>new ms(r),i=[],s=SS();s.wrapS=s.wrapT=ds;for(let r of[1,-1]){let o=[];for(let m of[-Wn,Wn]){let y=new ai(.06,.06,rn,14);y.translate(m,rn/2,0),o.push(y);let g=new ai(.03,.03,wi,8);g.rotateX(Math.PI/2),g.translate(m,.03,r*wi/2),o.push(g);let p=new ai(.03,.03,rn,8);p.translate(m,rn/2,r*wi),o.push(p)}let a=new ai(.06,.06,Wn*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,rn,0),o.push(a);let l=e(ei(o),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});l.position.z=r*j;let c={hit:{value:new z(0,1,0)},amp:{value:0},ht:{value:9}},h=(m,y,g,p)=>{let S=new hn(m,y,Math.ceil(m*6),Math.ceil(y*6)),E=S.attributes.uv;for(let M=0;M<E.count;M++)E.setXY(M,E.getX(M)*m/.13,E.getY(M)*y/.13);return S},f=ei([h(Wn*2,rn).translate(0,rn/2,r*wi),h(wi,rn).rotateY(Math.PI/2).translate(Wn,rn/2,r*wi/2),h(wi,rn).rotateY(Math.PI/2).translate(-Wn,rn/2,r*wi/2),h(Wn*2,wi).rotateX(Math.PI/2).translate(0,rn,r*wi/2)]),u=new Gn({map:s,transparent:!0,side:un,opacity:.72,depthWrite:!1});u.onBeforeCompile=m=>{Object.assign(m.uniforms,c),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let d=new vt(f,u);d.position.z=r*j,d.renderOrder=4,n.add(d),i.push({k:r,u:c})}return i}function L0(n){let e=(1+Math.sqrt(5))/2,t=new ms({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let i=new vt(new ji(n,32,22),t);return i.castShadow=!0,i}function k0(){let e=new Ct,t=new Float32Array(156),i=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);e.setIndex(s),e.setAttribute("position",new st(t,3)),e.setAttribute("al",new st(i,1)),e.setAttribute("sd",new st(new Float32Array(52).map((f,u)=>u%2?1:-1),1));let r=new Mn({transparent:!0,depthWrite:!1,side:un,blending:zs,uniforms:{c:{value:new Ce("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new vt(e,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],l=new z,c=new z,h=new z;return o.push=(f,u,d,m)=>{for(let y of a)y[3]*=.95;if(a.length&&Math.hypot(a[0][0]-f,a[0][1]-u,a[0][2]-d)<.06){a[0][3]=Math.max(a[0][3],m*.5);return}a.unshift([f,u,d,m]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=f=>{for(let u=0;u<26;u++){let d=a[Math.min(u,a.length-1)]||[0,-9,0,0],m=a[Math.min(u+1,a.length-1)]||d;l.set(d[0]-m[0],d[1]-m[1],d[2]-m[2]),h.set(d[0],d[1],d[2]).sub(f.position),h.cross(l),h.lengthSq()>1e-7&&l.lengthSq()>1e-5?(h.normalize(),u&&h.dot(c)<0&&h.negate(),c.copy(h)):u||c.set(1,0,0);let y=1-u/25,g=.115*Math.pow(y,.7);t.set([d[0]+c.x*g,d[1]+c.y*g,d[2]+c.z*g,d[0]-c.x*g,d[1]-c.y*g,d[2]-c.z*g],u*6),i[u*2]=i[u*2+1]=u<a.length?d[3]*y*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},o}function N0(n=420){let e=new $a,t=new hn(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let i=new Float32Array(n*3),s=new Float32Array(n*4),r=new Float32Array(n*3),o=Array.from({length:n},()=>({l:0})),a=0;e.setAttribute("iP",new oi(i,3)),e.setAttribute("iC",new oi(s,4)),e.setAttribute("iS",new oi(r,3));let l=new Mn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),c=new vt(e,l);c.frustumCulled=!1,c.renderOrder=6;let h=new Ce;return c.emit=(f,u,d,m,y)=>{for(let g=0;g<m;g++){let p=o[a];Object.assign(p,{x:f,y:u,z:d,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},y(g)),p.L=p.l,h.set(p.c),p.cr=h.r,p.cg=h.g,p.cb=h.b,a=(a+1)%n}},c.update=f=>{for(let u=0;u<n;u++){let d=o[u];if(d.l<=0){s[u*4+3]=0;continue}d.l-=f;let m=Math.exp(-f*d.d);d.vx*=m,d.vz*=m,d.vy=d.vy*m-d.g*f,d.x+=d.vx*f,d.y=Math.max(.02,d.y+d.vy*f),d.z+=d.vz*f,d.r+=d.w*f,i[u*3]=d.x,i[u*3+1]=d.y,i[u*3+2]=d.z,s[u*4]=d.cr,s[u*4+1]=d.cg,s[u*4+2]=d.cb,s[u*4+3]=Math.min(1,d.l/d.L*2)*(d.a||1),r[u*3]=d.s*(d.grow?1+d.grow*(1-d.l/d.L):1),r[u*3+1]=d.r,r[u*3+2]=d.q}for(let u of["iP","iC","iS"])e.attributes[u].needsUpdate=!0},e.instanceCount=n,c}var Ve=n=>document.querySelector(n),yr=location.hash.includes("test"),D0=()=>innerWidth/innerHeight<.8;function z0(n){let e=null;window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(e=i.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&n(r.text)})});let t=i=>{try{e&&e.postMessage(i)}catch{}};return{get on(){return!!e},award(i){return e?(t({type:"award",ref:i}),!0):!1},where(i){t({type:"where",place:i})}}}var U0=(n,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),i="kickademy."+n+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(i)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(i,JSON.stringify(s))}catch{}}]},dd={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:F0,cos:O0,abs:wS,min:pd,max:B0,PI:TS,exp:G0}=Math,AS=(n,e,t)=>n+(e-n)*t,V0=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),md=[{pr:V0?1.6:1.75,sh:V0?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function H0({key:n="x",fog:e="#8a4f78",R:t=.115,blobs:i=60}={}){let s="kickademy."+n+".quality",r=0;try{r=yr?0:Math.min(4,B0(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let o=new kh({canvas:Ve("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:yr});o.toneMapping=Za,o.shadowMap.enabled=!0,o.shadowMap.type=Ur;let a=new Ao;a.fog=new Lr(e,45,150);let l=new Kn(46,1,.1,260),c=new Ao,h=new vt(new ji(10,24,16),new Mn({side:sn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:C0+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));c.add(h);for(let[b,L]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let C=new vt(new hn(2.4,1.1),new Gn({color:new Ce(14,13,11.5),side:un}));C.position.set(b,5.2,L),C.lookAt(0,0,0),c.add(C)}let f=new Bo(o);a.environment=f.fromScene(c,.02).texture,f.dispose();let u=L0(t),d=k0(),m=N0();a.add(u,d,m);let y=new Ns(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let b=y.image.getContext("2d"),L=b.createRadialGradient(32,32,2,32,32,32);L.addColorStop(0,"rgba(5,8,30,.75)"),L.addColorStop(1,"rgba(5,8,30,0)"),b.fillStyle=L,b.fillRect(0,0,64,64),y.needsUpdate=!0}let g=Array.from({length:i},()=>{let b=new vt(new hn(1,1).rotateX(-TS/2),new Gn({map:y,transparent:!0,depthWrite:!1}));return b.renderOrder=1,b.visible=!1,a.add(b),b}),p={p:new z(0,8,-10),t:new z,f:46,shake:0,snap:!0},S=new z,E=new z,M=new si,R=new z,A=b=>isFinite(b.x+b.y+b.z),x={r:o,scene:a,cam:l,ball:u,trail:d,sparks:m,C:p,players:[],key:null,get lv(){return r},size(){let b=innerWidth,L=innerHeight,C=md[r];o.setPixelRatio(pd(devicePixelRatio||1,C.pr)),o.setSize(b,L,!1),l.aspect=b/L,l.updateProjectionMatrix();let N=x.key;N&&N.shadow.mapSize.x!==C.sh&&(N.shadow.mapSize.set(C.sh,C.sh),N.shadow.map&&(N.shadow.map.dispose(),N.shadow.map=null)),x.onsize&&x.onsize(r)},camera(b,L){if(!A(L.p)||!A(L.t)||!isFinite(L.f))return;(!A(p.p)||!A(p.t)||!isFinite(p.f))&&(p.snap=!0);let C=p.snap?1:1-G0(-b*(L.k||4.5));p.p.lerp(L.p,C),p.t.lerp(L.t,C),p.f=p.snap?L.f:AS(p.f,L.f,C),p.snap=!1,p.shake*=G0(-b*7),l.position.copy(p.p),p.shake>.002&&l.position.add(S.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),l.lookAt(p.t),wS(l.fov-p.f)>.01&&(l.fov=p.f,l.updateProjectionMatrix()),l.updateMatrixWorld()},roll(b,L,C){R.copy(u.position),u.position.set(b,L,C);let N=b-R.x,U=C-R.z,O=Math.hypot(N,U);O>1e-5&&O<2&&(E.set(U/O,0,-N/O),M.setFromAxisAngle(E,O/t),u.quaternion.premultiply(M))},shadows(){let b=0,L=(C,N,U,O)=>{let I=g[b];I&&(b++,I.visible=!0,I.position.set(C,.009,N),I.scale.set(O,1,O),I.material.opacity=B0(0,1-U*1.6))};for(let C of x.players){if(!C.pl.group.visible)continue;let N=C.pl.group.position,U=C.pl.group.rotation.y,O=C.pose;for(let I of[w.L,w.R]){let X=O[I],J=O[I+2]+.03;L(N.x+X*O0(U)+J*F0(U),N.z-X*F0(U)+J*O0(U),O[I+1]-.085+O[w.ry],.42)}}for(u.visible&&L(u.position.x,u.position.z,(u.position.y-t)*.35,.42);b<g.length;b++)g[b].visible=!1},detail(b){for(let L of x.players){let C=L.pl.group.position,N=Math.hypot(C.x-l.position.x,C.y-l.position.y,C.z-l.position.z)*l.fov,U=N<520?md[r].d:0;L.dw!==U&&(L.dw=U,L.pl.detail(U))}},confetti(b,L,C=130){let N=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];m.emit(0,0,0,C,()=>({x:b+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:L+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:N[Math.random()*6|0]}))},dust(b,L,C,N="#cfd6ff"){m.emit(0,0,0,C,()=>({x:b+(Math.random()-.5)*.25,y:.05,z:L+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:N}))},draw(){o.render(a,l)},run(b,L=()=>!0){let C=0,N=0,U=0,O=I=>{requestAnimationFrame(O);let X=pd(.5,(I-C)/1e3||.016);if(C=I,!document.hidden&&(b(pd(.05,X)),x.draw(),N+=X,U++,U>=70||N>1.6)){let J=N/U;if(N=U=0,J>.0265&&r<md.length-1&&L()){r++;try{localStorage.setItem(s,String(r))}catch{}x.size()}}};requestAnimationFrame(O)}};return addEventListener("resize",()=>x.size()),Ve("#c").addEventListener("webglcontextlost",b=>{b.preventDefault();let L=document.createElement("div");L.id="load",L.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",L.onclick=()=>location.reload(),document.body.append(L)}),x}var{sin:G3,cos:V3,abs:H3,min:W3,max:X3,hypot:q3,atan2:Y3,PI:$3,sign:Z3,sqrt:K3,exp:J3}=Math;var W0=1.5,X0=2.1;var gd=[7.4,5.8],q0=[4.2,2.1],Y0=3.6;var Pt=hi+W0,kt=j+X0,ml=[{id:"park",name:"Lakeside Ground",top:"#3f6fd1",mid:"#f2a66b",low:"#ffd9a0",key:"#ffe2b8",kp:2.7,sun:[-9,9,-8],hemi:["#cfe0ff","#5b7a48",.95],env:.75,grass:["#4c9a3c","#5aab47"],tiers:1,roof:0,ex:1.02,fog:"#e8b68e",seat:"#31508f"},{id:"city",name:"City Stadium",top:"#060a22",mid:"#101a48",low:"#24336f",key:"#f3f6ff",kp:2.9,sun:[7,14,-8],hemi:["#9fb4ff","#2c4a34",.72],env:.55,grass:["#2f8a3e","#3b9b49"],tiers:2,roof:1,ex:1.08,fog:"#182350",seat:"#24306e",night:1},{id:"winter",name:"Northern Arena",top:"#7fa3c9",mid:"#c3d6e8",low:"#f0f5fa",key:"#fff8ee",kp:2.3,sun:[8,12,-6],hemi:["#eaf3ff","#8fa3b0",1.15],env:.85,grass:["#3f8f55","#4b9d61"],tiers:2,roof:1,ex:1,fog:"#d6e4f0",seat:"#7a2331",snow:1}];function ES(n){let e=Math.min(44,Math.floor(2040/(kt*2+3))),t=(Pt*2+3)*e,i=(kt*2+3)*e,s=xr(t,i,r=>{r.save(),r.translate(t/2,i/2),r.scale(e,e);for(let a=0;a<18;a++)r.fillStyle=n.grass[a%2],r.fillRect(-Pt-2,-kt+a*kt/9,Pt*2+4,kt/9+.02);r.fillStyle=n.grass[1],r.fillRect(-Pt-2,-kt-2,Pt*2+4,2),r.fillRect(-Pt-2,kt,Pt*2+4,2);let o=pl(9);for(let a=0;a<5200;a++)r.fillStyle=o()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-Pt-1.5+o()*(Pt*2+3),-kt-1.5+o()*(kt*2+3),.03,.1+o()*.1);if(n.snow)for(let a=0;a<500;a++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((o()<.5?-1:1)*(Pt-.1+o()*1.4),-kt+o()*kt*2,.1+o()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-hi,-j,hi*2,j*2),r.beginPath(),r.moveTo(-hi,0),r.lineTo(hi,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let a of[-1,1]){let l=(h,f)=>r.strokeRect(-h,a>0?j-f:-j,h*2,f);l(...gd),l(...q0),r.beginPath(),r.arc(0,a*(j-Y0),.12,0,7),r.fill(),r.beginPath();let c=a>0?-Math.PI/2:Math.PI/2;r.arc(0,a*(j-gd[1]),2,c-Math.PI/2,c+Math.PI/2),r.stroke();for(let h of[-1,1]){r.beginPath();let f=Math.atan2(-a,-h);r.arc(h*hi,a*j,.7,f-Math.PI/4,f+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function RS(n,e){let t=pl(21),i=xr(1024,512,(s,r,o)=>{s.fillStyle=e,s.fillRect(0,0,r,o);let a=8,l=26;for(let c=0;c<a;c++)for(let h=-1;h<r/l+1;h++){let f=h*l+c%2*13,u=c*o/a;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(f,u+54,l,10),t()<.1)continue;let d=t()<.42?n[t()*n.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][t()*8|0],m=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][t()*5|0],y=t()<.24;s.fillStyle=d,s.beginPath(),s.roundRect(f+4,u+27+(y?-3:0),18,36,7),s.fill(),s.strokeStyle=y?m:d,s.lineWidth=5,s.lineCap="round",s.beginPath(),y&&(s.moveTo(f+6,u+32),s.lineTo(f+2,u+12),s.moveTo(f+20,u+32),s.lineTo(f+24,u+12)),s.stroke(),s.fillStyle=m,s.beginPath(),s.arc(f+13,u+19+(y?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][t()*5|0],s.beginPath(),s.arc(f+13,u+16.5+(y?-3:0),7.6,Math.PI,0),s.fill()}});return i.wrapS=i.wrapT=ds,i.anisotropy=4,i}function $0(n,e,t){let i=ml[e]||ml[0],s={time:{value:0},hype:{value:.1}},r=k=>new ms(k),o=[],a=k=>(n.add(k),o.push(k),k),l=(k,B,q={})=>{let se=new vt(k,B);return se.receiveShadow=q.rs!==!1,se.castShadow=!!q.cs,a(se)};n.fog=new Lr(i.fog,55,170),a(new vt(new ji(150,32,20),new Mn({side:sn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ce(i.top)},b:{value:new Ce(i.mid)},c:{value:new Ce(i.low)},n:{value:i.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let c=r({map:ES(i),roughness:.92,envMapIntensity:.35});c.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},l(new hn(Pt*2+3,kt*2+3).rotateX(-Math.PI/2),c),l(new hn(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:i.snow?"#93a5b8":"#39424f",roughness:1}));let h=P0({add:a},l),f=R0(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),u=k=>r({map:k,roughness:.42,emissive:"#ffffff",emissiveMap:k,emissiveIntensity:i.night?.4:.16}),d=[],m=(k,B,q,se,Re)=>{let Y=f.clone();Y.repeat.set(Re,1),Y.needsUpdate=!0;let oe=l(new hn(k,dl),u(Y));oe.position.set(B,dl/2,q),oe.rotation.y=se;let be=l(new Vn(k,.07,.14),r({color:"#f4f7fb",roughness:.4}));return be.position.set(B,dl+.02,q),be.rotation.y=se,[oe,be]};m(kt*2,Pt,0,-Math.PI/2,1.7),m(kt*2,-Pt,0,Math.PI/2,1.7);for(let k of[1,-1]){let B=m(Pt*2,0,k*kt,k>0?Math.PI:0,1.15);k<0&&d.push(...B)}{let k=[],B=[];for(let q of[-1,1])for(let se of[-1,1]){let Re=new ai(.018,.018,1.05,6);Re.translate(q*hi,.525,se*j),k.push(Re);let Y=new hn(.34,.24);Y.translate(.17,.92,0),Y.rotateY(se>0?.5:-.5),Y.translate(q*hi,0,se*j),B.push(Y)}l(ei(k),r({color:"#ffffff",roughness:.5}),{cs:!0}),l(ei(B),r({color:"#ffd23f",roughness:.8,side:un}),{cs:!0})}let y=RS(t.colors,i.seat),g=new Dr({map:y,emissive:"#ffffff",emissiveMap:y,emissiveIntensity:i.night?.1:.04});g.onBeforeCompile=k=>{k.uniforms.uT=s.time,k.uniforms.uH=s.hype,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],S=[],E=[],M=[],R=(k,B,q,se,Re,Y,oe)=>{let be=oe*.92,Ie=oe*.62,Te=[];for(let Fe=0;Fe<oe;Fe++){let ft=new hn(k,1.12,Math.ceil(k/3),1),gt=ft.attributes.uv,ot=(oe-1-Fe)%8/8;for(let Ut=0;Ut<gt.count;Ut++)gt.setXY(Ut,gt.getX(Ut)*k/21+Fe*.137,ot+gt.getY(Ut)/8);ft.translate(0,Re+Fe*.62+.4,-Y-Fe*.92-.3),ft.rotateY(se),ft.translate(B,0,q),S.push(ft);let $t=new Vn(k,.12,.92);$t.translate(0,Re+Fe*.62-.08,-Y-Fe*.92-.4),$t.rotateY(se),$t.translate(B,0,q),p.push($t)}let Ye=new Vn(k,1.15,.25);Ye.translate(0,Re-.45,-Y+.05),Ye.rotateY(se),Ye.translate(B,0,q),p.push(Ye);let zt=new Vn(k,Ie+Re+1.4,.3);return zt.translate(0,(Ie+Re+1.4)/2-.5,-Y-be-.2),zt.rotateY(se),zt.translate(B,0,q),p.push(zt),[Y+be,Re+Ie]};for(let[k,B,q,se]of[[kt*2+9,-Pt-1.2,0,Math.PI/2],[kt*2+9,Pt+1.2,0,-Math.PI/2],[Pt*2+6,0,kt+2.4,Math.PI]]){let[Re,Y]=R(k,B,q,se,1.75,2,8);if(i.tiers>1&&([Re,Y]=R(k,B,q,se,Y+1.7,Re-1.4,9)),i.roof){let oe=new Vn(k+2,.35,8.5);oe.rotateX(.1),oe.translate(0,Y+3.6,-Re+3.2),oe.rotateY(se),oe.translate(B,0,q),E.push(oe);for(let be=-3;be<=3;be++){let Ie=new ai(.12,.12,4,6);Ie.translate(be*k/6.6,Y+1.7,-Re-.05),Ie.rotateY(se),Ie.translate(B,0,q),M.push(Ie)}}}l(ei(S),g,{rs:!1}),l(ei(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})),E.length&&(l(ei(E),r({color:i.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),l(ei(M),r({color:"#8a93b5",roughness:.5,metalness:.5})));{S.length=p.length=0;let[k,B]=R(Pt*2+6,0,-kt-2.4,0,1.75,2,8);i.tiers>1&&R(Pt*2+6,0,-kt-2.4,0,B+1.7,k-1.4,9),d.push(l(ei(S),g,{rs:!1}),l(ei(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let A=pl(5),x=[];for(let k of[-1,1])for(let B=0;B<2;B++)for(let q=0;q<46;q++)A()<.9&&x.push([k*(Pt+1.6+B*.8),.35+B*.42,-kt+.8+q*1.2+(A()-.5)*.4,-k*Math.PI/2]);for(let k=0;k<2;k++)for(let B=0;B<32;B++)A()<.92&&x.push([-Pt+.9+B*1.12,.35+k*.42,kt+2.5+k*.8,Math.PI]);let b=[];for(let k=0;k<2;k++){for(let q of[-1,1]){let se=new Vn(.8,.35+k*.42,kt*2+2);se.translate(q*(Pt+1.6+k*.8),(.35+k*.42)/2,0),b.push(se)}let B=new Vn(Pt*2+2,.35+k*.42,.8);B.translate(0,(.35+k*.42)/2,kt+2.5+k*.8),b.push(B)}l(ei(b),r({color:i.seat,roughness:.8}));let L=a(I0(s,240,x)),C=[],N=[];for(let[k,B]of[[Pt+13,kt+10],[-Pt-13,kt+10],[Pt+15,-4],[-Pt-15,-4]]){let q=i.tiers>1?21:15,se=new ai(.22,.34,q,10);se.translate(k,q/2,B),C.push(se);let Re=Math.atan2(-k,-B*.5),Y=new Vn(5,2.8,.4);Y.rotateX(.4),Y.rotateY(Re),Y.translate(k,q+1,B),C.push(Y);for(let oe=0;oe<6;oe++)for(let be=0;be<3;be++){let Ie=new Po(.33,12);Ie.translate((oe-2.5)*.8,(be-1)*.84,.22),Ie.rotateX(.4),Ie.rotateY(Re),Ie.translate(k,q+1,B),N.push(Ie)}if(i.night){let oe=new Eo(new Nr({map:t.glow,blending:zs,depthWrite:!1,fog:!1}));oe.position.set(k*.98,q+1,B*.98),oe.scale.setScalar(15),a(oe)}}l(ei(C),r({color:"#59628a",roughness:.5,metalness:.5})),l(ei(N),new Gn({color:i.night?new Ce(4.5,4.4,4.1):new Ce("#f2f4f8")}),{rs:!1});let U=null;if(i.snow){let B=new Ct,q=new Float32Array(700*3);for(let se=0;se<700;se++)q[se*3]=(A()-.5)*34,q[se*3+1]=A()*14,q[se*3+2]=(A()-.5)*46;B.setAttribute("position",new st(q,3)),U=a(new Ba(B,new Mn({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),U.frustumCulled=!1}let O=new zr(i.key,i.kp);O.castShadow=!0,O.shadow.mapSize.set(2048,2048),Object.assign(O.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),O.shadow.normalBias=.03,O.shadow.bias=-4e-4,O.shadow.radius=3,a(O),a(O.target),a(new ko(...i.hemi));let I=new zr(i.night?"#8fb0ff":i.mid,.9);I.position.set(-8,6,14),a(I);let X=[];L.traverse(k=>{k.isInstancedMesh&&X.push([k,k.count])});let[J,Z,re]=i.sun;return{u:s,nets:h,key:O,near:d,place:i,crowdShare(k){for(let[B,q]of X)B.count=Math.round(q*k)},hitNet(k,B,q,se){let Re=h.find(Y=>Y.k===k);Re.u.hit.value.set(B,q,k*wi),Re.u.amp.value=se,Re.u.ht.value=0},update(k,B){s.time.value+=k;for(let q of h)q.u.ht.value+=k;O.position.set(B.x*.5+J,Z+4,B.z+re),O.target.position.set(B.x*.5,0,B.z),O.target.updateMatrixWorld()},dispose(){for(let k of o)n.remove(k),k.traverse&&k.traverse(B=>{B.geometry&&B.geometry.dispose();let q=B.material;if(q){for(let se of["map","emissiveMap"])q[se]&&q[se]!==t.glow&&q[se].dispose();q.dispose()}}),k.shadow&&k.shadow.map&&k.shadow.map.dispose()}}}var Z0={mid:[0,7800],low:[15600,2994],head:[21588,4497],headS:[30584,780],hair_short:[32144,5100],hair_side:[42344,5100],hair_mop:[52544,5100],hair_tail:[62744,5100],hair_curly:[72944,5100],hair_flat:[83144,5100],hair_puffs:[93344,5100]};var xd=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],K0=null,$h=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},IS=()=>"kickademy.hero."+$h(),J0={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},gl=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+$h())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};function Q0(n){let e=Xo(n),t=gl(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in J0.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,o=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:J0[e][s])+(o>0?Math.min(2,o):0))}return i}var Xo=(n="kian")=>{let e=K0;try{e=localStorage.getItem(IS())||K0}catch{}return xd.some(t=>t.id===e)?e:n};var yd=n=>{let e=Xo(n);return xd.find(t=>t.id===e)},eg=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],j0=()=>"kickademy.spend."+$h(),PS=n=>{let e=gl(),t=e&&e.heroes[Xo(n)];return t&&t.free>0?+t.free:0};function LS(n,e){let t=gl(),i=Xo(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!eg.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(j0())||"[]");r.push([i,n]),localStorage.setItem(j0(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+$h(),JSON.stringify(t))}catch{return!1}return!0}function kS(n,e){let t=gl();if(!t)return"";let i=Xo(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,o=Q0(n),a=PS(n),l=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${eg.map(([c,h])=>{let f=+s.skills[c]||0,u=o[c]-f;return`<div class="hg-row ${e===c?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${o[c]} of ${r+2}">${Array.from({length:r+2},(d,m)=>`<i class="${m<f?"on":m<f+u?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${c}" ${f>=r?"disabled":""} aria-label="Add a point to ${h}">${f>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");LS(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=kS(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var tg=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ti=(n,e,t,i,s,r,o,a,l,c,h={})=>({id:n,name:e,role:t,cost:i,look:{head:s,skin:tg[r],hair:o,hairColor:a,iris:h.iris||"#4a2c17",girl:l,freckles:h.freckles},sk:{shot:c[0],dribble:c[1],pass:c[2],speed:c[3],save:c[4]}}),ng=[Ti("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Ti("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Ti("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Ti("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Ti("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Ti("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Ti("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Ti("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Ti("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Ti("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Ti("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Ti("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var on=(n,e,t,i,s,r,o,a,l,c,h,f,u={})=>({id:n,name:e,nick:t,role:i,tier:s,power:r,cost:0,look:{head:o,skin:a,hair:l,hairColor:c,iris:u.iris||"#4a2c17",girl:h,freckles:u.freckles,band:u.band,boots:u.boots},sk:{shot:f[0],dribble:f[1],pass:f[2],speed:f[3],save:f[4]}}),NS=[on("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),on("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),on("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),on("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),on("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),on("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),on("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),on("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),on("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),on("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),on("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),on("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),on("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),on("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),on("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),on("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),on("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),on("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),on("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),on("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];ng.push(...NS);var qo=(n,e,t,i,s,r,o,a,l={})=>Ti(n,e,t,0,i,s,r,o,a,t==="Defender"?[1,2,3,3,1]:t==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],l),DS=[qo("jo","Jo","Defender","max",1,"short","#3a2215",0),qo("bea","Bea","Defender","zuri",3,"tail","#17100c",1),qo("ali","Ali","Defender","kian",2,"side","#17100c",0),qo("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),qo("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),qo("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var ig=n=>ng.find(e=>e.id===n)||DS.find(e=>e.id===n);var zS=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],vd=(n,e)=>{let t=zS[(e*5+n*3)%16];return{name:t[0],look:{head:t[1],skin:tg[t[2]],hair:t[3],hairColor:t[4],girl:t[5]}}};var sg=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var Sd="../sound/",an=null,Kh=null,Zo=null,Jh=null,ss=null,_d=null,Yo=new Map,eu=()=>an.currentTime,Ko=Math.random,FS=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},OS=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},vr=FS("kickademy.voice",!0),Md=!0,wd=!0;function ag(n,e){if(an!==n){an=n,Kh=e,Zo=an.createGain(),Zo.gain.value=0,Zo.connect(Kh),Jh=an.createGain(),Jh.gain.value=1.05,Jh.connect(Kh),VS(),bl(),jo();for(let t of["pointerup","keydown"])addEventListener(t,Sl,{passive:!0})}}var bl=()=>_d=_d||fetch(Sd+"voice.json?v=1").then(n=>n.ok?n.json():Promise.reject()).then(n=>ss=n).catch(()=>{_d=null,ss=null}),BS=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],lg="floodlights",xl=[],Zt=null,rg=null,qs="",bd=!1,Td=.3,_l=1,Qh=0,cg=!1,hg=n=>{lg=n},GS="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function VS(){Zt=new Audio,Zt.preload="auto",Zt.src=GS,rg=an.createMediaElementSource(Zt),rg.connect(Zo),Zt.addEventListener("ended",()=>{qs&&(clearTimeout(Qh),Qh=setTimeout(jo,1800))}),Zt.play().catch(()=>{})}var ug=()=>Md&&!cg&&!document.hidden,Sl=()=>{ug()&&Zt&&qs&&Zt.paused&&!Zt.ended&&Zt.play().catch(()=>{})};async function jo(){if(!(!an||bd||!ug())){bd=!0;try{jh||(xl=[lg]),xl.length||(xl=BS.filter(i=>i!==jh).sort(()=>Ko()-.5));let n=xl[0],e=await fetch(Sd+n+".mp3?v=1");if(!e.ok)throw 0;let t=await e.blob();xl.shift(),jh=n,qs&&URL.revokeObjectURL(qs),qs=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),Zt.src=qs,Hr(!0),Sl()}catch{clearTimeout(Qh),Qh=setTimeout(jo,2e4)}finally{bd=!1}}}var jh="";function Hr(n){Zo&&Zo.gain.setTargetAtTime(Md?Td*_l:0,eu(),n?.05:.4)}function Ad(n){Td=n,Hr()}function fg(n){Md=n,Hr(!0),an&&(n?qs&&!Zt.ended?Sl():jo():Zt.pause())}function dg(n){wd=n,Hr(!0),n||Qo()}function pg(n){cg=n,an&&(n?Zt.pause():qs&&!Zt.ended?Sl():jo())}document.addEventListener("visibilitychange",()=>{Zt&&(document.hidden?(Zt.pause(),Qo()):qs&&!Zt.ended?Sl():jo())});function Ed(n){let e=ss&&ss[n];if(!e||!an)return null;let t=Yo.get(e);return t||(t=fetch(Sd+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>an.decodeAudioData(i,s,r))),Yo.set(e,t),t.catch(()=>Yo.delete(e)),Yo.size>90&&Yo.delete(Yo.keys().next().value)),t}var Jo=n=>!!(ss&&ss[n]);var mg=[],vl=null,$o=-1,yl=0,gg=0;function Qo(){if(yl++,vl){try{vl.stop()}catch{}vl=null}$o=-1,_l=1,Hr()}async function xg(n,e=2,t=1){if(!vr||!wd||!an||document.hidden)return!1;await bl(),n=[].concat(n);for(let s of n)Jo(s)||mg.push(s);if(n=n.filter(Jo),!n.length||$o>=0&&e<=$o&&e<3)return!1;Qo();let i=yl;$o=e;try{for(let s of n){let r=await Ed(s);if(i!==yl)return!1;if(r&&(_l=.42,Hr(),await new Promise(o=>{let a=an.createBufferSource(),l=an.createGain();l.gain.value=t,a.buffer=r,a.connect(l),l.connect(Jh),a.onended=o,setTimeout(o,r.duration*1e3+400),vl=a,a.start(),window.__snd&&window.__snd.said.push(s)}),i!==yl))return!1}}catch{}return i===yl&&(vl=null,$o=-1,_l=1,Hr(),gg=an?eu():0),!0}var HS={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},Zh={};function og(n){if(!ss)return null;let e=Zh[n];if(!e||!e.length){e=[];for(let i=0;Jo((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>Ko()-.5),e.length>1&&e[0]===Zh[n+"!"]&&e.push(e.shift()),Zh[n]=e}if(!e.length)return null;let t=e.shift();return Zh[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Pn(n,e=[]){let t=HS[n]||[2,1,0];if(!vr||!an||!ss){an&&bl();return}if(Ko()>t[1]||t[0]<3&&eu()-gg<t[2])return;let i=[og(n),...[].concat(e).map(s=>s&&(Jo(s)?s:og(s)))].filter(Boolean);return xg(i,t[0])}var yg=n=>bl().then(()=>{if(!vr)return;Object.keys(ss||{}).filter(t=>n.some(i=>t.startsWith("c."+i+".")||t.startsWith(i+"."))).slice(0,70).forEach((t,i)=>setTimeout(()=>Ed(t),i*60))});function WS(n,e,t,i){if(!n)return Pn("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],o=[];return e&&Jo("n."+e+".0")&&Ko()<.75?o.push("n."+e):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&Ko()<.6&&o.push("again"),Ko()<.45&&o.push("emmagoal"),Pn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",o)}async function fi(n,e=1,t={}){if(!an||!wd)return null;await bl();try{let i=await Ed("x."+n);if(!i)return null;let s=an.createBufferSource(),r=an.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||Kh),s.start(eu()+(t.at||0)),{n:s,g:r}}catch{return null}}var Rd=n=>Jo("x."+n);var vg=()=>vr;function XS(n){vr=n,OS("kickademy.voice",n),n||Qo()}document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(XS(!vr),e.textContent="Voices "+(vr?"on":"off"),e.setAttribute("aria-pressed",vr))});var qS=()=>({song:jh,playing:!!Zt&&!Zt.paused,time:Zt?Zt.currentTime:0,prio:$o,lvl:Td,duck:_l,map:ss?Object.keys(ss).length:0});location.hash.startsWith("#test")&&(window.__snd={state:qS,say:xg,call:Pn,goalCall:WS,said:[],get missing(){return[...new Set(mg)]}});var Nt=null,di,ea,Wr,bg=!0,tu,nu,Cd=!1,Id="menu",ta=()=>Nt.currentTime;function Pd(){if(!Nt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Nt=new n}catch{return}di=Nt.createGain(),di.gain.value=bg?.8:0;let e=Nt.createDynamicsCompressor();di.connect(e),e.connect(Nt.destination),tu=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let t=tu.getChannelData(0),i=0;for(let r=0;r<t.length;r++){let o=Math.random()*2-1;i=.97*i+.03*o,t[r]=o*.35+i*3}let s=Nt.createBufferSource();s.buffer=tu,s.loop=!0,Wr=Nt.createBiquadFilter(),Wr.type="bandpass",Wr.frequency.value=620,Wr.Q.value=.6,ea=Nt.createGain(),ea.gain.value=.05,s.connect(Wr),Wr.connect(ea),ea.connect(di),s.start(),Ad(Tg[Id]||.2),ag(Nt,e),fi("crowd",1,{loop:!0,out:nu=Nt.createGain()}).then(r=>{r&&(Cd=!0,nu.connect(di),nu.gain.value=.05)})}Nt.state==="suspended"&&Nt.resume().catch(()=>{})}function Ld(n){bg=n,dg(n),di&&di.gain.setTargetAtTime(n?.8:0,ta(),.03)}function Sg(n){pg(n),Nt&&(n?Nt.suspend():Nt.resume()).catch(()=>{})}function Mg(n){ea&&(Cd&&nu.gain.setTargetAtTime(.05+n*.55,ta(),.3),ea.gain.setTargetAtTime((.035+n*.26)*(Cd?.35:1),ta(),.25),Wr.frequency.setTargetAtTime(560+n*500,ta(),.3))}function Ln(n,e,t,i=1,s="bandpass",r,o=0){if(!Nt)return;let a=Nt.createBufferSource(),l=Nt.createBiquadFilter(),c=Nt.createGain(),h=ta()+o;a.buffer=tu,l.type=s,l.frequency.setValueAtTime(t,h),r&&l.frequency.exponentialRampToValueAtTime(r,h+n),l.Q.value=i,c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(e,h+.004),c.gain.exponentialRampToValueAtTime(8e-4,h+n),a.connect(l),l.connect(c),c.connect(di),a.start(h,Math.random()*2),a.stop(h+n+.02)}function Xn(n,e,t,i="sine",s,r=0){if(!Nt)return;let o=Nt.createOscillator(),a=Nt.createGain(),l=ta()+r;o.type=i,o.frequency.setValueAtTime(n,l),s&&o.frequency.exponentialRampToValueAtTime(s,l+e),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(t,l+.005),a.gain.exponentialRampToValueAtTime(8e-4,l+e),o.connect(a),a.connect(di),o.start(l),o.stop(l+e+.02)}var wg={step(n){Ln(.045,.035+.05*n,620,.9,"bandpass",300)},clap(){for(let n=0;n<3;n++)for(let e=0;e<5;e++)Ln(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][n]+e*.008)},chant(){for(let n=0;n<3;n++){for(let e of[0,.45,.9,1.125,1.35])fi("claps",.5,{at:n*1.8+e,out:di});fi("hey",.55,{at:n*1.8+1.35,out:di})}},call(){Math.random()<.22&&fi("pal"+(Math.random()*8|0),.5,{out:di})},kick(n=.7){Xn(150,.13,.75*n+.2,"sine",48),Ln(.06,.5*n+.15,1900,.8)},pass(){Xn(170,.08,.4,"sine",70),Ln(.04,.25,1500)},tap(){Xn(190,.05,.13,"sine",110)},bounce(n=4){Xn(125,.09,Math.min(.4,n*.06),"sine",60),Ln(.03,Math.min(.2,n*.03),900)},wall(n=8){let e=Math.min(.6,n*.045);Xn(92,.16,e,"triangle",58),Ln(.12,e*.7,380,.8)},fence(n=6){let e=Math.min(.35,n*.04);Ln(.5,e,3600,3),Ln(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){Xn(830,.7,.4,"triangle"),Xn(1370,.5,.22),Ln(.05,.5,2500)},net(){Ln(.42,.5,2600,.7,"bandpass",900)},save(){Ln(.1,.6,700,.8),Xn(210,.1,.4,"sine",90)},tackle(){Ln(.22,.32,1200,.6,"bandpass",500)},skill(){Ln(.18,.2,1800,1.2,"bandpass",4200)},dive(){Ln(.25,.2,900,.7,"bandpass",300)},whistle(n=1){for(let e=0;e<n;e++)Xn(2350,e===n-1&&n>1?.55:.22,.16,"square",2290,e*.3),Xn(2480,e===n-1&&n>1?.55:.22,.12,"square",2410,e*.3)},goal(){let n=Rd("roar");n&&fi("roar",1,{out:di}),Ln(2.8,n?.2:.75,760,.5,"bandpass",620),Ln(2.2,n?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Rd("ooh")){fi("ooh",.6,{out:di});return}Ln(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((n,e)=>Xn(n,.28,.22,"triangle",n,.12*e))},lose(){[440,392,330].forEach((n,e)=>Xn(n,.35,.16,"triangle",n,.18*e))},ui(){Xn(620,.06,.16,"triangle",900)},tick(){Xn(1100,.05,.14,"square")}},Tg={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Xr(n){n!==Id&&(Id=n,Ad(Tg[n]||.2))}function kd(n){fg(n)}var Ag=n=>{let e=[392,494,587,784][n];Xn(e,.32,.22,"triangle",e,0),Xn(e*2,.2,.06,"sine",e*2,0)};var $S=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],ze=(n,e,t,i,s,r,o,a,l,c)=>({id:n,name:e,nick:t,role:i,tier:s,power:r,st:{sh:o[0],df:o[1],ps:o[2],sp:o[3]},w:a,f:l,look:c&&{head:c[0],skin:$S[c[1]],hair:c[2],hairColor:c[3],girl:c[4],iris:c[5]||"#4a2c17",boots:c[6]||"#ffffff",freckles:c[7]}}),Nd=[ze("omar","Omar","Cat Hands","K","r","cat",[8,5,5,4],"Flies to every shot. Kicks the ball away in panic.","tara"),ze("freya","Freya","Snow Leopard","K","s","cat",[9,6,5,5],"Cold as ice in goal. Doesn\u2019t say much to her defenders.","rex"),ze("blaze","Blaze","The Octopus","K","l","cat",[10,6,7,6],"Eight arms, or it feels like it. Wants to be the only legend.",""),ze("gigi","Gigi","Long Throw","K","r","throw",[6,5,9,4],"Throws the ball to the halfway line. Shots can surprise her.","pax",["lina+max*.3",2,"tail","#17100c",1]),ze("bruno","Bruno","Big Gloves","K","r","sky",[7,7,4,3],"Catches every high ball. Slow to get down.","gus",["max+kofi*.3",3,"short","#120c09",0]),ze("wren","Wren","Quick Feet","K","r","sweep",[6,8,7,8],"Runs out and helps the defence. Leaves the goal empty.","bea2",["ruby+mika*.5",0,"side","#c98a3a",1,"#3a6ea5"]),ze("tomo","Tomo","The Student","K","r","cat",[7,5,7,5],"Knows where you\u2019ll shoot. A little small for corners.","hana",["mika",1,"mop","#17130f",0]),ze("sol","Sol","Sunny","K","s","throw",[8,5,8,5],"Starts attacks with one kick. Laughs, even after a mistake.","lola",["zuri+kian*.4",4,"curly","#5a2a12",0]),ze("tara","Tara","The Lock","D","r","lock",[3,9,5,6],"Wins the ball back. Then doesn\u2019t know what to do with it.","omar"),ze("jabari","Jabari","Skyscraper","D","r","sky",[5,8,5,4],"Wins every header. Fast wingers run past him.","dami"),ze("rex","Rex","Iron","D","s","lock",[4,9,6,7],"Nobody gets past. He doesn\u2019t go forward either.","freya"),ze("atlas","Atlas","The Wall","D","l","lock",[5,10,7,8],"The best defender anywhere. Wants to be the only legend.",""),ze("gus","Gus","The Fridge","D","r","sky",[3,10,3,3],"Nobody can move him. He can\u2019t move much either.","bruno",["max",0,"flat","#c98a3a",0,"#3f7d4a"]),ze("bea2","Birdie","Overlap","D","r","cross",[5,5,7,9],"Attacks like a winger. Forgets to run back.","wren",["ruby+lina*.3",0,"tail","#b0461c",1,"#3f7d4a","#19e0c5",1]),ze("ike","Ike","Sprinter","D","r","turbo",[3,7,4,10],"Catches every fast winger. His passes go to the parents.","nico",["kofi",5,"short","#0d0a08",0]),ze("mila","Mila","Calm","D","r","radar",[3,6,9,5],"Passes like a midfielder. Gets pushed around by big strikers.","emi",["lina+kian*.4",1,"side","#3a2215",1]),ze("dov","Dov","Long Legs","D","r","lock",[4,8,6,5],"Always gets a foot in. Gives away corners.","otis",["kian+max*.6",1,"curly","#17100c",0]),ze("safi","Safi","The Shadow","D","s","turbo",[4,8,5,9],"Follows one player all day. Hates high balls.","aria",["zuri+lina*.3",5,"puffs","#0d0a08",1]),ze("kojo","Kojo","Captain","D","s","boss",[5,8,8,5],"Tells everybody where to stand. Two captains will argue.","kenji",["kofi+max*.2",4,"flat","#120c09",0]),ze("petra","Petra","The Tower","D","r","sky",[6,8,5,4],"Scores from corners. Turns like a bus.","zola",["ruby+max*.35",0,"tail","#f0dca0",1,"#3a86c8"]),ze("ravi","Ravi","Slide","D","r","lock",[3,8,4,7],"Loves a sliding tackle. Sometimes too much.","sana",["kian+lina*.3",3,"short","#0f0a08",0]),ze("juno2","Juno","Wing Back","D","s","cross",[5,7,7,8],"Up and down the line all day. Not tall, not strong.","maya",["lina+zuri*.5",3,"curly","#2b150c",1]),ze("olek","Olek","Ice","D","r","radar",[2,8,8,4],"Never in a hurry. Which is bad against fast teams.","mateo",["max+mika*.3",0,"short","#e8c56a",0,"#5aa7d6"]),ze("tess","Tess","Bulldozer","D","r","lock",[6,9,3,5],"Tackles, runs, shoots. Never looks up to pass.","ivy",["ruby+zuri*.4",2,"side","#7a4522",1]),ze("emi","Emi","Radar","M","r","radar",[4,4,9,6],"Finds everybody. Can\u2019t win the ball back.","mila"),ze("luca","Luca","Banana","M","r","banana",[8,3,7,4],"Bends the ball around walls. Walks when you lose it.","ivy"),ze("kenji","Kenji","Wizard","M","s","glue",[6,4,8,7],"Three defenders? No problem. Defending? No thanks.","kojo"),ze("mateo","Mateo","Maestro","M","s","radar",[7,5,9,5],"The game goes at his speed. His speed is slow.","olek"),ze("nova","Nova","The Brain","M","l","radar",[9,6,10,7],"Sees the pass before you do. Wants to be the only legend.",""),ze("bo","Bo","Engine","M","r","lock",[4,9,5,7],"Runs for three people. Scores once a year.","dash",["kofi+kian*.5",3,"curly","#17100c",0]),ze("cleo","Cleo","Captain","M","s","boss",[6,7,8,5],"Everybody plays better with Cleo. Two captains will argue.","zola",["zuri+ruby*.5",3,"tail","#120c09",1]),ze("hana","Hana","Tick Tock","M","r","radar",[3,6,9,5],"Pass, move, pass, move. Never shoots.","tomo",["mika+ruby*.3",1,"side","#121015",1]),ze("otis","Otis","Thunder","M","r","rocket",[9,5,4,5],"Shoots from anywhere. Really, anywhere.","dov",["kofi+max*.5",5,"flat","#0d0a08",0,"#4a2c17","#ff5a1f"]),ze("lola","Lola","Dancer","M","r","glue",[6,3,7,8],"Dances through the middle. Tackles are not for her.","sol",["lina",2,"puffs","#2a1a10",1,"#4a2c17","#ff2e88"]),ze("nico","Nico","Lightning","W","r","turbo",[6,3,5,10],"Too fast for everybody. Sometimes too fast for the ball.","ike"),ze("sana","Sana","Glue","W","r","glue",[6,4,6,7],"The ball sticks to her feet. She keeps it a bit too long.","ravi"),ze("maya","Maya","Hurricane","W","s","turbo",[8,3,6,9],"Goals from the wing. Never comes back to defend.","juno2"),ze("aria","Aria","Comet","W","l","turbo",[9,4,8,10],"The fastest player there is. Wants to be the only legend.",""),ze("dash","Dash","Two Lungs","W","r","lock",[4,8,5,8],"Defends like a defender. Shoots like one too.","bo",["kian+mika*.3",1,"mop","#7a4522",0]),ze("pax","Pax","Post Box","W","r","cross",[4,4,8,7],"Delivers perfect crosses. Needs somebody tall to find.","gigi",["kofi+mika*.4",4,"puffs","#0d0a08",0]),ze("inez","Inez","Cut Inside","W","r","banana",[8,3,5,7],"Bends it into the far corner. Forgets she has friends.","suri",["lina+ruby*.2",2,"tail","#3a2215",1]),ze("suri","Suri","Tricks","W","s","glue",[7,3,7,8],"Four step-overs, then a goal. Or five, and no goal.","inez",["zuri+mika*.4",3,"tail","#17100c",1,"#6b4423","#7b4dff"]),ze("zed","Zed","Zig Zag","W","r","turbo",[5,5,4,9],"Nobody knows where he\u2019s going. Zed doesn\u2019t either.","kip",["max+kofi*.3",4,"short","#ff4a1f",0]),ze("noor","Noor","Delivery","W","s","cross",[5,6,9,6],"Corners, crosses, free kicks. Not the fastest.","dami",["lina+kian*.2",2,"curly","#120c09",1]),ze("ziggy","Ziggy","Helper","W","r","lock",[5,7,7,6],"Helps everywhere. The star of nothing.","cleo",["mika+max*.4",0,"curly","#e8c56a",0,"#3a86c8"]),ze("kaya","Kaya","Rocket Skates","W","r","turbo",[7,2,5,9],"One idea: run and shoot. It\u2019s a good idea.","nova",["ruby+mika*.4",2,"puffs","#0d0a08",1]),ze("teo","Teo","Left Foot","W","r","cross",[6,4,8,6],"A magic left foot. The right one is for standing.","petra",["kian+max*.2",1,"side","#2a1a10",0]),ze("fia","Fia","Firefly","W","s","glue",[7,6,6,8],"Small, quick, brave. Loses every header.","luca",["ruby",0,"curly","#b0461c",1,"#3f7d4a","#b6ff2e",1]),ze("amir2","Arlo","Slalom","W","r","glue",[6,5,5,8],"Runs around players like cones. Runs around friends too.","lola",["kian+kofi*.3",2,"short","#17100c",0]),ze("ivy","Ivy","Rocket","S","r","rocket",[9,3,4,6],"One touch, one rocket. No second idea.","tess"),ze("zola","Zola","Cannon","S","s","rocket",[10,3,5,6],"Breaks nets. Doesn\u2019t break into a run very often.","cleo"),ze("dami","Dami","Skyhook","S","s","sky",[8,4,5,7],"Jumps higher than the bar. Needs good crosses.","noor"),ze("leon","Leon","The King","S","l","rocket",[10,4,7,9],"A king in front of goal. Wants to be the only legend.",""),ze("kip","Kip","Fox","S","r","turbo",[8,2,4,9],"Waits, waits, runs, scores. Doesn\u2019t help.","zed",["mika+kian*.6",1,"mop","#b0461c",0,"#3f7d4a","#ffe600",1]),ze("mags","Mags","Target","S","r","sky",[8,5,6,3],"Strong, tall, hard to move. Hard to move forward too.","teo",["ruby+max*.5",1,"side","#3a2215",1]),ze("ezra","Ezra","Press","S","r","lock",[6,8,5,8],"Defends from the front. Would rather tackle than score.","fia",["kofi+lina*.2",3,"curly","#17100c",0]),ze("pilar","Pilar","Second Pass","S","r","radar",[7,4,9,5],"Makes goals for others. Too kind in front of goal.","kaya",["lina+max*.2",2,"tail","#2a1a10",1]),ze("rocco","Rocco","Overhead","S","s","sky",[9,3,4,6],"Only likes beautiful goals. Misses the easy ones.","pax",["max+kian*.3",2,"short","#1b120c",0,"#3f7d4a"]),ze("nia","Nia","Magnet","S","r","glue",[7,4,7,7],"Two defenders follow her everywhere. A friend is free!","suri",["zuri",4,"puffs","#120c09",1]),ze("thor","Torben","Hammer","S","r","rocket",[9,4,3,5],"Hits it hard. Very hard. Where? Good question.","otis",["max+mika*.2",0,"flat","#f0dca0",0,"#5aa7d6"])],iu=n=>Nd.find(e=>e.id===n),Dd={mateo:"theo2",leon:"leo9"},Eg=new Set(["omar","freya","blaze","tara","jabari","rex","atlas","emi","luca","kenji","mateo","nova","nico","sana","maya","aria","ivy","zola","dami","leon"]);var Rg={a:["The gap",["space","shoot"]],b:["Traffic jam",["crowd","shoot"]],c:["The giant",["giant","shoot"]],d:["Long shot",["far","shoot"]],e:["Down the wing",["wing","cross"]],f:["Corner kick",["corner"]],g:["Win it back",["steal","crowd","shoot"]],h:["Counter attack",["d-cross","space","rush"]],i:["Stop him!",["d-run","save"]],j:["Here comes Tank",["d-tank","save"]],k:["Chip the keeper",["steal","chip"]],l:["Free kick",["free"]],m:["Two shadows",["decoy","shoot"]],n:["Last 20 seconds",["crowd","giant","shoot"],"clock"],o:["One on one",["space","rush"]],p:["Hold the lead",["d-run","d-cross","save"]],q:["Read the pass",["d-pass","space","shoot"]],r:["The dancer",["d-dance","save"]],s:["It\u2019s a trap!",["trap","shoot"]],t:["Side to side",["crowd","wing","cross"]],u:["Three saves",["save","save","save"]],v:["Team goal",["space","crowd","giant","shoot"]],w:["Turn it around",["d-tank","far","shoot"]],x:["The beautiful one",["steal","corner"]],y:["Storm at the back",["d-pass","d-tank","save"]],z:["Everything",["d-dance","space","decoy","shoot"]]};var Ys=[{id:"pals",name:"Park Pals",place:0,kit:{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},path:"abicfdogeB",boss:{name:"Sleepy Sid",tip:"He wakes up late. Shoot at the corners!",q:{r:.34,v:2.4,reach:.8,nap:1}}},{id:"bees",name:"Busy Bees",place:1,kit:{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"hoops",ink:"#151515",outline:"#ffffff"},path:"kgbjlqmhnB",boss:{name:"Buzz",tip:"He never stands still. Wait until he is on one side.",q:{r:.16,v:2.4,reach:.8,sway:2.1}}},{id:"wall",name:"The Wall",place:0,kit:{a:"#7a8496",b:"#ffffff",shorts:"#39424f",socks:"#7a8496",style:"plain"},path:"tmucxdrlvB",boss:{name:"Octo",tip:"His arms are very long. Shoot low!",q:{r:.16,v:3,reach:1.45,low:.42}}},{id:"bears",name:"Snow Bears",place:2,kit:{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},rule:"snow",path:"hjfwapkbnB",boss:{name:"Big Berg",tip:"He fills the goal. Can he get down?",q:{r:.2,v:2.8,reach:1.35,low:.36,size:1.62}}},{id:"foxes",name:"Sly Foxes",place:3,kit:{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},path:"sqmitoylgB",boss:{name:"Copy Cat",tip:"He follows your finger. Trick him!",q:{r:.1,v:3.1,reach:.95,follow:1}}},{id:"cats",name:"Night Cats",place:1,kit:{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},rule:"memo",path:"brseuchdvB",boss:{name:"The Flea",tip:"Small and quick. Can he jump?",q:{r:.08,v:4.2,reach:.85,high:.34,size:.72}}},{id:"giants",name:"Thunder Giants",place:0,kit:{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"bolt"},rule:"big",path:"cjwfymnktB",boss:{name:"Rumble",tip:"He runs out at you. Shoot high over him!",q:{r:.14,v:3.3,reach:1.25,high:.4,size:1.4,out:3.2}}},{id:"crabs",name:"Beach Crabs",place:3,kit:{a:"#ff5d73",b:"#ffe9c9",shorts:"#ffe9c9",socks:"#ff5d73",style:"sash"},rule:"ball",path:"exilqgposB",boss:{name:"Captain Claw",tip:"He walks sideways, fast. Wait for it!",q:{r:.12,v:3.4,reach:1,sway:3}}},{id:"robots",name:"The Robots",place:4,kit:{a:"#19c2d8",b:"#10163a",shorts:"#10163a",socks:"#19c2d8",style:"bolt"},rule:"clock",path:"nqumtydhvB",boss:{name:"KX-9",tip:"He copies you, and he is fast. Change your mind late!",q:{r:.06,v:3.8,reach:1.05,follow:1.7}}},{id:"moon",name:"Moon United",place:5,kit:{a:"#f4f7fb",b:"#7b4dff",shorts:"#7b4dff",socks:"#f4f7fb",style:"sash",ink:"#2b1160",outline:"#ffffff"},rule:"moon",path:"kxcwfplszB",boss:{name:"The Comet",tip:"Low, high, wait. You know it all now.",q:{r:.08,v:3.7,reach:1.15,mix:1}}}],na=Ys.length*10;function _r(n){let e=Math.floor((n-1)/10),t=(n-1)%10,i=Ys[e],s=i.path[t],r=Math.min(1,(n-1)/85),o=new Set(i.rule&&t!==0||i.rule==="snow"||i.rule==="moon"?[i.rule]:[]);if(s==="B")return{n,w:e,i:t,k:r,boss:i.boss,title:i.boss.name,steps:[["space","crowd","giant","decoy","trap"][e%5],"shoot","shoot","shoot"],tw:o,gk:i.boss.q,mir:e%2};let a=Rg[s];return a[2]&&o.add(a[2]),{n,w:e,i:t,k:r,title:a[0],steps:a[1],tw:o,gk:su(r),mir:n*7%3===0}}var su=n=>({r:.3-.18*n,v:1.7+2*n,reach:.72+.36*n,sway:1+.7*n});function zd(n){let e=0;for(let l of n)e=e*31+l.charCodeAt(0)>>>0;let t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=t()*Ys.length|0,s="bcdefghjkmnopqrstvwxz",r=Rg[s[t()*s.length|0]],o=["memo","big","ball","clock","moon"],a=new Set([o[t()*o.length|0]]);return Ys[i].rule==="snow"&&a.add("snow"),r[2]&&a.add(r[2]),{n:0,day:n,w:i,i:0,k:.45,title:r[0],steps:r[1],tw:a,gk:su(.5),mir:t()<.5}}var Cg={snow:"Snow!",memo:"Remember the cards!",big:"Everybody is huge!",ball:"Giant ball!",clock:"Be quick!",moon:"No gravity!"};var Ud={space:"So much space!",crowd:"So many players!",giant:"He is HUGE!",far:"The goal is open!",wing:"Get past him!",cross:"Who gets the cross?",corner:"Corner! Who jumps?",steal:"They have the ball!",decoy:"I have two shadows!",trap:"Look behind them!","d-run":"Stop the runner!","d-tank":"Here comes Tank!","d-cross":"High ball!","d-pass":"He wants to pass!","d-dance":"He is dancing!"},Fd={shoot:"Swipe to shoot!",chip:"Over the keeper! Swipe!",free:"Swipe around the wall!",rush:"Swipe past the keeper!",save:"Swipe to the ring!",meet:"Tap when the rings meet!"};hg("derbyday");var Ee=wg,{ss:rs,sat:br,mix:St,angle:El}=ud,{sin:ln,cos:Wd,abs:kn,min:Et,max:Qt,PI:jt,hypot:Ci,atan2:ti,exp:bs}=Math,[Ue,Sr]=U0("dreamgoal",{v:1,sound:!0,music:!0,goals:0,best:0,lv:{},own:{},packs:0,open:0,gift:{d:"",n:0},day:{d:"",st:0},seen:{}}),Xd="",cu=z0(n=>{Xd=n;let e=Ve("#board");e&&(e.textContent=n)}),Zr=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},Mt=H0({key:"dream",blobs:40}),{scene:Js,ball:Hg,trail:mu,sparks:qd,C:At,cam:$s}=Mt,Vi=n=>n[Math.random()*n.length|0],hu=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}return n},ZS={fast:'<path d="M28 3 9 27h12l-4 18 20-25H25z"/>',pass:'<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="8"/><path d="M24 1v10M24 37v10M1 24h10M37 24h10" stroke="currentColor" stroke-width="5"/>',strong:'<path d="M8 40c-3-8-2-19 2-27l3-7c1-3 7-3 8 0l1 5c0 3-3 4-6 4l-1 8c4-5 11-6 16-3 7 3 10 9 9 16-9 8-22 9-32 4z"/>',trick:'<path d="M9 41c0-9 6-10 13-13s12-5 12-11-5-8-10-8-9 3-10 8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="37" r="7"/>',head:'<circle cx="24" cy="31" r="12"/><circle cx="33" cy="10" r="7"/><path d="M8 16V5M3 10l5-6 5 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',flip:'<path d="M40 27a16 16 0 1 1-6-14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="m27 15 14 2-1-15z"/><circle cx="24" cy="26" r="6"/>',fake:'<path d="M5 20h9l14-11v30L14 28H5z"/><path d="M34 17c4 4 4 10 0 14M39 11c8 7 8 19 0 26" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',shot:'<path d="M30 3c9 1 14 6 15 15L31 32l-15-15zM13 20l-9 3 8 6M28 35l-3 9-6-8" /><path d="m13 31-8 12 12-8z"/>'},sa=n=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">${ZS[n]}</svg>`,Nn={fast:{n:"Fast",c:"#ffd21f",i:"#3b2500"},pass:{n:"Pass",c:"#35c9ff",i:"#062a4a"},strong:{n:"Strong",c:"#ff7a3d",i:"#3d0f00"},shot:{n:"Shot",c:"#ff4f9a",i:"#40001f"},trick:{n:"Trick",c:"#b6ff2e",i:"#173800"},head:{n:"Header",c:"#a98bff",i:"#1d0a4d"},flip:{n:"Flip",c:"#4ff0c0",i:"#00382a"},fake:{n:"Fake",c:"#ffffff",i:"#1b2250"}},KS={turbo:"fast",radar:"pass",cross:"pass",lock:"strong",sky:"head",rocket:"shot",glue:"trick",banana:"flip",boss:"fake"},JS={rocco:"flip",fia:"flip",nia:"fake",kenji:"fake",gus:"strong",mags:"strong",ziggy:"fake"},gu=n=>JS[n.id]||KS[n.power],Wg=n=>window.__pk&&window.__pk[n.replace(/^\.\.?\//,"").split("?")[0]]||n,xu=n=>Wg(Eg.has(n)?`../stadium-league/cards/${Dd[n]||n}.webp?v=1`:`cards/${n}.webp?v=1`),jS=n=>n.look||ig(Dd[n.id]||n.id).look,la=Nd.filter(n=>n.role!=="K"),Ig=n=>la.filter(e=>gu(e)===n),Ml=null,Hi=n=>{if(!(!Ue.sound||!vg()||yr))try{Ml&&Ml.pause(),Ml=new Audio(Wg("v/"+n+".mp3")),Ml.volume=1,Ml.play().catch(()=>{})}catch{}},Dn=[],W,qe,qn=[],fe=[],Ai,tt="load",Xt=0,ni=1,en=1,Kr=null,kl=0,jr=[],Ke=null,Wi=[],Od=0,Gi=null,js=null,Tn=null,ut=null,uu=sg[0],Jt,Oe=null,wr=3,Ms=!1,cs=1,Il=1,Ri=null;function ra(n,e,t,i,s=1){let r={pl:new Yh({...n,...e,band:n.hair==="tail"?e.b:null,number:t,name:i,scale:s}),pose:ns(),b:ns(),x:0,z:0,yaw:0,sp:0,v:0,tx:null,ph:Math.random(),act:null,at:0,ry:0,roll:0,on:!0,sc:s,seed:Math.random()*9,smile:.2};return Js.add(r.pl.group),Dn.push(r),r}var xi=(n,e,t,i=6)=>{n.jk=!0,n.act=null,n.lock=!1,n.look=null,n.spin=0,n.tx=e,n.tz=t,n.sp=i},ye=(n,e,t,i=5)=>(n.jk=!1,n.tx=e,n.tz=t,n.sp=i,()=>n.tx===null),QS=n=>{n.tx=null},he=(n,e,t={})=>{n.jk=!1,n.act={k:e,...t},n.at=0},mn=(n,e,t,i)=>{n.x=e,n.z=t,n.tx=null,n.v=0,n.act=null,n.ry=n.roll=0,n.jk=!1,n.on=!0,n.look=null,i!==void 0&&(n.yaw=i)},$={own:null,x:0,y:dt,z:0,f:null,fx:0},pt=(n,e,t,i=0,s={})=>($.own=null,$.v=null,$.f={x0:$.x,y0:$.y,z0:$.z,to:e,T:t*(i>1?1+(cs-1)*.4:1),h:i*cs,t:0,...s},()=>!$.f),fu=n=>{let e=.52+(n.v>1?.12*ln(n.ph*jt*4):0);return[n.x+ln(n.yaw)*e-Wd(n.yaw)*.13,dt,n.z+Wd(n.yaw)*e+ln(n.yaw)*.13]};function eM(n,e){if(!n.on){n.pl.group.visible=!1;return}n.pl.group.visible=!0;let t=0,i=1;if(n.jk&&!n.act){let c=0,h=0,f=0;n.tx!==null&&(c=n.tx-n.x,h=n.tz-n.z,f=Ci(c,h));let u=f<.07?0:Et(n.sp,.9+f*2.6),d=Et(f,u*e),m=u>5.2;f>.001&&(n.x+=c/f*d,n.z+=h/f*d),n.v+=(u-n.v)*(1-bs(-e*9));let y=m?ti(c,h):ti($.x-n.x,$.z-n.z);if(n.yaw+=El(n.yaw,y)*(1-bs(-e*9)),f>.001){let g=ti(c,h)-n.yaw;t=ln(g),i=Wd(g)}}else if(n.tx!==null){let c=n.tx-n.x,h=n.tz-n.z,f=Ci(c,h),u=n.sp*e;f<=Qt(.06,u)?(n.x=n.tx,n.z=n.tz,n.tx=null):(n.x+=c/f*u,n.z+=h/f*u,n.yaw+=El(n.yaw,ti(c,h))*(1-bs(-e*11))),n.v+=(n.sp-n.v)*(1-bs(-e*9))}else{n.v+=(0-n.v)*(1-bs(-e*10));let c=n.look||(n.act?null:$);c&&!n.lock&&(n.yaw+=El(n.yaw,ti(c.x-n.x,c.z-n.z))*(1-bs(-e*7)))}n.ph=(n.ph+id(Qt(n.v,.01))*e*(n.v>.3?1:0))%1;let s=n.b;n.v>.5?(nd(s,Et(n.v,9.6),t,i,n.ph,{}),n.jk&&n.v<5.2&&(s[w.py]-=.07,s[w.cpitch]+=.14,s[w.AL+1]=Qt(s[w.AL+1],.55),s[w.AR+1]=Qt(s[w.AR+1],.55))):_s(s,Xt+n.seed,n.seed,n.gk?.8:n.jk?.75:.12);let r=0,o=0,a=n.act;if(a){n.at+=e;let c=n.at;if(a.k==="strike"){let h=ns();h.set(s),rd(h,{style:a.style||"laces",foot:-1,pow:a.pow??1,dir:a.dir||0,bx:-.14,bz:.46,h:a.h||.2},c),fl(s,s,h,br(c*9)*(1-rs(.62,.85,c))),c>.9&&(n.act=null)}else if(a.k==="cheer")hd(s,a.how||"jump",c,n.seed);else if(a.k==="dive")od(s,{dir:a.dir,high:a.high},c);else if(a.k==="fall"){let h=rs(.02,.3,c);o=(a.back?-1.42:1.42)*h,r=.13*h+(a.up||0)*4*br(c/.6)*(1-br(c/.6)),s[w.AL]=St(s[w.AL],2.3,h),s[w.AR]=St(s[w.AR],2,h),s[w.AL+1]=.8,s[w.AR+1]=.8,c<.6&&(s[w.L+2]+=.3*ln(c*22),s[w.R+2]-=.3*ln(c*22))}else if(a.k==="fly"){let h=br(c/a.T);n.x=St(a.x0,a.x1,h),n.z=St(a.z0,a.z1,h),r=.13+a.h*4*h*(1-h),o=-1.45-(1-h)*h*2,n.spin=a.spin*jt*2*h,s[w.AL]=2.6,s[w.AR]=2.4,s[w.AL+1]=1.2,s[w.AR+1]=1.2,s[w.L+2]+=.35*ln(c*20)*(1-h),s[w.R+2]-=.35*ln(c*20)*(1-h)}else if(a.k==="charge")s[w.cpitch]+=.5,s[w.AL]=.9,s[w.AR]=.4,s[w.AL+3]=s[w.AR+3]=1.9,s[w.cyaw]+=.5;else if(a.k==="arms")s[w.AL+1]=1.25+.12*ln(Xt*4+n.seed),s[w.AR+1]=1.25-.12*ln(Xt*4+n.seed),s[w.py]-=.08;else if(a.k==="proud")s[w.AL]=s[w.AR]=.15,s[w.AL+1]=s[w.AR+1]=.75,s[w.AL+3]=s[w.AR+3]=1.7,s[w.L]=.24,s[w.R]=-.24,s[w.py]-=.03,s[w.hpitch]-=.1;else if(a.k==="slide")ad(s,{foot:1},Et(c,.5));else if(a.k==="step")cd(s,c%.42,(c/.42|0)%2?1:-1);else if(a.k==="header"){let h=br(c/a.T);r=4*a.h*h*(1-h),s[w.cpitch]+=St(-.5,.75,rs(.42,.62,h))*(1-rs(.8,1,h)),s[w.hpitch]+=St(-.2,.4,rs(.42,.6,h)),s[w.AL+1]=s[w.AR+1]=1.1,s[w.L+2]-=.22,s[w.R+2]-=.3,h>=1&&(n.act=null)}else if(a.k==="bike"){let h=br(c/a.T);r=St(0,.95,rs(0,.45,h))*(1-rs(.62,1,h))+.13*rs(.7,1,h),o=-1.62*rs(.05,.5,h),s[w.AL+1]=s[w.AR+1]=1.35;let f=rs(.3,.52,h)*(1-rs(.7,.95,h));s[w.R+1]+=.55*f,s[w.R+2]+=.5*f,s[w.L+1]+=.28,s[w.L+2]+=.25-.3*f}else a.k==="tired"?(s[w.cpitch]+=.45+.08*ln(Xt*9),s[w.hpitch]+=.25,s[w.AL+1]=.5+.2*ln(Xt*9),s[w.AR+1]=.5-.2*ln(Xt*9)):a.k==="call"?(s[w.AR]=2.75+.25*ln(Xt*9+n.seed),s[w.AR+1]=.25):a.k==="stumble"?(ld(s,c),c>.75&&(n.act=null)):a.k==="oops"&&(s[w.AL]=s[w.AR]=2.2,s[w.AL+1]=s[w.AR+1]=.55,s[w.AL+3]=s[w.AR+3]=2,s[w.hpitch]+=.25)}(!a||a.k!=="fly")&&(n.spin=0),s[w.ry]=r,s[w.rpitch]=o,fl(n.pose,n.pose,s,1-bs(-e*(a&&(a.k==="strike"||a.k==="dive"||a.k==="fly")?45:24))),tM(n,n.pose,n.x,n.z,n.yaw+(n.spin||0)),n.pl.face(0,e);let l=n.pl.mat.userData.u;l.smile.value+=(n.smile-l.smile.value)*Et(1,e*6)}var tM=(n,e,t,i,s)=>{n.pl.set(e,t,i,s)};function nM(n){if($.own){let[t,i,s]=fu($.own),r=1-bs(-n*28);$.x=St($.x,t,r),$.y=St($.y,i,r),$.z=St($.z,s,r)}else if($.f){let t=$.f;t.t+=n;let i=br(t.t/t.T),s=t.to,r=typeof s=="function"?s():s;$.x=St(t.x0,r[0],i)+(t.bend||0)*4*i*(1-i),$.z=St(t.z0,r[2],i),$.y=St(t.y0,r[1],i)+t.h*4*i*(1-i),i>=1&&($.f=null,t.then&&t.then())}else $.v&&($.x+=$.v[0]*n,$.y+=$.v[1]*n,$.z+=$.v[2]*n,$.v[1]-=9.8/cs*n,$.y<dt&&($.y=dt,$.v[1]=kn($.v[1])*.5,$.v[0]*=.7,$.v[2]*=.7));Mt.roll($.x,$.y+dt*(Il-1),$.z);let e=$.f&&$.f.hot;mu.push($.x,$.y,$.z,e?1:$.f?.35:0)}var zn=null;function iM(){let n=xr(128,256,a=>{a.fillStyle="#fff";for(let l=0;l<2;l++){a.beginPath();let c=20+l*128;a.moveTo(64,c),a.lineTo(118,c+62),a.lineTo(118,c+96),a.lineTo(64,c+38),a.lineTo(10,c+96),a.lineTo(10,c+62),a.fill()}});n.wrapS=n.wrapT=ds;let e=(a,l,c)=>{let h=new vt(new hn(a,l).rotateX(-jt/2),c);return h.rotation.y=jt,h.position.y=.022,h.renderOrder=2,h.visible=!1,Js.add(h),h},t=(a,l={})=>new Gn({color:a,transparent:!0,depthWrite:!1,fog:!1,...l}),i=e(2.6,8,t("#b6ff2e",{map:n,opacity:.85}));n.repeat.set(1,3);let s=e(2.9,8.4,t("#b6ff2e",{opacity:.22}));s.position.y=.016;let r=new vt(new Lo(2.1,2.45,48).rotateX(-jt/2),t("#ff4a3d",{opacity:.9}));r.position.y=.02,r.visible=!1,r.renderOrder=2,Js.add(r);let o=Object.keys(Nn).reduce((a,l)=>{let c=new vt(new Lo(.52,.72,36).rotateX(-jt/2),t(Nn[l].c));c.position.y=.024,c.renderOrder=3,c.visible=!1,Js.add(c);let h=new vt(new ai(.62,.62,2.5,28,1,!0),t(Nn[l].c,{opacity:.2,side:un,blending:zs}));return h.position.y=1.25,c.add(h),a[l]=c,a},{});zn={lane:i,base:s,ring:r,spots:o,arrow:n}}var Nl=()=>{for(let n of[zn.lane,zn.base,zn.ring,...Object.values(zn.spots)])n.visible=!1},sM={head:"max+kofi*.3",skin:"#a36a40",hair:"flat",hairColor:"#17100c",girl:0},Rl={space:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.7],[5.3,.4],[8.4,1.6],[-3.1,2.3],[1,4.7],[4.3,4.5],[7.9,4.2]],trap:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.5],[5.3,-1.4],[8.4,.6],[-3.1,2.3],[-2.2,8.4],[1.2,5],[-5.4,6.4]],crowd:[[3.4,-5],[-3.6,-6],[-1.5,2.5],[.6,2],[2.1,3.4],[-.3,4.5],[-4.4,11],[-1.7,11.7],[2.7,11.5],[6.8,10.9]],giant:[[4.6,-6.5],[-3.4,-7],[-3.8,-3.6],[6,-3],[5.4,1.6],[8,.4],[-2.9,8.3],[-.4,3.6],[2.8,6.7],[6.2,5.7]],far:[[5,-6.5],[-3.6,-7.5],[-3.9,-3.4],[3.6,.9],[6.6,2.1],[8.6,0],[-4.9,5.5],[-2.6,5.2],[2.5,5.3],[5.3,5.3]],wing:[[-4,-5],[-8,-6],[1.6,-3.6],[-2.9,1.2],[-6.4,2.4],[-9.5,.8],[.5,3.1],[-6.6,7.2],[-3.4,6.2],[-10,6.8]],decoy:[[4.4,-5],[-3.4,-6],[-.9,4.2],[.9,5],[4.6,1.8],[-4,-2.4],[-3.6,8],[.1,9.2],[3.7,8.2],[7.4,7.6]],steal:[[3.2,-1.5],[-3.4,-2],[-.2,3.6],[2.9,5.4],[-3.3,6],[6.2,4.4],[-4.1,10.6],[-1,11.4],[3,11],[7,10.4]],cross:[[2,-20],[-4,-22],[3.6,-8.1],[.2,-9.6],[-3.8,-9.4],[7.2,-8.2],[8.6,-4.6],[-1.9,-3.4],[1.7,-3.9],[-4.2,-5.4]],shut:[[3,-15],[-3,-16],[-3.4,-14],[4,-13.6],[6.4,-12],[8,-13],[-4.6,-6.6],[5.6,-9.4],[4,-6],[6.6,-7]]},Dt={cx:0,m:1,z:0,d:1,step:"space"},le=n=>Dt.cx+Dt.m*n,oa=n=>Qt(-7.2,Et(15,n)),Yd=(n,e,t=8.6)=>Rl[n].forEach(([i,s],r)=>xi(fe[r],n==="cross"||n==="shut"?i:oa(le(i)),Et(j-3.2,e+s),t)),rM=(n,e,t=0)=>fe.filter(i=>i.on).sort((i,s)=>Ci(i.x-n,i.z-e)-Ci(s.x-n,s.z-e))[t],Xg=(...n)=>{zn.keep=n},Cl=(n,e,t=0)=>{for(let i of[zn.lane,zn.base])i.position.x=n,i.position.z=e,i.rotation.y=jt+t;Xg(zn.lane,zn.base)},Ks=(n,e)=>{zn.ring.position.set(n,.02,e),Xg(zn.ring)},fa=(n=70)=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},qg=(n,e)=>{Mt.dust(n,e,26,"#fff1b8"),qd.emit(0,0,0,26,()=>({x:n,y:1.1,z:e,vx:(Math.random()-.5)*7,vy:Math.random()*5,vz:(Math.random()-.5)*7,g:5,d:1.5,l:.7,s:.16,c:Vi(["#ffd23f","#ff7a3d","#fff"])}))};function*du(n,e,t){n.jk=!1,n.act={k:"charge"},n.at=0,n.lock=!1,n.tx=e.x,n.tz=e.z-t*.85,n.sp=6.6,yield()=>n.tx===null,ni=.16,en=1,At.shake=.55,Ee.tackle(),Ee.kick(1),fa(),he(e,"fly",{x0:e.x,z0:e.z,x1:e.x+(Dt.m>0?5.4:-4.6),z1:e.z+t*4.2,h:2.8*cs,T:1.05*(1+(cs-1)*.5),spin:2}),qg(e.x,e.z),_t("BAM!"),yield .1,n.act=null}var Mr={space:{win:{fast:3,pass:2},help:[-2.2,1,6.4],sign(n){Cl(le(-2.2),n+6.9)},play:{*fast(n,e){yield*os(n,le(-2.3),e+.9),Ke={k:"run",a:n},Ee.skill(),Pn("skill"),n.smile=1,ye(n,le(-2.2),e+8.2,n.gold?11.6:10.4),n.hot=!0,ye(fe[6],le(-2.9),e+5.5,5.6),ye(fe[8],le(1.4),e+8,6.4);let t=Xt;yield()=>n.z>e+2.6||Xt-t>1.5,ye(fe[7],le(-.7),e+5.9,8.2),yield()=>n.z>e+4.6||Xt-t>2,he(fe[7],"slide"),Ee.tackle(),Mt.dust(fe[7].x,fe[7].z,14),he(fe[6],"stumble"),yield()=>n.tx===null,n.hot=!1,he(fe[6],"fall"),Ee.win()},*pass(n,e){yield*os(n,le(-.8),e-.2),ye(W,le(-2.3),e+8,9.6),W.hot=!0,Ke={k:"run",a:W},yield*Ei(n,"pass"),yield pt(null,()=>[W.x,dt,W.z+.7],1.05,0,{hot:!0}),W.hot=!1,gn(W),he(fe[6],"fall"),Ee.win()}}},crowd:{win:{trick:3,pass:2},help:[.1,1.4,6.1],sign(n){Ks(le(.2),n+3.2)},play:{*pass(n,e){yield*os(n,le(-1.5),e-.2),ye(W,le(.4),e+7.8,9),Ke={k:"high",z:e+4.6},xi(fe[2],le(-1.8),e+1.3,4),xi(fe[3],le(-.2),e+1,4),yield .3,yield*Ei(n,"curl",.2),Pn("cross");let t=pt(null,()=>[W.x-.1,dt,W.z+.7],1.15,3,{hot:!0,bend:-.5});yield .5;for(let i=2;i<6;i++)he(fe[i],"oops");n.lock=!1,xi(fe[7],le(-.6),e+10.4,4),yield t,gn(W),Ee.win(),n.smile=1,he(n,"cheer",{how:"pump"})},*trick(n,e){yield*os(n,le(-1.2),e+.4),Ke={k:"high",z:e+3.8,low:1},Ee.skill(),Pn("skill"),n.smile=1;let t=[[-.4,1.5,2],[1.5,2.7,3],[.9,4.1,4],[-1.1,5,5],[-.2,7.4,0]];for(let[i,s,r]of t)ye(n,le(i),e+s,n.gold?8.6:7.4),yield()=>n.tx===null,r&&(he(fe[r],r%2?"fall":"stumble",{back:r===3}),Ee.pass(),Mt.dust(fe[r].x,fe[r].z,9));he(fe[4],"fall"),Ee.win(),_t("OL\xC9!")}}},giant:{win:{trick:3,strong:2},help:[-.4,1.6,5.6],sign(n){Ks(le(-.4),n+3.6)},play:{*strong(n,e){let t=fe[7];yield*os(n,le(-.7),e+.6),Ke={k:"low",z:e},xi(fe[8],le(3.4),e+6.4,4),yield*du(n,t,1),he(fe[8],"oops"),ye(n,le(-.4),e+6.4,6),yield 1,Mt.dust(t.x,t.z,20),At.shake=.25,Ee.tackle(),yield()=>n.tx===null,n.smile=1},*trick(n,e){let t=fe[7];yield*os(n,le(-.6),e+.9),Ke={k:"low",z:e},he(n,"step"),yield .8,n.act=null,ni=.3,Ee.skill();let i=pt(null,[t.x,dt,e+6],.62,0,{hot:!0});he(t,"oops"),ye(n,le(1.2),e+3.8,9),yield()=>n.tx===null,_t("NUTMEG!"),ye(n,le(-.4),e+5.6,9),yield i,he(t,"fall",{back:!0,up:.3}),At.shake=.3,Ee.tackle(),Mt.dust(t.x,t.z,24),yield()=>n.tx===null,gn(n),ye(n,le(-.4),e+6.6,6),yield()=>n.tx===null,n.smile=1}}},far:{win:{shot:3},help:[-.1,1,6.4],sign(n){Cl(le(-.1),n+5.6)},play:{*shot(n,e){yield*os(n,le(-.3),e+1),Ke={k:"behind",a:n},xi(fe[7],le(-1.5),e+5,5),xi(fe[8],le(1.6),e+5,5),yield .42,n.yaw=0,yield*Ei(n,"laces",0),Pn("shot"),At.shake=.3,he(fe[7],"slide");let t=pt(null,[1.3,1.5,j-.9],.62,.4,{hot:!0});yield .3,he(qe,"dive",{dir:qe.x<1.3?-.9:.9,high:.7}),qe.tx=1.1,qe.tz=j-.6,qe.sp=4,yield t,ca(),At.shake=.3,Pn("save"),n.lock=!1,ye(W,-.2,j-9.5,8.5),yield pt(null,()=>[W.x,dt,W.z+.7],.95,1.9),gn(W),yield .2,qe.act=null}}},wing:{win:{trick:3,fast:2},help:[2.6,1,5],cx:6.6,flat:1,sign(n){Cl(le(2.6),n+6.2)},play:{*fast(n,e){yield*os(n,le(1.4),e+.6),Ke={k:"run",a:n},Ee.skill(),n.hot=!0,n.smile=1,ye(fe[6],le(2),e+3.4,7),ye(n,le(3.4),j-4.8,10.8),yield()=>n.z>e+2.6,he(fe[6],"slide"),Mt.dust(fe[6].x,fe[6].z,12),Ee.tackle(),Yd("cross",j),he(fe[6],"fall"),yield()=>n.tx===null,n.hot=!1},*trick(n,e){yield*os(n,le(.6),e+1),Ke={k:"low",z:e},he(n,"step"),yield 1.05,n.act=null,ye(n,le(-.7),e+2.2,7),he(fe[6],"stumble"),yield()=>n.tx===null,Ee.skill(),_t("BYE BYE!"),ye(n,le(2.4),e+4.4,8.6),he(fe[6],"fall"),yield()=>n.tx===null,Ke={k:"run",a:n},Yd("cross",j),he(fe[6],"fall"),ye(n,le(3.4),j-4.8,9.6),yield()=>n.tx===null}}},decoy:{win:{fake:3,strong:2},help:[.1,2.4,4.6],sign(n){Ks(le(0),n+4.6)},play:{*fake(n,e){n.jk=!1,n.lock=!1,Ke={k:"high",z:e+4},he(n,"call"),Pn("skill"),yield .2,n.act=null,ye(n,le(6.4),e+4.4,9),yield .25;for(let[t,i]of[[fe[2],.8],[fe[3],1.7]])ye(t,le(6.4)-Dt.m*i,e+4.6-i*.5,7.6);_t("LOOK HERE!"),yield .7,yield*Pg(e+6),he(fe[2],"oops"),he(fe[3],"oops"),n.smile=1,he(n,"cheer",{how:"jump"})},*strong(n,e){n.lock=!1,Ke={k:"low",z:e+1},ye(n,le(-.2),e+3.5,8),yield()=>n.tx===null,At.shake=.45,Ee.tackle(),fa(),qg(n.x,n.z+.4),_t("BUMP!"),he(fe[2],"fly",{x0:fe[2].x,z0:fe[2].z,x1:le(-4),z1:e+6,h:1.5*cs,T:.8,spin:1}),he(fe[3],"fly",{x0:fe[3].x,z0:fe[3].z,x1:le(4.4),z1:e+6.6,h:1.5*cs,T:.8,spin:-1}),he(n,"proud"),yield .3,yield*Pg(e+6.2)}}},trap:{win:{fake:3,pass:2},help:[4.6,1,6],sign(n){Ks(le(-2.2),n+8.2)},play:{*fake(n,e){n.lock=!1,Ke={k:"high",z:e+4},he(n,"call"),yield .2,n.act=null,ye(n,le(-6),e+6.4,9),yield .3,ye(fe[7],le(-5.4),e+7.6,7),ye(fe[9],le(-6.4),e+7.2,6),_t("LOOK HERE!"),yield .55,W.hot=!0,ye(W,le(-1.6),e+8,10),yield*Ei(ut,"pass"),yield pt(null,()=>[W.x,dt,W.z+.7],.95,0,{hot:!0}),W.hot=!1,gn(W),he(fe[7],"oops"),Ee.win()},*pass(n,e){yield*os(n,le(-.8),e-.3),ye(W,le(5.2),e+6.6,9),Ke={k:"high",z:e+3.6},yield .3,yield*Ei(n,"curl",-.4),Pn("cross"),yield pt(null,()=>[W.x-.1,dt,W.z+.7],1.15,2.6,{hot:!0}),gn(W),he(fe[7],"oops"),he(fe[8],"stumble"),Ee.win()}}},steal:{win:{fast:3,strong:2},help:[-.2,2.4,3.6],theirs:2,sign(n){Ks(le(-.2),n+3.6)},play:{*fast(n,e){n.lock=!1,Ke={k:"low",z:e+.4};let t=fe[2];n.hot=!0,ye(n,t.x-.2,t.z-1.9,11),yield()=>n.tx===null,n.hot=!1,he(n,"slide"),Ee.tackle(),At.shake=.3,Mt.dust(t.x,t.z,18),yield .16,pt(null,[le(.8),dt,e+1.2],.4),he(t,"fall"),_t("MINE!"),yield .55,n.act=null,ye(n,le(.8),e+1.1,6),yield()=>n.tx===null,gn(n),Ee.win()},*strong(n,e){n.lock=!1,Ke={k:"low",z:e+.4};let t=fe[2];$.own=null,yield*du(n,t,1),$.own=n,ut=n,yield .5,n.smile=1,Ee.win()}}}},oM={head:[[.7,1.62,-4.7],"header"],flip:[[-.2,1.42,-5.6],"bike"],shot:[[-1.2,.62,-8.4],"volley"]};for(let n of["cross","corner"])Mr[n]={win:{flip:3,head:2,shot:2},abs:1,help:[.4,2.6,-5],sign(){Ks(.2,j-5)},play:{head:Bd,flip:Bd,shot:Bd}};function*Bd(n,e,t){let[[i,s,r],o]=oM[t],a=ut,l=1.55,c=j+r;n.lock=!1,ye(n,i-.1,c-(t==="flip"?-.3:.35),6.5),Ke={k:"meet"},a.lock=!0,a.yaw=ti(i-a.x,c-a.z),yield*Ei(a,"curl",.3),Pn("cross");let h=pt(null,[i,s,c],l,2.3,{hot:!0}),f=$.f,u=!1;Hi("meet"),wl=null;let d=o==="header"?.34:o==="bike"?.46:.24;for(ls={x:i,y:s,z:c,u:0},Ve("#tap").hidden=!1,Ve("#tell").textContent=Fd.meet,Ve("#tell").hidden=!1;$.f===f;){let S=f.T-f.t;ls.u=f.t/f.T,en=S<.75?St(.24,.42,Oe.k):1,!u&&S<=d&&(u=!0,n.lock=!0,n.yaw=o==="bike"?jt:0,he(n,o==="volley"?"strike":o,o==="header"?{T:.7,h:.5*Et(cs,1.6)}:o==="bike"?{T:.95}:{style:"volley"})),wl===null&&Pl&&(wl=S),yield .001}Pl=!1,ls=null,Ve("#tap").hidden=Ve("#tell").hidden=!0,en=1,At.shake=.25,Ee.kick(1);let m=wl===null?9:wl,y=m<.13?2:m<.34?1:0,g=Math.random()<.5?-1:1;if(Ri=n,!y)return pt(null,[g*2.6,4.2,j+3],.6,.4,{hot:!0}),_t(m>8?"TAP!":"TOO EARLY!","bad"),yield .5,he(n,"oops"),ca(),yield .5,!1;y===2&&(Ms=!0,_t("PERFECT!"));let p=[g*(y===2?2.1:1.35),t==="head"?.5:1.5];return yield*Zd(p,{T:.42,sure:y===2})}function*Ei(n,e,t){n.lock=!0,t!==void 0&&e!=="laces"&&(n.yaw=t),he(n,"strike",{style:e,pow:e==="pass"?.5:.9,h:.2}),yield e==="pass"?.16:.24,Ee.kick(e==="pass"?.4:.9),n.lock=!1}var gn=n=>{$.own=n,$.f=$.v=null,ut=n,n.lock=!1},ca=()=>{Ee.save?Ee.save():Ee.ooh()};function*Pg(n){let e=ut;ye(W,le(.3),n,7),e.lock=!0,e.yaw=ti(W.x-e.x,W.z-e.z),yield*Ei(e,"pass"),yield pt(null,()=>[W.x,dt,W.z+.7],.7,0,{hot:!0}),gn(W),Ee.win(),yield()=>W.tx===null}function*os(n,e,t){Nl();let i=ut;if(i===n){ye(n,e,t,7),yield()=>n.tx===null;return}i.lock=!0,i.yaw=ti(e-i.x,t-i.z),ye(n,e,t,7),he(i,"strike",{style:"pass",pow:.5}),yield .16,Ee.pass(),yield pt(null,()=>{let s=fu(n);return[s[0],dt,s[2]]},.42),i.lock=!1,$.own=n,ut=n,yield()=>n.tx===null}var ha={"d-run":{win:{fast:3,strong:2},who:0,sign(n){Cl(le(0),n-5.6,jt)},play:{*fast(n,e){let t=fe[0];n.lock=!1,Ke={k:"run",a:n,back:1},n.hot=!0,ye(t,le(0),e-6,6.2),ye(n,le(.7),e-5,11.5),yield()=>n.tx===null,he(n,"slide"),Ee.tackle(),At.shake=.35,Mt.dust(t.x,t.z,20),n.hot=!1,yield .12,he(t,"fall"),_t("GOT IT!"),yield*ia(n)},*strong(n,e){let t=fe[0];Ke={k:"low",z:e-3.4},ye(t,le(0),e-2.6,5),n.lock=!1,ye(n,le(0),e-5,7),yield()=>t.tx===null,yield*du(n,t,1),yield .4,yield*ia(n)}}},"d-tank":{win:{trick:3,strong:2},who:7,sign(n){Ks(le(0),n)},play:{*strong(n,e){let t=fe[7];Ke={k:"low",z:e-3.4},ye(t,le(0),e-1.6,4),yield*du(n,t,1),yield .5,yield*ia(n)},*trick(n,e){let t=fe[7];n.lock=!1,Ke={k:"low",z:e-3},ye(n,le(.4),e-1.7,8),yield()=>n.tx===null,ni=.35,Ee.skill(),pt(null,[le(1.4),dt,e-1.9],.28),ye(n,le(1.5),e-2.2,7),_t("THANK YOU!"),yield .3,he(t,"oops"),yield .35,he(t,"fall"),At.shake=.3,Ee.tackle(),Mt.dust(t.x,t.z,20),yield*ia(n)}}},"d-cross":{win:{head:3,fast:2},who:1,box:1,sign(n){Ks(.2,-j+5.2)},play:{*head(n){let e=fe[1],t=[.2,1.9,-j+5.2];Ke={k:"box"},n.lock=!1,ye(n,.2,-j+4.9,7),ye(fe[0],.5,-j+6.2,5),e.lock=!0,e.yaw=-1.6,yield*Ei(e,"curl");let i=pt(null,t,1.35,2.2,{hot:!0});yield .9,n.lock=!0,n.yaw=0,he(n,"header",{T:.8,h:.75*Et(cs,1.6)}),en=.5,yield i,en=1,Ee.kick(1),At.shake=.3,_t("BOING!"),he(fe[0],"stumble"),ye(W,-.5,-6,9),yield pt(null,()=>[W.x,dt,W.z+.7],1.3,3,{hot:!0}),gn(W),Ee.win()},*fast(n){let e=fe[1];Ke={k:"box"},n.lock=!1,n.hot=!0,e.lock=!0,e.yaw=-1.6,ye(n,3.4,-j+5.4,10.5),yield*Ei(e,"curl"),pt(null,[3.4,.7,-j+5.4],.75,.8),yield .75,n.hot=!1,Ee.kick(.9),he(n,"strike",{style:"laces"}),ye(W,-.5,-6,9),yield pt(null,()=>[W.x,dt,W.z+.7],1.2,2.6,{hot:!0}),gn(W),Ee.win()}}},"d-pass":{win:{pass:3,fast:2},who:2,sign(n){Cl(le(1.6),n-3.6,jt-.5*Dt.m)},play:{*pass(n,e){yield*Lg(n,e,8)},*fast(n,e){n.hot=!0,yield*Lg(n,e,11),n.hot=!1}}},"d-dance":{win:{trick:3,fast:2},who:0,sign(n){Ks(le(0),n)},play:{*trick(n,e){let t=fe[0];n.lock=!1,Ke={k:"low",z:e-3.2},ye(n,le(-.2),e-1.7,7),yield()=>n.tx===null,he(t,"step"),he(n,"step"),yield .95,t.act=null,n.act=null,ni=.35,Ee.skill(),pt(null,[le(-1.3),dt,e-2],.25),ye(n,le(-1.3),e-2.3,7),yield .3,he(t,"fall"),_t("MY DANCE!"),yield*ia(n)},*fast(n,e){let t=fe[0];n.lock=!1,n.hot=!0,Ke={k:"low",z:e-3.2},ye(n,le(.2),e-1,11),he(t,"step"),yield()=>n.tx===null,n.hot=!1,he(n,"poke"),he(n,"slide"),Ee.tackle(),At.shake=.3,yield .12,he(t,"fall"),_t("GOT IT!"),yield*ia(n)}}}};function*Lg(n,e,t){let i=fe[2],s=fe[0];n.lock=!1,Ke={k:"low",z:e-4},ye(n,le(1.9),e-3.6,t),i.lock=!0,i.yaw=ti(s.x-i.x,s.z-i.z),yield .15,yield*Ei(i,"pass"),yield pt(null,()=>[n.x,dt,n.z-.3],.55),Ee.pass(),_t("I KNEW IT!"),he(s,"oops"),he(i,"oops"),gn(n),yield .5,Ee.win()}function*ia(n){yield .25,n.act=null,$.own=null,pt(null,()=>[n.x+.2,dt,n.z+.6],.35),yield .35,gn(n),n.smile=1,Ee.win(),yield .3}function*aM(n,e,t){let i=Dt.d,s=!fe.includes(ut),r=i>0?rM(le(0),t+3):ut;if(n.lock=!1,i>0&&s&&!Mr[Dt.step].abs&&(yield*os(n,le(-.9),t+.4)),Ke={k:"oops",a:n},e==="fast"?(n.smile=1,ye(n,i>0?r.x:le(5),i>0?r.z-1:t-6,10.5),yield()=>n.tx===null,i>0?(At.shake=.35,Ee.tackle(),Mt.dust(n.x,n.z,16),he(n,"fall",{back:!0,up:.5}),$.own=null,$.v=[-2,3.5,-1.5]):he(n,"stumble")):e==="pass"?(n.yaw=i>0?0:jt,i>0&&(yield*Ei(n,"pass"),yield pt(null,()=>[r.x,dt,r.z-.6],.45),$.own=r),he(n,"oops")):e==="strong"?(n.act={k:"tired"},n.at=0,n.tx=i>0?le(-1.4):le(1.6),n.tz=t+(i>0?2.6:-2),n.sp=2.4,yield .8,i>0?(ye(r,n.x+.3,n.z+.9,7),yield()=>r.tx===null,Ee.tackle(),$.own=r):he(n,"fall")):e==="shot"?(n.lock=!0,n.yaw=0,he(n,"strike",{style:"laces"}),yield .24,Ee.kick(1),i>0&&$.own===n?pt(null,[5,17,j+22],1.5,2,{hot:!0}):n.spin=0,yield .35,he(n,"oops")):e==="trick"?(he(n,"step"),yield .9,he(n,"fall"),Ee.tackle(),Mt.dust(n.x,n.z,12),$.own===n&&($.own=null,$.v=[1.5,1,2])):e==="head"?(ye(n,n.x,n.z+i*1.6,7),yield .22,he(n,"header",{T:.6,h:.5}),yield .55,he(n,"fall"),Mt.dust(n.x,n.z,16),Ee.tackle(),$.own===n&&($.own=null,$.v=[-1,1.5,1])):e==="flip"?(n.lock=!0,he(n,"bike",{T:.95}),yield .7,At.shake=.35,Ee.tackle(),Mt.dust(n.x,n.z,20),$.own===n&&($.own=null,$.v=[0,2,-2])):(he(n,"call"),yield .5,n.act=null,ye(n,le(6),t+i*3,8),yield .5,he(n,"oops")),i<0&&ut.on&&fe.includes(ut)){let o=ut;$.own=o,ye(o,le(-1.6),t-5,8),yield .7,he(o,"cheer",{how:"pump"})}else r&&r.on&&$.own===r&&he(r,"cheer",{how:"pump"});yield .75}var Jr=null,An=!1,Yn=[],Pl=!1,wl=null,ls=null,Ss=0,Jd=!1;var ws=n=>Mr[n]||ha[n],Gd={space:["fast","nico"],crowd:["pass","emi"],giant:["strong","tara"],far:["shot","ivy"]},Qs=n=>Ue.own[n]||0;function lM(){let n=new Set,e=t=>{let i=Ig(t).filter(o=>!n.has(o.id)),s=i.filter(o=>Qs(o.id)),r=s.length&&Math.random()<.7?Vi(s):Vi(i.length?i:Ig(t));return n.add(r.id),r.id};Yn=Oe.steps.map(t=>{let i=ws(t);if(!i)return{step:t};if(An)return{step:t,need:Gd[t][0],c:[{k:Gd[t][0],id:Gd[t][1]}]};let s=Object.keys(i.win).find(h=>i.win[h]===3),r=Object.keys(i.win).filter(h=>h!==s),o=hu(Object.keys(Nn).filter(h=>!i.win[h]&&(Oe.n>9||!Oe.n||"fast pass strong shot trick".includes(h)))),a=Oe.n&&Oe.n<8,l=a&&t==="crowd"?"pass":a&&t==="giant"?"strong":s,c=[l];for(!a&&Math.random()<.6&&r.length&&c.push(Vi(r));c.length<3;)c.push(o.pop());return{step:t,need:l,c:hu(c).map(h=>({k:h,id:e(h)}))}})}function Yg(){for(let e of qn)Js.remove(e.pl.group),e.pl.mat.dispose(),Dn.splice(Dn.indexOf(e),1);lM(),qn=[],Yn.forEach(e=>(e.c||[]).forEach(t=>qn.push(t.m=kg(t.id,t.k,qn.length))));let n=new Set(qn.map(e=>e.id));for(let e of hu(la)){if(qn.length>=9)break;n.has(e.id)||(n.add(e.id),qn.push(kg(e.id,gu(e),qn.length)))}Mt.players=Dn}var cM=[2,3,4,5,6,7,8,9,11,12];function kg(n,e,t){let i=iu(n),s=jS(i),r=ra(s,{...uu,boots:s.boots},cM[t],i.name,e==="strong"?1.1:1);return r.k=e,r.id=n,r.on=!1,r.gold=Qs(n)>1,r}var Ng=-1,Dg=-1;function $g(){let n=Ys[Oe.w],e=Oe.tw.has("big"),t=Oe.tw.has("moon")&&Oe.w!==9?5:n.place;if(Dg!==t){Dg=t,Ai&&Ai.dispose();let o=ml[t];Ai=$0(Js,t,{colors:[uu.a,uu.b],glow:hM}),Mt.key=Ai.key,Js.environmentIntensity=o.env,Mt.r.toneMappingExposure=(o.ex||1)*1.03,Mt.size()}let i=Oe.w+(e?.5:0)+(Oe.boss?.25:0);if(Ng===i)return;Ng=i;for(let o of[...fe,qe].filter(Boolean))Js.remove(o.pl.group),o.pl.mat.dispose(),Dn.splice(Dn.indexOf(o),1);fe=Array.from({length:10},(o,a)=>{let l=vd(Oe.w+1,a);return a===7?ra(sM,{...n.kit,boots:"#111"},5,"Tank",e?1.72:1.5):ra(l.look,{...n.kit,boots:"#f4f7fb"},a+2,l.name,e?1.3:1)});let s=vd(Oe.w+3,7),r=Oe.gk;qe=ra(s.look,{a:"#b6ff2e",b:"#1b2250",shorts:"#1b2250",socks:"#b6ff2e",style:"plain",boots:"#fff",...Oe.boss?{a:"#e0246f",socks:"#e0246f"}:{}},1,Oe.boss?Oe.boss.name.split(" ").pop():s.name,r.size||(e?1.25:1)),qe.gk=!0,Mt.players=Dn}var hM=xr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),zg=[[-4.6,-5],[3.6,-6.4],[.4,-8.5],[6.8,-3],[8.4,1.4],[-3.8,-9.5],[9.5,-6],[-1.6,-12],[5,-11]],Ug={space:[[-3.3,-1.5],[2.1,-.7],[4.3,-2.2]],wing:[[-2.6,-1.6],[-4.4,1.2],[-1,-3]],decoy:[[-3.2,-1.4],[2.4,1.2],[4.6,-1.4]],steal:[[-3.4,.4],[2.4,-.3],[4.4,1.2]],cross:[[-2.7,-9.4],[.9,-10.6],[4.6,-10]]};function Vd(n,e){let t=ws(n.step),i=Dt.d,s=0,r=(n.c||[]).map(l=>l.m),o=i<0?(t.box?[[-2.6,-j+4.6],[1.9,-j+3.6],[4.6,-j+7]]:n.step==="d-run"?[[-3.1,e+2.4],[2.6,e-4.6],[4.6,e-.6]]:[[-3,e-3.4],[2.2,e-4.6],[4.8,e-2.6]]).map(([l,c])=>t.box?[l,c]:[le(l),c]):(Ug[n.step==="corner"?"cross":n.step]||Ug.space).map(([l,c])=>t.abs?[l,j+c]:[oa(le(l)),e+c]),a=An?[0]:[0,1,2];r.forEach((l,c)=>{let[h,f]=o[a[c]];(l!==ut||t.theirs!==void 0||i<0)&&(xi(l,h,f,i<0?8.4:7),l.spot=[h,f])});for(let l of[...qn,W])if(!r.includes(l)&&l!==ut){if(l===W&&i>0&&!t.abs){let f=n.step==="decoy"?[le(0),e+4.6]:[le(.9),e-2.8];ye(W,f[0],f[1],8);continue}let[c,h]=zg[s++%zg.length];i>0?ye(l,t.abs?c*.8:oa(le(c)),(t.abs?j-14:e)+h*.9,7):xi(l,oa(c),Qt(-j+4,(t.box?-j+10:e)-h*.2-8+s*1.6),7)}}function uM(){let n=Yn.filter(s=>Mr[s.step]&&!Mr[s.step].abs),e=Yn.filter(s=>ha[s.step]),t=An?[-12.4,-3.8,4.9,13.8]:[[],[5],[-3,8.4],[-9,1.4,11.6]][n.length],i=[[],[-9.5],[-3,-12]][e.length];n.forEach((s,r)=>{s.z=t[r],s.step==="wing"&&(s.z=8.5),s.step==="far"&&(s.z=13.8),s.step==="steal"&&(s.z=Yn[1]&&Yn[1].step==="chip"?-4:Et(t[r],1))}),e.forEach((s,r)=>{s.z=ha[s.step].box?-j+9:i[r]})}function Fg(n){let e=ws(n.step);Dt={cx:e.cx||0,m:e.flat||e.abs||An?1:Oe.mir?-1:1,z:n.z,d:ha[n.step]?-1:1,step:n.step},e.abs&&(Dt.cx=0,n.z=Dt.z=j-10)}function Hd(n){let e=ha[n.step],t=n.z,i=o=>fe[o],s=(o,a,l,c=8)=>xi(i(o),a,l,c),r=i(e.who);return[[4.4,-3],[4.4,-3],[-3.8,4],[1.2,7],[5.2,5.4],[8.4,7],[-4,16],[-1,17],[3,16.6],[7,16]].forEach(([o,a],l)=>s(l,oa(le(o)),t+a)),e.box?(s(1,10.4,-j+6),s(0,1.1,-j+8.4),s(2,-3.6,-j+9.4),s(3,3.2,-j+11)):e.who===7?(s(7,le(0),t,7.5),s(0,le(-4),t-1.4)):n.step==="d-pass"?(s(2,le(0),t),s(0,le(3.2),t-7.4),s(1,le(-4.2),t-3)):s(0,le(0),t),ut=r,r}function*fM(){kl=0,wr=3,Ms=!1,jr=[],Wi=[],Ri=null,Nl(),cs=Oe.tw.has("moon")?1.9:1,Il=Oe.tw.has("ball")?2.7:1,Hg.scale.setScalar(Il),Ss=0,Bi=Oe.boss?{n:0,of:3}:null,yu();for(let t of Dn)t.on=!0;Jt.on=!1,uM(),mn(qe,0,j-.7,jt);let n=Yn[0],e=ws(n.step);if(e){Fg(n);let t=Dt.d<0?6:-6;Dt.d<0?(Hd(n),fe.forEach((i,s)=>{i.x=i.tx,i.z=i.tz+(ha[n.step].box?3:6),i.yaw=jt,i.act=null})):Rl[n.step==="corner"?"cross":n.step].forEach(([i,s],r)=>{mn(fe[r],Mr[n.step].abs?i:oa(le(i)),Et(j-3,n.z+(Mr[n.step].abs?10:0)+s+(Mr[n.step].abs?-1:3.4)),jt)});for(let i of qn)mn(i,0,n.z+t,Dt.d<0?jt:0);mn(W,le(-.6),n.z+t,0),Dt.d>0&&(ut=W,n.step==="corner"?mn(W,Og-.4,j-.4,-1.9):e.theirs!==void 0&&(ut=fe[e.theirs])),Vd(n,n.z);for(let i of qn)i.tx!==null&&(i.x=i.tx,i.z=i.tz-(Dt.d>0?5:-4));$.own=ut}else{for(let t of qn)mn(t,Vi([-1,1])*(4+Math.random()*5),j-19-Math.random()*6,0);fe.forEach((t,i)=>mn(t,Rl.shut[i][0],j+Rl.shut[i][1],jt)),mn(W,0,j-12,0),ut=W,$.own=W,Dt={cx:0,m:1,z:j-12,d:1,step:"space"}}$.f=$.v=null,[$.x,$.y,$.z]=fu($.own),Ke={k:"tv"},At.snap=!0,Xr("hot"),Pn("kick"),Ee.whistle&&Ee.whistle(),$d();for(let t=0;t<Yn.length;t++){let i=Yn[t],s=ws(i.step);if(js=i,s){Fg(i);let r=i.z;if(Dt.d<0){if(!fe.includes($.own)){Hd(i);let l=ut;$.own&&(l.x=l.x),pt(null,()=>[l.x,dt,l.z],.5,.6),yield()=>!$.f}let a=Hd(i);$.own=a}else Yd(i.step==="corner"?"cross":i.step,s.abs?j:r),s.theirs!==void 0&&(ut=fe[s.theirs],$.own!==ut&&(t&&pt(null,()=>[ut.x,dt,ut.z],.6,.8),yield()=>!$.f,$.own=ut));if(s.sign(r),Vd(i,r),Ke={k:s.abs?"cross":s.box?"box":"way",z:r},Dt.d>0&&!s.abs&&s.theirs===void 0){let a=ut;ye(a,le(-.4),r-.2,Ci(a.x-le(-.4),a.z-r)>11?9.4:6.4),yield()=>a.tx===null}if(i.step==="corner"&&ut!==W||i.step==="corner"&&t){let a=ut;$.own=null,yield pt(null,[13,.4,j+1],.8,1),_t("CORNER!"),yield .3,mn(W,Og-.4,j-.4,-1.9),gn(W),[$.x,$.y,$.z]=fu(W),Vd(i,r),At.snap=!0}let o=Xt;yield()=>Xt-o>1.9||Xt-o>.4&&[...fe.slice(2),...i.c.map(a=>a.m)].every(a=>a.tx===null||Ci(a.tx-a.x,a.tz-a.z)<.4),yield .1;for(let a of i.c)he(a.m,"call");yield*dM(i,r,t)}else if(i.step==="save")yield*_M(t);else{let r=!Yn.slice(t+1).some(o=>o.step!=="save");if(yield*vM[i.step](t,r),tt==="lost")return}if(tt==="lost")return}yield*bM()}var Og=17,Bi=null;function*qr(){return wr--,kl++,yu(!0),fa(120),wr<0?(tt="lost",ax(),!0):!1}function*dM(n,e,t){let i=ws(n.step),s=[...n.c],r=pM(),o=Wi.length;for(;;){gM(n,s,e),yield()=>Jr;let a=Jr;Jr=null,jd(s);for(let c of n.c)c!==a&&(c.m.act=null);a.m.act=null;let l=i.win[a.k];if(l){if(jr.push(a),(l===3||a.m.gold)&&(Ms=!0),Ue.seen[n.step]=(Ue.seen[n.step]||0)+1,$d(),a.m.smile=1,Ee.skill(),(yield*i.play[a.k](a.m,e,a.k))===!1){if(yield*qr())return;yield .4,jr.pop(),$d(),yield*Bg(o,r);continue}yield .15;return}if(yield*qr())return;yield*aM(a.m,a.k,e),Ee.ooh(),_t("OOPS!","bad"),Hi("oops"),yield .6,yield*Bg(o,r),s=s.filter(c=>c!==a)}}var Zg=["jk","x","z","yaw","v","tx","tz","sp","act","at","on","lock","look","smile"],pM=()=>({a:Dn.map(n=>[n,Zg.map(e=>e==="act"&&n.act?{...n.act}:n[e])]),b:{...$},c:ut});function*Bg(n,e){document.body.classList.add("rew"),Ee.skill();let t=Wi.length;tt="rewind";for(let i=t-1;i>n;i-=4)Kg(Wi[i]),yield .001;for(let[i,s]of e.a)Zg.forEach((r,o)=>i[r]=r==="act"&&s[o]?{...s[o]}:s[o]);Object.assign($,{f:null,v:null},e.b),ut=e.c,Wi.length=n,tt="play",document.body.classList.remove("rew"),Ke={k:ws(js.step)&&ws(js.step).abs?"cross":"way",z:js.z}}function mM(n){Od+=n,!(Od<1/45)&&(Od=0,Wi.push({b:[$.x,$.y,$.z],a:Dn.map(e=>e.on?{x:e.x,z:e.z,y:e.yaw+(e.spin||0),p:e.pose.slice(),s:e.smile}:null)}))}function Kg(n,e,t=0){Dn.forEach((r,o)=>{let a=n.a[o];if(r.pl.group.visible=!!a,!a)return;let l=e&&e.a[o];if(l){let c=r.b;fl(c,a.p,l.p,t),r.pl.set(c,St(a.x,l.x,t),St(a.z,l.z,t),a.y+El(a.y,l.y)*t)}else r.pl.set(a.p,a.x,a.z,a.y)});let i=n.b,s=e?e.b:i;if([$.x,$.y,$.z]=[0,1,2].map(r=>St(i[r],s[r],t)),Tn&&Tn.sh===1&&tt==="replay")for(let r of fe)r.pl.group.visible=!1;Mt.roll($.x,$.y+dt*(Il-1),$.z),mu.push($.x,$.y,$.z,e?.5:0)}function gM(n,e,t){let i=ws(n.step);en=0,ni=Et(ni,.35),Gi={t:0,z:t,left:e},Ke={k:i.abs?"cross":i.box?"box":"way",z:t,near:!0},Jr=null,Ve("#pop").className=Ve("#intro").className="";for(let l of zn.keep||[])l.visible=!0;Ee.freeze?Ee.freeze():Ag(3),Xr("menu"),document.body.classList.add("still"),Hi(An?"t_"+n.need:n.step),Oe.tw.has("clock")&&!Ss&&(Ss=20);let s=Ve("#tray"),r=An||(Ue.seen[n.step]||0)<2||e.length<3,o=Oe.tw.has("memo")&&!r;Ve("#ask").innerHTML=An?`${Ud[n.step]}<small style="--c:${Nn[n.need].c}">${sa(n.need)}Give it to the ${Nn[n.need].n.toUpperCase()} one!</small>`:Ud[n.step],s.innerHTML=`<div class="${o?"memo":""}">${n.c.map((l,c)=>{let h=iu(l.id),f=Nn[l.k],u=!e.includes(l);return`<button data-pick="${c}" ${u?"disabled":""} class="${r&&l.k===n.need?"tip":""} ${Qs(l.id)?"mine":""}" style="--c:${f.c};--i:${f.i};--d:${c*70}ms"><img src="${xu(l.id)}" alt=""><span>${sa(l.k)}<b>${f.n}</b></span>${o?"<u>?</u>":""}<small>${h.name}${Qs(l.id)>1?" \u2605":""}</small></button>`}).join("")}${An?xM:""}</div>`,s.hidden=!1;let a=Ve("#need");a.innerHTML=sa(n.need),a.style.setProperty("--c",Nn[n.need].c),a.style.setProperty("--i",Nn[n.need].i),a.hidden=!r||!i.help,i.help&&(a.dataset.x=i.abs?i.help[0]:le(i.help[0]),a.dataset.y=i.help[1],a.dataset.z=(i.abs?j:t)+i.help[2])}function jd(){Gi=null,en=1,Ve("#tray").hidden=Ve("#need").hidden=!0,document.body.classList.remove("still"),Nl(),Xr("hot")}var xM='<svg class="tap" viewBox="0 0 64 76" width="70" height="83" aria-hidden="true"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4"/></svg>',$d=()=>{let n=Yn.filter(e=>e.c).length;Ve("#chain").innerHTML=Array.from({length:n},(e,t)=>jr[t]?`<i class="in" style="background-image:url(${xu(jr[t].id)})"></i>`:"<i></i>").join("")},yM='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.500 1 3 3.500 1 6.500 1 9 1 11 2.500 12 4.500 13 2.500 15 1 17.500 1 20.500 1 23 3 23 6.500 23 11 19 15 12 21z"/></svg>';function yu(n){Ve("#hearts").innerHTML=An?"":[0,1,2].map(e=>`<i class="${e<wr?"":"no"} ${n&&e===wr?"pop":""}">${yM}</i>`).join("")+(Bi?`<span class="boss">${Oe.boss.name}${[0,1,2].map(e=>`<b class="${e<Bi.n?"no":""}"></b>`).join("")}</span>`:"")}var xn=null,aa=null,mi="shoot",Yr=0,as=null,pu=(n,e=!0)=>{Ve("#tell").textContent=Fd[n],Ve("#tell").hidden=!e,Ve("#swipe").hidden=!e||n==="meet",e&&(Ve("#swipe").dataset.k=n)};function Jg([n,e],t,i){let s=qe,r=i.mix?[["low",.4],["high",.4],["low",1]][(Bi?Bi.n:0)%3]:null,o=i.reach+i.v*Qt(0,t-i.r-(i.nap?.12:0)),a=i.low??(r&&r[0]==="low"?r[1]:1),l=i.high??(r&&r[0]==="high"?r[1]:.86);return e<.62?o*=a:e>1.42&&(o*=l),kn(n-s.x)<o}var Ll=([n,e])=>kn(n)<Wn-.05&&e<rn-.05;function*Zd(n,e={}){let t=e.T||.52,i=Oe.gk,s=!e.sure&&Ll(n)&&Jg(n,t,i),r=n[0]-qe.x,o=pt(null,[n[0],n[1],s?j-.95:j+.35],t,e.h??.25,{hot:!0,bend:e.bend||0});yield Et(.16,i.r);let a=r>0?-1:1;he(qe,"dive",{dir:s?a*Qt(.35,br(kn(r)/1.3)):a,high:n[1]>1.35?.85:n[1]>.7?.45:.1});let l=s?n[0]-Math.sign(r)*Et(kn(r),.75):qe.x+Math.sign(r)*Et(kn(r)*.55,1.2);if(qe.tx=Qt(-2.3,Et(2.3,l)),qe.tz=j-.65,qe.sp=s?Qt(2.5,kn(l-qe.x)/Qt(.12,t-.12)):2.6,qe.jk=!1,en=.5,yield o,en=1,s)return ca(),Pn("save"),At.shake=.25,_t("SAVED!","bad"),$.v=[Math.sign(r)*2.5+(Math.random()-.5),2.4,-4.5],yield .75,!1;if(!Ll(n)){let c=kn(kn(n[0])-Wn)<.22&&n[1]<rn||kn(n[1]-rn)<.2&&kn(n[0])<Wn;return _t(c?"THE POST!":"WIDE!","bad"),Ee.ooh(),c&&($.f=null,$.v=[-Math.sign(n[0])*2,1,-5],Ee.kick(.8),At.shake=.3),yield .7,!1}return yield*Kd(n),!0}function*Kd(n){Ai.hitNet(1,n[0],n[1],1),Ai.u.hype.value=1,$.f=null,$.v=[0,-1,.2],Ee.goal?Ee.goal():Ee.win(),Pn("goal"),fi&&fi("roar",.9),At.shake=.45,_t(Vi(["GOAL!","GOAL!","GOLAZO!"]),"goal"),Yr=Wi.length,fa(40)}var jg=()=>{qe.act=null,qe.lock=!1,qe.tx=qe.x,ye(qe,0,j-.7,4),qe.look=null};function*ru(n,e){xn=aa=null,mi=e,tt="shoot",en=.35,pu(e),qe.act=null,qe.sway=e!=="chip";let t=Xt;yield()=>aa,qe.sway=!1,tt="play",pu(e,!1),en=1,ni=1;let i=aa;return xn=null,i}function*ou(n,e){QS(W),W.act=null,ye(W,n,e,9),yield pt(null,()=>[W.x-.1,dt,W.z+.65],.8,1.4),gn(W),W.lock=!0,yield()=>W.tx===null,W.yaw=0,jg()}function au(){Rl.shut.forEach(([n,e],t)=>{fe[t].act&&fe[t].act.k==="fly"||xi(fe[t],n,j+e,7)}),qn.forEach((n,e)=>{n!==ut&&ye(n,[-5.6,6,-4.4,7.4,-6.4,4.6,8,-5,5.4][e],j-[9.5,10.5,13,12,14,15,16,17,18][e],6)})}var vM={*shoot(n,e){let t=Yn.slice(0,n).filter(a=>a.step==="shoot").length,i=Oe.k,s=Bi?[0,-3.6,3.4][t]:[0,0,-2.6,2.6][Oe.n%4]*(i>.1?1:0),r=Bi?[9,10.4,8.6][t]:8.6+1.6*i;Ri=W;let o=ut;for(au(),o!==W&&(ye(W,s,j-r-1.2,8.5),ye(o,s>0?-4.2:4.2,Et(Qt(o.z+1.2,j-12),j-8),6.5),yield()=>W.tx===null&&o.tx===null,o.lock=!0,o.yaw=ti(W.x-o.x,W.z-o.z),yield*Ei(o,"pass"),yield pt(null,()=>[W.x-.1,dt,W.z+.65],.5),ye(o,o.x>0?6:-5.6,j-6,4)),gn(W),W.lock=!0,W.yaw=0,ye(W,s,j-r,6),Ke={k:"shoot"},yield()=>W.tx===null,W.yaw=0,(!t||!Bi)&&Hi(Bi?"boss":"shoot");;){let a=yield*ru(W,"shoot");if(W.lock=!0,he(W,"strike",{style:"laces",dir:ti(a[0]-W.x,j-W.z)}),yield .24,Ee.kick(1),At.shake=.2,yield*Zd(a,{bend:a[2]||0}))break;if(yield*qr())return;yield*ou(s,j-r)}W.lock=!1,Bi&&(Bi.n++,Ms=!0,yu(),e||(he(qe,"oops"),he(W,"cheer",{how:"pump"}),yield 1.1,_t(Bi.n===1?"2 MORE!":"1 MORE!"),jg(),yield .3,yield*ou(0,j-13)))},*chip(){Ri=W;let n=ut,e=j-23;au(),n!==W&&(ye(W,0,e-1,9),yield()=>W.tx===null,yield*Gg(n)),gn(W),ye(W,0,e,6),ye(qe,.3,j-9.5,7),Ke={k:"chip"},yield()=>W.tx===null,W.lock=!0,W.yaw=0,Hi("chip");let t=Oe.gk;for(;;){xi(qe,.3,j-9.5,5);let i=yield*ru(W,"chip");he(W,"strike",{style:"chip",dir:0}),yield .2,Ee.kick(.9),Ke={k:"fly"};let s=i[1]<.75,r=i[0],o=pt(null,[r,Et(i[1],2.6),j+.35],1.9,7.4,{hot:!0});if(ye(qe,r*.6,j-1.2,4.6+2*Oe.k),yield o,Ll(i)&&!(s&&kn(r)<1.1)){Ms=!0,yield*Kd(i),he(qe,"fall");break}if(Ll(i)?(ca(),_t("SAVED!","bad")):(_t("WIDE!","bad"),Ee.ooh()),yield .8,yield*qr())return;Ke={k:"chip"},yield*ou(0,e),ye(qe,.3,j-9.5,8),yield .4}W.lock=!1},*free(){Ri=W;let n=Oe.mir?-1:1,e=n*3.2,t=j-11.5;au(),mn(W,e+.1,t-.5,0),gn(W),[$.x,$.y,$.z]=[e,dt,t],Ke={k:"free",x:e},At.snap=!0;let i=St(e,n*1.25,.45),s=St(t,j,.45);for(fe.slice(2,6).forEach((r,o)=>{mn(r,i+(o-1.5)*.62,s,jt),r.act={k:"proud"},r.lock=!0,r.yaw=ti(e-r.x,t-r.z)}),mn(qe,-n*1,j-.7,jt),yield .5,Hi("free"),W.lock=!0,$.own=null;;){[$.x,$.y,$.z]=[e,dt,t],$.f=$.v=null,mn(W,e+.75,t-1.5,-.35),W.lock=!0,qe.act=null,qe.x=-n*1,qe.z=j-.7;let r=yield*ru(W,"free");ye(W,e+.14,t-.46,5),yield()=>W.tx===null,W.lock=!0,W.yaw=0,he(W,"strike",{style:"curl"}),yield .24,Ee.kick(1);let o=r[2]||0,a=.45,l=St(e,r[0],a)+o*4*a*(1-a),c=St(dt,r[1],a)+1.05*4*a*(1-a);if(fe.slice(2,6).forEach(h=>he(h,"header",{T:.7,h:.28})),kn(l-i)<1.22&&c<1.72)pt(null,[l,c,s-.3],.28,0,{hot:!0}),yield .28,Ee.tackle(),_t("THE WALL!","bad"),$.v=[-n*1.5,3,-5],At.shake=.25,yield .8,fe.slice(2,6).forEach(h=>{h.act={k:"proud"}});else if(yield*Zd(r,{T:.72,h:1.05,bend:o})){Ms=!0;break}if(yield*qr())return;fe.slice(2,6).forEach(h=>{h.act={k:"proud"}})}W.lock=!1},*rush(){Ri=W;let n=ut;for(au(),n!==W&&(ye(W,0,j-15,9),ye(n,4.4,j-13,6),yield()=>W.tx===null,yield*Gg(n)),gn(W);;){W.lock=!0,W.yaw=0,ye(W,0,j-11,6.5),Ke={k:"rush"},ye(qe,0,j-7.4,6),yield()=>W.tx===null;let e=Vi([-1,1]);xi(qe,e*.55,j-8.6,3),Hi("rush");let i=(yield*ru(W,"rush"))[0]>0?1:-1;if(he(qe,"dive",{dir:-e,high:.05}),ye(qe,e*1.7,j-9.3,5),W.lock=!1,ye(W,i*1.9,j-8.2,8.4),yield .3,i===e){if($.own=null,$.v=[e,1,-2],ca(),he(W,"fall"),_t("SAVED!","bad"),At.shake=.3,yield .9,yield*qr())return;yield*ou(0,j-13);continue}Ee.skill(),_t("BYE!"),yield()=>W.tx===null,ye(W,i*.8,j-5.4,7),yield()=>W.tx===null,W.lock=!0,W.yaw=0,he(W,"strike",{style:"pass",pow:.6}),yield .16,Ee.kick(.7),yield pt(null,[i*.3,.3,j+.35],.45,0,{hot:!0}),Ms=!0,yield*Kd([i*.3,.3]);break}W.lock=!1}};function*Gg(n){n.lock=!0,n.yaw=ti(W.x-n.x,W.z-n.z),yield*Ei(n,"pass"),yield pt(null,()=>[W.x-.1,dt,W.z+.65],.7,Ci(W.x-n.x,W.z-n.z)>9?1.5:0),gn(W)}var gi=null;function*_M(n){let e=Yn.slice(0,n).filter(s=>s.step==="save").length,t=fe[0],i=[0,2.6,-2.6][e%3]*(Oe.mir?-1:1);Dt.d=-1,mn(Jt,0,-j+.75,0),Jt.lock=!0;for(let s of qn)ye(s,s.x>0?6:-6,Qt(-j+9,Et(-j+16,s.z)),5);if(fe.slice(1).forEach((s,r)=>xi(s,[5.4,-5.8,7,-7.2,4,-4.4,9,-3,6][r],-j+13+r,6)),$.own!==t){let s=-j+10.6;Ci(t.x-i,t.z-s)>9&&mn(t,i+4,s+5,jt),ye(t,i,s,8),$.own=null,pt(null,()=>[t.x,dt,t.z-.6],.7,1),!e&&n&&_t("SECOND BALL!"),yield()=>!$.f&&t.tx===null}else ye(t,i,-j+10.6,7),yield()=>t.tx===null;for($.own=t,ut=t,t.lock=!0,t.yaw=jt,Ke={k:"save"},W.on=!0,ye(W,-7,-j+12,6),e||Hi("save"),yield .55;;){let s=Vi([-1,1]),r=Oe.k,o=[s*(1.25+.75*Math.random()),Vi([.35,1,1.65])];tt="save",Ve("#pop").className="",as=null,pu("save"),he(t,"strike",{style:"laces"}),ni=en=.3,yield .2,Ke={k:"save2"},Ee.kick(1),gi={at:o,u:0};let a=St(.95,.58,r)*(e?.92:1);pt(null,()=>[o[0],o[1],-j+.95],a,.3,{hot:!0});let l=$.f;en=St(.42,.7,r);let c=r>.35&&Math.random()<.5;for(;$.f===l&&!as;)gi.u=l.t/l.T,c&&!gi.f&&gi.u>.22&&(gi.f=1,o=[-o[0],Vi([.35,1.65])],gi.at=o),yield .001;tt="play",pu("save",!1);let h=$.f===l?l.T-l.t:0,f=!1;if(as){let d=ti(as[1],as[0]),m=ti((o[1]-1)*.9,o[0]);f=kn(El(d,m))<(e>1?.85:.95)}en=.7;let u=f?o:[as?Math.sign(as[0])*1.6:0,1];if(he(Jt,"dive",{dir:u[0]>0?.95:-.95,high:u[1]>1.35?.85:u[1]>.7?.45:.1}),as||(Jt.act=null),Jt.tx=f?o[0]*.55:u[0]*.5,Jt.tz=-j+.75,Jt.sp=4.6,yield()=>$.f!==l,gi=null,en=1,f){ca(),Pn("save"),fi&&fi("roar",.7),At.shake=.35,fa(60),_t(Vi(["WHAT A SAVE!","SAVED!","NO WAY!"]),"goal"),$.v=[Math.sign(o[0])*3,2.6,4],he(t,"oops"),h>.18&&(Ms=!0),yield 1.1,Jt.act=null,Jt.x=0,Ke={k:"save"};break}if($.f=null,Ai.hitNet(-1,o[0],o[1],1),$.v=[0,-1,-.3],Ee.ooh(),_t("OH NO!","bad"),he(t,"cheer",{how:"jump"}),yield 1.1,yield*qr())return;t.act=null,mn(t,i,-j+10.6,jt),t.lock=!0,$.own=t,Jt.act=null,mn(Jt,0,-j+.75,0),Jt.lock=!0,Ke={k:"save"},yield .6}ut=Jt}function*bM(){let n=jr.map(i=>i.m),e=Yn.at(-1).step==="save",t=e?Jt:Ri||W;if(An||(Ue.goals++,Sr()),e?Mt.confetti(0,-j+7,160):Mt.confetti(0,j-6,160),Jd=!1,e)Ke={k:"joyback"},Jt.lock=!1,he(Jt,"cheer",{how:"jump"}),[W,...n].forEach((i,s)=>{i.lock=!1,i.on=!0,ye(i,[-1.3,1.3,-2.2,2.2][s%4],-j+[2.6,2.8,4,4][s%4],9)}),yield 1.6,[W,...n].forEach(i=>{i.tx=null,he(i,"cheer",{how:"jump"})}),yield 1.4;else{Ke={k:"joy",h:t},t.smile=1,t.lock=!1,t.act=null,ye(t,-3.2,j-7,7),yield .6;let i=[W,...n].filter(r=>r!==t);i.forEach((r,o)=>{r.lock=!1,r.act=null,r.on=!0,r.z<j-16&&(r.z=j-16),ye(r,-3.2+[-1.1,1.1,.2,-2][o%4],j-7+[.5,.6,-1.1,-.3][o%4],9)});let s=Xt;yield()=>t.tx===null||Xt-s>2;for(let r of[t,...i])r.look={x:t.x+.4,z:t.z-6};he(t,"cheer",{how:"slide"}),he(qe,"cheer",{how:"sad"}),yield .7,i.forEach((r,o)=>{r.tx=null,he(r,"cheer",{how:o%2?"pump":"jump"})}),Pn("emmagoal"),yield 1.2,yield*SM()}tt="end",PM()}function*SM(){tt="replay",Ve("#pop").className="",document.body.classList.add("tv"),Ve("#names").innerHTML=[...jr.map(t=>iu(t.id).name),...Ri&&Ri.id?[]:[yd().name]].map((t,i)=>`<b style="--d:${i*.35}s">${t}</b>`).join("");let n=Qt(0,Yr-95),e=Et(Wi.length-1,Yr+34);for(Tn={i:n},Ke={k:"replay"},At.snap=!0,mu.clear();Tn.i<e&&!Jd;){let t=Tn.i>Yr-50,i=Tn.i|0;Kg(Wi[i],Wi[Et(i+1,Wi.length-1)],Tn.i-i),Tn.i+=(t?17:40)*Qg,!Tn.hit&&Tn.i>=Yr&&(Tn.hit=!0,Ai.hitNet(1,$.x,$.y,1),Ee.kick(.6),fi&&fi("roar",.5)),yield 0}document.body.classList.remove("tv"),Ke={k:"joy",h:Ri||W},At.snap=!0}var Qg=0;function MM(n){let e=[{g:n,w:0}];return t=>{let i=e[0];if(typeof i.w=="function"){if(!i.w())return}else if((i.w-=t)>0)return;for(let s=0;s<40;s++){let r=i.g.next();if(r.done){Kr=null;return}if(i.w=r.value??0,typeof i.w!="function"||!i.w())return}}}function _t(n,e=""){let t=Ve("#pop");t.textContent=n,t.className=e,t.offsetWidth,t.classList.add("go")}var pi=null,wM={shoot:9,chip:9,free:9,rush:9};function TM(){let n=Ve("#swipe"),e=i=>{let s=Et(innerWidth,innerHeight*1.6),r=(i.clientX-pi.x)/s,o=(pi.y-i.clientY)/innerHeight;pi.pts.push([r,o]);let a=0;if(mi==="free"||mi==="shoot"){let l=Ci(r,o)||1;for(let[c,h]of pi.pts){let f=(c*o-h*r)/l;kn(f)>kn(a)&&(a=f)}a=kn(a)<.02?0:Qt(-3.2,Et(3.2,-a*15))*(mi==="free"?1:.45)}xn=[Qt(-Wn-.55,Et(Wn+.55,-r*wM[mi])),Qt(.25,Et(rn+.5,.3+o*4.4)),a]};document.addEventListener("pointerdown",i=>{if(tt==="replay"){Jd=!0;return}if(!i.target.closest("button")){if(ls){Pl=!0;return}tt!=="shoot"&&tt!=="save"||(pi={x:i.clientX,y:i.clientY,pts:[]},tt==="shoot"&&(xn=[0,.4,0]),n.classList.add("on"))}}),document.addEventListener("pointermove",i=>{if(pi){if(tt==="shoot")e(i);else if(tt==="save"){let s=i.clientX-pi.x,r=pi.y-i.clientY;Ci(s,r)>34&&(as=[s,r],pi=null,n.classList.remove("on"))}}});let t=i=>{pi&&(tt==="shoot"&&(e(i),Ci(i.clientX-pi.x,i.clientY-pi.y)>26?aa=xn:xn=null),pi=null,n.classList.remove("on"))};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{pi=null,xn=null})}var Ht=new z,Wt=new z,Tl=new z,ex=null;function AM(n){let e=D0(),t=Ke||{k:"tv"},i=$.x,s=$.z,r=Dt.cx*.75,o=Dt.d,a=40,l=3.4;if(t.k==="tv")Ht.set(-10+r,4.6,s+1.6*o),Wt.set(r,.6,s+2.8*o),a=e?66:42;else if(t.k==="way"){let c=t.z??s;if(t.near)Ht.set(-11.4+r,6.4,c+2.2*o),Wt.set(.4+r,e?-1.5:An?-.1:-.95,c+(e?2.9:2.8)*o),a=e?68:42,l=5;else{let h=St(s,c,.45);Ht.set(-10.4+r,5.2,h+1.6*o),Wt.set(r,.3,h+2.8*o),a=e?66:42}}else if(t.k==="cross")Ht.set(-9.4,t.near?6.2:5.2,j-13.4),Wt.set(e?1.5:2.6,e?-1:-.4,j-5.6),a=e?72:46,l=t.near?5:3;else if(t.k==="box")Ht.set(-9.6,t.near?6.2:4.6,-j+12.6),Wt.set(e?1:2,e?-1:-.5,-j+6),a=e?72:46,l=t.near?5:3.4;else if(t.k==="meet")Ht.set(-4.4,1.75,j-9.4),Wt.set(.3,1.35,j-5.2),a=e?58:36,l=4;else if(t.k==="run"){let c=t.a,h=t.back?-1:1;Ht.set(c.x-4,1.05,c.z+2.9*h),Wt.set(c.x+.5,1.05,c.z+.5*h),a=e?66:46,l=9}else if(t.k==="low")Ht.set(-5.6+Dt.cx,1.25,t.z+3.2),Wt.set(.2+Dt.cx,1.4,t.z+3.8),a=e?76:52,l=6;else if(t.k==="high")Ht.set(-8.6+r,t.low?2.6:3.4,t.z-1.6),Wt.set(r,1.4,t.z+.3),a=e?74:50,l=4;else if(t.k==="behind")Ht.set(-3.6,2.6,js.z-3.8),Wt.set(.2,1,j-6),a=e?64:46,l=5;else if(t.k==="oops"){let c=t.a;Ht.set(c.x-5.2,1.8,c.z+1.4*o),Wt.set(c.x+.4,1,c.z+1.3*o),a=e?70:48,l=4}else if(t.k==="shoot"||t.k==="rush"){let c=W.x*.8;Ht.set(c+(e?-.6:-1.5),e?2.3:1.75,W.z-(e?4.6:3.9)),Wt.set(e?c*.25:c*.25-.35,e?.9:1.1,j-1),a=e?46:t.k==="rush"?36:32,l=4}else if(t.k==="chip")Ht.set(-1.7,2.7,W.z-5.2),Wt.set(-.2,1.5,j-3),a=e?44:30,l=3.4;else if(t.k==="fly")Ht.set(-4.6,3.4,s-7),Wt.set(i,St($.y,1,.35),s+2),a=e?62:46,l=5;else if(t.k==="free")Ht.set(t.x+(e?0:-.9),2,j-16.4),Wt.set(t.x*.35,1.15,j-1),a=e?46:33,l=5;else if(t.k==="save")Ht.set(e?.4:1.4,e?2.4:1.9,-j+(e?15.4:14.2)),Wt.set(e?0:.3,e?.9:1.1,-j+1),a=e?46:31,l=5;else if(t.k==="save2")Ht.set(e?0:.3,1.55,-j+8.6),Wt.set(0,1.1,-j+1),a=e?56:33,l=6;else if(t.k==="joy"){let c=t.h||W,h=ln(Xt*.4)*.5,f=tt==="end";Ht.set(c.x+.4+h,1.25,c.z-(f?5.4:4.7)),Wt.set(c.x-(f&&!e?1.7:0),f&&e?-1:e?.55:.85,c.z),a=e?58:42,l=3}else if(t.k==="joyback"){let c=tt==="end";Ht.set(ln(Xt*.4)*.5,1.35,-j+7.4),Wt.set(c&&!e?1.7:0,c&&e?-1:.9,-j+1.5),a=e?60:44,l=4}else if(t.k==="replay"){let c=Tn&&Tn.i>Yr-50,h=Tn&&Tn.i>Yr-21,f=Ri||W;if(h)Ht.set(e?-4.6:-4.2,1,j-4.4),Wt.set(St(i,0,.6),1.15,St(s,j,.72)),a=e?64:46;else if(c&&f.pl.group.position.z>j-14){let d=f.pl.group.position;Ht.set(d.x+2,.75,d.z+3.4),Wt.set(d.x-.1,.95,d.z),a=e?60:42}else Ht.set(i-5.6,1.7,s+1.4),Wt.set(i,1+$.y*.3,s+.5),a=e?64:46;let u=h?2:c?1:0;Tn&&Tn.sh!==u&&(Tn.sh=u,At.snap=!0),l=9}else if(t.k==="menu"){let c=Xt*.12;Ht.set((e?.3:-.9)+ln(c)*.3,1.25,e?6.4:4.5),Wt.set(e?.3:-.9,e?.35:.8,0),a=e?50:36}Mt.camera(n,{p:Ht,t:Wt,f:a,k:l})}var lu=(n,e,t,i)=>(Tl.set(e,t,i).project($s),n.style.transform=`translate(${n.id==="need"?Qt(42,Et(innerWidth-42,(Tl.x+1)/2*innerWidth)):(Tl.x+1)/2*innerWidth}px,${(1-Tl.y)/2*innerHeight}px)`,Tl.z<1),EM={shoot:.25,rush:.1,free:1.05,chip:7.4};function RM(){let n=tt==="shoot"&&xn&&mi!=="rush"&&(Oe.k<.55||mi!=="shoot"),e=EM[mi]*1;ex.forEach((t,i)=>{if(t.visible=!!n,!n)return;let s=(i+1)/11,r=mi==="free"?[$.x,dt,$.z]:[W.x-.1,dt,W.z+.6];t.position.set(St(r[0],xn[0],s)+(xn[2]||0)*4*s*(1-s),St(r[1],xn[1],s)+e*4*s*(1-s),St(r[2],j,s)),t.scale.setScalar(mi==="chip"?1.6:1)})}function tx(n){Xt+=n,ni+=(en-ni)*(1-bs(-n*(en<ni?16:7)));let e=n*(en===0&&ni<.02?0:ni);Qg=n;let t=tt==="replay"||tt==="rewind";Kr&&Kr(en===0&&!Jr?0:t?n:e);let i=tt==="play"||tt==="shoot"||tt==="save";if(!t){for(let o of Dn)eM(o,tt==="menu"?n:e);if(nM(e),i&&e>0&&mM(e),qe&&qe.sway&&tt==="shoot"&&mi!=="rush"){let o=Oe.gk,a=o.follow&&xn?Qt(-1.7,Et(1.7,xn[0])):ln(Xt*(o.sway||1.1)*1.25)*(o.nap?.35:1.2);qe.x+=Qt(-n*(o.follow?2.1*o.follow:5),Et(n*(o.follow?2.1*o.follow:5),a-qe.x)),qe.tx=null,qe.z=j-.7-(o.out||0)}}for(let o of Dn)o.hot&&o.on&&e>0&&qd.emit(0,0,0,4,()=>({x:o.x+(Math.random()-.5)*.5,y:.12+Math.random()*1.2,z:o.z-.35*Dt.d-Math.random()*.4,vx:0,vy:.4,vz:1.5*Dt.d,g:-.5,d:3,l:.35+Math.random()*.3,s:.3,grow:.6,c:Vi(["#ffd21f","#fff3a0","#ff9a2e"])}));Ai.u.hype.value+=((tt==="end"||tt==="replay"?.7:Gi?.1:.3)-Ai.u.hype.value)*(1-bs(-n*.8)),Mg(Ai.u.hype.value*.7),Ai.update(n,{x:0,z:$s.position.z*.3+At.t.z*.7}),qd.update(e||n*.05),zn.arrow.offset.y=-(Xt*.9)%1;for(let o of Ai.near)o.visible=$s.position.z>-j+3;if(Gi){Gi.t+=n,js.c.forEach(l=>{let c=zn.spots[l.k];c.visible=Gi.left.includes(l),c.position.set(l.m.x,.024,l.m.z),c.scale.setScalar(1+.09*ln(Xt*5))}),zn.ring.scale.setScalar(1+.05*ln(Xt*6));let a=Ve("#need");if(!a.hidden){lu(a,+a.dataset.x,+a.dataset.y,+a.dataset.z);let l=a.style.transform.match(/, ?([-\d.]+)px/),c=innerHeight*(An?.4:.3);l&&+l[1]<c&&(a.style.transform=a.style.transform.replace(l[0],", "+c+"px"))}Ss>0&&Gi.t>.5&&(Ss-=n,Ve("#clock").textContent=Math.ceil(Ss),Ss<=0&&(Ss=10,wr--,kl++,yu(!0),_t("TIME!","bad"),fa(120),wr<0&&(jd(),Kr=null,tt="lost",ax())))}Ve("#clock").hidden=!(Gi&&Ss>0);let s=Ve("#aim");if(tt==="shoot"&&xn?(s.hidden=!1,s.className=Ll(xn)?"":"out",lu(s,xn[0],xn[1],j)):s.hidden=!0,RM(),ls){let o=Ve("#tap");lu(o,ls.x,ls.y,ls.z),o.style.setProperty("--r",1+(1-ls.u)*3.4)}let r=Ve("#in");r.hidden=!gi,gi&&(lu(r,gi.at[0],gi.at[1],-j+.6),r.style.setProperty("--r",2.6-1.6*gi.u)),AM(n);for(let o of Dn){let a=o.pl.group;a.visible&&o!==W&&o!==Ri&&o!==Jt&&tt!=="menu"&&Ci(a.position.x-$s.position.x,a.position.z-$s.position.z)<(tt==="shoot"?4:2.7)&&(a.visible=!1)}for(let o of Dn){let a=o.pl.group;if(!a.visible)continue;let l=Ci(a.position.x-$s.position.x,a.position.y-$s.position.y,a.position.z-$s.position.z)*$s.fov,c=l<250&&Mt.lv<2?1:0;o.dw!==c&&(o.dw=c,o.pl.detail(c))}Mt.shadows()}var Qd=()=>Object.values(Ue.lv).reduce((n,e)=>n+e,0),ua=()=>{for(let n=1;n<=na;n++)if(!Ue.lv[n])return n;return na},Qr=(n,e)=>{let t=Ve("#sheet");t.innerHTML=e,t.className=n,t.hidden=!1},nx=()=>Object.keys(Ue.own).length,da='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 3 2.5 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="currentColor"/></svg>',CM='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 2.500v7h-7z" fill="currentColor"/></svg>',ix='<svg class="cr" viewBox="0 0 24 20" aria-hidden="true"><path d="m2 4 5.5 5L12 1.5 16.5 9 22 4l-2 14H4z" fill="#ffd23f" stroke="#7a3d00" stroke-width="1.5" stroke-linejoin="round"/></svg>',$r=n=>`<svg class="st ${n?"on":""}" viewBox="0 0 24 23" aria-hidden="true"><path d="m12 1 3.300 7 7.700 1-5.600 5.300 1.400 7.600L12 18.200 5.200 21.900l1.400-7.600L1 9l7.700-1z"/></svg>`.replace(/(\d\.\d)00/g,"$1");function IM(){let n=Math.floor(Qd()/10);n>Ue.open&&(Ue.packs+=n-Ue.open,Ue.open=n)}function sx(){Kr=null,Gi=ls=gi=null,Pl=!1,as=aa=xn=null,en=ni=1,Ss=0,zn&&Nl(),Ve("#sheet").hidden=!0;for(let n of["tray","need","tap","tell","swipe","aim","in"])Ve("#"+n).hidden=!0;document.body.classList.remove("still","tv","rew","tr"),Ve("#pop").className="",Ve("#intro").className=""}function ep(){Kr=null,sx(),tt="menu",Oe=_r(ua()),$g(),cs=Il=1,Hg.scale.setScalar(1),qn.length||Yg();for(let i of Dn)i.on=!1;Nl(),mn(W,0,0,0),W.lock=!0,$.f=$.v=null,$.own=W,Ke={k:"menu"},At.snap=!0,Ri=null,qn.slice(0,3).forEach((i,s)=>{mn(i,[-1.05,1.05,-2.05][s],-.55-(s>1?.5:0),0),i.lock=!0,i.smile=.9,he(i,"proud")}),document.body.dataset.m="menu",Ve("#how").hidden=!Ue.trained;let n=ua(),e=Ue.gift.d===Zr(),t=Ue.day.d===Zr();Ve("#go").innerHTML=`<b>Play</b><small>${Ue.trained?"Level "+n:"Learn to play"}</small>`,Ve("#menu .row").innerHTML=`<button class="tile" data-a="map"><b>${Qd()}</b>${$r(1)}<span>The road</span></button><button class="tile" data-a="album"><b>${nx()}/${la.length}</b><span>My cards</span></button><button class="tile ${e?"":"new"}" data-a="gift"><b>${Ue.packs?Ue.packs:e?"\u2713":"1"}</b><span>${Ue.packs||!e?"Gift!":"Tomorrow"}</span></button>${Ue.trained?`<button class="tile ${t?"":"new"}" data-a="daily"><b>${t?Ue.day.st:"?"}</b>${t?$r(1):""}<span>Today\u2019s match</span></button>`:""}`,cu.where("Menu"),Xr("menu")}function Zs(n){sx(),Oe=n,An=!!n.tr,cu.where(An?"Training":n.day?"Today\u2019s match":"Level "+n.n),Qo(),Ve("#sheet").hidden=!0,document.body.dataset.m="play",document.body.classList.toggle("tr",An),$g(),Yg(),tt="play",ni=en=1,mu.clear();let e=Ys[n.w],t=[...n.tw].map(s=>Cg[s]).filter(Boolean)[0],i=Ve("#intro");i.innerHTML=An?"<b>Training</b>":`<small>${n.day?"Today\u2019s match":"Level "+n.n+", "+e.name}</small><b>${n.title}</b>${n.boss?`<em>${n.boss.tip}</em>`:t?`<em>${t}</em>`:""}`,i.className="",i.offsetWidth,i.className="go",Kr=MM(fM())}var rx=()=>({n:1,w:0,i:0,k:0,title:"Training",steps:["space","crowd","giant","far","shoot"],tw:new Set,gk:su(0),mir:!1,tr:1}),ox=()=>Ue.trained?Zs(_r(ua())):Zs(rx());function PM(){if(document.body.classList.remove("tr"),Xr("end"),An){Ue.trained=!0,Sr(),Hi("ready"),Qr("end",`<div class="card"><h2>You\u2019re ready!</h2><ul class="know">${[["fast","Space"],["pass","Crowd"],["strong","Giant"],["shot","Open goal"]].map(([a,l])=>`<li><b>${l}</b><em style="--c:${Nn[a].c};--i:${Nn[a].i}">${sa(a)}${Nn[a].n}</em></li>`).join("")}</ul><button class="big" data-a="play">Level 1</button></div>`);return}let n=kl===0,e=1+n+Ms,t=0;Oe.day?(Ue.day.d!==Zr()||Ue.day.st<e)&&(Ue.day={d:Zr(),st:e}):(!Ue.lv[Oe.n]&&(Oe.i===4||Oe.i===9)&&(Ue.packs++,t=1),Ue.lv[Oe.n]=Qt(Ue.lv[Oe.n]||0,e));let i=Ue.packs;IM(),Ue.packs>i&&(t=1),Sr(),Xd="",cu.where("Level won"),cu.award(Zr()),Hi(e===3?"wow":"great");let s=Yn.at(-1).step==="save",r=Oe.boss,o=!Oe.day&&Oe.n===na;Qr("end",`<div class="card"><div class="stars">${[1,2,3].map(a=>`<i style="--d:${a*.18}s">${$r(a<=e)}</i>`).join("")}</div><h2>${r?Oe.boss.name+" is beaten!":s?"Nobody gets past!":e===3?"What a goal!":"Goal!"}</h2><ul class="why"><li class="on">${s?"Goal saved":"Goal"}</li><li class="${n?"on":""}">No mistakes</li><li class="${Ms?"on":""}">Star move</li></ul><p id="board" role="status">${Xd}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${da}</button><button class="sq" data-a="again" aria-label="Play again">${CM}</button>${t?'<button class="big gift" data-a="gift">Open your gift!</button>':o||Oe.day?'<button class="big" data-a="map">The road</button>':'<button class="big" data-a="play1">Next level</button>'}</div></div>`)}function ax(){document.body.classList.remove("tr"),Xr("end"),Ve("#tell").hidden=Ve("#swipe").hidden=!0,setTimeout(()=>{tt==="lost"&&Qr("end",`<div class="card"><h2>So close!</h2><p class="tip">${Oe.boss?Oe.boss.tip:"Look at the pitch first. Then choose."}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${da}</button><button class="big" data-a="again">Try again</button></div></div>`)},yr?0:900)}function lx(){tt="menu";let n=ua();Qr("road",`<header><button class="sq" data-a="home" aria-label="Home">${da}</button><h2>The road to the Moon Cup</h2><span>${Qd()} ${$r(1)}</span></header><div class="worlds">${Ys.map((t,i)=>{let s=n>i*10,r=Ue.lv[i*10+10];return`<section class="${s?"":"shut"}" style="--k:${t.kit.a};--b:${t.kit.b}"><h3><i></i>${s?t.name:"?"}</h3><div>${Array.from({length:10},(o,a)=>{let l=i*10+a+1,c=Ue.lv[l]||0,h=_r(l);return`<button data-lv="${l}" ${l<=n?"":"disabled"} class="${l===n?"now":""} ${h.boss?"boss":""}" aria-label="Level ${l}"><b>${h.boss?ix:l}</b><span>${c?$r(c>0)+$r(c>1)+$r(c>2):""}</span></button>`}).join("")}</div>${r?`<p>${t.boss.name} is beaten!</p>`:s?`<p>At the end: ${t.boss.name}</p>`:""}</section>`}).join("")}</div>`);let e=Ve("#sheet .now");e&&e.scrollIntoView({block:"center"})}function cx(){tt="menu",Qr("album",`<header><button class="sq" data-a="home" aria-label="Home">${da}</button><h2>My cards</h2><span>${nx()}/${la.length}</span></header><div class="grid">${[...la].sort((n,e)=>Qs(e.id)-Qs(n.id)).map(n=>{let e=gu(n),t=Qs(n.id);return`<figure class="${t?"":"no"} t${n.tier}" style="--c:${Nn[e].c};--i:${Nn[e].i}"><img src="${xu(n.id)}" alt="" loading="lazy"><em>${sa(e)}</em><figcaption>${t?n.name:"?"}</figcaption>${t>1?`<b>${"\u2605".repeat(Et(3,t-1))}</b>`:""}</figure>`}).join("")}</div>`)}var Al=null;function hx(){tt="menu";let n=Zr(),e=Ue.gift.d!==n;e&&(Ue.gift={d:n,n:Ue.gift.n+1},Ue.packs++,Sr());let t=(Ue.gift.n-1)%7;if(!Ue.packs){Qr("gift",`<div class="card"><h2>All open!</h2><p class="tip">Come back tomorrow for another gift.</p>${Vg(t)}<div class="btns"><button class="sq" data-a="home" aria-label="Home">${da}</button><button class="big" data-a="play1">Play</button></div></div>`),Hi("back");return}let i=e&&t===6,s=hu(la.filter(a=>i?a.tier!=="r":a.tier!=="l"||Math.random()<.2)),r=s.filter(a=>!Qs(a.id)),o=[];for(;o.length<3;)o.push((Math.random()<.75&&r.length?r:s).find(a=>!o.includes(a))||s.find(a=>!o.includes(a)));Al=o,Qr("gift",`<div class="card ${i?"gold":""}"><h2>Pick one!</h2><div class="backs">${o.map((a,l)=>`<button data-open="${l}" aria-label="Card ${l+1}"><span>?</span></button>`).join("")}</div>${Vg(t)}</div>`),Hi("gift")}var Vg=n=>`<ol class="week">${[0,1,2,3,4,5,6].map(e=>`<li class="${e<=n?"on":""}">${e===6?ix:e+1}</li>`).join("")}</ol>`;function LM(n){if(!Al)return;let e=Al[n],t=Qs(e.id);Ue.own[e.id]=t+1,Ue.packs--,Sr(),Ee.win(),Mt.confetti(0,2,90);let i=Al;Al=null,document.querySelectorAll(".backs button").forEach((s,r)=>{let o=i[r],a=gu(o);s.disabled=!0,s.className=(r===n?"got":"other")+" t"+o.tier,s.style.setProperty("--c",Nn[a].c),s.style.setProperty("--i",Nn[a].i),s.innerHTML=`<img src="${xu(o.id)}" alt=""><em>${sa(a)}${Nn[a].n}</em><small>${o.name}</small>`}),Ve("#sheet h2").textContent=t?e.name+" is stronger now!":e.name+" joins your team!",Ve("#sheet .card").insertAdjacentHTML("beforeend",`<div class="btns"><button class="sq" data-a="home" aria-label="Home">${da}</button>${Ue.packs?'<button class="big gift" data-a="gift">One more!</button>':'<button class="big" data-a="play1">Play</button>'}</div>`)}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;if(Pd(),e.dataset.pick!==void 0){if(!Gi||Gi.t<.25)return;Ee.ui(),Jr=js.c[+e.dataset.pick];return}if(Ee.ui(),e.dataset.open!==void 0)return LM(+e.dataset.open);if(e.dataset.lv)return Zs(_r(+e.dataset.lv));let t=e.dataset.a;t==="play"&&ox(),t==="play1"&&Zs(_r(Oe&&Oe.n&&Ue.lv[Oe.n]&&Oe.n<na&&tt==="end"&&!Oe.day?Oe.n+1:ua())),t==="again"&&Zs(Oe),t==="home"&&ep(),t==="map"&&lx(),t==="album"&&cx(),t==="gift"&&hx(),t==="daily"&&Zs(zd(Zr())),t==="train"&&Zs(rx()),t==="skip"&&(Ue.trained=!0,Sr(),jd(),Ve("#swipe").hidden=Ve("#tell").hidden=!0,document.body.classList.remove("tv","rew"),Zs(_r(ua()))),t==="mus"&&(Ue.music=!Ue.music,Sr(),kd(Ue.music),e.classList.toggle("off",!Ue.music)),t==="snd"&&(Ue.sound=!Ue.sound,Sr(),Ld(Ue.sound),e.classList.toggle("off",!Ue.sound))});ml.push({id:"beach",name:"Crab Beach",top:"#1f9fe0",mid:"#8fe0f5",low:"#fff1c9",key:"#fff3d6",kp:2.9,sun:[-8,13,-6],hemi:["#e4f7ff","#d9b77a",1.05],env:.85,grass:["#e2bd78","#ecca8a"],tiers:1,roof:0,ex:.98,fog:"#d6eef2",seat:"#157f9e"},{id:"neon",name:"Neon Dome",top:"#0b0326",mid:"#3a0f6b",low:"#ff3ea5",key:"#eef0ff",kp:2.8,sun:[7,14,-8],hemi:["#a9a4ff","#1d3a5c",.8],env:.55,grass:["#17616b","#1c7078"],tiers:2,roof:1,ex:1.1,fog:"#2b0f52",seat:"#2a1458",night:1},{id:"moon",name:"The Moon",top:"#020207",mid:"#07081a",low:"#1a1e3c",key:"#ffffff",kp:3.1,sun:[9,10,-8],hemi:["#aab4dc","#555a6b",.6],env:.5,grass:["#8b8f9c","#9a9eac"],tiers:1,roof:0,ex:1.08,fog:"#14172e",seat:"#2b1160",night:1});async function kM(){let[n,e]=await Promise.all([fetch("../street-3v3/player.bin?v=2").then(i=>i.arrayBuffer()),fetch("../stadium-league/lod.bin?v=1").then(i=>i.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);w0(n),T0(e,Z0),iM();let t=yd();W=ra({...t.look,boots:"#ffe600"},uu,10,t.name),Jt=ra(t.look,{a:"#ff8a1f",b:"#1b2250",shorts:"#1b2250",socks:"#ff8a1f",style:"plain",boots:"#fff"},1,t.name),Jt.gk=!0,Jt.on=!1,ex=Array.from({length:10},()=>{let i=new vt(new ji(.065,10,8),new Gn({color:"#ffffff",transparent:!0,opacity:.9,fog:!1}));return i.visible=!1,Js.add(i),i}),Ve("#ics").innerHTML=`<button data-a="mus" class="${Ue.music?"":"off"}" aria-label="Music">${dd.music}</button><button data-a="snd" class="${Ue.sound?"":"off"}" aria-label="Sound">${dd.sound}</button>`,Ld(Ue.sound),kd(Ue.music);for(let i of["pointerdown","pointerup","touchend"])addEventListener(i,()=>Pd(),{passive:!0});TM(),document.addEventListener("contextmenu",i=>i.preventDefault()),document.addEventListener("visibilitychange",()=>Sg(document.hidden)),Mt.size(),ep(),Ve("#load").remove(),yg(["goal","shot","skill","save","kick","emmagoal","cross"]),yr||Mt.run(tx,()=>tt==="play")}kM().catch(n=>{console.error(n),Ve("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again.</span>"});yr&&(window.__g={get mode(){return tt},get tr(){return An},get foes(){return fe},get gk(){return qe},get me(){return W},get frozen(){return Gi},get station(){return js},get plan(){return Yn},get err(){return kl},get hearts(){return wr},get LV(){return Oe},get aimMode(){return mi},get meeting(){return ls},get ringIn(){return gi},tick:tx,G:Mt,S:Ue,start:Zs,win:n=>ws(n).win,level:_r,daily:zd,play:ox,home:ep,road:lx,album:cx,gift:hx,B:$,reaches:Jg,WORLDS:Ys,COUNT:na,all:Dn,pick:n=>{Jr=js.c.find(e=>e.k===n)},shoot:n=>{aa=n},aim:n=>{xn=n},tapIt:()=>{Pl=!0},swipe:n=>{as=n},get rec(){return Wi.length},get B1(){return $.f&&{t:$.f.t,T:$.f.T}}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
