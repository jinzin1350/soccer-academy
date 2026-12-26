(()=>{var Ix=Object.defineProperty;var Lx=(n,e)=>{for(var t in e)Ix(n,t,{get:e[t],enumerable:!0})};var xd={};Lx(xd,{CONTACT:()=>Zh,DIVE_AT:()=>I0,KICKLEN:()=>hd,angle:()=>ad,cheer:()=>gd,dive:()=>fd,holdBall:()=>R2,idle:()=>Ms,key:()=>xt,lerpPose:()=>ml,mix:()=>ke,poke:()=>P2,run:()=>ld,sat:()=>Ys,slide:()=>dd,ss:()=>We,stepover:()=>md,strideRate:()=>cd,strike:()=>ud,stumble:()=>pd,throwBall:()=>C2});var im=0,sf=1,sm=2;var Dr=1,rm=2,No=3,ys=0,rn=1,Kt=2,Ur=0,Do=1,Os=2,rf=3,of=4,om=5;var Fr=100,am=101,lm=102,cm=103,hm=104,um=200,fm=201,dm=202,pm=203,af=204,lf=205,mm=206,gm=207,xm=208,ym=209,vm=210,_m=211,bm=212,Mm=213,Sm=214,gc=0,xc=1,yc=2,_o=3,vc=4,_c=5,bc=6,Mc=7,qc=0,wm=1,Tm=2,vs=0,cf=1,hf=2,uf=3,ff=4,df=5,pf=6,el=7,$u="attached",Am="detached",mf=300,Or=301,Uo=302,Yc=303,$c=304,Fi=1e3,ms=1001,Sc=1002,wn=1003,Em=1004;var tl=1005;var Jn=1006,Zc=1007;var ts=1008;var ai=1009,gf=1010,xf=1011,Fo=1012,Kc=1013,ns=1014,bi=1015,is=1016,Jc=1017,jc=1018,Br=1020,yf=35902,vf=35899,_f=1021,bf=1022,Bi=1023,Ds=1026,Bs=1027,Qc=1028,eh=1029,pr=1030,th=1031;var nh=1033,nl=33776,il=33777,sl=33778,rl=33779,ih=35840,sh=35841,rh=35842,oh=35843,ah=36196,lh=37492,ch=37496,hh=37488,uh=37489,ol=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,yh=37813,vh=37814,_h=37815,bh=37816,Mh=37817,Sh=37818,wh=37819,Th=37820,Ah=37821,Eh=36492,Rh=36494,Ch=36495,Ph=36283,Ih=36284,al=36285,Lh=36286;var ka=2300,wc=2301,pc=2302,Zu=2303,Ku=2400,Ju=2401,ju=2402;var Rm=3200;var ll=0,Cm=1,Gs="",Sn="srgb",za="srgb-linear",Na="linear",bt="srgb";var mc=7680;var Pm=519,Im=512,Lm=513,km=514,Mf=515,zm=516,Nm=517,Sf=518,wf=519,Tf=35044;var Af="300 es",Di=2e3,bo=2001;function kx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=Da("canvas");return n.style.display="block",n}var bp={},Mo=null;function Ua(...n){let e="THREE."+n.shift();Mo?Mo("log",e,...n):console.log(e,...n)}function Um(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Um(n);let e="THREE."+n.shift();if(Mo)Mo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Um(n);let e="THREE."+n.shift();if(Mo)Mo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pa(...n){let e=n.join(" ");e in bp||(bp[e]=!0,He(...n))}function Fm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Om={[gc]:gc,[yc]:bc,[vc]:vc,[_o]:_c,[xc]:xc,[bc]:yc,[Mc]:Mc,[_c]:_o},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mp=1234567,Ia=Math.PI/180,So=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Ef(n,e){return(n%e+e)%e}function Nx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Dx(n,e,t){return n!==e?(t-n)/(e-n):0}function La(n,e,t){return(1-t)*n+t*e}function Ux(n,e,t,i){return La(n,e,1-Math.exp(-t*i))}function Fx(n,e=1){return e-Math.abs(Ef(n,e*2)-e)}function Ox(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vx(n,e){return n+Math.random()*(e-n)}function Hx(n){return n*(.5-Math.random())}function Wx(n){n!==void 0&&(Mp=n);let e=Mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xx(n){return n*Ia}function qx(n){return n*So}function Yx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $x(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),f=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pf(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var zh={DEG2RAD:Ia,RAD2DEG:So,generateUUID:Vs,clamp:ct,euclideanModulo:Ef,mapLinear:Nx,inverseLerp:Dx,lerp:La,damp:Ux,pingpong:Fx,smoothstep:Ox,smootherstep:Bx,randInt:Gx,randFloat:Vx,randFloatSpread:Hx,seededRandom:Wx,degToRad:Xx,radToDeg:qx,isPowerOfTwo:Yx,ceilPowerOfTwo:$x,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Zx,normalize:Pf,denormalize:Cf},Nf=class Nf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nf.prototype.isVector2=!0;var $e=Nf,si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||c!==u||l!==d||h!==m){let g=c*u+l*d+h*m+f*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let p=1-a;if(g<.9995){let M=Math.acos(g),w=Math.sin(M);p=Math.sin(p*M)/w,a=Math.sin(a*M)/w,c=c*p+u*a,l=l*p+d*a,h=h*p+m*a,f=f*p+y*a}else{c=c*p+u*a,l=l*p+d*a,h=h*p+m*a,f=f*p+y*a;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-a*d,e[t+2]=l*m+h*d+a*u-c*f,e[t+3]=h*m-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Df=class Df{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tu.copy(this).projectOnVector(e),this.sub(Tu)}reflect(e){return this.sub(Tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Df.prototype.isVector3=!0;var F=Df,Tu=new F,Sp=new si,Uf=class Uf{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],M=s[1],w=s[4],S=s[7],E=s[2],T=s[5],x=s[8];return r[0]=o*y+a*M+c*E,r[3]=o*g+a*w+c*T,r[6]=o*p+a*S+c*x,r[1]=l*y+h*M+f*E,r[4]=l*g+h*w+f*T,r[7]=l*p+h*S+f*x,r[2]=u*y+d*M+m*E,r[5]=u*g+d*w+m*T,r[8]=u*p+d*S+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=f*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Au.makeScale(e,t)),this}rotate(e){return Pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Au.makeRotation(-e)),this}translate(e,t){return Pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;var Je=Uf,Au=new Je,wp=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var lt=Kx();function Ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,Tc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=Da("canvas")),eo.width=e.width,eo.height=e.height;let s=eo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ns(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ns(t[i]/255)*255):t[i]=Ns(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jx=0,wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eu(s[o].image)):r.push(Eu(s[o]))}else r=Eu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var jx=0,Ru=new F,Cn=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ms,s=ms,r=Jn,o=ts,a=Bi,c=ai,l=n.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Vs(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=mf;Cn.DEFAULT_ANISOTROPY=1;var Ff=class Ff{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,S=(d+1)/2,E=(p+1)/2,T=(h+u)/4,x=(f+y)/4,b=(m+g)/4;return w>S&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=x/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;var Tt=Ff,Ac=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Ac{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends Cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xc=class Xc{constructor(e,t,i,s,r,o,a,c,l,h,f,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,f,u,d,m,y,g)}set(e,t,i,s,r,o,a,c,l,h,f,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,y=l*f;t[0]=u-y*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,y=a*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=y-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*c,d=o*l,m=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qx,e,e1)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),sr.crossVectors(i,gi),sr.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),sr.crossVectors(i,gi)),sr.normalize(),Gl.crossVectors(gi,sr),s[0]=sr.x,s[4]=Gl.x,s[8]=gi.x,s[1]=sr.y,s[5]=Gl.y,s[9]=gi.y,s[2]=sr.z,s[6]=Gl.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],M=i[3],w=i[7],S=i[11],E=i[15],T=s[0],x=s[4],b=s[8],z=s[12],C=s[1],L=s[5],D=s[9],O=s[13],P=s[2],W=s[6],K=s[10],Z=s[14],re=s[3],I=s[7],B=s[11],q=s[15];return r[0]=o*T+a*C+c*P+l*re,r[4]=o*x+a*L+c*W+l*I,r[8]=o*b+a*D+c*K+l*B,r[12]=o*z+a*O+c*Z+l*q,r[1]=h*T+f*C+u*P+d*re,r[5]=h*x+f*L+u*W+d*I,r[9]=h*b+f*D+u*K+d*B,r[13]=h*z+f*O+u*Z+d*q,r[2]=m*T+y*C+g*P+p*re,r[6]=m*x+y*L+g*W+p*I,r[10]=m*b+y*D+g*K+p*B,r[14]=m*z+y*O+g*Z+p*q,r[3]=M*T+w*C+S*P+E*re,r[7]=M*x+w*L+S*W+E*I,r[11]=M*b+w*D+S*K+E*B,r[15]=M*z+w*O+S*Z+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15],M=c*d-l*u,w=a*d-l*f,S=a*u-c*f,E=o*d-l*h,T=o*u-c*h,x=o*f-a*h;return t*(y*M-g*w+p*S)-i*(m*M-g*E+p*T)+s*(m*w-y*E+p*x)-r*(m*S-y*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],M=t*a-i*o,w=t*c-s*o,S=t*l-r*o,E=i*c-s*a,T=i*l-r*a,x=s*l-r*c,b=h*y-f*m,z=h*g-u*m,C=h*p-d*m,L=f*g-u*y,D=f*p-d*y,O=u*p-d*g,P=M*O-w*D+S*L+E*C-T*z+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/P;return e[0]=(a*O-c*D+l*L)*W,e[1]=(s*D-i*O-r*L)*W,e[2]=(y*x-g*T+p*E)*W,e[3]=(u*T-f*x-d*E)*W,e[4]=(c*C-o*O-l*z)*W,e[5]=(t*O-s*C+r*z)*W,e[6]=(g*S-m*x-p*w)*W,e[7]=(h*x-u*S+d*w)*W,e[8]=(o*D-a*C+l*b)*W,e[9]=(i*C-t*D-r*b)*W,e[10]=(m*T-y*S+p*M)*W,e[11]=(f*S-h*T-d*M)*W,e[12]=(a*z-o*L-c*b)*W,e[13]=(t*L-i*z+s*b)*W,e[14]=(y*w-m*E-g*M)*W,e[15]=(h*E-f*w+u*M)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,m=r*f,y=o*h,g=o*f,p=a*f,M=c*l,w=c*h,S=c*f,E=i.x,T=i.y,x=i.z;return s[0]=(1-(y+p))*E,s[1]=(d+S)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(u+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+w)*x,s[9]=(g-M)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=to.set(s[0],s[1],s[2]).length(),a=to.set(s[4],s[5],s[6]).length(),c=to.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let l=1/o,h=1/a,f=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,t.setFromRotationMatrix($i),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Di,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(c)m=r/(o-r),y=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===bo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Di,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(c)m=1/(o-r),y=o/(o-r);else if(a===Di)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===bo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xc.prototype.isMatrix4=!0;var et=Xc,to=new F,$i=new et,Qx=new F(0,0,0),e1=new F(1,1,1),sr=new F,Gl=new F,gi=new F,Ap=new et,Ep=new si,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t1=0,Rp=new F,no=new si,Cs=new et,Vl=new F,_a=new F,n1=new F,i1=new si,Cp=new F(1,0,0),Pp=new F(0,1,0),Ip=new F(0,0,1),Lp={type:"added"},s1={type:"removed"},io={type:"childadded",child:null},Cu={type:"childremoved",child:null},Zt=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Oi,i=new si,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(_a,Vl,this.up):Cs.lookAt(Vl,_a,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),no.setFromRotationMatrix(Cs),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lp),io.child=e,this.dispatchEvent(io),io.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s1),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lp),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,n1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,i1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Pu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Ef(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pu(o,r,e+1/3),this.g=Pu(o,r,e),this.b=Pu(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=Bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return lt.workingToColorSpace(On.copy(this),e),Math.round(ct(On.r*255,0,255))*65536+Math.round(ct(On.g*255,0,255))*256+Math.round(ct(On.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(On.copy(this),t);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Sn){lt.workingToColorSpace(On.copy(this),e);let t=On.r,i=On.g,s=On.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Hl);let i=La(rr.h,Hl.h,t),s=La(rr.s,Hl.s,t),r=La(rr.l,Hl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Be;Be.NAMES=Bm;var Ir=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new F,Ps=new F,Iu=new F,Is=new F,so=new F,ro=new F,kp=new F,Lu=new F,ku=new F,zu=new F,Nu=new Tt,Du=new Tt,Uu=new Tt,zs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),Ps.subVectors(i,t),Iu.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(Ps),c=Zi.dot(Iu),l=Ps.dot(Ps),h=Ps.dot(Iu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Is.x),c.addScaledVector(o,Is.y),c.addScaledVector(a,Is.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Nu.setScalar(0),Du.setScalar(0),Uu.setScalar(0),Nu.fromBufferAttribute(e,t),Du.fromBufferAttribute(e,i),Uu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Ps.subVectors(e,t),Zi.cross(Ps).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),Zi.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;so.subVectors(s,i),ro.subVectors(r,i),Lu.subVectors(e,i);let c=so.dot(Lu),l=ro.dot(Lu);if(c<=0&&l<=0)return t.copy(i);ku.subVectors(e,s);let h=so.dot(ku),f=ro.dot(ku);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(so,o);zu.subVectors(e,r);let d=so.dot(zu),m=ro.dot(zu);if(m>=0&&d<=m)return t.copy(r);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ro,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return kp.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(kp,a);let p=1/(g+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(so,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wl.copy(i.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Xl.subVectors(this.max,ba),oo.subVectors(e.a,ba),ao.subVectors(e.b,ba),lo.subVectors(e.c,ba),or.subVectors(ao,oo),ar.subVectors(lo,ao),Er.subVectors(oo,lo);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Er.z,Er.y,or.z,0,-or.x,ar.z,0,-ar.x,Er.z,0,-Er.x,-or.y,or.x,0,-ar.y,ar.x,0,-Er.y,Er.x,0];return!Fu(t,oo,ao,lo,Xl)||(t=[1,0,0,0,1,0,0,0,1],!Fu(t,oo,ao,lo,Xl))?!1:(ql.crossVectors(or,ar),t=[ql.x,ql.y,ql.z],Fu(t,oo,ao,lo,Xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ls=[new F,new F,new F,new F,new F,new F,new F,new F],Ki=new F,Wl=new ji,oo=new F,ao=new F,lo=new F,or=new F,ar=new F,Er=new F,ba=new F,Xl=new F,ql=new F,Rr=new F;function Fu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rr.fromArray(n,r);let a=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),c=e.dot(Rr),l=t.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sn=new F,Yl=new $e,o1=0,dt=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tf,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.array)}};var Ba=class extends dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ga=class extends dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},a1=new ji,Ma=new F,Ou=new F,vi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):a1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Ou)),this.expandByPoint(Ma.copy(e.center).sub(Ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l1=0,Ni=new et,Bu=new Zt,co=new F,xi=new ji,Sa=new ji,Mn=new F,Ft=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kx(e)?Ga:Ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Bu.lookAt(e),Bu.updateMatrix(),this.applyMatrix4(Bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(xi.min,Sa.min),xi.expandByPoint(Mn),Mn.addVectors(xi.max,Sa.max),xi.expandByPoint(Mn)):(xi.expandByPoint(Sa.min),xi.expandByPoint(Sa.max))}xi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(co.fromBufferAttribute(e,l),Mn.add(co)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new dt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let z=0;z<i.count;z++)a[z]=new F,c[z]=new F;let h=new F,f=new F,u=new F,d=new $e,m=new $e,y=new $e,g=new F,p=new F;function M(z,C,L){l[z]=l[C]=l[L]=1,h.fromBufferAttribute(i,z),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(d),y.sub(d);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(D),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(D),a[z].add(g),a[C].add(g),a[L].add(g),c[z].add(p),c[C].add(p),c[L].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,C=w.length;z<C;++z){let L=w[z],D=L.start,O=L.count;for(let P=D,W=D+O;P<W;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new F,E=new F,T=new F,x=new F;function b(z){T.fromBufferAttribute(s,z),x.copy(T);let C=a[z];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);let D=E.dot(c[z])<0?-1:1;o.setXYZW(z,S.x,S.y,S.z,D)}for(let z=0,C=i.count;z<C;++z)l[z]&&b(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new dt(u,h,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tf,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new F,cr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?kh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.data.array)}},Gu=new F,c1=new F,h1=new Je,Ji=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gu.subVectors(i,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h1.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u1=0,Qi=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Do,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kr=class extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ho,wa=new F,uo=new F,fo=new F,po=new $e,Ta=new $e,Gm=new et,$l=new F,Aa=new F,Zl=new F,Np=new $e,Vu=new $e,Dp=new $e,Eo=class extends Zt{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lr(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new cr(i,3,0,!1)),ho.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=ho,this.material=e,this.center=new $e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),Gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Kl($l.set(-.5,-.5,0),fo,o,uo,s,r),Kl(Aa.set(.5,-.5,0),fo,o,uo,s,r),Kl(Zl.set(.5,.5,0),fo,o,uo,s,r),Np.set(0,0),Vu.set(1,0),Dp.set(1,1);let a=e.ray.intersectTriangle($l,Aa,Zl,!1,wa);if(a===null&&(Kl(Aa.set(-.5,.5,0),fo,o,uo,s,r),Vu.set(0,1),a=e.ray.intersectTriangle($l,Zl,Aa,!1,wa),a===null))return;let c=e.ray.origin.distanceTo(wa);c<e.near||c>e.far||t.push({distance:c,point:wa.clone(),uv:zs.getInterpolation(wa,$l,Aa,Zl,Np,Vu,Dp,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Kl(n,e,t,i,s,r){po.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ta.x=r*po.x-s*po.y,Ta.y=s*po.x+r*po.y):Ta.copy(po),n.copy(e),n.x+=Ta.x,n.y+=Ta.y,n.applyMatrix4(Gm)}var ks=new F,Hu=new F,Jl=new F,jl=new F,Ro=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hu.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(Hu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jl),a=jl.dot(this.direction),c=-jl.dot(Jl),l=jl.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*c-a,u=o*a-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hu).addScaledVector(Jl,u),d}intersectSphere(e,t){if(e.radius<0)return null;ks.subVectors(e.center,this.origin);let i=ks.dot(this.direction),s=ks.dot(ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,p=i.x-o.x,M=i.y-o.y,w=i.z-o.z,S=Math.abs(c),E=Math.abs(l),T=Math.abs(h),x,b,z,C,L,D,O,P,W,K,Z,re;if(S>=E&&S>=T?(z=c,D=f,W=m,re=p,c>=0?(x=l,b=h,C=u,L=d,O=y,P=g,K=M,Z=w):(x=h,b=l,C=d,L=u,O=g,P=y,K=w,Z=M)):E>=T?(z=l,D=u,W=y,re=M,l>=0?(x=h,b=c,C=d,L=f,O=g,P=m,K=w,Z=p):(x=c,b=h,C=f,L=d,O=m,P=g,K=p,Z=w)):(z=h,D=d,W=g,re=w,h>=0?(x=c,b=l,C=f,L=u,O=m,P=y,K=p,Z=M):(x=l,b=c,C=u,L=f,O=y,P=m,K=M,Z=p)),z===0)return null;let I=x/z,B=b/z,q=1/z,se=C-I*D,Ee=L-B*D,Y=O-I*W,oe=P-B*W,be=K-I*re,Ce=Z-B*re,Se=be*oe-Ce*Y,qe=se*Ce-Ee*be,zt=Y*Ee-oe*se;if(s){if(Se<0||qe<0||zt<0)return null}else if((Se<0||qe<0||zt<0)&&(Se>0||qe>0||zt>0))return null;let Ue=Se+qe+zt;if(Ue===0)return null;let ut=q*(Se*D+qe*W+zt*re);return(Ue>0?ut<0:ut>0)?null:this.at(ut/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Up=new et,Cr=new Ro,Ql=new vi,Fp=new F,ec=new F,tc=new F,nc=new F,Wu=new F,ic=new F,Op=new F,sc=new F,vt=class extends Zt{constructor(e=new Ft,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ic.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Wu.fromBufferAttribute(f,e),o?ic.addScaledVector(Wu,h):ic.addScaledVector(Wu.sub(t),h))}t.add(ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Ql.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Ql,Fp)===null||Cr.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Up.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(Up),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,E=w;S<E;S+=3){let T=a.getX(S),x=a.getX(S+1),b=a.getX(S+2);s=rc(this,p,e,i,l,h,f,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let M=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=rc(this,o,e,i,l,h,f,M,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,E=w;S<E;S+=3){let T=S,x=S+1,b=S+2;s=rc(this,p,e,i,l,h,f,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let M=g,w=g+1,S=g+2;s=rc(this,o,e,i,l,h,f,M,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function f1(n,e,t,i,s,r,o,a){let c;if(e.side===rn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;sc.copy(a),sc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sc);return l<t.near||l>t.far?null:{distance:l,point:sc.clone(),object:n}}function rc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ec),n.getVertexPosition(c,tc),n.getVertexPosition(l,nc);let h=f1(n,e,t,i,ec,tc,nc,Op);if(h){let f=new F;zs.getBarycoord(Op,ec,tc,nc,f),s&&(h.uv=zs.getInterpolatedAttribute(s,a,c,l,f,new $e)),r&&(h.uv1=zs.getInterpolatedAttribute(r,a,c,l,f,new $e)),o&&(h.normal=zs.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};zs.getNormal(ec,tc,nc,u.normal),h.face=u,h.barycoord=f}return h}var Ea=new Tt,Bp=new Tt,Gp=new Tt,d1=new Tt,Vp=new et,oc=new F,Xu=new vi,Hp=new et,qu=new Ro,Va=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xu.copy(this.boundingSphere),Xu.applyMatrix4(s),e.ray.intersectsSphere(Xu)!==!1&&(Hp.copy(s).invert(),qu.copy(e.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&qu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Bp.fromBufferAttribute(s.attributes.skinIndex,e),Gp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ea.copy(t),t.set(0,0,0,0)):(Ea.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ea.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gp.getComponent(r);if(o!==0){let a=Bp.getComponent(r);Vp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(d1.copy(Ea).applyMatrix4(Vp),o)}}return t.isVector4&&(t.w=Ea.w),t.applyMatrix4(this.bindMatrixInverse)}},Co=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Po=class extends Cn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=wn,h=wn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wp=new et,p1=new et,Ha=class n{constructor(e=[],t=[]){this.uuid=Vs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:p1;Wp.multiplyMatrices(a,t[r]),Wp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Po(t,e,e,Bi,bi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(He("Skeleton: No bone found with UUID:",r),o=new Co),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ri=class extends dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new et,Xp=new et,ac=[],qp=new ji,m1=new et,Ra=new vt,Ca=new vi,Wa=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),qp.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ca.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),Xp.multiplyMatrices(i,mo),Ra.matrixWorld=Xp,Ra.raycast(e,ac);for(let o=0,a=ac.length;o<a;o++){let c=ac[o];c.instanceId=r,c.object=this,t.push(c)}ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,Qc,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new vi,g1=new $e(.5,.5),lc=new F,hr=class{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],M=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-m,E-M).normalize(),s[1].setComponents(l+o,d+h,p+m,E+M).normalize(),s[2].setComponents(l+a,d+f,p+y,E+w).normalize(),s[3].setComponents(l-a,d-f,p-y,E-w).normalize(),i)s[4].setComponents(c,u,g,S).normalize(),s[5].setComponents(l-c,d-u,p-g,E-S).normalize();else if(s[4].setComponents(l-c,d-u,p-g,E-S).normalize(),t===Di)s[5].setComponents(l+c,d+u,p+g,E+S).normalize();else if(t===bo)s[5].setComponents(c,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=g1.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yp=new et,Rc=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hr),i[s].setFromProjectionMatrix(Yp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Cc=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$p=new et,Qu=new Ro,cc=new vi,hc=new F,Xa=class extends Zt{constructor(e=new Ft,t=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(s),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;$p.copy(s).invert(),Qu.copy(e.ray).applyMatrix4($p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=u,y=d;m<y;m++){let g=l.getX(m);hc.fromBufferAttribute(f,g),Zp(hc,g,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,y=d;m<y;m++)hc.fromBufferAttribute(f,m),Zp(hc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zp(n,e,t,i,s,r,o){let a=Qu.distanceSqToPoint(n);if(a<t){let c=new F;Qu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qa=class extends Cn{constructor(e=[],t=Or,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Us=class extends Cn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends Cn{constructor(e,t,i=ns,s,r,o,a=wn,c=wn,l,h=Ds,f=1){if(h!==Ds&&h!==Bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ya=class extends Fs{constructor(e,t=ns,i=Or,s,r,o=wn,a=wn,c,l=Ds){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$a=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gn=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(f,2));function m(y,g,p,M,w,S,E,T,x,b,z){let C=S/x,L=E/b,D=S/2,O=E/2,P=T/2,W=x+1,K=b+1,Z=0,re=0,I=new F;for(let B=0;B<K;B++){let q=B*L-O;for(let se=0;se<W;se++){let Ee=se*C-D;I[y]=Ee*M,I[g]=q*w,I[p]=P,l.push(I.x,I.y,I.z),I[y]=0,I[g]=0,I[p]=T>0?1:-1,h.push(I.x,I.y,I.z),f.push(se/x),f.push(1-B/b),Z+=1}}for(let B=0;B<b;B++)for(let q=0;q<x;q++){let se=u+q+W*B,Ee=u+q+W*(B+1),Y=u+(q+1)+W*(B+1),oe=u+(q+1)+W*B;c.push(se,Ee,oe),c.push(Ee,Y,oe),re+=6}a.addGroup(d,re,z),d+=re,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Io=class n extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,h=new $e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class n extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,y=[],g=i/2,p=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(d,2));function M(){let S=new F,E=new F,T=0,x=(t-e)/i;for(let b=0;b<=r;b++){let z=[],C=b/r,L=C*(t-e)+e;for(let D=0;D<=s;D++){let O=D/s,P=O*c+a,W=Math.sin(P),K=Math.cos(P);E.x=L*W,E.y=-C*i+g,E.z=L*K,f.push(E.x,E.y,E.z),S.set(W,x,K).normalize(),u.push(S.x,S.y,S.z),d.push(O,1-C),z.push(m++)}y.push(z)}for(let b=0;b<s;b++)for(let z=0;z<r;z++){let C=y[z][b],L=y[z+1][b],D=y[z+1][b+1],O=y[z][b+1];(e>0||z!==0)&&(h.push(C,L,O),T+=3),(t>0||z!==r-1)&&(h.push(L,D,O),T+=3)}l.addGroup(p,T,0),p+=T}function w(S){let E=m,T=new $e,x=new F,b=0,z=S===!0?e:t,C=S===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*C,0),u.push(0,C,0),d.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let P=D/s*c+a,W=Math.cos(P),K=Math.sin(P);x.x=z*K,x.y=g*C,x.z=z*W,f.push(x.x,x.y,x.z),u.push(0,C,0),T.x=W*.5+.5,T.y=K*.5*C+.5,d.push(T.x,T.y),m++}for(let D=0;D<s;D++){let O=E+D,P=L+D;S===!0?h.push(P,P+1,O):h.push(P+1,P,O),b+=3}l.addGroup(p,b,S===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var un=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let M=p*u-o;for(let w=0;w<l;w++){let S=w*f-r;m.push(S,-M,0),y.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let w=M+l*p,S=M+l*(p+1),E=M+1+l*(p+1),T=M+1+l*p;d.push(w,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class n extends Ft{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new F,m=new $e;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let p=0;p<i;p++){let M=p+g,w=M,S=M+i+1,E=M+i+2,T=M+1;a.push(w,S,T),a.push(S,E,T)}}this.setIndex(a),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var es=class n extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new F,u=new F,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let M=[],w=p/i,S=o+w*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),x=0;p===0&&o===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let z=b/t,C=s+z*r;f.x=-T*Math.cos(C),f.y=E,f.z=T*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(z+x,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let w=h[p][M+1],S=h[p][M],E=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(w,S,T),(p!==i-1||c<Math.PI)&&d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Kp(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=Gr(n[t]);for(let s in i)e[s]=i[s]}return e}function Kp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function x1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function If(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Vm={clone:Gr,merge:Vn},y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=x1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pc=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xs=class extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zr=class extends Qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ic=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lc=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function go(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ur=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends ur{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ju:r=e,a=2*t-i;break;case ju:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ju:o=e,c=2*i-t;break;case ju:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,M=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,w=(-1-d)*g+(1.5+d)*y+.5*m,S=d*g-d*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+M*o[l+E]+w*o[c+E]+S*o[f+E];return r}},zc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Nc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends ur{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*y+o[c+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[l+m],g=o[c+m],p=d*u+m*2,M=f[p],w=f[p+1],S=e*u+m*2,E=h[S],T=h[S+1],x=b1(i,t,M,E,s);r[m]=Hm(x,y,w,T,g)}return r}};function Hm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function b1(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Hm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=_1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var _i=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uc(e.settings)&&(i.settings={inTangents:go(e.settings.inTangents,Array),outTangents:go(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ka:t=this.InterpolantFactoryMethodDiscrete;break;case wc:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case Zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;uc(this.settings)&&(Jp(this.settings.inTangents,e),Jp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uc(this.settings)&&(jp(this.settings.inTangents,e),jp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ze("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&zx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let y=t[f+m];if(y!==t[u+m]||y!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=wc;var fr=class extends _i{constructor(e,t,i){super(e,t,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ka;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Uc.prototype.ValueTypeName="color";var Fc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Fc.prototype.ValueTypeName="number";var Oc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)si.slerpFlat(r,0,o,l-a,o,l,c);return r}},Za=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends _i{constructor(e,t,i){super(e,t,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ka;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wm=new Gc,Vc=class{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ka=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ko=class extends Ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yu=new et,Qp=new F,em=new F,Hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new F,dc=new si,ps=new F,Ja=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fc,dc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new F,tm=new $e,nm=new $e,Kn=class extends Ja{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ja=class extends Ja{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ef=class extends Hc{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qa=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xo=-90,yo=1,zo=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(xo,yo,e,t);s.layers=this.layers,this.add(s);let r=new Kn(xo,yo,e,t);r.layers=this.layers,this.add(r);let o=new Kn(xo,yo,e,t);o.layers=this.layers,this.add(o);let a=new Kn(xo,yo,e,t);a.layers=this.layers,this.add(a);let c=new Kn(xo,yo,e,t);c.layers=this.layers,this.add(c);let l=new Kn(xo,yo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wc=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lf="\\[\\]\\.:\\/",M1=new RegExp("["+Lf+"]","g"),kf="[^"+Lf+"]",S1="[^"+Lf.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",kf),T1=/(WCOD+)?/.source.replace("WCOD",S1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),R1=new RegExp("^"+w1+T1+A1+E1+"$"),C1=["material","materials","bones","map"],tf=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=R1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=tf;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lS=new Float32Array(1);var Of=class Of{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Of.prototype.isMatrix2=!0;var nf=Of;function zf(n,e,t,i){let s=P1(i);switch(t){case _f:return n*e;case Qc:return n*e/s.components*s.byteLength;case eh:return n*e/s.components*s.byteLength;case pr:return n*e*2/s.components*s.byteLength;case th:return n*e*2/s.components*s.byteLength;case bf:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case nh:return n*e*4/s.components*s.byteLength;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:case oh:return Math.max(n,16)*Math.max(e,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(e,8)/2;case ah:case lh:case hh:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ch:case ol:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eh:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*8;case al:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P1(n){switch(n){case ai:case gf:return{byteLength:1,components:1};case Fo:case xf:case is:return{byteLength:2,components:1};case Jc:case jc:return{byteLength:2,components:4};case ns:case Kc:case bi:return{byteLength:4,components:1};case yf:case vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function f0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function U1(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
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
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ay=`#define PI 3.141592653589793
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
} // validated`,ly=`vec3 transformedNormal = objectNormal;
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
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wy=`#ifdef USE_GRADIENTMAP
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
}`,Ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ry=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zy=`PhysicalMaterial material;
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
#endif`,Ny=`uniform sampler2D dfgLUT;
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
}`,Dy=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,By=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yy=`#if defined( USE_POINTS_UV )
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
#endif`,$y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jy=`#if defined( USE_MORPHCOLORS )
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
#endif`,jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform float backgroundBlurriness;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:F1,alphahash_pars_fragment:O1,alphamap_fragment:B1,alphamap_pars_fragment:G1,alphatest_fragment:V1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:q1,batching_vertex:Y1,begin_vertex:$1,beginnormal_vertex:Z1,bsdfs:K1,iridescence_fragment:J1,bumpmap_pars_fragment:j1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ty,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:sy,color_pars_vertex:ry,color_vertex:oy,common:ay,defaultnormal_vertex:ly,displacementmap_pars_vertex:cy,displacementmap_vertex:hy,emissivemap_fragment:uy,emissivemap_pars_fragment:fy,colorspace_fragment:dy,colorspace_pars_fragment:py,envmap_fragment:my,envmap_common_pars_fragment:gy,envmap_pars_fragment:xy,envmap_pars_vertex:yy,envmap_physical_pars_fragment:Cy,envmap_vertex:vy,fog_vertex:_y,fog_pars_vertex:by,fog_fragment:My,fog_pars_fragment:Sy,gradientmap_pars_fragment:wy,lightmap_pars_fragment:Ty,lights_lambert_fragment:Ay,lights_lambert_pars_fragment:Ey,lights_pars_begin:Ry,lights_toon_fragment:Py,lights_toon_pars_fragment:Iy,lights_phong_fragment:Ly,lights_phong_pars_fragment:ky,lights_physical_fragment:zy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Dy,lights_fragment_maps:Uy,lights_fragment_end:Fy,lightprobes_pars_fragment:Oy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:Gy,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Hy,map_fragment:Wy,map_pars_fragment:Xy,map_particle_fragment:qy,map_particle_pars_fragment:Yy,metalnessmap_fragment:$y,metalnessmap_pars_fragment:Zy,morphinstance_vertex:Ky,morphcolor_vertex:Jy,morphnormal_vertex:jy,morphtarget_pars_vertex:Qy,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:hv,opaque_fragment:uv,packing:fv,premultiplied_alpha_fragment:dv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:vv,shadowmap_pars_vertex:_v,shadowmap_vertex:bv,shadowmask_pars_fragment:Mv,skinbase_vertex:Sv,skinning_pars_vertex:wv,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Ev,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:kv,uv_pars_vertex:zv,uv_vertex:Nv,worldpos_vertex:Dv,background_vert:Uv,background_frag:Fv,backgroundCube_vert:Ov,backgroundCube_frag:Bv,cube_vert:Gv,cube_frag:Vv,depth_vert:Hv,depth_frag:Wv,distance_vert:Xv,distance_frag:qv,equirect_vert:Yv,equirect_frag:$v,linedashed_vert:Zv,linedashed_frag:Kv,meshbasic_vert:Jv,meshbasic_frag:jv,meshlambert_vert:Qv,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:o_,meshphysical_vert:a_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:f_,shadow_vert:d_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Te={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},bs={basic:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Vn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Vn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Be(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Vn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Vn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Vn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Vn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Vn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Vn([Te.lights,Te.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};bs.physical={uniforms:Vn([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Nh={r:0,b:0,g:0},x_=new et,d0=new Je;d0.set(-1,0,0,0,1,0,0,0,1);function y_(n,e,t,i,s,r){let o=new Be(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let S=M.backgroundBlurriness>0;w=e.get(w,S)}return w}function m(M){let w=!1,S=d(M);S===null?g(o,a):S&&S.isColor&&(g(S,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(M,w){let S=d(w);S&&S.isCubeTexture?(l===void 0&&(l=new vt(new Gn(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Gr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d0),l.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,(h!==S||f!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,f=S.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new vt(new un(2,2),new Tn({name:"BackgroundMaterial",uniforms:Gr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,w){M.getRGB(Nh,If(n)),t.buffers.color.setClear(Nh.r,Nh.g,Nh.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(o,a)},render:m,addToRenderList:y,dispose:p}}function v_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,D,O,P,W){let K=!1,Z=f(L,P,O,D);r!==Z&&(r=Z,l(r.object)),K=d(L,P,O,W),K&&m(L,P,O,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(L,D,O,P),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,D,O,P){let W=P.wireframe===!0,K=i[D.id];K===void 0&&(K={},i[D.id]=K);let Z=L.isInstancedMesh===!0?L.id:0,re=K[Z];re===void 0&&(re={},K[Z]=re);let I=re[O.id];I===void 0&&(I={},re[O.id]=I);let B=I[W];return B===void 0&&(B=u(c()),I[W]=B),B}function u(L){let D=[],O=[],P=[];for(let W=0;W<t;W++)D[W]=0,O[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:L,attributes:{},index:null}}function d(L,D,O,P){let W=r.attributes,K=D.attributes,Z=0,re=O.getAttributes();for(let I in re)if(re[I].location>=0){let q=W[I],se=K[I];if(se===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function m(L,D,O,P){let W={},K=D.attributes,Z=0,re=O.getAttributes();for(let I in re)if(re[I].location>=0){let q=K[I];q===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),W[I]=se,Z++}r.attributes=W,r.attributesNum=Z,r.index=P}function y(){let L=r.newAttributes;for(let D=0,O=L.length;D<O;D++)L[D]=0}function g(L){p(L,0)}function p(L,D){let O=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;O[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),W[L]!==D&&(n.vertexAttribDivisor(L,D),W[L]=D)}function M(){let L=r.newAttributes,D=r.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==L[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function w(L,D,O,P,W,K,Z){Z===!0?n.vertexAttribIPointer(L,D,O,W,K):n.vertexAttribPointer(L,D,O,P,W,K)}function S(L,D,O,P){y();let W=P.attributes,K=O.getAttributes(),Z=D.defaultAttributeValues;for(let re in K){let I=K[re];if(I.location>=0){let B=W[re];if(B===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let q=B.normalized,se=B.itemSize,Ee=e.get(B);if(Ee===void 0)continue;let Y=Ee.buffer,oe=Ee.type,be=Ee.bytesPerElement,Ce=oe===n.INT||oe===n.UNSIGNED_INT||B.gpuType===Kc;if(B.isInterleavedBufferAttribute){let Se=B.data,qe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,zt=B.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ue=0;Ue<I.locationSize;Ue++)p(I.location+Ue,Se.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ue=0;Ue<I.locationSize;Ue++)g(I.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ue=0;Ue<I.locationSize;Ue++)w(I.location+Ue,se/I.locationSize,oe,q,qe*be,(zt+se/I.locationSize*Ue)*be,Ce)}else{if(B.isInstancedBufferAttribute){for(let Se=0;Se<I.locationSize;Se++)p(I.location+Se,B.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Se=0;Se<I.locationSize;Se++)g(I.location+Se);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Se=0;Se<I.locationSize;Se++)w(I.location+Se,se/I.locationSize,oe,q,se*be,se/I.locationSize*Se*be,Ce)}}else if(Z!==void 0){let q=Z[re];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(I.location,q);break;case 3:n.vertexAttrib3fv(I.location,q);break;case 4:n.vertexAttrib4fv(I.location,q);break;default:n.vertexAttrib1fv(I.location,q)}}}}M()}function E(){z();for(let L in i){let D=i[L];for(let O in D){let P=D[O];for(let W in P){let K=P[W];for(let Z in K)h(K[Z].object),delete K[Z];delete P[W]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let O in D){let P=D[O];for(let W in P){let K=P[W];for(let Z in K)h(K[Z].object),delete K[Z];delete P[W]}}delete i[L.id]}function x(L){for(let D in i){let O=i[D];for(let P in O){let W=O[P];if(W[L.id]===void 0)continue;let K=W[L.id];for(let Z in K)h(K[Z].object),delete K[Z];delete W[L.id]}}}function b(L){for(let D in i){let O=i[D],P=L.isInstancedMesh===!0?L.id:0,W=O[P];if(W!==void 0){for(let K in W){let Z=W[K];for(let re in Z)h(Z[re].object),delete Z[re];delete W[K]}delete O[P],Object.keys(O).length===0&&delete i[D]}}}function z(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function __(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ai&&x!==bi&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(He("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:T}}function M_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ji,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:i,w=M*4,S=p.clippingState||null;c.value=S,S=h(m,u,w,d);for(let E=0;E!==w;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=d+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,S=d;w!==y;++w,S+=4)o.copy(f[w]).applyMatrix4(M,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var ul=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Ur});r.uniforms.tEquirect.value=t;let o=new vt(s,r),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=Jn),new zo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Xm=256,S_=3,w_=20,p0=256,m0=16,T_=3,A_=new F,E_=new Be,Bo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new vt(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=A_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(E_));let g=new zo(i,s,h);return g.position.copy(a),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xm,Rf(e))}_fromTexture(e,t){e.mapping===Or||e.mapping===Uo?this._setSize(e.image.length===0?Xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=qm(e,!1,!1),i=Math.log2(e)-S_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Or||e.mapping===Uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ym()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/m0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-T_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(p0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function qm(n,e,t){return new ul(n,{minFilter:ts,generateMipmaps:e,type:is,colorSpace:za,depthBuffer:t})}function fl(n,e,t){return new Tn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:rn,blending:Ur,depthTest:!1,depthWrite:!1})}function R_(){return fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`)}function C_(){return fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`)}function P_(){return fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function Ym(){return fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $m(){return fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Yc||d===$c)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new ul(m.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",l),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Yc||d===$c,y=d===Or||d===Uo;if(m||y){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Bo(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return m&&M&&M.height>0||y&&M&&c(M)?(i===null&&(i=new Bo(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Yc?u.mapping=Or:d===$c&&(u.mapping=Uo),u}function c(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function L_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Pa("WebGLRenderer: "+i+" extension not supported."),s}}}function k_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],n.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let M=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?Ga:Ba,S=new w(Math.ceil(M/3)*6,1),E=S.array;if(y!==null){let x=y.array;p=y.version;for(let b=0,z=0;b<M;b+=3){let C=x[b+0],L=x[b+1],D=x[b+2];E[z++]=C,E[z++]=L,E[z++]=L,E[z++]=D,E[z++]=D,E[z++]=C}}else{p=g.version;for(let x=0,b=0;x<M;x+=3){let z=x+0,C=x+1,L=x+2;E[b++]=z,E[b++]=C,E[b++]=C,E[b++]=L,E[b++]=L,E[b++]=z}}S.version=p;let T=r.get(m);T&&e.remove(T),r.set(m,S)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function z_(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function N_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D_(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let z=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*f),x=new Fa(T,S,E,f);x.type=bi,x.needsUpdate=!0;let b=w*4;for(let C=0;C<f;C++){let L=g[C],D=p[C],O=M[C],P=S*E*4*C;for(let W=0;W<L.count;W++){let K=W*b;d===!0&&(s.fromBufferAttribute(L,W),T[P+K+0]=s.x,T[P+K+1]=s.y,T[P+K+2]=s.z,T[P+K+3]=0),m===!0&&(s.fromBufferAttribute(D,W),T[P+K+4]=s.x,T[P+K+5]=s.y,T[P+K+6]=s.z,T[P+K+7]=0),y===!0&&(s.fromBufferAttribute(O,W),T[P+K+8]=s.x,T[P+K+9]=s.y,T[P+K+10]=s.z,T[P+K+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new $e(S,E)},i.set(a,u),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function U_(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var F_={[cf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[uf]:"CINEON_TONE_MAPPING",[ff]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[df]:"CUSTOM_TONE_MAPPING"};function O_(n,e,t,i,s,r){let o=new yi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ft;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let f=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),d=new ja(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,M=null,w=[],S=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let T=o.width,x=o.height;w.length>0&&a===null&&(a=new yi(T,x,{type:is,depthBuffer:!1,stencilBuffer:!1}),c=new yi(T,x,{type:is,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(z=>z.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Fs(T,x),r===!0&&(l.format=Bs,l.type=Br)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let z=0;z<w.length;z++){let C=w[z];C.setSize&&C.setSize(T,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(E,T){if(g||E.toneMapping===vs&&w.length===0)return!1;if(M=T,T!==null){let x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,g=!0;let x=o,b=a;for(let z=0;z<w.length;z++){let C=w[z];C.enabled!==!1&&(C.render(E,b,x,T),C.needsSwap!==!1&&(x=b,b=b===a?c:a))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,f.defines={},lt.getTransfer(m)===bt&&(f.defines.SRGB_TRANSFER="");let z=F_[y];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(M),E.render(u,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var g0=new Cn,x0=new Fs(1,1),y0=new Ya(1),v0=new Fa,_0=new Ec,b0=new qa,Zm=[],Km=[],Jm=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function Go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2fv(this.addr,e),dn(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;n.uniform3fv(this.addr,e),dn(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4fv(this.addr,e),dn(t,e)}}function W_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Qm.set(i),n.uniformMatrix2fv(this.addr,!1,Qm),dn(t,i)}}function X_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),dn(t,i)}}function q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,i))return;Jm.set(i),n.uniformMatrix4fv(this.addr,!1,Jm),dn(t,i)}}function Y_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2iv(this.addr,e),dn(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3iv(this.addr,e),dn(t,e)}}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4iv(this.addr,e),dn(t,e)}}function J_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;n.uniform2uiv(this.addr,e),dn(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;n.uniform3uiv(this.addr,e),dn(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;n.uniform4uiv(this.addr,e),dn(t,e)}}function Oh(n){return n.version===0&&(n.compareFunction=wf,n.needsUpdate=!0),n}function tb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oh(x0):r=g0,t.setTexture2D(e||r,s)}function nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_0,s)}function ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oh(y0):r=b0,t.setTextureCube(e||r,s)}function sb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||v0,s)}function rb(n){switch(n){case 5126:return B_;case 35664:return G_;case 35665:return V_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return $_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return j_;case 36295:return Q_;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(n,e){n.uniform1fv(this.addr,e)}function ab(n,e){let t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function lb(n,e){let t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function cb(n,e){let t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function hb(n,e){let t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ub(n,e){let t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fb(n,e){let t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function db(n,e){n.uniform1iv(this.addr,e)}function pb(n,e){n.uniform2iv(this.addr,e)}function mb(n,e){n.uniform3iv(this.addr,e)}function gb(n,e){n.uniform4iv(this.addr,e)}function xb(n,e){n.uniform1uiv(this.addr,e)}function yb(n,e){n.uniform2uiv(this.addr,e)}function vb(n,e){n.uniform3uiv(this.addr,e)}function _b(n,e){n.uniform4uiv(this.addr,e)}function bb(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oh(x0):o=g0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Mb(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_0,r[o])}function Sb(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oh(y0):o=b0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wb(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);fn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||v0,r[o])}function Tb(n){switch(n){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return yb;case 36295:return vb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}var Vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},Hf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},Wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function e0(n,e){n.seq.push(e),n.map[e.id]=e}function Ab(n,e,t){let i=n.name,s=i.length;for(Bf.lastIndex=0;;){let r=Bf.exec(i),o=Bf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){e0(t,l===void 0?new Vf(a,n,e):new Hf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Wf(a),e0(t,f)),t=f}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ab(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function t0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Eb=37297,Rb=0;function Cb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var n0=new Je;function Pb(n){lt._getMatrix(n0,lt.workingColorSpace,n);let e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function i0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cb(n.getShaderSource(e),a)}else return r}function Ib(n,e){let t=Pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[cf]:"Linear",[hf]:"Reinhard",[uf]:"Cineon",[ff]:"ACESFilmic",[pf]:"AgX",[el]:"Neutral",[df]:"Custom"};function kb(n,e){let t=Lb[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new F;function zb(){lt.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function Db(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ub(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hl(n){return n!==""}function s0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function r0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(n){return n.replace(Fb,Ob)}function Ob(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xf(t)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(n){return n.replace(Bb,Gb)}function Gb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Vb={[Dr]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};function Hb(n){return Vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[Uo]:"ENVMAP_MODE_REFRACTION"};function Xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[qc]:"ENVMAP_BLENDING_MULTIPLY",[wm]:"ENVMAP_BLENDING_MIX",[Tm]:"ENVMAP_BLENDING_ADD"};function Yb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qb[n.combine]||"ENVMAP_BLENDING_NONE"}function $b(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Hb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xb(t),f=Yb(t),u=Nb(t),d=Db(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(hl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(hl).join(`
`),g.length>0&&(g+=`
`)):(y=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),g=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?st.tonemapping_pars_fragment:"",t.toneMapping!==vs?kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ib("linearToOutputTexel",t.outputColorSpace),zb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hl).join(`
`)),o=Xf(o),o=s0(o,t),o=r0(o,t),a=Xf(a),a=s0(a,t),a=r0(a,t),o=o0(o),a=o0(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+y+o,w=p+g+a,S=t0(s,s.VERTEX_SHADER,M),E=t0(s,s.FRAGMENT_SHADER,w);s.attachShader(m,S),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(E)||"",P=L.trim(),W=D.trim(),K=O.trim(),Z=!0,re=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,E);else{let I=i0(s,S,"vertex"),B=i0(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+I+`
`+B)}else P!==""?He("WebGLProgram: Program Info Log:",P):(W===""||K==="")&&(re=!1);re&&(C.diagnostics={runnable:Z,programLog:P,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(S),s.deleteShader(E),x=new Oo(s,m),b=Ub(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,Eb)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var Zb=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yf(e),t.set(e,i)),i}},Yf=class{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}};function Kb(n){return n===pr||n===ol||n===al}function Jb(n,e,t,i,s,r){let o=new Oa,a=new qf,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,z,C,L,D){let O=C.fog,P=L.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||W,K),re=u[x.type],I=i.precision;x.precision!==null&&(I=i.getMaxPrecision(x.precision),I!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=B!==void 0?B.length:0,se=0;P.morphAttributes.position!==void 0&&(se=1),P.morphAttributes.normal!==void 0&&(se=2),P.morphAttributes.color!==void 0&&(se=3);let Ee,Y,oe,be;if(re){let we=bs[re];Ee=we.vertexShader,Y=we.fragmentShader}else{Ee=x.vertexShader,Y=x.fragmentShader;let we=a.getVertexShaderStage(x),wt=a.getFragmentShaderStage(x);a.update(x,we,wt),oe=we.id,be=wt.id}let Ce=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),qe=L.isInstancedMesh===!0,zt=L.isBatchedMesh===!0,Ue=!!x.map,ut=!!x.matcap,gt=!!Z,rt=gt&&Z.isPMREMTexture===!0,Yt=!!x.aoMap,Nt=!!x.lightMap,ii=!!x.bumpMap&&x.wireframe===!1,Xt=!!x.normalMap,ds=!!x.displacementMap,vn=!!x.emissiveMap,Ii=!!x.metalnessMap,Li=!!x.roughnessMap,ki=x.anisotropy>0,U=x.clearcoat>0,zi=x.diffuseRoughness>0,Bt=x.dispersion>0,Gt=x.retroreflectivity>0,Me=x.iridescence>0,hn=x.sheen>0,Xe=x.transmission>0,je=ki&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,V=U&&!!x.clearcoatRoughnessMap,ae=zi&&!!x.diffuseRoughnessMap,ie=Me&&!!x.iridescenceMap,de=Me&&!!x.iridescenceThicknessMap,ve=hn&&!!x.sheenColorMap,ee=hn&&!!x.sheenRoughnessMap,te=!!x.specularMap,me=!!x.specularColorMap,k=!!x.specularIntensityMap,ne=Xe&&!!x.transmissionMap,Q=Xe&&!!x.thicknessMap,ge=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Oe=!!x.alphaHash,it=!!x.extensions,ce=vs;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ge=rt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,nt={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:Y,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:zt,batchingColor:zt&&L._colorsTexture!==null,instancing:qe,instancingColor:qe&&L.instanceColor!==null,instancingMorph:qe&&L.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:ut,envMap:gt,envMapMode:gt&&Z.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ge.length-1:null,envMapSize:rt?Ge[0].width:null,aoMap:Yt,lightMap:Nt,bumpMap:ii,normalMap:Xt,displacementMap:ds,emissiveMap:vn,normalMapObjectSpace:Xt&&x.normalMapType===Cm,normalMapTangentSpace:Xt&&x.normalMapType===ll,packedNormalMap:Xt&&x.normalMapType===ll&&Kb(x.normalMap.format),metalnessMap:Ii,roughnessMap:Li,anisotropy:ki,anisotropyMap:je,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:zi,diffuseRoughnessMap:ae,dispersion:Bt,retroreflection:Gt,iridescence:Me,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:hn,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:te,specularColorMap:me,specularIntensityMap:k,transmission:Xe,transmissionMap:ne,thicknessMap:Q,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Do&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Oe,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:Yt&&d(x.aoMap.channel),lightMapUv:Nt&&d(x.lightMap.channel),bumpMapUv:ii&&d(x.bumpMap.channel),normalMapUv:Xt&&d(x.normalMap.channel),displacementMapUv:ds&&d(x.displacementMap.channel),emissiveMapUv:vn&&d(x.emissiveMap.channel),metalnessMapUv:Ii&&d(x.metalnessMap.channel),roughnessMapUv:Li&&d(x.roughnessMap.channel),anisotropyMapUv:je&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:k&&d(x.specularIntensityMap.channel),transmissionMapUv:ne&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Xt||ki),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ue||ue),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:vn&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kt,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)b.push(z),b.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(g(b,x),p(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function p(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let b=u[x.type],z;if(b){let C=bs[b];z=Vm.clone(C.uniforms)}else z=x.uniforms;return z}function w(x,b){let z=h.get(b);return z!==void 0?++z.usedTimes:(z=new $b(n,b,x,s),l.push(z),h.set(b,z)),z}function S(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:T}}function jb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function l0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function c0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,y,g,p){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},n[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=m,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=g,M.group=p),e++,M}function c(u,d,m,y,g,p,M){M.reversedDepth===!0&&(g=-g);let w=a(u,d,m,y,g,p);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function l(u,d,m,y,g,p){let M=a(u,d,m,y,g,p);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Qb),i.length>1&&i.sort(d||l0),s.length>1&&s.sort(d||l0)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function e2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new c0,n.set(i,[o])):s>=r.length?(o=new c0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function t2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function n2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var i2=0;function s2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r2(n){let e=new t2,t=n2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new et,o=new et;function a(l){let h=0,f=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,M=0,w=0,S=0,E=0,T=0,x=0,b=0,z=0,C=0;l.sort(s2);for(let D=0,O=l.length;D<O;D++){let P=l[D],W=P.color,K=P.intensity,Z=P.distance,re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===pr?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*K,f+=W.g*K,u+=W.b*K;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],K);C++}else if(P.isSunLight){let I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=re;let se=B.getViewportCount();for(let Ee=0;Ee<se;Ee++)i.sunShadowMatrix[y+Ee]=B.getMatrix(Ee),i.sunShadowCascade[y+Ee]=B._cascadeData[Ee];y+=se,m++}i.sun[d]=I,d++}else if(P.isDirectionalLight){let I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=re,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=I,g++}else if(P.isSpotLight){let I=e.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(W).multiplyScalar(K),I.distance=Z,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[M]=I;let B=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[M]=B.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[M]=q,i.spotShadowMap[M]=re,x++}M++}else if(P.isRectAreaLight){let I=e.get(P);I.color.copy(W).multiplyScalar(K),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=I,w++}else if(P.isPointLight){let I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){let B=P.shadow,q=t.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=re,i.pointShadowMatrix[p]=P.shadow.matrix,T++}i.point[p]=I,p++}else if(P.isHemisphereLight){let I=e.get(P);I.skyColor.copy(P.color).multiplyScalar(K),I.groundColor.copy(P.groundColor).multiplyScalar(K),i.hemi[S]=I,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==M||L.rectAreaLength!==w||L.hemiLength!==S||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=C,L.sunLength=d,L.directionalLength=g,L.pointLength=p,L.spotLength=M,L.rectAreaLength=w,L.hemiLength=S,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=C,i.version=i2++)}function c(l,h){let f=0,u=0,d=0,m=0,y=0,g=0,p=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let S=l[M];if(S.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(S.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function h0(n){let e=new r2(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function o2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new h0(n),e.set(s,[a])):r>=o.length?(a=new h0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`,c2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],h2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],u0=new et,cl=new F,Gf=new F;function u2(n,e,t){let i=new hr,s=new $e,r=new $e,o=new Tt,a=new Ic,c=new Lc,l={},h=t.maxTextureSize,f={[ys]:rn,[rn]:ys,[Kt]:Kt},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:a2,fragmentShader:l2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let p=this.type;this.render=function(T,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===rm&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let z=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ur),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=T.length;P<W;P++){let K=T[P],Z=K.shadow;if(Z===void 0){He("WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let re=Z.getFrameExtents();s.multiply(re),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,Z.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=I,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===No){if(K.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new yi(s.x,s.y,{format:pr,type:is,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),Z.map.texture.name=K.name+".shadowMap",Z.map.depthTexture=new Fs(s.x,s.y,bi),Z.map.depthTexture.name=K.name+".shadowMapDepth",Z.map.depthTexture.format=Ds,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=wn,Z.map.depthTexture.magFilter=wn}else K.isPointLight?(Z.map=new ul(s.x),Z.map.depthTexture=new Ya(s.x,ns)):(Z.map=new yi(s.x,s.y),Z.map.depthTexture=new Fs(s.x,s.y,ns)),Z.map.depthTexture.name=K.name+".shadowMap",Z.map.depthTexture.format=Ds,this.type===Dr?(Z.map.depthTexture.compareFunction=I?Sf:Mf,Z.map.depthTexture.minFilter=Jn,Z.map.depthTexture.magFilter=Jn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=wn,Z.map.depthTexture.magFilter=wn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let B=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();K.isPointLight!==!0&&Z.updateMatrices(K,b);let q=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let se=0;se<B;se++){let Ee=Z.getCamera(se);if(K.isPointLight){let Y=Z.camera,oe=Z.matrix,be=K.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),cl.setFromMatrixPosition(K.matrixWorld),Y.position.copy(cl),Gf.copy(Y.position),Gf.add(c2[se]),Y.up.copy(h2[se]),Y.lookAt(Gf),Y.updateMatrixWorld(),oe.makeTranslation(-cl.x,-cl.y,-cl.z),u0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(u0,Y.coordinateSystem,Y.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,se),n.clear();else{se===0&&(n.setRenderTarget(Z.map),n.clear());let Y=Z.getViewport(se);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}i=Z.getFrustum(se),S(x,b,Ee,K,q,this.type)}Z.isPointLightShadow!==!0&&this.type===No&&M(Z,b),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(z,C,L)};function M(T,x){let b=e.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new yi(s.x,s.y,{format:pr,type:is}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,d,y,null)}function w(T,x,b,z){let C=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=C.uuid,O=x.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let W=P[O];W===void 0&&(W=C.clone(),P[O]=W,x.addEventListener("dispose",E)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,z===No?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=b}return C}function S(T,x,b,z,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===No)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=e.update(T),W=T.material;if(Array.isArray(W)){let K=P.groups;for(let Z=0,re=K.length;Z<re;Z++){let I=K[Z],B=W[I.materialIndex];if(B&&B.visible){let q=w(T,B,z,L);T.onBeforeShadow(n,T,x,b,P,q,I),n.renderBufferDirect(b,null,P,q,T,I),T.onAfterShadow(n,T,x,b,P,q,I)}}}else if(W.visible){let K=w(T,W,z,L);T.onBeforeShadow(n,T,x,b,P,K,null),n.renderBufferDirect(b,null,P,K,T,null),T.onAfterShadow(n,T,x,b,P,K,null)}}let O=T.children;for(let P=0,W=O.length;P<W;P++)S(O[P],x,b,z,C,L)}function E(T){T.target.removeEventListener("dispose",E);for(let b in l){let z=l[b],C=T.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function f2(n,e){function t(){let k=!1,ne=new Tt,Q=null,ge=new Tt(0,0,0,0);return{setMask:function(ue){Q!==ue&&!k&&(n.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){k=ue},setClear:function(ue,pe,Oe,it,ce){ce===!0&&(ue*=it,pe*=it,Oe*=it),ne.set(ue,pe,Oe,it),ge.equals(ne)===!1&&(n.clearColor(ue,pe,Oe,it),ge.copy(ne))},reset:function(){k=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let k=!1,ne=!1,Q=null,ge=null,ue=null;return{setReversed:function(pe){if(ne!==pe){let Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ne=pe;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return ne},setTest:function(pe){pe?Se(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(pe){Q!==pe&&!k&&(n.depthMask(pe),Q=pe)},setFunc:function(pe){if(ne&&(pe=Om[pe]),ge!==pe){switch(pe){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case bc:n.depthFunc(n.GREATER);break;case Mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=pe}},setLocked:function(pe){k=pe},setClear:function(pe){ue!==pe&&(ue=pe,ne&&(pe=1-pe),n.clearDepth(pe))},reset:function(){k=!1,Q=null,ge=null,ue=null,ne=!1}}}function s(){let k=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Oe=null,it=null,ce=null;return{setTest:function(Ge){k||(Ge?Se(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!k&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,nt,we){(Q!==Ge||ge!==nt||ue!==we)&&(n.stencilFunc(Ge,nt,we),Q=Ge,ge=nt,ue=we)},setOp:function(Ge,nt,we){(pe!==Ge||Oe!==nt||it!==we)&&(n.stencilOp(Ge,nt,we),pe=Ge,Oe=nt,it=we)},setLocked:function(Ge){k=Ge},setClear:function(Ge){ce!==Ge&&(n.clearStencil(Ge),ce=Ge)},reset:function(){k=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Oe=null,it=null,ce=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],y=null,g=!1,p=null,M=null,w=null,S=null,E=null,T=null,x=null,b=new Be(0,0,0),z=0,C=!1,L=null,D=null,O=null,P=null,W=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(I)[1]),Z=re>=1):I.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),Z=re>=2);let B=null,q={},se=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),Y=new Tt().fromArray(se),oe=new Tt().fromArray(Ee);function be(k,ne,Q,ge){let ue=new Uint8Array(4),pe=n.createTexture();n.bindTexture(k,pe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Q;Oe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ne+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return pe}let Ce={};Ce[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc(_o),ii(!1),Xt(sf),Se(n.CULL_FACE),Yt(Ur);function Se(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function qe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function zt(k,ne){return u[k]!==ne?(n.bindFramebuffer(k,ne),u[k]=ne,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(k,ne){let Q=m,ge=!1;if(k){Q=d.get(ne),Q===void 0&&(Q=[],d.set(ne,Q));let ue=k.textures;if(Q.length!==ue.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Oe=ue.length;pe<Oe;pe++)Q[pe]=n.COLOR_ATTACHMENT0+pe;Q.length=ue.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function ut(k){return y!==k?(n.useProgram(k),y=k,!0):!1}let gt={[Fr]:n.FUNC_ADD,[am]:n.FUNC_SUBTRACT,[lm]:n.FUNC_REVERSE_SUBTRACT};gt[cm]=n.MIN,gt[hm]=n.MAX;let rt={[um]:n.ZERO,[fm]:n.ONE,[dm]:n.SRC_COLOR,[af]:n.SRC_ALPHA,[vm]:n.SRC_ALPHA_SATURATE,[xm]:n.DST_COLOR,[mm]:n.DST_ALPHA,[pm]:n.ONE_MINUS_SRC_COLOR,[lf]:n.ONE_MINUS_SRC_ALPHA,[ym]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[_m]:n.CONSTANT_COLOR,[bm]:n.ONE_MINUS_CONSTANT_COLOR,[Mm]:n.CONSTANT_ALPHA,[Sm]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(k,ne,Q,ge,ue,pe,Oe,it,ce,Ge){if(k===Ur){g===!0&&(qe(n.BLEND),g=!1);return}if(g===!1&&(Se(n.BLEND),g=!0),k!==om){if(k!==p||Ge!==C){if((M!==Fr||E!==Fr)&&(n.blendEquation(n.FUNC_ADD),M=Fr,E=Fr),Ge)switch(k){case Do:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",k);break}else switch(k){case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",k);break}w=null,S=null,T=null,x=null,b.set(0,0,0),z=0,p=k,C=Ge}return}ue=ue||ne,pe=pe||Q,Oe=Oe||ge,(ne!==M||ue!==E)&&(n.blendEquationSeparate(gt[ne],gt[ue]),M=ne,E=ue),(Q!==w||ge!==S||pe!==T||Oe!==x)&&(n.blendFuncSeparate(rt[Q],rt[ge],rt[pe],rt[Oe]),w=Q,S=ge,T=pe,x=Oe),(it.equals(b)===!1||ce!==z)&&(n.blendColor(it.r,it.g,it.b,ce),b.copy(it),z=ce),p=k,C=!1}function Nt(k,ne){k.side===Kt?qe(n.CULL_FACE):Se(n.CULL_FACE);let Q=k.side===rn;ne&&(Q=!Q),ii(Q),k.blending===Do&&k.transparent===!1?Yt(Ur):Yt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ge=k.stencilWrite;a.setTest(ge),ge&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),vn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ii(k){L!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),L=k)}function Xt(k){k!==im?(Se(n.CULL_FACE),k!==D&&(k===sf?n.cullFace(n.BACK):k===sm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),D=k}function ds(k){k!==O&&(Z&&n.lineWidth(k),O=k)}function vn(k,ne,Q){k?(Se(n.POLYGON_OFFSET_FILL),(P!==ne||W!==Q)&&(P=ne,W=Q,o.getReversed()&&(ne=-ne,Q=-Q),n.polygonOffset(ne,Q))):qe(n.POLYGON_OFFSET_FILL)}function Ii(k){k?Se(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Li(k){k===void 0&&(k=n.TEXTURE0+K-1),B!==k&&(n.activeTexture(k),B=k)}function ki(k,ne,Q){Q===void 0&&(B===null?Q=n.TEXTURE0+K-1:Q=B);let ge=q[Q];ge===void 0&&(ge={type:void 0,texture:void 0},q[Q]=ge),(ge.type!==k||ge.texture!==ne)&&(B!==Q&&(n.activeTexture(Q),B=Q),n.bindTexture(k,ne||Ce[k]),ge.type=k,ge.texture=ne)}function U(){let k=q[B];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function zi(){try{n.compressedTexImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Bt(){try{n.compressedTexImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Gt(){try{n.texSubImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Me(){try{n.texSubImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function je(){try{n.texStorage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function R(){try{n.texStorage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function v(){try{n.texImage2D(...arguments)}catch(k){Ze("WebGLState:",k)}}function V(){try{n.texImage3D(...arguments)}catch(k){Ze("WebGLState:",k)}}function ae(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function ie(k,ne){f[k]!==ne&&(n.pixelStorei(k,ne),f[k]=ne)}function de(k){Y.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function ve(k){oe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),oe.copy(k))}function ee(k,ne){let Q=l.get(ne);Q===void 0&&(Q=new WeakMap,l.set(ne,Q));let ge=Q.get(k);ge===void 0&&(ge=n.getUniformBlockIndex(ne,k.name),n.uniformBlockBinding(ne,ge,ge),Q.set(k,ge))}function te(k,ne,Q){let ue=l.get(ne).get(k);c[ue]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Q),c[ue]=Q)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,q={},u={},c={},d=new WeakMap,m=[],y=null,g=!1,p=null,M=null,w=null,S=null,E=null,T=null,x=null,b=new Be(0,0,0),z=0,C=!1,L=null,D=null,O=null,P=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:qe,bindFramebuffer:zt,drawBuffers:Ue,useProgram:ut,setBlending:Yt,setMaterial:Nt,setFlipSided:ii,setCullFace:Xt,setLineWidth:ds,setPolygonOffset:vn,setScissorTest:Ii,activeTexture:Li,bindTexture:ki,unbindTexture:U,compressedTexImage2D:zi,compressedTexImage3D:Bt,texImage2D:v,texImage3D:V,pixelStorei:ie,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:je,texStorage3D:R,texSubImage2D:Gt,texSubImage3D:Me,compressedTexSubImage2D:hn,compressedTexSubImage3D:Xe,scissor:de,viewport:ve,reset:me}}function d2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return g?new OffscreenCanvas(R,v):Da("canvas")}function M(R,v,V){let ae=1,ie=je(R);if((ie.width>V||ie.height>V)&&(ae=V/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(ae*ie.width),ve=Math.floor(ae*ie.height);u===void 0&&(u=p(de,ve));let ee=v?p(de,ve):u;return ee.width=de,ee.height=ve,ee.getContext("2d").drawImage(R,0,0,de,ve),He("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ve+")."),ee}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function w(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,v,V,ae,ie,de=!1){if(R!==null){if(n[R]!==void 0)return n[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===n.RED&&(V===n.FLOAT&&(ee=n.R32F),V===n.HALF_FLOAT&&(ee=n.R16F),V===n.UNSIGNED_BYTE&&(ee=n.R8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),V===n.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.R8UI),V===n.UNSIGNED_SHORT&&(ee=n.R16UI),V===n.UNSIGNED_INT&&(ee=n.R32UI),V===n.BYTE&&(ee=n.R8I),V===n.SHORT&&(ee=n.R16I),V===n.INT&&(ee=n.R32I)),v===n.RG&&(V===n.FLOAT&&(ee=n.RG32F),V===n.HALF_FLOAT&&(ee=n.RG16F),V===n.UNSIGNED_BYTE&&(ee=n.RG8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),V===n.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RG8UI),V===n.UNSIGNED_SHORT&&(ee=n.RG16UI),V===n.UNSIGNED_INT&&(ee=n.RG32UI),V===n.BYTE&&(ee=n.RG8I),V===n.SHORT&&(ee=n.RG16I),V===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),V===n.UNSIGNED_INT&&(ee=n.RGB32UI),V===n.BYTE&&(ee=n.RGB8I),V===n.SHORT&&(ee=n.RGB16I),V===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),V===n.UNSIGNED_INT&&(ee=n.RGBA32UI),V===n.BYTE&&(ee=n.RGBA8I),V===n.SHORT&&(ee=n.RGBA16I),V===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),V===n.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){let te=de?Na:lt.getTransfer(ie);V===n.FLOAT&&(ee=n.RGBA32F),V===n.HALF_FLOAT&&(ee=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ee=te===bt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),V===n.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(R,v){let V;return R?v===null||v===ns||v===Br?V=n.DEPTH24_STENCIL8:v===bi?V=n.DEPTH32F_STENCIL8:v===Fo&&(V=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ns||v===Br?V=n.DEPTH_COMPONENT24:v===bi?V=n.DEPTH_COMPONENT32F:v===Fo&&(V=n.DEPTH_COMPONENT16),V}function b(R,v){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Jn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function z(R){let v=new WeakRef(R);i.get(R).__ref=v,m.add(v),y.register(R,v,v)}function C(R){let v=i.get(R).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function L(R){O(R.target)}function D(R){P(R.target)}function O(R){R.removeEventListener("dispose",L),C(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",D),C(R),re(R)}function W(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):O(v))}m.clear(),f.clear()}function K(R){let v=i.get(R);if(v.__webglInit===void 0)return;let V=R.source,ae=d.get(V);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&Z(R),Object.keys(ae).length===0&&d.delete(V)}i.remove(R)}function Z(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let V=R.source,ae=d.get(V);delete ae[v.__cacheKey],o.memory.textures--}function re(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&O(V),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let de=0;de<v.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(v.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=R.textures;for(let ie=0,de=ae.length;ie<de;ie++){let ve=i.get(ae[ie]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(R)}let I=0;function B(){I=0}function q(){return I}function se(R){I=R}function Ee(){let R=I;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function Y(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function oe(R,v){let V=i.get(R);if(R.isVideoTexture&&hn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ae=R.image;if(ae===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(V,R,v);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function be(R,v){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Nt(V,R,v);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function Ce(R,v){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Nt(V,R,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function Se(R,v){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ii(V,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let qe={[Fi]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[Sc]:n.MIRRORED_REPEAT},zt={[wn]:n.NEAREST,[Em]:n.NEAREST_MIPMAP_NEAREST,[tl]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},Ue={[Im]:n.NEVER,[wf]:n.ALWAYS,[Lm]:n.LESS,[Mf]:n.LEQUAL,[km]:n.EQUAL,[Sf]:n.GEQUAL,[zm]:n.GREATER,[Nm]:n.NOTEQUAL};function ut(R,v){if(v.type===bi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Jn||v.magFilter===Zc||v.magFilter===tl||v.magFilter===ts||v.minFilter===Jn||v.minFilter===Zc||v.minFilter===tl||v.minFilter===ts)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,qe[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,qe[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,qe[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,zt[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,zt[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wn||v.minFilter!==tl&&v.minFilter!==ts||v.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function gt(R,v){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",L),z(v));let ae=v.source,ie=d.get(ae);ie===void 0&&(ie={},d.set(ae,ie));let de=Y(v);if(de!==R.__cacheKey){ie[de]===void 0&&(ie[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[de].usedTimes++;let ve=ie[R.__cacheKey];ve!==void 0&&(ie[R.__cacheKey].usedTimes--,ve.usedTimes===0&&Z(v)),R.__cacheKey=de,R.__webglTexture=ie[de].texture}return V}function rt(R,v,V){return Math.floor(Math.floor(R/V)/v)}function Yt(R,v,V,ae){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,ae,v.data);else{de.sort((k,ne)=>k.start-ne.start);let ve=0;for(let k=1;k<de.length;k++){let ne=de[ve],Q=de[k],ge=ne.start+ne.count,ue=rt(Q.start,v.width,4),pe=rt(ne.start,v.width,4);Q.start<=ge+1&&ue===pe&&rt(Q.start+Q.count-1,v.width,4)===ue?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++ve,de[ve]=Q)}de.length=ve+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let k=0,ne=de.length;k<ne;k++){let Q=de[k],ge=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),pe=ge%v.width,Oe=Math.floor(ge/v.width),it=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,pe,Oe,it,ce,V,ae,v.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Nt(R,v,V){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=gt(R,v),de=v.source;t.bindTexture(ae,R.__webglTexture,n.TEXTURE0+V);let ve=i.get(de);if(de.version!==ve.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ce=lt.getPrimaries(lt.workingColorSpace),Ge=v.colorSpace===Gs?null:lt.getPrimaries(v.colorSpace),nt=v.colorSpace===Gs||ce===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let te=M(v.image,!1,s.maxTextureSize);te=Xe(v,te);let me=r.convert(v.format,v.colorSpace),k=r.convert(v.type),ne=T(v.internalFormat,me,k,v.normalized,v.colorSpace,v.isVideoTexture);ut(ae,v);let Q,ge=v.mipmaps,ue=v.isVideoTexture!==!0,pe=ve.__version===void 0||ie===!0,Oe=de.dataReady,it=b(v,te);if(v.isDepthTexture)ne=x(v.format===Bs,v.type),pe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,k,null));else if(v.isDataTexture)if(ge.length>0){ue&&pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,k,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,k,Q.data);v.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,te.width,te.height),Oe&&Yt(v,te,me,k)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,k,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,ge[0].width,ge[0].height,te.depth);for(let ce=0,Ge=ge.length;ce<Ge;ce++)if(Q=ge[ce],v.format!==Bi)if(me!==null)if(ue){if(Oe)if(v.layerUpdates.size>0){let nt=zf(Q.width,Q.height,v.format,v.type);for(let we of v.layerUpdates){let wt=Q.data.subarray(we*nt/Q.data.BYTES_PER_ELEMENT,(we+1)*nt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,we,Q.width,Q.height,1,me,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,k,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,me,k,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(n.TEXTURE_2D,it,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],v.format!==Bi?me!==null?ue?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,Q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,k,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,k,Q.data)}else if(v.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,te.width,te.height,te.depth),Oe)if(v.layerUpdates.size>0){let ce=zf(te.width,te.height,v.format,v.type);for(let Ge of v.layerUpdates){let nt=te.data.subarray(Ge*ce/te.data.BYTES_PER_ELEMENT,(Ge+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,te.width,te.height,1,me,k,nt)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,k,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,me,k,te.data);else if(v.isData3DTexture)ue?(pe&&t.texStorage3D(n.TEXTURE_3D,it,ne,te.width,te.height,te.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,k,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,me,k,te.data);else if(v.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(n.TEXTURE_2D,it,ne,te.width,te.height);else{let ce=te.width,Ge=te.height;for(let nt=0;nt<it;nt++)t.texImage2D(n.TEXTURE_2D,nt,ne,ce,Ge,0,me,k,null),ce>>=1,Ge>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),f.add(v),ce.onpaint=Ge=>{let nt=Ge.changedElements;for(let we of f)nt.includes(we.image)&&(we.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let nt=n.RGBA,we=n.RGBA,wt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,we,wt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&pe){let ce=je(ge[0]);t.texStorage2D(n.TEXTURE_2D,it,ne,ce.width,ce.height)}for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,k,Q):t.texImage2D(n.TEXTURE_2D,ce,ne,me,k,Q);v.generateMipmaps=!1}else if(ue){if(pe){let ce=je(te);t.texStorage2D(n.TEXTURE_2D,it,ne,ce.width,ce.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,k,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,me,k,te);w(v)&&v.mipmapsAutoUpdate===!0&&S(ae),ve.__version=de.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ii(R,v,V){if(v.image.length!==6)return;let ae=gt(R,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let de=i.get(ie);if(ie.version!==de.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let ve=lt.getPrimaries(lt.workingColorSpace),ee=v.colorSpace===Gs?null:lt.getPrimaries(v.colorSpace),te=v.colorSpace===Gs||ve===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,k=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let we=0;we<6;we++)!me&&!k?ne[we]=M(v.image[we],!0,s.maxCubemapSize):ne[we]=k?v.image[we].image:v.image[we],ne[we]=Xe(v,ne[we]);let Q=ne[0],ge=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),pe=T(v.internalFormat,ge,ue,v.normalized,v.colorSpace),Oe=v.isVideoTexture!==!0,it=de.__version===void 0||ae===!0,ce=ie.dataReady,Ge=b(v,Q);ut(n.TEXTURE_CUBE_MAP,v);let nt;if(v.isDepthTexture){if(pe=x(v.format===Bs,v.type),it)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,Q.width,Q.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,Q.width,Q.height,0,ge,ue,null)}else if(me){Oe&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,Q.width,Q.height);for(let we=0;we<6;we++){nt=ne[we].mipmaps;for(let wt=0;wt<nt.length;wt++){let _n=nt[wt];v.format!==Bi?ge!==null?Oe?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt,0,0,_n.width,_n.height,ge,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt,pe,_n.width,_n.height,0,_n.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt,0,0,_n.width,_n.height,ge,ue,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt,pe,_n.width,_n.height,0,ge,ue,_n.data)}}}else{if(nt=v.mipmaps,Oe&&it){nt.length>0&&Ge++;let we=je(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,we.width,we.height)}for(let we=0;we<6;we++)if(k){Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ne[we].width,ne[we].height,ge,ue,ne[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,ne[we].width,ne[we].height,0,ge,ue,ne[we].data);for(let wt=0;wt<nt.length;wt++){let nr=nt[wt].image[we].image;Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt+1,0,0,nr.width,nr.height,ge,ue,nr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt+1,pe,nr.width,nr.height,0,ge,ue,nr.data)}}else{Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ge,ue,ne[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,ge,ue,ne[we]);for(let wt=0;wt<nt.length;wt++){let _n=nt[wt];Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt+1,0,0,ge,ue,_n.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,wt+1,pe,ge,ue,_n.image[we])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=ie.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Xt(R,v,V,ae,ie,de){let ve=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),te=T(V.internalFormat,ve,ee,V.normalized,V.colorSpace),me=i.get(v),k=i.get(V);if(k.__renderTarget=v,!me.__hasExternalTextures){let ne=Math.max(1,v.width>>de),Q=Math.max(1,v.height>>de);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,ne,Q,v.depth,0,ve,ee,null):t.texImage2D(ie,de,te,ne,Q,0,ve,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,k.__webglTexture,0,Gt(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,k.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ds(R,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,de=x(v.stencilBuffer,ie),ve=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(v),de,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(v),de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,R)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let de=ae[ie],ve=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=T(de.internalFormat,ve,ee,de.normalized,de.colorSpace);Me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(v),te,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(v),te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vn(R,v,V){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let de=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),ae?Se(v.depthTexture,0):oe(v.depthTexture,0);let ve=ie.__webglTexture,ee=Gt(v),te=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,me=v.depthTexture.format===Bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ds)Me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else if(v.depthTexture.format===Bs)Me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ii(R){let v=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)vn(v.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?vn(v.__webglFramebuffer[0],R,0):vn(v.__webglFramebuffer,R,0);else if(V){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),ds(v.__webglDepthbuffer[ae],R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ds(v.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(R,v,V){let ae=i.get(R);v!==void 0&&Xt(ae.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ii(R)}function ki(R){let v=R.texture,V=i.get(R),ae=i.get(v);R.addEventListener("dispose",D),z(R);let ie=R.textures,de=R.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,o.memory.textures++),de){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let te=0;te<v.mipmaps.length;te++)V.__webglFramebuffer[ee][te]=n.createFramebuffer()}else V.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)V.__webglFramebuffer[ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ee=0,te=ie.length;ee<te;ee++){let me=i.get(ie[ee]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Me(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];V.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let me=r.convert(te.format,te.colorSpace),k=r.convert(te.type),ne=T(te.internalFormat,me,k,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Q=Gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ne,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ds(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ut(n.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Xt(V.__webglFramebuffer[ee][te],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Xt(V.__webglFramebuffer[ee],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,te=ie.length;ee<te;ee++){let me=ie[ee],k=i.get(me),ne=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,k.__webglTexture),ut(ne,me),Xt(V.__webglFramebuffer,R,me,n.COLOR_ATTACHMENT0+ee,ne,0),w(me)&&S(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),ut(ee,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)Xt(V.__webglFramebuffer[te],R,v,n.COLOR_ATTACHMENT0,ee,te);else Xt(V.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,ee,0);w(v)?S(ee):v.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ii(R)}function U(R){let v=R.textures;for(let V=0,ae=v.length;V<ae;V++){let ie=v[V];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let de=E(R),ve=i.get(ie).__webglTexture;t.bindTexture(de,ve),S(de),t.unbindTexture()}}}let zi=[];function Bt(R){if(R.samples>0){if(Me(R)===!1){let v=R.textures,V=R.width,ae=R.height,ie=n.COLOR_BUFFER_BIT,de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(R),ee=v.length>1;if(ee)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<v.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let k=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,ie,n.NEAREST),c===!0&&(zi.length=0,zi.push(n.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zi.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let k=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Gt(R){return Math.min(s.maxSamples,R.samples)}function Me(R){let v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function hn(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Xe(R,v){let V=R.colorSpace,ae=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==za&&V!==Gs&&(lt.getTransfer(V)===bt?(ae!==Bi||ie!==ai)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",V)),v}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=se,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=Li,this.setupRenderTarget=ki,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Ii,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Me,this.dispose=W}function p2(n,e){function t(i,s=Gs){let r,o=lt.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return n.BYTE;if(i===xf)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===is)return n.HALF_FLOAT;if(i===_f)return n.ALPHA;if(i===bf)return n.RGB;if(i===Bi)return n.RGBA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===pr)return n.RG;if(i===th)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===nl||i===il||i===sl||i===rl)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===lh||i===ch||i===hh||i===uh||i===ol||i===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===lh)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return r.COMPRESSED_R11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ol)return r.COMPRESSED_RG11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===Rh||i===Ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Eh)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ih||i===al||i===Lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tn({vertexShader:m2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new $f,p={},M=t.getContextAttributes(),w=null,S=null,E=[],T=[],x=new $e,b=null,z=null,C=new Kn;C.viewport=new Tt;let L=new Kn;L.viewport=new Tt;let D=[C,L],O=new Wc,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=E[Y];return oe===void 0&&(oe=new To,E[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=E[Y];return oe===void 0&&(oe=new To,E[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=E[Y];return oe===void 0&&(oe=new To,E[Y]=oe),oe.getHandSpace()};function K(Y){let oe=T.indexOf(Y.inputSource);if(oe===-1)return;let be=E[oe];be!==void 0&&(be.update(Y.inputSource,Y.frame,l||o),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",re);for(let Y=0;Y<E.length;Y++){let oe=T[Y];oe!==null&&(T[Y]=null,E[Y].disconnect(oe))}P=null,W=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(w),d=null,u=null,f=null,s=null,S=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),z!==null){let Y=z.camera;Y.fov=z.fov,Y.zoom=z.zoom,Y.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ce=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?Bs:Ds,Ce=M.stencil?Br:ns);let qe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new yi(u.textureWidth,u.textureHeight,{format:Bi,type:ai,depthTexture:new Fs(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new yi(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(Y){for(let oe=0;oe<Y.removed.length;oe++){let be=Y.removed[oe],Ce=T.indexOf(be);Ce>=0&&(T[Ce]=null,E[Ce].disconnect(be))}for(let oe=0;oe<Y.added.length;oe++){let be=Y.added[oe],Ce=T.indexOf(be);if(Ce===-1){for(let qe=0;qe<E.length;qe++)if(qe>=T.length){T.push(be),Ce=qe;break}else if(T[qe]===null){T[qe]=be,Ce=qe;break}if(Ce===-1)break}let Se=E[Ce];Se&&Se.connect(be)}}function I(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),O.near=L.near=C.near=oe,O.far=L.far=C.far=be,(P!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,W=O.far),O.layers.mask=Y.layers.mask|6,C.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let Ce=Y.parent,Se=O.cameras;I(O,Ce);for(let qe=0;qe<Se.length;qe++)I(Se[qe],Ce);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&Y.isPerspectiveCamera&&(z={camera:Y,fov:Y.fov,zoom:Y.zoom}),B(Y,O,Ce)};function B(Y,oe,be){be===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=So*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function se(Y,oe){if(h=oe.getViewerPose(l||o),m=oe,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ce=!1;be.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let Ue=0;Ue<be.length;Ue++){let ut=be[Ue],gt=null;if(d!==null)gt=d.getViewport(ut);else{let Yt=f.getViewSubImage(u,ut);gt=Yt.viewport,Ue===0&&(e.setRenderTargetTextures(S,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(S))}let rt=D[Ue];rt===void 0&&(rt=new Kn,rt.layers.enable(Ue),rt.viewport=new Tt,D[Ue]=rt),rt.matrix.fromArray(ut.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ut.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(gt.x,gt.y,gt.width,gt.height),Ue===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(rt)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Ue=f.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Ue=0;Ue<be.length;Ue++){let ut=be[Ue].camera;if(ut){let gt=p[ut];gt||(gt=new $a,p[ut]=gt);let rt=f.getCameraImage(ut);gt.sourceTexture=rt}}}}for(let be=0;be<E.length;be++){let Ce=T[be],Se=E[be];Ce!==null&&Se!==void 0&&Se.update(Ce,oe,l||o)}q&&q(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Ee=new f0;Ee.setAnimationLoop(se),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},x2=new et,M0=new Je;M0.set(-1,0,0,0,1,0,0,0,1);function y2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,If(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,S=M.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(M0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v2(n,e,t,i){let s={},r={};function o(M,w){let S=w.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,w){let S=s[M.id];S===void 0&&(m(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(M,E);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let w=n.createBuffer(),S=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],S=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let z=0,C=b.length;z<C;z++)h(b[z],T,z,E);else h(b,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,w,S,E){if(u(M,w,S,E)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let z=0;z<x.length;z++){let C=x[z],L=y(C,!0);f(C,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function f(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function u(M,w,S,E){let T=M.value,x=w+"_"+S;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],z=!1;for(let C=0;C<T.length;C++)d(T[C],b,C)===!0&&(z=!0);return z}return d(T,E,x)}function d(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{let E=w[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let w=M.uniforms,S=0,E=16;for(let x=0,b=w.length;x<b;x++){let z=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,L=z.length;C<L;C++){let D=z[C],O=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(w[x])||Array.isArray(D.value),W=S;for(let Z=0,re=O.length;Z<re;Z++){let I=O[Z],B=y(I,P),q=S%E,se=q%B.boundary,Ee=q+se;S+=se,Ee!==0&&E-Ee<B.storage&&(S+=E-Ee),Z===0&&(W=S),S+=B.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((S-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let T=S%E;return T>0&&(S+=E-T),M.__size=S,M.__cache={},this}function y(M,w){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):He("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let w=M.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function b2(){return _s===null&&(_s=new Po(_2,16,16,pr,is),_s.name="DFG_LUT",_s.minFilter=Jn,_s.magFilter=Jn,_s.wrapS=ms,_s.wrapT=ms,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Uh=class{constructor(e={}){let{canvas:t=Dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=d,g=new Set([nh,th,eh]),p=new Set([ai,ns,Fo,Br,Jc,jc]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],b=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,D=null,O=null,P=null,W=null;this._outputColorSpace=Sn;let K=0,Z=0,re=null,I=-1,B=null,q=new Tt,se=new Tt,Ee=null,Y=new Be(0),oe=0,be=t.width,Ce=t.height,Se=1,qe=null,zt=null,Ue=new Tt(0,0,be,Ce),ut=new Tt(0,0,be,Ce),gt=!1,rt=new hr,Yt=new Rc,Nt=!1,ii=!1,Xt=new et,ds=new F,vn=new Tt,Ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function ki(){return re===null?Se:1}let U=i;function zi(_,N){return t.getContext(_,N)}let Bt,Gt,Me,hn,Xe,je,R,v,V,ae,ie,de,ve,ee,te,me,k,ne,Q,ge,ue,pe,Oe;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){let N="webgl2";if(U=zi(N,_),U===null)throw zi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(_){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ze("WebGLRenderer: "+_.message),_}function it(){Bt=new L_(U),Bt.init(),ue=new p2(U,Bt),Gt=new b_(U,Bt,e,ue),Me=new f2(U,Bt),Gt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),W=U.createFramebuffer(),hn=new N_(U),Xe=new jb,je=new d2(U,Bt,Me,Xe,Gt,ue,hn),R=new I_(C),v=new U1(U),pe=new v_(U,v),V=new k_(U,v,hn,pe),ae=new U_(U,V,v,pe,hn),ne=new D_(U,Gt,je),te=new M_(Xe),ie=new Jb(C,R,Bt,Gt,pe,te),de=new y2(C,Xe),ve=new e2,ee=new o2(Bt),k=new y_(C,R,Me,ae,m,c),me=new u2(C,ae,Gt),Oe=new v2(U,hn,Gt,Me),Q=new __(U,Bt,hn),ge=new z_(U,Bt,hn),hn.programs=ie.programs,C.capabilities=Gt,C.extensions=Bt,C.properties=Xe,C.renderLists=ve,C.shadowMap=me,C.state=Me,C.info=hn}y!==ai&&(z=new O_(y,t.width,t.height,a,s,r));let ce=new Zf(C,U);this.xr=ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=Bt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Bt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(_){_!==void 0&&(Se=_,this.setSize(be,Ce,!1))},this.getSize=function(_){return _.set(be,Ce)},this.setSize=function(_,N,J=!0){if(ce.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}be=_,Ce=N,t.width=Math.floor(_*Se),t.height=Math.floor(N*Se),J===!0&&(t.style.width=_+"px",t.style.height=N+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(be*Se,Ce*Se).floor()},this.setDrawingBufferSize=function(_,N,J){be=_,Ce=N,Se=J,t.width=Math.floor(_*J),t.height=Math.floor(N*J),this.setViewport(0,0,_,N)},this.setEffects=function(_){if(y===ai){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let N=0;N<_.length;N++)if(_[N].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(q)},this.getViewport=function(_){return _.copy(Ue)},this.setViewport=function(_,N,J,G){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,N,J,G),Me.viewport(q.copy(Ue).multiplyScalar(ki()).round())},this.getScissor=function(_){return _.copy(ut)},this.setScissor=function(_,N,J,G){_.isVector4?ut.set(_.x,_.y,_.z,_.w):ut.set(_,N,J,G),Me.scissor(se.copy(ut).multiplyScalar(ki()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(_){Me.setScissorTest(gt=_)},this.setOpaqueSort=function(_){qe=_},this.setTransparentSort=function(_){zt=_},this.getClearColor=function(_){return _.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,J=!0){let G=0;if(_){let H=!1;if(re!==null){let _e=re.texture.format;H=g.has(_e)}if(H){let _e=re.texture.type,Pe=p.has(_e),xe=k.getClearColor(),Ae=k.getClearAlpha(),ze=xe.r,Qe=xe.g,ot=xe.b;Pe?(M[0]=ze,M[1]=Qe,M[2]=ot,M[3]=Ae,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=ze,w[1]=Qe,w[2]=ot,w[3]=Ae,U.clearBufferiv(U.COLOR,0,w))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),D=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),k.dispose(),ve.dispose(),ee.dispose(),je.dispose(),Xe.dispose(),R.dispose(),ae.dispose(),V.dispose(),pe.dispose(),Oe.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",up),ce.removeEventListener("sessionend",fp),wr.stop()};function Ge(_){_.preventDefault(),Ua("WebGLRenderer: Context Lost."),L=!0}function nt(){Ua("WebGLRenderer: Context Restored."),L=!1;let _=hn.autoReset,N=me.enabled,J=me.autoUpdate,G=me.needsUpdate,H=me.type;it(),hn.autoReset=_,me.enabled=N,me.autoUpdate=J,me.needsUpdate=G,me.type=H}function we(_){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function wt(_){let N=_.target;N.removeEventListener("dispose",wt),_n(N)}function _n(_){nr(_),Xe.remove(_)}function nr(_){let N=Xe.get(_).programs;N!==void 0&&(N.forEach(function(J){ie.releaseProgram(J)}),_.isShaderMaterial&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,J,G,H,_e){N===null&&(N=Ii);let Pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=Rx(_,N,J,G,H);Me.setMaterial(G,Pe);let Ae=J.index,ze=1;if(G.wireframe===!0){if(Ae=V.getWireframeAttribute(J),Ae===void 0)return;ze=2}let Qe=J.drawRange,ot=J.attributes.position,Ie=Qe.start*ze,at=(Qe.start+Qe.count)*ze;_e!==null&&(Ie=Math.max(Ie,_e.start*ze),at=Math.min(at,(_e.start+_e.count)*ze)),Ae!==null?(Ie=Math.max(Ie,0),at=Math.min(at,Ae.count)):ot!=null&&(Ie=Math.max(Ie,0),at=Math.min(at,ot.count));let nn=at-Ie;if(nn<0||nn===1/0)return;pe.setup(H,G,xe,J,Ae);let Pt,Rt=Q;if(Ae!==null&&(Pt=v.get(Ae),Rt=ge,Rt.setIndex(Pt)),H.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*ki()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(H.isLine){let Dn=G.linewidth;Dn===void 0&&(Dn=1),Me.setLineWidth(Dn*ki()),H.isLineSegments?Rt.setMode(U.LINES):H.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else H.isPoints?Rt.setMode(U.POINTS):H.isSprite&&Rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dn=H._multiDrawStarts,Le=H._multiDrawCounts,$n=H._multiDrawCount,yt=Ae?v.get(Ae).bytesPerElement:1,Tr=Xe.get(G).currentProgram.getUniforms();for(let Un=0;Un<$n;Un++)Tr.setValue(U,"_gl_DrawID",Un),Rt.render(Dn[Un]/yt,Le[Un])}else if(H.isInstancedMesh)Rt.renderInstances(Ie,nn,H.count);else if(J.isInstancedBufferGeometry){let Dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Le=Math.min(J.instanceCount,Dn);Rt.renderInstances(Ie,nn,Le)}else Rt.render(Ie,nn)};function hp(_,N,J,G){D!==null&&_.isNodeMaterial&&D.setObject(G,_),Nt===!0&&te.setState(_,J,!1),_.transparent===!0&&_.side===Kt&&_.forceSinglePass===!1?(_.side=rn,_.needsUpdate=!0,va(_,N,G),_.side=ys,_.needsUpdate=!0,va(_,N,G),_.side=Kt):va(_,N,G)}this.compile=function(_,N,J=null){J===null&&(J=_),D!==null&&D.renderStart(_,N,J),T=ee.get(J),T.init(N),b.push(T),J.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),_!==J&&_.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),ii=this.localClippingEnabled,Nt=te.init(this.clippingPlanes,ii),Nt===!0&&te.setGlobalState(this.clippingPlanes,N),D!==null&&me.render(T.state.shadowsArray,J,N);let G=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];hp(xe,J,N,H),G.add(xe)}else hp(_e,J,N,H),G.add(_e)}),T=b.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(_,N,J=null){let G=this.compile(_,N,J);return new Promise(H=>{function _e(){if(G.forEach(function(Pe){let Ae=Xe.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Pe)}),G.size===0){H(_);return}setTimeout(_e,10)}Bt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Su=null;function Ax(_){Su&&Su(_)}function up(){wr.stop()}function fp(){wr.start()}let wr=new f0;wr.setAnimationLoop(Ax),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(_){Su=_,ce.setAnimationLoop(_),_===null?wr.stop():wr.start()},ce.addEventListener("sessionstart",up),ce.addEventListener("sessionend",fp),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(_,N);let J=ce.enabled===!0&&ce.isPresenting===!0,G=z!==null&&(re===null||J)&&z.begin(C,re);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,N,re),T=ee.get(_,b.length),T.init(N),T.state.textureUnits=je.getTextureUnits(),b.push(T),Xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Yt.setFromArrayCamera(N):rt.setFromProjectionMatrix(Xt,Di,N.reversedDepth),ii=this.localClippingEnabled,Nt=te.init(this.clippingPlanes,ii),E=ve.get(_,x.length),E.init(),x.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=C.xr.getDepthSensingMesh();Pe!==null&&wu(Pe,N,-1/0,C.sortObjects)}wu(_,N,0,C.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(qe,zt),Li=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Li&&k.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&te.beginShadows();let H=T.state.shadowsArray;if(me.render(H,_,N),Nt===!0&&te.endShadows(),(G&&z.hasRenderPass())===!1){let Pe=E.opaque,xe=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Ae=N.cameras;if(xe.length>0)for(let ze=0,Qe=Ae.length;ze<Qe;ze++){let ot=Ae[ze];pp(Pe,xe,_,ot)}Li&&k.render(_);for(let ze=0,Qe=Ae.length;ze<Qe;ze++){let ot=Ae[ze];dp(E,_,ot,ot.viewport)}}else xe.length>0&&pp(Pe,xe,_,N),Li&&k.render(_),dp(E,_,N)}re!==null&&Z===0&&(je.updateMultisampleRenderTarget(re),je.updateRenderTargetMipmap(re)),G&&z.end(C),_.isScene===!0&&_.onAfterRender(C,_,N),pe.resetDefaultState(),I=-1,B=null,b.pop(),b.length>0?(T=b[b.length-1],je.setTextureUnits(T.state.textureUnits),Nt===!0&&te.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function wu(_,N,J,G){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)J=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Pe=N.isArrayCamera?Yt:rt;if(!_.frustumCulled||_.intersectsFrustum(Pe)){G&&vn.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Xt);let xe=ae.update(_),Ae=_.material;Ae.visible&&E.push(_,xe,Ae,J,vn.z,null,N)}}else if(_.isMesh||_.isLine||_.isPoints){let Pe=N.isArrayCamera?Yt:rt;if(!_.frustumCulled||_.intersectsFrustum(Pe)){let xe=ae.update(_),Ae=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),vn.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),vn.copy(xe.boundingSphere.center)),vn.applyMatrix4(_.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ae)){let ze=xe.groups;for(let Qe=0,ot=ze.length;Qe<ot;Qe++){let Ie=ze[Qe],at=Ae[Ie.materialIndex];at&&at.visible&&E.push(_,xe,at,J,vn.z,Ie,N)}}else Ae.visible&&E.push(_,xe,Ae,J,vn.z,null,N)}}}let _e=_.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)wu(_e[Pe],N,J,G)}function dp(_,N,J,G){let{opaque:H,transmissive:_e,transparent:Pe}=_;T.setupLightsView(J),Nt===!0&&te.setGlobalState(C.clippingPlanes,J),G&&Me.viewport(q.copy(G)),H.length>0&&Ol(H,N,J),_e.length>0&&Ol(_e,N,J),Pe.length>0&&Ol(Pe,N,J),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function pp(_,N,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ie=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new yi(1,1,{generateMipmaps:!0,type:Ie?is:ai,minFilter:ts,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let _e=T.state.transmissionRenderTarget[G.id],Pe=G.viewport||q;_e.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Ae=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(Y),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Li&&k.render(J);let Qe=C.toneMapping;C.toneMapping=vs;let ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Nt===!0&&te.setGlobalState(C.clippingPlanes,G),Ol(_,J,G),je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let at=0,nn=N.length;at<nn;at++){let Pt=N[at],{object:Rt,geometry:Dn,material:Le,group:$n}=Pt;if(Le.side===Kt&&Rt.layers.test(G.layers)){let yt=Le.side;Le.side=rn,Le.needsUpdate=!0,mp(Rt,J,G,Dn,Le,$n),Le.side=yt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(je.updateMultisampleRenderTarget(_e),je.updateRenderTargetMipmap(_e))}C.setRenderTarget(xe,Ae,ze),C.setClearColor(Y,oe),ot!==void 0&&(G.viewport=ot),C.toneMapping=Qe}function Ol(_,N,J){let G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,_e=_.length;H<_e;H++){let Pe=_[H],{object:xe,geometry:Ae,group:ze}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&G!==null&&(Qe=G),xe.layers.test(J.layers)&&mp(xe,N,J,Ae,Qe,ze)}}function mp(_,N,J,G,H,_e){D!==null&&H.isNodeMaterial&&D.setObject(_,H),_.onBeforeRender(C,N,J,G,H,_e),_.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(C,N,J,G,_,_e),H.transparent===!0&&H.side===Kt&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,C.renderBufferDirect(J,N,G,H,_,_e),H.side=ys,H.needsUpdate=!0,C.renderBufferDirect(J,N,G,H,_,_e),H.side=Kt):C.renderBufferDirect(J,N,G,H,_,_e),_.onAfterRender(C,N,J,G,H,_e)}function gp(_){let N=0;for(let J of _)J.texture!==null&&N++;return N}function va(_,N,J){N.isScene!==!0&&(N=Ii);let G=Xe.get(_),H=T.state.lights,_e=T.state.shadowsArray,Pe=H.state.version,xe=ie.getParameters(_,H.state,_e,N,J,T.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(xe),ze=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Qe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=R.get(_.envMap||G.environment,Qe),G.envMapRotation=G.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,ze===void 0&&(_.addEventListener("dispose",wt),ze=new Map,G.programs=ze,G.programVariants=new Map);let ot=ze.get(Ae);if(ot!==void 0){if(G.currentProgram===ot&&G.lightsStateVersion===Pe)return yp(_,xe),ot}else xe.uniforms=ie.getUniforms(_),D!==null&&_.isNodeMaterial&&D.build(_,J,xe),_.onBeforeCompile(xe,C),ot=ie.acquireProgram(xe,Ae),ze.set(Ae,ot),G.uniforms=xe.uniforms;let Ie=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ie.clippingPlanes=te.uniform),yp(_,xe),G.needsLights=Px(_),G.lightsStateVersion=Pe,G.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=gp(T.state.lightProbeGridArray),G.currentProgram=ot,G.uniformsList=null,ot}function Ex(_,N,J,G,H){let _e=Xe.get(_),Pe=_e.currentProgram.id+","+G+","+H,xe=_e.programVariants.get(Pe);return xe===void 0?(xe=va(_,N,J),_e.programVariants.set(Pe,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=H),xe}function xp(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=Oo.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function yp(_,N){let J=Xe.get(_);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Rx(_,N,J,G,H){N.isScene!==!0&&(N=Ii),je.resetTextureUnits();let _e=N.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,xe=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,ze=R.get(G.envMap||Pe,Ae),Qe=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ot=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,nn=!!J.morphAttributes.color,Pt=vs;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Pt=C.toneMapping);let Rt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dn=Rt!==void 0?Rt.length:0,Le=Xe.get(G),$n=T.state.lights;if(Nt===!0&&(ii===!0||_!==B)){let qt=_===B&&G.id===I;te.setState(G,_,qt)}let yt=!1,Tr=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==$n.state.version||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==ze||G.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==te.numPlanes||Le.numIntersection!==te.numIntersection)||Le.vertexAlphas!==Qe||Le.vertexTangents!==ot||Le.morphTargets!==Ie||Le.morphNormals!==at||Le.morphColors!==nn||Le.morphTargetsCount!==Dn||Le.numLightProbeGrids!==gp(T.state.lightProbeGridArray)?yt=!0:(Le.outputColorSpace!==xe||Le.toneMapping!==Pt)&&(Tr=!0):(yt=!0,Le.__version=G.version);let Un=Le.currentProgram;(yt===!0||Tr===!0)&&(Un=Tr===!0?Ex(G,N,H,xe,Pt):va(G,N,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Un,Le));let Bl=!1,ir=!1,Ar=!1,mt=Un.getUniforms(),Rn=Le.uniforms;if(Me.useProgram(Un.program)&&(Bl=!0,ir=!0,Ar=!0),G.id!==I&&(I=G.id,ir=!0),Bl||B!==_){Me.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",_.projectionMatrix),mt.setValue(U,"viewMatrix",_.matrixWorldInverse);let bn=mt.map.cameraPosition;bn!==void 0&&bn.setValue(U,ds.setFromMatrixPosition(_.matrixWorld)),Gt.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),B!==_&&(B=_,ir=!0,Ar=!0)}if(Le.needsLights&&($n.state.sunShadowMap.length>0&&mt.setValue(U,"sunShadowMap",$n.state.sunShadowMap,je),$n.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",$n.state.directionalShadowMap,je),$n.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",$n.state.spotShadowMap,je),$n.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",$n.state.pointShadowMap,je)),H.isSkinnedMesh){mt.setOptional(U,H,"bindMatrix"),mt.setOptional(U,H,"bindMatrixInverse");let qt=H.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),mt.setValue(U,"boneTexture",qt.boneTexture,je))}H.isBatchedMesh&&(mt.setOptional(U,H,"batchingTexture"),mt.setValue(U,"batchingTexture",H._matricesTexture,je),mt.setOptional(U,H,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",H._indirectTexture,je),mt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",H._colorsTexture,je));let Yi=J.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&ne.update(H,J,Un),(ir||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,mt.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Rn.envMapIntensity.value=N.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=b2()),ir){if(mt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&Cx(Rn,Ar),_e&&G.fog===!0&&de.refreshFogUniforms(Rn,_e),de.refreshMaterialUniforms(Rn,G,Se,Ce,T.state.transmissionRenderTarget[_.id]),Le.needsLights&&Le.numLightProbeGrids>0){let qt=S,bn=0;for(let Rs of T.state.lightProbeGridArray)Rs.texture!==null&&(qt.textures[bn]=Rs.texture,qt.min[bn]=Rs.boundingBox.min,qt.max[bn]=Rs.boundingBox.max,qt.resolution[bn]=Rs.resolution,bn++);for(let Rs in qt)qt[Rs].length=bn;Rn.probesSH.value=qt.textures,Rn.probesMin.value=qt.min,Rn.probesMax.value=qt.max,Rn.probesResolution.value=qt.resolution}Oo.upload(U,xp(Le),Rn,je)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Oo.upload(U,xp(Le),Rn,je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(U,"center",H.center),mt.setValue(U,"modelViewMatrix",H.modelViewMatrix),mt.setValue(U,"normalMatrix",H.normalMatrix),mt.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let qt=G.uniformsGroups;for(let bn=0,Rs=qt.length;bn<Rs;bn++){let _p=qt[bn];Oe.update(_p,Un),Oe.bind(_p,Un)}}return Un}function Cx(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.sunLights.needsUpdate=N,_.sunLightShadows.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function Px(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(_,N,J){let G=Xe.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xe.get(_.texture).__webglTexture=N,Xe.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let J=Xe.get(_);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(_,N=0,J=0){re=_,K=N,Z=J;let G=null,H=!1,_e=!1;if(_){let xe=Xe.get(_);if(xe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(U.FRAMEBUFFER,xe.__webglFramebuffer),q.copy(_.viewport),se.copy(_.scissor),Ee=_.scissorTest,Me.viewport(q),Me.scissor(se),Me.setScissorTest(Ee),I=-1;return}else if(xe.__webglFramebuffer===void 0)je.setupRenderTarget(_);else if(xe.__hasExternalTextures)je.rebindTextures(_,Xe.get(_.texture).__webglTexture,Xe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Qe=_.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&Xe.has(Qe)&&(_.width!==Qe.image.width||_.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(_)}}let Ae=_.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let ze=Xe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?G=ze[N][J]:G=ze[N],H=!0):_.samples>0&&je.useMultisampledRTT(_)===!1?G=Xe.get(_).__webglMultisampledFramebuffer:Array.isArray(ze)?G=ze[J]:G=ze,q.copy(_.viewport),se.copy(_.scissor),Ee=_.scissorTest}else q.copy(Ue).multiplyScalar(Se).floor(),se.copy(ut).multiplyScalar(Se).floor(),Ee=gt;if(J!==0&&(G=O),Me.bindFramebuffer(U.FRAMEBUFFER,G)&&Me.drawBuffers(_,G),Me.viewport(q),Me.scissor(se),Me.setScissorTest(Ee),H){let xe=Xe.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,J)}else if(_e){let xe=N;for(let Ae=0;Ae<_.textures.length;Ae++){let ze=Xe.get(_.textures[Ae]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ae,ze.__webglTexture,J,xe)}}else if(_!==null&&J!==0){let xe=Xe.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,J)}I=-1};function vp(_){let N=Xe.get(_);return(N.__readFormat!==_.format||N.__readType!==_.type)&&(N.__readFormat=_.format,N.__readType=_.type,N.__formatReadable=Gt.textureFormatReadable(_.format),N.__typeReadable=Gt.textureTypeReadable(_.type)),N}this.readRenderTargetPixels=function(_,N,J,G,H,_e,Pe,xe=0){if(!(_&&_.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Me.bindFramebuffer(U.FRAMEBUFFER,Ae);try{let ze=_.textures[xe],Qe=ze.format,ot=ze.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let Ie=vp(ze);if(Ie.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-G&&J>=0&&J<=_.height-H&&U.readPixels(N,J,G,H,ue.convert(Qe),ue.convert(ot),_e)}finally{let ze=re!==null?Xe.get(re).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(_,N,J,G,H,_e,Pe,xe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(N>=0&&N<=_.width-G&&J>=0&&J<=_.height-H){Me.bindFramebuffer(U.FRAMEBUFFER,Ae);let ze=_.textures[xe],Qe=ze.format,ot=ze.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe);let Ie=vp(ze);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),U.readPixels(N,J,G,H,ue.convert(Qe),ue.convert(ot),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let nn=re!==null?Xe.get(re).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,nn);let Pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fm(U,Pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(at),U.deleteSync(Pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,J=0){let G=Math.pow(2,-J),H=Math.floor(_.image.width*G),_e=Math.floor(_.image.height*G),Pe=N!==null?N.x:0,xe=N!==null?N.y:0;je.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Pe,xe,H,_e),Me.unbindTexture()},this.copyTextureToTexture=function(_,N,J=null,G=null,H=0,_e=0){let Pe,xe,Ae,ze,Qe,ot,Ie,at,nn,Pt=_.isCompressedTexture?_.mipmaps[_e]:_.image;if(J!==null)Pe=J.max.x-J.min.x,xe=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,Qe=J.min.y,ot=J.isBox3?J.min.z:0;else{let mt=Math.pow(2,-H);Pe=Math.floor(Pt.width*mt),xe=Math.floor(Pt.height*mt),_.isDataArrayTexture?Ae=Pt.depth:_.isData3DTexture?Ae=Math.floor(Pt.depth*mt):Ae=1,ze=0,Qe=0,ot=0}G!==null?(Ie=G.x,at=G.y,nn=G.z):(Ie=0,at=0,nn=0);let Rt=ue.convert(N.format),Dn=ue.convert(N.type),Le;N.isData3DTexture?(je.setTexture3D(N,0),Le=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(je.setTexture2DArray(N,0),Le=U.TEXTURE_2D_ARRAY):(je.setTexture2D(N,0),Le=U.TEXTURE_2D),Me.activeTexture(U.TEXTURE0),Me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),Me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Me.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let $n=Me.getParameter(U.UNPACK_ROW_LENGTH),yt=Me.getParameter(U.UNPACK_IMAGE_HEIGHT),Tr=Me.getParameter(U.UNPACK_SKIP_PIXELS),Un=Me.getParameter(U.UNPACK_SKIP_ROWS),Bl=Me.getParameter(U.UNPACK_SKIP_IMAGES);Me.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),Me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),Me.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),Me.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),Me.pixelStorei(U.UNPACK_SKIP_IMAGES,ot);let ir=_.isDataArrayTexture||_.isData3DTexture,Ar=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let mt=Xe.get(_),Rn=Xe.get(N),Yi=Xe.get(mt.__renderTarget),qt=Xe.get(Rn.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Yi.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let bn=0;bn<Ae;bn++)ir&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(_).__webglTexture,H,ot+bn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(N).__webglTexture,_e,nn+bn)),U.blitFramebuffer(ze,Qe,ze+Pe,Qe+xe,Ie,at,Ie+Pe,at+xe,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||Xe.has(_)){let mt=Xe.get(_),Rn=Xe.get(N);Me.bindFramebuffer(U.READ_FRAMEBUFFER,P),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Yi=0;Yi<Ae;Yi++)ir?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,H,ot+Yi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,H),Ar?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,_e,nn+Yi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,_e),H!==0?U.blitFramebuffer(ze,Qe,ze+Pe,Qe+xe,Ie,at,Ie+Pe,at+xe,U.COLOR_BUFFER_BIT,U.NEAREST):Ar?U.copyTexSubImage3D(Le,_e,Ie,at,nn+Yi,ze,Qe,Pe,xe):U.copyTexSubImage2D(Le,_e,Ie,at,ze,Qe,Pe,xe);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ar?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(Le,_e,Ie,at,nn,Pe,xe,Ae,Rt,Dn,Pt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,_e,Ie,at,nn,Pe,xe,Ae,Rt,Pt.data):U.texSubImage3D(Le,_e,Ie,at,nn,Pe,xe,Ae,Rt,Dn,Pt):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,Ie,at,Pe,xe,Rt,Dn,Pt.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,Ie,at,Pt.width,Pt.height,Rt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,_e,Ie,at,Pe,xe,Rt,Dn,Pt);Me.pixelStorei(U.UNPACK_ROW_LENGTH,$n),Me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),Me.pixelStorei(U.UNPACK_SKIP_PIXELS,Tr),Me.pixelStorei(U.UNPACK_SKIP_ROWS,Un),Me.pixelStorei(U.UNPACK_SKIP_IMAGES,Bl),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Le),Me.unbindTexture()},this.initRenderTarget=function(_){Xe.get(_).__webglFramebuffer===void 0&&je.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?je.setTextureCube(_,0):_.isData3DTexture?je.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?je.setTexture2DArray(_,0):je.setTexture2D(_,0),Me.unbindTexture()},this.resetState=function(){K=0,Z=0,re=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var jn={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Ot=F,Mi=si,S2=Oi,A={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},mn=.085,td=jn.names,w2=["index","middle","ring","pinky"],pn=n=>td.indexOf(n),Xh=new Ot(1,0,0),S0=new Ot(0,1,0),qs=new Ot(0,0,1),ss=35*Math.PI/180,Yo={};for(let n in jn.kinds){let e=td.map(t=>new Ot(...jn.kinds[n].bones[t]));Yo[n]={rest:e,LEN:{th:e[pn("thighL")].distanceTo(e[pn("shinL")]),sh:e[pn("shinL")].distanceTo(e[pn("footL")]),ua:e[pn("armL")].distanceTo(e[pn("foreL")]),fa:e[pn("foreL")].distanceTo(e[pn("handL")])}}}var A0=n=>Yo[n],Hs=new Ot,dl=new Ot,T2=new Ot,Bh=new Ot,Kf=new Ot,Jt=new Mi,Hn=new Mi,Xo=new Mi,Gh=new S2,w0=new et;function Vh(n,e,t){Bh.copy(e).negate(),Kf.crossVectors(Bh,t).normalize();let i=T2.crossVectors(Kf,Bh).normalize();return w0.makeBasis(Kf,Bh,i),n.setFromRotationMatrix(w0)}var rs=()=>{let n=new Float32Array(A.N);return n[A.L]=.095,n[A.R]=-.095,n[A.L+1]=n[A.R+1]=mn,n};function qh(n="M"){return td.map((e,t)=>{let i=new Co;return i.name=e,i.position.copy(Yo[n].rest[t]),i})}var E0=(n="M")=>Yo[n].rest.map(e=>new et().makeTranslation(-e.x,-e.y,-e.z)),pl=new Mi,Ws=new Mi,Jf=new Mi,jf=new Mi,Ho=new Ot,Hh=new Ot,mr=new Ot,Wh=new Mi,Gi=new Ot,Xs=new Ot;function Yh(n,e,t="M"){let{rest:i,LEN:s}=Yo[t];pl.setFromEuler(Gh.set(e[A.ppitch],e[A.pyaw],e[A.proll],"YXZ")),Ws.setFromEuler(Gh.set(e[A.cpitch],e[A.cyaw],e[A.croll],"YXZ")),Jf.slerpQuaternions(pl,Ws,.5);let r=n[0];r.position.copy(i[0]).add(Hs.set(e[A.px],e[A.py],e[A.pz])),r.quaternion.copy(pl);let o=n[1];o.position.copy(i[1]).sub(i[0]).applyQuaternion(pl).add(r.position),o.quaternion.copy(Jf);let a=n[2];a.position.copy(i[2]).sub(i[1]).applyQuaternion(Jf).add(o.position),a.quaternion.copy(Ws),jf.setFromEuler(Gh.set(e[A.hpitch],e[A.hyaw],0,"YXZ"));let c=n[3];c.position.copy(i[3]).sub(i[2]).applyQuaternion(Ws).add(a.position),c.quaternion.slerpQuaternions(Ws,jf,.45);let l=n[4];l.position.copy(i[4]).sub(i[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(jf);for(let h=0;h<2;h++){let f=h?-1:1,u=h?A.R:A.L,d=h?"R":"L",m=h?qo.R:qo.L;Ho.copy(i[m]).sub(i[0]).applyQuaternion(pl).add(r.position),mr.set(e[u],e[u+1],e[u+2]),Gi.subVectors(mr,Ho);let y=Gi.length(),g=(s.th+s.sh)*.9995;y>g&&(Gi.multiplyScalar(g/y),mr.copy(Ho).add(Gi),y=g),Gi.divideScalar(y);let p=f*e[u+6];Xs.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(Jt.setFromAxisAngle(S0,e[A.pyaw]*.6)),Xs.addScaledVector(Gi,-Xs.dot(Gi)),Xs.lengthSq()<.02&&Xs.set(0,Gi.z>0?1:-1,0).addScaledVector(Gi,-Gi.y*(Gi.z>0?1:-1)),Xs.normalize();let M=(s.th*s.th+y*y-s.sh*s.sh)/(2*y),w=Math.sqrt(Math.max(0,s.th*s.th-M*M));Hh.copy(Ho).addScaledVector(Gi,M).addScaledVector(Xs,w);let S=n[m],E=n[m+1],T=n[m+2],x=n[m+3];S.position.copy(Ho),Vh(S.quaternion,Hs.subVectors(Hh,Ho).normalize(),Xs),E.position.copy(Hh),Vh(E.quaternion,Hs.subVectors(mr,Hh).normalize(),Xs),Wh.setFromEuler(Gh.set(e[u+3],f*e[u+4],f*e[u+5],"YXZ")),T.position.copy(mr),T.quaternion.copy(Wh),x.position.copy(i[m+3]).sub(i[m+2]).applyQuaternion(Wh).add(mr);let b=mr.y<.24&&e[u+3]>0?Math.min(e[u+3],.75)*zh.smoothstep(.26-mr.y,0,.08):0;x.quaternion.copy(Wh).multiply(Jt.setFromAxisAngle(Xh,-b));let z=h?A.AR:A.AL,C=h?qo.AR:qo.AL,L=n[C],D=n[C+1],O=n[C+2],P=nd[d],W=n[P.clav],K=R0[d],Z=Math.max(0,Math.max(e[z+1],Math.abs(e[z]))-1.1);if(W.position.copy(i[P.clav]).sub(i[2]).applyQuaternion(Ws).add(a.position),W.quaternion.copy(Ws).multiply(Jt.setFromAxisAngle(qs,f*Math.min(.32,Z*.24))),L.position.copy(i[C]).sub(i[P.clav]).applyQuaternion(W.quaternion).add(W.position),Hn.setFromAxisAngle(qs,f*e[z+1]).multiply(Jt.setFromAxisAngle(Xh,-e[z])).multiply(Jt.setFromAxisAngle(S0,-f*e[z+2])),Xo.copy(Ws).multiply(Hn),L.quaternion.copy(Xo).multiply(K),Hs.set(0,-s.ua,0).applyQuaternion(Xo).add(L.position),D.position.copy(Hs),Hn.copy(Xo).multiply(Jt.setFromAxisAngle(Xh,-e[z+3])),D.quaternion.copy(Hn).multiply(K),O.position.set(0,-s.fa,0).applyQuaternion(Hn).add(D.position),O.quaternion.copy(D.quaternion),e[A.hold]>.001){let re=e[A.hold];dl.set(e[A.hx]+f*e[A.spread],e[A.hy],e[A.hz]).sub(L.position);let I=dl.length(),B=(s.ua+s.fa)*.995;I>B&&(dl.multiplyScalar(B/I),I=B);let q=dl.clone().divideScalar(I),se=new Ot(f*.75,-.55,-.35).applyQuaternion(Ws);se.addScaledVector(q,-se.dot(q)).normalize();let Ee=(s.ua**2+I*I-s.fa**2)/(2*I),Y=Math.sqrt(Math.max(0,s.ua**2-Ee*Ee)),oe=L.position.clone().addScaledVector(q,Ee).addScaledVector(se,Y),be=L.position.clone().add(dl),Ce=se.clone().negate(),Se=Vh(new Mi,oe.clone().sub(L.position).normalize(),Ce).multiply(Jt.setFromAxisAngle(qs,-f*ss)),qe=Vh(new Mi,be.clone().sub(oe).normalize(),Ce).multiply(Jt.setFromAxisAngle(qs,-f*ss));L.quaternion.slerp(Se,re),Hs.set(f*Math.sin(ss),-Math.cos(ss),0).applyQuaternion(L.quaternion),D.position.copy(L.position).addScaledVector(Hs,s.ua),D.quaternion.slerp(qe,re),Hs.set(f*Math.sin(ss),-Math.cos(ss),0).applyQuaternion(D.quaternion),O.position.copy(D.position).addScaledVector(Hs,s.fa),O.quaternion.copy(D.quaternion)}}A2(n,t,e[A.hold])}function A2(n,e="M",t=0){let{rest:i}=Yo[e];for(let s=0;s<2;s++){let r=s?-1:1,o=s?"R":"L",a=s?qo.AR:qo.AL,c=n[a+1],l=n[a+2],h=nd[o];Jt.copy(c.quaternion).invert().multiply(l.quaternion);let f=Qf[o],u=Jt.x*f.x+Jt.y*f.y+Jt.z*f.z;Hn.set(f.x*u,f.y*u,f.z*u,Jt.w),Hn.lengthSq()<1e-6?Hn.identity():Hn.normalize(),Hn.w<0&&Hn.set(-Hn.x,-Hn.y,-Hn.z,-Hn.w),Xo.identity().slerp(Hn,.62),n[h.fore2].position.copy(i[h.fore2]).sub(i[a+1]).applyQuaternion(c.quaternion).add(c.position),n[h.fore2].quaternion.copy(c.quaternion).multiply(Xo);let d=l.scale.x,m=T0.a*(1-t)+.12*t,y=T0.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(m+y-.5)/2.4)),M=(w,S,E,T)=>{w.position.copy(i[S]).sub(i[T]).applyQuaternion(E.quaternion).multiplyScalar(d).add(E.position),w.scale.setScalar(d)};for(let w=0;w<4;w++){let S=h.f[w],E=n[S],T=n[S+1],x=n[S+2];M(E,S,l,a+2),E.quaternion.copy(l.quaternion).multiply(Jt.setFromAxisAngle(qs,-r*(m*(1+.05*w)))).multiply(Jt.setFromAxisAngle(Xh,(w-1.5)*.03*p)),M(T,S+1,E,S),T.quaternion.copy(E.quaternion).multiply(Jt.setFromAxisAngle(qs,-r*y*1.08)),M(x,S+2,T,S+1),x.quaternion.copy(T.quaternion).multiply(Jt.setFromAxisAngle(qs,-r*y*.78))}{let w=h.thumb,S=n[w],E=n[w+1],T=n[w+2],x=Math.max(0,g-.25);M(S,w,l,a+2),S.quaternion.copy(l.quaternion).multiply(Jt.setFromAxisAngle(Qf[o],r*Wo.a*x)).multiply(Jt.setFromAxisAngle(qs,r*(Wo.b+(Wo.f-Wo.b)*p))),M(E,w+1,S,w),E.quaternion.copy(S.quaternion).multiply(Jt.setFromAxisAngle(ed[o],r*(Wo.c*x+.62*p))),M(T,w+2,E,w+1),T.quaternion.copy(E.quaternion).multiply(Jt.setFromAxisAngle(ed[o],r*(Wo.e*x*.5+.55*p)))}}}var MT=new Ot,ST=new Ot,wT=new Ot,TT=new Ot,AT=new Ot,ET=new Ot,RT=new Ot,CT=new Ot,PT=new Mi,IT=new Mi,nd={},R0={},Qf={},ed={};for(let n of"LR"){let e=n==="L"?1:-1;nd[n]={clav:pn("clav"+n),fore2:pn("fore2"+n),f:w2.map(t=>pn(t+"1"+n)),thumb:pn("thumb1"+n)},R0[n]=new Mi().setFromAxisAngle(qs,-e*ss),ed[n]=new Ot(e*Math.cos(ss),Math.sin(ss),0),Qf[n]=new Ot(e*Math.sin(ss),-Math.cos(ss),0)}var T0={a:.62,b:.72},Wo={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},qo={L:pn("thighL"),R:pn("thighR"),AL:pn("armL"),AR:pn("armR")},C0=pn("head"),LT=pn("handL"),kT=pn("handR");var{sin:li,cos:sd,abs:rd,min:od,max:$h,PI:Si,exp:DT,sign:UT,hypot:FT,atan2:OT}=Math,$o=Si*2,Ys=n=>od(1,$h(0,n)),We=(n,e,t)=>(t=Ys((t-n)/(e-n)),t*t*(3-2*t)),ke=(n,e,t)=>n+(e-n)*t,id=Si/180,ad=(n,e)=>{let t=(e-n)%$o;return t>Si&&(t-=$o),t<-Si&&(t+=$o),t},ml=(n,e,t,i)=>{for(let s=0;s<A.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};function xt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[o,a]=n[i+1],c=o-s,l=(e-s)/c,h=i?(a-n[i-1][1])/(o-n[i-1][0])*c:0,f=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*a-2*h-f+l*(2*r-2*a+h+f)))}function Ms(n,e,t=0,i=0){let s=li(e*2.1+t*3);n.set(rs());let r=.03+i*.05;n[A.py]=-.035-i*.13+s*.004,n[A.px]=li(e*.9+t)*.012,n[A.cpitch]=.05+i*.42+s*.012,n[A.ppitch]=i*.22,n[A.hpitch]=-i*.05,n[A.pz]=-i*.05;for(let[o,a]of[[A.L,1],[A.R,-1]])n[o]=a*(.105+r),n[o+1]=mn,n[o+2]=a*.03,n[o+4]=.22,n[o+6]=.2;for(let o of[A.AL,A.AR])n[o]=.12+i*.55+s*.02,n[o+1]=.16+i*.42,n[o+3]=.35+i*.55,n[o+2]=.3;return n}var P0=[0,0],os={y:0,d:0,t:0};function E2(n,e,t,i,s){if(n<e){let r=n/e;os.d=ke(t,-t,r);let o=We(.62,1,r);os.y=mn+o*(.055+.045*s),os.t=o*(.75+.25*s)-We(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),o=r*r*(3-2*r)*.75+r*.25;os.d=ke(-t,t*(1+.12*s*(1-r)),o);let a=li(Si*od(1,r*1.18))*(1-r*.35);os.y=mn+.1*(1-We(0,.25,r))*1+i*a,os.t=ke(1,-.28,We(.1,.75,r))+s*.55*a*(1-r)}}function ld(n,e,t,i,s,r={}){let o=We(1.2,5.2,e),a=.42+.17*e,c=ke(.6,.36,We(.5,5,e)),l=a*c,h=ke(.07,.36,o);n.set(rs());let f=sd($o*2*s),u=r.low||0,d=0;for(let[y,g]of[[A.L,1],[A.R,-1]]){let p=(s+d++*.5)%1;E2(p,c,l,h,o);let M=ke(.095,.052,o)+rd(t)*.05;n[y]=g*M+t*os.d,n[y+2]=i*os.d+.02*o,n[y+1]=os.y,n[y+3]=os.t*i,n[y+4]=.1,n[y+6]=.06,P0[d-1]=os.d/l}let m=P0[0];n[A.py]=-.04-.035*o+.024*o*-f*-1+.008*f-u*.08,n[A.pz]=-.02*o,n[A.pyaw]=-m*.17*o*i,n[A.ppitch]=.1*o,n[A.proll]=.05*o*li($o*s+.6),n[A.cpitch]=ke(.05,.27,o)*$h(.25,i)+u*.25,n[A.cyaw]=m*.24*(.3+.7*o)*i,n[A.croll]=-n[A.proll]*.7,n[A.hpitch]=.02,n[A.hyaw]=0;for(let[y,g]of[[A.AL,-1],[A.AR,1]]){let p=g*m;n[y]=.12*o+p*ke(.28,.92,o),n[y+1]=ke(.14,.2,o)+(p<0?.1*o:0),n[y+3]=ke(.35,1.55,o)+(p>0?.25*o:-.15*o),n[y+2]=.35*o+(p>0?.35*o:0)}return n}var cd=n=>n/(2*(.42+.17*n)),Zh={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},hd={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function ud(n,e,t){let i=Zh[e.style],s=e.foot,r=s>0?A.L:A.R,o=s>0?A.R:A.L,a=s>0?A.AR:A.AL,c=s>0?A.AL:A.AR,l=t/i,h=e.pow??.8,f=li(e.dir),u=sd(e.dir),d=u,m=-f,y=(W,K)=>[e.bx+f*W+d*K,e.bz+u*W+m*K],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,M=y(-.03,-s*.21);n[o]=M[0],n[o+2]=M[1]-(e.slip||0),n[o+1]=mn+.05*(1-We(.1,.5,l))+(l>1.5?.05*We(1.5,2,l)*h:0),n[o+3]=-.18*(1-We(.2,.55,l))+.5*We(1.35,2,l)*h,n[o+4]=-s*-e.dir*1+0,n[o+6]=.1;let w,S,E,T,x,b=0;g==="pass"?(w=xt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),S=xt([[0,s*.06],[1,0],[2.9,s*.1]],l),E=xt([[0,mn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,mn]],l),T=-.12,x=We(.2,.8,l)*(1-We(1.8,2.8,l))*78*id):g==="curl"?(w=xt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),S=xt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),E=xt([[0,mn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,mn]],l),T=xt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),x=We(.3,.9,l)*(1-We(1.3,2.4,l))*52*id,b=-.18*We(.6,1,l)*(1-We(1.3,2,l))):g==="chip"?(w=xt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),S=0,E=xt([[0,mn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,mn]],l),T=xt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),x=.12):(w=xt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),S=xt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),E=xt([[0,mn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,mn]],l),T=xt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),x=We(.4,.9,l)*(1-We(1.2,2,l))*.24);let z=y(w,S);n[r]=z[0],n[r+2]=z[1],n[r+1]=$h(mn*.8,E),n[r+3]=T,n[r+4]=x+s*e.dir,n[r+5]=b,n[r+6]=x*.62+.12*We(.2,.6,l)*(1-We(.9,1.2,l));let C=g==="pass"?.45:g==="chip"?.6:1,L=xt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*C;n[A.pyaw]=e.dir*.8-s*-1*L*-1,n[A.cyaw]=e.dir*.7+s*xt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*C*1;let D=M[0]*.62,O=M[1]*.55;n[A.px]=ke(n[A.px],D,We(0,.6,l)*(1-We(2,3,l))),n[A.pz]=ke(n[A.pz],O-.13*We(.1,.6,l)*C+.12*We(1,1.7,l)*C,We(0,.6,l)*(1-We(2.2,3,l))),n[A.py]=-.075-.03*We(0,.7,l)*(1-We(1,1.6,l))+.03*We(1.1,1.8,l)*(1-We(2,2.8,l))*h,n[A.ppitch]=xt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*C],[3,.03]],l),n[A.proll]=s*xt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*C*(g==="curl"?1.35:1),n[A.cpitch]=xt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*We(.6,1.2,l):0),n[A.croll]=s*xt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*C*(g==="curl"?1.5:1),n[A.hyaw]=e.dir*.5*We(1.2,1.9,l),n[A.hpitch]=.42*We(.1,.5,l)*(1-We(1.25,1.7,l));let P=C;return n[a]=xt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),n[a+1]=xt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*P+(1-P)*.4,n[a+3]=xt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),n[a+2]=0,n[c]=xt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*P,n[c+1]=xt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*P,n[c+3]=.55,n[c+2]=0,n}var I0=.34;function fd(n,e,t){let i=e.dir<0?-1:1,s=rd(e.dir),r=We(0,.16,t),o=We(.12,.36,t),a=We(.42,.66,t),c=We(1.25,1.8,t),l=s*(72+14*a)*id*o*(1-c);Ms(n,t,0,.9*(1-c));let h=e.high*.62*li(Si*Ys((t-.12)/.62))*s+(1-s)*e.high*.35*li(Si*Ys((t-.1)/.6)),f=s*(1-c);n[A.rroll]=-i*l,n[A.ry]=h+f*ke(0,.115,o)*1;let u=i>0?A.L:A.R,d=i>0?A.R:A.L;return n[A.py]=ke(n[A.py],-.05,o*f)-.08*r*(1-o),n[u+1]=ke(n[u+1],.16,o*f),n[u+2]=ke(n[u+2],-.18,o*f),n[u+3]=ke(0,.7,o*f),n[d+1]=ke(n[d+1],.34,o*f),n[d]=ke(n[d],i*-.12,o*f),n[d+2]=ke(n[d+2],.1,o*f),n[d+3]=ke(0,.5,o*f),n[A.cpitch]=ke(n[A.cpitch],.12,o),n[A.croll]=-i*.22*o*f,n[A.hpitch]=0,n[A.hold]=We(.06,.28,t)*(1-c),n[A.hx]=ke(0,i*.05,s*o),n[A.hy]=ke(.95+e.high*.75,1.72,s*o),n[A.hz]=ke(.36,.2,o),n[A.spread]=.1,n}function R2(n,e=1){return n[A.hold]=e,n[A.hx]=0,n[A.hy]=1.02,n[A.hz]=.27,n[A.spread]=.105,n[A.cpitch]=$h(n[A.cpitch],.1),n}function C2(n,e){let t=e/.5;return Ms(n,e),n[A.AR]=xt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[A.AR]=xt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[A.AR+3]=xt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[A.AR+1]=.25,n[A.AL]=xt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[A.cyaw]=xt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[A.cpitch]=xt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[A.L+2]=.18,n[A.R+2]=-.16,n}function dd(n,e,t){let i=We(0,.16,t),s=We(.55,.95,t),r=i*(1-s),o=e.foot||1,a=o>0?A.L:A.R,c=o>0?A.R:A.L;return Ms(n,t),n[A.py]=ke(n[A.py],-.6,r),n[A.pz]=-.28*r,n[A.ppitch]=-.85*r,n[A.cpitch]=ke(.05,-.52,r),n[A.hpitch]=.1,n[A.proll]=o*.25*r,n[a]=ke(n[a],o*.04,r),n[a+1]=ke(mn,.13,r),n[a+2]=ke(0,.52,r),n[a+3]=ke(0,-.5,r),n[c]=ke(n[c],-o*.12,r),n[c+1]=ke(mn,.1,r),n[c+2]=ke(0,.1,r),n[c+3]=ke(0,.5,r),n[c+6]=.9*r,n[A.AL]=ke(.1,-.7,r),n[A.AR]=ke(.1,-.7,r),n[A.AL+1]=n[A.AR+1]=ke(.2,.85,r),n[A.AL+3]=n[A.AR+3]=.35,n}function P2(n,e,t){let i=We(0,.1,t)*(1-We(.22,.42,t)),s=e.foot>0?A.L:A.R;return n[s]=ke(n[s],e.bx,i),n[s+2]=ke(n[s+2],od(.55,e.bz),i),n[s+1]=ke(n[s+1],.12,i),n[s+3]=ke(n[s+3],-.1,i),n[A.py]-=.1*i,n[A.pz]+=.1*i,n[A.cpitch]+=.2*i,n[A.AL+1]+=.5*i,n[A.AR+1]+=.5*i,n}function pd(n,e){let t=li(Si*Ys(e/.75));return n[A.cpitch]+=.7*t,n[A.py]-=.1*t,n[A.AL]+=1.1*t,n[A.AR]+=.9*t,n[A.AL+1]+=.7*t,n[A.AR+1]+=.8*t,n[A.hpitch]+=.2*t,n}function md(n,e,t){let i=Ys(e/.42),s=li(Si*i),r=t>0?A.L:A.R,o=-Si*.75+i*$o*.8;return n[r]=ke(n[r],t*(.02+.22*sd(o+Si*.5)),s),n[r+2]=ke(n[r+2],.36+.17*li(o+Si*.5),s),n[r+1]=ke(n[r+1],.27,s),n[r+3]=ke(n[r+3],.3,s),n[A.pyaw]+=-t*.35*s,n[A.cyaw]+=t*.45*s,n[A.croll]+=-t*.2*s,n[A.px]+=t*.06*s,n[A.py]-=.04*s,n[A.AL+1]+=.6*s,n[A.AR+1]+=.6*s,n}function gd(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,o=li(Si*Ys((r-.22)/.6));Ms(n,t);let a=We(0,.18,r)*(1-We(.2,.3,r))+We(.82,.9,r)*(1-We(.92,1,r));n[A.ry]=.34*o,n[A.py]-=.13*a;for(let l of[A.L,A.R])n[l+3]=.8*o,n[l+1]=mn+.05*o,n[l+2]=-.14*o;let c=We(.12,.3,r)*(1-We(.85,1,r));n[A.AL]=ke(1.2,2.9,c),n[A.AR]=ke(1.2,2.9,c),n[A.AL+1]=n[A.AR+1]=.32,n[A.AL+3]=n[A.AR+3]=ke(1.3,.35,c),n[A.hpitch]=-.25*o,n[A.cpitch]=-.1*o}else if(e==="slide"){let r=We(0,.3,t);Ms(n,t),n[A.py]=ke(-.035,-.4,r),n[A.ppitch]=-.22*r,n[A.cpitch]=-.42*r,n[A.hpitch]=-.35*r;for(let[a,c]of[[A.L,1],[A.R,-1]])n[a]=c*ke(.1,.16,r),n[a+2]=ke(0,-.38,r),n[a+1]=ke(mn,.07,r),n[a+3]=1.45*r,n[a+6]=.25;let o=li(t*9)*.08;n[A.AL]=n[A.AR]=ke(.2,.55+o,r),n[A.AL+1]=n[A.AR+1]=ke(.2,1.75+o,r),n[A.AL+3]=n[A.AR+3]=ke(.4,.35,r)}else if(e==="pump"){Ms(n,t);let r=rd(li(s*5));n[A.py]-=.03*r,n[A.AR]=ke(1.9,2.6,r),n[A.AR+1]=.2,n[A.AR+3]=ke(1.7,1,r),n[A.AL]=.5,n[A.AL+3]=1.4,n[A.AL+1]=.3,n[A.cyaw]=-.25,n[A.hpitch]=-.15,n[A.croll]=.08*li(s*5)}else e==="sad"&&(Ms(n,t),n[A.cpitch]=.22,n[A.hpitch]=.55,n[A.AL]=n[A.AR]=.5,n[A.AL+1]=n[A.AR+1]=.62,n[A.AL+3]=n[A.AR+3]=1.75,n[A.AL+2]=n[A.AR+2]=.9);return n}var{sin:GT,cos:VT,abs:HT,min:WT,max:XT,hypot:qT,atan2:YT,PI:$T,sign:ZT,sqrt:KT,exp:JT}=Math,ci=8,j=14,L0=(n,e)=>{ci=n,j=e},Wn=2.05,on=2,k0=4,z0=(n,e)=>{Wn=n,on=e},ft=.115;var gl=1.05;var wi=1.15;var I2=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],N0=(n,e)=>{k0=n,I2=e};L0(17,26);z0(2.6,2.15);N0(11,Array.from({length:10},()=>[0,0]));var Ss={},O0={},Vr={},D0=Promise.resolve(),yd=n=>jn.names.indexOf(n);function B0(n){for(let[e,t]of Object.entries(jn.meshes)){let i=new Ft,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let a=0;a<r.length;a++)r[a]=s[a]/2e4;i.setAttribute("position",new dt(r,3)),i.setAttribute("normal",new cr(new Lr(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new dt(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new dt(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new dt(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new dt(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new dt(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new vi(new F(0,.8,0),2.2),Ss[e]=i;let o=jn.lod[e];if(o)for(let a in o)O0[e+a]=new dt(new Uint16Array(n,o[a][0],o[a][1]*3),1)}return D0=Promise.all(Object.entries(jn.tex).map(([e,[t,i]])=>{let s=Vr[e]=new Cn,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Fi,/^(nrm|hn)/.test(e)||(s.colorSpace=Sn),s.minFilter=ts,new Promise(o=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,o()},r.onerror=()=>o(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),D0}var L2=(n,e,t)=>{let i=O0[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new Ft;for(let o in n.attributes)r.setAttribute(o,n.attributes[o]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r};var G0=n=>Ss[n],{exp:k2,abs:_d,atan2:z2,cos:N2,sin:D2,max:V0,min:U2,hypot:yl}=Math,Qn=(n,e,t)=>(t=U2(1,V0(0,(t-n)/(e-n))),t*t*(3-2*t)),Ti=(n,e)=>k2(-n*n/(e*e)),vd={},H0={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function F2(n,e,t,i){let s=jn.kinds[n],[r,o,a]=s.eye,c=H0[n],l=t[i],h=t[i+1],f=t[i+2],u=_d(l),d=l<0?-1:1,m=Qn(-.03,.03,f-a+.06),y=l,g=h,p=f,M=Qn(o-.16,o-.1,h);if(e.jaw){let w=M*Qn(o-.02,o-.075,h)*Qn(o-.135,o-.1,h);y+=d*w*e.jaw*.01*Qn(0,.03,u)}if(e.wide&&(y+=l*M*e.wide*.07),e.chin){let w=Ti(h-(o-.112),.026)*Ti(l,.034)*Qn(a-.06,a-.01,f);g-=w*e.chin*.008,p+=w*e.chin*.004}if(e.nose){let w=Ti(h-(o+c.ny),.018)*Ti(l,.02)*Qn(a+.004,a+.018,f);y+=l*w*e.nose*.38,p+=w*e.nose*.004}if(e.tip){let w=Ti(h-(o+c.ny+.004),.012)*Ti(l,.013)*Qn(a+.01,a+.024,f);g+=w*e.tip*.005}if(e.lips){let w=h-(o+c.my),S=Ti(w,.012)*Ti(l,.026)*Qn(a-.01,a+.005,f);p+=S*e.lips*.004,g+=w*S*e.lips*.35}if(e.cheek){let w=Ti(h-(o-.03),.026)*Ti(u-.045,.022)*Qn(a-.05,a-.01,f);y+=d*w*e.cheek*.005,p+=w*e.cheek*.004}if(e.eye){let w=u-r,S=h-o,E=yl(w,S),T=Ti(E,.026)*Qn(a-.03,a,f);y+=d*w*T*e.eye*.26,g+=S*T*e.eye*.3}t[i]=y,t[i+1]=g,t[i+2]=p}function Kh(n,e,t){let i=n+JSON.stringify(t||0);if(vd[i])return vd[i];let s=Ss[n].clone(),r=s.attributes.position=new dt(new Float32Array(Ss[n].attributes.position.array),3),o=r.array,a=r.count;if(t)for(let c=0;c<a;c++)F2(e,t,o,c*3);if(n.startsWith("skin")||n.startsWith("brows")){let c=jn.kinds[e],[l,h,f]=c.eye,u=c.r,d=H0[e],m=new Float32Array(a*3),y=new Float32Array(a*3),g=.5,p=-.42;for(let M=0;M<a;M++){let w=M*3,S=o[w],E=o[w+1],T=o[w+2];if(E<h-.13||n[0]==="b"&&E>h+(e==="M"?.011:.0175))continue;let x=S<0?-1:1,b=_d(S),z=(b-l)/u,C=E-h,L=T-f,D=yl(C,L),O=yl(b-l,C,L)/u;if(O<1.7&&L>-.2*u&&_d(z)<1.25){let K=z2(C,L),Z=V0(0,1-z*z*.62),re=g*Z+.02,I=K>p*Z-.02?1-Qn(re+.05,re+.62,K):0,B=K>re-.4?1:0,q=K-I*B*(re-p*Z)*Qn(1.7,1.25,O);I*B>0&&(m[w+1]=D*D2(q)-C,m[w+2]=D*N2(q)-L+I*.0012)}let P=Ti(yl(b-d.mx-.003,(E-h-d.my)*1.1),.017)*Qn(f-.035,f-.005,T);y[w]=x*P*.0062,y[w+1]=P*.0075,y[w+2]=-P*.0028;let W=Ti(yl(b-.04,E-h+.04),.022)*Qn(f-.05,f-.01,T);y[w+1]+=W*.003,y[w+2]+=W*.0022}s.setAttribute("dB",new dt(m,3)),s.setAttribute("dS",new dt(y,3))}return vd[i]=s}var U0="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",O2="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function xl(n,e,t,i,s,r){let o=new xs({roughness:.6,metalness:0,envMapIntensity:.85,...t});return o.userData.u=n,o.onBeforeCompile=a=>{Object.assign(a.uniforms,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${U0} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${U0} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+O2).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},o.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),o}var B2=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,G2=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,V2="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",H2="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",W2="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function X2(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(n.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,f]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-h:h,f);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,n.a),h.addColorStop(1,n.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let a=String(n.number),c=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(a,512/2,262),s.fillStyle=c,s.fillText(a,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(a,512/2,235),s.fillStyle=c,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Us(i);return r.colorSpace=Sn,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}var F0={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},q2=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};function Y2(n){if(n.kind)return n;let e=n.girl?"F":"M",t=q2((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),o=F0[s]||{};if(r){let[h,f]=r.split("*"),u=F0[h]||{},d=+f||.5;for(let m of new Set([...Object.keys(o),...Object.keys(u)]))i[m]=(o[m]||0)*(1-d)+(u[m]||0)*d}else i={...o};let a=n.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",c=new Be(n.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...n,skin:c,kind:e,hair:a,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var $2={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},Jh=class{constructor(e){this.look=e;let t=Y2(e),i=this.kind=t.kind,s=A0(i),r=(p,M)=>({value:new Be(p||M)}),o=t.hair,a=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[yd("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[yd("armL")]},hand0:{value:s.rest[yd("handL")]},eyeY:{value:jn.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:X2(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new $e}};this.bones=qh(i),this.group=new Ui,this.tilt=new Ui,this.group.add(this.tilt),this.skel=new Ha(this.bones,E0(i));for(let p of this.bones)this.tilt.add(p);let l=xl(c,"skin",{map:Vr["skin"+i],normalMap:Vr["nrm"+i],normalScale:new $e(.9,.9)},"transformed+=dB*blink+dS*smile;",B2),h=xl(c,"cloth",{},"",G2),f=p=>xl(c,"hair",{map:Vr["hair"+p],normalMap:Vr["hn"+p],side:p===2?Kt:ys},"",V2),u=xl(c,"brow",{map:Vr.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",H2),d=xl(c,"eye",{map:Vr.eye},"",W2);this.mats=[l,h,u,d],this.parts=[];let m=(p,M,w,S)=>{let E=new Va(M,w);return E.bind(this.skel,new et),E.frustumCulled=!1,E.castShadow=!!S,E.receiveShadow=!S,this.tilt.add(E),S||this.parts.push([E,M,p]),E};if(this.body=m("skin"+i,Kh("skin"+i,i,a),l),this.eyes=m("eyes"+i,Kh("eyes"+i,i,a),d),this.brows=m("brows"+i,Kh("brows"+i,i,a),u),m("kit"+i,Ss["kit"+i],h),o!=="none"){let p=f($2[o]),M=`hair${i}_${o}`;this.mats.push(p),this.hair=m(M,Ss[M],p)}if(t.beard){let p=f(1);this.mats.push(p),m("beardM",Kh("beardM",i,a),p)}t.band&&m("",Ss[`band${i}_${o}`]||Ss[`band${i}_buzz`],h);let y=new Bn({colorWrite:!1,depthWrite:!1});this.shadow=m("",Ss["low"+i],y,!0),this.mats.push(y),this.mat=l;let g=l.dispose.bind(l);l.dispose=()=>{g();for(let p of this.mats)p!==l&&p.dispose()},this.headS=t.headS||1,this.pose=rs(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,o]of this.parts)s.geometry=i&&o?L2(r,o,i):r;this.brows.visible=t>0,this.shadow.geometry=Ss[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[A.ry],this.tilt.rotation.set(e[A.rpitch],0,e[A.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),Yh(this.bones,e,this.kind),this.bones[C0].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}};function ei(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=W0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let m=W0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function W0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new dt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let y=h.getComponent(u,m);a.setComponent(u+f,m,y)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var gr=(n,e,t,i=!0)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Us(s);return i&&(r.colorSpace=Sn),r.anisotropy=8,r};function vl(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z2="Lilita One, Arial Black, sans-serif";var K2=()=>gr(64,64,n=>{n.clearRect(0,0,64,64),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(0,0,64,64)});function X0(n,e){return gr(2048,128,(t,i,s)=>{let r=0;n.forEach((o,a)=>{let c=i/n.length;t.fillStyle=e[a%e.length][0],t.fillRect(r,0,c+1,s),t.fillStyle=e[a%e.length][1],t.font="400 84px "+Z2,t.textAlign="center",t.textBaseline="middle",t.fillText(o,r+c/2,s/2+4,c-30),r+=c}),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,0,i,10)})}var q0="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function J2(n){let e=G0("crowd"),t=e.attributes.position.count,i=qh("C");Yh(i,n,"C");for(let m of i)m.updateMatrix();let s=jn.names.map(m=>new F(...jn.kinds.C.bones[m])),r=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),c=new F,l=new F,h=new F,f=new F,u=new F;for(let m=0;m<t;m++){c.fromBufferAttribute(e.attributes.position,m),f.fromBufferAttribute(e.attributes.normal,m),h.set(0,0,0),u.set(0,0,0);for(let y=0;y<4;y++){let g=e.attributes.skinWeight.getComponent(m,y);if(!g)continue;let p=e.attributes.skinIndex.getComponent(m,y);l.copy(c).sub(s[p]).applyMatrix4(i[p].matrix),h.addScaledVector(l,g),l.copy(f).applyQuaternion(i[p].quaternion),u.addScaledVector(l,g)}h.toArray(r,m*3),u.normalize().toArray(o,m*3),a[m]=e.attributes.za.getX(m)}let d=new Ft;return d.setAttribute("position",new dt(r,3)),d.setAttribute("normal",new dt(o,3)),d.setAttribute("zone",new dt(a,1)),d.setIndex(e.index),d}function Y0(n,e,t){let i=vl(3),s=new Ui,r=t?t.slice():[];if(!t){let u=(d,m)=>{for(let y=0;y<d;y++)i()<.9&&r.push(m(y))};for(let d=0;d<3;d++)for(let m of[-1,1])u(26,y=>[m*(ci+1.5+d*.95),.35+d*.5,-j+1+y*1.07+(i()-.5)*.4,-m*Math.PI/2]);for(let d=0;d<3;d++)u(18,m=>[-ci+.5+m*.93+(i()-.5)*.3,.35+d*.5,j+2.6+d*.95,Math.PI])}for(let u=r.length-1;u>0;u--){let d=i()*(u+1)|0;[r[u],r[d]]=[r[d],r[u]]}r.length=Math.min(r.length,e);let o=[0,1,2].map(u=>{let d=rs();return d[A.py]=-.02,u===0&&(d[A.AL]=d[A.AR]=2.7,d[A.AL+1]=d[A.AR+1]=.35,d[A.AL+3]=d[A.AR+3]=.4),u===1&&(d[A.AL]=d[A.AR]=1,d[A.AL+3]=d[A.AR+3]=1.2,d[A.AL+2]=d[A.AR+2]=.7),u===2&&(d[A.AL]=.2,d[A.AR]=2.6,d[A.AR+1]=.3,d[A.AR+3]=.5,d[A.AL+3]=1),J2(d)}),a=new zr;a.onBeforeCompile=u=>{u.uniforms.uT=n.time,u.uniforms.uH=n.hype,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],h=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new Be;for(let u=0;u<3;u++){let d=r.filter((M,w)=>w%3===u),m=new Wa(o[u],a,d.length),y=[new Float32Array(d.length*3),new Float32Array(d.length*3),new Float32Array(d.length*3)],g=new Float32Array(d.length),p=new Zt;d.forEach((M,w)=>{p.position.set(M[0],M[1],M[2]),p.rotation.y=M[3]+(i()-.5)*.6,p.scale.setScalar(.92+i()*.2),p.updateMatrix(),m.setMatrixAt(w,p.matrix),f.set(c[i()*c.length|0]).toArray(y[0],w*3),f.set(l[i()*l.length|0]).toArray(y[1],w*3),f.set(h[i()*h.length|0]).toArray(y[2],w*3),g[w]=i()}),m.geometry.setAttribute("iA",new ri(y[0],3)),m.geometry.setAttribute("iB",new ri(y[1],3)),m.geometry.setAttribute("iC",new ri(y[2],3)),m.geometry.setAttribute("iP",new ri(g,1)),m.frustumCulled=!1,s.add(m)}return s}function $0(n,e){let t=r=>new xs(r),i=[],s=K2();s.wrapS=s.wrapT=Fi;for(let r of[1,-1]){let o=[];for(let m of[-Wn,Wn]){let y=new oi(.06,.06,on,14);y.translate(m,on/2,0),o.push(y);let g=new oi(.03,.03,wi,8);g.rotateX(Math.PI/2),g.translate(m,.03,r*wi/2),o.push(g);let p=new oi(.03,.03,on,8);p.translate(m,on/2,r*wi),o.push(p)}let a=new oi(.06,.06,Wn*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,on,0),o.push(a);let c=e(ei(o),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*j;let l={hit:{value:new F(0,1,0)},amp:{value:0},ht:{value:9}},h=(m,y,g,p)=>{let M=new un(m,y,Math.ceil(m*6),Math.ceil(y*6)),w=M.attributes.uv;for(let S=0;S<w.count;S++)w.setXY(S,w.getX(S)*m/.13,w.getY(S)*y/.13);return M},f=ei([h(Wn*2,on).translate(0,on/2,r*wi),h(wi,on).rotateY(Math.PI/2).translate(Wn,on/2,r*wi/2),h(wi,on).rotateY(Math.PI/2).translate(-Wn,on/2,r*wi/2),h(Wn*2,wi).rotateX(Math.PI/2).translate(0,on,r*wi/2)]),u=new Bn({map:s,transparent:!0,side:Kt,opacity:.72,depthWrite:!1});u.onBeforeCompile=m=>{Object.assign(m.uniforms,l),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let d=new vt(f,u);d.position.z=r*j,d.renderOrder=4,n.add(d),i.push({k:r,u:l})}return i}function Z0(n){let e=(1+Math.sqrt(5))/2,t=new xs({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let i=new vt(new es(n,32,22),t);return i.castShadow=!0,i}function K0(){let e=new Ft,t=new Float32Array(156),i=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);e.setIndex(s),e.setAttribute("position",new dt(t,3)),e.setAttribute("al",new dt(i,1)),e.setAttribute("sd",new dt(new Float32Array(52).map((f,u)=>u%2?1:-1),1));let r=new Tn({transparent:!0,depthWrite:!1,side:Kt,blending:Os,uniforms:{c:{value:new Be("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new vt(e,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],c=new F,l=new F,h=new F;return o.push=(f,u,d,m)=>{for(let y of a)y[3]*=.95;if(a.length&&Math.hypot(a[0][0]-f,a[0][1]-u,a[0][2]-d)<.06){a[0][3]=Math.max(a[0][3],m*.5);return}a.unshift([f,u,d,m]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=f=>{for(let u=0;u<26;u++){let d=a[Math.min(u,a.length-1)]||[0,-9,0,0],m=a[Math.min(u+1,a.length-1)]||d;c.set(d[0]-m[0],d[1]-m[1],d[2]-m[2]),h.set(d[0],d[1],d[2]).sub(f.position),h.cross(c),h.lengthSq()>1e-7&&c.lengthSq()>1e-5?(h.normalize(),u&&h.dot(l)<0&&h.negate(),l.copy(h)):u||l.set(1,0,0);let y=1-u/25,g=.115*Math.pow(y,.7);t.set([d[0]+l.x*g,d[1]+l.y*g,d[2]+l.z*g,d[0]-l.x*g,d[1]-l.y*g,d[2]-l.z*g],u*6),i[u*2]=i[u*2+1]=u<a.length?d[3]*y*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},o}function J0(n=420){let e=new Qa,t=new un(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let i=new Float32Array(n*3),s=new Float32Array(n*4),r=new Float32Array(n*3),o=Array.from({length:n},()=>({l:0})),a=0;e.setAttribute("iP",new ri(i,3)),e.setAttribute("iC",new ri(s,4)),e.setAttribute("iS",new ri(r,3));let c=new Tn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new vt(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=new Be;return l.emit=(f,u,d,m,y)=>{for(let g=0;g<m;g++){let p=o[a];Object.assign(p,{x:f,y:u,z:d,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},y(g)),p.L=p.l,h.set(p.c),p.cr=h.r,p.cg=h.g,p.cb=h.b,a=(a+1)%n}},l.update=f=>{for(let u=0;u<n;u++){let d=o[u];if(d.l<=0){s[u*4+3]=0;continue}d.l-=f;let m=Math.exp(-f*d.d);d.vx*=m,d.vz*=m,d.vy=d.vy*m-d.g*f,d.x+=d.vx*f,d.y=Math.max(.02,d.y+d.vy*f),d.z+=d.vz*f,d.r+=d.w*f,i[u*3]=d.x,i[u*3+1]=d.y,i[u*3+2]=d.z,s[u*4]=d.cr,s[u*4+1]=d.cg,s[u*4+2]=d.cb,s[u*4+3]=Math.min(1,d.l/d.L*2)*(d.a||1),r[u*3]=d.s*(d.grow?1+d.grow*(1-d.l/d.L):1),r[u*3+1]=d.r,r[u*3+2]=d.q}for(let u of["iP","iC","iS"])e.attributes[u].needsUpdate=!0},e.instanceCount=n,l}var Ve=n=>document.querySelector(n),xr=location.hash.includes("test"),j0=()=>innerWidth/innerHeight<.8;function Q0(n){let e=null;window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(e=i.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&n(r.text)})});let t=i=>{try{e&&e.postMessage(i)}catch{}};return{get on(){return!!e},award(i){return e?(t({type:"award",ref:i}),!0):!1},where(i){t({type:"where",place:i})}}}var eg=(n,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),i="kickademy."+n+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(i)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(i,JSON.stringify(s))}catch{}}]},bd={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:tg,cos:ng,abs:j2,min:Md,max:ig,PI:Q2,exp:sg}=Math,eM=(n,e,t)=>n+(e-n)*t,rg=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Sd=[{pr:rg?1.6:1.75,sh:rg?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function og({key:n="x",fog:e="#8a4f78",R:t=.115,blobs:i=60}={}){let s="kickademy."+n+".quality",r=0;try{r=xr?0:Math.min(4,ig(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let o=new Uh({canvas:Ve("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:xr});o.toneMapping=el,o.shadowMap.enabled=!0,o.shadowMap.type=Dr;let a=new Ao;a.fog=new Ir(e,45,150);let c=new Kn(46,1,.1,260),l=new Ao,h=new vt(new es(10,24,16),new Tn({side:rn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:q0+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));l.add(h);for(let[b,z]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let C=new vt(new un(2.4,1.1),new Bn({color:new Be(14,13,11.5),side:Kt}));C.position.set(b,5.2,z),C.lookAt(0,0,0),l.add(C)}let f=new Bo(o);a.environment=f.fromScene(l,.02).texture,f.dispose();let u=Z0(t),d=K0(),m=J0();a.add(u,d,m);let y=new Us(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let b=y.image.getContext("2d"),z=b.createRadialGradient(32,32,2,32,32,32);z.addColorStop(0,"rgba(5,8,30,.75)"),z.addColorStop(1,"rgba(5,8,30,0)"),b.fillStyle=z,b.fillRect(0,0,64,64),y.needsUpdate=!0}let g=Array.from({length:i},()=>{let b=new vt(new un(1,1).rotateX(-Q2/2),new Bn({map:y,transparent:!0,depthWrite:!1}));return b.renderOrder=1,b.visible=!1,a.add(b),b}),p={p:new F(0,8,-10),t:new F,f:46,shake:0,snap:!0},M=new F,w=new F,S=new si,E=new F,T=b=>isFinite(b.x+b.y+b.z),x={r:o,scene:a,cam:c,ball:u,trail:d,sparks:m,C:p,players:[],key:null,get lv(){return r},size(){let b=innerWidth,z=innerHeight,C=Sd[r];o.setPixelRatio(Md(devicePixelRatio||1,C.pr)),o.setSize(b,z,!1),c.aspect=b/z,c.updateProjectionMatrix();let L=x.key;L&&L.shadow.mapSize.x!==C.sh&&(L.shadow.mapSize.set(C.sh,C.sh),L.shadow.map&&(L.shadow.map.dispose(),L.shadow.map=null)),x.onsize&&x.onsize(r)},camera(b,z){if(!T(z.p)||!T(z.t)||!isFinite(z.f))return;(!T(p.p)||!T(p.t)||!isFinite(p.f))&&(p.snap=!0);let C=p.snap?1:1-sg(-b*(z.k||4.5));p.p.lerp(z.p,C),p.t.lerp(z.t,C),p.f=p.snap?z.f:eM(p.f,z.f,C),p.snap=!1,p.shake*=sg(-b*7),c.position.copy(p.p),p.shake>.002&&c.position.add(M.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),c.lookAt(p.t),j2(c.fov-p.f)>.01&&(c.fov=p.f,c.updateProjectionMatrix()),c.updateMatrixWorld()},roll(b,z,C){E.copy(u.position),u.position.set(b,z,C);let L=b-E.x,D=C-E.z,O=Math.hypot(L,D);O>1e-5&&O<2&&(w.set(D/O,0,-L/O),S.setFromAxisAngle(w,O/t),u.quaternion.premultiply(S))},shadows(){let b=0,z=(C,L,D,O)=>{let P=g[b];P&&(b++,P.visible=!0,P.position.set(C,.009,L),P.scale.set(O,1,O),P.material.opacity=ig(0,1-D*1.6))};for(let C of x.players){if(!C.pl.group.visible)continue;let L=C.pl.group.position,D=C.pl.group.rotation.y,O=C.pose;for(let P of[A.L,A.R]){let W=O[P],K=O[P+2]+.03;z(L.x+W*ng(D)+K*tg(D),L.z-W*tg(D)+K*ng(D),O[P+1]-.085+O[A.ry],.42)}}for(u.visible&&z(u.position.x,u.position.z,(u.position.y-t)*.35,.42);b<g.length;b++)g[b].visible=!1},detail(b){for(let z of x.players){let C=z.pl.group.position,L=Math.hypot(C.x-c.position.x,C.y-c.position.y,C.z-c.position.z)*c.fov,D=L<520?Sd[r].d:0;z.dw!==D&&(z.dw=D,z.pl.detail(D))}},confetti(b,z,C=130){let L=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];m.emit(0,0,0,C,()=>({x:b+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:z+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:L[Math.random()*6|0]}))},dust(b,z,C,L="#cfd6ff"){m.emit(0,0,0,C,()=>({x:b+(Math.random()-.5)*.25,y:.05,z:z+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:L}))},draw(){o.render(a,c)},run(b,z=()=>!0){let C=0,L=0,D=0,O=P=>{requestAnimationFrame(O);let W=Md(.5,(P-C)/1e3||.016);if(C=P,!document.hidden&&(b(Md(.05,W)),x.draw(),L+=W,D++,D>=70||L>1.6)){let K=L/D;if(L=D=0,K>.0265&&r<Sd.length-1&&z()){r++;try{localStorage.setItem(s,String(r))}catch{}x.size()}}};requestAnimationFrame(O)}};return addEventListener("resize",()=>x.size()),Ve("#c").addEventListener("webglcontextlost",b=>{b.preventDefault();let z=document.createElement("div");z.id="load",z.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",z.onclick=()=>location.reload(),document.body.append(z)}),x}var{sin:MA,cos:SA,abs:wA,min:TA,max:AA,hypot:EA,atan2:RA,PI:CA,sign:PA,sqrt:IA,exp:LA}=Math;var ag=1.5,lg=2.1;var wd=[7.4,5.8],cg=[4.2,2.1],hg=3.6;var Ct=ci+ag,It=j+lg,_l=[{id:"park",name:"Lakeside Ground",top:"#3f6fd1",mid:"#f2a66b",low:"#ffd9a0",key:"#ffe2b8",kp:2.7,sun:[-9,9,-8],hemi:["#cfe0ff","#5b7a48",.95],env:.75,grass:["#4c9a3c","#5aab47"],tiers:1,roof:0,ex:1.02,fog:"#e8b68e",seat:"#31508f"},{id:"city",name:"City Stadium",top:"#060a22",mid:"#101a48",low:"#24336f",key:"#f3f6ff",kp:2.9,sun:[7,14,-8],hemi:["#9fb4ff","#2c4a34",.72],env:.55,grass:["#2f8a3e","#3b9b49"],tiers:2,roof:1,ex:1.08,fog:"#182350",seat:"#24306e",night:1},{id:"winter",name:"Northern Arena",top:"#7fa3c9",mid:"#c3d6e8",low:"#f0f5fa",key:"#fff8ee",kp:2.3,sun:[8,12,-6],hemi:["#eaf3ff","#8fa3b0",1.15],env:.85,grass:["#3f8f55","#4b9d61"],tiers:2,roof:1,ex:1,fog:"#d6e4f0",seat:"#7a2331",snow:1}];function tM(n){let e=Math.min(44,Math.floor(2040/(It*2+3))),t=(Ct*2+3)*e,i=(It*2+3)*e,s=gr(t,i,r=>{r.save(),r.translate(t/2,i/2),r.scale(e,e);for(let a=0;a<18;a++)r.fillStyle=n.grass[a%2],r.fillRect(-Ct-2,-It+a*It/9,Ct*2+4,It/9+.02);r.fillStyle=n.grass[1],r.fillRect(-Ct-2,-It-2,Ct*2+4,2),r.fillRect(-Ct-2,It,Ct*2+4,2);let o=vl(9);for(let a=0;a<5200;a++)r.fillStyle=o()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-Ct-1.5+o()*(Ct*2+3),-It-1.5+o()*(It*2+3),.03,.1+o()*.1);if(n.snow)for(let a=0;a<500;a++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((o()<.5?-1:1)*(Ct-.1+o()*1.4),-It+o()*It*2,.1+o()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-ci,-j,ci*2,j*2),r.beginPath(),r.moveTo(-ci,0),r.lineTo(ci,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let a of[-1,1]){let c=(h,f)=>r.strokeRect(-h,a>0?j-f:-j,h*2,f);c(...wd),c(...cg),r.beginPath(),r.arc(0,a*(j-hg),.12,0,7),r.fill(),r.beginPath();let l=a>0?-Math.PI/2:Math.PI/2;r.arc(0,a*(j-wd[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let h of[-1,1]){r.beginPath();let f=Math.atan2(-a,-h);r.arc(h*ci,a*j,.7,f-Math.PI/4,f+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function nM(n,e){let t=vl(21),i=gr(1024,512,(s,r,o)=>{s.fillStyle=e,s.fillRect(0,0,r,o);let a=8,c=26;for(let l=0;l<a;l++)for(let h=-1;h<r/c+1;h++){let f=h*c+l%2*13,u=l*o/a;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(f,u+54,c,10),t()<.1)continue;let d=t()<.42?n[t()*n.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][t()*8|0],m=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][t()*5|0],y=t()<.24;s.fillStyle=d,s.beginPath(),s.roundRect(f+4,u+27+(y?-3:0),18,36,7),s.fill(),s.strokeStyle=y?m:d,s.lineWidth=5,s.lineCap="round",s.beginPath(),y&&(s.moveTo(f+6,u+32),s.lineTo(f+2,u+12),s.moveTo(f+20,u+32),s.lineTo(f+24,u+12)),s.stroke(),s.fillStyle=m,s.beginPath(),s.arc(f+13,u+19+(y?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][t()*5|0],s.beginPath(),s.arc(f+13,u+16.5+(y?-3:0),7.6,Math.PI,0),s.fill()}});return i.wrapS=i.wrapT=Fi,i.anisotropy=4,i}function ug(n,e,t){let i=_l[e]||_l[0],s={time:{value:0},hype:{value:.1}},r=I=>new xs(I),o=[],a=I=>(n.add(I),o.push(I),I),c=(I,B,q={})=>{let se=new vt(I,B);return se.receiveShadow=q.rs!==!1,se.castShadow=!!q.cs,a(se)};n.fog=new Ir(i.fog,55,170),a(new vt(new es(150,32,20),new Tn({side:rn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Be(i.top)},b:{value:new Be(i.mid)},c:{value:new Be(i.low)},n:{value:i.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:tM(i),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=I=>{I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new un(Ct*2+3,It*2+3).rotateX(-Math.PI/2),l),c(new un(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:i.snow?"#93a5b8":"#39424f",roughness:1}));let h=$0({add:a},c),f=X0(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),u=I=>r({map:I,roughness:.42,emissive:"#ffffff",emissiveMap:I,emissiveIntensity:i.night?.4:.16}),d=[],m=(I,B,q,se,Ee)=>{let Y=f.clone();Y.repeat.set(Ee,1),Y.needsUpdate=!0;let oe=c(new un(I,gl),u(Y));oe.position.set(B,gl/2,q),oe.rotation.y=se;let be=c(new Gn(I,.07,.14),r({color:"#f4f7fb",roughness:.4}));return be.position.set(B,gl+.02,q),be.rotation.y=se,[oe,be]};m(It*2,Ct,0,-Math.PI/2,1.7),m(It*2,-Ct,0,Math.PI/2,1.7);for(let I of[1,-1]){let B=m(Ct*2,0,I*It,I>0?Math.PI:0,1.15);I<0&&d.push(...B)}{let I=[],B=[];for(let q of[-1,1])for(let se of[-1,1]){let Ee=new oi(.018,.018,1.05,6);Ee.translate(q*ci,.525,se*j),I.push(Ee);let Y=new un(.34,.24);Y.translate(.17,.92,0),Y.rotateY(se>0?.5:-.5),Y.translate(q*ci,0,se*j),B.push(Y)}c(ei(I),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(ei(B),r({color:"#ffd23f",roughness:.8,side:Kt}),{cs:!0})}let y=nM(t.colors,i.seat),g=new zr({map:y,emissive:"#ffffff",emissiveMap:y,emissiveIntensity:i.night?.1:.04});g.onBeforeCompile=I=>{I.uniforms.uT=s.time,I.uniforms.uH=s.hype,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],M=[],w=[],S=[],E=(I,B,q,se,Ee,Y,oe)=>{let be=oe*.92,Ce=oe*.62,Se=[];for(let Ue=0;Ue<oe;Ue++){let ut=new un(I,1.12,Math.ceil(I/3),1),gt=ut.attributes.uv,rt=(oe-1-Ue)%8/8;for(let Nt=0;Nt<gt.count;Nt++)gt.setXY(Nt,gt.getX(Nt)*I/21+Ue*.137,rt+gt.getY(Nt)/8);ut.translate(0,Ee+Ue*.62+.4,-Y-Ue*.92-.3),ut.rotateY(se),ut.translate(B,0,q),M.push(ut);let Yt=new Gn(I,.12,.92);Yt.translate(0,Ee+Ue*.62-.08,-Y-Ue*.92-.4),Yt.rotateY(se),Yt.translate(B,0,q),p.push(Yt)}let qe=new Gn(I,1.15,.25);qe.translate(0,Ee-.45,-Y+.05),qe.rotateY(se),qe.translate(B,0,q),p.push(qe);let zt=new Gn(I,Ce+Ee+1.4,.3);return zt.translate(0,(Ce+Ee+1.4)/2-.5,-Y-be-.2),zt.rotateY(se),zt.translate(B,0,q),p.push(zt),[Y+be,Ee+Ce]};for(let[I,B,q,se]of[[It*2+9,-Ct-1.2,0,Math.PI/2],[It*2+9,Ct+1.2,0,-Math.PI/2],[Ct*2+6,0,It+2.4,Math.PI]]){let[Ee,Y]=E(I,B,q,se,1.75,2,8);if(i.tiers>1&&([Ee,Y]=E(I,B,q,se,Y+1.7,Ee-1.4,9)),i.roof){let oe=new Gn(I+2,.35,8.5);oe.rotateX(.1),oe.translate(0,Y+3.6,-Ee+3.2),oe.rotateY(se),oe.translate(B,0,q),w.push(oe);for(let be=-3;be<=3;be++){let Ce=new oi(.12,.12,4,6);Ce.translate(be*I/6.6,Y+1.7,-Ee-.05),Ce.rotateY(se),Ce.translate(B,0,q),S.push(Ce)}}}c(ei(M),g,{rs:!1}),c(ei(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})),w.length&&(c(ei(w),r({color:i.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(ei(S),r({color:"#8a93b5",roughness:.5,metalness:.5})));{M.length=p.length=0;let[I,B]=E(Ct*2+6,0,-It-2.4,0,1.75,2,8);i.tiers>1&&E(Ct*2+6,0,-It-2.4,0,B+1.7,I-1.4,9),d.push(c(ei(M),g,{rs:!1}),c(ei(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let T=vl(5),x=[];for(let I of[-1,1])for(let B=0;B<2;B++)for(let q=0;q<46;q++)T()<.9&&x.push([I*(Ct+1.6+B*.8),.35+B*.42,-It+.8+q*1.2+(T()-.5)*.4,-I*Math.PI/2]);for(let I=0;I<2;I++)for(let B=0;B<32;B++)T()<.92&&x.push([-Ct+.9+B*1.12,.35+I*.42,It+2.5+I*.8,Math.PI]);let b=[];for(let I=0;I<2;I++){for(let q of[-1,1]){let se=new Gn(.8,.35+I*.42,It*2+2);se.translate(q*(Ct+1.6+I*.8),(.35+I*.42)/2,0),b.push(se)}let B=new Gn(Ct*2+2,.35+I*.42,.8);B.translate(0,(.35+I*.42)/2,It+2.5+I*.8),b.push(B)}c(ei(b),r({color:i.seat,roughness:.8}));let z=a(Y0(s,240,x)),C=[],L=[];for(let[I,B]of[[Ct+13,It+10],[-Ct-13,It+10],[Ct+15,-4],[-Ct-15,-4]]){let q=i.tiers>1?21:15,se=new oi(.22,.34,q,10);se.translate(I,q/2,B),C.push(se);let Ee=Math.atan2(-I,-B*.5),Y=new Gn(5,2.8,.4);Y.rotateX(.4),Y.rotateY(Ee),Y.translate(I,q+1,B),C.push(Y);for(let oe=0;oe<6;oe++)for(let be=0;be<3;be++){let Ce=new Io(.33,12);Ce.translate((oe-2.5)*.8,(be-1)*.84,.22),Ce.rotateX(.4),Ce.rotateY(Ee),Ce.translate(I,q+1,B),L.push(Ce)}if(i.night){let oe=new Eo(new kr({map:t.glow,blending:Os,depthWrite:!1,fog:!1}));oe.position.set(I*.98,q+1,B*.98),oe.scale.setScalar(15),a(oe)}}c(ei(C),r({color:"#59628a",roughness:.5,metalness:.5})),c(ei(L),new Bn({color:i.night?new Be(4.5,4.4,4.1):new Be("#f2f4f8")}),{rs:!1});let D=null;if(i.snow){let B=new Ft,q=new Float32Array(700*3);for(let se=0;se<700;se++)q[se*3]=(T()-.5)*34,q[se*3+1]=T()*14,q[se*3+2]=(T()-.5)*46;B.setAttribute("position",new dt(q,3)),D=a(new Xa(B,new Tn({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),D.frustumCulled=!1}let O=new Nr(i.key,i.kp);O.castShadow=!0,O.shadow.mapSize.set(2048,2048),Object.assign(O.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),O.shadow.normalBias=.03,O.shadow.bias=-4e-4,O.shadow.radius=3,a(O),a(O.target),a(new ko(...i.hemi));let P=new Nr(i.night?"#8fb0ff":i.mid,.9);P.position.set(-8,6,14),a(P);let W=[];z.traverse(I=>{I.isInstancedMesh&&W.push([I,I.count])});let[K,Z,re]=i.sun;return{u:s,nets:h,key:O,near:d,place:i,crowdShare(I){for(let[B,q]of W)B.count=Math.round(q*I)},hitNet(I,B,q,se){let Ee=h.find(Y=>Y.k===I);Ee.u.hit.value.set(B,q,I*wi),Ee.u.amp.value=se,Ee.u.ht.value=0},update(I,B){s.time.value+=I;for(let q of h)q.u.ht.value+=I;O.position.set(B.x*.5+K,Z+4,B.z+re),O.target.position.set(B.x*.5,0,B.z),O.target.updateMatrixWorld()},dispose(){for(let I of o)n.remove(I),I.traverse&&I.traverse(B=>{B.geometry&&B.geometry.dispose();let q=B.material;if(q){for(let se of["map","emissiveMap"])q[se]&&q[se]!==t.glow&&q[se].dispose();q.dispose()}}),I.shadow&&I.shadow.map&&I.shadow.map.dispose()}}}var Td=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],fg=null,jh=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},iM=()=>"kickademy.hero."+jh(),dg={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},Zo=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+jh())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};function Ad(n){let e=Ko(n),t=Zo(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in dg.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,o=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:dg[e][s])+(o>0?Math.min(2,o):0))}return i}var Ko=(n="kian")=>{let e=fg;try{e=localStorage.getItem(iM())||fg}catch{}return Td.some(t=>t.id===e)?e:n};var Ed=n=>{let e=Ko(n);return Td.find(t=>t.id===e)},mg=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],pg=()=>"kickademy.spend."+jh(),sM=n=>{let e=Zo(),t=e&&e.heroes[Ko(n)];return t&&t.free>0?+t.free:0};function rM(n,e){let t=Zo(),i=Ko(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!mg.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(pg())||"[]");r.push([i,n]),localStorage.setItem(pg(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+jh(),JSON.stringify(t))}catch{return!1}return!0}function oM(n,e){let t=Zo();if(!t)return"";let i=Ko(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,o=Ad(n),a=sM(n),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${mg.map(([l,h])=>{let f=+s.skills[l]||0,u=o[l]-f;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${o[l]} of ${r+2}">${Array.from({length:r+2},(d,m)=>`<i class="${m<f?"on":m<f+u?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${l}" ${f>=r?"disabled":""} aria-label="Add a point to ${h}">${f>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");rM(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=oM(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var gg=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ai=(n,e,t,i,s,r,o,a,c,l,h={})=>({id:n,name:e,role:t,cost:i,look:{head:s,skin:gg[r],hair:o,hairColor:a,iris:h.iris||"#4a2c17",girl:c,freckles:h.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),xg=[Ai("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Ai("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Ai("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Ai("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Ai("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Ai("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Ai("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Ai("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Ai("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Ai("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Ai("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Ai("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var an=(n,e,t,i,s,r,o,a,c,l,h,f,u={})=>({id:n,name:e,nick:t,role:i,tier:s,power:r,cost:0,look:{head:o,skin:a,hair:c,hairColor:l,iris:u.iris||"#4a2c17",girl:h,freckles:u.freckles,band:u.band,boots:u.boots},sk:{shot:f[0],dribble:f[1],pass:f[2],speed:f[3],save:f[4]}}),aM=[an("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),an("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),an("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),an("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),an("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),an("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),an("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),an("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),an("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),an("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),an("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),an("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),an("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),an("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),an("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),an("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),an("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),an("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),an("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),an("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];xg.push(...aM);var Jo=(n,e,t,i,s,r,o,a,c={})=>Ai(n,e,t,0,i,s,r,o,a,t==="Defender"?[1,2,3,3,1]:t==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),lM=[Jo("jo","Jo","Defender","max",1,"short","#3a2215",0),Jo("bea","Bea","Defender","zuri",3,"tail","#17100c",1),Jo("ali","Ali","Defender","kian",2,"side","#17100c",0),Jo("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),Jo("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),Jo("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var yg=n=>xg.find(e=>e.id===n)||lM.find(e=>e.id===n);var cM=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],Rd=(n,e)=>{let t=cM[(e*5+n*3)%16];return{name:t[0],look:{head:t[1],skin:gg[t[2]],hair:t[3],hairColor:t[4],girl:t[5]}}};var vg=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var Id="../sound/",ln=null,eu=null,ea=null,tu=null,as=null,Cd=null,jo=new Map,su=()=>ln.currentTime,ta=Math.random,uM=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},fM=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},yr=uM("kickademy.voice",!0),Ld=!0,kd=!0;function Mg(n,e){if(ln!==n){ln=n,eu=e,ea=ln.createGain(),ea.gain.value=0,ea.connect(eu),tu=ln.createGain(),tu.gain.value=1.05,tu.connect(eu),mM(),Tl(),ia();for(let t of["pointerup","keydown"])addEventListener(t,Al,{passive:!0})}}var Tl=()=>Cd=Cd||fetch(Id+"voice.json?v=5").then(n=>n.ok?n.json():Promise.reject()).then(n=>as=n).catch(()=>{Cd=null,as=null}),dM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Sg="floodlights",bl=[],$t=null,_g=null,$s="",Pd=!1,zd=.3,wl=1,iu=0,wg=!1,Tg=n=>{Sg=n},pM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function mM(){$t=new Audio,$t.preload="auto",$t.src=pM,_g=ln.createMediaElementSource($t),_g.connect(ea),$t.addEventListener("ended",()=>{$s&&(clearTimeout(iu),iu=setTimeout(ia,1800))}),$t.play().catch(()=>{})}var Ag=()=>Ld&&!wg&&!document.hidden,Al=()=>{Ag()&&$t&&$s&&$t.paused&&!$t.ended&&$t.play().catch(()=>{})};async function ia(){if(!(!ln||Pd||!Ag())){Pd=!0;try{nu||(bl=[Sg]),bl.length||(bl=dM.filter(i=>i!==nu).sort(()=>ta()-.5));let n=bl[0],e=await fetch(Id+n+".mp3?v=5");if(!e.ok)throw 0;let t=await e.blob();bl.shift(),nu=n,$s&&URL.revokeObjectURL($s),$s=URL.createObjectURL(new Blob([t],{type:"audio/mpeg"})),$t.src=$s,Hr(!0),Al()}catch{clearTimeout(iu),iu=setTimeout(ia,2e4)}finally{Pd=!1}}}var nu="";function Hr(n){ea&&ea.gain.setTargetAtTime(Ld?zd*wl:0,su(),n?.05:.4)}function Nd(n){zd=n,Hr()}function Eg(n){Ld=n,Hr(!0),ln&&(n?$s&&!$t.ended?Al():ia():$t.pause())}function Rg(n){kd=n,Hr(!0),n||sa()}function Cg(n){wg=n,ln&&(n?$t.pause():$s&&!$t.ended?Al():ia())}document.addEventListener("visibilitychange",()=>{$t&&(document.hidden?($t.pause(),sa()):$s&&!$t.ended?Al():ia())});function Dd(n){let e=as&&as[n];if(!e||!ln)return null;let t=jo.get(e);return t||(t=fetch(Id+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>ln.decodeAudioData(i,s,r))),jo.set(e,t),t.catch(()=>jo.delete(e)),jo.size>90&&jo.delete(jo.keys().next().value)),t}var na=n=>!!(as&&as[n]);var Pg=[],Sl=null,Qo=-1,Ml=0,Ig=0;function sa(){if(Ml++,Sl){try{Sl.stop()}catch{}Sl=null}Qo=-1,wl=1,Hr()}async function Lg(n,e=2,t=1){if(!yr||!kd||!ln||document.hidden)return!1;await Tl(),n=[].concat(n);for(let s of n)na(s)||Pg.push(s);if(n=n.filter(na),!n.length||Qo>=0&&e<=Qo&&e<3)return!1;sa();let i=Ml;Qo=e;try{for(let s of n){let r=await Dd(s);if(i!==Ml)return!1;if(r&&(wl=.42,Hr(),await new Promise(o=>{let a=ln.createBufferSource(),c=ln.createGain();c.gain.value=t,a.buffer=r,a.connect(c),c.connect(tu),a.onended=o,setTimeout(o,r.duration*1e3+400),Sl=a,a.start(),window.__snd&&window.__snd.said.push(s)}),i!==Ml))return!1}}catch{}return i===Ml&&(Sl=null,Qo=-1,wl=1,Hr(),Ig=ln?su():0),!0}var gM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},Qh={};function bg(n){if(!as)return null;let e=Qh[n];if(!e||!e.length){e=[];for(let i=0;na((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>ta()-.5),e.length>1&&e[0]===Qh[n+"!"]&&e.push(e.shift()),Qh[n]=e}if(!e.length)return null;let t=e.shift();return Qh[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Pn(n,e=[]){let t=gM[n]||[2,1,0];if(!yr||!ln||!as){ln&&Tl();return}if(ta()>t[1]||t[0]<3&&su()-Ig<t[2])return;let i=[bg(n),...[].concat(e).map(s=>s&&(na(s)?s:bg(s)))].filter(Boolean);return Lg(i,t[0])}var kg=n=>Tl().then(()=>{if(!yr)return;Object.keys(as||{}).filter(t=>n.some(i=>t.startsWith("c."+i+".")||t.startsWith(i+"."))).slice(0,70).forEach((t,i)=>setTimeout(()=>Dd(t),i*60))});function xM(n,e,t,i){if(!n)return Pn("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],o=[];return e&&na("n."+e+".0")&&ta()<.75?o.push("n."+e):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&ta()<.6&&o.push("again"),ta()<.45&&o.push("emmagoal"),Pn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",o)}async function hi(n,e=1,t={}){if(!ln||!kd)return null;await Tl();try{let i=await Dd("x."+n);if(!i)return null;let s=ln.createBufferSource(),r=ln.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||eu),s.start(su()+(t.at||0)),{n:s,g:r}}catch{return null}}var Ud=n=>na("x."+n);var zg=()=>yr;function yM(n){yr=n,fM("kickademy.voice",n),n||sa()}document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(yM(!yr),e.textContent="Voices "+(yr?"on":"off"),e.setAttribute("aria-pressed",yr))});var vM=()=>({song:nu,playing:!!$t&&!$t.paused,time:$t?$t.currentTime:0,prio:Qo,lvl:zd,duck:wl,map:as?Object.keys(as).length:0});location.hash.startsWith("#test")&&(window.__snd={state:vM,say:Lg,call:Pn,goalCall:xM,said:[],get missing(){return[...new Set(Pg)]}});var Lt=null,ui,ra,Wr,Dg=!0,ru,ou,Fd=!1,Od="menu",oa=()=>Lt.currentTime;function Bd(){if(!Lt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n}catch{return}ui=Lt.createGain(),ui.gain.value=Dg?.8:0;let e=Lt.createDynamicsCompressor();ui.connect(e),e.connect(Lt.destination),ru=Lt.createBuffer(1,Lt.sampleRate*3,Lt.sampleRate);let t=ru.getChannelData(0),i=0;for(let r=0;r<t.length;r++){let o=Math.random()*2-1;i=.97*i+.03*o,t[r]=o*.35+i*3}let s=Lt.createBufferSource();s.buffer=ru,s.loop=!0,Wr=Lt.createBiquadFilter(),Wr.type="bandpass",Wr.frequency.value=620,Wr.Q.value=.6,ra=Lt.createGain(),ra.gain.value=.05,s.connect(Wr),Wr.connect(ra),ra.connect(ui),s.start(),Nd(Bg[Od]||.2),Mg(Lt,e),hi("crowd",1,{loop:!0,out:ou=Lt.createGain()}).then(r=>{r&&(Fd=!0,ou.connect(ui),ou.gain.value=.05)})}Lt.state==="suspended"&&Lt.resume().catch(()=>{})}function Gd(n){Dg=n,Rg(n),ui&&ui.gain.setTargetAtTime(n?.8:0,oa(),.03)}function Ug(n){Cg(n),Lt&&(n?Lt.suspend():Lt.resume()).catch(()=>{})}function Fg(n){ra&&(Fd&&ou.gain.setTargetAtTime(.05+n*.55,oa(),.3),ra.gain.setTargetAtTime((.035+n*.26)*(Fd?.35:1),oa(),.25),Wr.frequency.setTargetAtTime(560+n*500,oa(),.3))}function In(n,e,t,i=1,s="bandpass",r,o=0){if(!Lt)return;let a=Lt.createBufferSource(),c=Lt.createBiquadFilter(),l=Lt.createGain(),h=oa()+o;a.buffer=ru,c.type=s,c.frequency.setValueAtTime(t,h),r&&c.frequency.exponentialRampToValueAtTime(r,h+n),c.Q.value=i,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.004),l.gain.exponentialRampToValueAtTime(8e-4,h+n),a.connect(c),c.connect(l),l.connect(ui),a.start(h,Math.random()*2),a.stop(h+n+.02)}function Xn(n,e,t,i="sine",s,r=0){if(!Lt)return;let o=Lt.createOscillator(),a=Lt.createGain(),c=oa()+r;o.type=i,o.frequency.setValueAtTime(n,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+e),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(t,c+.005),a.gain.exponentialRampToValueAtTime(8e-4,c+e),o.connect(a),a.connect(ui),o.start(c),o.stop(c+e+.02)}var Og={step(n){In(.045,.035+.05*n,620,.9,"bandpass",300)},clap(){for(let n=0;n<3;n++)for(let e=0;e<5;e++)In(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][n]+e*.008)},chant(){for(let n=0;n<3;n++){for(let e of[0,.45,.9,1.125,1.35])hi("claps",.5,{at:n*1.8+e,out:ui});hi("hey",.55,{at:n*1.8+1.35,out:ui})}},call(){Math.random()<.22&&hi("pal"+(Math.random()*8|0),.5,{out:ui})},kick(n=.7){Xn(150,.13,.75*n+.2,"sine",48),In(.06,.5*n+.15,1900,.8)},pass(){Xn(170,.08,.4,"sine",70),In(.04,.25,1500)},tap(){Xn(190,.05,.13,"sine",110)},bounce(n=4){Xn(125,.09,Math.min(.4,n*.06),"sine",60),In(.03,Math.min(.2,n*.03),900)},wall(n=8){let e=Math.min(.6,n*.045);Xn(92,.16,e,"triangle",58),In(.12,e*.7,380,.8)},fence(n=6){let e=Math.min(.35,n*.04);In(.5,e,3600,3),In(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){Xn(830,.7,.4,"triangle"),Xn(1370,.5,.22),In(.05,.5,2500)},net(){In(.42,.5,2600,.7,"bandpass",900)},save(){In(.1,.6,700,.8),Xn(210,.1,.4,"sine",90)},tackle(){In(.22,.32,1200,.6,"bandpass",500)},skill(){In(.18,.2,1800,1.2,"bandpass",4200)},dive(){In(.25,.2,900,.7,"bandpass",300)},whistle(n=1){for(let e=0;e<n;e++)Xn(2350,e===n-1&&n>1?.55:.22,.16,"square",2290,e*.3),Xn(2480,e===n-1&&n>1?.55:.22,.12,"square",2410,e*.3)},goal(){let n=Ud("roar");n&&hi("roar",1,{out:ui}),In(2.8,n?.2:.75,760,.5,"bandpass",620),In(2.2,n?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Ud("ooh")){hi("ooh",.6,{out:ui});return}In(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((n,e)=>Xn(n,.28,.22,"triangle",n,.12*e))},lose(){[440,392,330].forEach((n,e)=>Xn(n,.35,.16,"triangle",n,.18*e))},ui(){Xn(620,.06,.16,"triangle",900)},tick(){Xn(1100,.05,.14,"square")}},Bg={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Xr(n){n!==Od&&(Od=n,Nd(Bg[n]||.2))}function Vd(n){Eg(n)}var Gg=n=>{let e=[392,494,587,784][n];Xn(e,.32,.22,"triangle",e,0),Xn(e*2,.2,.06,"sine",e*2,0)};var bM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ne=(n,e,t,i,s,r,o,a,c,l)=>({id:n,name:e,nick:t,role:i,tier:s,power:r,st:{sh:o[0],df:o[1],ps:o[2],sp:o[3]},w:a,f:c,look:l&&{head:l[0],skin:bM[l[1]],hair:l[2],hairColor:l[3],girl:l[4],iris:l[5]||"#4a2c17",boots:l[6]||"#ffffff",freckles:l[7]}}),Hd=[Ne("omar","Omar","Cat Hands","K","r","cat",[8,5,5,4],"Flies to every shot. Kicks the ball away in panic.","tara"),Ne("freya","Freya","Snow Leopard","K","s","cat",[9,6,5,5],"Cold as ice in goal. Doesn\u2019t say much to her defenders.","rex"),Ne("blaze","Blaze","The Octopus","K","l","cat",[10,6,7,6],"Eight arms, or it feels like it. Wants to be the only legend.",""),Ne("gigi","Gigi","Long Throw","K","r","throw",[6,5,9,4],"Throws the ball to the halfway line. Shots can surprise her.","pax",["lina+max*.3",2,"tail","#17100c",1]),Ne("bruno","Bruno","Big Gloves","K","r","sky",[7,7,4,3],"Catches every high ball. Slow to get down.","gus",["max+kofi*.3",3,"short","#120c09",0]),Ne("wren","Wren","Quick Feet","K","r","sweep",[6,8,7,8],"Runs out and helps the defence. Leaves the goal empty.","bea2",["ruby+mika*.5",0,"side","#c98a3a",1,"#3a6ea5"]),Ne("tomo","Tomo","The Student","K","r","cat",[7,5,7,5],"Knows where you\u2019ll shoot. A little small for corners.","hana",["mika",1,"mop","#17130f",0]),Ne("sol","Sol","Sunny","K","s","throw",[8,5,8,5],"Starts attacks with one kick. Laughs, even after a mistake.","lola",["zuri+kian*.4",4,"curly","#5a2a12",0]),Ne("tara","Tara","The Lock","D","r","lock",[3,9,5,6],"Wins the ball back. Then doesn\u2019t know what to do with it.","omar"),Ne("jabari","Jabari","Skyscraper","D","r","sky",[5,8,5,4],"Wins every header. Fast wingers run past him.","dami"),Ne("rex","Rex","Iron","D","s","lock",[4,9,6,7],"Nobody gets past. He doesn\u2019t go forward either.","freya"),Ne("atlas","Atlas","The Wall","D","l","lock",[5,10,7,8],"The best defender anywhere. Wants to be the only legend.",""),Ne("gus","Gus","The Fridge","D","r","sky",[3,10,3,3],"Nobody can move him. He can\u2019t move much either.","bruno",["max",0,"flat","#c98a3a",0,"#3f7d4a"]),Ne("bea2","Birdie","Overlap","D","r","cross",[5,5,7,9],"Attacks like a winger. Forgets to run back.","wren",["ruby+lina*.3",0,"tail","#b0461c",1,"#3f7d4a","#19e0c5",1]),Ne("ike","Ike","Sprinter","D","r","turbo",[3,7,4,10],"Catches every fast winger. His passes go to the parents.","nico",["kofi",5,"short","#0d0a08",0]),Ne("mila","Mila","Calm","D","r","radar",[3,6,9,5],"Passes like a midfielder. Gets pushed around by big strikers.","emi",["lina+kian*.4",1,"side","#3a2215",1]),Ne("dov","Dov","Long Legs","D","r","lock",[4,8,6,5],"Always gets a foot in. Gives away corners.","otis",["kian+max*.6",1,"curly","#17100c",0]),Ne("safi","Safi","The Shadow","D","s","turbo",[4,8,5,9],"Follows one player all day. Hates high balls.","aria",["zuri+lina*.3",5,"puffs","#0d0a08",1]),Ne("kojo","Kojo","Captain","D","s","boss",[5,8,8,5],"Tells everybody where to stand. Two captains will argue.","kenji",["kofi+max*.2",4,"flat","#120c09",0]),Ne("petra","Petra","The Tower","D","r","sky",[6,8,5,4],"Scores from corners. Turns like a bus.","zola",["ruby+max*.35",0,"tail","#f0dca0",1,"#3a86c8"]),Ne("ravi","Ravi","Slide","D","r","lock",[3,8,4,7],"Loves a sliding tackle. Sometimes too much.","sana",["kian+lina*.3",3,"short","#0f0a08",0]),Ne("juno2","Juno","Wing Back","D","s","cross",[5,7,7,8],"Up and down the line all day. Not tall, not strong.","maya",["lina+zuri*.5",3,"curly","#2b150c",1]),Ne("olek","Olek","Ice","D","r","radar",[2,8,8,4],"Never in a hurry. Which is bad against fast teams.","mateo",["max+mika*.3",0,"short","#e8c56a",0,"#5aa7d6"]),Ne("tess","Tess","Bulldozer","D","r","lock",[6,9,3,5],"Tackles, runs, shoots. Never looks up to pass.","ivy",["ruby+zuri*.4",2,"side","#7a4522",1]),Ne("emi","Emi","Radar","M","r","radar",[4,4,9,6],"Finds everybody. Can\u2019t win the ball back.","mila"),Ne("luca","Luca","Banana","M","r","banana",[8,3,7,4],"Bends the ball around walls. Walks when you lose it.","ivy"),Ne("kenji","Kenji","Wizard","M","s","glue",[6,4,8,7],"Three defenders? No problem. Defending? No thanks.","kojo"),Ne("mateo","Mateo","Maestro","M","s","radar",[7,5,9,5],"The game goes at his speed. His speed is slow.","olek"),Ne("nova","Nova","The Brain","M","l","radar",[9,6,10,7],"Sees the pass before you do. Wants to be the only legend.",""),Ne("bo","Bo","Engine","M","r","lock",[4,9,5,7],"Runs for three people. Scores once a year.","dash",["kofi+kian*.5",3,"curly","#17100c",0]),Ne("cleo","Cleo","Captain","M","s","boss",[6,7,8,5],"Everybody plays better with Cleo. Two captains will argue.","zola",["zuri+ruby*.5",3,"tail","#120c09",1]),Ne("hana","Hana","Tick Tock","M","r","radar",[3,6,9,5],"Pass, move, pass, move. Never shoots.","tomo",["mika+ruby*.3",1,"side","#121015",1]),Ne("otis","Otis","Thunder","M","r","rocket",[9,5,4,5],"Shoots from anywhere. Really, anywhere.","dov",["kofi+max*.5",5,"flat","#0d0a08",0,"#4a2c17","#ff5a1f"]),Ne("lola","Lola","Dancer","M","r","glue",[6,3,7,8],"Dances through the middle. Tackles are not for her.","sol",["lina",2,"puffs","#2a1a10",1,"#4a2c17","#ff2e88"]),Ne("nico","Nico","Lightning","W","r","turbo",[6,3,5,10],"Too fast for everybody. Sometimes too fast for the ball.","ike"),Ne("sana","Sana","Glue","W","r","glue",[6,4,6,7],"The ball sticks to her feet. She keeps it a bit too long.","ravi"),Ne("maya","Maya","Hurricane","W","s","turbo",[8,3,6,9],"Goals from the wing. Never comes back to defend.","juno2"),Ne("aria","Aria","Comet","W","l","turbo",[9,4,8,10],"The fastest player there is. Wants to be the only legend.",""),Ne("dash","Dash","Two Lungs","W","r","lock",[4,8,5,8],"Defends like a defender. Shoots like one too.","bo",["kian+mika*.3",1,"mop","#7a4522",0]),Ne("pax","Pax","Post Box","W","r","cross",[4,4,8,7],"Delivers perfect crosses. Needs somebody tall to find.","gigi",["kofi+mika*.4",4,"puffs","#0d0a08",0]),Ne("inez","Inez","Cut Inside","W","r","banana",[8,3,5,7],"Bends it into the far corner. Forgets she has friends.","suri",["lina+ruby*.2",2,"tail","#3a2215",1]),Ne("suri","Suri","Tricks","W","s","glue",[7,3,7,8],"Four step-overs, then a goal. Or five, and no goal.","inez",["zuri+mika*.4",3,"tail","#17100c",1,"#6b4423","#7b4dff"]),Ne("zed","Zed","Zig Zag","W","r","turbo",[5,5,4,9],"Nobody knows where he\u2019s going. Zed doesn\u2019t either.","kip",["max+kofi*.3",4,"short","#ff4a1f",0]),Ne("noor","Noor","Delivery","W","s","cross",[5,6,9,6],"Corners, crosses, free kicks. Not the fastest.","dami",["lina+kian*.2",2,"curly","#120c09",1]),Ne("ziggy","Ziggy","Helper","W","r","lock",[5,7,7,6],"Helps everywhere. The star of nothing.","cleo",["mika+max*.4",0,"curly","#e8c56a",0,"#3a86c8"]),Ne("kaya","Kaya","Rocket Skates","W","r","turbo",[7,2,5,9],"One idea: run and shoot. It\u2019s a good idea.","nova",["ruby+mika*.4",2,"puffs","#0d0a08",1]),Ne("teo","Teo","Left Foot","W","r","cross",[6,4,8,6],"A magic left foot. The right one is for standing.","petra",["kian+max*.2",1,"side","#2a1a10",0]),Ne("fia","Fia","Firefly","W","s","glue",[7,6,6,8],"Small, quick, brave. Loses every header.","luca",["ruby",0,"curly","#b0461c",1,"#3f7d4a","#b6ff2e",1]),Ne("amir2","Arlo","Slalom","W","r","glue",[6,5,5,8],"Runs around players like cones. Runs around friends too.","lola",["kian+kofi*.3",2,"short","#17100c",0]),Ne("ivy","Ivy","Rocket","S","r","rocket",[9,3,4,6],"One touch, one rocket. No second idea.","tess"),Ne("zola","Zola","Cannon","S","s","rocket",[10,3,5,6],"Breaks nets. Doesn\u2019t break into a run very often.","cleo"),Ne("dami","Dami","Skyhook","S","s","sky",[8,4,5,7],"Jumps higher than the bar. Needs good crosses.","noor"),Ne("leon","Leon","The King","S","l","rocket",[10,4,7,9],"A king in front of goal. Wants to be the only legend.",""),Ne("kip","Kip","Fox","S","r","turbo",[8,2,4,9],"Waits, waits, runs, scores. Doesn\u2019t help.","zed",["mika+kian*.6",1,"mop","#b0461c",0,"#3f7d4a","#ffe600",1]),Ne("mags","Mags","Target","S","r","sky",[8,5,6,3],"Strong, tall, hard to move. Hard to move forward too.","teo",["ruby+max*.5",1,"side","#3a2215",1]),Ne("ezra","Ezra","Press","S","r","lock",[6,8,5,8],"Defends from the front. Would rather tackle than score.","fia",["kofi+lina*.2",3,"curly","#17100c",0]),Ne("pilar","Pilar","Second Pass","S","r","radar",[7,4,9,5],"Makes goals for others. Too kind in front of goal.","kaya",["lina+max*.2",2,"tail","#2a1a10",1]),Ne("rocco","Rocco","Overhead","S","s","sky",[9,3,4,6],"Only likes beautiful goals. Misses the easy ones.","pax",["max+kian*.3",2,"short","#1b120c",0,"#3f7d4a"]),Ne("nia","Nia","Magnet","S","r","glue",[7,4,7,7],"Two defenders follow her everywhere. A friend is free!","suri",["zuri",4,"puffs","#120c09",1]),Ne("thor","Torben","Hammer","S","r","rocket",[9,4,3,5],"Hits it hard. Very hard. Where? Good question.","otis",["max+mika*.2",0,"flat","#f0dca0",0,"#5aa7d6"])],au=n=>Hd.find(e=>e.id===n),Wd={mateo:"theo2",leon:"leo9"},Vg=new Set(["omar","freya","blaze","tara","jabari","rex","atlas","emi","luca","kenji","mateo","nova","nico","sana","maya","aria","ivy","zola","dami","leon"]);var Hg={a:["The gap",["space","shoot"]],b:["Traffic jam",["crowd","shoot"]],c:["The giant",["giant","shoot"]],d:["Long shot",["far","shoot"]],e:["Down the wing",["wing","cross"]],f:["Corner kick",["corner"]],g:["Win it back",["steal","crowd","shoot"]],h:["Counter attack",["d-cross","space","rush"]],i:["Stop him!",["d-run","save"]],j:["Here comes Tank",["d-tank","save"]],k:["Chip the keeper",["steal","chip"]],l:["Free kick",["free"]],m:["Two shadows",["decoy","shoot"]],n:["Last 20 seconds",["crowd","giant","shoot"],"clock"],o:["One on one",["space","rush"]],p:["Hold the lead",["d-run","d-cross","save"]],q:["Read the pass",["d-pass","space","shoot"]],r:["The dancer",["d-dance","save"]],s:["It\u2019s a trap!",["trap","shoot"]],t:["Side to side",["crowd","wing","cross"]],u:["Three saves",["save","save","save"]],v:["Team goal",["space","crowd","giant","shoot"]],w:["Turn it around",["d-tank","far","shoot"]],x:["The beautiful one",["steal","corner"]],y:["Storm at the back",["d-pass","d-tank","save"]],z:["Everything",["d-dance","space","decoy","shoot"]]};var Zs=[{id:"pals",name:"Park Pals",place:0,kit:{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},path:"abicfdogeB",boss:{name:"Sleepy Sid",tip:"He wakes up late. Shoot at the corners!",q:{r:.34,v:2.4,reach:.8,nap:1}}},{id:"bees",name:"Busy Bees",place:1,kit:{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"hoops",ink:"#151515",outline:"#ffffff"},path:"kgbjlqmhnB",boss:{name:"Buzz",tip:"He never stands still. Wait until he is on one side.",q:{r:.16,v:2.4,reach:.8,sway:2.1}}},{id:"wall",name:"The Wall",place:0,kit:{a:"#7a8496",b:"#ffffff",shorts:"#39424f",socks:"#7a8496",style:"plain"},path:"tmucxdrlvB",boss:{name:"Octo",tip:"His arms are very long. Shoot low!",q:{r:.16,v:3,reach:1.45,low:.42}}},{id:"bears",name:"Snow Bears",place:2,kit:{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},rule:"snow",path:"hjfwapkbnB",boss:{name:"Big Berg",tip:"He fills the goal. Can he get down?",q:{r:.2,v:2.8,reach:1.35,low:.36,size:1.62}}},{id:"foxes",name:"Sly Foxes",place:3,kit:{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},path:"sqmitoylgB",boss:{name:"Copy Cat",tip:"He follows your finger. Trick him!",q:{r:.1,v:3.1,reach:.95,follow:1}}},{id:"cats",name:"Night Cats",place:1,kit:{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},rule:"memo",path:"brseuchdvB",boss:{name:"The Flea",tip:"Small and quick. Can he jump?",q:{r:.08,v:4.2,reach:.85,high:.34,size:.72}}},{id:"giants",name:"Thunder Giants",place:0,kit:{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"bolt"},rule:"big",path:"cjwfymnktB",boss:{name:"Rumble",tip:"He runs out at you. Shoot high over him!",q:{r:.14,v:3.3,reach:1.25,high:.4,size:1.4,out:3.2}}},{id:"crabs",name:"Beach Crabs",place:3,kit:{a:"#ff5d73",b:"#ffe9c9",shorts:"#ffe9c9",socks:"#ff5d73",style:"sash"},rule:"ball",path:"exilqgposB",boss:{name:"Captain Claw",tip:"He walks sideways, fast. Wait for it!",q:{r:.12,v:3.4,reach:1,sway:3}}},{id:"robots",name:"The Robots",place:4,kit:{a:"#19c2d8",b:"#10163a",shorts:"#10163a",socks:"#19c2d8",style:"bolt"},rule:"clock",path:"nqumtydhvB",boss:{name:"KX-9",tip:"He copies you, and he is fast. Change your mind late!",q:{r:.06,v:3.8,reach:1.05,follow:1.7}}},{id:"moon",name:"Moon United",place:5,kit:{a:"#f4f7fb",b:"#7b4dff",shorts:"#7b4dff",socks:"#f4f7fb",style:"sash",ink:"#2b1160",outline:"#ffffff"},rule:"moon",path:"kxcwfplszB",boss:{name:"The Comet",tip:"Low, high, wait. You know it all now.",q:{r:.08,v:3.7,reach:1.15,mix:1}}}],aa=Zs.length*10;function vr(n){let e=Math.floor((n-1)/10),t=(n-1)%10,i=Zs[e],s=i.path[t],r=Math.min(1,(n-1)/85),o=new Set(i.rule&&t!==0||i.rule==="snow"||i.rule==="moon"?[i.rule]:[]);if(s==="B")return{n,w:e,i:t,k:r,boss:i.boss,title:i.boss.name,steps:[["space","crowd","giant","decoy","trap"][e%5],"shoot","shoot","shoot"],tw:o,gk:i.boss.q,mir:e%2};let a=Hg[s];return a[2]&&o.add(a[2]),{n,w:e,i:t,k:r,title:a[0],steps:a[1],tw:o,gk:lu(r),mir:n*7%3===0}}var lu=n=>({r:.3-.18*n,v:1.7+2*n,reach:.72+.36*n,sway:1+.7*n});function Xd(n){let e=0;for(let c of n)e=e*31+c.charCodeAt(0)>>>0;let t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=t()*Zs.length|0,s="bcdefghjkmnopqrstvwxz",r=Hg[s[t()*s.length|0]],o=["memo","big","ball","clock","moon"],a=new Set([o[t()*o.length|0]]);return Zs[i].rule==="snow"&&a.add("snow"),r[2]&&a.add(r[2]),{n:0,day:n,w:i,i:0,k:.45,title:r[0],steps:r[1],tw:a,gk:lu(.5),mir:t()<.5}}var Wg={snow:"Snow!",memo:"Remember the cards!",big:"Everybody is huge!",ball:"Giant ball!",clock:"Be quick!",moon:"No gravity!"};var qd={space:"So much space!",crowd:"So many players!",giant:"He is HUGE!",far:"The goal is open!",wing:"Get past him!",cross:"Who gets the cross?",corner:"Corner! Who jumps?",steal:"They have the ball!",decoy:"I have two shadows!",trap:"Look behind them!","d-run":"Stop the runner!","d-tank":"Here comes Tank!","d-cross":"High ball!","d-pass":"He wants to pass!","d-dance":"He is dancing!"},Yd={shoot:"Swipe to shoot!",chip:"Over the keeper! Swipe!",free:"Swipe around the wall!",rush:"Swipe past the keeper!",save:"Swipe to the ring!",meet:"Tap when the rings meet!"};Tg("derbyday");var Re=Og,{ss:ls,sat:_r,mix:Mt,angle:Il}=xd,{sin:cn,cos:Qd,abs:Ln,min:Et,max:en,PI:Qt,hypot:Pi,atan2:ti,exp:ws}=Math,[De,br]=eg("dreamgoal",{v:1,sound:!0,music:!0,goals:0,best:0,lv:{},own:{},packs:0,open:0,gift:{d:"",n:0},day:{d:"",st:0},seen:{}}),ep="",du=Q0(n=>{ep=n;let e=Ve("#board");e&&(e.textContent=n)}),Zr=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},St=og({key:"dream",blobs:40}),{scene:Qs,ball:sx,trail:vu,sparks:tp,C:At,cam:Ks}=St,Wi=n=>n[Math.random()*n.length|0],pu=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}return n},MM={fast:'<path d="M28 3 9 27h12l-4 18 20-25H25z"/>',pass:'<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="8"/><path d="M24 1v10M24 37v10M1 24h10M37 24h10" stroke="currentColor" stroke-width="5"/>',strong:'<path d="M8 40c-3-8-2-19 2-27l3-7c1-3 7-3 8 0l1 5c0 3-3 4-6 4l-1 8c4-5 11-6 16-3 7 3 10 9 9 16-9 8-22 9-32 4z"/>',trick:'<path d="M9 41c0-9 6-10 13-13s12-5 12-11-5-8-10-8-9 3-10 8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="37" r="7"/>',head:'<circle cx="24" cy="31" r="12"/><circle cx="33" cy="10" r="7"/><path d="M8 16V5M3 10l5-6 5 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',flip:'<path d="M40 27a16 16 0 1 1-6-14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="m27 15 14 2-1-15z"/><circle cx="24" cy="26" r="6"/>',fake:'<path d="M5 20h9l14-11v30L14 28H5z"/><path d="M34 17c4 4 4 10 0 14M39 11c8 7 8 19 0 26" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',shot:'<path d="M30 3c9 1 14 6 15 15L31 32l-15-15zM13 20l-9 3 8 6M28 35l-3 9-6-8" /><path d="m13 31-8 12 12-8z"/>'},ca=n=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">${MM[n]}</svg>`,kn={fast:{n:"Fast",c:"#ffd21f",i:"#3b2500"},pass:{n:"Pass",c:"#35c9ff",i:"#062a4a"},strong:{n:"Strong",c:"#ff7a3d",i:"#3d0f00"},shot:{n:"Shot",c:"#ff4f9a",i:"#40001f"},trick:{n:"Trick",c:"#b6ff2e",i:"#173800"},head:{n:"Header",c:"#a98bff",i:"#1d0a4d"},flip:{n:"Flip",c:"#4ff0c0",i:"#00382a"},fake:{n:"Fake",c:"#ffffff",i:"#1b2250"}},SM={turbo:"fast",radar:"pass",cross:"pass",lock:"strong",sky:"head",rocket:"shot",glue:"trick",banana:"flip",boss:"fake"},wM={rocco:"flip",fia:"flip",nia:"fake",kenji:"fake",gus:"strong",mags:"strong",ziggy:"fake"},_u=n=>wM[n.id]||SM[n.power],rx=n=>window.__pk&&window.__pk[n.replace(/^\.\.?\//,"").split("?")[0]]||n,bu=n=>rx(Vg.has(n)?`../stadium-league/cards/${Wd[n]||n}.webp?v=2`:`cards/${n}.webp?v=2`),TM=n=>n.look||yg(Wd[n.id]||n.id).look,da=Hd.filter(n=>n.role!=="K"),Xg=n=>da.filter(e=>_u(e)===n),El=null,Xi=n=>{if(!(!De.sound||!zg()||xr))try{El&&El.pause(),El=new Audio(rx("v/"+n+".mp3")),El.volume=1,El.play().catch(()=>{})}catch{}},zn=[],X,Ye,qn=[],fe=[],Ei,tt="load",Wt=0,ni=1,tn=1,Kr=null,Ul=0,jr=[],Ke=null,qi=[],$d=0,Hi=null,er=null,An=null,ht=null,mu=vg[0],jt,Fe=null,Sr=3,As=!1,fs=1,zl=1,Ci=null;function ha(n,e,t,i,s=1){let r={pl:new Jh({...n,...e,band:n.hair==="tail"?e.b:null,number:t,name:i,scale:s}),pose:rs(),b:rs(),x:0,z:0,yaw:0,sp:0,v:0,tx:null,ph:Math.random(),act:null,at:0,ry:0,roll:0,on:!0,sc:s,seed:Math.random()*9,smile:.2};return Qs.add(r.pl.group),zn.push(r),r}var mi=(n,e,t,i=6)=>{n.jk=!0,n.act=null,n.lock=!1,n.look=null,n.spin=0,n.tx=e,n.tz=t,n.sp=i},ye=(n,e,t,i=5)=>(n.jk=!1,n.tx=e,n.tz=t,n.sp=i,()=>n.tx===null),AM=n=>{n.tx=null},he=(n,e,t={})=>{n.jk=!1,n.act={k:e,...t},n.at=0},gn=(n,e,t,i)=>{n.x=e,n.z=t,n.tx=null,n.v=0,n.act=null,n.ry=n.roll=0,n.jk=!1,n.on=!0,n.look=null,i!==void 0&&(n.yaw=i)},$={own:null,x:0,y:ft,z:0,f:null,fx:0},pt=(n,e,t,i=0,s={})=>($.own=null,$.v=null,$.f={x0:$.x,y0:$.y,z0:$.z,to:e,T:t*(i>1?1+(fs-1)*.4:1),h:i*fs,t:0,...s},()=>!$.f),gu=n=>{let e=.52+(n.v>1?.12*cn(n.ph*Qt*4):0);return[n.x+cn(n.yaw)*e-Qd(n.yaw)*.13,ft,n.z+Qd(n.yaw)*e+cn(n.yaw)*.13]};function EM(n,e){if(!n.on){n.pl.group.visible=!1;return}n.pl.group.visible=!0;let t=0,i=1;if(n.jk&&!n.act){let l=0,h=0,f=0;n.tx!==null&&(l=n.tx-n.x,h=n.tz-n.z,f=Pi(l,h));let u=f<.07?0:Et(n.sp,.9+f*2.6),d=Et(f,u*e),m=u>5.2;f>.001&&(n.x+=l/f*d,n.z+=h/f*d),n.v+=(u-n.v)*(1-ws(-e*9));let y=m?ti(l,h):ti($.x-n.x,$.z-n.z);if(n.yaw+=Il(n.yaw,y)*(1-ws(-e*9)),f>.001){let g=ti(l,h)-n.yaw;t=cn(g),i=Qd(g)}}else if(n.tx!==null){let l=n.tx-n.x,h=n.tz-n.z,f=Pi(l,h),u=n.sp*e;f<=en(.06,u)?(n.x=n.tx,n.z=n.tz,n.tx=null):(n.x+=l/f*u,n.z+=h/f*u,n.yaw+=Il(n.yaw,ti(l,h))*(1-ws(-e*11))),n.v+=(n.sp-n.v)*(1-ws(-e*9))}else{n.v+=(0-n.v)*(1-ws(-e*10));let l=n.look||(n.act?null:$);l&&!n.lock&&(n.yaw+=Il(n.yaw,ti(l.x-n.x,l.z-n.z))*(1-ws(-e*7)))}n.ph=(n.ph+cd(en(n.v,.01))*e*(n.v>.3?1:0))%1;let s=n.b;n.v>.5?(ld(s,Et(n.v,9.6),t,i,n.ph,{}),n.jk&&n.v<5.2&&(s[A.py]-=.07,s[A.cpitch]+=.14,s[A.AL+1]=en(s[A.AL+1],.55),s[A.AR+1]=en(s[A.AR+1],.55))):Ms(s,Wt+n.seed,n.seed,n.gk?.8:n.jk?.75:.12);let r=0,o=0,a=n.act;if(a){n.at+=e;let l=n.at;if(a.k==="strike"){let h=rs();h.set(s),ud(h,{style:a.style||"laces",foot:-1,pow:a.pow??1,dir:a.dir||0,bx:-.14,bz:.46,h:a.h||.2},l),ml(s,s,h,_r(l*9)*(1-ls(.62,.85,l))),l>.9&&(n.act=null)}else if(a.k==="cheer")gd(s,a.how||"jump",l,n.seed);else if(a.k==="dive")fd(s,{dir:a.dir,high:a.high},l);else if(a.k==="fall"){let h=ls(.02,.3,l);o=(a.back?-1.42:1.42)*h,r=.13*h+(a.up||0)*4*_r(l/.6)*(1-_r(l/.6)),s[A.AL]=Mt(s[A.AL],2.3,h),s[A.AR]=Mt(s[A.AR],2,h),s[A.AL+1]=.8,s[A.AR+1]=.8,l<.6&&(s[A.L+2]+=.3*cn(l*22),s[A.R+2]-=.3*cn(l*22))}else if(a.k==="fly"){let h=_r(l/a.T);n.x=Mt(a.x0,a.x1,h),n.z=Mt(a.z0,a.z1,h),r=.13+a.h*4*h*(1-h),o=-1.45-(1-h)*h*2,n.spin=a.spin*Qt*2*h,s[A.AL]=2.6,s[A.AR]=2.4,s[A.AL+1]=1.2,s[A.AR+1]=1.2,s[A.L+2]+=.35*cn(l*20)*(1-h),s[A.R+2]-=.35*cn(l*20)*(1-h)}else if(a.k==="charge")s[A.cpitch]+=.5,s[A.AL]=.9,s[A.AR]=.4,s[A.AL+3]=s[A.AR+3]=1.9,s[A.cyaw]+=.5;else if(a.k==="arms")s[A.AL+1]=1.25+.12*cn(Wt*4+n.seed),s[A.AR+1]=1.25-.12*cn(Wt*4+n.seed),s[A.py]-=.08;else if(a.k==="proud")s[A.AL]=s[A.AR]=.15,s[A.AL+1]=s[A.AR+1]=.75,s[A.AL+3]=s[A.AR+3]=1.7,s[A.L]=.24,s[A.R]=-.24,s[A.py]-=.03,s[A.hpitch]-=.1;else if(a.k==="slide")dd(s,{foot:1},Et(l,.5));else if(a.k==="step")md(s,l%.42,(l/.42|0)%2?1:-1);else if(a.k==="header"){let h=_r(l/a.T);r=4*a.h*h*(1-h),s[A.cpitch]+=Mt(-.5,.75,ls(.42,.62,h))*(1-ls(.8,1,h)),s[A.hpitch]+=Mt(-.2,.4,ls(.42,.6,h)),s[A.AL+1]=s[A.AR+1]=1.1,s[A.L+2]-=.22,s[A.R+2]-=.3,h>=1&&(n.act=null)}else if(a.k==="bike"){let h=_r(l/a.T);r=Mt(0,.95,ls(0,.45,h))*(1-ls(.62,1,h))+.13*ls(.7,1,h),o=-1.62*ls(.05,.5,h),s[A.AL+1]=s[A.AR+1]=1.35;let f=ls(.3,.52,h)*(1-ls(.7,.95,h));s[A.R+1]+=.55*f,s[A.R+2]+=.5*f,s[A.L+1]+=.28,s[A.L+2]+=.25-.3*f}else a.k==="tired"?(s[A.cpitch]+=.45+.08*cn(Wt*9),s[A.hpitch]+=.25,s[A.AL+1]=.5+.2*cn(Wt*9),s[A.AR+1]=.5-.2*cn(Wt*9)):a.k==="call"?(s[A.AR]=2.75+.25*cn(Wt*9+n.seed),s[A.AR+1]=.25):a.k==="stumble"?(pd(s,l),l>.75&&(n.act=null)):a.k==="oops"&&(s[A.AL]=s[A.AR]=2.2,s[A.AL+1]=s[A.AR+1]=.55,s[A.AL+3]=s[A.AR+3]=2,s[A.hpitch]+=.25)}(!a||a.k!=="fly")&&(n.spin=0),s[A.ry]=r,s[A.rpitch]=o,ml(n.pose,n.pose,s,1-ws(-e*(a&&(a.k==="strike"||a.k==="dive"||a.k==="fly")?45:24))),RM(n,n.pose,n.x,n.z,n.yaw+(n.spin||0)),n.pl.face(0,e);let c=n.pl.mat.userData.u;c.smile.value+=(n.smile-c.smile.value)*Et(1,e*6)}var RM=(n,e,t,i,s)=>{n.pl.set(e,t,i,s)};function CM(n){if($.own){let[t,i,s]=gu($.own),r=1-ws(-n*28);$.x=Mt($.x,t,r),$.y=Mt($.y,i,r),$.z=Mt($.z,s,r)}else if($.f){let t=$.f;t.t+=n;let i=_r(t.t/t.T),s=t.to,r=typeof s=="function"?s():s;$.x=Mt(t.x0,r[0],i)+(t.bend||0)*4*i*(1-i),$.z=Mt(t.z0,r[2],i),$.y=Mt(t.y0,r[1],i)+t.h*4*i*(1-i),i>=1&&($.f=null,t.then&&t.then())}else $.v&&($.x+=$.v[0]*n,$.y+=$.v[1]*n,$.z+=$.v[2]*n,$.v[1]-=9.8/fs*n,$.y<ft&&($.y=ft,$.v[1]=Ln($.v[1])*.5,$.v[0]*=.7,$.v[2]*=.7));St.roll($.x,$.y+ft*(zl-1),$.z);let e=$.f&&$.f.hot;vu.push($.x,$.y,$.z,e?1:$.f?.35:0)}var Nn=null;function PM(){let n=gr(128,256,a=>{a.fillStyle="#fff";for(let c=0;c<2;c++){a.beginPath();let l=20+c*128;a.moveTo(64,l),a.lineTo(118,l+62),a.lineTo(118,l+96),a.lineTo(64,l+38),a.lineTo(10,l+96),a.lineTo(10,l+62),a.fill()}});n.wrapS=n.wrapT=Fi;let e=(a,c,l)=>{let h=new vt(new un(a,c).rotateX(-Qt/2),l);return h.rotation.y=Qt,h.position.y=.022,h.renderOrder=2,h.visible=!1,Qs.add(h),h},t=(a,c={})=>new Bn({color:a,transparent:!0,depthWrite:!1,fog:!1,...c}),i=e(2.6,8,t("#b6ff2e",{map:n,opacity:.85}));n.repeat.set(1,3);let s=e(2.9,8.4,t("#b6ff2e",{opacity:.22}));s.position.y=.016;let r=new vt(new Lo(2.1,2.45,48).rotateX(-Qt/2),t("#ff4a3d",{opacity:.9}));r.position.y=.02,r.visible=!1,r.renderOrder=2,Qs.add(r);let o=Object.keys(kn).reduce((a,c)=>{let l=new vt(new Lo(.52,.72,36).rotateX(-Qt/2),t(kn[c].c));l.position.y=.024,l.renderOrder=3,l.visible=!1,Qs.add(l);let h=new vt(new oi(.62,.62,2.5,28,1,!0),t(kn[c].c,{opacity:.2,side:Kt,blending:Os}));return h.position.y=1.25,l.add(h),a[c]=l,a},{});Nn={lane:i,base:s,ring:r,spots:o,arrow:n}}var Fl=()=>{for(let n of[Nn.lane,Nn.base,Nn.ring,...Object.values(Nn.spots)])n.visible=!1},IM={head:"max+kofi*.3",skin:"#a36a40",hair:"flat",hairColor:"#17100c",girl:0},Ll={space:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.7],[5.3,.4],[8.4,1.6],[-3.1,2.3],[1,4.7],[4.3,4.5],[7.9,4.2]],trap:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.5],[5.3,-1.4],[8.4,.6],[-3.1,2.3],[-2.2,8.4],[1.2,5],[-5.4,6.4]],crowd:[[3.4,-5],[-3.6,-6],[-1.5,2.5],[.6,2],[2.1,3.4],[-.3,4.5],[-4.4,11],[-1.7,11.7],[2.7,11.5],[6.8,10.9]],giant:[[4.6,-6.5],[-3.4,-7],[-3.8,-3.6],[6,-3],[5.4,1.6],[8,.4],[-2.9,8.3],[-.4,3.6],[2.8,6.7],[6.2,5.7]],far:[[5,-6.5],[-3.6,-7.5],[-3.9,-3.4],[3.6,.9],[6.6,2.1],[8.6,0],[-4.9,5.5],[-2.6,5.2],[2.5,5.3],[5.3,5.3]],wing:[[-4,-5],[-8,-6],[1.6,-3.6],[-2.9,1.2],[-6.4,2.4],[-9.5,.8],[.5,3.1],[-6.6,7.2],[-3.4,6.2],[-10,6.8]],decoy:[[4.4,-5],[-3.4,-6],[-.9,4.2],[.9,5],[4.6,1.8],[-4,-2.4],[-3.6,8],[.1,9.2],[3.7,8.2],[7.4,7.6]],steal:[[3.2,-1.5],[-3.4,-2],[-.2,3.6],[2.9,5.4],[-3.3,6],[6.2,4.4],[-4.1,10.6],[-1,11.4],[3,11],[7,10.4]],cross:[[2,-20],[-4,-22],[3.6,-8.1],[.2,-9.6],[-3.8,-9.4],[7.2,-8.2],[8.6,-4.6],[-1.9,-3.4],[1.7,-3.9],[-4.2,-5.4]],shut:[[3,-15],[-3,-16],[-3.4,-14],[4,-13.6],[6.4,-12],[8,-13],[-4.6,-6.6],[5.6,-9.4],[4,-6],[6.6,-7]]},kt={cx:0,m:1,z:0,d:1,step:"space"},le=n=>kt.cx+kt.m*n,ua=n=>en(-7.2,Et(15,n)),np=(n,e,t=8.6)=>Ll[n].forEach(([i,s],r)=>mi(fe[r],n==="cross"||n==="shut"?i:ua(le(i)),Et(j-3.2,e+s),t)),LM=(n,e,t=0)=>fe.filter(i=>i.on).sort((i,s)=>Pi(i.x-n,i.z-e)-Pi(s.x-n,s.z-e))[t],ox=(...n)=>{Nn.keep=n},kl=(n,e,t=0)=>{for(let i of[Nn.lane,Nn.base])i.position.x=n,i.position.z=e,i.rotation.y=Qt+t;ox(Nn.lane,Nn.base)},js=(n,e)=>{Nn.ring.position.set(n,.02,e),ox(Nn.ring)},xa=(n=70)=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},ax=(n,e)=>{St.dust(n,e,26,"#fff1b8"),tp.emit(0,0,0,26,()=>({x:n,y:1.1,z:e,vx:(Math.random()-.5)*7,vy:Math.random()*5,vz:(Math.random()-.5)*7,g:5,d:1.5,l:.7,s:.16,c:Wi(["#ffd23f","#ff7a3d","#fff"])}))};function*xu(n,e,t){n.jk=!1,n.act={k:"charge"},n.at=0,n.lock=!1,n.tx=e.x,n.tz=e.z-t*.85,n.sp=6.6,yield()=>n.tx===null,ni=.16,tn=1,At.shake=.55,Re.tackle(),Re.kick(1),xa(),he(e,"fly",{x0:e.x,z0:e.z,x1:e.x+(kt.m>0?5.4:-4.6),z1:e.z+t*4.2,h:2.8*fs,T:1.05*(1+(fs-1)*.5),spin:2}),ax(e.x,e.z),_t("BAM!"),yield .1,n.act=null}var Mr={space:{win:{fast:3,pass:2},help:[-2.2,1,6.4],sign(n){kl(le(-2.2),n+6.9)},play:{*fast(n,e){yield*cs(n,le(-2.3),e+.9),Ke={k:"run",a:n},Re.skill(),Pn("skill"),n.smile=1,ye(n,le(-2.2),e+8.2,n.gold?11.6:10.4),n.hot=!0,ye(fe[6],le(-2.9),e+5.5,5.6),ye(fe[8],le(1.4),e+8,6.4);let t=Wt;yield()=>n.z>e+2.6||Wt-t>1.5,ye(fe[7],le(-.7),e+5.9,8.2),yield()=>n.z>e+4.6||Wt-t>2,he(fe[7],"slide"),Re.tackle(),St.dust(fe[7].x,fe[7].z,14),he(fe[6],"stumble"),yield()=>n.tx===null,n.hot=!1,he(fe[6],"fall"),Re.win()},*pass(n,e){yield*cs(n,le(-.8),e-.2),ye(X,le(-2.3),e+8,9.6),X.hot=!0,Ke={k:"run",a:X},yield*Ri(n,"pass"),yield pt(null,()=>[X.x,ft,X.z+.7],1.05,0,{hot:!0}),X.hot=!1,xn(X),he(fe[6],"fall"),Re.win()}}},crowd:{win:{trick:3,pass:2},help:[.1,1.4,6.1],sign(n){js(le(.2),n+3.2)},play:{*pass(n,e){yield*cs(n,le(-1.5),e-.2),ye(X,le(.4),e+7.8,9),Ke={k:"high",z:e+4.6},mi(fe[2],le(-1.8),e+1.3,4),mi(fe[3],le(-.2),e+1,4),yield .3,yield*Ri(n,"curl",.2),Pn("cross");let t=pt(null,()=>[X.x-.1,ft,X.z+.7],1.15,3,{hot:!0,bend:-.5});yield .5;for(let i=2;i<6;i++)he(fe[i],"oops");n.lock=!1,mi(fe[7],le(-.6),e+10.4,4),yield t,xn(X),Re.win(),n.smile=1,he(n,"cheer",{how:"pump"})},*trick(n,e){yield*cs(n,le(-1.2),e+.4),Ke={k:"high",z:e+3.8,low:1},Re.skill(),Pn("skill"),n.smile=1;let t=[[-.4,1.5,2],[1.5,2.7,3],[.9,4.1,4],[-1.1,5,5],[-.2,7.4,0]];for(let[i,s,r]of t)ye(n,le(i),e+s,n.gold?8.6:7.4),yield()=>n.tx===null,r&&(he(fe[r],r%2?"fall":"stumble",{back:r===3}),Re.pass(),St.dust(fe[r].x,fe[r].z,9));he(fe[4],"fall"),Re.win(),_t("OL\xC9!")}}},giant:{win:{trick:3,strong:2},help:[-.4,1.6,5.6],sign(n){js(le(-.4),n+3.6)},play:{*strong(n,e){let t=fe[7];yield*cs(n,le(-.7),e+.6),Ke={k:"low",z:e},mi(fe[8],le(3.4),e+6.4,4),yield*xu(n,t,1),he(fe[8],"oops"),ye(n,le(-.4),e+6.4,6),yield 1,St.dust(t.x,t.z,20),At.shake=.25,Re.tackle(),yield()=>n.tx===null,n.smile=1},*trick(n,e){let t=fe[7];yield*cs(n,le(-.6),e+.9),Ke={k:"low",z:e},he(n,"step"),yield .8,n.act=null,ni=.3,Re.skill();let i=pt(null,[t.x,ft,e+6],.62,0,{hot:!0});he(t,"oops"),ye(n,le(1.2),e+3.8,9),yield()=>n.tx===null,_t("NUTMEG!"),ye(n,le(-.4),e+5.6,9),yield i,he(t,"fall",{back:!0,up:.3}),At.shake=.3,Re.tackle(),St.dust(t.x,t.z,24),yield()=>n.tx===null,xn(n),ye(n,le(-.4),e+6.6,6),yield()=>n.tx===null,n.smile=1}}},far:{win:{shot:3},help:[-.1,1,6.4],sign(n){kl(le(-.1),n+5.6)},play:{*shot(n,e){yield*cs(n,le(-.3),e+1),Ke={k:"behind",a:n},mi(fe[7],le(-1.5),e+5,5),mi(fe[8],le(1.6),e+5,5),yield .42,n.yaw=0,yield*Ri(n,"laces",0),Pn("shot"),At.shake=.3,he(fe[7],"slide");let t=pt(null,[1.3,1.5,j-.9],.62,.4,{hot:!0});yield .3,he(Ye,"dive",{dir:Ye.x<1.3?-.9:.9,high:.7}),Ye.tx=1.1,Ye.tz=j-.6,Ye.sp=4,yield t,pa(),At.shake=.3,Pn("save"),n.lock=!1,ye(X,-.2,j-9.5,8.5),yield pt(null,()=>[X.x,ft,X.z+.7],.95,1.9),xn(X),yield .2,Ye.act=null}}},wing:{win:{trick:3,fast:2},help:[2.6,1,5],cx:6.6,flat:1,sign(n){kl(le(2.6),n+6.2)},play:{*fast(n,e){yield*cs(n,le(1.4),e+.6),Ke={k:"run",a:n},Re.skill(),n.hot=!0,n.smile=1,ye(fe[6],le(2),e+3.4,7),ye(n,le(3.4),j-4.8,10.8),yield()=>n.z>e+2.6,he(fe[6],"slide"),St.dust(fe[6].x,fe[6].z,12),Re.tackle(),np("cross",j),he(fe[6],"fall"),yield()=>n.tx===null,n.hot=!1},*trick(n,e){yield*cs(n,le(.6),e+1),Ke={k:"low",z:e},he(n,"step"),yield 1.05,n.act=null,ye(n,le(-.7),e+2.2,7),he(fe[6],"stumble"),yield()=>n.tx===null,Re.skill(),_t("BYE BYE!"),ye(n,le(2.4),e+4.4,8.6),he(fe[6],"fall"),yield()=>n.tx===null,Ke={k:"run",a:n},np("cross",j),he(fe[6],"fall"),ye(n,le(3.4),j-4.8,9.6),yield()=>n.tx===null}}},decoy:{win:{fake:3,strong:2},help:[.1,2.4,4.6],sign(n){js(le(0),n+4.6)},play:{*fake(n,e){n.jk=!1,n.lock=!1,Ke={k:"high",z:e+4},he(n,"call"),Pn("skill"),yield .2,n.act=null,ye(n,le(6.4),e+4.4,9),yield .25;for(let[t,i]of[[fe[2],.8],[fe[3],1.7]])ye(t,le(6.4)-kt.m*i,e+4.6-i*.5,7.6);_t("LOOK HERE!"),yield .7,yield*qg(e+6),he(fe[2],"oops"),he(fe[3],"oops"),n.smile=1,he(n,"cheer",{how:"jump"})},*strong(n,e){n.lock=!1,Ke={k:"low",z:e+1},ye(n,le(-.2),e+3.5,8),yield()=>n.tx===null,At.shake=.45,Re.tackle(),xa(),ax(n.x,n.z+.4),_t("BUMP!"),he(fe[2],"fly",{x0:fe[2].x,z0:fe[2].z,x1:le(-4),z1:e+6,h:1.5*fs,T:.8,spin:1}),he(fe[3],"fly",{x0:fe[3].x,z0:fe[3].z,x1:le(4.4),z1:e+6.6,h:1.5*fs,T:.8,spin:-1}),he(n,"proud"),yield .3,yield*qg(e+6.2)}}},trap:{win:{fake:3,pass:2},help:[4.6,1,6],sign(n){js(le(-2.2),n+8.2)},play:{*fake(n,e){n.lock=!1,Ke={k:"high",z:e+4},he(n,"call"),yield .2,n.act=null,ye(n,le(-6),e+6.4,9),yield .3,ye(fe[7],le(-5.4),e+7.6,7),ye(fe[9],le(-6.4),e+7.2,6),_t("LOOK HERE!"),yield .55,X.hot=!0,ye(X,le(-1.6),e+8,10),yield*Ri(ht,"pass"),yield pt(null,()=>[X.x,ft,X.z+.7],.95,0,{hot:!0}),X.hot=!1,xn(X),he(fe[7],"oops"),Re.win()},*pass(n,e){yield*cs(n,le(-.8),e-.3),ye(X,le(5.2),e+6.6,9),Ke={k:"high",z:e+3.6},yield .3,yield*Ri(n,"curl",-.4),Pn("cross"),yield pt(null,()=>[X.x-.1,ft,X.z+.7],1.15,2.6,{hot:!0}),xn(X),he(fe[7],"oops"),he(fe[8],"stumble"),Re.win()}}},steal:{win:{fast:3,strong:2},help:[-.2,2.4,3.6],theirs:2,sign(n){js(le(-.2),n+3.6)},play:{*fast(n,e){n.lock=!1,Ke={k:"low",z:e+.4};let t=fe[2];n.hot=!0,ye(n,t.x-.2,t.z-1.9,11),yield()=>n.tx===null,n.hot=!1,he(n,"slide"),Re.tackle(),At.shake=.3,St.dust(t.x,t.z,18),yield .16,pt(null,[le(.8),ft,e+1.2],.4),he(t,"fall"),_t("MINE!"),yield .55,n.act=null,ye(n,le(.8),e+1.1,6),yield()=>n.tx===null,xn(n),Re.win()},*strong(n,e){n.lock=!1,Ke={k:"low",z:e+.4};let t=fe[2];$.own=null,yield*xu(n,t,1),$.own=n,ht=n,yield .5,n.smile=1,Re.win()}}}},kM={head:[[.7,1.62,-4.7],"header"],flip:[[-.2,1.42,-5.6],"bike"],shot:[[-1.2,.62,-8.4],"volley"]};for(let n of["cross","corner"])Mr[n]={win:{flip:3,head:2,shot:2},abs:1,help:[.4,2.6,-5],sign(){js(.2,j-5)},play:{head:Zd,flip:Zd,shot:Zd}};function*Zd(n,e,t){let[[i,s,r],o]=kM[t],a=ht,c=1.55,l=j+r;n.lock=!1,ye(n,i-.1,l-(t==="flip"?-.3:.35),6.5),Ke={k:"meet"},a.lock=!0,a.yaw=ti(i-a.x,l-a.z),yield*Ri(a,"curl",.3),Pn("cross");let h=pt(null,[i,s,l],c,2.3,{hot:!0}),f=$.f,u=!1;Xi("meet"),Rl=null;let d=o==="header"?.34:o==="bike"?.46:.24;for(us={x:i,y:s,z:l,u:0},Ve("#tap").hidden=!1,Ve("#tell").textContent=Yd.meet,Ve("#tell").hidden=!1;$.f===f;){let M=f.T-f.t;us.u=f.t/f.T,tn=M<.75?Mt(.24,.42,Fe.k):1,!u&&M<=d&&(u=!0,n.lock=!0,n.yaw=o==="bike"?Qt:0,he(n,o==="volley"?"strike":o,o==="header"?{T:.7,h:.5*Et(fs,1.6)}:o==="bike"?{T:.95}:{style:"volley"})),Rl===null&&Nl&&(Rl=M),yield .001}Nl=!1,us=null,Ve("#tap").hidden=Ve("#tell").hidden=!0,tn=1,At.shake=.25,Re.kick(1);let m=Rl===null?9:Rl,y=m<.13?2:m<.34?1:0,g=Math.random()<.5?-1:1;if(Ci=n,!y)return pt(null,[g*2.6,4.2,j+3],.6,.4,{hot:!0}),_t(m>8?"TAP!":"TOO EARLY!","bad"),yield .5,he(n,"oops"),pa(),yield .5,!1;y===2&&(As=!0,_t("PERFECT!"));let p=[g*(y===2?2.1:1.35),t==="head"?.5:1.5];return yield*sp(p,{T:.42,sure:y===2})}function*Ri(n,e,t){n.lock=!0,t!==void 0&&e!=="laces"&&(n.yaw=t),he(n,"strike",{style:e,pow:e==="pass"?.5:.9,h:.2}),yield e==="pass"?.16:.24,Re.kick(e==="pass"?.4:.9),n.lock=!1}var xn=n=>{$.own=n,$.f=$.v=null,ht=n,n.lock=!1},pa=()=>{Re.save?Re.save():Re.ooh()};function*qg(n){let e=ht;ye(X,le(.3),n,7),e.lock=!0,e.yaw=ti(X.x-e.x,X.z-e.z),yield*Ri(e,"pass"),yield pt(null,()=>[X.x,ft,X.z+.7],.7,0,{hot:!0}),xn(X),Re.win(),yield()=>X.tx===null}function*cs(n,e,t){Fl();let i=ht;if(i===n){ye(n,e,t,7),yield()=>n.tx===null;return}i.lock=!0,i.yaw=ti(e-i.x,t-i.z),ye(n,e,t,7),he(i,"strike",{style:"pass",pow:.5}),yield .16,Re.pass(),yield pt(null,()=>{let s=gu(n);return[s[0],ft,s[2]]},.42),i.lock=!1,$.own=n,ht=n,yield()=>n.tx===null}var ma={"d-run":{win:{fast:3,strong:2},who:0,sign(n){kl(le(0),n-5.6,Qt)},play:{*fast(n,e){let t=fe[0];n.lock=!1,Ke={k:"run",a:n,back:1},n.hot=!0,ye(t,le(0),e-6,6.2),ye(n,le(.7),e-5,11.5),yield()=>n.tx===null,he(n,"slide"),Re.tackle(),At.shake=.35,St.dust(t.x,t.z,20),n.hot=!1,yield .12,he(t,"fall"),_t("GOT IT!"),yield*la(n)},*strong(n,e){let t=fe[0];Ke={k:"low",z:e-3.4},ye(t,le(0),e-2.6,5),n.lock=!1,ye(n,le(0),e-5,7),yield()=>t.tx===null,yield*xu(n,t,1),yield .4,yield*la(n)}}},"d-tank":{win:{trick:3,strong:2},who:7,sign(n){js(le(0),n)},play:{*strong(n,e){let t=fe[7];Ke={k:"low",z:e-3.4},ye(t,le(0),e-1.6,4),yield*xu(n,t,1),yield .5,yield*la(n)},*trick(n,e){let t=fe[7];n.lock=!1,Ke={k:"low",z:e-3},ye(n,le(.4),e-1.7,8),yield()=>n.tx===null,ni=.35,Re.skill(),pt(null,[le(1.4),ft,e-1.9],.28),ye(n,le(1.5),e-2.2,7),_t("THANK YOU!"),yield .3,he(t,"oops"),yield .35,he(t,"fall"),At.shake=.3,Re.tackle(),St.dust(t.x,t.z,20),yield*la(n)}}},"d-cross":{win:{head:3,fast:2},who:1,box:1,sign(n){js(.2,-j+5.2)},play:{*head(n){let e=fe[1],t=[.2,1.9,-j+5.2];Ke={k:"box"},n.lock=!1,ye(n,.2,-j+4.9,7),ye(fe[0],.5,-j+6.2,5),e.lock=!0,e.yaw=-1.6,yield*Ri(e,"curl");let i=pt(null,t,1.35,2.2,{hot:!0});yield .9,n.lock=!0,n.yaw=0,he(n,"header",{T:.8,h:.75*Et(fs,1.6)}),tn=.5,yield i,tn=1,Re.kick(1),At.shake=.3,_t("BOING!"),he(fe[0],"stumble"),ye(X,-.5,-6,9),yield pt(null,()=>[X.x,ft,X.z+.7],1.3,3,{hot:!0}),xn(X),Re.win()},*fast(n){let e=fe[1];Ke={k:"box"},n.lock=!1,n.hot=!0,e.lock=!0,e.yaw=-1.6,ye(n,3.4,-j+5.4,10.5),yield*Ri(e,"curl"),pt(null,[3.4,.7,-j+5.4],.75,.8),yield .75,n.hot=!1,Re.kick(.9),he(n,"strike",{style:"laces"}),ye(X,-.5,-6,9),yield pt(null,()=>[X.x,ft,X.z+.7],1.2,2.6,{hot:!0}),xn(X),Re.win()}}},"d-pass":{win:{pass:3,fast:2},who:2,sign(n){kl(le(1.6),n-3.6,Qt-.5*kt.m)},play:{*pass(n,e){yield*Yg(n,e,8)},*fast(n,e){n.hot=!0,yield*Yg(n,e,11),n.hot=!1}}},"d-dance":{win:{trick:3,fast:2},who:0,sign(n){js(le(0),n)},play:{*trick(n,e){let t=fe[0];n.lock=!1,Ke={k:"low",z:e-3.2},ye(n,le(-.2),e-1.7,7),yield()=>n.tx===null,he(t,"step"),he(n,"step"),yield .95,t.act=null,n.act=null,ni=.35,Re.skill(),pt(null,[le(-1.3),ft,e-2],.25),ye(n,le(-1.3),e-2.3,7),yield .3,he(t,"fall"),_t("MY DANCE!"),yield*la(n)},*fast(n,e){let t=fe[0];n.lock=!1,n.hot=!0,Ke={k:"low",z:e-3.2},ye(n,le(.2),e-1,11),he(t,"step"),yield()=>n.tx===null,n.hot=!1,he(n,"poke"),he(n,"slide"),Re.tackle(),At.shake=.3,yield .12,he(t,"fall"),_t("GOT IT!"),yield*la(n)}}}};function*Yg(n,e,t){let i=fe[2],s=fe[0];n.lock=!1,Ke={k:"low",z:e-4},ye(n,le(1.9),e-3.6,t),i.lock=!0,i.yaw=ti(s.x-i.x,s.z-i.z),yield .15,yield*Ri(i,"pass"),yield pt(null,()=>[n.x,ft,n.z-.3],.55),Re.pass(),_t("I KNEW IT!"),he(s,"oops"),he(i,"oops"),xn(n),yield .5,Re.win()}function*la(n){yield .25,n.act=null,$.own=null,pt(null,()=>[n.x+.2,ft,n.z+.6],.35),yield .35,xn(n),n.smile=1,Re.win(),yield .3}function*zM(n,e,t){let i=kt.d,s=!fe.includes(ht),r=i>0?LM(le(0),t+3):ht;if(n.lock=!1,i>0&&s&&!Mr[kt.step].abs&&(yield*cs(n,le(-.9),t+.4)),Ke={k:"oops",a:n},e==="fast"?(n.smile=1,ye(n,i>0?r.x:le(5),i>0?r.z-1:t-6,10.5),yield()=>n.tx===null,i>0?(At.shake=.35,Re.tackle(),St.dust(n.x,n.z,16),he(n,"fall",{back:!0,up:.5}),$.own=null,$.v=[-2,3.5,-1.5]):he(n,"stumble")):e==="pass"?(n.yaw=i>0?0:Qt,i>0&&(yield*Ri(n,"pass"),yield pt(null,()=>[r.x,ft,r.z-.6],.45),$.own=r),he(n,"oops")):e==="strong"?(n.act={k:"tired"},n.at=0,n.tx=i>0?le(-1.4):le(1.6),n.tz=t+(i>0?2.6:-2),n.sp=2.4,yield .8,i>0?(ye(r,n.x+.3,n.z+.9,7),yield()=>r.tx===null,Re.tackle(),$.own=r):he(n,"fall")):e==="shot"?(n.lock=!0,n.yaw=0,he(n,"strike",{style:"laces"}),yield .24,Re.kick(1),i>0&&$.own===n?pt(null,[5,17,j+22],1.5,2,{hot:!0}):n.spin=0,yield .35,he(n,"oops")):e==="trick"?(he(n,"step"),yield .9,he(n,"fall"),Re.tackle(),St.dust(n.x,n.z,12),$.own===n&&($.own=null,$.v=[1.5,1,2])):e==="head"?(ye(n,n.x,n.z+i*1.6,7),yield .22,he(n,"header",{T:.6,h:.5}),yield .55,he(n,"fall"),St.dust(n.x,n.z,16),Re.tackle(),$.own===n&&($.own=null,$.v=[-1,1.5,1])):e==="flip"?(n.lock=!0,he(n,"bike",{T:.95}),yield .7,At.shake=.35,Re.tackle(),St.dust(n.x,n.z,20),$.own===n&&($.own=null,$.v=[0,2,-2])):(he(n,"call"),yield .5,n.act=null,ye(n,le(6),t+i*3,8),yield .5,he(n,"oops")),i<0&&ht.on&&fe.includes(ht)){let o=ht;$.own=o,ye(o,le(-1.6),t-5,8),yield .7,he(o,"cheer",{how:"pump"})}else r&&r.on&&$.own===r&&he(r,"cheer",{how:"pump"});yield .75}var Jr=null,En=!1,Yn=[],Nl=!1,Rl=null,us=null,Ts=0,op=!1;var Es=n=>Mr[n]||ma[n],Kd={space:["fast","nico"],crowd:["pass","emi"],giant:["strong","tara"],far:["shot","ivy"]},tr=n=>De.own[n]||0;function NM(){let n=new Set,e=t=>{let i=Xg(t).filter(o=>!n.has(o.id)),s=i.filter(o=>tr(o.id)),r=s.length&&Math.random()<.7?Wi(s):Wi(i.length?i:Xg(t));return n.add(r.id),r.id};Yn=Fe.steps.map(t=>{let i=Es(t);if(!i)return{step:t};if(En)return{step:t,need:Kd[t][0],c:[{k:Kd[t][0],id:Kd[t][1]}]};let s=Object.keys(i.win).find(h=>i.win[h]===3),r=Object.keys(i.win).filter(h=>h!==s),o=pu(Object.keys(kn).filter(h=>!i.win[h]&&(Fe.n>9||!Fe.n||"fast pass strong shot trick".includes(h)))),a=Fe.n&&Fe.n<8,c=a&&t==="crowd"?"pass":a&&t==="giant"?"strong":s,l=[c];for(!a&&Math.random()<.6&&r.length&&l.push(Wi(r));l.length<3;)l.push(o.pop());return{step:t,need:c,c:pu(l).map(h=>({k:h,id:e(h)}))}})}function lx(){for(let e of qn)Qs.remove(e.pl.group),e.pl.mat.dispose(),zn.splice(zn.indexOf(e),1);NM(),qn=[],Yn.forEach(e=>(e.c||[]).forEach(t=>qn.push(t.m=$g(t.id,t.k,qn.length))));let n=new Set(qn.map(e=>e.id));for(let e of pu(da)){if(qn.length>=9)break;n.has(e.id)||(n.add(e.id),qn.push($g(e.id,_u(e),qn.length)))}St.players=zn}var DM=[2,3,4,5,6,7,8,9,11,12];function $g(n,e,t){let i=au(n),s=TM(i),r=ha(s,{...mu,boots:s.boots},DM[t],i.name,e==="strong"?1.1:1);return r.k=e,r.id=n,r.on=!1,r.gold=tr(n)>1,r}var Zg=-1,Kg=-1;function cx(){let n=Zs[Fe.w],e=Fe.tw.has("big"),t=Fe.tw.has("moon")&&Fe.w!==9?5:n.place;if(Kg!==t){Kg=t,Ei&&Ei.dispose();let o=_l[t];Ei=ug(Qs,t,{colors:[mu.a,mu.b],glow:UM}),St.key=Ei.key,Qs.environmentIntensity=o.env,St.r.toneMappingExposure=(o.ex||1)*1.03,St.size()}let i=Fe.w+(e?.5:0)+(Fe.boss?.25:0);if(Zg===i)return;Zg=i;for(let o of[...fe,Ye].filter(Boolean))Qs.remove(o.pl.group),o.pl.mat.dispose(),zn.splice(zn.indexOf(o),1);fe=Array.from({length:10},(o,a)=>{let c=Rd(Fe.w+1,a);return a===7?ha(IM,{...n.kit,boots:"#111"},5,"Tank",e?1.72:1.5):ha(c.look,{...n.kit,boots:"#f4f7fb"},a+2,c.name,e?1.3:1)});let s=Rd(Fe.w+3,7),r=Fe.gk;Ye=ha(s.look,{a:"#b6ff2e",b:"#1b2250",shorts:"#1b2250",socks:"#b6ff2e",style:"plain",boots:"#fff",...Fe.boss?{a:"#e0246f",socks:"#e0246f"}:{}},1,Fe.boss?Fe.boss.name.split(" ").pop():s.name,r.size||(e?1.25:1)),Ye.gk=!0,St.players=zn}var UM=gr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),Jg=[[-4.6,-5],[3.6,-6.4],[.4,-8.5],[6.8,-3],[8.4,1.4],[-3.8,-9.5],[9.5,-6],[-1.6,-12],[5,-11]],jg={space:[[-3.3,-1.5],[2.1,-.7],[4.3,-2.2]],wing:[[-2.6,-1.6],[-4.4,1.2],[-1,-3]],decoy:[[-3.2,-1.4],[2.4,1.2],[4.6,-1.4]],steal:[[-3.4,.4],[2.4,-.3],[4.4,1.2]],cross:[[-2.7,-9.4],[.9,-10.6],[4.6,-10]]};function Jd(n,e){let t=Es(n.step),i=kt.d,s=0,r=(n.c||[]).map(c=>c.m),o=i<0?(t.box?[[-2.6,-j+4.6],[1.9,-j+3.6],[4.6,-j+7]]:n.step==="d-run"?[[-3.1,e+2.4],[2.6,e-4.6],[4.6,e-.6]]:[[-3,e-3.4],[2.2,e-4.6],[4.8,e-2.6]]).map(([c,l])=>t.box?[c,l]:[le(c),l]):(jg[n.step==="corner"?"cross":n.step]||jg.space).map(([c,l])=>t.abs?[c,j+l]:[ua(le(c)),e+l]),a=En?[0]:[0,1,2];r.forEach((c,l)=>{let[h,f]=o[a[l]];(c!==ht||t.theirs!==void 0||i<0)&&(mi(c,h,f,i<0?8.4:7),c.spot=[h,f])});for(let c of[...qn,X])if(!r.includes(c)&&c!==ht){if(c===X&&i>0&&!t.abs){let f=n.step==="decoy"?[le(0),e+4.6]:[le(.9),e-2.8];ye(X,f[0],f[1],8);continue}let[l,h]=Jg[s++%Jg.length];i>0?ye(c,t.abs?l*.8:ua(le(l)),(t.abs?j-14:e)+h*.9,7):mi(c,ua(l),en(-j+4,(t.box?-j+10:e)-h*.2-8+s*1.6),7)}}function FM(){let n=Yn.filter(s=>Mr[s.step]&&!Mr[s.step].abs),e=Yn.filter(s=>ma[s.step]),t=En?[-12.4,-3.8,4.9,13.8]:[[],[5],[-3,8.4],[-9,1.4,11.6]][n.length],i=[[],[-9.5],[-3,-12]][e.length];n.forEach((s,r)=>{s.z=t[r],s.step==="wing"&&(s.z=8.5),s.step==="far"&&(s.z=13.8),s.step==="steal"&&(s.z=Yn[1]&&Yn[1].step==="chip"?-4:Et(t[r],1))}),e.forEach((s,r)=>{s.z=ma[s.step].box?-j+9:i[r]})}function Qg(n){let e=Es(n.step);kt={cx:e.cx||0,m:e.flat||e.abs||En?1:Fe.mir?-1:1,z:n.z,d:ma[n.step]?-1:1,step:n.step},e.abs&&(kt.cx=0,n.z=kt.z=j-10)}function jd(n){let e=ma[n.step],t=n.z,i=o=>fe[o],s=(o,a,c,l=8)=>mi(i(o),a,c,l),r=i(e.who);return[[4.4,-3],[4.4,-3],[-3.8,4],[1.2,7],[5.2,5.4],[8.4,7],[-4,16],[-1,17],[3,16.6],[7,16]].forEach(([o,a],c)=>s(c,ua(le(o)),t+a)),e.box?(s(1,10.4,-j+6),s(0,1.1,-j+8.4),s(2,-3.6,-j+9.4),s(3,3.2,-j+11)):e.who===7?(s(7,le(0),t,7.5),s(0,le(-4),t-1.4)):n.step==="d-pass"?(s(2,le(0),t),s(0,le(3.2),t-7.4),s(1,le(-4.2),t-3)):s(0,le(0),t),ht=r,r}function*OM(){Ul=0,Sr=3,As=!1,jr=[],qi=[],Ci=null,Fl(),fs=Fe.tw.has("moon")?1.9:1,zl=Fe.tw.has("ball")?2.7:1,sx.scale.setScalar(zl),Ts=0,Vi=Fe.boss?{n:0,of:3}:null,Mu();for(let t of zn)t.on=!0;jt.on=!1,FM(),gn(Ye,0,j-.7,Qt);let n=Yn[0],e=Es(n.step);if(e){Qg(n);let t=kt.d<0?6:-6;kt.d<0?(jd(n),fe.forEach((i,s)=>{i.x=i.tx,i.z=i.tz+(ma[n.step].box?3:6),i.yaw=Qt,i.act=null})):Ll[n.step==="corner"?"cross":n.step].forEach(([i,s],r)=>{gn(fe[r],Mr[n.step].abs?i:ua(le(i)),Et(j-3,n.z+(Mr[n.step].abs?10:0)+s+(Mr[n.step].abs?-1:3.4)),Qt)});for(let i of qn)gn(i,0,n.z+t,kt.d<0?Qt:0);gn(X,le(-.6),n.z+t,0),kt.d>0&&(ht=X,n.step==="corner"?gn(X,ex-.4,j-.4,-1.9):e.theirs!==void 0&&(ht=fe[e.theirs])),Jd(n,n.z);for(let i of qn)i.tx!==null&&(i.x=i.tx,i.z=i.tz-(kt.d>0?5:-4));$.own=ht}else{for(let t of qn)gn(t,Wi([-1,1])*(4+Math.random()*5),j-19-Math.random()*6,0);fe.forEach((t,i)=>gn(t,Ll.shut[i][0],j+Ll.shut[i][1],Qt)),gn(X,0,j-12,0),ht=X,$.own=X,kt={cx:0,m:1,z:j-12,d:1,step:"space"}}$.f=$.v=null,[$.x,$.y,$.z]=gu($.own),Ke={k:"tv"},At.snap=!0,Xr("hot"),Pn("kick"),Re.whistle&&Re.whistle(),ip();for(let t=0;t<Yn.length;t++){let i=Yn[t],s=Es(i.step);if(er=i,s){Qg(i);let r=i.z;if(kt.d<0){if(!fe.includes($.own)){jd(i);let c=ht;$.own&&(c.x=c.x),pt(null,()=>[c.x,ft,c.z],.5,.6),yield()=>!$.f}let a=jd(i);$.own=a}else np(i.step==="corner"?"cross":i.step,s.abs?j:r),s.theirs!==void 0&&(ht=fe[s.theirs],$.own!==ht&&(t&&pt(null,()=>[ht.x,ft,ht.z],.6,.8),yield()=>!$.f,$.own=ht));if(s.sign(r),Jd(i,r),Ke={k:s.abs?"cross":s.box?"box":"way",z:r},kt.d>0&&!s.abs&&s.theirs===void 0){let a=ht;ye(a,le(-.4),r-.2,Pi(a.x-le(-.4),a.z-r)>11?9.4:6.4),yield()=>a.tx===null}if(i.step==="corner"&&ht!==X||i.step==="corner"&&t){let a=ht;$.own=null,yield pt(null,[13,.4,j+1],.8,1),_t("CORNER!"),yield .3,gn(X,ex-.4,j-.4,-1.9),xn(X),[$.x,$.y,$.z]=gu(X),Jd(i,r),At.snap=!0}let o=Wt;yield()=>Wt-o>1.9||Wt-o>.4&&[...fe.slice(2),...i.c.map(a=>a.m)].every(a=>a.tx===null||Pi(a.tx-a.x,a.tz-a.z)<.4),yield .1;for(let a of i.c)he(a.m,"call");yield*BM(i,r,t)}else if(i.step==="save")yield*YM(t);else{let r=!Yn.slice(t+1).some(o=>o.step!=="save");if(yield*qM[i.step](t,r),tt==="lost")return}if(tt==="lost")return}yield*$M()}var ex=17,Vi=null;function*qr(){return Sr--,Ul++,Mu(!0),xa(120),Sr<0?(tt="lost",Mx(),!0):!1}function*BM(n,e,t){let i=Es(n.step),s=[...n.c],r=GM(),o=qi.length;for(;;){HM(n,s,e),yield()=>Jr;let a=Jr;Jr=null,ap(s);for(let l of n.c)l!==a&&(l.m.act=null);a.m.act=null;let c=i.win[a.k];if(c){if(jr.push(a),(c===3||a.m.gold)&&(As=!0),De.seen[n.step]=(De.seen[n.step]||0)+1,ip(),a.m.smile=1,Re.skill(),(yield*i.play[a.k](a.m,e,a.k))===!1){if(yield*qr())return;yield .4,jr.pop(),ip(),yield*tx(o,r);continue}yield .15;return}if(yield*qr())return;yield*zM(a.m,a.k,e),Re.ooh(),_t("OOPS!","bad"),Xi("oops"),yield .6,yield*tx(o,r),s=s.filter(l=>l!==a)}}var hx=["jk","x","z","yaw","v","tx","tz","sp","act","at","on","lock","look","smile"],GM=()=>({a:zn.map(n=>[n,hx.map(e=>e==="act"&&n.act?{...n.act}:n[e])]),b:{...$},c:ht});function*tx(n,e){document.body.classList.add("rew"),Re.skill();let t=qi.length;tt="rewind";for(let i=t-1;i>n;i-=4)ux(qi[i]),yield .001;for(let[i,s]of e.a)hx.forEach((r,o)=>i[r]=r==="act"&&s[o]?{...s[o]}:s[o]);Object.assign($,{f:null,v:null},e.b),ht=e.c,qi.length=n,tt="play",document.body.classList.remove("rew"),Ke={k:Es(er.step)&&Es(er.step).abs?"cross":"way",z:er.z}}function VM(n){$d+=n,!($d<1/45)&&($d=0,qi.push({b:[$.x,$.y,$.z],a:zn.map(e=>e.on?{x:e.x,z:e.z,y:e.yaw+(e.spin||0),p:e.pose.slice(),s:e.smile}:null)}))}function ux(n,e,t=0){zn.forEach((r,o)=>{let a=n.a[o];if(r.pl.group.visible=!!a,!a)return;let c=e&&e.a[o];if(c){let l=r.b;ml(l,a.p,c.p,t),r.pl.set(l,Mt(a.x,c.x,t),Mt(a.z,c.z,t),a.y+Il(a.y,c.y)*t)}else r.pl.set(a.p,a.x,a.z,a.y)});let i=n.b,s=e?e.b:i;if([$.x,$.y,$.z]=[0,1,2].map(r=>Mt(i[r],s[r],t)),An&&An.sh===1&&tt==="replay")for(let r of fe)r.pl.group.visible=!1;St.roll($.x,$.y+ft*(zl-1),$.z),vu.push($.x,$.y,$.z,e?.5:0)}function HM(n,e,t){let i=Es(n.step);tn=0,ni=Et(ni,.35),Hi={t:0,z:t,left:e},Ke={k:i.abs?"cross":i.box?"box":"way",z:t,near:!0},Jr=null,Ve("#pop").className=Ve("#intro").className="";for(let c of Nn.keep||[])c.visible=!0;Re.freeze?Re.freeze():Gg(3),Xr("menu"),document.body.classList.add("still"),Xi(En?"t_"+n.need:n.step),Fe.tw.has("clock")&&!Ts&&(Ts=20);let s=Ve("#tray"),r=En||(De.seen[n.step]||0)<2||e.length<3,o=Fe.tw.has("memo")&&!r;Ve("#ask").innerHTML=En?`${qd[n.step]}<small style="--c:${kn[n.need].c}">${ca(n.need)}Give it to the ${kn[n.need].n.toUpperCase()} one!</small>`:qd[n.step],s.innerHTML=`<div class="${o?"memo":""}">${n.c.map((c,l)=>{let h=au(c.id),f=kn[c.k],u=!e.includes(c);return`<button data-pick="${l}" ${u?"disabled":""} class="${r&&c.k===n.need?"tip":""} ${tr(c.id)?"mine":""}" style="--c:${f.c};--i:${f.i};--d:${l*70}ms"><img src="${bu(c.id)}" alt=""><span>${ca(c.k)}<b>${f.n}</b></span>${o?"<u>?</u>":""}<small>${h.name}${tr(c.id)>1?" \u2605":""}</small></button>`}).join("")}${En?WM:""}</div>`,s.hidden=!1;let a=Ve("#need");a.innerHTML=ca(n.need),a.style.setProperty("--c",kn[n.need].c),a.style.setProperty("--i",kn[n.need].i),a.hidden=!r||!i.help,i.help&&(a.dataset.x=i.abs?i.help[0]:le(i.help[0]),a.dataset.y=i.help[1],a.dataset.z=(i.abs?j:t)+i.help[2])}function ap(){Hi=null,tn=1,Ve("#tray").hidden=Ve("#need").hidden=!0,document.body.classList.remove("still"),Fl(),Xr("hot")}var WM='<svg class="tap" viewBox="0 0 64 76" width="70" height="83" aria-hidden="true"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4"/></svg>',ip=()=>{let n=Yn.filter(e=>e.c).length;Ve("#chain").innerHTML=Array.from({length:n},(e,t)=>jr[t]?`<i class="in" style="background-image:url(${bu(jr[t].id)})"></i>`:"<i></i>").join("")},XM='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.500 1 3 3.500 1 6.500 1 9 1 11 2.500 12 4.500 13 2.500 15 1 17.500 1 20.500 1 23 3 23 6.500 23 11 19 15 12 21z"/></svg>';function Mu(n){Ve("#hearts").innerHTML=En?"":[0,1,2].map(e=>`<i class="${e<Sr?"":"no"} ${n&&e===Sr?"pop":""}">${XM}</i>`).join("")+(Vi?`<span class="boss">${Fe.boss.name}${[0,1,2].map(e=>`<b class="${e<Vi.n?"no":""}"></b>`).join("")}</span>`:"")}var yn=null,fa=null,di="shoot",Yr=0,hs=null,yu=(n,e=!0)=>{Ve("#tell").textContent=Yd[n],Ve("#tell").hidden=!e,Ve("#swipe").hidden=!e||n==="meet",e&&(Ve("#swipe").dataset.k=n)};function fx([n,e],t,i){let s=Ye,r=i.mix?[["low",.4],["high",.4],["low",1]][(Vi?Vi.n:0)%3]:null,o=i.reach+i.v*en(0,t-i.r-(i.nap?.12:0)),a=i.low??(r&&r[0]==="low"?r[1]:1),c=i.high??(r&&r[0]==="high"?r[1]:.86);return e<.62?o*=a:e>1.42&&(o*=c),Ln(n-s.x)<o}var Dl=([n,e])=>Ln(n)<Wn-.05&&e<on-.05;function*sp(n,e={}){let t=e.T||.52,i=Fe.gk,s=!e.sure&&Dl(n)&&fx(n,t,i),r=n[0]-Ye.x,o=pt(null,[n[0],n[1],s?j-.95:j+.35],t,e.h??.25,{hot:!0,bend:e.bend||0});yield Et(.16,i.r);let a=r>0?-1:1;he(Ye,"dive",{dir:s?a*en(.35,_r(Ln(r)/1.3)):a,high:n[1]>1.35?.85:n[1]>.7?.45:.1});let c=s?n[0]-Math.sign(r)*Et(Ln(r),.75):Ye.x+Math.sign(r)*Et(Ln(r)*.55,1.2);if(Ye.tx=en(-2.3,Et(2.3,c)),Ye.tz=j-.65,Ye.sp=s?en(2.5,Ln(c-Ye.x)/en(.12,t-.12)):2.6,Ye.jk=!1,tn=.5,yield o,tn=1,s)return pa(),Pn("save"),At.shake=.25,_t("SAVED!","bad"),$.v=[Math.sign(r)*2.5+(Math.random()-.5),2.4,-4.5],yield .75,!1;if(!Dl(n)){let l=Ln(Ln(n[0])-Wn)<.22&&n[1]<on||Ln(n[1]-on)<.2&&Ln(n[0])<Wn;return _t(l?"THE POST!":"WIDE!","bad"),Re.ooh(),l&&($.f=null,$.v=[-Math.sign(n[0])*2,1,-5],Re.kick(.8),At.shake=.3),yield .7,!1}return yield*rp(n),!0}function*rp(n){Ei.hitNet(1,n[0],n[1],1),Ei.u.hype.value=1,$.f=null,$.v=[0,-1,.2],Re.goal?Re.goal():Re.win(),Pn("goal"),hi&&hi("roar",.9),At.shake=.45,_t(Wi(["GOAL!","GOAL!","GOLAZO!"]),"goal"),Yr=qi.length,xa(40)}var dx=()=>{Ye.act=null,Ye.lock=!1,Ye.tx=Ye.x,ye(Ye,0,j-.7,4),Ye.look=null};function*cu(n,e){yn=fa=null,di=e,tt="shoot",tn=.35,yu(e),Ye.act=null,Ye.sway=e!=="chip";let t=Wt;yield()=>fa,Ye.sway=!1,tt="play",yu(e,!1),tn=1,ni=1;let i=fa;return yn=null,i}function*hu(n,e){AM(X),X.act=null,ye(X,n,e,9),yield pt(null,()=>[X.x-.1,ft,X.z+.65],.8,1.4),xn(X),X.lock=!0,yield()=>X.tx===null,X.yaw=0,dx()}function uu(){Ll.shut.forEach(([n,e],t)=>{fe[t].act&&fe[t].act.k==="fly"||mi(fe[t],n,j+e,7)}),qn.forEach((n,e)=>{n!==ht&&ye(n,[-5.6,6,-4.4,7.4,-6.4,4.6,8,-5,5.4][e],j-[9.5,10.5,13,12,14,15,16,17,18][e],6)})}var qM={*shoot(n,e){let t=Yn.slice(0,n).filter(a=>a.step==="shoot").length,i=Fe.k,s=Vi?[0,-3.6,3.4][t]:[0,0,-2.6,2.6][Fe.n%4]*(i>.1?1:0),r=Vi?[9,10.4,8.6][t]:8.6+1.6*i;Ci=X;let o=ht;for(uu(),o!==X&&(ye(X,s,j-r-1.2,8.5),ye(o,s>0?-4.2:4.2,Et(en(o.z+1.2,j-12),j-8),6.5),yield()=>X.tx===null&&o.tx===null,o.lock=!0,o.yaw=ti(X.x-o.x,X.z-o.z),yield*Ri(o,"pass"),yield pt(null,()=>[X.x-.1,ft,X.z+.65],.5),ye(o,o.x>0?6:-5.6,j-6,4)),xn(X),X.lock=!0,X.yaw=0,ye(X,s,j-r,6),Ke={k:"shoot"},yield()=>X.tx===null,X.yaw=0,(!t||!Vi)&&Xi(Vi?"boss":"shoot");;){let a=yield*cu(X,"shoot");if(X.lock=!0,he(X,"strike",{style:"laces",dir:ti(a[0]-X.x,j-X.z)}),yield .24,Re.kick(1),At.shake=.2,yield*sp(a,{bend:a[2]||0}))break;if(yield*qr())return;yield*hu(s,j-r)}X.lock=!1,Vi&&(Vi.n++,As=!0,Mu(),e||(he(Ye,"oops"),he(X,"cheer",{how:"pump"}),yield 1.1,_t(Vi.n===1?"2 MORE!":"1 MORE!"),dx(),yield .3,yield*hu(0,j-13)))},*chip(){Ci=X;let n=ht,e=j-23;uu(),n!==X&&(ye(X,0,e-1,9),yield()=>X.tx===null,yield*nx(n)),xn(X),ye(X,0,e,6),ye(Ye,.3,j-9.5,7),Ke={k:"chip"},yield()=>X.tx===null,X.lock=!0,X.yaw=0,Xi("chip");let t=Fe.gk;for(;;){mi(Ye,.3,j-9.5,5);let i=yield*cu(X,"chip");he(X,"strike",{style:"chip",dir:0}),yield .2,Re.kick(.9),Ke={k:"fly"};let s=i[1]<.75,r=i[0],o=pt(null,[r,Et(i[1],2.6),j+.35],1.9,7.4,{hot:!0});if(ye(Ye,r*.6,j-1.2,4.6+2*Fe.k),yield o,Dl(i)&&!(s&&Ln(r)<1.1)){As=!0,yield*rp(i),he(Ye,"fall");break}if(Dl(i)?(pa(),_t("SAVED!","bad")):(_t("WIDE!","bad"),Re.ooh()),yield .8,yield*qr())return;Ke={k:"chip"},yield*hu(0,e),ye(Ye,.3,j-9.5,8),yield .4}X.lock=!1},*free(){Ci=X;let n=Fe.mir?-1:1,e=n*3.2,t=j-11.5;uu(),gn(X,e+.1,t-.5,0),xn(X),[$.x,$.y,$.z]=[e,ft,t],Ke={k:"free",x:e},At.snap=!0;let i=Mt(e,n*1.25,.45),s=Mt(t,j,.45);for(fe.slice(2,6).forEach((r,o)=>{gn(r,i+(o-1.5)*.62,s,Qt),r.act={k:"proud"},r.lock=!0,r.yaw=ti(e-r.x,t-r.z)}),gn(Ye,-n*1,j-.7,Qt),yield .5,Xi("free"),X.lock=!0,$.own=null;;){[$.x,$.y,$.z]=[e,ft,t],$.f=$.v=null,gn(X,e+.75,t-1.5,-.35),X.lock=!0,Ye.act=null,Ye.x=-n*1,Ye.z=j-.7;let r=yield*cu(X,"free");ye(X,e+.14,t-.46,5),yield()=>X.tx===null,X.lock=!0,X.yaw=0,he(X,"strike",{style:"curl"}),yield .24,Re.kick(1);let o=r[2]||0,a=.45,c=Mt(e,r[0],a)+o*4*a*(1-a),l=Mt(ft,r[1],a)+1.05*4*a*(1-a);if(fe.slice(2,6).forEach(h=>he(h,"header",{T:.7,h:.28})),Ln(c-i)<1.22&&l<1.72)pt(null,[c,l,s-.3],.28,0,{hot:!0}),yield .28,Re.tackle(),_t("THE WALL!","bad"),$.v=[-n*1.5,3,-5],At.shake=.25,yield .8,fe.slice(2,6).forEach(h=>{h.act={k:"proud"}});else if(yield*sp(r,{T:.72,h:1.05,bend:o})){As=!0;break}if(yield*qr())return;fe.slice(2,6).forEach(h=>{h.act={k:"proud"}})}X.lock=!1},*rush(){Ci=X;let n=ht;for(uu(),n!==X&&(ye(X,0,j-15,9),ye(n,4.4,j-13,6),yield()=>X.tx===null,yield*nx(n)),xn(X);;){X.lock=!0,X.yaw=0,ye(X,0,j-11,6.5),Ke={k:"rush"},ye(Ye,0,j-7.4,6),yield()=>X.tx===null;let e=Wi([-1,1]);mi(Ye,e*.55,j-8.6,3),Xi("rush");let i=(yield*cu(X,"rush"))[0]>0?1:-1;if(he(Ye,"dive",{dir:-e,high:.05}),ye(Ye,e*1.7,j-9.3,5),X.lock=!1,ye(X,i*1.9,j-8.2,8.4),yield .3,i===e){if($.own=null,$.v=[e,1,-2],pa(),he(X,"fall"),_t("SAVED!","bad"),At.shake=.3,yield .9,yield*qr())return;yield*hu(0,j-13);continue}Re.skill(),_t("BYE!"),yield()=>X.tx===null,ye(X,i*.8,j-5.4,7),yield()=>X.tx===null,X.lock=!0,X.yaw=0,he(X,"strike",{style:"pass",pow:.6}),yield .16,Re.kick(.7),yield pt(null,[i*.3,.3,j+.35],.45,0,{hot:!0}),As=!0,yield*rp([i*.3,.3]);break}X.lock=!1}};function*nx(n){n.lock=!0,n.yaw=ti(X.x-n.x,X.z-n.z),yield*Ri(n,"pass"),yield pt(null,()=>[X.x-.1,ft,X.z+.65],.7,Pi(X.x-n.x,X.z-n.z)>9?1.5:0),xn(X)}var pi=null;function*YM(n){let e=Yn.slice(0,n).filter(s=>s.step==="save").length,t=fe[0],i=[0,2.6,-2.6][e%3]*(Fe.mir?-1:1);kt.d=-1,gn(jt,0,-j+.75,0),jt.lock=!0;for(let s of qn)ye(s,s.x>0?6:-6,en(-j+9,Et(-j+16,s.z)),5);if(fe.slice(1).forEach((s,r)=>mi(s,[5.4,-5.8,7,-7.2,4,-4.4,9,-3,6][r],-j+13+r,6)),$.own!==t){let s=-j+10.6;Pi(t.x-i,t.z-s)>9&&gn(t,i+4,s+5,Qt),ye(t,i,s,8),$.own=null,pt(null,()=>[t.x,ft,t.z-.6],.7,1),!e&&n&&_t("SECOND BALL!"),yield()=>!$.f&&t.tx===null}else ye(t,i,-j+10.6,7),yield()=>t.tx===null;for($.own=t,ht=t,t.lock=!0,t.yaw=Qt,Ke={k:"save"},X.on=!0,ye(X,-7,-j+12,6),e||Xi("save"),yield .55;;){let s=Wi([-1,1]),r=Fe.k,o=[s*(1.25+.75*Math.random()),Wi([.35,1,1.65])];tt="save",Ve("#pop").className="",hs=null,yu("save"),he(t,"strike",{style:"laces"}),ni=tn=.3,yield .2,Ke={k:"save2"},Re.kick(1),pi={at:o,u:0};let a=Mt(.95,.58,r)*(e?.92:1);pt(null,()=>[o[0],o[1],-j+.95],a,.3,{hot:!0});let c=$.f;tn=Mt(.42,.7,r);let l=r>.35&&Math.random()<.5;for(;$.f===c&&!hs;)pi.u=c.t/c.T,l&&!pi.f&&pi.u>.22&&(pi.f=1,o=[-o[0],Wi([.35,1.65])],pi.at=o),yield .001;tt="play",yu("save",!1);let h=$.f===c?c.T-c.t:0,f=!1;if(hs){let d=ti(hs[1],hs[0]),m=ti((o[1]-1)*.9,o[0]);f=Ln(Il(d,m))<(e>1?.85:.95)}tn=.7;let u=f?o:[hs?Math.sign(hs[0])*1.6:0,1];if(he(jt,"dive",{dir:u[0]>0?.95:-.95,high:u[1]>1.35?.85:u[1]>.7?.45:.1}),hs||(jt.act=null),jt.tx=f?o[0]*.55:u[0]*.5,jt.tz=-j+.75,jt.sp=4.6,yield()=>$.f!==c,pi=null,tn=1,f){pa(),Pn("save"),hi&&hi("roar",.7),At.shake=.35,xa(60),_t(Wi(["WHAT A SAVE!","SAVED!","NO WAY!"]),"goal"),$.v=[Math.sign(o[0])*3,2.6,4],he(t,"oops"),h>.18&&(As=!0),yield 1.1,jt.act=null,jt.x=0,Ke={k:"save"};break}if($.f=null,Ei.hitNet(-1,o[0],o[1],1),$.v=[0,-1,-.3],Re.ooh(),_t("OH NO!","bad"),he(t,"cheer",{how:"jump"}),yield 1.1,yield*qr())return;t.act=null,gn(t,i,-j+10.6,Qt),t.lock=!0,$.own=t,jt.act=null,gn(jt,0,-j+.75,0),jt.lock=!0,Ke={k:"save"},yield .6}ht=jt}function*$M(){let n=jr.map(i=>i.m),e=Yn.at(-1).step==="save",t=e?jt:Ci||X;if(En||(De.goals++,br()),e?St.confetti(0,-j+7,160):St.confetti(0,j-6,160),op=!1,e)Ke={k:"joyback"},jt.lock=!1,he(jt,"cheer",{how:"jump"}),[X,...n].forEach((i,s)=>{i.lock=!1,i.on=!0,ye(i,[-1.3,1.3,-2.2,2.2][s%4],-j+[2.6,2.8,4,4][s%4],9)}),yield 1.6,[X,...n].forEach(i=>{i.tx=null,he(i,"cheer",{how:"jump"})}),yield 1.4;else{Ke={k:"joy",h:t},t.smile=1,t.lock=!1,t.act=null,ye(t,-3.2,j-7,7),yield .6;let i=[X,...n].filter(r=>r!==t);i.forEach((r,o)=>{r.lock=!1,r.act=null,r.on=!0,r.z<j-16&&(r.z=j-16),ye(r,-3.2+[-1.1,1.1,.2,-2][o%4],j-7+[.5,.6,-1.1,-.3][o%4],9)});let s=Wt;yield()=>t.tx===null||Wt-s>2;for(let r of[t,...i])r.look={x:t.x+.4,z:t.z-6};he(t,"cheer",{how:"slide"}),he(Ye,"cheer",{how:"sad"}),yield .7,i.forEach((r,o)=>{r.tx=null,he(r,"cheer",{how:o%2?"pump":"jump"})}),Pn("emmagoal"),yield 1.2,yield*ZM()}tt="end",sS()}function*ZM(){tt="replay",Ve("#pop").className="",document.body.classList.add("tv"),Ve("#names").innerHTML=[...jr.map(t=>au(t.id).name),...Ci&&Ci.id?[]:[Ed().name]].map((t,i)=>`<b style="--d:${i*.35}s">${t}</b>`).join("");let n=en(0,Yr-95),e=Et(qi.length-1,Yr+34);for(An={i:n},Ke={k:"replay"},At.snap=!0,vu.clear();An.i<e&&!op;){let t=An.i>Yr-50,i=An.i|0;ux(qi[i],qi[Et(i+1,qi.length-1)],An.i-i),An.i+=(t?17:40)*px,!An.hit&&An.i>=Yr&&(An.hit=!0,Ei.hitNet(1,$.x,$.y,1),Re.kick(.6),hi&&hi("roar",.5)),yield 0}document.body.classList.remove("tv"),Ke={k:"joy",h:Ci||X},At.snap=!0}var px=0;function KM(n){let e=[{g:n,w:0}];return t=>{let i=e[0];if(typeof i.w=="function"){if(!i.w())return}else if((i.w-=t)>0)return;for(let s=0;s<40;s++){let r=i.g.next();if(r.done){Kr=null;return}if(i.w=r.value??0,typeof i.w!="function"||!i.w())return}}}function _t(n,e=""){let t=Ve("#pop");t.textContent=n,t.className=e,t.offsetWidth,t.classList.add("go")}var fi=null,JM={shoot:9,chip:9,free:9,rush:9};function jM(){let n=Ve("#swipe"),e=i=>{let s=Et(innerWidth,innerHeight*1.6),r=(i.clientX-fi.x)/s,o=(fi.y-i.clientY)/innerHeight;fi.pts.push([r,o]);let a=0;if(di==="free"||di==="shoot"){let c=Pi(r,o)||1;for(let[l,h]of fi.pts){let f=(l*o-h*r)/c;Ln(f)>Ln(a)&&(a=f)}a=Ln(a)<.02?0:en(-3.2,Et(3.2,-a*15))*(di==="free"?1:.45)}yn=[en(-Wn-.55,Et(Wn+.55,-r*JM[di])),en(.25,Et(on+.5,.3+o*4.4)),a]};document.addEventListener("pointerdown",i=>{if(tt==="replay"){op=!0;return}if(!i.target.closest("button")){if(us){Nl=!0;return}tt!=="shoot"&&tt!=="save"||(fi={x:i.clientX,y:i.clientY,pts:[]},tt==="shoot"&&(yn=[0,.4,0]),n.classList.add("on"))}}),document.addEventListener("pointermove",i=>{if(fi){if(tt==="shoot")e(i);else if(tt==="save"){let s=i.clientX-fi.x,r=fi.y-i.clientY;Pi(s,r)>34&&(hs=[s,r],fi=null,n.classList.remove("on"))}}});let t=i=>{fi&&(tt==="shoot"&&(e(i),Pi(i.clientX-fi.x,i.clientY-fi.y)>26?fa=yn:yn=null),fi=null,n.classList.remove("on"))};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{fi=null,yn=null})}var Vt=new F,Ht=new F,Cl=new F,mx=null;function QM(n){let e=j0(),t=Ke||{k:"tv"},i=$.x,s=$.z,r=kt.cx*.75,o=kt.d,a=40,c=3.4;if(t.k==="tv")Vt.set(-10+r,4.6,s+1.6*o),Ht.set(r,.6,s+2.8*o),a=e?66:42;else if(t.k==="way"){let l=t.z??s;if(t.near)Vt.set(-11.4+r,6.4,l+2.2*o),Ht.set(.4+r,e?-1.5:En?-.1:-.95,l+(e?2.9:2.8)*o),a=e?68:42,c=5;else{let h=Mt(s,l,.45);Vt.set(-10.4+r,5.2,h+1.6*o),Ht.set(r,.3,h+2.8*o),a=e?66:42}}else if(t.k==="cross")Vt.set(-9.4,t.near?6.2:5.2,j-13.4),Ht.set(e?1.5:2.6,e?-1:-.4,j-5.6),a=e?72:46,c=t.near?5:3;else if(t.k==="box")Vt.set(-9.6,t.near?6.2:4.6,-j+12.6),Ht.set(e?1:2,e?-1:-.5,-j+6),a=e?72:46,c=t.near?5:3.4;else if(t.k==="meet")Vt.set(-4.4,1.75,j-9.4),Ht.set(.3,1.35,j-5.2),a=e?58:36,c=4;else if(t.k==="run"){let l=t.a,h=t.back?-1:1;Vt.set(l.x-4,1.05,l.z+2.9*h),Ht.set(l.x+.5,1.05,l.z+.5*h),a=e?66:46,c=9}else if(t.k==="low")Vt.set(-5.6+kt.cx,1.25,t.z+3.2),Ht.set(.2+kt.cx,1.4,t.z+3.8),a=e?76:52,c=6;else if(t.k==="high")Vt.set(-8.6+r,t.low?2.6:3.4,t.z-1.6),Ht.set(r,1.4,t.z+.3),a=e?74:50,c=4;else if(t.k==="behind")Vt.set(-3.6,2.6,er.z-3.8),Ht.set(.2,1,j-6),a=e?64:46,c=5;else if(t.k==="oops"){let l=t.a;Vt.set(l.x-5.2,1.8,l.z+1.4*o),Ht.set(l.x+.4,1,l.z+1.3*o),a=e?70:48,c=4}else if(t.k==="shoot"||t.k==="rush"){let l=X.x*.8;Vt.set(l+(e?-.6:-1.5),e?2.3:1.75,X.z-(e?4.6:3.9)),Ht.set(e?l*.25:l*.25-.35,e?.9:1.1,j-1),a=e?46:t.k==="rush"?36:32,c=4}else if(t.k==="chip")Vt.set(-1.7,2.7,X.z-5.2),Ht.set(-.2,1.5,j-3),a=e?44:30,c=3.4;else if(t.k==="fly")Vt.set(-4.6,3.4,s-7),Ht.set(i,Mt($.y,1,.35),s+2),a=e?62:46,c=5;else if(t.k==="free")Vt.set(t.x+(e?0:-.9),2,j-16.4),Ht.set(t.x*.35,1.15,j-1),a=e?46:33,c=5;else if(t.k==="save")Vt.set(e?.4:1.4,e?2.4:1.9,-j+(e?15.4:14.2)),Ht.set(e?0:.3,e?.9:1.1,-j+1),a=e?46:31,c=5;else if(t.k==="save2")Vt.set(e?0:.3,1.55,-j+8.6),Ht.set(0,1.1,-j+1),a=e?56:33,c=6;else if(t.k==="joy"){let l=t.h||X,h=cn(Wt*.4)*.5,f=tt==="end";Vt.set(l.x+.4+h,1.25,l.z-(f?5.4:4.7)),Ht.set(l.x-(f&&!e?1.7:0),f&&e?-1:e?.55:.85,l.z),a=e?58:42,c=3}else if(t.k==="joyback"){let l=tt==="end";Vt.set(cn(Wt*.4)*.5,1.35,-j+7.4),Ht.set(l&&!e?1.7:0,l&&e?-1:.9,-j+1.5),a=e?60:44,c=4}else if(t.k==="replay"){let l=An&&An.i>Yr-50,h=An&&An.i>Yr-21,f=Ci||X;if(h)Vt.set(e?-4.6:-4.2,1,j-4.4),Ht.set(Mt(i,0,.6),1.15,Mt(s,j,.72)),a=e?64:46;else if(l&&f.pl.group.position.z>j-14){let d=f.pl.group.position;Vt.set(d.x+2,.75,d.z+3.4),Ht.set(d.x-.1,.95,d.z),a=e?60:42}else Vt.set(i-5.6,1.7,s+1.4),Ht.set(i,1+$.y*.3,s+.5),a=e?64:46;let u=h?2:l?1:0;An&&An.sh!==u&&(An.sh=u,At.snap=!0),c=9}else if(t.k==="menu"){let l=Wt*.12;Vt.set((e?.3:-.9)+cn(l)*.3,1.25,e?6.4:4.5),Ht.set(e?.3:-.9,e?.35:.8,0),a=e?50:36}St.camera(n,{p:Vt,t:Ht,f:a,k:c})}var fu=(n,e,t,i)=>(Cl.set(e,t,i).project(Ks),n.style.transform=`translate(${n.id==="need"?en(42,Et(innerWidth-42,(Cl.x+1)/2*innerWidth)):(Cl.x+1)/2*innerWidth}px,${(1-Cl.y)/2*innerHeight}px)`,Cl.z<1),eS={shoot:.25,rush:.1,free:1.05,chip:7.4};function tS(){let n=tt==="shoot"&&yn&&di!=="rush"&&(Fe.k<.55||di!=="shoot"),e=eS[di]*1;mx.forEach((t,i)=>{if(t.visible=!!n,!n)return;let s=(i+1)/11,r=di==="free"?[$.x,ft,$.z]:[X.x-.1,ft,X.z+.6];t.position.set(Mt(r[0],yn[0],s)+(yn[2]||0)*4*s*(1-s),Mt(r[1],yn[1],s)+e*4*s*(1-s),Mt(r[2],j,s)),t.scale.setScalar(di==="chip"?1.6:1)})}function gx(n){Wt+=n,ni+=(tn-ni)*(1-ws(-n*(tn<ni?16:7)));let e=n*(tn===0&&ni<.02?0:ni);px=n;let t=tt==="replay"||tt==="rewind";Kr&&Kr(tn===0&&!Jr?0:t?n:e);let i=tt==="play"||tt==="shoot"||tt==="save";if(!t){for(let o of zn)EM(o,tt==="menu"?n:e);if(CM(e),i&&e>0&&VM(e),Ye&&Ye.sway&&tt==="shoot"&&di!=="rush"){let o=Fe.gk,a=o.follow&&yn?en(-1.7,Et(1.7,yn[0])):cn(Wt*(o.sway||1.1)*1.25)*(o.nap?.35:1.2);Ye.x+=en(-n*(o.follow?2.1*o.follow:5),Et(n*(o.follow?2.1*o.follow:5),a-Ye.x)),Ye.tx=null,Ye.z=j-.7-(o.out||0)}}for(let o of zn)o.hot&&o.on&&e>0&&tp.emit(0,0,0,4,()=>({x:o.x+(Math.random()-.5)*.5,y:.12+Math.random()*1.2,z:o.z-.35*kt.d-Math.random()*.4,vx:0,vy:.4,vz:1.5*kt.d,g:-.5,d:3,l:.35+Math.random()*.3,s:.3,grow:.6,c:Wi(["#ffd21f","#fff3a0","#ff9a2e"])}));Ei.u.hype.value+=((tt==="end"||tt==="replay"?.7:Hi?.1:.3)-Ei.u.hype.value)*(1-ws(-n*.8)),Fg(Ei.u.hype.value*.7),Ei.update(n,{x:0,z:Ks.position.z*.3+At.t.z*.7}),tp.update(e||n*.05),Nn.arrow.offset.y=-(Wt*.9)%1;for(let o of Ei.near)o.visible=Ks.position.z>-j+3;if(Hi){Hi.t+=n,er.c.forEach(c=>{let l=Nn.spots[c.k];l.visible=Hi.left.includes(c),l.position.set(c.m.x,.024,c.m.z),l.scale.setScalar(1+.09*cn(Wt*5))}),Nn.ring.scale.setScalar(1+.05*cn(Wt*6));let a=Ve("#need");if(!a.hidden){fu(a,+a.dataset.x,+a.dataset.y,+a.dataset.z);let c=a.style.transform.match(/, ?([-\d.]+)px/),l=innerHeight*(En?.4:.3);c&&+c[1]<l&&(a.style.transform=a.style.transform.replace(c[0],", "+l+"px"))}Ts>0&&Hi.t>.5&&(Ts-=n,Ve("#clock").textContent=Math.ceil(Ts),Ts<=0&&(Ts=10,Sr--,Ul++,Mu(!0),_t("TIME!","bad"),xa(120),Sr<0&&(ap(),Kr=null,tt="lost",Mx())))}Ve("#clock").hidden=!(Hi&&Ts>0);let s=Ve("#aim");if(tt==="shoot"&&yn?(s.hidden=!1,s.className=Dl(yn)?"":"out",fu(s,yn[0],yn[1],j)):s.hidden=!0,tS(),us){let o=Ve("#tap");fu(o,us.x,us.y,us.z),o.style.setProperty("--r",1+(1-us.u)*3.4)}let r=Ve("#in");r.hidden=!pi,pi&&(fu(r,pi.at[0],pi.at[1],-j+.6),r.style.setProperty("--r",2.6-1.6*pi.u)),QM(n);for(let o of zn){let a=o.pl.group;a.visible&&o!==X&&o!==Ci&&o!==jt&&tt!=="menu"&&Pi(a.position.x-Ks.position.x,a.position.z-Ks.position.z)<(tt==="shoot"?4:2.7)&&(a.visible=!1)}for(let o of zn){let a=o.pl.group;if(!a.visible)continue;let c=Pi(a.position.x-Ks.position.x,a.position.y-Ks.position.y,a.position.z-Ks.position.z)*Ks.fov,l=c<250&&St.lv<2?1:0;o.dw!==l&&(o.dw=l,o.pl.detail(l))}St.shadows()}var lp=()=>Object.values(De.lv).reduce((n,e)=>n+e,0),ga=()=>{for(let n=1;n<=aa;n++)if(!De.lv[n])return n;return aa},Qr=(n,e)=>{let t=Ve("#sheet");t.innerHTML=e,t.className=n,t.hidden=!1},xx=()=>Object.keys(De.own).length,ya='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 3 2.5 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="currentColor"/></svg>',nS='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 2.500v7h-7z" fill="currentColor"/></svg>',yx='<svg class="cr" viewBox="0 0 24 20" aria-hidden="true"><path d="m2 4 5.5 5L12 1.5 16.5 9 22 4l-2 14H4z" fill="#ffd23f" stroke="#7a3d00" stroke-width="1.5" stroke-linejoin="round"/></svg>',$r=n=>`<svg class="st ${n?"on":""}" viewBox="0 0 24 23" aria-hidden="true"><path d="m12 1 3.300 7 7.700 1-5.600 5.300 1.400 7.600L12 18.200 5.200 21.900l1.400-7.600L1 9l7.700-1z"/></svg>`.replace(/(\d\.\d)00/g,"$1");function iS(){let n=Math.floor(lp()/10);n>De.open&&(De.packs+=n-De.open,De.open=n)}function vx(){Kr=null,Hi=us=pi=null,Nl=!1,hs=fa=yn=null,tn=ni=1,Ts=0,Nn&&Fl(),Ve("#sheet").hidden=!0;for(let n of["tray","need","tap","tell","swipe","aim","in"])Ve("#"+n).hidden=!0;document.body.classList.remove("still","tv","rew","tr"),Ve("#pop").className="",Ve("#intro").className=""}function cp(){Kr=null,vx(),tt="menu",Fe=vr(ga()),cx(),fs=zl=1,sx.scale.setScalar(1),qn.length||lx();for(let i of zn)i.on=!1;Fl(),gn(X,0,0,0),X.lock=!0,$.f=$.v=null,$.own=X,Ke={k:"menu"},At.snap=!0,Ci=null,qn.slice(0,3).forEach((i,s)=>{gn(i,[-1.05,1.05,-2.05][s],-.55-(s>1?.5:0),0),i.lock=!0,i.smile=.9,he(i,"proud")}),document.body.dataset.m="menu",Ve("#how").hidden=!De.trained;let n=ga(),e=De.gift.d===Zr(),t=De.day.d===Zr();Ve("#go").innerHTML=`<b>Play</b><small>${De.trained?"Level "+n:"Learn to play"}</small>`,Ve("#menu .row").innerHTML=`<button class="tile" data-a="map"><b>${lp()}</b>${$r(1)}<span>The road</span></button><button class="tile" data-a="album"><b>${xx()}/${da.length}</b><span>My cards</span></button><button class="tile ${e?"":"new"}" data-a="gift"><b>${De.packs?De.packs:e?"\u2713":"1"}</b><span>${De.packs||!e?"Gift!":"Tomorrow"}</span></button>${De.trained?`<button class="tile ${t?"":"new"}" data-a="daily"><b>${t?De.day.st:"?"}</b>${t?$r(1):""}<span>Today\u2019s match</span></button>`:""}`,du.where("Menu"),Xr("menu")}function Js(n){vx(),Fe=n,En=!!n.tr,du.where(En?"Training":n.day?"Today\u2019s match":"Level "+n.n),sa(),Ve("#sheet").hidden=!0,document.body.dataset.m="play",document.body.classList.toggle("tr",En),cx(),lx(),tt="play",ni=tn=1,vu.clear();let e=Zs[n.w],t=[...n.tw].map(s=>Wg[s]).filter(Boolean)[0],i=Ve("#intro");i.innerHTML=En?"<b>Training</b>":`<small>${n.day?"Today\u2019s match":"Level "+n.n+", "+e.name}</small><b>${n.title}</b>${n.boss?`<em>${n.boss.tip}</em>`:t?`<em>${t}</em>`:""}`,i.className="",i.offsetWidth,i.className="go",Kr=KM(OM())}var _x=()=>({n:1,w:0,i:0,k:0,title:"Training",steps:["space","crowd","giant","far","shoot"],tw:new Set,gk:lu(0),mir:!1,tr:1}),bx=()=>De.trained?Js(vr(ga())):Js(_x());function sS(){if(document.body.classList.remove("tr"),Xr("end"),En){De.trained=!0,br(),Xi("ready"),Qr("end",`<div class="card"><h2>You\u2019re ready!</h2><ul class="know">${[["fast","Space"],["pass","Crowd"],["strong","Giant"],["shot","Open goal"]].map(([a,c])=>`<li><b>${c}</b><em style="--c:${kn[a].c};--i:${kn[a].i}">${ca(a)}${kn[a].n}</em></li>`).join("")}</ul><button class="big" data-a="play">Level 1</button></div>`);return}let n=Ul===0,e=1+n+As,t=0;Fe.day?(De.day.d!==Zr()||De.day.st<e)&&(De.day={d:Zr(),st:e}):(!De.lv[Fe.n]&&(Fe.i===4||Fe.i===9)&&(De.packs++,t=1),De.lv[Fe.n]=en(De.lv[Fe.n]||0,e));let i=De.packs;iS(),De.packs>i&&(t=1),br(),ep="",du.where("Level won"),du.award(Zr()),Xi(e===3?"wow":"great");let s=Yn.at(-1).step==="save",r=Fe.boss,o=!Fe.day&&Fe.n===aa;Qr("end",`<div class="card"><div class="stars">${[1,2,3].map(a=>`<i style="--d:${a*.18}s">${$r(a<=e)}</i>`).join("")}</div><h2>${r?Fe.boss.name+" is beaten!":s?"Nobody gets past!":e===3?"What a goal!":"Goal!"}</h2><ul class="why"><li class="on">${s?"Goal saved":"Goal"}</li><li class="${n?"on":""}">No mistakes</li><li class="${As?"on":""}">Star move</li></ul><p id="board" role="status">${ep}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${ya}</button><button class="sq" data-a="again" aria-label="Play again">${nS}</button>${t?'<button class="big gift" data-a="gift">Open your gift!</button>':o||Fe.day?'<button class="big" data-a="map">The road</button>':'<button class="big" data-a="play1">Next level</button>'}</div></div>`)}function Mx(){document.body.classList.remove("tr"),Xr("end"),Ve("#tell").hidden=Ve("#swipe").hidden=!0,setTimeout(()=>{tt==="lost"&&Qr("end",`<div class="card"><h2>So close!</h2><p class="tip">${Fe.boss?Fe.boss.tip:"Look at the pitch first. Then choose."}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${ya}</button><button class="big" data-a="again">Try again</button></div></div>`)},xr?0:900)}function Sx(){tt="menu";let n=ga();Qr("road",`<header><button class="sq" data-a="home" aria-label="Home">${ya}</button><h2>The road to the Moon Cup</h2><span>${lp()} ${$r(1)}</span></header><div class="worlds">${Zs.map((t,i)=>{let s=n>i*10,r=De.lv[i*10+10];return`<section class="${s?"":"shut"}" style="--k:${t.kit.a};--b:${t.kit.b}"><h3><i></i>${s?t.name:"?"}</h3><div>${Array.from({length:10},(o,a)=>{let c=i*10+a+1,l=De.lv[c]||0,h=vr(c);return`<button data-lv="${c}" ${c<=n?"":"disabled"} class="${c===n?"now":""} ${h.boss?"boss":""}" aria-label="Level ${c}"><b>${h.boss?yx:c}</b><span>${l?$r(l>0)+$r(l>1)+$r(l>2):""}</span></button>`}).join("")}</div>${r?`<p>${t.boss.name} is beaten!</p>`:s?`<p>At the end: ${t.boss.name}</p>`:""}</section>`}).join("")}</div>`);let e=Ve("#sheet .now");e&&e.scrollIntoView({block:"center"})}function wx(){tt="menu",Qr("album",`<header><button class="sq" data-a="home" aria-label="Home">${ya}</button><h2>My cards</h2><span>${xx()}/${da.length}</span></header><div class="grid">${[...da].sort((n,e)=>tr(e.id)-tr(n.id)).map(n=>{let e=_u(n),t=tr(n.id);return`<figure class="${t?"":"no"} t${n.tier}" style="--c:${kn[e].c};--i:${kn[e].i}"><img src="${bu(n.id)}" alt="" loading="lazy"><em>${ca(e)}</em><figcaption>${t?n.name:"?"}</figcaption>${t>1?`<b>${"\u2605".repeat(Et(3,t-1))}</b>`:""}</figure>`}).join("")}</div>`)}var Pl=null;function Tx(){tt="menu";let n=Zr(),e=De.gift.d!==n;e&&(De.gift={d:n,n:De.gift.n+1},De.packs++,br());let t=(De.gift.n-1)%7;if(!De.packs){Qr("gift",`<div class="card"><h2>All open!</h2><p class="tip">Come back tomorrow for another gift.</p>${ix(t)}<div class="btns"><button class="sq" data-a="home" aria-label="Home">${ya}</button><button class="big" data-a="play1">Play</button></div></div>`),Xi("back");return}let i=e&&t===6,s=pu(da.filter(a=>i?a.tier!=="r":a.tier!=="l"||Math.random()<.2)),r=s.filter(a=>!tr(a.id)),o=[];for(;o.length<3;)o.push((Math.random()<.75&&r.length?r:s).find(a=>!o.includes(a))||s.find(a=>!o.includes(a)));Pl=o,Qr("gift",`<div class="card ${i?"gold":""}"><h2>Pick one!</h2><div class="backs">${o.map((a,c)=>`<button data-open="${c}" aria-label="Card ${c+1}"><span>?</span></button>`).join("")}</div>${ix(t)}</div>`),Xi("gift")}var ix=n=>`<ol class="week">${[0,1,2,3,4,5,6].map(e=>`<li class="${e<=n?"on":""}">${e===6?yx:e+1}</li>`).join("")}</ol>`;function rS(n){if(!Pl)return;let e=Pl[n],t=tr(e.id);De.own[e.id]=t+1,De.packs--,br(),Re.win(),St.confetti(0,2,90);let i=Pl;Pl=null,document.querySelectorAll(".backs button").forEach((s,r)=>{let o=i[r],a=_u(o);s.disabled=!0,s.className=(r===n?"got":"other")+" t"+o.tier,s.style.setProperty("--c",kn[a].c),s.style.setProperty("--i",kn[a].i),s.innerHTML=`<img src="${bu(o.id)}" alt=""><em>${ca(a)}${kn[a].n}</em><small>${o.name}</small>`}),Ve("#sheet h2").textContent=t?e.name+" is stronger now!":e.name+" joins your team!",Ve("#sheet .card").insertAdjacentHTML("beforeend",`<div class="btns"><button class="sq" data-a="home" aria-label="Home">${ya}</button>${De.packs?'<button class="big gift" data-a="gift">One more!</button>':'<button class="big" data-a="play1">Play</button>'}</div>`)}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;if(Bd(),e.dataset.pick!==void 0){if(!Hi||Hi.t<.25)return;Re.ui(),Jr=er.c[+e.dataset.pick];return}if(Re.ui(),e.dataset.open!==void 0)return rS(+e.dataset.open);if(e.dataset.lv)return Js(vr(+e.dataset.lv));let t=e.dataset.a;t==="play"&&bx(),t==="play1"&&Js(vr(Fe&&Fe.n&&De.lv[Fe.n]&&Fe.n<aa&&tt==="end"&&!Fe.day?Fe.n+1:ga())),t==="again"&&Js(Fe),t==="home"&&cp(),t==="map"&&Sx(),t==="album"&&wx(),t==="gift"&&Tx(),t==="daily"&&Js(Xd(Zr())),t==="train"&&Js(_x()),t==="skip"&&(De.trained=!0,br(),ap(),Ve("#swipe").hidden=Ve("#tell").hidden=!0,document.body.classList.remove("tv","rew"),Js(vr(ga()))),t==="mus"&&(De.music=!De.music,br(),Vd(De.music),e.classList.toggle("off",!De.music)),t==="snd"&&(De.sound=!De.sound,br(),Gd(De.sound),e.classList.toggle("off",!De.sound))});_l.push({id:"beach",name:"Crab Beach",top:"#1f9fe0",mid:"#8fe0f5",low:"#fff1c9",key:"#fff3d6",kp:2.9,sun:[-8,13,-6],hemi:["#e4f7ff","#d9b77a",1.05],env:.85,grass:["#e2bd78","#ecca8a"],tiers:1,roof:0,ex:.98,fog:"#d6eef2",seat:"#157f9e"},{id:"neon",name:"Neon Dome",top:"#0b0326",mid:"#3a0f6b",low:"#ff3ea5",key:"#eef0ff",kp:2.8,sun:[7,14,-8],hemi:["#a9a4ff","#1d3a5c",.8],env:.55,grass:["#17616b","#1c7078"],tiers:2,roof:1,ex:1.1,fog:"#2b0f52",seat:"#2a1458",night:1},{id:"moon",name:"The Moon",top:"#020207",mid:"#07081a",low:"#1a1e3c",key:"#ffffff",kp:3.1,sun:[9,10,-8],hemi:["#aab4dc","#555a6b",.6],env:.5,grass:["#8b8f9c","#9a9eac"],tiers:1,roof:0,ex:1.08,fog:"#14172e",seat:"#2b1160",night:1});async function oS(){let[n]=await Promise.all([fetch("../street-3v3/people.bin?v=1").then(t=>t.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await B0(n),PM();let e=Ed();X=ha({...e.look,boots:"#ffe600"},mu,10,e.name),jt=ha(e.look,{a:"#ff8a1f",b:"#1b2250",shorts:"#1b2250",socks:"#ff8a1f",style:"plain",boots:"#fff"},1,e.name),jt.gk=!0,jt.on=!1,mx=Array.from({length:10},()=>{let t=new vt(new es(.065,10,8),new Bn({color:"#ffffff",transparent:!0,opacity:.9,fog:!1}));return t.visible=!1,Qs.add(t),t}),Ve("#ics").innerHTML=`<button data-a="mus" class="${De.music?"":"off"}" aria-label="Music">${bd.music}</button><button data-a="snd" class="${De.sound?"":"off"}" aria-label="Sound">${bd.sound}</button>`,Gd(De.sound),Vd(De.music);for(let t of["pointerdown","pointerup","touchend"])addEventListener(t,()=>Bd(),{passive:!0});jM(),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("visibilitychange",()=>Ug(document.hidden)),St.size(),cp(),Ve("#load").remove(),kg(["goal","shot","skill","save","kick","emmagoal","cross"]),xr||St.run(gx,()=>tt==="play")}oS().catch(n=>{console.error(n),Ve("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again.</span>"});xr&&(window.__g={get mode(){return tt},get tr(){return En},get foes(){return fe},get gk(){return Ye},get me(){return X},get frozen(){return Hi},get station(){return er},get plan(){return Yn},get err(){return Ul},get hearts(){return Sr},get LV(){return Fe},get aimMode(){return di},get meeting(){return us},get ringIn(){return pi},tick:gx,G:St,S:De,start:Js,win:n=>Es(n).win,level:vr,daily:Xd,play:bx,home:cp,road:Sx,album:wx,gift:Tx,B:$,reaches:fx,WORLDS:Zs,COUNT:aa,all:zn,pick:n=>{Jr=er.c.find(e=>e.k===n)},shoot:n=>{fa=n},aim:n=>{yn=n},tapIt:()=>{Nl=!0},swipe:n=>{hs=n},get rec(){return qi.length},get B1(){return $.f&&{t:$.f.t,T:$.f.T}}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
