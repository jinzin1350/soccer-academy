(()=>{var ex=Object.defineProperty;var nx=(i,t)=>{for(var e in t)ex(i,e,{get:t[e],enumerable:!0})};var Nu={};nx(Nu,{CONTACT:()=>Zo,DIVE_AT:()=>t0,KICKLEN:()=>ml,angle:()=>Bu,cheer:()=>Uu,dive:()=>Iu,holdBall:()=>Du,idle:()=>Xn,key:()=>pe,lerpPose:()=>gr,mix:()=>Bt,poke:()=>gl,run:()=>Pu,sat:()=>ks,slide:()=>zu,ss:()=>kt,stepover:()=>Fu,strideRate:()=>Ru,strike:()=>Kb,stumble:()=>ku,throwBall:()=>Lu});var Pp=0,Cf=1,Rp=2;var Vr=1,Ip=2,Ho=3,fr=0,tn=1,Ke=2,Qr=0,Vo=1,Wr=2,Bf=3,Pf=4,Dp=5;var Xr=100,Lp=101,zp=102,kp=103,Fp=104,Up=200,Np=201,Op=202,Gp=203,Rf=204,If=205,Hp=206,Vp=207,Qp=208,Wp=209,Xp=210,Yp=211,qp=212,Jp=213,Kp=214,kc=0,Fc=1,Uc=2,Bo=3,Nc=4,Oc=5,Gc=6,Hc=7,fh=0,Zp=1,jp=2,rs=0,Df=1,Lf=2,zf=3,kf=4,Ff=5,Uf=6,ja=7,xf="attached",$p="detached",Nf=300,Yr=301,Qo=302,uh=303,dh=304,rr=1e3,ns=1001,Vc=1002,gn=1003,tm=1004;var $a=1005;var Vn=1006,ph=1007;var Yi=1008;var si=1009,Of=1010,Gf=1011,Wo=1012,mh=1013,qi=1014,_i=1015,Ji=1016,gh=1017,xh=1018,qr=1020,Hf=35902,Vf=35899,Qf=1021,Wf=1022,Di=1023,Ss=1026,Cs=1027,vh=1028,yh=1029,ur=1030,wh=1031;var bh=1033,tl=33776,el=33777,nl=33778,il=33779,_h=35840,Mh=35841,Sh=35842,Th=35843,Eh=36196,Ch=37492,Bh=37496,Ph=37488,Rh=37489,sl=37490,Ih=37491,Dh=37808,Lh=37809,zh=37810,kh=37811,Fh=37812,Uh=37813,Nh=37814,Oh=37815,Gh=37816,Hh=37817,Vh=37818,Qh=37819,Wh=37820,Xh=37821,Yh=36492,qh=36494,Jh=36495,Kh=36283,Zh=36284,rl=36285,jh=36286;var Ra=2300,Qc=2301,Lc=2302,vf=2303,yf=2400,wf=2401,bf=2402;var em=3200;var ol=0,nm=1,Bs="",wn="srgb",Ia="srgb-linear",Da="linear",ye="srgb";var zc=7680;var im=519,sm=512,rm=513,om=514,Xf=515,am=516,lm=517,Yf=518,qf=519,Jf=35044;var Kf="300 es",Pi=2e3,Po=2001;function ix(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=La("canvas");return i.style.display="block",i}var Xd={},Ro=null;function za(...i){let t="THREE."+i.shift();Ro?Ro("log",t,...i):console.log(t,...i)}function hm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=hm(i);let t="THREE."+i.shift();if(Ro)Ro("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=hm(i);let t="THREE."+i.shift();if(Ro)Ro("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ca(...i){let t=i.join(" ");t in Xd||(Xd[t]=!0,zt(...i))}function Am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fm={[kc]:kc,[Uc]:Gc,[Nc]:Nc,[Bo]:Oc,[Fc]:Fc,[Gc]:Uc,[Hc]:Hc,[Oc]:Bo},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yd=1234567,Ba=Math.PI/180,Io=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function rx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ox(i,t,e){return i!==t?(e-i)/(t-i):0}function Pa(i,t,e){return(1-e)*i+e*t}function ax(i,t,e,n){return Pa(i,t,1-Math.exp(-e*n))}function lx(i,t=1){return t-Math.abs(Zf(i,t*2)-t)}function cx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ax(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fx(i,t){return i+Math.random()*(t-i)}function ux(i){return i*(.5-Math.random())}function dx(i){i!==void 0&&(Yd=i);let t=Yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function px(i){return i*Ba}function mx(i){return i*Io}function gx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vx(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*A,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*A,a*l);break;case"XZX":i.set(a*A,c*d,c*u,a*l);break;case"YXY":i.set(c*u,a*A,c*d,a*l);break;case"ZYZ":i.set(c*d,c*u,a*A,a*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tu(i,t){if(t.constructor===Float32Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var al={DEG2RAD:Ba,RAD2DEG:Io,generateUUID:Ps,clamp:ce,euclideanModulo:Zf,mapLinear:rx,inverseLerp:ox,lerp:Pa,damp:ax,pingpong:lx,smoothstep:cx,smootherstep:hx,randInt:Ax,randFloat:fx,randFloatSpread:ux,seededRandom:dx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:jf,setQuaternionFromProperEuler:vx,normalize:tu,denormalize:$f},ru=class ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var Ht=ru,qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],f=n[s+3],h=r[o+0],u=r[o+1],d=r[o+2],g=r[o+3];if(f!==g||c!==h||l!==u||A!==d){let m=c*h+l*u+A*d+f*g;m<0&&(h=-h,u=-u,d=-d,g=-g,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),y=Math.sin(b);p=Math.sin(p*b)/y,a=Math.sin(a*b)/y,c=c*p+h*a,l=l*p+u*a,A=A*p+d*a,f=f*p+g*a}else{c=c*p+h*a,l=l*p+u*a,A=A*p+d*a,f=f*p+g*a;let b=1/Math.sqrt(c*c+l*l+A*A+f*f);c*=b,l*=b,A*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],f=r[o],h=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+A*f+c*u-l*h,t[e+1]=c*d+A*h+l*f-a*u,t[e+2]=l*d+A*u+a*h-c*f,t[e+3]=A*d-a*f-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),f=a(r/2),h=c(n/2),u=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=h*A*f+l*u*d,this._y=l*u*f-h*A*d,this._z=l*A*d+h*u*f,this._w=l*A*f-h*u*d;break;case"YXZ":this._x=h*A*f+l*u*d,this._y=l*u*f-h*A*d,this._z=l*A*d-h*u*f,this._w=l*A*f+h*u*d;break;case"ZXY":this._x=h*A*f-l*u*d,this._y=l*u*f+h*A*d,this._z=l*A*d+h*u*f,this._w=l*A*f-h*u*d;break;case"ZYX":this._x=h*A*f-l*u*d,this._y=l*u*f+h*A*d,this._z=l*A*d-h*u*f,this._w=l*A*f+h*u*d;break;case"YZX":this._x=h*A*f+l*u*d,this._y=l*u*f+h*A*d,this._z=l*A*d-h*u*f,this._w=l*A*f-h*u*d;break;case"XZY":this._x=h*A*f-l*u*d,this._y=l*u*f-h*A*d,this._z=l*A*d+h*u*f,this._w=l*A*f+h*u*d;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],f=e[10],h=n+a+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(A-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(A-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+A)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+A)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*A,this.y=n+c*A+a*l-r*f,this.z=s+c*f+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qA.copy(this).projectOnVector(t),this.sub(qA)}reflect(t){return this.sub(qA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var O=ou,qA=new O,qd=new qe,au=class au{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],f=n[7],h=n[2],u=n[5],d=n[8],g=s[0],m=s[3],p=s[6],b=s[1],y=s[4],v=s[7],E=s[2],T=s[5],x=s[8];return r[0]=o*g+a*b+c*E,r[3]=o*m+a*y+c*T,r[6]=o*p+a*v+c*x,r[1]=l*g+A*b+f*E,r[4]=l*m+A*y+f*T,r[7]=l*p+A*v+f*x,r[2]=h*g+u*b+d*E,r[5]=h*m+u*y+d*T,r[8]=h*p+u*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],f=A*o-a*l,h=a*c-A*r,u=l*r-o*c,d=e*f+n*h+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=f*g,t[1]=(s*l-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(A*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(JA.makeScale(t,e)),this}rotate(t){return Ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(JA.makeRotation(-t)),this}translate(t,e){return Ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(JA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var Wt=au,JA=new Wt,Jd=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yx(){let i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var le=yx();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var co,Wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{co===void 0&&(co=La("canvas")),co.width=t.width,co.height=t.height;let s=co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=co}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wx=0,Do=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(KA(s[o].image)):r.push(KA(s[o]))}else r=KA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function KA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var bx=0,ZA=new O,bn=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ns,s=ns,r=Vn,o=Yi,a=Di,c=si,l=i.DEFAULT_ANISOTROPY,A=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Ps(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ZA).x}get height(){return this.source.getSize(ZA).y}get depth(){return this.source.getSize(ZA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Nf;bn.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],f=c[8],h=c[1],u=c[5],d=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(A-h)<.01&&Math.abs(f-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(A+h)<.1&&Math.abs(f+g)<.1&&Math.abs(d+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(u+1)/2,E=(p+1)/2,T=(A+h)/4,x=(f+g)/4,_=(d+m)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=x/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=_/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-d)*(m-d)+(f-g)*(f-g)+(h-A)*(h-A));return Math.abs(b)<.001&&(b=1),this.x=(m-d)/b,this.y=(f-g)/b,this.z=(h-A)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var Me=lu,Xc=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Do(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ah=class Ah{constructor(t,e,n,s,r,o,a,c,l,A,f,h,u,d,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,f,h,u,d,g,m)}set(t,e,n,s,r,o,a,c,l,A,f,h,u,d,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=A,p[10]=f,p[14]=h,p[3]=u,p[7]=d,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ho.setFromMatrixColumn(t,0).length(),r=1/ho.setFromMatrixColumn(t,1).length(),o=1/ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*A,u=o*f,d=a*A,g=a*f;e[0]=c*A,e[4]=-c*f,e[8]=l,e[1]=u+d*l,e[5]=h-g*l,e[9]=-a*c,e[2]=g-h*l,e[6]=d+u*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*A,u=c*f,d=l*A,g=l*f;e[0]=h+g*a,e[4]=d*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*A,e[9]=-a,e[2]=u*a-d,e[6]=g+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*A,u=c*f,d=l*A,g=l*f;e[0]=h-g*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*A,e[9]=g-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*A,u=o*f,d=a*A,g=a*f;e[0]=c*A,e[4]=d*l-u,e[8]=h*l+g,e[1]=c*f,e[5]=g*l+h,e[9]=u*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=g-h*f,e[8]=d*f+u,e[1]=f,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=u*f+d,e[10]=h-g*f}else if(t.order==="XZY"){let h=o*c,u=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=-f,e[8]=l*A,e[1]=h*f+g,e[5]=o*A,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*A,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_x,t,Mx)}lookAt(t,e,n){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),tr.crossVectors(n,vi),tr.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),tr.crossVectors(n,vi)),tr.normalize(),ac.crossVectors(vi,tr),s[0]=tr.x,s[4]=ac.x,s[8]=vi.x,s[1]=tr.y,s[5]=ac.y,s[9]=vi.y,s[2]=tr.z,s[6]=ac.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],f=n[5],h=n[9],u=n[13],d=n[2],g=n[6],m=n[10],p=n[14],b=n[3],y=n[7],v=n[11],E=n[15],T=s[0],x=s[4],_=s[8],I=s[12],B=s[1],P=s[5],k=s[9],U=s[13],R=s[2],H=s[6],Y=s[10],X=s[14],nt=s[3],D=s[7],G=s[11],q=s[15];return r[0]=o*T+a*B+c*R+l*nt,r[4]=o*x+a*P+c*H+l*D,r[8]=o*_+a*k+c*Y+l*G,r[12]=o*I+a*U+c*X+l*q,r[1]=A*T+f*B+h*R+u*nt,r[5]=A*x+f*P+h*H+u*D,r[9]=A*_+f*k+h*Y+u*G,r[13]=A*I+f*U+h*X+u*q,r[2]=d*T+g*B+m*R+p*nt,r[6]=d*x+g*P+m*H+p*D,r[10]=d*_+g*k+m*Y+p*G,r[14]=d*I+g*U+m*X+p*q,r[3]=b*T+y*B+v*R+E*nt,r[7]=b*x+y*P+v*H+E*D,r[11]=b*_+y*k+v*Y+E*G,r[15]=b*I+y*U+v*X+E*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],f=t[6],h=t[10],u=t[14],d=t[3],g=t[7],m=t[11],p=t[15],b=c*u-l*h,y=a*u-l*f,v=a*h-c*f,E=o*u-l*A,T=o*h-c*A,x=o*f-a*A;return e*(g*b-m*y+p*v)-n*(d*b-m*E+p*T)+s*(d*y-g*E+p*x)-r*(d*v-g*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],f=t[9],h=t[10],u=t[11],d=t[12],g=t[13],m=t[14],p=t[15],b=e*a-n*o,y=e*c-s*o,v=e*l-r*o,E=n*c-s*a,T=n*l-r*a,x=s*l-r*c,_=A*g-f*d,I=A*m-h*d,B=A*p-u*d,P=f*m-h*g,k=f*p-u*g,U=h*p-u*m,R=b*U-y*k+v*P+E*B-T*I+x*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return t[0]=(a*U-c*k+l*P)*H,t[1]=(s*k-n*U-r*P)*H,t[2]=(g*x-m*T+p*E)*H,t[3]=(h*T-f*x-u*E)*H,t[4]=(c*B-o*U-l*I)*H,t[5]=(e*U-s*B+r*I)*H,t[6]=(m*v-d*x-p*y)*H,t[7]=(A*x-h*v+u*y)*H,t[8]=(o*k-a*B+l*_)*H,t[9]=(n*B-e*k-r*_)*H,t[10]=(d*T-g*v+p*b)*H,t[11]=(f*v-A*T-u*b)*H,t[12]=(a*I-o*P-c*_)*H,t[13]=(e*P-n*I+s*_)*H,t[14]=(g*y-d*E-m*b)*H,t[15]=(A*E-f*y+h*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,f=a+a,h=r*l,u=r*A,d=r*f,g=o*A,m=o*f,p=a*f,b=c*l,y=c*A,v=c*f,E=n.x,T=n.y,x=n.z;return s[0]=(1-(g+p))*E,s[1]=(u+v)*E,s[2]=(d-y)*E,s[3]=0,s[4]=(u-v)*T,s[5]=(1-(h+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(d+y)*x,s[9]=(m-b)*x,s[10]=(1-(h+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ho.set(s[0],s[1],s[2]).length(),a=ho.set(s[4],s[5],s[6]).length(),c=ho.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gi.copy(this);let l=1/o,A=1/a,f=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=A,Gi.elements[5]*=A,Gi.elements[6]*=A,Gi.elements[8]*=f,Gi.elements[9]*=f,Gi.elements[10]*=f,e.setFromRotationMatrix(Gi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Pi,c=!1){let l=this.elements,A=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(c)d=r/(o-r),g=o*r/(o-r);else if(a===Pi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Po)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pi,c=!1){let l=this.elements,A=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),d,g;if(c)d=1/(o-r),g=o/(o-r);else if(a===Pi)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Po)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ah.prototype.isMatrix4=!0;var Ft=Ah,ho=new O,Gi=new Ft,_x=new O(0,0,0),Mx=new O(1,1,1),tr=new O,ac=new O,vi=new O,Zd=new Ft,jd=new qe,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,u),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sx=0,$d=new O,Ao=new qe,xs=new Ft,lc=new O,xa=new O,Tx=new O,Ex=new qe,tp=new O(1,0,0),ep=new O(0,1,0),np=new O(0,0,1),ip={type:"added"},Cx={type:"removed"},fo={type:"childadded",child:null},jA={type:"childremoved",child:null},Je=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new ei,n=new qe,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Wt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return $d.copy(t).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lc.copy(t):lc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(xa,lc,this.up):xs.lookAt(lc,xa,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Ao.setFromRotationMatrix(xs),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),fo.child=t,this.dispatchEvent(fo),fo.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cx),jA.child=t,this.dispatchEvent(jA),jA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),fo.child=t,this.dispatchEvent(fo),fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new O(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let A=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=A.position.distanceTo(f.position),u=.02,d=.005;l.inputState.pinching&&h>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},cc={h:0,s:0,l:0};function $A(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Zf(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$A(o,r,t+1/3),this.g=$A(o,r,t),this.b=$A(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=um[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return le.workingToColorSpace(zn.copy(this),t),Math.round(ce(zn.r*255,0,255))*65536+Math.round(ce(zn.g*255,0,255))*256+Math.round(ce(zn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=A<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=wn){le.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(cc);let n=Pa(er.h,cc.h,e),s=Pa(er.s,cc.s,e),r=Pa(er.l,cc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Mt;Mt.NAMES=um;var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ko=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new O,vs=new O,tf=new O,ys=new O,uo=new O,po=new O,sp=new O,ef=new O,nf=new O,sf=new O,rf=new Me,of=new Me,af=new Me,_s=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hi.subVectors(s,e),vs.subVectors(n,e),tf.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(vs),c=Hi.dot(tf),l=vs.dot(vs),A=vs.dot(tf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(l*c-a*A)*h,d=(o*A-a*c)*h;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return rf.setScalar(0),of.setScalar(0),af.setScalar(0),rf.fromBufferAttribute(t,e),of.fromBufferAttribute(t,n),af.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rf,r.x),o.addScaledVector(of,r.y),o.addScaledVector(af,r.z),o}static isFrontFacing(t,e,n,s){return Hi.subVectors(n,e),vs.subVectors(t,e),Hi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Hi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,n),po.subVectors(r,n),ef.subVectors(t,n);let c=uo.dot(ef),l=po.dot(ef);if(c<=0&&l<=0)return e.copy(n);nf.subVectors(t,s);let A=uo.dot(nf),f=po.dot(nf);if(A>=0&&f<=A)return e.copy(s);let h=c*f-A*l;if(h<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(uo,o);sf.subVectors(t,r);let u=uo.dot(sf),d=po.dot(sf);if(d>=0&&u<=d)return e.copy(r);let g=u*l-c*d;if(g<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(po,a);let m=A*d-u*f;if(m<=0&&f-A>=0&&u-d>=0)return sp.subVectors(r,s),a=(f-A)/(f-A+(u-d)),e.copy(s).addScaledVector(sp,a);let p=1/(m+g+h);return o=g*p,a=h*p,e.copy(n).addScaledVector(uo,o).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hc.copy(n.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),Ac.subVectors(this.max,va),mo.subVectors(t.a,va),go.subVectors(t.b,va),xo.subVectors(t.c,va),nr.subVectors(go,mo),ir.subVectors(xo,go),Ir.subVectors(mo,xo);let e=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ir.z,Ir.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ir.z,0,-Ir.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ir.y,Ir.x,0];return!lf(e,mo,go,xo,Ac)||(e=[1,0,0,0,1,0,0,0,1],!lf(e,mo,go,xo,Ac))?!1:(fc.crossVectors(nr,ir),e=[fc.x,fc.y,fc.z],lf(e,mo,go,xo,Ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new O,new O,new O,new O,new O,new O,new O,new O],Vi=new O,hc=new Qi,mo=new O,go=new O,xo=new O,nr=new O,ir=new O,Ir=new O,va=new O,Ac=new O,fc=new O,Dr=new O;function lf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Dr.fromArray(i,r);let a=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),c=t.dot(Dr),l=e.dot(Dr),A=n.dot(Dr);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var $e=new O,uc=new Ht,Px=0,Jt=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Px++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jf,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uc.fromBufferAttribute(this,e),uc.applyMatrix3(t),this.setXY(e,uc.x,uc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.array)}};var Fa=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rx=new Qi,ya=new O,cf=new O,ni=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);let e=ya.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(cf)),this.expandByPoint(ya.copy(t.center).sub(cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ix=0,Bi=new Ft,hf=new Je,vo=new O,yi=new Qi,wa=new Qi,mn=new O,Se=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ix(t)?Ua:Fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,n){return Bi.makeTranslation(t,e,n),this.applyMatrix4(Bi),this}scale(t,e,n){return Bi.makeScale(t,e,n),this.applyMatrix4(Bi),this}lookAt(t){return hf.lookAt(t),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(yi.min,wa.min),yi.expandByPoint(mn),mn.addVectors(yi.max,wa.max),yi.expandByPoint(mn)):(yi.expandByPoint(wa.min),yi.expandByPoint(wa.max))}yi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)mn.fromBufferAttribute(a,l),c&&(vo.fromBufferAttribute(t,l),mn.add(vo)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;let A=new O,f=new O,h=new O,u=new Ht,d=new Ht,g=new Ht,m=new O,p=new O;function b(I,B,P){l[I]=l[B]=l[P]=1,A.fromBufferAttribute(n,I),f.fromBufferAttribute(n,B),h.fromBufferAttribute(n,P),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,P),f.sub(A),h.sub(A),d.sub(u),g.sub(u);let k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(k),p.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(k),a[I].add(m),a[B].add(m),a[P].add(m),c[I].add(p),c[B].add(p),c[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,B=y.length;I<B;++I){let P=y[I],k=P.start,U=P.count;for(let R=k,H=k+U;R<H;R+=3)b(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new O,E=new O,T=new O,x=new O;function _(I){T.fromBufferAttribute(s,I),x.copy(T);let B=a[I];v.copy(B),v.sub(T.multiplyScalar(T.dot(B))).normalize(),E.crossVectors(x,B);let k=E.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,k)}for(let I=0,B=n.count;I<B;++I)l[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,A=new O,f=new O;if(t)for(let h=0,u=t.count;h<u;h+=3){let d=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(A),c.add(A),l.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),n.setXYZ(h+0,A.x,A.y,A.z),n.setXYZ(h+1,A.x,A.y,A.z),n.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,f=a.normalized,h=new l.constructor(c.length*A),u=0,d=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*A;for(let p=0;p<A;p++)h[d++]=l[u++]}return new Jt(h,A,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,f=l.length;A<f;A++){let h=l[A],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let f=0,h=l.length;f<h;f++){let u=l[f];A.push(u.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],f=r[l];for(let h=0,u=f.length;h<u;h++)A.push(f[h].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jf,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new O,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.data.array)}},Af=new O,Dx=new O,Lx=new Wt,ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Af.subVectors(n,e).cross(Dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Af),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lx.getNormalMatrix(t),s=this.coplanarPoint(Af).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zx=0,Wi=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Vo,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=If,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ur=class extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yo,ba=new O,wo=new O,bo=new O,_o=new Ht,_a=new Ht,dm=new Ft,dc=new O,Ma=new O,pc=new O,op=new Ht,ff=new Ht,ap=new Ht,Fo=class extends Je{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(e,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new or(n,3,0,!1)),yo.setAttribute("uv",new or(n,2,3,!1))}this.geometry=yo,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),dm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-bo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mc(dc.set(-.5,-.5,0),bo,o,wo,s,r),mc(Ma.set(.5,-.5,0),bo,o,wo,s,r),mc(pc.set(.5,.5,0),bo,o,wo,s,r),op.set(0,0),ff.set(1,0),ap.set(1,1);let a=t.ray.intersectTriangle(dc,Ma,pc,!1,ba);if(a===null&&(mc(Ma.set(-.5,.5,0),bo,o,wo,s,r),ff.set(0,1),a=t.ray.intersectTriangle(dc,pc,Ma,!1,ba),a===null))return;let c=t.ray.origin.distanceTo(ba);c<t.near||c>t.far||e.push({distance:c,point:ba.clone(),uv:_s.getInterpolation(ba,dc,Ma,pc,op,ff,ap,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function mc(i,t,e,n,s,r){_o.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_a.x=r*_o.x-s*_o.y,_a.y=s*_o.x+r*_o.y):_a.copy(_o),i.copy(t),i.x+=_a.x,i.y+=_a.y,i.applyMatrix4(dm)}var bs=new O,uf=new O,gc=new O,xc=new O,Nr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uf.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(uf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gc),a=xc.dot(this.direction),c=-xc.dot(gc),l=xc.lengthSq(),A=Math.abs(1-o*o),f,h,u,d;if(A>0)if(f=o*c-a,h=o*a-c,d=r*A,f>=0)if(h>=-d)if(h<=d){let g=1/A;f*=g,h*=g,u=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;else h<=-d?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l):h<=d?(f=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uf).addScaledVector(gc,h),u}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),A>=0?(r=(t.min.y-h.y)*A,o=(t.max.y-h.y)*A):(r=(t.max.y-h.y)*A,o=(t.min.y-h.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,f=t.x-o.x,h=t.y-o.y,u=t.z-o.z,d=e.x-o.x,g=e.y-o.y,m=e.z-o.z,p=n.x-o.x,b=n.y-o.y,y=n.z-o.z,v=Math.abs(c),E=Math.abs(l),T=Math.abs(A),x,_,I,B,P,k,U,R,H,Y,X,nt;if(v>=E&&v>=T?(I=c,k=f,H=d,nt=p,c>=0?(x=l,_=A,B=h,P=u,U=g,R=m,Y=b,X=y):(x=A,_=l,B=u,P=h,U=m,R=g,Y=y,X=b)):E>=T?(I=l,k=h,H=g,nt=b,l>=0?(x=A,_=c,B=u,P=f,U=m,R=d,Y=y,X=p):(x=c,_=A,B=f,P=u,U=d,R=m,Y=p,X=y)):(I=A,k=u,H=m,nt=y,A>=0?(x=c,_=l,B=f,P=h,U=d,R=g,Y=p,X=b):(x=l,_=c,B=h,P=f,U=g,R=d,Y=b,X=p)),I===0)return null;let D=x/I,G=_/I,q=1/I,it=B-D*k,yt=P-G*k,J=U-D*H,st=R-G*H,lt=Y-D*nt,_t=X-G*nt,gt=lt*st-_t*J,Gt=it*_t-yt*lt,Be=J*yt-st*it;if(s){if(gt<0||Gt<0||Be<0)return null}else if((gt<0||Gt<0||Be<0)&&(gt>0||Gt>0||Be>0))return null;let Pt=gt+Gt+Be;if(Pt===0)return null;let jt=q*(gt*k+Gt*H+Be*nt);return(Pt>0?jt<0:jt>0)?null:this.at(jt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lp=new Ft,Lr=new Nr,vc=new ni,cp=new O,yc=new O,wc=new O,bc=new O,df=new O,_c=new O,hp=new O,Mc=new O,ge=class extends Je{constructor(t=new Se,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=a[c],f=r[c];A!==0&&(df.fromBufferAttribute(f,t),o?_c.addScaledVector(df,A):_c.addScaledVector(df.sub(e),A))}e.add(_c)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(vc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(vc,cp)===null||Lr.origin.distanceToSquared(cp)>(t.far-t.near)**2))&&(lp.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(lp),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],p=o[m.materialIndex],b=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,E=y;v<E;v+=3){let T=a.getX(v),x=a.getX(v+1),_=a.getX(v+2);s=Sc(this,p,t,n,l,A,f,T,x,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=d,p=g;m<p;m+=3){let b=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Sc(this,o,t,n,l,A,f,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],p=o[m.materialIndex],b=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,E=y;v<E;v+=3){let T=v,x=v+1,_=v+2;s=Sc(this,p,t,n,l,A,f,T,x,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=d,p=g;m<p;m+=3){let b=m,y=m+1,v=m+2;s=Sc(this,o,t,n,l,A,f,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kx(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===fr,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mc);return l<e.near||l>e.far?null:{distance:l,point:Mc.clone(),object:i}}function Sc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,yc),i.getVertexPosition(c,wc),i.getVertexPosition(l,bc);let A=kx(i,t,e,n,yc,wc,bc,hp);if(A){let f=new O;_s.getBarycoord(hp,yc,wc,bc,f),s&&(A.uv=_s.getInterpolatedAttribute(s,a,c,l,f,new Ht)),r&&(A.uv1=_s.getInterpolatedAttribute(r,a,c,l,f,new Ht)),o&&(A.normal=_s.getInterpolatedAttribute(o,a,c,l,f,new O),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};_s.getNormal(yc,wc,bc,h.normal),A.face=h,A.barycoord=f}return A}var Sa=new Me,Ap=new Me,fp=new Me,Fx=new Me,up=new Ft,Tc=new O,pf=new ni,dp=new Ft,mf=new Nr,Na=class extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pf.copy(this.boundingSphere),pf.applyMatrix4(s),t.ray.intersectsSphere(pf)!==!1&&(dp.copy(s).invert(),mf.copy(t.ray).applyMatrix4(dp),!(this.boundingBox!==null&&mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ap.fromBufferAttribute(s.attributes.skinIndex,t),fp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Sa.copy(e),e.set(0,0,0,0)):(Sa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=fp.getComponent(r);if(o!==0){let a=Ap.getComponent(r);up.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Fx.copy(Sa).applyMatrix4(up),o)}}return e.isVector4&&(e.w=Sa.w),e.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Uo=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=gn,A=gn,f,h){super(null,o,a,c,l,A,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pp=new Ft,Ux=new Ft,Oa=class i{constructor(t=[],e=[]){this.uuid=Ps(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ux;pp.multiplyMatrices(a,e[r]),pp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Uo(e,t,t,Di,_i);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(zt("Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ii=class extends Jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mo=new Ft,mp=new Ft,Ec=[],gp=new Qi,Nx=new Ft,Ta=new ge,Ea=new ni,Ga=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),gp.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union(gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),Ea.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mo),mp.multiplyMatrices(n,Mo),Ta.matrixWorld=mp,Ta.raycast(t,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=r,c.object=this,e.push(c)}Ec.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,vh,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zr=new ni,Ox=new Ht(.5,.5),Cc=new O,ar=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],f=r[5],h=r[6],u=r[7],d=r[8],g=r[9],m=r[10],p=r[11],b=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,u-A,p-d,E-b).normalize(),s[1].setComponents(l+o,u+A,p+d,E+b).normalize(),s[2].setComponents(l+a,u+f,p+g,E+y).normalize(),s[3].setComponents(l-a,u-f,p-g,E-y).normalize(),n)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,u-h,p-m,E-v).normalize();else if(s[4].setComponents(l-c,u-h,p-m,E-v).normalize(),e===Pi)s[5].setComponents(l+c,u+h,p+m,E+v).normalize();else if(e===Po)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(t){zr.center.set(0,0,0);let e=Ox.distanceTo(t.center);return zr.radius=.7071067811865476+e,zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new Ft,qc=class i{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ar),n[s].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ar),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jc=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vp=new Ft,_f=new Nr,Bc=new ni,Pc=new O,Ha=class extends Je{constructor(t=new Se,e=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(s),Bc.radius+=r,t.ray.intersectsSphere(Bc)===!1)return;vp.copy(s).invert(),_f.copy(t.ray).applyMatrix4(vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let d=h,g=u;d<g;d++){let m=l.getX(d);Pc.fromBufferAttribute(f,m),yp(Pc,m,c,s,t,e,this)}}else{let h=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let d=h,g=u;d<g;d++)Pc.fromBufferAttribute(f,d),yp(Pc,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yp(i,t,e,n,s,r,o){let a=_f.distanceSqToPoint(i);if(a<e){let c=new O;_f.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Va=class extends bn{constructor(t=[],e=Yr,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends bn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends bn{constructor(t,e,n=qi,s,r,o,a=gn,c=gn,l,A=Ss,f=1){if(A!==Ss&&A!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Do(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends Ts{constructor(t,e=qi,n=Yr,s,r,o=gn,a=gn,c,l=Ss){let A={width:t,height:t,depth:1},f=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],f=[],h=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(A,3)),this.setAttribute("uv",new Oe(f,2));function d(g,m,p,b,y,v,E,T,x,_,I){let B=v/x,P=E/_,k=v/2,U=E/2,R=T/2,H=x+1,Y=_+1,X=0,nt=0,D=new O;for(let G=0;G<Y;G++){let q=G*P-U;for(let it=0;it<H;it++){let yt=it*B-k;D[g]=yt*b,D[m]=q*y,D[p]=R,l.push(D.x,D.y,D.z),D[g]=0,D[m]=0,D[p]=T>0?1:-1,A.push(D.x,D.y,D.z),f.push(it/x),f.push(1-G/_),X+=1}}for(let G=0;G<_;G++)for(let q=0;q<x;q++){let it=h+q+H*G,yt=h+q+H*(G+1),J=h+(q+1)+H*(G+1),st=h+(q+1)+H*G;c.push(it,yt,st),c.push(yt,J,st),nt+=6}a.addGroup(u,nt,I),u+=nt,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lr=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,A=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[h]/t+1)/2,A.y=(o[h+1]/t+1)/2,c.push(A.x,A.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ii=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],f=[],h=[],u=[],d=0,g=[],m=n/2,p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(A),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function b(){let v=new O,E=new O,T=0,x=(e-t)/n;for(let _=0;_<=r;_++){let I=[],B=_/r,P=B*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,R=U*c+a,H=Math.sin(R),Y=Math.cos(R);E.x=P*H,E.y=-B*n+m,E.z=P*Y,f.push(E.x,E.y,E.z),v.set(H,x,Y).normalize(),h.push(v.x,v.y,v.z),u.push(U,1-B),I.push(d++)}g.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let B=g[I][_],P=g[I+1][_],k=g[I+1][_+1],U=g[I][_+1];(t>0||I!==0)&&(A.push(B,P,U),T+=3),(e>0||I!==r-1)&&(A.push(P,k,U),T+=3)}l.addGroup(p,T,0),p+=T}function y(v){let E=d,T=new Ht,x=new O,_=0,I=v===!0?t:e,B=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*B,0),h.push(0,B,0),u.push(.5,.5),d++;let P=d;for(let k=0;k<=s;k++){let R=k/s*c+a,H=Math.cos(R),Y=Math.sin(R);x.x=I*Y,x.y=m*B,x.z=I*H,f.push(x.x,x.y,x.z),h.push(0,B,0),T.x=H*.5+.5,T.y=Y*.5*B+.5,u.push(T.x,T.y),d++}for(let k=0;k<s;k++){let U=E+k,R=P+k;v===!0?A.push(R,R+1,U):A.push(R+1,R,U),_+=3}l.addGroup(p,_,v===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ln=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,f=t/a,h=e/c,u=[],d=[],g=[],m=[];for(let p=0;p<A;p++){let b=p*h-o;for(let y=0;y<l;y++){let v=y*f-r;d.push(v,-b,0),g.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let y=b+l*p,v=b+l*(p+1),E=b+1+l*(p+1),T=b+1+l*p;u.push(y,v,T),u.push(v,E,T)}this.setIndex(u),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],A=[],f=t,h=(e-t)/s,u=new O,d=new Ht;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,A.push(d.x,d.y)}f+=h}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let b=p+m,y=b,v=b+n+1,E=b+n+2,T=b+1;a.push(y,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Es=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],f=new O,h=new O,u=[],d=[],g=[],m=[];for(let p=0;p<=n;p++){let b=[],y=p/n,v=o+y*a,E=t*Math.cos(v),T=Math.sqrt(t*t-E*E),x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let I=_/e,B=s+I*r;f.x=-T*Math.cos(B),f.y=E,f.z=T*Math.sin(B),d.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(I+x,1-y),b.push(l++)}A.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let y=A[p][b+1],v=A[p][b],E=A[p+1][b],T=A[p+1][b+1];(p!==0||o>0)&&u.push(y,v,T),(p!==n-1||c<Math.PI)&&u.push(v,E,T)}this.setIndex(u),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wp(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=Jr(i[e]);for(let s in n)t[s]=n[s]}return t}function wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var pm={clone:Jr,merge:Fn},Hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=Gx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gr=class extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=fh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zc=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jc=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function So(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wf:r=t,a=2*e-n;break;case bf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wf:o=t,c=2*n-e;break;case bf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),g=d*d,m=g*d,p=-h*m+2*h*g-h*d,b=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*d+1,y=(-1-u)*m+(1.5+u)*g+.5*d,v=u*m-u*g;for(let E=0;E!==a;++E)r[E]=p*o[A+E]+b*o[l+E]+y*o[c+E]+v*o[f+E];return r}},th=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),f=1-A;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*A;return r}},eh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nh=class extends cr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,f=this.outTangents;if(!A||!f){let d=(n-e)/(s-e),g=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*g+o[c+m]*d;return r}let h=a*2,u=t-1;for(let d=0;d!==a;++d){let g=o[l+d],m=o[c+d],p=u*h+d*2,b=f[p],y=f[p+1],v=t*h+d*2,E=A[v],T=A[v+1],x=Wx(n,e,b,E,s);r[d]=mm(x,g,y,T,m)}return r}};function mm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=mm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Qx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var bi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Rc(t.settings)&&(n.settings={inTangents:So(t.settings.inTangents,Array),outTangents:So(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case Lc:e=this.InterpolantFactoryMethodSmooth;break;case vf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Lc;case this.InterpolantFactoryMethodBezier:return vf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Rc(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Rc(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,u=f+n;for(let d=0;d!==n;++d){let g=e[f+d];if(g!==e[h+d]||g!==e[u+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Rc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _p(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Qc;var hr=class extends bi{constructor(t,e,n){super(t,e,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ra;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="color";var sh=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="number";var rh=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)qe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends bi{constructor(t,e,n){super(t,e,n)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=Ra;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,f){return l.push(A,f),this},this.removeHandler=function(A){let f=l.indexOf(A);return f!==-1&&l.splice(f,2),this},this.getHandler=function(A){for(let f=0,h=l.length;f<h;f+=2){let u=l[f],d=l[f+1];if(u.global&&(u.lastIndex=0),u.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oo=class extends Ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gf=new Ft,Mp=new O,Sp=new O,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),Sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Po||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ic=new O,Dc=new qe,es=new O,qa=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ic,Dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Dc,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ic,Dc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ic,Dc,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new O,Tp=new Ht,Ep=new Ht,Hn=class extends qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,Tp,Ep),e.subVectors(Ep,Tp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ja=class extends qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mf=class extends ch{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ka=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var To=-90,Eo=1,Go=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(To,Eo,t,e);s.layers=this.layers,this.add(s);let r=new Hn(To,Eo,t,e);r.layers=this.layers,this.add(r);let o=new Hn(To,Eo,t,e);o.layers=this.layers,this.add(o);let a=new Hn(To,Eo,t,e);a.layers=this.layers,this.add(a);let c=new Hn(To,Eo,t,e);c.layers=this.layers,this.add(c);let l=new Hn(To,Eo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(f,h,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},hh=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",Xx=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Yx="[^"+nu.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",iu),Jx=/(WCOD+)?/.source.replace("WCOD",Yx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),jx=new RegExp("^"+qx+Jx+Kx+Zx+"$"),$x=["material","materials","bones","map"],Sf=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(t){let e=jx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Sf;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Cp=new Ft,Za=class{constructor(t,e,n=0,s=1/0){this.ray=new Nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cp),this}intersectObject(t,e=!0,n=[]){return Tf(t,this,n,e),n.sort(Bp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tf(t[s],this,n,e);return n.sort(Bp),n}};function Bp(i,t){return i.distance-t.distance}function Tf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tf(r[o],t,e,!0)}}var cu=class cu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};cu.prototype.isMatrix2=!0;var Ef=cu;function su(i,t,e,n){let s=t1(n);switch(e){case Qf:return i*t;case vh:return i*t/s.components*s.byteLength;case yh:return i*t/s.components*s.byteLength;case ur:return i*t*2/s.components*s.byteLength;case wh:return i*t*2/s.components*s.byteLength;case Wf:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case bh:return i*t*4/s.components*s.byteLength;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mh:case Th:return Math.max(i,16)*Math.max(t,8)/4;case _h:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Eh:case Ch:case Ph:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bh:case sl:case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yh:case qh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kh:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rl:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(i){switch(i){case si:case Of:return{byteLength:1,components:1};case Wo:case Gf:case Ji:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case qi:case mh:case _i:return{byteLength:4,components:1};case Hf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a1(i){let t=new WeakMap;function e(a,c){let l=a.array,A=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,A),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let A=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,A);else{f.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<f.length;u++){let d=f[h],g=f[u];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++h,f[h]=g)}f.length=h+1;for(let u=0,d=f.length;u<d;u++){let g=f[u];i.bufferSubData(l,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,h1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$1=`#ifdef USE_ENVMAP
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform float backgroundBlurriness;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,_y=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Dy=`#define TOON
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
}`,Ly=`#define TOON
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
}`,zy=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:l1,alphahash_pars_fragment:c1,alphamap_fragment:h1,alphamap_pars_fragment:A1,alphatest_fragment:f1,alphatest_pars_fragment:u1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:v1,bsdfs:y1,iridescence_fragment:w1,bumpmap_pars_fragment:b1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:T1,color_fragment:E1,color_pars_fragment:C1,color_pars_vertex:B1,color_vertex:P1,common:R1,defaultnormal_vertex:I1,displacementmap_pars_vertex:D1,displacementmap_vertex:L1,emissivemap_fragment:z1,emissivemap_pars_fragment:k1,colorspace_fragment:F1,colorspace_pars_fragment:U1,envmap_fragment:N1,envmap_common_pars_fragment:O1,envmap_pars_fragment:G1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:$1,envmap_vertex:V1,fog_vertex:Q1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:Y1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:Z1,lights_pars_begin:j1,lights_toon_fragment:tv,lights_toon_pars_fragment:ev,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:uv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:yv,morphcolor_vertex:wv,morphnormal_vertex:bv,morphtarget_pars_vertex:_v,morphtarget_vertex:Mv,normal_fragment_begin:Sv,normal_fragment_maps:Tv,normal_pars_fragment:Ev,normal_pars_vertex:Cv,normal_vertex:Bv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Rv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Lv,opaque_fragment:zv,packing:kv,premultiplied_alpha_fragment:Fv,project_vertex:Uv,dithering_fragment:Nv,dithering_pars_fragment:Ov,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Qv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:Yv,skinning_pars_vertex:qv,skinning_vertex:Jv,skinnormal_vertex:Kv,specularmap_fragment:Zv,specularmap_pars_fragment:jv,tonemapping_fragment:$v,tonemapping_pars_fragment:ty,transmission_fragment:ey,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:oy,background_vert:ay,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:Ay,cube_frag:fy,depth_vert:uy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:vy,linedashed_frag:yy,meshbasic_vert:wy,meshbasic_frag:by,meshlambert_vert:_y,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:Ty,meshnormal_vert:Ey,meshnormal_frag:Cy,meshphong_vert:By,meshphong_frag:Py,meshphysical_vert:Ry,meshphysical_frag:Iy,meshtoon_vert:Dy,meshtoon_frag:Ly,points_vert:zy,points_frag:ky,shadow_vert:Fy,shadow_frag:Uy,sprite_vert:Ny,sprite_frag:Oy},vt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},as={basic:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Fn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Fn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Fn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Fn([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Fn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Fn([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Fn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Fn([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Fn([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Fn([vt.lights,vt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};as.physical={uniforms:Fn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var tA={r:0,b:0,g:0},Gy=new Ft,Om=new Wt;Om.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t,e,n,s,r){let o=new Mt(0),a=s===!0?0:1,c,l,A=null,f=0,h=null;function u(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let v=b.backgroundBlurriness>0;y=t.get(y,v)}return y}function d(b){let y=!1,v=u(b);v===null?m(o,a):v&&v.isColor&&(m(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,y){let v=u(y);v&&v.isCubeTexture?(l===void 0&&(l=new ge(new kn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Jr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Om),l.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,(A!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,A=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new ln(2,2),new xn({name:"BackgroundMaterial",uniforms:Jr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(A!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,A=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,y){b.getRGB(tA,eu(i)),e.buffers.color.setClear(tA.r,tA.g,tA.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:d,addToRenderList:g,dispose:p}}function Vy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,k,U,R,H){let Y=!1,X=f(P,R,U,k);r!==X&&(r=X,l(r.object)),Y=u(P,R,U,H),Y&&d(P,R,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(P,k,U,R),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function A(P){return i.deleteVertexArray(P)}function f(P,k,U,R){let H=R.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let X=P.isInstancedMesh===!0?P.id:0,nt=Y[X];nt===void 0&&(nt={},Y[X]=nt);let D=nt[U.id];D===void 0&&(D={},nt[U.id]=D);let G=D[H];return G===void 0&&(G=h(c()),D[H]=G),G}function h(P){let k=[],U=[],R=[];for(let H=0;H<e;H++)k[H]=0,U[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:R,object:P,attributes:{},index:null}}function u(P,k,U,R){let H=r.attributes,Y=k.attributes,X=0,nt=U.getAttributes();for(let D in nt)if(nt[D].location>=0){let q=H[D],it=Y[D];if(it===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),q===void 0||q.attribute!==it||it&&q.data!==it.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function d(P,k,U,R){let H={},Y=k.attributes,X=0,nt=U.getAttributes();for(let D in nt)if(nt[D].location>=0){let q=Y[D];q===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let it={};it.attribute=q,q&&q.data&&(it.data=q.data),H[D]=it,X++}r.attributes=H,r.attributesNum=X,r.index=R}function g(){let P=r.newAttributes;for(let k=0,U=P.length;k<U;k++)P[k]=0}function m(P){p(P,0)}function p(P,k){let U=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;U[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),H[P]!==k&&(i.vertexAttribDivisor(P,k),H[P]=k)}function b(){let P=r.newAttributes,k=r.enabledAttributes;for(let U=0,R=k.length;U<R;U++)k[U]!==P[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function y(P,k,U,R,H,Y,X){X===!0?i.vertexAttribIPointer(P,k,U,H,Y):i.vertexAttribPointer(P,k,U,R,H,Y)}function v(P,k,U,R){g();let H=R.attributes,Y=U.getAttributes(),X=k.defaultAttributeValues;for(let nt in Y){let D=Y[nt];if(D.location>=0){let G=H[nt];if(G===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let q=G.normalized,it=G.itemSize,yt=t.get(G);if(yt===void 0)continue;let J=yt.buffer,st=yt.type,lt=yt.bytesPerElement,_t=st===i.INT||st===i.UNSIGNED_INT||G.gpuType===mh;if(G.isInterleavedBufferAttribute){let gt=G.data,Gt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Be=G.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<D.locationSize;Pt++)p(D.location+Pt,gt.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<D.locationSize;Pt++)m(D.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Pt=0;Pt<D.locationSize;Pt++)y(D.location+Pt,it/D.locationSize,st,q,Gt*lt,(Be+it/D.locationSize*Pt)*lt,_t)}else{if(G.isInstancedBufferAttribute){for(let gt=0;gt<D.locationSize;gt++)p(D.location+gt,G.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let gt=0;gt<D.locationSize;gt++)m(D.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<D.locationSize;gt++)y(D.location+gt,it/D.locationSize,st,q,it*lt,it/D.locationSize*gt*lt,_t)}}else if(X!==void 0){let q=X[nt];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(D.location,q);break;case 3:i.vertexAttrib3fv(D.location,q);break;case 4:i.vertexAttrib4fv(D.location,q);break;default:i.vertexAttrib1fv(D.location,q)}}}}b()}function E(){I();for(let P in n){let k=n[P];for(let U in k){let R=k[U];for(let H in R){let Y=R[H];for(let X in Y)A(Y[X].object),delete Y[X];delete R[H]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let U in k){let R=k[U];for(let H in R){let Y=R[H];for(let X in Y)A(Y[X].object),delete Y[X];delete R[H]}}delete n[P.id]}function x(P){for(let k in n){let U=n[k];for(let R in U){let H=U[R];if(H[P.id]===void 0)continue;let Y=H[P.id];for(let X in Y)A(Y[X].object),delete Y[X];delete H[P.id]}}}function _(P){for(let k in n){let U=n[k],R=P.isInstancedMesh===!0?P.id:0,H=U[R];if(H!==void 0){for(let Y in H){let X=H[Y];for(let nt in X)A(X[nt].object),delete X[nt];delete H[Y]}delete U[R],Object.keys(U).length===0&&delete n[k]}}}function I(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:B,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function Qy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let h=0;for(let u=0;u<A;u++)h+=l[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Di&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==si&&x!==_i&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(zt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:T}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=A(f,h,0)},this.setState=function(f,h,u){let d=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?A(null):l();else{let b=r?0:n,y=b*4,v=p.clippingState||null;c.value=v,v=A(d,h,y,u);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(f,h,u,d){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,d!==!0||m===null){let p=u+g*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=u;y!==g;++y,v+=4)o.copy(f[y]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var hl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Qr});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Vn),new Go(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xm=256,Yy=3,qy=20,Gm=256,Hm=16,Jy=3,Ky=new O,Zy=new Mt,Yo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Go(1,10,null),this._boxMesh=new ge(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ky}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(Zy));let m=new Go(n,s,A);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xm,jf(t))}_fromTexture(t,e){t.mapping===Yr||t.mapping===Qo?this._setSize(t.image.length===0?xm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vm(t,!1,!1),n=Math.log2(t)-Yy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Yr||t.mapping===Qo?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=$y());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Gm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function vm(i,t,e){return new hl(i,{minFilter:Yi,generateMipmaps:t,type:Ji,colorSpace:Ia,depthBuffer:e})}function Al(i,t,e){return new xn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:tn,blending:Qr,depthTest:!1,depthWrite:!1})}function jy(){return Al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gm}u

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
	`)}function $y(){return Al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function tw(){return Al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function ym(){return Al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wm(){return Al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ew(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===uh||u===dh)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let g=new hl(d.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",l),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,d=u===uh||u===dh,g=u===Yr||u===Qo;if(d||g){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Yo(i)),m=d?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return d&&b&&b.height>0||g&&b&&c(b)?(n===null&&(n=new Yo(i)),m=d?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",A),m.texture):null}}}return h}function a(h,u){return u===uh?h.mapping=Yr:u===dh&&(h.mapping=Qo),h}function c(h){let u=0,d=6;for(let g=0;g<d;g++)h[g]!==void 0&&u++;return u===d}function l(h){let u=h.target;u.removeEventListener("dispose",l);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function A(h){let u=h.target;u.removeEventListener("dispose",A);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function nw(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ca("WebGLRenderer: "+n+" extension not supported."),s}}}function iw(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function f(d){let g=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let b=g!==null?g.array.length:m.array.length/3-1,y=m.count>=65535?Ua:Fa,v=new y(Math.ceil(b/3)*6,1),E=v.array;if(g!==null){let x=g.array;p=g.version;for(let _=0,I=0;_<b;_+=3){let B=x[_+0],P=x[_+1],k=x[_+2];E[I++]=B,E[I++]=P,E[I++]=P,E[I++]=k,E[I++]=k,E[I++]=B}}else{p=m.version;for(let x=0,_=0;x<b;x+=3){let I=x+0,B=x+1,P=x+2;E[_++]=I,E[_++]=B,E[_++]=B,E[_++]=P,E[_++]=P,E[_++]=I}}v.version=p;let T=r.get(d);T&&t.remove(T),r.set(d,v)}function h(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:l,update:A,getWireframeAttribute:h,dispose:u}}function sw(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function l(f,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,f*o,u),e.update(h,n,u))}function A(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function rw(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ow(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=A!==void 0?A.length:0,h=n.get(a);if(h===void 0||h.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;u===!0&&(y=1),d===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*f),x=new ka(T,v,E,f);x.type=_i,x.needsUpdate=!0;let _=y*4;for(let B=0;B<f;B++){let P=m[B],k=p[B],U=b[B],R=v*E*4*B;for(let H=0;H<P.count;H++){let Y=H*_;u===!0&&(s.fromBufferAttribute(P,H),T[R+Y+0]=s.x,T[R+Y+1]=s.y,T[R+Y+2]=s.z,T[R+Y+3]=0),d===!0&&(s.fromBufferAttribute(k,H),T[R+Y+4]=s.x,T[R+Y+5]=s.y,T[R+Y+6]=s.z,T[R+Y+7]=0),g===!0&&(s.fromBufferAttribute(U,H),T[R+Y+8]=s.x,T[R+Y+9]=s.y,T[R+Y+10]=s.z,T[R+Y+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Ht(v,E)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let d=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function aw(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==A&&(t.update(h),r.set(h,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==A&&(u.update(),r.set(u,A))}return h}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var lw={[Df]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[kf]:"ACES_FILMIC_TONE_MAPPING",[Uf]:"AGX_TONE_MAPPING",[ja]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function cw(i,t,e,n,s,r){let o=new wi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new Se;A.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let f=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ge(A,f),u=new Ja(-1,1,1,-1,0,1),d=null,g=null,m=!1,p,b=null,y=[],v=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),c!==null&&c.setSize(E,T);for(let x=0;x<y.length;x++){let _=y[x];_.setSize&&_.setSize(E,T)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let T=o.width,x=o.height;y.length>0&&a===null&&(a=new wi(T,x,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),c=new wi(T,x,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&y.some(I=>I.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&l===null&&(l=new Ts(T,x),r===!0&&(l.format=Cs,l.type=qr)),o.dispose(),o.depthTexture=_?l:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let I=0;I<y.length;I++){let B=y[I];B.setSize&&B.setSize(T,x),_&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===rs&&y.length===0)return!1;if(b=T,T!==null){let x=T.width,_=T.height;(o.width!==x||o.height!==_)&&this.setSize(x,_)}return v===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=rs,!0},this.hasRenderPass=function(){return v},this.end=function(E,T){E.toneMapping=p,m=!0;let x=o,_=a;for(let I=0;I<y.length;I++){let B=y[I];B.enabled!==!1&&(B.render(E,_,x,T),B.needsSwap!==!1&&(x=_,_=_===a?c:a))}if(d!==E.outputColorSpace||g!==E.toneMapping){d=E.outputColorSpace,g=E.toneMapping,f.defines={},le.getTransfer(d)===ye&&(f.defines.SRGB_TRANSFER="");let I=lw[g];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(b),E.render(h,u),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A.dispose(),f.dispose()}}var Vm=new bn,Qm=new Ts(1,1),Wm=new Qa(1),Xm=new ka,Ym=new Yc,qm=new Va,bm=[],_m=[],Mm=new Float32Array(16),Sm=new Float32Array(9),Tm=new Float32Array(4);function qo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function iA(i,t){let e=_m[t];e===void 0&&(e=new Int32Array(t),_m[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Aw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function fw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function uw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function dw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Tm.set(n),i.uniformMatrix2fv(this.addr,!1,Tm),hn(e,n)}}function pw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),hn(e,n)}}function mw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),hn(e,n)}}function gw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function vw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function yw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function ww(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function _w(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function Mw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function sA(i){return i.version===0&&(i.compareFunction=qf,i.needsUpdate=!0),i}function Sw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sA(Qm):r=Vm,e.setTexture2D(t||r,s)}function Tw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ym,s)}function Ew(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sA(Wm):r=qm,e.setTextureCube(t||r,s)}function Cw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xm,s)}function Bw(i){switch(i){case 5126:return hw;case 35664:return Aw;case 35665:return fw;case 35666:return uw;case 35674:return dw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return xw;case 35668:case 35672:return vw;case 35669:case 35673:return yw;case 5125:return ww;case 36294:return bw;case 36295:return _w;case 36296:return Mw;case 35678:case 36198:case 36298:case 36306:case 35682:return Sw;case 35679:case 36299:case 36307:return Tw;case 35680:case 36300:case 36308:case 36293:return Ew;case 36289:case 36303:case 36311:case 36292:return Cw}}function Pw(i,t){i.uniform1fv(this.addr,t)}function Rw(i,t){let e=qo(t,this.size,2);i.uniform2fv(this.addr,e)}function Iw(i,t){let e=qo(t,this.size,3);i.uniform3fv(this.addr,e)}function Dw(i,t){let e=qo(t,this.size,4);i.uniform4fv(this.addr,e)}function Lw(i,t){let e=qo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zw(i,t){let e=qo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kw(i,t){let e=qo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fw(i,t){i.uniform1iv(this.addr,t)}function Uw(i,t){i.uniform2iv(this.addr,t)}function Nw(i,t){i.uniform3iv(this.addr,t)}function Ow(i,t){i.uniform4iv(this.addr,t)}function Gw(i,t){i.uniform1uiv(this.addr,t)}function Hw(i,t){i.uniform2uiv(this.addr,t)}function Vw(i,t){i.uniform3uiv(this.addr,t)}function Qw(i,t){i.uniform4uiv(this.addr,t)}function Ww(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sA(Qm):o=Vm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Xw(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ym,r[o])}function Yw(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sA(Wm):o=qm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qw(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xm,r[o])}function Jw(i){switch(i){case 5126:return Pw;case 35664:return Rw;case 35665:return Iw;case 35666:return Dw;case 35674:return Lw;case 35675:return zw;case 35676:return kw;case 5124:case 35670:return Fw;case 35667:case 35671:return Uw;case 35668:case 35672:return Nw;case 35669:case 35673:return Ow;case 5125:return Gw;case 36294:return Hw;case 36295:return Vw;case 36296:return Qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ww;case 35679:case 36299:case 36307:return Xw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return qw}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bw(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jw(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Em(i,t){i.seq.push(t),i.map[t.id]=t}function Kw(i,t,e){let n=i.name,s=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),o=hu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Em(e,l===void 0?new fu(a,i,t):new uu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new du(a),Em(e,f)),e=f}}}var Xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Kw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zw=37297,jw=0;function $w(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bm=new Wt;function tb(i){le._getMatrix(Bm,le.workingColorSpace,i);let t=`mat3( ${Bm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$w(i.getShaderSource(t),a)}else return r}function eb(i,t){let e=tb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nb={[Df]:"Linear",[Lf]:"Reinhard",[zf]:"Cineon",[kf]:"ACESFilmic",[Uf]:"AgX",[ja]:"Neutral",[Ff]:"Custom"};function ib(i,t){let e=nb[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eA=new O;function sb(){le.getLuminanceCoefficients(eA);let i=eA.x.toFixed(4),t=eA.y.toFixed(4),e=eA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function ob(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ab(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cl(i){return i!==""}function Rm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(lb,cb)}function cb(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(i){return i.replace(hb,Ab)}function Ab(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fb={[Vr]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function ub(i){return fb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var db={[Qo]:"ENVMAP_MODE_REFRACTION"};function pb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":db[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mb={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function gb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mb[i.combine]||"ENVMAP_BLENDING_NONE"}function xb(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ub(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=pb(e),f=gb(e),h=rb(e),u=ob(r),d=s.createProgram(),g,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(cl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(cl).join(`
`),m.length>0&&(m+=`
`)):(g=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),m=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?te.tonemapping_pars_fragment:"",e.toneMapping!==rs?ib("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,eb("linearToOutputTexel",e.outputColorSpace),sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cl).join(`
`)),o=pu(o),o=Rm(o,e),o=Im(o,e),a=pu(a),a=Rm(a,e),a=Im(a,e),o=Dm(o),a=Dm(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+g+o,y=p+m+a,v=Cm(s,s.VERTEX_SHADER,b),E=Cm(s,s.FRAGMENT_SHADER,y);s.attachShader(d,v),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(B){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(E)||"",R=P.trim(),H=k.trim(),Y=U.trim(),X=!0,nt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,E);else{let D=Pm(s,v,"vertex"),G=Pm(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+R+`
`+D+`
`+G)}else R!==""?zt("WebGLProgram: Program Info Log:",R):(H===""||Y==="")&&(nt=!1);nt&&(B.diagnostics={runnable:X,programLog:R,vertexShader:{log:H,prefix:g},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(v),s.deleteShader(E),x=new Xo(s,d),_=ab(s,d)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(d,Zw)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jw++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=E,this}var vb=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=vb++,this.code=t,this.usedTimes=0}};function yb(i){return i===ur||i===sl||i===rl}function wb(i,t,e,n,s,r){let o=new Lo,a=new mu,c=new Set,l=[],A=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function d(x,_,I,B,P,k){let U=B.fog,R=P.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||H,Y),nt=h[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=G!==void 0?G.length:0,it=0;R.morphAttributes.position!==void 0&&(it=1),R.morphAttributes.normal!==void 0&&(it=2),R.morphAttributes.color!==void 0&&(it=3);let yt,J,st,lt;if(nt){let xt=as[nt];yt=xt.vertexShader,J=xt.fragmentShader}else{yt=x.vertexShader,J=x.fragmentShader;let xt=a.getVertexShaderStage(x),_e=a.getFragmentShaderStage(x);a.update(x,xt,_e),st=xt.id,lt=_e.id}let _t=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,Be=P.isBatchedMesh===!0,Pt=!!x.map,jt=!!x.matcap,Ae=!!X,qt=Ae&&X.isPMREMTexture===!0,Ve=!!x.aoMap,Te=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,xi=!!x.displacementMap,Ye=!!x.emissiveMap,Rn=!!x.metalnessMap,$n=!!x.roughnessMap,rn=x.anisotropy>0,N=x.clearcoat>0,Nn=x.diffuseRoughness>0,Ee=x.dispersion>0,ve=x.retroreflectivity>0,ut=x.iridescence>0,on=x.sheen>0,Nt=x.transmission>0,Xt=rn&&!!x.anisotropyMap,C=N&&!!x.clearcoatMap,w=N&&!!x.clearcoatNormalMap,Q=N&&!!x.clearcoatRoughnessMap,rt=Nn&&!!x.diffuseRoughnessMap,et=ut&&!!x.iridescenceMap,ct=ut&&!!x.iridescenceThicknessMap,pt=on&&!!x.sheenColorMap,j=on&&!!x.sheenRoughnessMap,$=!!x.specularMap,At=!!x.specularColorMap,L=!!x.specularIntensityMap,tt=Nt&&!!x.transmissionMap,Z=Nt&&!!x.thicknessMap,ft=!!x.gradientMap,at=!!x.alphaMap,ht=x.alphaTest>0,It=!!x.alphaHash,$t=!!x.extensions,ot=rs;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Lt=qt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Zt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:J,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Be,batchingColor:Be&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:jt,envMap:Ae,envMapMode:Ae&&X.mapping,envMapPMREM:qt,envMapMaxLod:qt?Lt.length-1:null,envMapSize:qt?Lt[0].width:null,aoMap:Ve,lightMap:Te,bumpMap:Pn,normalMap:Le,displacementMap:xi,emissiveMap:Ye,normalMapObjectSpace:Le&&x.normalMapType===nm,normalMapTangentSpace:Le&&x.normalMapType===ol,packedNormalMap:Le&&x.normalMapType===ol&&yb(x.normalMap.format),metalnessMap:Rn,roughnessMap:$n,anisotropy:rn,anisotropyMap:Xt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Nn,diffuseRoughnessMap:rt,dispersion:Ee,retroreflection:ve,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:on,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:$,specularColorMap:At,specularIntensityMap:L,transmission:Nt,transmissionMap:tt,thicknessMap:Z,gradientMap:ft,opaque:x.transparent===!1&&x.blending===Vo&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ht,alphaHash:It,combine:x.combine,mapUv:Pt&&u(x.map.channel),aoMapUv:Ve&&u(x.aoMap.channel),lightMapUv:Te&&u(x.lightMap.channel),bumpMapUv:Pn&&u(x.bumpMap.channel),normalMapUv:Le&&u(x.normalMap.channel),displacementMapUv:xi&&u(x.displacementMap.channel),emissiveMapUv:Ye&&u(x.emissiveMap.channel),metalnessMapUv:Rn&&u(x.metalnessMap.channel),roughnessMapUv:$n&&u(x.roughnessMap.channel),anisotropyMapUv:Xt&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(x.sheenRoughnessMap.channel),specularMapUv:$&&u(x.specularMap.channel),specularColorMapUv:At&&u(x.specularColorMap.channel),specularIntensityMapUv:L&&u(x.specularIntensityMap.channel),transmissionMapUv:tt&&u(x.transmissionMap.channel),thicknessMapUv:Z&&u(x.thicknessMap.channel),alphaMapUv:at&&u(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Le||rn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Pt||at),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:it,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function g(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)_.push(I),_.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(_,x),p(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function p(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let _=h[x.type],I;if(_){let B=as[_];I=pm.clone(B.uniforms)}else I=x.uniforms;return I}function y(x,_){let I=A.get(_);return I!==void 0?++I.usedTimes:(I=new xb(i,_,x,s),l.push(I),A.set(_,I)),I}function v(x){if(--x.usedTimes===0){let _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),A.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:T}}function bb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _b(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function km(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,d,g,m,p){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:u,material:d,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:p},i[t]=b):(b.id=h.id,b.object=h,b.geometry=u,b.material=d,b.materialVariant=o(h),b.groupOrder=g,b.renderOrder=h.renderOrder,b.z=m,b.group=p),t++,b}function c(h,u,d,g,m,p,b){b.reversedDepth===!0&&(m=-m);let y=a(h,u,d,g,m,p);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):e.push(y)}function l(h,u,d,g,m,p){let b=a(h,u,d,g,m,p);d.transmission>0?n.unshift(b):d.transparent===!0?s.unshift(b):e.unshift(b)}function A(h,u){e.length>1&&e.sort(h||_b),n.length>1&&n.sort(u||zm),s.length>1&&s.sort(u||zm)}function f(){for(let h=t,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:A}}function Mb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new km,i.set(n,[o])):s>=r.length?(o=new km,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Mt};break;case"SpotLight":e={position:new O,direction:new O,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Tb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Eb=0;function Cb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bb(i){let t=new Sb,e=Tb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ft,o=new Ft;function a(l){let A=0,f=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,d=0,g=0,m=0,p=0,b=0,y=0,v=0,E=0,T=0,x=0,_=0,I=0,B=0;l.sort(Cb);for(let k=0,U=l.length;k<U;k++){let R=l[k],H=R.color,Y=R.intensity,X=R.distance,nt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ur?nt=R.shadow.map.texture:nt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)A+=H.r*Y,f+=H.g*Y,h+=H.b*Y;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],Y);B++}else if(R.isSunLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=nt;let it=G.getViewportCount();for(let yt=0;yt<it;yt++)n.sunShadowMatrix[g+yt]=G.getMatrix(yt),n.sunShadowCascade[g+yt]=G._cascadeData[yt];g+=it,d++}n.sun[u]=D,u++}else if(R.isDirectionalLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=D,m++}else if(R.isSpotLight){let D=t.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(H).multiplyScalar(Y),D.distance=X,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[b]=D;let G=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,G.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[b]=G.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=nt,x++}b++}else if(R.isRectAreaLight){let D=t.get(R);D.color.copy(H).multiplyScalar(Y),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=D,y++}else if(R.isPointLight){let D=t.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let G=R.shadow,q=e.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=nt,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=D,p++}else if(R.isHemisphereLight){let D=t.get(R);D.skyColor.copy(R.color).multiplyScalar(Y),D.groundColor.copy(R.groundColor).multiplyScalar(Y),n.hemi[v]=D,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.sunLength!==u||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==b||P.rectAreaLength!==y||P.hemiLength!==v||P.numSunShadows!==d||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==_||P.numLightProbes!==B)&&(n.sun.length=u,n.directional.length=m,n.spot.length=b,n.rectArea.length=y,n.point.length=p,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=B,P.sunLength=u,P.directionalLength=m,P.pointLength=p,P.spotLength=b,P.rectAreaLength=y,P.hemiLength=v,P.numSunShadows=d,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=_,P.numLightProbes=B,n.version=Eb++)}function c(l,A){let f=0,h=0,u=0,d=0,g=0,m=0,p=A.matrixWorldInverse;for(let b=0,y=l.length;b<y;b++){let v=l[b];if(v.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),f++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(v.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Fm(i){let t=new Bb(i),e=[],n=[],s=[];function r(f){A.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){t.setupView(e,f)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Pb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fm(i),t.set(s,[a])):r>=o.length?(a=new Fm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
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
}`,Db=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Lb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Um=new Ft,ll=new O,Au=new O;function zb(i,t,e){let n=new ar,s=new Ht,r=new Ht,o=new Me,a=new Zc,c=new jc,l={},A=e.maxTextureSize,f={[fr]:tn,[tn]:fr,[Ke]:Ke},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Rb,fragmentShader:Ib}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let d=new Se;d.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ge(d,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let p=this.type;this.render=function(T,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ip&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let I=i.getRenderTarget(),B=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Qr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==this.type;U&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=T.length;R<H;R++){let Y=T[R],X=Y.shadow;if(X===void 0){zt("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();s.multiply(nt),r.copy(X.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=D,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ho){if(Y.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new wi(s.x,s.y,{format:ur,type:Ji,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Ts(s.x,s.y,_i),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=Ss,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn}else Y.isPointLight?(X.map=new hl(s.x),X.map.depthTexture=new Qa(s.x,qi)):(X.map=new wi(s.x,s.y),X.map.depthTexture=new Ts(s.x,s.y,qi)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=Ss,this.type===Vr?(X.map.depthTexture.compareFunction=D?Yf:Xf,X.map.depthTexture.minFilter=Vn,X.map.depthTexture.magFilter=Vn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let G=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,_);let q=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:_.layers;for(let it=0;it<G;it++){let yt=X.getCamera(it);if(Y.isPointLight){let J=X.camera,st=X.matrix,lt=Y.distance||J.far;lt!==J.far&&(J.far=lt,J.updateProjectionMatrix()),ll.setFromMatrixPosition(Y.matrixWorld),J.position.copy(ll),Au.copy(J.position),Au.add(Db[it]),J.up.copy(Lb[it]),J.lookAt(Au),J.updateMatrixWorld(),st.makeTranslation(-ll.x,-ll.y,-ll.z),Um.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Um,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,it),i.clear();else{it===0&&(i.setRenderTarget(X.map),i.clear());let J=X.getViewport(it);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}n=X.getFrustum(it),v(x,_,yt,Y,q,this.type)}X.isPointLightShadow!==!0&&this.type===Ho&&b(X,_),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,B,P)};function b(T,x){let _=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new wi(s.x,s.y,{format:ur,type:Ji}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,_,h,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,_,u,g,null)}function y(T,x,_,I){let B=null,P=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)B=P;else if(B=_.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=B.uuid,U=x.uuid,R=l[k];R===void 0&&(R={},l[k]=R);let H=R[U];H===void 0&&(H=B.clone(),R[U]=H,x.addEventListener("dispose",E)),B=H}if(B.visible=x.visible,B.wireframe=x.wireframe,I===Ho?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:f[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,_.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let k=i.properties.get(B);k.light=_}return B}function v(T,x,_,I,B,P){if(T.visible===!1)return;if(T.layers.test(B)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Ho)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let R=t.update(T),H=T.material;if(Array.isArray(H)){let Y=R.groups;for(let X=0,nt=Y.length;X<nt;X++){let D=Y[X],G=H[D.materialIndex];if(G&&G.visible){let q=y(T,G,I,P);T.onBeforeShadow(i,T,x,_,R,q,D),i.renderBufferDirect(_,null,R,q,T,D),T.onAfterShadow(i,T,x,_,R,q,D)}}}else if(H.visible){let Y=y(T,H,I,P);T.onBeforeShadow(i,T,x,_,R,Y,null),i.renderBufferDirect(_,null,R,Y,T,null),T.onAfterShadow(i,T,x,_,R,Y,null)}}let U=T.children;for(let R=0,H=U.length;R<H;R++)v(U[R],x,_,I,B,P)}function E(T){T.target.removeEventListener("dispose",E);for(let _ in l){let I=l[_],B=T.target.uuid;B in I&&(I[B].dispose(),delete I[B])}}}function kb(i,t){function e(){let L=!1,tt=new Me,Z=null,ft=new Me(0,0,0,0);return{setMask:function(at){Z!==at&&!L&&(i.colorMask(at,at,at,at),Z=at)},setLocked:function(at){L=at},setClear:function(at,ht,It,$t,ot){ot===!0&&(at*=$t,ht*=$t,It*=$t),tt.set(at,ht,It,$t),ft.equals(tt)===!1&&(i.clearColor(at,ht,It,$t),ft.copy(tt))},reset:function(){L=!1,Z=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,Z=null,ft=null,at=null;return{setReversed:function(ht){if(tt!==ht){let It=t.get("EXT_clip_control");ht?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),tt=ht;let $t=at;at=null,this.setClear($t)}},getReversed:function(){return tt},setTest:function(ht){ht?gt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ht){Z!==ht&&!L&&(i.depthMask(ht),Z=ht)},setFunc:function(ht){if(tt&&(ht=fm[ht]),ft!==ht){switch(ht){case kc:i.depthFunc(i.NEVER);break;case Fc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case Bo:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=ht}},setLocked:function(ht){L=ht},setClear:function(ht){at!==ht&&(at=ht,tt&&(ht=1-ht),i.clearDepth(ht))},reset:function(){L=!1,Z=null,ft=null,at=null,tt=!1}}}function s(){let L=!1,tt=null,Z=null,ft=null,at=null,ht=null,It=null,$t=null,ot=null;return{setTest:function(Lt){L||(Lt?gt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Lt){tt!==Lt&&!L&&(i.stencilMask(Lt),tt=Lt)},setFunc:function(Lt,Zt,xt){(Z!==Lt||ft!==Zt||at!==xt)&&(i.stencilFunc(Lt,Zt,xt),Z=Lt,ft=Zt,at=xt)},setOp:function(Lt,Zt,xt){(ht!==Lt||It!==Zt||$t!==xt)&&(i.stencilOp(Lt,Zt,xt),ht=Lt,It=Zt,$t=xt)},setLocked:function(Lt){L=Lt},setClear:function(Lt){ot!==Lt&&(i.clearStencil(Lt),ot=Lt)},reset:function(){L=!1,tt=null,Z=null,ft=null,at=null,ht=null,It=null,$t=null,ot=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},f={},h={},u=new WeakMap,d=[],g=null,m=!1,p=null,b=null,y=null,v=null,E=null,T=null,x=null,_=new Mt(0,0,0),I=0,B=!1,P=null,k=null,U=null,R=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,nt=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(D)[1]),X=nt>=1):D.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),X=nt>=2);let G=null,q={},it=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),J=new Me().fromArray(it),st=new Me().fromArray(yt);function lt(L,tt,Z,ft){let at=new Uint8Array(4),ht=i.createTexture();i.bindTexture(L,ht),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<Z;It++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ht}let _t={};_t[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Bo),Pn(!1),Le(Cf),gt(i.CULL_FACE),Ve(Qr);function gt(L){A[L]!==!0&&(i.enable(L),A[L]=!0)}function Gt(L){A[L]!==!1&&(i.disable(L),A[L]=!1)}function Be(L,tt){return h[L]!==tt?(i.bindFramebuffer(L,tt),h[L]=tt,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=tt),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Pt(L,tt){let Z=d,ft=!1;if(L){Z=u.get(tt),Z===void 0&&(Z=[],u.set(tt,Z));let at=L.textures;if(Z.length!==at.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,It=at.length;ht<It;ht++)Z[ht]=i.COLOR_ATTACHMENT0+ht;Z.length=at.length,ft=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ft=!0);ft&&i.drawBuffers(Z)}function jt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ae={[Xr]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};Ae[kp]=i.MIN,Ae[Fp]=i.MAX;let qt={[Up]:i.ZERO,[Np]:i.ONE,[Op]:i.SRC_COLOR,[Rf]:i.SRC_ALPHA,[Xp]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[Gp]:i.ONE_MINUS_SRC_COLOR,[If]:i.ONE_MINUS_SRC_ALPHA,[Wp]:i.ONE_MINUS_DST_COLOR,[Vp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,tt,Z,ft,at,ht,It,$t,ot,Lt){if(L===Qr){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),L!==Dp){if(L!==p||Lt!==B){if((b!==Xr||E!==Xr)&&(i.blendEquation(i.FUNC_ADD),b=Xr,E=Xr),Lt)switch(L){case Vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",L);break}else switch(L){case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bf:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pf:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",L);break}y=null,v=null,T=null,x=null,_.set(0,0,0),I=0,p=L,B=Lt}return}at=at||tt,ht=ht||Z,It=It||ft,(tt!==b||at!==E)&&(i.blendEquationSeparate(Ae[tt],Ae[at]),b=tt,E=at),(Z!==y||ft!==v||ht!==T||It!==x)&&(i.blendFuncSeparate(qt[Z],qt[ft],qt[ht],qt[It]),y=Z,v=ft,T=ht,x=It),($t.equals(_)===!1||ot!==I)&&(i.blendColor($t.r,$t.g,$t.b,ot),_.copy($t),I=ot),p=L,B=!1}function Te(L,tt){L.side===Ke?Gt(i.CULL_FACE):gt(i.CULL_FACE);let Z=L.side===tn;tt&&(Z=!Z),Pn(Z),L.blending===Vo&&L.transparent===!1?Ve(Qr):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;a.setTest(ft),ft&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pn(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function Le(L){L!==Pp?(gt(i.CULL_FACE),L!==k&&(L===Cf?i.cullFace(i.BACK):L===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),k=L}function xi(L){L!==U&&(X&&i.lineWidth(L),U=L)}function Ye(L,tt,Z){L?(gt(i.POLYGON_OFFSET_FILL),(R!==tt||H!==Z)&&(R=tt,H=Z,o.getReversed()&&(tt=-tt,Z=-Z),i.polygonOffset(tt,Z))):Gt(i.POLYGON_OFFSET_FILL)}function Rn(L){L?gt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function $n(L){L===void 0&&(L=i.TEXTURE0+Y-1),G!==L&&(i.activeTexture(L),G=L)}function rn(L,tt,Z){Z===void 0&&(G===null?Z=i.TEXTURE0+Y-1:Z=G);let ft=q[Z];ft===void 0&&(ft={type:void 0,texture:void 0},q[Z]=ft),(ft.type!==L||ft.texture!==tt)&&(G!==Z&&(i.activeTexture(Z),G=Z),i.bindTexture(L,tt||_t[L]),ft.type=L,ft.texture=tt)}function N(){let L=q[G];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Nn(){try{i.compressedTexImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function ve(){try{i.texSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function ut(){try{i.texSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function on(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Xt(){try{i.texStorage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Q(){try{i.texImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function rt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function et(L,tt){f[L]!==tt&&(i.pixelStorei(L,tt),f[L]=tt)}function ct(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function pt(L){st.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function j(L,tt){let Z=l.get(tt);Z===void 0&&(Z=new WeakMap,l.set(tt,Z));let ft=Z.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(tt,L.name),i.uniformBlockBinding(tt,ft,ft),Z.set(L,ft))}function $(L,tt,Z){let at=l.get(tt).get(L);c[at]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Z),c[at]=Z)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},f={},G=null,q={},h={},c={},u=new WeakMap,d=[],g=null,m=!1,p=null,b=null,y=null,v=null,E=null,T=null,x=null,_=new Mt(0,0,0),I=0,B=!1,P=null,k=null,U=null,R=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Gt,bindFramebuffer:Be,drawBuffers:Pt,useProgram:jt,setBlending:Ve,setMaterial:Te,setFlipSided:Pn,setCullFace:Le,setLineWidth:xi,setPolygonOffset:Ye,setScissorTest:Rn,activeTexture:$n,bindTexture:rn,unbindTexture:N,compressedTexImage2D:Nn,compressedTexImage3D:Ee,texImage2D:w,texImage3D:Q,pixelStorei:et,getParameter:rt,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:Xt,texStorage3D:C,texSubImage2D:ve,texSubImage3D:ut,compressedTexSubImage2D:on,compressedTexSubImage3D:Nt,scissor:ct,viewport:pt,reset:At}}function Fb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,A=new WeakMap,f=new Set,h,u=new WeakMap,d=new Set,g=new FinalizationRegistry(C=>d.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return m?new OffscreenCanvas(C,w):La("canvas")}function b(C,w,Q){let rt=1,et=Xt(C);if((et.width>Q||et.height>Q)&&(rt=Q/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(rt*et.width),pt=Math.floor(rt*et.height);h===void 0&&(h=p(ct,pt));let j=w?p(ct,pt):h;return j.width=ct,j.height=pt,j.getContext("2d").drawImage(C,0,0,ct,pt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+pt+")."),j}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function y(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,w,Q,rt,et,ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;rt&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(Q===i.FLOAT&&(j=i.R32F),Q===i.HALF_FLOAT&&(j=i.R16F),Q===i.UNSIGNED_BYTE&&(j=i.R8),Q===i.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),Q===i.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(j=i.R8UI),Q===i.UNSIGNED_SHORT&&(j=i.R16UI),Q===i.UNSIGNED_INT&&(j=i.R32UI),Q===i.BYTE&&(j=i.R8I),Q===i.SHORT&&(j=i.R16I),Q===i.INT&&(j=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(j=i.RG32F),Q===i.HALF_FLOAT&&(j=i.RG16F),Q===i.UNSIGNED_BYTE&&(j=i.RG8),Q===i.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),Q===i.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(j=i.RG8UI),Q===i.UNSIGNED_SHORT&&(j=i.RG16UI),Q===i.UNSIGNED_INT&&(j=i.RG32UI),Q===i.BYTE&&(j=i.RG8I),Q===i.SHORT&&(j=i.RG16I),Q===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Q===i.UNSIGNED_INT&&(j=i.RGB32UI),Q===i.BYTE&&(j=i.RGB8I),Q===i.SHORT&&(j=i.RGB16I),Q===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Q===i.UNSIGNED_INT&&(j=i.RGBA32UI),Q===i.BYTE&&(j=i.RGBA8I),Q===i.SHORT&&(j=i.RGBA16I),Q===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),Q===i.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let $=ct?Da:le.getTransfer(et);Q===i.FLOAT&&(j=i.RGBA32F),Q===i.HALF_FLOAT&&(j=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(j=$===ye?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),Q===i.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,w){let Q;return C?w===null||w===qi||w===qr?Q=i.DEPTH24_STENCIL8:w===_i?Q=i.DEPTH32F_STENCIL8:w===Wo&&(Q=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qi||w===qr?Q=i.DEPTH_COMPONENT24:w===_i?Q=i.DEPTH_COMPONENT32F:w===Wo&&(Q=i.DEPTH_COMPONENT16),Q}function _(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);n.get(C).__ref=w,d.add(w),g.register(C,w,w)}function B(C){let w=n.get(C).__ref;w!==void 0&&(d.delete(w),g.unregister(w))}function P(C){U(C.target)}function k(C){R(C.target)}function U(C){C.removeEventListener("dispose",P),B(C),Y(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&f.delete(C)}function R(C){C.removeEventListener("dispose",k),B(C),nt(C)}function H(){for(let C of d){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):U(w))}d.clear(),f.clear()}function Y(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Q=C.source,rt=u.get(Q);if(rt){let et=rt[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&X(C),Object.keys(rt).length===0&&u.delete(Q)}n.remove(C)}function X(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Q=C.source,rt=u.get(Q);delete rt[w.__cacheKey],o.memory.textures--}function nt(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=C.depthTexture;if(Q&&Q.renderTarget===C&&U(Q),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ct=0;ct<w.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let rt=C.textures;for(let et=0,ct=rt.length;et<ct;et++){let pt=n.get(rt[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(rt[et])}n.remove(C)}let D=0;function G(){D=0}function q(){return D}function it(C){D=C}function yt(){let C=D;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function J(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function st(C,w){let Q=n.get(C);if(C.isVideoTexture&&on(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Q.__version!==C.version){let rt=C.image;if(rt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Q,C,w);return}}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function lt(C,w){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){Te(Q,C,w);return}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function _t(C,w){let Q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){Te(Q,C,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function gt(C,w){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Pn(Q,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let Gt={[rr]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},Be={[gn]:i.NEAREST,[tm]:i.NEAREST_MIPMAP_NEAREST,[$a]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Pt={[sm]:i.NEVER,[qf]:i.ALWAYS,[rm]:i.LESS,[Xf]:i.LEQUAL,[om]:i.EQUAL,[Yf]:i.GEQUAL,[am]:i.GREATER,[lm]:i.NOTEQUAL};function jt(C,w){if(w.type===_i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===ph||w.magFilter===$a||w.magFilter===Yi||w.minFilter===Vn||w.minFilter===ph||w.minFilter===$a||w.minFilter===Yi)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Gt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Gt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Gt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Be[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Be[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==$a&&w.minFilter!==Yi||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ae(C,w){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),I(w));let rt=w.source,et=u.get(rt);et===void 0&&(et={},u.set(rt,et));let ct=J(w);if(ct!==C.__cacheKey){et[ct]===void 0&&(et[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),et[ct].usedTimes++;let pt=et[C.__cacheKey];pt!==void 0&&(et[C.__cacheKey].usedTimes--,pt.usedTimes===0&&X(w)),C.__cacheKey=ct,C.__webglTexture=et[ct].texture}return Q}function qt(C,w,Q){return Math.floor(Math.floor(C/Q)/w)}function Ve(C,w,Q,rt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,rt,w.data);else{ct.sort((L,tt)=>L.start-tt.start);let pt=0;for(let L=1;L<ct.length;L++){let tt=ct[pt],Z=ct[L],ft=tt.start+tt.count,at=qt(Z.start,w.width,4),ht=qt(tt.start,w.width,4);Z.start<=ft+1&&at===ht&&qt(Z.start+Z.count-1,w.width,4)===at?tt.count=Math.max(tt.count,Z.start+Z.count-tt.start):(++pt,ct[pt]=Z)}ct.length=pt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,tt=ct.length;L<tt;L++){let Z=ct[L],ft=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),ht=ft%w.width,It=Math.floor(ft/w.width),$t=at,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,ht,It,$t,ot,Q,rt,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Te(C,w,Q){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);let et=Ae(C,w),ct=w.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+Q);let pt=n.get(ct);if(ct.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=le.getPrimaries(le.workingColorSpace),Lt=w.colorSpace===Bs?null:le.getPrimaries(w.colorSpace),Zt=w.colorSpace===Bs||ot===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=b(w.image,!1,s.maxTextureSize);$=Nt(w,$);let At=r.convert(w.format,w.colorSpace),L=r.convert(w.type),tt=T(w.internalFormat,At,L,w.normalized,w.colorSpace,w.isVideoTexture);jt(rt,w);let Z,ft=w.mipmaps,at=w.isVideoTexture!==!0,ht=pt.__version===void 0||et===!0,It=ct.dataReady,$t=_(w,$);if(w.isDepthTexture)tt=x(w.format===Cs,w.type),ht&&(at?e.texStorage2D(i.TEXTURE_2D,1,tt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,tt,$.width,$.height,0,At,L,null));else if(w.isDataTexture)if(ft.length>0){at&&ht&&e.texStorage2D(i.TEXTURE_2D,$t,tt,ft[0].width,ft[0].height);for(let ot=0,Lt=ft.length;ot<Lt;ot++)Z=ft[ot],at?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,At,L,Z.data):e.texImage2D(i.TEXTURE_2D,ot,tt,Z.width,Z.height,0,At,L,Z.data);w.generateMipmaps=!1}else at?(ht&&e.texStorage2D(i.TEXTURE_2D,$t,tt,$.width,$.height),It&&Ve(w,$,At,L)):e.texImage2D(i.TEXTURE_2D,0,tt,$.width,$.height,0,At,L,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,tt,ft[0].width,ft[0].height,$.depth);for(let ot=0,Lt=ft.length;ot<Lt;ot++)if(Z=ft[ot],w.format!==Di)if(At!==null)if(at){if(It)if(w.layerUpdates.size>0){let Zt=su(Z.width,Z.height,w.format,w.type);for(let xt of w.layerUpdates){let _e=Z.data.subarray(xt*Zt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Zt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,Z.width,Z.height,1,At,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,At,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,tt,Z.width,Z.height,$.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,$.depth,At,L,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,tt,Z.width,Z.height,$.depth,0,At,L,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{at&&ht&&e.texStorage2D(i.TEXTURE_2D,$t,tt,ft[0].width,ft[0].height);for(let ot=0,Lt=ft.length;ot<Lt;ot++)Z=ft[ot],w.format!==Di?At!==null?at?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,At,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,tt,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z.width,Z.height,At,L,Z.data):e.texImage2D(i.TEXTURE_2D,ot,tt,Z.width,Z.height,0,At,L,Z.data)}else if(w.isDataArrayTexture)if(at){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,tt,$.width,$.height,$.depth),It)if(w.layerUpdates.size>0){let ot=su($.width,$.height,w.format,w.type);for(let Lt of w.layerUpdates){let Zt=$.data.subarray(Lt*ot/$.data.BYTES_PER_ELEMENT,(Lt+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,$.width,$.height,1,At,L,Zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,At,L,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,$.width,$.height,$.depth,0,At,L,$.data);else if(w.isData3DTexture)at?(ht&&e.texStorage3D(i.TEXTURE_3D,$t,tt,$.width,$.height,$.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,At,L,$.data)):e.texImage3D(i.TEXTURE_3D,0,tt,$.width,$.height,$.depth,0,At,L,$.data);else if(w.isFramebufferTexture){if(ht)if(at)e.texStorage2D(i.TEXTURE_2D,$t,tt,$.width,$.height);else{let ot=$.width,Lt=$.height;for(let Zt=0;Zt<$t;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,tt,ot,Lt,0,At,L,null),ot>>=1,Lt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),$.parentNode!==ot){ot.appendChild($),f.add(w),ot.onpaint=Lt=>{let Zt=Lt.changedElements;for(let xt of f)Zt.includes(xt.image)&&(xt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Zt=i.RGBA,xt=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Zt,xt,_e,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(at&&ht){let ot=Xt(ft[0]);e.texStorage2D(i.TEXTURE_2D,$t,tt,ot.width,ot.height)}for(let ot=0,Lt=ft.length;ot<Lt;ot++)Z=ft[ot],at?It&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,At,L,Z):e.texImage2D(i.TEXTURE_2D,ot,tt,At,L,Z);w.generateMipmaps=!1}else if(at){if(ht){let ot=Xt($);e.texStorage2D(i.TEXTURE_2D,$t,tt,ot.width,ot.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,L,$)}else e.texImage2D(i.TEXTURE_2D,0,tt,At,L,$);y(w)&&w.mipmapsAutoUpdate===!0&&v(rt),pt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pn(C,w,Q){if(w.image.length!==6)return;let rt=Ae(C,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Q);let ct=n.get(et);if(et.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+Q);let pt=le.getPrimaries(le.workingColorSpace),j=w.colorSpace===Bs?null:le.getPrimaries(w.colorSpace),$=w.colorSpace===Bs||pt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let At=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let xt=0;xt<6;xt++)!At&&!L?tt[xt]=b(w.image[xt],!0,s.maxCubemapSize):tt[xt]=L?w.image[xt].image:w.image[xt],tt[xt]=Nt(w,tt[xt]);let Z=tt[0],ft=r.convert(w.format,w.colorSpace),at=r.convert(w.type),ht=T(w.internalFormat,ft,at,w.normalized,w.colorSpace),It=w.isVideoTexture!==!0,$t=ct.__version===void 0||rt===!0,ot=et.dataReady,Lt=_(w,Z);jt(i.TEXTURE_CUBE_MAP,w);let Zt;if(w.isDepthTexture){if(ht=x(w.format===Cs,w.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,Z.width,Z.height,0,ft,at,null)}else if(At){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,Z.width,Z.height);for(let xt=0;xt<6;xt++){Zt=tt[xt].mipmaps;for(let _e=0;_e<Zt.length;_e++){let dn=Zt[_e];w.format!==Di?ft!==null?It?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,0,0,dn.width,dn.height,ft,dn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,ht,dn.width,dn.height,0,dn.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,0,0,dn.width,dn.height,ft,at,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e,ht,dn.width,dn.height,0,ft,at,dn.data)}}}else{if(Zt=w.mipmaps,It&&$t){Zt.length>0&&Lt++;let xt=Xt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(L){It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,tt[xt].width,tt[xt].height,ft,at,tt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,tt[xt].width,tt[xt].height,0,ft,at,tt[xt].data);for(let _e=0;_e<Zt.length;_e++){let js=Zt[_e].image[xt].image;It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,0,0,js.width,js.height,ft,at,js.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,ht,js.width,js.height,0,ft,at,js.data)}}else{It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ft,at,tt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,ft,at,tt[xt]);for(let _e=0;_e<Zt.length;_e++){let dn=Zt[_e];It?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,0,0,ft,at,dn.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,_e+1,ht,ft,at,dn.image[xt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ct.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Le(C,w,Q,rt,et,ct){let pt=r.convert(Q.format,Q.colorSpace),j=r.convert(Q.type),$=T(Q.internalFormat,pt,j,Q.normalized,Q.colorSpace),At=n.get(w),L=n.get(Q);if(L.__renderTarget=w,!At.__hasExternalTextures){let tt=Math.max(1,w.width>>ct),Z=Math.max(1,w.height>>ct);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,$,tt,Z,w.depth,0,pt,j,null):e.texImage2D(et,ct,$,tt,Z,0,pt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,L.__webglTexture,0,ve(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,L.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xi(C,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let rt=w.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ct=x(w.stencilBuffer,et),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),ct,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,C)}else{let rt=w.textures;for(let et=0;et<rt.length;et++){let ct=rt[et],pt=r.convert(ct.format,ct.colorSpace),j=r.convert(ct.type),$=T(ct.internalFormat,pt,j,ct.normalized,ct.colorSpace);ut(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),$,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(C,w,Q){let rt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let ct=rt?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),rt?gt(w.depthTexture,0):st(w.depthTexture,0);let pt=et.__webglTexture,j=ve(w),$=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,At=w.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ss)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,$,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,At,$,pt,0);else if(w.depthTexture.format===Cs)ut(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,$,pt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,At,$,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(C){let w=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=rt}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let rt=0;rt<6;rt++)Ye(w.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],C,0):Ye(w.__webglFramebuffer,C,0);else if(Q){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),xi(w.__webglDepthbuffer[rt],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),xi(w.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(C,w,Q){let rt=n.get(C);w!==void 0&&Le(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Rn(C)}function rn(C){let w=C.texture,Q=n.get(C),rt=n.get(w);C.addEventListener("dispose",k),I(C);let et=C.textures,ct=C.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,o.memory.textures++),ct){Q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){Q.__webglFramebuffer[j]=[];for(let $=0;$<w.mipmaps.length;$++)Q.__webglFramebuffer[j][$]=i.createFramebuffer()}else Q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)Q.__webglFramebuffer[j]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(pt)for(let j=0,$=et.length;j<$;j++){let At=n.get(et[j]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ut(C)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let $=et[j];Q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[j]);let At=r.convert($.format,$.colorSpace),L=r.convert($.type),tt=T($.internalFormat,At,L,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),Z=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),xi(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Le(Q.__webglFramebuffer[j][$],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Le(Q.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,$=et.length;j<$;j++){let At=et[j],L=n.get(At),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),jt(tt,At),Le(Q.__webglFramebuffer,C,At,i.COLOR_ATTACHMENT0+j,tt,0),y(At)&&v(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),jt(j,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)Le(Q.__webglFramebuffer[$],C,w,i.COLOR_ATTACHMENT0,j,$);else Le(Q.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,j,0);y(w)?v(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Rn(C)}function N(C){let w=C.textures;for(let Q=0,rt=w.length;Q<rt;Q++){let et=w[Q];if(y(et)&&et.mipmapsAutoUpdate===!0){let ct=E(C),pt=n.get(et).__webglTexture;e.bindTexture(ct,pt),v(ct),e.unbindTexture()}}}let Nn=[];function Ee(C){if(C.samples>0){if(ut(C)===!1){let w=C.textures,Q=C.width,rt=C.height,et=i.COLOR_BUFFER_BIT,ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(C),j=w.length>1;if(j)for(let At=0;At<w.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let At=0;At<w.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let L=n.get(w[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,Q,rt,0,0,Q,rt,et,i.NEAREST),c===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Nn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let At=0;At<w.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let L=n.get(w[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function on(C){let w=o.render.frame;A.get(C)!==w&&(A.set(C,w),C.update())}function Nt(C,w){let Q=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==Ia&&Q!==Bs&&(le.getTransfer(Q)===ye?(rt!==Di||et!==si)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Q)),w}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=it,this.setTexture2D=st,this.setTexture2DArray=lt,this.setTexture3D=_t,this.setTextureCube=gt,this.rebindTextures=$n,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ut,this.dispose=H}function Ub(i,t){function e(n,s=Bs){let r,o=le.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return i.BYTE;if(n===Gf)return i.SHORT;if(n===Wo)return i.UNSIGNED_SHORT;if(n===mh)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===Qf)return i.ALPHA;if(n===Wf)return i.RGB;if(n===Di)return i.RGBA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===ur)return i.RG;if(n===wh)return i.RG_INTEGER;if(n===bh)return i.RGBA_INTEGER;if(n===tl||n===el||n===nl||n===il)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===Mh||n===Sh||n===Th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eh||n===Ch||n===Bh||n===Ph||n===Rh||n===sl||n===Ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eh||n===Ch)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ph)return r.COMPRESSED_R11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sl)return r.COMPRESSED_RG11_EAC;if(n===Ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dh||n===Lh||n===zh||n===kh||n===Fh||n===Uh||n===Nh||n===Oh||n===Gh||n===Hh||n===Vh||n===Qh||n===Wh||n===Xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yh||n===qh||n===Jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yh)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Zh||n===rl||n===jh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:Nb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,f=null,h=null,u=null,d=null,g=typeof XRWebGLBinding<"u",m=new xu,p={},b=e.getContextAttributes(),y=null,v=null,E=[],T=[],x=new Ht,_=null,I=null,B=new Hn;B.viewport=new Me;let P=new Hn;P.viewport=new Me;let k=[B,P],U=new hh,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=E[J];return st===void 0&&(st=new zo,E[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=E[J];return st===void 0&&(st=new zo,E[J]=st),st.getGripSpace()},this.getHand=function(J){let st=E[J];return st===void 0&&(st=new zo,E[J]=st),st.getHandSpace()};function Y(J){let st=T.indexOf(J.inputSource);if(st===-1)return;let lt=E[st];lt!==void 0&&(lt.update(J.inputSource,J.frame,l||o),lt.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",nt);for(let J=0;J<E.length;J++){let st=T[J];st!==null&&(T[J]=null,E[J].disconnect(st))}R=null,H=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(y),u=null,h=null,f=null,s=null,v=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",nt),b.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,_t=null,gt=null;b.depth&&(gt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=b.stencil?Cs:Ss,_t=b.stencil?qr:qi);let Gt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new wi(h.textureWidth,h.textureHeight,{format:Di,type:si,depthTexture:new Ts(h.textureWidth,h.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new wi(u.framebufferWidth,u.framebufferHeight,{format:Di,type:si,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(J){for(let st=0;st<J.removed.length;st++){let lt=J.removed[st],_t=T.indexOf(lt);_t>=0&&(T[_t]=null,E[_t].disconnect(lt))}for(let st=0;st<J.added.length;st++){let lt=J.added[st],_t=T.indexOf(lt);if(_t===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=T.length){T.push(lt),_t=Gt;break}else if(T[Gt]===null){T[Gt]=lt,_t=Gt;break}if(_t===-1)break}let gt=E[_t];gt&&gt.connect(lt)}}function D(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,lt=J.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),U.near=P.near=B.near=st,U.far=P.far=B.far=lt,(R!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,H=U.far),U.layers.mask=J.layers.mask|6,B.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let _t=J.parent,gt=U.cameras;D(U,_t);for(let Gt=0;Gt<gt.length;Gt++)D(gt[Gt],_t);U.projectionMatrix.copy(B.projectionMatrix),U.projectionMatrixInverse.copy(B.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),G(J,U,_t)};function G(J,st,lt){lt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Io*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let q=null;function it(J,st){if(A=st.getViewerPose(l||o),d=st,A!==null){let lt=A.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let _t=!1;lt.length!==U.cameras.length&&(U.cameras.length=0,_t=!0);for(let Pt=0;Pt<lt.length;Pt++){let jt=lt[Pt],Ae=null;if(u!==null)Ae=u.getViewport(jt);else{let Ve=f.getViewSubImage(h,jt);Ae=Ve.viewport,Pt===0&&(t.setRenderTargetTextures(v,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(v))}let qt=k[Pt];qt===void 0&&(qt=new Hn,qt.layers.enable(Pt),qt.viewport=new Me,k[Pt]=qt),qt.matrix.fromArray(jt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(jt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Pt===0&&(U.matrix.copy(qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),_t===!0&&U.cameras.push(qt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Pt=f.getDepthInformation(lt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<lt.length;Pt++){let jt=lt[Pt].camera;if(jt){let Ae=p[jt];Ae||(Ae=new Wa,p[jt]=Ae);let qt=f.getCameraImage(jt);Ae.sourceTexture=qt}}}}for(let lt=0;lt<E.length;lt++){let _t=T[lt],gt=E[lt];_t!==null&&gt!==void 0&&gt.update(_t,st,l||o)}q&&q(J,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),d=null}let yt=new Nm;yt.setAnimationLoop(it),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},Gb=new Ft,Jm=new Wt;Jm.set(-1,0,0,0,1,0,0,0,1);function Hb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,y,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),A(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),d(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function A(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vb(i,t,e,n){let s={},r={};function o(b,y){let v=y.program;n.uniformBlockBinding(b,v,s[b.id])}function a(b,y){let v=s[b.id];v===void 0&&(d(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(b,E);let T=t.render.frame;r[b.id]!==T&&(l(b),r[b.id]=T)}function c(b){let y=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(b){let y=s[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,x=v.length;T<x;T++){let _=v[T];if(Array.isArray(_))for(let I=0,B=_.length;I<B;I++)A(_[I],T,I,E);else A(_,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(b,y,v,E){if(h(b,y,v,E)===!0){let T=b.__offset,x=b.value;if(Array.isArray(x)){let _=0;for(let I=0;I<x.length;I++){let B=x[I],P=g(B,!0);f(B,b.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function f(b,y,v){typeof b=="number"||typeof b=="boolean"?y[v]=b:b.isMatrix3?(y[v]=b.elements[0],y[v+1]=b.elements[1],y[v+2]=b.elements[2],y[v+3]=0,y[v+4]=b.elements[3],y[v+5]=b.elements[4],y[v+6]=b.elements[5],y[v+7]=0,y[v+8]=b.elements[6],y[v+9]=b.elements[7],y[v+10]=b.elements[8],y[v+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-v),v):b.toArray(y,v)}function h(b,y,v,E){let T=b.value,x=y+"_"+v;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let _=E[x],I=!1;for(let B=0;B<T.length;B++)u(T[B],_,B)===!0&&(I=!0);return I}return u(T,E,x)}function u(b,y,v){if(y[v]===void 0)return typeof b=="number"||typeof b=="boolean"?y[v]=b:ArrayBuffer.isView(b)?y[v]=b.slice():y[v]=b.clone(),!0;{let E=y[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function d(b){let y=b.uniforms,v=0,E=16;for(let x=0,_=y.length;x<_;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let B=0,P=I.length;B<P;B++){let k=I[B],U=Array.isArray(k.value)?k.value:[k.value],R=Array.isArray(y[x])||Array.isArray(k.value),H=v;for(let X=0,nt=U.length;X<nt;X++){let D=U[X],G=g(D,R),q=v%E,it=q%G.boundary,yt=q+it;v+=it,yt!==0&&E-yt<G.storage&&(v+=E-yt),X===0&&(H=v),v+=G.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((v-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let T=v%E;return T>0&&(v+=E-T),b.__size=v,b.__cache={},this}function g(b,y){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let y=b.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var Qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function Wb(){return os===null&&(os=new Uo(Qb,16,16,ur,Ji),os.name="DFG_LUT",os.minFilter=Vn,os.magFilter=Vn,os.wrapS=ns,os.wrapT=ns,os.generateMipmaps=!1,os.needsUpdate=!0),os}var nA=class{constructor(t={}){let{canvas:e=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=si}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=u,m=new Set([bh,wh,yh]),p=new Set([si,qi,Wo,qr,gh,xh]),b=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,P=!1,k=null,U=null,R=null,H=null;this._outputColorSpace=wn;let Y=0,X=0,nt=null,D=-1,G=null,q=new Me,it=new Me,yt=null,J=new Mt(0),st=0,lt=e.width,_t=e.height,gt=1,Gt=null,Be=null,Pt=new Me(0,0,lt,_t),jt=new Me(0,0,lt,_t),Ae=!1,qt=new ar,Ve=new qc,Te=!1,Pn=!1,Le=new Ft,xi=new O,Ye=new Me,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function rn(){return nt===null?gt:1}let N=n;function Nn(M,F){return e.getContext(M,F)}let Ee,ve,ut,on,Nt,Xt,C,w,Q,rt,et,ct,pt,j,$,At,L,tt,Z,ft,at,ht,It;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let F="webgl2";if(N=Nn(F,M),N===null)throw Nn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(M){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Qt("WebGLRenderer: "+M.message),M}function $t(){Ee=new nw(N),Ee.init(),at=new Ub(N,Ee),ve=new Wy(N,Ee,t,at),ut=new kb(N,Ee),ve.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),U=N.createFramebuffer(),R=N.createFramebuffer(),H=N.createFramebuffer(),on=new rw(N),Nt=new bb,Xt=new Fb(N,Ee,ut,Nt,ve,at,on),C=new ew(B),w=new a1(N),ht=new Vy(N,w),Q=new iw(N,w,on,ht),rt=new aw(N,Q,w,ht,on),tt=new ow(N,ve,Xt),$=new Xy(Nt),et=new wb(B,C,Ee,ve,ht,$),ct=new Hb(B,Nt),pt=new Mb,j=new Pb(Ee),L=new Hy(B,C,ut,rt,d,c),At=new zb(B,rt,ve),It=new Vb(N,on,ve,ut),Z=new Qy(N,Ee,on),ft=new sw(N,Ee,on),on.programs=et.programs,B.capabilities=ve,B.extensions=Ee,B.properties=Nt,B.renderLists=pt,B.shadowMap=At,B.state=ut,B.info=on}g!==si&&(I=new cw(g,e.width,e.height,a,s,r));let ot=new vu(B,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(M){M!==void 0&&(gt=M,this.setSize(lt,_t,!1))},this.getSize=function(M){return M.set(lt,_t)},this.setSize=function(M,F,K=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=M,_t=F,e.width=Math.floor(M*gt),e.height=Math.floor(F*gt),K===!0&&(e.style.width=M+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(lt*gt,_t*gt).floor()},this.setDrawingBufferSize=function(M,F,K){lt=M,_t=F,gt=K,e.width=Math.floor(M*K),e.height=Math.floor(F*K),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(g===si){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,F,K,V){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,F,K,V),ut.viewport(q.copy(Pt).multiplyScalar(rn()).round())},this.getScissor=function(M){return M.copy(jt)},this.setScissor=function(M,F,K,V){M.isVector4?jt.set(M.x,M.y,M.z,M.w):jt.set(M,F,K,V),ut.scissor(it.copy(jt).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(M){ut.setScissorTest(Ae=M)},this.setOpaqueSort=function(M){Gt=M},this.setTransparentSort=function(M){Be=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,K=!0){let V=0;if(M){let W=!1;if(nt!==null){let mt=nt.texture.format;W=m.has(mt)}if(W){let mt=nt.texture.type,Tt=p.has(mt),dt=L.getClearColor(),wt=L.getClearAlpha(),Rt=dt.r,Yt=dt.g,oe=dt.b;Tt?(b[0]=Rt,b[1]=Yt,b[2]=oe,b[3]=wt,N.clearBufferuiv(N.COLOR,0,b)):(y[0]=Rt,y[1]=Yt,y[2]=oe,y[3]=wt,N.clearBufferiv(N.COLOR,0,y))}else V|=N.COLOR_BUFFER_BIT}F&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),L.dispose(),pt.dispose(),j.dispose(),Xt.dispose(),Nt.dispose(),C.dispose(),rt.dispose(),Q.dispose(),ht.dispose(),It.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",kd),ot.removeEventListener("sessionend",Fd),Br.stop()};function Lt(M){M.preventDefault(),za("WebGLRenderer: Context Lost."),P=!0}function Zt(){za("WebGLRenderer: Context Restored."),P=!1;let M=on.autoReset,F=At.enabled,K=At.autoUpdate,V=At.needsUpdate,W=At.type;$t(),on.autoReset=M,At.enabled=F,At.autoUpdate=K,At.needsUpdate=V,At.type=W}function xt(M){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _e(M){let F=M.target;F.removeEventListener("dispose",_e),dn(F)}function dn(M){js(M),Nt.remove(M)}function js(M){let F=Nt.get(M).programs;F!==void 0&&(F.forEach(function(K){et.releaseProgram(K)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,K,V,W,mt){F===null&&(F=Rn);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=jg(M,F,K,V,W);ut.setMaterial(V,Tt);let wt=K.index,Rt=1;if(V.wireframe===!0){if(wt=Q.getWireframeAttribute(K),wt===void 0)return;Rt=2}let Yt=K.drawRange,oe=K.attributes.position,Et=Yt.start*Rt,ae=(Yt.start+Yt.count)*Rt;mt!==null&&(Et=Math.max(Et,mt.start*Rt),ae=Math.min(ae,(mt.start+mt.count)*Rt)),wt!==null?(Et=Math.max(Et,0),ae=Math.min(ae,wt.count)):oe!=null&&(Et=Math.max(Et,0),ae=Math.min(ae,oe.count));let je=ae-Et;if(je<0||je===1/0)return;ht.setup(W,V,dt,K,wt);let ze,Pe=Z;if(wt!==null&&(ze=w.get(wt),Pe=ft,Pe.setIndex(ze)),W.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*rn()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(W.isLine){let In=V.linewidth;In===void 0&&(In=1),ut.setLineWidth(In*rn()),W.isLineSegments?Pe.setMode(N.LINES):W.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else W.isPoints?Pe.setMode(N.POINTS):W.isSprite&&Pe.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let In=W._multiDrawStarts,Ct=W._multiDrawCounts,On=W._multiDrawCount,me=wt?w.get(wt).bytesPerElement:1,Pr=Nt.get(V).currentProgram.getUniforms();for(let Dn=0;Dn<On;Dn++)Pr.setValue(N,"_gl_DrawID",Dn),Pe.render(In[Dn]/me,Ct[Dn])}else if(W.isInstancedMesh)Pe.renderInstances(Et,je,W.count);else if(K.isInstancedBufferGeometry){let In=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,In);Pe.renderInstances(Et,je,Ct)}else Pe.render(Et,je)};function zd(M,F,K,V){k!==null&&M.isNodeMaterial&&k.setObject(V,M),Te===!0&&$.setState(M,K,!1),M.transparent===!0&&M.side===Ke&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,ga(M,F,V),M.side=fr,M.needsUpdate=!0,ga(M,F,V),M.side=Ke):ga(M,F,V)}this.compile=function(M,F,K=null){K===null&&(K=M),k!==null&&k.renderStart(M,F,K),T=j.get(K),T.init(F),_.push(T),K.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),M!==K&&M.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Pn=this.localClippingEnabled,Te=$.init(this.clippingPlanes,Pn),Te===!0&&$.setGlobalState(this.clippingPlanes,F),k!==null&&At.render(T.state.shadowsArray,K,F);let V=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let dt=mt[Tt];zd(dt,K,F,W),V.add(dt)}else zd(mt,K,F,W),V.add(mt)}),T=_.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(M,F,K=null){let V=this.compile(M,F,K);return new Promise(W=>{function mt(){if(V.forEach(function(Tt){let wt=Nt.get(Tt).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Tt)}),V.size===0){W(M);return}setTimeout(mt,10)}Ee.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let XA=null;function Kg(M){XA&&XA(M)}function kd(){Br.stop()}function Fd(){Br.start()}let Br=new Nm;Br.setAnimationLoop(Kg),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(M){XA=M,ot.setAnimationLoop(M),M===null?Br.stop():Br.start()},ot.addEventListener("sessionstart",kd),ot.addEventListener("sessionend",Fd),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(M,F);let K=ot.enabled===!0&&ot.isPresenting===!0,V=I!==null&&(nt===null||K)&&I.begin(B,nt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,F,nt),T=j.get(M,_.length),T.init(F),T.state.textureUnits=Xt.getTextureUnits(),_.push(T),Le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ve.setFromArrayCamera(F):qt.setFromProjectionMatrix(Le,Pi,F.reversedDepth),Pn=this.localClippingEnabled,Te=$.init(this.clippingPlanes,Pn),E=pt.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Tt=B.xr.getDepthSensingMesh();Tt!==null&&YA(Tt,F,-1/0,B.sortObjects)}YA(M,F,0,B.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),B.sortObjects===!0&&E.sort(Gt,Be),$n=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,$n&&L.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Te===!0&&$.beginShadows();let W=T.state.shadowsArray;if(At.render(W,M,F),Te===!0&&$.endShadows(),(V&&I.hasRenderPass())===!1){let Tt=E.opaque,dt=E.transmissive;if(T.setupLights(),F.isArrayCamera){let wt=F.cameras;if(dt.length>0)for(let Rt=0,Yt=wt.length;Rt<Yt;Rt++){let oe=wt[Rt];Nd(Tt,dt,M,oe)}$n&&L.render(M);for(let Rt=0,Yt=wt.length;Rt<Yt;Rt++){let oe=wt[Rt];Ud(E,M,oe,oe.viewport)}}else dt.length>0&&Nd(Tt,dt,M,F),$n&&L.render(M),Ud(E,M,F)}nt!==null&&X===0&&(Xt.updateMultisampleRenderTarget(nt),Xt.updateRenderTargetMipmap(nt)),V&&I.end(B),M.isScene===!0&&M.onAfterRender(B,M,F),ht.resetDefaultState(),D=-1,G=null,_.pop(),_.length>0?(T=_[_.length-1],Xt.setTextureUnits(T.state.textureUnits),Te===!0&&$.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,k!==null&&k.renderEnd()};function YA(M,F,K,V){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Tt=F.isArrayCamera?Ve:qt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){V&&Ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Le);let dt=rt.update(M),wt=M.material;wt.visible&&E.push(M,dt,wt,K,Ye.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=F.isArrayCamera?Ve:qt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let dt=rt.update(M),wt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ye.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ye.copy(dt.boundingSphere.center)),Ye.applyMatrix4(M.matrixWorld).applyMatrix4(Le)),Array.isArray(wt)){let Rt=dt.groups;for(let Yt=0,oe=Rt.length;Yt<oe;Yt++){let Et=Rt[Yt],ae=wt[Et.materialIndex];ae&&ae.visible&&E.push(M,dt,ae,K,Ye.z,Et,F)}}else wt.visible&&E.push(M,dt,wt,K,Ye.z,null,F)}}}let mt=M.children;for(let Tt=0,dt=mt.length;Tt<dt;Tt++)YA(mt[Tt],F,K,V)}function Ud(M,F,K,V){let{opaque:W,transmissive:mt,transparent:Tt}=M;T.setupLightsView(K),Te===!0&&$.setGlobalState(B.clippingPlanes,K),V&&ut.viewport(q.copy(V)),W.length>0&&rc(W,F,K),mt.length>0&&rc(mt,F,K),Tt.length>0&&rc(Tt,F,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Nd(M,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Et=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new wi(1,1,{generateMipmaps:!0,type:Et?Ji:si,minFilter:Yi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let mt=T.state.transmissionRenderTarget[V.id],Tt=V.viewport||q;mt.setSize(Tt.z*B.transmissionResolutionScale,Tt.w*B.transmissionResolutionScale);let dt=B.getRenderTarget(),wt=B.getActiveCubeFace(),Rt=B.getActiveMipmapLevel();B.setRenderTarget(mt),B.getClearColor(J),st=B.getClearAlpha(),st<1&&B.setClearColor(16777215,.5),B.clear(),$n&&L.render(K);let Yt=B.toneMapping;B.toneMapping=rs;let oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Te===!0&&$.setGlobalState(B.clippingPlanes,V),rc(M,K,V),Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ae=0,je=F.length;ae<je;ae++){let ze=F[ae],{object:Pe,geometry:In,material:Ct,group:On}=ze;if(Ct.side===Ke&&Pe.layers.test(V.layers)){let me=Ct.side;Ct.side=tn,Ct.needsUpdate=!0,Od(Pe,K,V,In,Ct,On),Ct.side=me,Ct.needsUpdate=!0,Et=!0}}Et===!0&&(Xt.updateMultisampleRenderTarget(mt),Xt.updateRenderTargetMipmap(mt))}B.setRenderTarget(dt,wt,Rt),B.setClearColor(J,st),oe!==void 0&&(V.viewport=oe),B.toneMapping=Yt}function rc(M,F,K){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,mt=M.length;W<mt;W++){let Tt=M[W],{object:dt,geometry:wt,group:Rt}=Tt,Yt=Tt.material;Yt.allowOverride===!0&&V!==null&&(Yt=V),dt.layers.test(K.layers)&&Od(dt,F,K,wt,Yt,Rt)}}function Od(M,F,K,V,W,mt){k!==null&&W.isNodeMaterial&&k.setObject(M,W),M.onBeforeRender(B,F,K,V,W,mt),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(B,F,K,V,M,mt),W.transparent===!0&&W.side===Ke&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,B.renderBufferDirect(K,F,V,W,M,mt),W.side=fr,W.needsUpdate=!0,B.renderBufferDirect(K,F,V,W,M,mt),W.side=Ke):B.renderBufferDirect(K,F,V,W,M,mt),M.onAfterRender(B,F,K,V,W,mt)}function Gd(M){let F=0;for(let K of M)K.texture!==null&&F++;return F}function ga(M,F,K){F.isScene!==!0&&(F=Rn);let V=Nt.get(M),W=T.state.lights,mt=T.state.shadowsArray,Tt=W.state.version,dt=et.getParameters(M,W.state,mt,F,K,T.state.lightProbeGridArray),wt=et.getProgramCacheKey(dt),Rt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Yt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=C.get(M.envMap||V.environment,Yt),V.envMapRotation=V.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",_e),Rt=new Map,V.programs=Rt,V.programVariants=new Map);let oe=Rt.get(wt);if(oe!==void 0){if(V.currentProgram===oe&&V.lightsStateVersion===Tt)return Vd(M,dt),oe}else dt.uniforms=et.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,K,dt),M.onBeforeCompile(dt,B),oe=et.acquireProgram(dt,wt),Rt.set(wt,oe),V.uniforms=dt.uniforms;let Et=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=$.uniform),Vd(M,dt),V.needsLights=tx(M),V.lightsStateVersion=Tt,V.needsLights&&(Et.ambientLightColor.value=W.state.ambient,Et.lightProbe.value=W.state.probe,Et.sunLights.value=W.state.sun,Et.sunLightShadows.value=W.state.sunShadow,Et.directionalLights.value=W.state.directional,Et.directionalLightShadows.value=W.state.directionalShadow,Et.spotLights.value=W.state.spot,Et.spotLightShadows.value=W.state.spotShadow,Et.rectAreaLights.value=W.state.rectArea,Et.ltc_1.value=W.state.rectAreaLTC1,Et.ltc_2.value=W.state.rectAreaLTC2,Et.pointLights.value=W.state.point,Et.pointLightShadows.value=W.state.pointShadow,Et.hemisphereLights.value=W.state.hemi,Et.sunShadowMatrix.value=W.state.sunShadowMatrix,Et.sunShadowCascade.value=W.state.sunShadowCascade,Et.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Et.spotLightMatrix.value=W.state.spotLightMatrix,Et.spotLightMap.value=W.state.spotLightMap,Et.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Gd(T.state.lightProbeGridArray),V.currentProgram=oe,V.uniformsList=null,oe}function Zg(M,F,K,V,W){let mt=Nt.get(M),Tt=mt.currentProgram.id+","+V+","+W,dt=mt.programVariants.get(Tt);return dt===void 0?(dt=ga(M,F,K),mt.programVariants.set(Tt,dt)):(mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=W),dt}function Hd(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Xo.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Vd(M,F){let K=Nt.get(M);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function jg(M,F,K,V,W){F.isScene!==!0&&(F=Rn),Xt.resetTextureUnits();let mt=F.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,dt=nt===null?B.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:le.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Rt=C.get(V.envMap||Tt,wt),Yt=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,oe=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,je=!!K.morphAttributes.color,ze=rs;V.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ze=B.toneMapping);let Pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,In=Pe!==void 0?Pe.length:0,Ct=Nt.get(V),On=T.state.lights;if(Te===!0&&(Pn===!0||M!==G)){let Qe=M===G&&V.id===D;$.setState(V,M,Qe)}let me=!1,Pr=!1;V.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==On.state.version||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==Rt||V.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==oe||Ct.morphTargets!==Et||Ct.morphNormals!==ae||Ct.morphColors!==je||Ct.morphTargetsCount!==In||Ct.numLightProbeGrids!==Gd(T.state.lightProbeGridArray)?me=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==ze)&&(Pr=!0):(me=!0,Ct.__version=V.version);let Dn=Ct.currentProgram;(me===!0||Pr===!0)&&(Dn=Pr===!0?Zg(V,F,W,dt,ze):ga(V,F,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Dn,Ct));let oc=!1,$s=!1,Rr=!1,fe=Dn.getUniforms(),yn=Ct.uniforms;if(ut.useProgram(Dn.program)&&(oc=!0,$s=!0,Rr=!0),V.id!==D&&(D=V.id,$s=!0),oc||G!==M){ut.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),fe.setValue(N,"projectionMatrix",M.projectionMatrix),fe.setValue(N,"viewMatrix",M.matrixWorldInverse);let pn=fe.map.cameraPosition;pn!==void 0&&pn.setValue(N,xi.setFromMatrixPosition(M.matrixWorld)),ve.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),G!==M&&(G=M,$s=!0,Rr=!0)}if(Ct.needsLights&&(On.state.sunShadowMap.length>0&&fe.setValue(N,"sunShadowMap",On.state.sunShadowMap,Xt),On.state.directionalShadowMap.length>0&&fe.setValue(N,"directionalShadowMap",On.state.directionalShadowMap,Xt),On.state.spotShadowMap.length>0&&fe.setValue(N,"spotShadowMap",On.state.spotShadowMap,Xt),On.state.pointShadowMap.length>0&&fe.setValue(N,"pointShadowMap",On.state.pointShadowMap,Xt)),W.isSkinnedMesh){fe.setOptional(N,W,"bindMatrix"),fe.setOptional(N,W,"bindMatrixInverse");let Qe=W.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),fe.setValue(N,"boneTexture",Qe.boneTexture,Xt))}W.isBatchedMesh&&(fe.setOptional(N,W,"batchingTexture"),fe.setValue(N,"batchingTexture",W._matricesTexture,Xt),fe.setOptional(N,W,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",W._indirectTexture,Xt),fe.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",W._colorsTexture,Xt));let Oi=K.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&tt.update(W,K,Dn),($s||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,fe.setValue(N,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(yn.envMapIntensity.value=F.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Wb()),$s){if(fe.setValue(N,"toneMappingExposure",B.toneMappingExposure),Ct.needsLights&&$g(yn,Rr),mt&&V.fog===!0&&ct.refreshFogUniforms(yn,mt),ct.refreshMaterialUniforms(yn,V,gt,_t,T.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Qe=v,pn=0;for(let gs of T.state.lightProbeGridArray)gs.texture!==null&&(Qe.textures[pn]=gs.texture,Qe.min[pn]=gs.boundingBox.min,Qe.max[pn]=gs.boundingBox.max,Qe.resolution[pn]=gs.resolution,pn++);for(let gs in Qe)Qe[gs].length=pn;yn.probesSH.value=Qe.textures,yn.probesMin.value=Qe.min,yn.probesMax.value=Qe.max,yn.probesResolution.value=Qe.resolution}Xo.upload(N,Hd(Ct),yn,Xt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xo.upload(N,Hd(Ct),yn,Xt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(N,"center",W.center),fe.setValue(N,"modelViewMatrix",W.modelViewMatrix),fe.setValue(N,"normalMatrix",W.normalMatrix),fe.setValue(N,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Qe=V.uniformsGroups;for(let pn=0,gs=Qe.length;pn<gs;pn++){let Wd=Qe[pn];It.update(Wd,Dn),It.bind(Wd,Dn)}}return Dn}function $g(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function tx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(M,F,K){let V=Nt.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Nt.get(M.texture).__webglTexture=F,Nt.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let K=Nt.get(M);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,K=0){nt=M,Y=F,X=K;let V=null,W=!1,mt=!1;if(M){let dt=Nt.get(M);if(dt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(N.FRAMEBUFFER,dt.__webglFramebuffer),q.copy(M.viewport),it.copy(M.scissor),yt=M.scissorTest,ut.viewport(q),ut.scissor(it),ut.setScissorTest(yt),D=-1;return}else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(M);else if(dt.__hasExternalTextures)Xt.rebindTextures(M,Nt.get(M.texture).__webglTexture,Nt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Yt=M.depthTexture;if(dt.__boundDepthTexture!==Yt){if(Yt!==null&&Nt.has(Yt)&&(M.width!==Yt.image.width||M.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Rt=Nt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?V=Rt[F][K]:V=Rt[F],W=!0):M.samples>0&&Xt.useMultisampledRTT(M)===!1?V=Nt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?V=Rt[K]:V=Rt,q.copy(M.viewport),it.copy(M.scissor),yt=M.scissorTest}else q.copy(Pt).multiplyScalar(gt).floor(),it.copy(jt).multiplyScalar(gt).floor(),yt=Ae;if(K!==0&&(V=U),ut.bindFramebuffer(N.FRAMEBUFFER,V)&&ut.drawBuffers(M,V),ut.viewport(q),ut.scissor(it),ut.setScissorTest(yt),W){let dt=Nt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,K)}else if(mt){let dt=F;for(let wt=0;wt<M.textures.length;wt++){let Rt=Nt.get(M.textures[wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,K,dt)}}else if(M!==null&&K!==0){let dt=Nt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,K)}D=-1};function Qd(M){let F=Nt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=ve.textureFormatReadable(M.format),F.__typeReadable=ve.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,K,V,W,mt,Tt,dt=0){if(!(M&&M.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt],Array.isArray(wt)&&(wt=wt[0])),wt){ut.bindFramebuffer(N.FRAMEBUFFER,wt);try{let Rt=M.textures[dt],Yt=Rt.format,oe=Rt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let Et=Qd(Rt);if(Et.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-V&&K>=0&&K<=M.height-W&&N.readPixels(F,K,V,W,at.convert(Yt),at.convert(oe),mt)}finally{let Rt=nt!==null?Nt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,F,K,V,W,mt,Tt,dt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(wt=wt[Tt],Array.isArray(wt)&&(wt=wt[0])),wt)if(F>=0&&F<=M.width-V&&K>=0&&K<=M.height-W){ut.bindFramebuffer(N.FRAMEBUFFER,wt);let Rt=M.textures[dt],Yt=Rt.format,oe=Rt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+dt);let Et=Qd(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(F,K,V,W,at.convert(Yt),at.convert(oe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let je=nt!==null?Nt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,je);let ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Am(N,ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ae),N.deleteSync(ze),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,K=0){let V=Math.pow(2,-K),W=Math.floor(M.image.width*V),mt=Math.floor(M.image.height*V),Tt=F!==null?F.x:0,dt=F!==null?F.y:0;Xt.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Tt,dt,W,mt),ut.unbindTexture()},this.copyTextureToTexture=function(M,F,K=null,V=null,W=0,mt=0){let Tt,dt,wt,Rt,Yt,oe,Et,ae,je,ze=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(K!==null)Tt=K.max.x-K.min.x,dt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Rt=K.min.x,Yt=K.min.y,oe=K.isBox3?K.min.z:0;else{let fe=Math.pow(2,-W);Tt=Math.floor(ze.width*fe),dt=Math.floor(ze.height*fe),M.isDataArrayTexture?wt=ze.depth:M.isData3DTexture?wt=Math.floor(ze.depth*fe):wt=1,Rt=0,Yt=0,oe=0}V!==null?(Et=V.x,ae=V.y,je=V.z):(Et=0,ae=0,je=0);let Pe=at.convert(F.format),In=at.convert(F.type),Ct;F.isData3DTexture?(Xt.setTexture3D(F,0),Ct=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xt.setTexture2DArray(F,0),Ct=N.TEXTURE_2D_ARRAY):(Xt.setTexture2D(F,0),Ct=N.TEXTURE_2D),ut.activeTexture(N.TEXTURE0),ut.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let On=ut.getParameter(N.UNPACK_ROW_LENGTH),me=ut.getParameter(N.UNPACK_IMAGE_HEIGHT),Pr=ut.getParameter(N.UNPACK_SKIP_PIXELS),Dn=ut.getParameter(N.UNPACK_SKIP_ROWS),oc=ut.getParameter(N.UNPACK_SKIP_IMAGES);ut.pixelStorei(N.UNPACK_ROW_LENGTH,ze.width),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze.height),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Rt),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);let $s=M.isDataArrayTexture||M.isData3DTexture,Rr=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let fe=Nt.get(M),yn=Nt.get(F),Oi=Nt.get(fe.__renderTarget),Qe=Nt.get(yn.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let pn=0;pn<wt;pn++)$s&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(M).__webglTexture,W,oe+pn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,mt,je+pn)),N.blitFramebuffer(Rt,Yt,Rt+Tt,Yt+dt,Et,ae,Et+Tt,ae+dt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Nt.has(M)){let fe=Nt.get(M),yn=Nt.get(F);ut.bindFramebuffer(N.READ_FRAMEBUFFER,R),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let Oi=0;Oi<wt;Oi++)$s?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fe.__webglTexture,W,oe+Oi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,W),Rr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,mt,je+Oi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,mt),W!==0?N.blitFramebuffer(Rt,Yt,Rt+Tt,Yt+dt,Et,ae,Et+Tt,ae+dt,N.COLOR_BUFFER_BIT,N.NEAREST):Rr?N.copyTexSubImage3D(Ct,mt,Et,ae,je+Oi,Rt,Yt,Tt,dt):N.copyTexSubImage2D(Ct,mt,Et,ae,Rt,Yt,Tt,dt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rr?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Ct,mt,Et,ae,je,Tt,dt,wt,Pe,In,ze.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,mt,Et,ae,je,Tt,dt,wt,Pe,ze.data):N.texSubImage3D(Ct,mt,Et,ae,je,Tt,dt,wt,Pe,In,ze):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,Et,ae,Tt,dt,Pe,In,ze.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,Et,ae,ze.width,ze.height,Pe,ze.data):N.texSubImage2D(N.TEXTURE_2D,mt,Et,ae,Tt,dt,Pe,In,ze);ut.pixelStorei(N.UNPACK_ROW_LENGTH,On),ut.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),ut.pixelStorei(N.UNPACK_SKIP_PIXELS,Pr),ut.pixelStorei(N.UNPACK_SKIP_ROWS,Dn),ut.pixelStorei(N.UNPACK_SKIP_IMAGES,oc),mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Ct),ut.unbindTexture()},this.initRenderTarget=function(M){Nt.get(M).__webglFramebuffer===void 0&&Xt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xt.setTextureCube(M,0):M.isData3DTexture?Xt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xt.setTexture2DArray(M,0):Xt.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){Y=0,X=0,nt=null,ut.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Is={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Wn=O,ls=qe,Yb=ei,S={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},An=.085,Mu=Is.names,Ge=Mu.map(i=>new Wn(...Is.bones[i])),Qn=i=>Mu.indexOf(i),yu=new Wn(1,0,0),Km=new Wn(0,1,0),fl=new Wn(0,0,1),dr=35*Math.PI/180,_n={th:Ge[Qn("thighL")].distanceTo(Ge[Qn("shinL")]),sh:Ge[Qn("shinL")].distanceTo(Ge[Qn("footL")]),ua:Ge[Qn("armL")].distanceTo(Ge[Qn("foreL")]),fa:Ge[Qn("foreL")].distanceTo(Ge[Qn("handL")])},Ds=new Wn,ul=new Wn,qb=new Wn,rA=new Wn,wu=new Wn,Ls=new ls,dl=new ls,oA=new ls,aA=new Yb,Zm=new Ft;function lA(i,t,e){rA.copy(t).negate(),wu.crossVectors(rA,e).normalize();let n=qb.crossVectors(wu,rA).normalize();return Zm.makeBasis(wu,rA,n),i.setFromRotationMatrix(Zm)}var Ki=()=>{let i=new Float32Array(S.N);return i[S.L]=.095,i[S.R]=-.095,i[S.L+1]=i[S.R+1]=An,i};function fA(){return Mu.map((i,t)=>{let e=new Or;return e.name=i,e.position.copy(Ge[t]),e})}var jm=()=>Ge.map(i=>new Ft().makeTranslation(-i.x,-i.y,-i.z)),pl=new ls,pr=new ls,bu=new ls,_u=new ls,Jo=new Wn,cA=new Wn,mr=new Wn,hA=new ls,Li=new Wn,zs=new Wn;function uA(i,t){pl.setFromEuler(aA.set(t[S.ppitch],t[S.pyaw],t[S.proll],"YXZ")),pr.setFromEuler(aA.set(t[S.cpitch],t[S.cyaw],t[S.croll],"YXZ")),bu.slerpQuaternions(pl,pr,.5);let e=i[0];e.position.copy(Ge[0]).add(Ds.set(t[S.px],t[S.py],t[S.pz])),e.quaternion.copy(pl);let n=i[1];n.position.copy(Ge[1]).sub(Ge[0]).applyQuaternion(pl).add(e.position),n.quaternion.copy(bu);let s=i[2];s.position.copy(Ge[2]).sub(Ge[1]).applyQuaternion(bu).add(n.position),s.quaternion.copy(pr),_u.setFromEuler(aA.set(t[S.hpitch],t[S.hyaw],0,"YXZ"));let r=i[3];r.position.copy(Ge[3]).sub(Ge[2]).applyQuaternion(pr).add(s.position),r.quaternion.slerpQuaternions(pr,_u,.45);let o=i[4];o.position.copy(Ge[4]).sub(Ge[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(_u);for(let a=0;a<2;a++){let c=a?-1:1,l=a?S.R:S.L,A=a?"R":"L",f=a?AA.R:AA.L;Jo.copy(Ge[f]).sub(Ge[0]).applyQuaternion(pl).add(e.position),mr.set(t[l],t[l+1],t[l+2]),Li.subVectors(mr,Jo);let h=Li.length(),u=(_n.th+_n.sh)*.9995;h>u&&(Li.multiplyScalar(u/h),mr.copy(Jo).add(Li),h=u),Li.divideScalar(h);let d=c*t[l+6];zs.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(Ls.setFromAxisAngle(Km,t[S.pyaw]*.6)),zs.addScaledVector(Li,-zs.dot(Li)),zs.lengthSq()<.02&&zs.set(0,Li.z>0?1:-1,0).addScaledVector(Li,-Li.y*(Li.z>0?1:-1)),zs.normalize();let g=(_n.th*_n.th+h*h-_n.sh*_n.sh)/(2*h),m=Math.sqrt(Math.max(0,_n.th*_n.th-g*g));cA.copy(Jo).addScaledVector(Li,g).addScaledVector(zs,m);let p=i[f],b=i[f+1],y=i[f+2],v=i[f+3];p.position.copy(Jo),lA(p.quaternion,Ds.subVectors(cA,Jo).normalize(),zs),b.position.copy(cA),lA(b.quaternion,Ds.subVectors(mr,cA).normalize(),zs),hA.setFromEuler(aA.set(t[l+3],c*t[l+4],c*t[l+5],"YXZ")),y.position.copy(mr),y.quaternion.copy(hA),v.position.copy(Ge[f+3]).sub(Ge[f+2]).applyQuaternion(hA).add(mr);let E=mr.y<.24&&t[l+3]>0?Math.min(t[l+3],.75)*al.smoothstep(.26-mr.y,0,.08):0;v.quaternion.copy(hA).multiply(Ls.setFromAxisAngle(yu,-E));let T=a?S.AR:S.AL,x=a?AA.AR:AA.AL,_=i[x],I=i[x+1],B=i[x+2];_.position.copy(Ge[x]).sub(Ge[2]).applyQuaternion(pr).add(s.position),dl.setFromAxisAngle(fl,c*t[T+1]).multiply(Ls.setFromAxisAngle(yu,-t[T])).multiply(Ls.setFromAxisAngle(Km,-c*t[T+2])),oA.copy(pr).multiply(dl);let P=Ls.setFromAxisAngle(fl,-c*dr);if(_.quaternion.copy(oA).multiply(P),Ds.set(0,-_n.ua,0).applyQuaternion(oA).add(_.position),I.position.copy(Ds),dl.copy(oA).multiply(Ls.setFromAxisAngle(yu,-t[T+3])),I.quaternion.copy(dl).multiply(Ls.setFromAxisAngle(fl,-c*dr)),B.position.set(0,-_n.fa,0).applyQuaternion(dl).add(I.position),B.quaternion.copy(I.quaternion),t[S.hold]>.001){let k=t[S.hold];ul.set(t[S.hx]+c*t[S.spread],t[S.hy],t[S.hz]).sub(_.position);let U=ul.length(),R=(_n.ua+_n.fa)*.995;U>R&&(ul.multiplyScalar(R/U),U=R);let H=ul.clone().divideScalar(U),Y=new Wn(c*.75,-.55,-.35).applyQuaternion(pr);Y.addScaledVector(H,-Y.dot(H)).normalize();let X=(_n.ua**2+U*U-_n.fa**2)/(2*U),nt=Math.sqrt(Math.max(0,_n.ua**2-X*X)),D=_.position.clone().addScaledVector(H,X).addScaledVector(Y,nt),G=_.position.clone().add(ul),q=Y.clone().negate(),it=lA(new ls,D.clone().sub(_.position).normalize(),q).multiply(Ls.setFromAxisAngle(fl,-c*dr)),yt=lA(new ls,G.clone().sub(D).normalize(),q).multiply(Ls.setFromAxisAngle(fl,-c*dr));_.quaternion.slerp(it,k),Ds.set(c*Math.sin(dr),-Math.cos(dr),0).applyQuaternion(_.quaternion),I.position.copy(_.position).addScaledVector(Ds,_n.ua),I.quaternion.slerp(yt,k),Ds.set(c*Math.sin(dr),-Math.cos(dr),0).applyQuaternion(I.quaternion),B.position.copy(I.position).addScaledVector(Ds,_n.fa),B.quaternion.copy(I.quaternion)}}}var AA={L:Qn("thighL"),R:Qn("thighR"),AL:Qn("armL"),AR:Qn("armR")},N3=Qn("head"),O3=Qn("handL"),G3=Qn("handR");var{sin:ri,cos:Tu,abs:Eu,min:Cu,max:dA,PI:Mi,exp:Q3,sign:W3,hypot:X3,atan2:Y3}=Math,Ko=Mi*2,ks=i=>Cu(1,dA(0,i)),kt=(i,t,e)=>(e=ks((e-i)/(t-i)),e*e*(3-2*e)),Bt=(i,t,e)=>i+(t-i)*e,Su=Mi/180,Bu=(i,t)=>{let e=(t-i)%Ko;return e>Mi&&(e-=Ko),e<-Mi&&(e+=Ko),e},gr=(i,t,e,n)=>{for(let s=0;s<S.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function pe(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],c=o-s,l=(t-s)/c,A=n?(a-i[n-1][1])/(o-i[n-1][0])*c:0,f=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(A+l*(-3*r+3*a-2*A-f+l*(2*r-2*a+A+f)))}function Xn(i,t,e=0,n=0){let s=ri(t*2.1+e*3);i.set(Ki());let r=.03+n*.05;i[S.py]=-.035-n*.13+s*.004,i[S.px]=ri(t*.9+e)*.012,i[S.cpitch]=.05+n*.42+s*.012,i[S.ppitch]=n*.22,i[S.hpitch]=-n*.05,i[S.pz]=-n*.05;for(let[o,a]of[[S.L,1],[S.R,-1]])i[o]=a*(.105+r),i[o+1]=An,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[S.AL,S.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var $m=[0,0],Zi={y:0,d:0,t:0};function Jb(i,t,e,n,s){if(i<t){let r=i/t;Zi.d=Bt(e,-e,r);let o=kt(.62,1,r);Zi.y=An+o*(.055+.045*s),Zi.t=o*(.75+.25*s)-kt(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;Zi.d=Bt(-e,e*(1+.12*s*(1-r)),o);let a=ri(Mi*Cu(1,r*1.18))*(1-r*.35);Zi.y=An+.1*(1-kt(0,.25,r))*1+n*a,Zi.t=Bt(1,-.28,kt(.1,.75,r))+s*.55*a*(1-r)}}function Pu(i,t,e,n,s,r={}){let o=kt(1.2,5.2,t),a=.42+.17*t,c=Bt(.6,.36,kt(.5,5,t)),l=a*c,A=Bt(.07,.36,o);i.set(Ki());let f=Tu(Ko*2*s),h=r.low||0,u=0;for(let[g,m]of[[S.L,1],[S.R,-1]]){let p=(s+u++*.5)%1;Jb(p,c,l,A,o);let b=Bt(.095,.052,o)+Eu(e)*.05;i[g]=m*b+e*Zi.d,i[g+2]=n*Zi.d+.02*o,i[g+1]=Zi.y,i[g+3]=Zi.t*n,i[g+4]=.1,i[g+6]=.06,$m[u-1]=Zi.d/l}let d=$m[0];i[S.py]=-.04-.035*o+.024*o*-f*-1+.008*f-h*.08,i[S.pz]=-.02*o,i[S.pyaw]=-d*.17*o*n,i[S.ppitch]=.1*o,i[S.proll]=.05*o*ri(Ko*s+.6),i[S.cpitch]=Bt(.05,.27,o)*dA(.25,n)+h*.25,i[S.cyaw]=d*.24*(.3+.7*o)*n,i[S.croll]=-i[S.proll]*.7,i[S.hpitch]=.02,i[S.hyaw]=0;for(let[g,m]of[[S.AL,-1],[S.AR,1]]){let p=m*d;i[g]=.12*o+p*Bt(.28,.92,o),i[g+1]=Bt(.14,.2,o)+(p<0?.1*o:0),i[g+3]=Bt(.35,1.55,o)+(p>0?.25*o:-.15*o),i[g+2]=.35*o+(p>0?.35*o:0)}return i}var Ru=i=>i/(2*(.42+.17*i)),Zo={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},ml={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function Kb(i,t,e){let n=Zo[t.style],s=t.foot,r=s>0?S.L:S.R,o=s>0?S.R:S.L,a=s>0?S.AR:S.AL,c=s>0?S.AL:S.AR,l=e/n,A=t.pow??.8,f=ri(t.dir),h=Tu(t.dir),u=h,d=-f,g=(H,Y)=>[t.bx+f*H+u*Y,t.bz+h*H+d*Y],m=t.style,p=m==="curl"?1:m==="pass"?1.25:0,b=g(-.03,-s*.21);i[o]=b[0],i[o+2]=b[1]-(t.slip||0),i[o+1]=An+.05*(1-kt(.1,.5,l))+(l>1.5?.05*kt(1.5,2,l)*A:0),i[o+3]=-.18*(1-kt(.2,.55,l))+.5*kt(1.35,2,l)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let y,v,E,T,x,_=0;m==="pass"?(y=pe([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),v=pe([[0,s*.06],[1,0],[2.9,s*.1]],l),E=pe([[0,An],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,An]],l),T=-.12,x=kt(.2,.8,l)*(1-kt(1.8,2.8,l))*78*Su):m==="curl"?(y=pe([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),v=pe([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),E=pe([[0,An],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,An]],l),T=pe([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),x=kt(.3,.9,l)*(1-kt(1.3,2.4,l))*52*Su,_=-.18*kt(.6,1,l)*(1-kt(1.3,2,l))):m==="chip"?(y=pe([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),v=0,E=pe([[0,An],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,An]],l),T=pe([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),x=.12):(y=pe([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),v=pe([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),E=pe([[0,An],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,An]],l),T=pe([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),x=kt(.4,.9,l)*(1-kt(1.2,2,l))*.24);let I=g(y,v);i[r]=I[0],i[r+2]=I[1],i[r+1]=dA(An*.8,E),i[r+3]=T,i[r+4]=x+s*t.dir,i[r+5]=_,i[r+6]=x*.62+.12*kt(.2,.6,l)*(1-kt(.9,1.2,l));let B=m==="pass"?.45:m==="chip"?.6:1,P=pe([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*B;i[S.pyaw]=t.dir*.8-s*-1*P*-1,i[S.cyaw]=t.dir*.7+s*pe([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*B*1;let k=b[0]*.62,U=b[1]*.55;i[S.px]=Bt(i[S.px],k,kt(0,.6,l)*(1-kt(2,3,l))),i[S.pz]=Bt(i[S.pz],U-.13*kt(.1,.6,l)*B+.12*kt(1,1.7,l)*B,kt(0,.6,l)*(1-kt(2.2,3,l))),i[S.py]=-.075-.03*kt(0,.7,l)*(1-kt(1,1.6,l))+.03*kt(1.1,1.8,l)*(1-kt(2,2.8,l))*A,i[S.ppitch]=pe([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*B],[3,.03]],l),i[S.proll]=s*pe([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*B*(m==="curl"?1.35:1),i[S.cpitch]=pe([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(t.h>.5?.4:1)-(t.h>.5?.1*kt(.6,1.2,l):0),i[S.croll]=s*pe([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*B*(m==="curl"?1.5:1),i[S.hyaw]=t.dir*.5*kt(1.2,1.9,l),i[S.hpitch]=.42*kt(.1,.5,l)*(1-kt(1.25,1.7,l));let R=B;return i[a]=pe([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[a+1]=pe([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*R+(1-R)*.4,i[a+3]=pe([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[a+2]=0,i[c]=pe([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*R,i[c+1]=pe([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*R,i[c+3]=.55,i[c+2]=0,i}var t0=.34;function Iu(i,t,e){let n=t.dir<0?-1:1,s=Eu(t.dir),r=kt(0,.16,e),o=kt(.12,.36,e),a=kt(.42,.66,e),c=kt(1.25,1.8,e),l=s*(72+14*a)*Su*o*(1-c);Xn(i,e,0,.9*(1-c));let A=t.high*.62*ri(Mi*ks((e-.12)/.62))*s+(1-s)*t.high*.35*ri(Mi*ks((e-.1)/.6)),f=s*(1-c);i[S.rroll]=-n*l,i[S.ry]=A+f*Bt(0,.115,o)*1;let h=n>0?S.L:S.R,u=n>0?S.R:S.L;return i[S.py]=Bt(i[S.py],-.05,o*f)-.08*r*(1-o),i[h+1]=Bt(i[h+1],.16,o*f),i[h+2]=Bt(i[h+2],-.18,o*f),i[h+3]=Bt(0,.7,o*f),i[u+1]=Bt(i[u+1],.34,o*f),i[u]=Bt(i[u],n*-.12,o*f),i[u+2]=Bt(i[u+2],.1,o*f),i[u+3]=Bt(0,.5,o*f),i[S.cpitch]=Bt(i[S.cpitch],.12,o),i[S.croll]=-n*.22*o*f,i[S.hpitch]=0,i[S.hold]=kt(.06,.28,e)*(1-c),i[S.hx]=Bt(0,n*.05,s*o),i[S.hy]=Bt(.95+t.high*.75,1.72,s*o),i[S.hz]=Bt(.36,.2,o),i[S.spread]=.1,i}function Du(i,t=1){return i[S.hold]=t,i[S.hx]=0,i[S.hy]=1.02,i[S.hz]=.27,i[S.spread]=.105,i[S.cpitch]=dA(i[S.cpitch],.1),i}function Lu(i,t){let e=t/.5;return Xn(i,t),i[S.AR]=pe([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[S.AR]=pe([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[S.AR+3]=pe([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[S.AR+1]=.25,i[S.AL]=pe([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[S.cyaw]=pe([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[S.cpitch]=pe([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[S.L+2]=.18,i[S.R+2]=-.16,i}function zu(i,t,e){let n=kt(0,.16,e),s=kt(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?S.L:S.R,c=o>0?S.R:S.L;return Xn(i,e),i[S.py]=Bt(i[S.py],-.6,r),i[S.pz]=-.28*r,i[S.ppitch]=-.85*r,i[S.cpitch]=Bt(.05,-.52,r),i[S.hpitch]=.1,i[S.proll]=o*.25*r,i[a]=Bt(i[a],o*.04,r),i[a+1]=Bt(An,.13,r),i[a+2]=Bt(0,.52,r),i[a+3]=Bt(0,-.5,r),i[c]=Bt(i[c],-o*.12,r),i[c+1]=Bt(An,.1,r),i[c+2]=Bt(0,.1,r),i[c+3]=Bt(0,.5,r),i[c+6]=.9*r,i[S.AL]=Bt(.1,-.7,r),i[S.AR]=Bt(.1,-.7,r),i[S.AL+1]=i[S.AR+1]=Bt(.2,.85,r),i[S.AL+3]=i[S.AR+3]=.35,i}function gl(i,t,e){let n=kt(0,.1,e)*(1-kt(.22,.42,e)),s=t.foot>0?S.L:S.R;return i[s]=Bt(i[s],t.bx,n),i[s+2]=Bt(i[s+2],Cu(.55,t.bz),n),i[s+1]=Bt(i[s+1],.12,n),i[s+3]=Bt(i[s+3],-.1,n),i[S.py]-=.1*n,i[S.pz]+=.1*n,i[S.cpitch]+=.2*n,i[S.AL+1]+=.5*n,i[S.AR+1]+=.5*n,i}function ku(i,t){let e=ri(Mi*ks(t/.75));return i[S.cpitch]+=.7*e,i[S.py]-=.1*e,i[S.AL]+=1.1*e,i[S.AR]+=.9*e,i[S.AL+1]+=.7*e,i[S.AR+1]+=.8*e,i[S.hpitch]+=.2*e,i}function Fu(i,t,e){let n=ks(t/.42),s=ri(Mi*n),r=e>0?S.L:S.R,o=-Mi*.75+n*Ko*.8;return i[r]=Bt(i[r],e*(.02+.22*Tu(o+Mi*.5)),s),i[r+2]=Bt(i[r+2],.36+.17*ri(o+Mi*.5),s),i[r+1]=Bt(i[r+1],.27,s),i[r+3]=Bt(i[r+3],.3,s),i[S.pyaw]+=-e*.35*s,i[S.cyaw]+=e*.45*s,i[S.croll]+=-e*.2*s,i[S.px]+=e*.06*s,i[S.py]-=.04*s,i[S.AL+1]+=.6*s,i[S.AR+1]+=.6*s,i}function Uu(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=ri(Mi*ks((r-.22)/.6));Xn(i,e);let a=kt(0,.18,r)*(1-kt(.2,.3,r))+kt(.82,.9,r)*(1-kt(.92,1,r));i[S.ry]=.34*o,i[S.py]-=.13*a;for(let l of[S.L,S.R])i[l+3]=.8*o,i[l+1]=An+.05*o,i[l+2]=-.14*o;let c=kt(.12,.3,r)*(1-kt(.85,1,r));i[S.AL]=Bt(1.2,2.9,c),i[S.AR]=Bt(1.2,2.9,c),i[S.AL+1]=i[S.AR+1]=.32,i[S.AL+3]=i[S.AR+3]=Bt(1.3,.35,c),i[S.hpitch]=-.25*o,i[S.cpitch]=-.1*o}else if(t==="slide"){let r=kt(0,.3,e);Xn(i,e),i[S.py]=Bt(-.035,-.4,r),i[S.ppitch]=-.22*r,i[S.cpitch]=-.42*r,i[S.hpitch]=-.35*r;for(let[a,c]of[[S.L,1],[S.R,-1]])i[a]=c*Bt(.1,.16,r),i[a+2]=Bt(0,-.38,r),i[a+1]=Bt(An,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=ri(e*9)*.08;i[S.AL]=i[S.AR]=Bt(.2,.55+o,r),i[S.AL+1]=i[S.AR+1]=Bt(.2,1.75+o,r),i[S.AL+3]=i[S.AR+3]=Bt(.4,.35,r)}else if(t==="pump"){Xn(i,e);let r=Eu(ri(s*5));i[S.py]-=.03*r,i[S.AR]=Bt(1.9,2.6,r),i[S.AR+1]=.2,i[S.AR+3]=Bt(1.7,1,r),i[S.AL]=.5,i[S.AL+3]=1.4,i[S.AL+1]=.3,i[S.cyaw]=-.25,i[S.hpitch]=-.15,i[S.croll]=.08*ri(s*5)}else t==="sad"&&(Xn(i,e),i[S.cpitch]=.22,i[S.hpitch]=.55,i[S.AL]=i[S.AR]=.5,i[S.AL+1]=i[S.AR+1]=.62,i[S.AL+3]=i[S.AR+3]=1.75,i[S.AL+2]=i[S.AR+2]=.9);return i}var{sin:J3,cos:K3,abs:Z3,min:j3,max:$3,hypot:tT,atan2:eT,PI:nT,sign:iT,sqrt:sT,exp:rT}=Math,oi=8,en=14,e0=(i,t)=>{oi=i,en=t},cs=2.05,Yn=2,n0=4,i0=(i,t)=>{cs=i,Yn=t};var xl=1.05;var Si=1.15;var Zb=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],s0=(i,t)=>{n0=i,Zb=t};e0(17,26);i0(2.6,2.15);s0(11,Array.from({length:10},()=>[0,0]));var vn={},Fs=null,Re=Is.heads,r0=Object.keys(Re.pos);function o0(i){for(let[o,a]of Object.entries(Is.meshes)){let c=new Se,l=new Int16Array(i,a.pos,a.n*3),A=new Float32Array(a.n*3);for(let f=0;f<A.length;f++)A[f]=l[f]/2e4;if(c.setAttribute("position",new Jt(A,3)),c.setAttribute("normal",new or(new Fr(new Int8Array(i,a.nrm,a.n*4),4),3,0,!0)),c.setAttribute("za",new Jt(new Uint8Array(i,a.za,a.n*2),2)),a.one||(c.setAttribute("skinIndex",new Jt(new Uint8Array(i,a.si,a.n*4),4)),c.setAttribute("skinWeight",new Jt(new Uint8Array(i,a.sw,a.n*4),4,!0))),a.one){let f=new Uint8Array(a.n*4),h=new Uint8Array(a.n*4);for(let m=0;m<a.n;m++)f[m*4]=a.one,h[m*4]=255;c.setAttribute("skinIndex",new Jt(f,4)),c.setAttribute("skinWeight",new Jt(h,4,!0)),c.setAttribute("can",new Jt(new Int16Array(i,a.can,a.n*3),3));let u=new Uint16Array(i,a.idx,a.t*3),d=u.length-a.dbl,g=new Uint16Array(u.length+d);g.set(u);for(let m=0;m<d;m+=3)g[u.length+m]=u[a.dbl+m],g[u.length+m+1]=u[a.dbl+m+2],g[u.length+m+2]=u[a.dbl+m+1];c.setIndex(new Jt(g,1))}else c.setIndex(new Jt(new Uint16Array(i,a.idx,a.t*3),1));c.boundingSphere=new ni(new O(0,.8,0),2.2),vn[o]=c}let t=Re.n,e=(o,a,c,l)=>new Jt(new o(i,a,t*c),c,l),n={za:e(Uint8Array,Re.za,2),skinIndex:e(Uint8Array,Re.si,4),skinWeight:e(Uint8Array,Re.sw,4,!0),can:e(Int16Array,Re.can,3),dS:e(Int16Array,Re.dS,3),dB:e(Int16Array,Re.dB,3),nS:e(Int8Array,Re.nS,4,!0)},s=[new Jt(new Uint16Array(i,Re.idx,Re.t*3),1),new Jt(new Uint16Array(i,Re.lo,Re.tl*3),1)];for(let o of r0){let a=new Int16Array(i,Re.pos[o],t*3),c=new Float32Array(t*3);for(let f=0;f<c.length;f++)c[f]=a[f]/2e4;let l=new Jt(c,3),A=e(Int8Array,Re.nrm[o],4,!0);s.forEach((f,h)=>{let u=new Se;u.setAttribute("position",l),u.setAttribute("normal",A);for(let d in n)u.setAttribute(d,n[d]);u.setIndex(f),u.boundingSphere=new ni(new O(0,.8,0),2.2),vn["head_"+o+(h?"_lo":"")]=u})}Fs=new bn,Fs.flipY=!1,Fs.generateMipmaps=!0,Fs.minFilter=Yi,Fs.anisotropy=4;let r=new Image;r.onload=()=>{Fs.image=r,Fs.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(i,Re.mask[0],Re.mask[1])],{type:"image/webp"})),Fs.userData.ready=r.decode().catch(()=>{})}var ai=null;function a0(i,t){ai={};let e=s=>new Jt(new Uint16Array(i,t[s][0],t[s][1]),1),n=(s,r)=>{let o=new Se;for(let a in s.attributes)o.setAttribute(a,s.attributes[a]);return o.setIndex(e(r)),o.boundingSphere=s.boundingSphere,o};ai.body=n(vn.mid,"mid"),ai.low=n(vn.low,"low");for(let s of r0)ai["head_"+s]=n(vn["head_"+s],"head"),ai["head_"+s+"_lo"]=n(vn["head_"+s],"headS");for(let s in t)s.startsWith("hair_")&&(ai[s]=n(vn[s],s))}var l0=i=>vn[i];var jb={};function $b(i){if(vn["head_"+i])return i;let[t,e]=i.split("+"),[n,s]=e.split("*"),r=+s||.5;if(!Re.pos[t]||!Re.pos[n])return t;let o=(h,u,d,g)=>{let m=new g(h.length);for(let p=0;p<m.length;p++)m[p]=h[p]+(u[p]-h[p])*d;return m},a=vn["head_"+t].attributes,c=vn["head_"+n].attributes,l=new Jt(o(a.position.array,c.position.array,r,Float32Array),3),A=new Jt(o(a.normal.array,c.normal.array,r,Int8Array),4,!0),f=(h,u,d)=>{if(!h||!h[d])return;let g=new Se;for(let m in h[d].attributes)g.setAttribute(m,h[d].attributes[m]);g.setAttribute("position",l),g.setAttribute("normal",A),g.setIndex(h[d].index),g.boundingSphere=h[d].boundingSphere,h[u]=g};for(let h of["","_lo"])f(vn,"head_"+i+h,"head_"+t+h),f(ai,"head_"+i+h,"head_"+t+h);return jb[i]=1,Re.fit[i]={s:o(Re.fit[t].s,Re.fit[n].s,r,Array),o:o(Re.fit[t].o,Re.fit[n].o,r,Array)},i}var Ou=i=>i.head&&i.head.includes("+")?$b(i.head):i.head&&Re.pos[i.head]?i.head:(()=>{let t=new Mt(i.skin),e=t.r*.3+t.g*.6+t.b*.1;return i.girl?e<.2?"zuri":e<.48?"lina":"ruby":(e<.2?"kofi":e<.4?"lian":"kian").replace("lian","kian")})(),t_="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",e_=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;function n_(i){let t={cSkin:{value:new Mt(i.skin)},cA:{value:new Mt(i.a)},cB:{value:new Mt(i.b)},cShorts:{value:new Mt(i.shorts)},cSock:{value:new Mt(i.socks)},cBoot:{value:new Mt(i.boots)},cSole:{value:new Mt(i.sole||"#f4f7fb")},cHair:{value:new Mt(i.hairColor)},cIris:{value:new Mt(i.iris||"#5b3a1e")},mask:{value:Fs},freck:{value:i.freckles?1:0},curl:{value:/curly|flat|puffs/.test(i.hair)?1:0},hairS:{value:new O(...Re.fit[Ou(i)].s)},hairO:{value:new O(...Re.fit[Ou(i)].o)},cBand:{value:new Mt(i.band||"#ffffff")},kit:{value:i.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ht},girl:{value:i.girl?1:0},cGlove:{value:new Mt(i.gloves||"#ffffff")},gloved:{value:i.gloves?1:0},sleeves:{value:i.sleeves?1:0},rimC:{value:new Mt("#9cc8ff")},rimP:{value:.55},glow:{value:0}},e=new ss({roughness:.6,metalness:0,envMapIntensity:.9});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+t_).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+e_).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"player4",e}function i_(i){let e=i.tex||1,n=document.createElement("canvas");n.width=512*2*e,n.height=512*e;let s=n.getContext("2d");s.scale(e,e);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(i.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,f]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-A:A,f);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,i.a),A.addColorStop(1,i.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let a=String(i.number),c=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(a,512/2,262),s.fillStyle=c,s.fillText(a,512/2,262),i.name&&(s.font="400 48px Lilita One, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(a,512/2,235),s.fillStyle=c,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Xi(n);return r.colorSpace=wn,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var pA=class{constructor(t){this.look=t;let e=this.mat=n_({...t,kit:i_(t)});this.bones=fA(),this.group=new Ri,this.tilt=new Ri,this.group.add(this.tilt),this.skel=new Oa(this.bones,jm());for(let r of this.bones)this.tilt.add(r);let n=(r,o,a)=>{let c=new Na(vn[r],o);return c.bind(this.skel,new Ft),c.frustumCulled=!1,c.castShadow=a,c.receiveShadow=!a,this.tilt.add(c),c};this.body=n("body",e,!1),this.hn="head_"+Ou(t),this.head=n(this.hn,e,!1),t.hair&&t.hair!=="none"&&(this.hair=n("hair_"+t.hair,e,!1)),t.band&&n("band",e,!1);let s=new an({colorWrite:!1,depthWrite:!1});if(this.shadow=n("low",s,!0),this.headS=n(this.hn+"_lo",s,!0),this.headS.receiveShadow=!1,this.shadow.receiveShadow=!1,t.hair&&t.hair!=="none"){let r=this.hairS=n("hair_"+t.hair,s,!0);r.receiveShadow=!1}this.pose=Ki(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3}detail(t){if(ai&&t===0){this.body.geometry=ai.body,this.head.geometry=ai[this.hn],this.shadow.geometry=ai.low,this.headS.geometry=ai[this.hn+"_lo"],this.hair&&(this.hair.geometry=ai["hair_"+this.look.hair],this.hairS.visible=!1);return}ai&&(this.shadow.geometry=vn.low,this.headS.geometry=vn[this.hn+"_lo"],this.hair&&(this.hair.geometry=vn["hair_"+this.look.hair],this.hairS.visible=!0)),this.body.geometry=vn[t?"body":"mid"],this.head.geometry=vn[this.hn+(t?"":"_lo")]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[S.ry],this.tilt.rotation.set(t[S.rpitch],0,t[S.rroll]),uA(this.bones,t)}face(t,e){this.nextBlink-=e;let n=this.mat.userData.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};function qn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Se;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let f=i[A],h=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,A),l+=d}}if(e){let A=0,f=[];for(let h=0;h<i.length;++h){let u=i[h].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+A);A+=i[h].attributes.position.count}c.setIndex(f)}for(let A in r){let f=c0(r[A]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,f)}for(let A in o){let f=o[A][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let h=0;h<f;++h){let u=[];for(let g=0;g<o[A].length;++g)u.push(o[A][g][h]);let d=c0(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(d)}}}return c}function c0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new Jt(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let f=c/e;for(let h=0,u=A.count;h<u;h++)for(let d=0;d<e;d++){let g=A.getComponent(h,d);a.setComponent(h+f,d,g)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var vl=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Xi(s);return n&&(r.colorSpace=wn),r.anisotropy=8,r};function yl(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var s_="Lilita One, Arial Black, sans-serif";var r_=()=>vl(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function h0(i,t){return vl(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let c=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,c+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+s_,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+c/2,s/2+4,c-30),r+=c}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var A0="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function o_(i){let t=l0("crowd"),e=t.attributes.position.count,n=fA();uA(n,i);for(let d of n)d.updateMatrix();let s=Is.names.map(d=>new O(...Is.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),c=new O,l=new O,A=new O,f=new O,h=new O;for(let d=0;d<e;d++){c.fromBufferAttribute(t.attributes.position,d),f.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),h.set(0,0,0);for(let g=0;g<4;g++){let m=t.attributes.skinWeight.getComponent(d,g);if(!m)continue;let p=t.attributes.skinIndex.getComponent(d,g);l.copy(c).sub(s[p]).applyMatrix4(n[p].matrix),A.addScaledVector(l,m),l.copy(f).applyQuaternion(n[p].quaternion),h.addScaledVector(l,m)}A.toArray(r,d*3),h.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let u=new Se;return u.setAttribute("position",new Jt(r,3)),u.setAttribute("normal",new Jt(o,3)),u.setAttribute("zone",new Jt(a,1)),u.setIndex(t.index),u}function f0(i,t,e){let n=yl(3),s=new Ri,r=e?e.slice():[];if(!e){let h=(u,d)=>{for(let g=0;g<u;g++)n()<.9&&r.push(d(g))};for(let u=0;u<3;u++)for(let d of[-1,1])h(26,g=>[d*(oi+1.5+u*.95),.35+u*.5,-en+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let u=0;u<3;u++)h(18,d=>[-oi+.5+d*.93+(n()-.5)*.3,.35+u*.5,en+2.6+u*.95,Math.PI])}for(let h=r.length-1;h>0;h--){let u=n()*(h+1)|0;[r[h],r[u]]=[r[u],r[h]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(h=>{let u=Ki();return u[S.py]=-.02,h===0&&(u[S.AL]=u[S.AR]=2.7,u[S.AL+1]=u[S.AR+1]=.35,u[S.AL+3]=u[S.AR+3]=.4),h===1&&(u[S.AL]=u[S.AR]=1,u[S.AL+3]=u[S.AR+3]=1.2,u[S.AL+2]=u[S.AR+2]=.7),h===2&&(u[S.AL]=.2,u[S.AR]=2.6,u[S.AR+1]=.3,u[S.AR+3]=.5,u[S.AL+3]=1),o_(u)}),a=new Gr;a.onBeforeCompile=h=>{h.uniforms.uT=i.time,h.uniforms.uH=i.hype,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new Mt;for(let h=0;h<3;h++){let u=r.filter((b,y)=>y%3===h),d=new Ga(o[h],a,u.length),g=[new Float32Array(u.length*3),new Float32Array(u.length*3),new Float32Array(u.length*3)],m=new Float32Array(u.length),p=new Je;u.forEach((b,y)=>{p.position.set(b[0],b[1],b[2]),p.rotation.y=b[3]+(n()-.5)*.6,p.scale.setScalar(.92+n()*.2),p.updateMatrix(),d.setMatrixAt(y,p.matrix),f.set(c[n()*c.length|0]).toArray(g[0],y*3),f.set(l[n()*l.length|0]).toArray(g[1],y*3),f.set(A[n()*A.length|0]).toArray(g[2],y*3),m[y]=n()}),d.geometry.setAttribute("iA",new ii(g[0],3)),d.geometry.setAttribute("iB",new ii(g[1],3)),d.geometry.setAttribute("iC",new ii(g[2],3)),d.geometry.setAttribute("iP",new ii(m,1)),d.frustumCulled=!1,s.add(d)}return s}function u0(i,t){let e=r=>new ss(r),n=[],s=r_();s.wrapS=s.wrapT=rr;for(let r of[1,-1]){let o=[];for(let d of[-cs,cs]){let g=new Ii(.06,.06,Yn,14);g.translate(d,Yn/2,0),o.push(g);let m=new Ii(.03,.03,Si,8);m.rotateX(Math.PI/2),m.translate(d,.03,r*Si/2),o.push(m);let p=new Ii(.03,.03,Yn,8);p.translate(d,Yn/2,r*Si),o.push(p)}let a=new Ii(.06,.06,cs*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,Yn,0),o.push(a);let c=t(qn(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*en;let l={hit:{value:new O(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,m,p)=>{let b=new ln(d,g,Math.ceil(d*6),Math.ceil(g*6)),y=b.attributes.uv;for(let v=0;v<y.count;v++)y.setXY(v,y.getX(v)*d/.13,y.getY(v)*g/.13);return b},f=qn([A(cs*2,Yn).translate(0,Yn/2,r*Si),A(Si,Yn).rotateY(Math.PI/2).translate(cs,Yn/2,r*Si/2),A(Si,Yn).rotateY(Math.PI/2).translate(-cs,Yn/2,r*Si/2),A(cs*2,Si).rotateX(Math.PI/2).translate(0,Yn,r*Si/2)]),h=new an({map:s,transparent:!0,side:Ke,opacity:.72,depthWrite:!1});h.onBeforeCompile=d=>{Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let u=new ge(f,h);u.position.z=r*en,u.renderOrder=4,i.add(u),n.push({k:r,u:l})}return n}function d0(i){let t=(1+Math.sqrt(5))/2,e=new ss({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new ge(new Es(i,32,22),e);return n.castShadow=!0,n}function p0(){let t=new Se,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);t.setIndex(s),t.setAttribute("position",new Jt(e,3)),t.setAttribute("al",new Jt(n,1)),t.setAttribute("sd",new Jt(new Float32Array(52).map((f,h)=>h%2?1:-1),1));let r=new xn({transparent:!0,depthWrite:!1,side:Ke,blending:Wr,uniforms:{c:{value:new Mt("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new ge(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],c=new O,l=new O,A=new O;return o.push=(f,h,u,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-f,a[0][1]-h,a[0][2]-u)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([f,h,u,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=f=>{for(let h=0;h<26;h++){let u=a[Math.min(h,a.length-1)]||[0,-9,0,0],d=a[Math.min(h+1,a.length-1)]||u;c.set(u[0]-d[0],u[1]-d[1],u[2]-d[2]),A.set(u[0],u[1],u[2]).sub(f.position),A.cross(c),A.lengthSq()>1e-7&&c.lengthSq()>1e-5?(A.normalize(),h&&A.dot(l)<0&&A.negate(),l.copy(A)):h||l.set(1,0,0);let g=1-h/25,m=.115*Math.pow(g,.7);e.set([u[0]+l.x*m,u[1]+l.y*m,u[2]+l.z*m,u[0]-l.x*m,u[1]-l.y*m,u[2]-l.z*m],h*6),n[h*2]=n[h*2+1]=h<a.length?u[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function m0(i=420){let t=new Ka,e=new ln(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new ii(n,3)),t.setAttribute("iC",new ii(s,4)),t.setAttribute("iS",new ii(r,3));let c=new xn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new ge(t,c);l.frustumCulled=!1,l.renderOrder=6;let A=new Mt;return l.emit=(f,h,u,d,g)=>{for(let m=0;m<d;m++){let p=o[a];Object.assign(p,{x:f,y:h,z:u,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(m)),p.L=p.l,A.set(p.c),p.cr=A.r,p.cg=A.g,p.cb=A.b,a=(a+1)%i}},l.update=f=>{for(let h=0;h<i;h++){let u=o[h];if(u.l<=0){s[h*4+3]=0;continue}u.l-=f;let d=Math.exp(-f*u.d);u.vx*=d,u.vz*=d,u.vy=u.vy*d-u.g*f,u.x+=u.vx*f,u.y=Math.max(.02,u.y+u.vy*f),u.z+=u.vz*f,u.r+=u.w*f,n[h*3]=u.x,n[h*3+1]=u.y,n[h*3+2]=u.z,s[h*4]=u.cr,s[h*4+1]=u.cg,s[h*4+2]=u.cb,s[h*4+3]=Math.min(1,u.l/u.L*2)*(u.a||1),r[h*3]=u.s*(u.grow?1+u.grow*(1-u.l/u.L):1),r[h*3+1]=u.r,r[h*3+2]=u.q}for(let h of["iP","iC","iS"])t.attributes[h].needsUpdate=!0},t.instanceCount=i,l}var se=i=>document.querySelector(i),Kr=location.hash.includes("test"),xr=()=>innerWidth/innerHeight<.8;function g0(i){let t=null;window.addEventListener("message",n=>{n.source!==parent||n.data!=="kickademy-connect-v1"||!n.ports||!n.ports[0]||location.protocol!=="file:"&&n.origin!==location.origin||(t=n.ports[0],t.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&i(r.text)})});let e=n=>{try{t&&t.postMessage(n)}catch{}};return{get on(){return!!t},award(n){return t?(e({type:"award",ref:n}),!0):!1},where(n){e({type:"where",place:n})}}}var x0=(i,t)=>{let e=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),n="kickademy."+i+"."+e,s=t;try{s={...t,...JSON.parse(localStorage.getItem(n)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(n,JSON.stringify(s))}catch{}}]},mA={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:v0,cos:y0,abs:a_,min:Gu,max:w0,PI:l_,exp:b0}=Math,c_=(i,t,e)=>i+(t-i)*e,_0=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Hu=[{pr:_0?1.6:1.75,sh:_0?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function M0({key:i="x",fog:t="#8a4f78",R:e=.115,blobs:n=60}={}){let s="kickademy."+i+".quality",r=0;try{r=Kr?0:Math.min(4,w0(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let o=new nA({canvas:se("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Kr});o.toneMapping=ja,o.shadowMap.enabled=!0,o.shadowMap.type=Vr;let a=new ko;a.fog=new kr(t,45,150);let c=new Hn(46,1,.1,260),l=new ko,A=new ge(new Es(10,24,16),new xn({side:tn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:A0+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));l.add(A);for(let[_,I]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let B=new ge(new ln(2.4,1.1),new an({color:new Mt(14,13,11.5),side:Ke}));B.position.set(_,5.2,I),B.lookAt(0,0,0),l.add(B)}let f=new Yo(o);a.environment=f.fromScene(l,.02).texture,f.dispose();let h=d0(e),u=p0(),d=m0();a.add(h,u,d);let g=new Xi(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let _=g.image.getContext("2d"),I=_.createRadialGradient(32,32,2,32,32,32);I.addColorStop(0,"rgba(5,8,30,.75)"),I.addColorStop(1,"rgba(5,8,30,0)"),_.fillStyle=I,_.fillRect(0,0,64,64),g.needsUpdate=!0}let m=Array.from({length:n},()=>{let _=new ge(new ln(1,1).rotateX(-l_/2),new an({map:g,transparent:!0,depthWrite:!1}));return _.renderOrder=1,_.visible=!1,a.add(_),_}),p={p:new O(0,8,-10),t:new O,f:46,shake:0,snap:!0},b=new O,y=new O,v=new qe,E=new O,T=_=>isFinite(_.x+_.y+_.z),x={r:o,scene:a,cam:c,ball:h,trail:u,sparks:d,C:p,players:[],key:null,get lv(){return r},size(){let _=innerWidth,I=innerHeight,B=Hu[r];o.setPixelRatio(Gu(devicePixelRatio||1,B.pr)),o.setSize(_,I,!1),c.aspect=_/I,c.updateProjectionMatrix();let P=x.key;P&&P.shadow.mapSize.x!==B.sh&&(P.shadow.mapSize.set(B.sh,B.sh),P.shadow.map&&(P.shadow.map.dispose(),P.shadow.map=null)),x.onsize&&x.onsize(r)},camera(_,I){if(!T(I.p)||!T(I.t)||!isFinite(I.f))return;(!T(p.p)||!T(p.t)||!isFinite(p.f))&&(p.snap=!0);let B=p.snap?1:1-b0(-_*(I.k||4.5));p.p.lerp(I.p,B),p.t.lerp(I.t,B),p.f=p.snap?I.f:c_(p.f,I.f,B),p.snap=!1,p.shake*=b0(-_*7),c.position.copy(p.p),p.shake>.002&&c.position.add(b.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),c.lookAt(p.t),a_(c.fov-p.f)>.01&&(c.fov=p.f,c.updateProjectionMatrix()),c.updateMatrixWorld()},roll(_,I,B){E.copy(h.position),h.position.set(_,I,B);let P=_-E.x,k=B-E.z,U=Math.hypot(P,k);U>1e-5&&U<2&&(y.set(k/U,0,-P/U),v.setFromAxisAngle(y,U/e),h.quaternion.premultiply(v))},shadows(){let _=0,I=(B,P,k,U)=>{let R=m[_];R&&(_++,R.visible=!0,R.position.set(B,.009,P),R.scale.set(U,1,U),R.material.opacity=w0(0,1-k*1.6))};for(let B of x.players){if(!B.pl.group.visible)continue;let P=B.pl.group.position,k=B.pl.group.rotation.y,U=B.pose;for(let R of[S.L,S.R]){let H=U[R],Y=U[R+2]+.03;I(P.x+H*y0(k)+Y*v0(k),P.z-H*v0(k)+Y*y0(k),U[R+1]-.085+U[S.ry],.42)}}for(h.visible&&I(h.position.x,h.position.z,(h.position.y-e)*.35,.42);_<m.length;_++)m[_].visible=!1},detail(_){for(let I of x.players){let B=I.pl.group.position,P=Math.hypot(B.x-c.position.x,B.y-c.position.y,B.z-c.position.z)*c.fov,k=P<520?Hu[r].d:0;I.dw!==k&&(I.dw=k,I.pl.detail(k))}},confetti(_,I,B=130){let P=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];d.emit(0,0,0,B,()=>({x:_+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:I+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:P[Math.random()*6|0]}))},dust(_,I,B,P="#cfd6ff"){d.emit(0,0,0,B,()=>({x:_+(Math.random()-.5)*.25,y:.05,z:I+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:P}))},draw(){o.render(a,c)},run(_,I=()=>!0){let B=0,P=0,k=0,U=R=>{requestAnimationFrame(U);let H=Gu(.5,(R-B)/1e3||.016);if(B=R,!document.hidden&&(_(Gu(.05,H)),x.draw(),P+=H,k++,k>=70||P>1.6)){let Y=P/k;if(P=k=0,Y>.0265&&r<Hu.length-1&&I()){r++;try{localStorage.setItem(s,String(r))}catch{}x.size()}}};requestAnimationFrame(U)}};return addEventListener("resize",()=>x.size()),se("#c").addEventListener("webglcontextlost",_=>{_.preventDefault();let I=document.createElement("div");I.id="load",I.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",I.onclick=()=>location.reload(),document.body.append(I)}),x}var vr=(i,t,e)=>i+(t-i)*e,h_=(i,t={})=>({mind:vr(.1,.95,i),sp:vr(5.4,6.9,i),tell:vr(.6,.3,i),press:vr(.15,.95,i),tackle:vr(.2,.7,i),aim:vr(.2,.8,i),gk:{r:vr(.43,.23,i),s:vr(3.4,5,i)},...t}),A_={run:"Draw a run for a friend",one:"Play a give and go",high:"Use a high ball",head:"Score with a header",corner:"Into the corner of the goal",far:"Score from far out",bend:"Bend the shot",clean:"Let in no goals",cut:"Cut out a pass",steal:"Win a tackle",wide:"Switch the side",dribble:"Dribble with the ball",top2:"High in the net",clean2:"Let in no more goals"},Vu=i=>{let[t,e]=i.split(":");return e?{pass:+e==1?"A pass before the goal":`${e} passes before the goal`,fast:`Finish in ${e} seconds`,goals:`Score ${e} goals`,chain:`${e} passes in a row`,cuts:`Cut out ${e} passes`,wins:`Win the ball ${e} times`,few:`${e} lines or fewer`}[t]:A_[t]},xA=(i,t)=>{let[e,n]=i.split(":"),s=+n,r=t.st,o=r.goals;return{run:()=>r.runs>0,one:()=>r.oneTwo>0,high:()=>r.high>0,head:()=>r.head>0,corner:()=>o.some(a=>Math.abs(a.x)>1.7),far:()=>o.some(a=>Math.hypot(a.from[0],26-a.from[1])>15),bend:()=>o.some(a=>a.bend>.8),clean:()=>!r.conceded,cut:()=>r.cuts>0,steal:()=>r.steals>0,wide:()=>r.switches>0,dribble:()=>r.dribbles>0,top2:()=>o.some(a=>a.y>1.35),clean2:()=>!r.conceded,pass:()=>o.some(a=>a.chain>=s),fast:()=>t.clock<=s,goals:()=>t.score[0]>=s,chain:()=>r.best>=s,cuts:()=>r.cuts>=s,wins:()=>r.steals+r.cuts>=s,few:()=>t.lines<=s}[e]()},xe={t:"score",text:"Score a goal"},wl=i=>({t:"steal",n:i,text:i>1?`Win the ball ${i} times`:"Win the ball"}),gA=i=>({t:"pass",n:i,text:`${i} passes in a row`}),Us={t:"hold",text:"Don\u2019t let them score"},zi=(i,t)=>({t:"score",need:i,text:t}),S0=i=>({t:"score",n:i,text:`Score ${i} goals`}),bl=(...i)=>({t:"zone",z:i,text:"Bring the ball into the gold circle"}),St=(i,t,e,n,s,r,o,a,c={})=>({name:i,tip:t,goal:e,time:n,s,us:r,them:o,stars:a,ai:h_(s,c.ai),...c}),yr=[["First Touch",0],["Into Space",0],["Win It Back",0],["Midfield Maze",1],["Down the Wing",1],["Counter Attack",1],["Set Pieces",1],["Backs to the Wall",2],["Giants",2],["The Cup",2]].map(([i,t])=>({t:i,place:t})),ue=(i,t,e,n,s,r={})=>St(i,t,xe,e,n,r.us||null,r.them||null,s,{kind:"match",...r});var fn=[St("First line","Draw to your friend\u2019s feet. A bad pass is a lost ball! Then draw into the goal.",xe,20,0,[[-3,6],[5,12]],[[-2,14]],["corner","pass:1"],{show:"pass"}),St("Send him running","Draw from your friend to where he should run. Then pass there.",xe,30,0,[[0,2],[7,5]],[[-1,9],[-5,16]],["run","fast:12"],{show:"run"}),St("A short step","A short line is a dribble. Go round him, then shoot.",xe,18,.05,[[0,10]],[[0,15]],["dribble","bend"],{show:"dribble"}),St("Keep it","Always look for the friend with nobody near him.",gA(5),40,.05,[[0,-4],[-8,0],[8,0],[0,6]],[[-2,1],[3,2]],["one","few:6"],{}),St("Win it","They have the ball. Draw from your player to the ball.",wl(1),18,.05,[[0,-10],[-5,-14],[5,-14]],[[2,-3],[-6,-6]],["steal","fast:6"],{theirs:1,show:"tackle"}),St("Read the arrow","The red arrow is their next pass. Draw a player into it!",wl(2),30,.12,[[-4,-8],[4,-8],[0,-14]],[[0,0],[-9,-4],[9,-4]],["cuts:2","clean"],{theirs:1,show:"cut"}),St("Over the top","The middle is full. Tap HIGH and play over them.",xe,24,.12,[[0,-2],[-7,8],[7,8]],[[-3,4],[3,4],[0,14]],["high","head"],{}),St("Four against four","A small match. Attack, defend, attack again.",xe,45,.15,[[0,4],[-7,-6],[7,-6]],[[0,-4],[-6,8],[6,8]],["goals:2","clean"],{kind:"match",half:1}),St("Five against five","Lose the ball? Win it back. The game never stops.",xe,55,.2,[[0,7],[-9,-3],[9,-3],[0,-13]],[[0,-7],[-9,4],[9,4],[0,14]],["pass:4","clean"],{kind:"match",half:1}),St("Lakeside Bears","The full match. Seven players, and a big team that sits back.",xe,80,.28,null,null,["goals:2","one"],{kind:"match",boss:"Lakeside Bears",ai:{press:.1}}),St("Behind them","Their line is high. Draw a run behind it, then pass.",zi("run","Score after a run you drew"),32,.12,[[0,0],[-6,4],[6,4]],[[-4,10],[4,10]],["fast:12","corner"]),St("Give and go","Pass, draw a run for the passer, get it back.",zi("one","Score with a give and go"),40,.12,[[-2,4],[4,8]],[[0,9]],["fast:14","few:6"]),St("Two runs","Send two friends. They can\u2019t follow both.",xe,28,.18,[[0,2],[-8,5],[8,5]],[[-4,11],[4,11],[0,15]],["run","pass:2"]),St("Round the corner","A curved line goes round a player.",xe,24,.18,[[-6,6],[4,13]],[[-1,9.5],[3,17]],["bend","fast:9"]),St("Gold circle","Bring the ball into the gold circle. There are three.",bl([-8,2],[7,7],[0,14]),40,.15,[[0,-6],[-7,-1],[7,0],[0,6]],[[-1,2],[3,9]],["few:8","clean"]),St("Long legs","Lots of grass on the right. Who is faster?",xe,24,.2,[[-8,-4],[8,-2]],[[-3,4],[4,8]],["run","high"]),St("Three against three","Move without the ball. Then the ball moves too.",xe,30,.22,[[0,0],[-7,5],[7,5]],[[0,6],[-5,11],[5,11]],["pass:3","one"]),ue("Little derby","Runs open every door.",50,.2,["run","clean"],{us:[[0,5],[-8,-5],[8,-5]],them:[[0,-5],[8,6],[-8,6]]}),ue("Fast grass","They run a lot. Use the room they leave.",60,.26,["goals:2","clean"],{us:[[0,7],[-9,-2],[9,-2],[0,-12]],them:[[0,-7],[9,3],[-9,3],[0,13]],ai:{press:.6}}),ue("Rocket Runners","They never stop running. Let the ball run faster.",80,.34,["pass:4","goals:2"],{boss:"Rocket Runners",ai:{sp:6.7,press:.7}}),St("One on one","He wants to dribble. Draw your player to the ball.",wl(1),16,.2,[[0,-12]],[[0,-2]],["steal","fast:5"],{theirs:1,ai:{carry:.5,shoot:-.3}}),St("Two on two","One goes to the ball, one closes the pass.",wl(2),32,.22,[[-3,-12],[4,-13]],[[-2,-3],[6,-5]],["cuts:1","clean"],{theirs:1}),St("Hold the door","Fifteen seconds. Nobody comes in.",Us,15,.28,[[0,-14],[-6,-15],[6,-15]],[[0,-4],[-8,-6],[8,-6]],["wins:2","cut"],{theirs:1}),St("Shot stopper","They shoot from anywhere. Stand in the way!",Us,16,.3,[[-3,-16],[3,-16],[0,-20]],[[0,-8],[-7,-9],[7,-9]],["steal","wins:2"],{theirs:1,ai:{shoot:.35}}),St("Win and go","Win the ball, then score at the other end.",xe,45,.2,[[0,-6],[-6,-4],[6,-4]],[[0,2],[5,6]],["steal","fast:25"],{theirs:1}),St("Pass thieves","They pass and pass. Read three red arrows.",wl(3),45,.25,[[0,-6],[-7,-8],[7,-8],[0,-14]],[[0,0],[-9,-2],[9,-2],[0,-8]],["cuts:3","clean"],{theirs:1,ai:{short:.3,shoot:-.3}}),St("Outnumbered","Three of you, four of them. Close the middle first.",Us,17,.3,[[0,-13],[-5,-16],[5,-16]],[[0,-3],[-9,-6],[9,-6],[3,-10]],["wins:2","cut"],{theirs:1}),ue("No way through","A small match against a team that loves to dribble.",55,.28,["clean","wins:4"],{us:[[0,3],[-7,-7],[7,-7]],them:[[0,-4],[7,7],[-7,7]],ai:{carry:.3}}),ue("Hunters","Win it high up the pitch, close to their goal.",60,.33,["steal","goals:2"],{us:[[0,7],[-9,0],[9,0],[0,-11]],them:[[0,-7],[9,2],[-9,2],[0,13]]}),ue("The Pirates","They steal everything. Don\u2019t keep the ball too long.",80,.42,["wins:5","clean"],{boss:"The Pirates",ai:{tackle:.62,press:.85}}),St("Triangle","Three friends make a triangle. Two rivals run in the middle.",gA(6),45,.25,[[0,-3],[-6,4],[6,4]],[[-1,1],[2,3]],["few:7","one"]),St("Four corners","Four gold circles, one in every corner.",bl([-9,-6],[9,-6],[9,7],[-9,7]),60,.22,[[0,0],[-8,-5],[8,-5],[8,6],[-8,6]],[[-2,2],[3,-2],[0,6]],["wide","few:18"]),St("Other side","Everybody is on the left. Where is the room?",zi("wide","Switch the side, then score"),36,.28,[[-9,2],[-4,6],[10,5]],[[-7,6],[-3,9],[0,13]],["high","fast:15"]),St("Between the lines","Find the friend who stands between two rivals.",bl([0,6],[-6,12],[5,13]),40,.32,[[0,-6],[-9,-1],[9,-1],[0,4]],[[-3,1],[3,1],[0,10]],["clean","few:9"]),St("Seven passes","Patience. Short, easy, sure.",gA(7),55,.3,[[0,-6],[-8,-2],[8,-2],[0,4]],[[-2,0],[3,1],[0,6]],["wide","one"]),St("Slow, slow, fast","Three calm passes, then go for goal.",zi("pass:4","Score after 4 passes"),45,.33,[[0,-4],[-8,0],[8,0],[0,8]],[[-3,5],[3,5],[0,14]],["run","corner"]),St("Out of the cage","They press with two. Get the ball out!",bl([0,7]),36,.26,[[0,-14],[-8,-12],[8,-12],[0,-4]],[[-2,-9],[2,-9],[0,-2]],["fast:12","few:5"],{ai:{double:1,press:.7}}),ue("Chess","Whoever has the ball decides.",60,.35,["chain:6","clean"],{us:[[0,6],[-8,0],[8,0],[0,-8]],them:[[0,-6],[8,2],[-8,2],[0,11]],ai:{short:.2}}),ue("Rush hour","The middle is a traffic jam. Go round it.",65,.4,["wide","goals:2"],{us:[[0,8],[-10,0],[0,-3],[10,0],[0,-13]],them:[[0,-8],[4,0],[0,3],[-4,0],[0,13]]}),ue("Maze Masters","They pass better than anyone. Read their arrows.",85,.48,["chain:6","cuts:4"],{boss:"Maze Masters",ai:{short:.3,mind:.72}}),St("First cross","Go high from the wing. Your friend heads it.",zi("head","Score with a header"),32,.2,[[13,14],[0,16],[-5,14]],[[8,17],[-1,20]],["fast:8","corner"]),St("Left foot","The same from the other side. It is harder now.",zi("head","Score with a header"),34,.3,[[-13,13],[1,15],[6,13]],[[-8,16],[0,19],[4,18]],["fast:8","top2"]),St("Run to the line","Dribble down the wing, then cross.",xe,28,.3,[[-13,2],[2,10],[7,8]],[[-9,9],[1,15],[5,16]],["dribble","head"]),St("Back post","The keeper watches the ball. Send it over him.",xe,26,.35,[[12,15],[-5,16],[1,12]],[[7,17],[0,20],[2,16]],["high","head"]),St("Cut inside","They wait for the cross. Surprise them!",zi("dribble","Dribble, then score"),30,.36,[[12,9],[0,14]],[[9,14],[1,18],[4,17]],["bend","fast:10"]),St("Overlap","Draw a run on the outside of your friend.",xe,30,.36,[[7,4],[10,-2],[-3,10]],[[8,9],[0,14],[-3,17]],["run","head"]),St("Close the wing","Now they cross. Win the ball before it flies.",Us,18,.4,[[8,-13],[-8,-13],[0,-17],[2,-20]],[[12,-5],[-12,-6],[0,-9]],["wins:2","cut"],{theirs:1,ai:{wing:.3,long:.25}}),ue("Wide open","A wide pitch and two fast wings.",60,.4,["head","goals:2"],{us:[[0,6],[-12,1],[12,1],[0,-10]],them:[[0,-6],[12,1],[-12,1],[0,12]],ai:{wing:.2}}),ue("Air show","Tall players on both sides. Be first.",70,.45,["high","clean"],{us:[[0,8],[-11,0],[0,-4],[11,0],[0,-14]],them:[[0,-8],[11,1],[0,5],[-11,1],[0,14]],ai:{long:.2}}),ue("Wing Wizards","They live on the wings. Close the line, win the middle.",85,.52,["head","wins:6"],{boss:"Wing Wizards",ai:{wing:.35,long:.2}}),St("Nine seconds","They are all in front. Go now!",zi("fast:9","Score in 9 seconds"),12,.15,[[0,4],[7,7]],[[1,13]],["pass:1","corner"]),St("Steal and strike","Win it, look up, run.",xe,40,.33,[[0,-10],[-6,-6],[7,-3]],[[0,-3],[4,4]],["steal","fast:18"],{theirs:1}),St("Out of defence","From your box to theirs in one move.",xe,35,.36,[[0,-18],[-9,-8],[9,-6],[0,0]],[[0,-10],[-6,0],[5,4]],["pass:3","run"]),St("Two against one","Make him choose. Then do the other thing.",xe,15,.55,[[-3,4],[4,5]],[[0,13]],["pass:1","fast:6"],{ai:{gk:{r:.34,s:4.2}}}),St("Keeper starts it","He caught the ball. A long line to the striker!",xe,32,.38,[[0,-19],[8,-2],[-7,2]],[[3,-6],[-2,8],[5,10]],["high","fast:14"]),St("Again and again","Two goals. They come back every time.",S0(2),50,.35,[[0,-4],[-7,0],[7,0]],[[0,4],[3,11]],["fast:28","run"]),St("Last man","One of theirs is alone with you. Stop him, then go.",xe,38,.42,[[0,-15],[8,-4],[-8,-2]],[[0,-7],[-3,3],[4,8]],["steal","fast:20"],{theirs:1,ai:{carry:.35}}),ue("Ping pong","Up and down, up and down.",60,.44,["goals:3","run"],{us:[[0,7],[-8,-4],[8,-4]],them:[[0,-7],[8,4],[-8,4]]}),ue("Open door","They attack with everybody. Look behind them.",70,.5,["goals:2","fast:70"],{us:[[0,8],[-10,-3],[10,-3],[0,-12]],them:[[0,-9],[9,-2],[-9,-2],[0,8]],ai:{line:4,carry:.15}}),ue("Lightning FC","Three touches and they are at your goal.",85,.57,["wins:6","goals:2"],{boss:"Lightning FC",ai:{sp:6.85,carry:.15}}),St("Short or long","A corner. Send it high into the box.",xe,18,.3,[[5,16],[0,17],[-4,15],[8,12]],[[2,20],[-2,21],[4,17]],["head","fast:6"],{start:{kind:"corner",x:16.4,z:25.4}}),St("Over the wall","Three players in a wall. Bend it or lift it.",xe,18,.35,[[3,9],[-4,13],[7,14]],[[1,15],[2,15],[0,16],[-3,19]],["bend","fast:5"],{start:{kind:"free",x:3,z:10},wall:3}),St("The trick","Everybody waits for the shot. Pass it!",zi("pass:1","Pass first, then score"),22,.42,[[-4,8],[3,12],[-9,13]],[[-3,14],[-2,14],[1,17],[-6,18]],["pass:2","corner"],{start:{kind:"free",x:-4,z:9},wall:2}),St("Left corner","A corner from the left. Who gets free?",zi("head","Score with a header"),30,.38,[[-5,16],[0,17],[4,15],[-8,12]],[[-2,20],[2,21],[-4,17]],["corner","fast:9"],{start:{kind:"corner",x:-16.4,z:25.4}}),St("Quick throw","From the side line, before they are ready.",xe,26,.42,[[13,8],[5,10],[8,3],[-3,13]],[[9,11],[2,14],[-2,18]],["one","fast:12"],{start:{kind:"side",x:16.8,z:8}}),St("Their corner","Everybody back. Clear it!",Us,12,.2,[[0,-20],[-3,-21],[4,-18],[6,-13]],[[-4,-16],[1,-15]],["wins:1","fast:15"],{theirs:1,mygk:10,start:{kind:"corner",team:1,x:16.4,z:-25.4}}),St("From far out","A long way from goal, and a wall of four.",xe,22,.48,[[0,5],[-8,10],[8,10]],[[-1,11],[0,11],[1,11],[2,11],[0,18]],["far","bend"],{start:{kind:"free",x:0,z:5.5},wall:4}),ue("Golden goal","The next goal wins.",70,.5,["fast:30","clean"],{golden:1,us:[[0,7],[-10,-2],[0,-5],[10,-2],[0,-14]],them:[[0,-7],[10,2],[0,5],[-10,2],[0,14]]}),ue("Rain of crosses","Corners, throws and long balls.",70,.54,["head","goals:2"],{us:[[0,8],[-10,-1],[0,-4],[10,-1],[0,-13]],them:[[0,-8],[10,1],[0,4],[-10,1],[0,13]],ai:{long:.3}}),ue("Set Piece Kings","Dangerous from every corner. Don\u2019t give them one.",85,.6,["clean","goals:2"],{boss:"Set Piece Kings",ai:{long:.3,shoot:.1}}),St("One less","You are two, they are three. Use the whole pitch.",xe,30,.35,[[-5,2],[6,4]],[[0,9],[-5,13],[5,13]],["one","dribble"]),St("Twenty seconds","The lead is yours. Keep the ball away from them.",Us,20,.5,[[0,-10],[-8,-12],[8,-12],[0,-3]],[[-2,-5],[3,-5],[0,2],[7,-3]],["chain:5","wide"],{ai:{press:.95}}),St("Last attack","Ten seconds on the clock.",xe,10,.45,[[0,6],[-7,10],[7,10]],[[-2,12],[3,12],[0,17]],["pass:2","head"]),St("Under siege","They come from all sides. Stand together.",Us,20,.52,[[0,-15],[-5,-17],[5,-17],[0,-21]],[[0,-6],[-10,-8],[10,-8],[4,-12],[-4,-12]],["wins:3","cut"],{theirs:1}),ue("A goal down","You are losing 0\u20131. Turn it round!",70,.4,["goals:3","run"],{from:[0,1],us:[[0,8],[-9,0],[9,0],[0,-11]],them:[[0,-8],[9,2],[-9,2],[0,12]]}),ue("Four against five","One of yours is off. Everybody runs more.",65,.35,["clean","goals:2"],{us:[[0,5],[-8,-5],[8,-5]],them:[[0,-7],[9,1],[-9,1],[0,12]]}),St("Keep it calm","Tired legs, clear heads. Eight passes.",gA(8),60,.45,[[0,-8],[-9,-4],[9,-4],[0,2],[0,9]],[[-3,-2],[3,-2],[0,4],[6,5]],["wide","one"]),ue("Snow match","Cold feet, warm hearts. You are a goal down.",70,.45,["goals:3","clean2"],{from:[0,1],us:[[0,8],[-10,-1],[0,-4],[10,-1],[0,-13]],them:[[0,-8],[10,1],[0,4],[-10,1],[0,13]]}),ue("Six against seven","A full pitch and one player short.",80,.42,["clean","one"],{us:[[0,7],[-7,-14],[7,-14],[-9,-3],[9,-3]]}),ue("Night Owls","They wake up late, and then they score.",85,.7,["goals:2","clean"],{boss:"Night Owls",ai:{double:1}}),St("The big keeper","He is huge. Aim for the corner.",xe,28,.45,[[0,6],[-6,11],[6,11]],[[0,13],[-3,17],[4,17]],["corner","bend"],{ai:{gk:{r:.26,s:4.9}}}),St("The long wall","Four of them, very deep. Pull them apart.",zi("pass:4","Score after 4 passes"),55,.4,[[0,2],[-9,7],[9,7],[0,11]],[[-6,16],[0,15],[6,16],[0,20]],["wide","head"]),St("Double trouble","Two come for the ball. So one friend is free.",xe,34,.55,[[0,-2],[-8,3],[8,3],[0,9]],[[-1,4],[2,5],[0,13],[5,14]],["fast:15","pass:3"],{ai:{double:1,press:.95}}),St("Silent steps","Three circles, no mistakes.",bl([9,0],[-8,6],[4,14]),45,.55,[[0,-8],[8,-2],[-8,0],[0,6]],[[2,0],[-3,4],[4,9],[0,12]],["few:7","wide"]),St("Iron striker","He shoots like a cannon. Don\u2019t give him a second.",Us,20,.62,[[0,-13],[-7,-15],[7,-15],[0,-19]],[[0,-4],[-9,-5],[9,-5],[3,-9]],["wins:3","steal"],{theirs:1,ai:{shoot:.3,aim:.8}}),St("Far, far away","The box is full. Score from outside.",zi("far","Score from far out"),50,.38,[[0,3],[-7,7],[7,7]],[[-3,17],[3,17],[0,20]],["bend","corner"],{ai:{gk:{r:.42,s:3.5}}}),St("Goal hunters","Three goals in one minute.",S0(3),70,.42,[[0,-2],[-8,3],[8,3],[0,8]],[[-3,6],[3,6],[0,14]],["head","run"]),ue("Castle","They stay home. Be patient and use both sides.",70,.6,["wide","clean"],{us:[[0,9],[-10,1],[0,-2],[10,1],[0,-12]],them:[[0,-3],[8,9],[0,11],[-8,9],[0,16]],ai:{press:.1}}),ue("Storm","They press everywhere. One touch, next friend.",70,.66,["chain:5","goals:2"],{us:[[0,8],[-10,-1],[0,-4],[10,-1],[0,-13]],them:[[0,-8],[10,1],[0,4],[-10,1],[0,13]],ai:{press:1,double:1}}),ue("Iron Giants","Big, strong, and a keeper like a wall.",90,.82,["goals:2","head"],{boss:"Iron Giants",ai:{gk:{r:.27,s:4.9},tackle:.7,sp:6.95}}),ue("Group game one","Three points, please.",75,.55,["clean","run"],{}),St("Free kick, minute 89","Everybody holds their breath.",xe,18,.55,[[-5,8],[4,12],[-9,13]],[[-4,14],[-3,14],[-2,14],[1,18],[4,17]],["bend","top2"],{start:{kind:"free",x:-5,z:8.5},wall:3}),ue("Group game two","They know you now. Play to both sides.",75,.6,["wide","goals:2"],{ai:{mind:.85}}),St("Hold the lead","Twenty-five seconds to the quarter-final.",Us,25,.65,[[0,-9],[-7,-14],[7,-14],[0,-18]],[[0,0],[-10,-4],[10,-4],[-4,-9],[5,-9]],["wins:4","chain:4"],{theirs:1}),ue("Quarter-final","Lose and go home.",80,.64,["goals:2","one"],{ai:{wing:.2}}),St("One chance","Fifteen seconds, one move.",xe,15,.6,[[0,0],[-9,5],[9,5],[0,10]],[[-3,7],[3,7],[0,14],[-5,15]],["run","head"]),ue("Semi-final","They score first. Of course they do.",80,.6,["goals:3","head"],{from:[0,1],ai:{carry:.1}}),ue("Extra time","Golden goal. One line can win it.",80,.7,["fast:40","clean"],{golden:1}),ue("The last training","Remember everything. Then sleep well.",70,.66,["chain:6","cuts:3"],{us:[[0,8],[-10,-1],[0,-4],[10,-1],[0,-13]],them:[[0,-8],[10,1],[0,4],[-10,1],[0,13]]}),ue("Golden Lions","The final. The whole country is watching.",95,.95,["goals:2","clean"],{boss:"Golden Lions",ai:{gk:{r:.28,s:4.7}}})],vA=[["one","Give and go","Pass, run, get it back, score"],["long","Long story","Score after six passes"],["counter","Counter attack","Win the ball and score within 8 seconds"],["head","Air mail","Cross it and head it in"],["run","Through ball","Pass into a run you drew, then score"],["far","From far out","Score from outside the box"],["switch","Other side","Switch the side, then score"],["bend","Banana","Bend it round the keeper"]];var _l=.011111111111111112,{min:T0,max:f_,hypot:u_,abs:CT,PI:BT,sin:PT,cos:RT,atan2:IT,exp:DT,sign:LT}=Math,yA=(i,t,e)=>i+(t-i)*e,d_=i=>T0(1,f_(0,i));function jo(i,t=28){if(i.length<2)return null;let e=i.map(a=>[a[0],a[1]]);for(let a=0;a<3;a++)e=e.map((c,l)=>l&&l<e.length-1?[(e[l-1][0]+2*c[0]+e[l+1][0])/4,(e[l-1][1]+2*c[1]+e[l+1][1])/4]:c);let n=[0];for(let a=1;a<e.length;a++)n.push(n[a-1]+u_(e[a][0]-e[a-1][0],e[a][1]-e[a-1][1]));let s=n[n.length-1];if(s<1)return null;let r=[],o=0;for(let a=0;a<t;a++){let c=s*a/(t-1);for(;o<n.length-2&&n[o+1]<c;)o++;let l=(c-n[o])/(n[o+1]-n[o]||1);r.push([yA(e[o][0],e[o+1][0],l),yA(e[o][1],e[o+1][1],l)])}return{p:r,len:s}}var wr=(i,t)=>{let e=i.p.length-1,n=d_(t/i.len)*e,s=T0(e-1,n|0),r=n-s;return[yA(i.p[s][0],i.p[s+1][0],r),yA(i.p[s][1],i.p[s+1][1],r)]};var{min:ee,max:ne,hypot:Ot,abs:re,PI:Os,sin:Xu,cos:p_,atan2:Ns,exp:Qu,sign:br}=Math,We=(i,t,e)=>i+(t-i)*e,Gs=i=>ee(1,ne(0,i)),m_=(i,t)=>{let e=(t-i)%(2*Os);return e>Os&&(e-=2*Os),e<-Os&&(e+=2*Os),e},ki=(i,t)=>Ot(i.x-t.x,i.z-t.z),un=i=>i?-1:1,E0=[[0,8],[-7.5,-14],[7.5,-14],[-11,-2],[0,-6],[11,-2]],Wu=i=>{let t=i.p[0],e=i.p[i.p.length-1],n=i.p[i.p.length>>1],s=e[0]-t[0],r=e[1]-t[1],o=Ot(s,r)||1;return((n[0]-t[0])*r-(n[1]-t[1])*s)/o},hs=(i,t,e=0)=>{let n=[];for(let s=0;s<=12;s++){let r=s/12,o=t[0]-i[0],a=t[1]-i[1],c=Ot(o,a)||1,l=4*e*r*(1-r);n.push([i[0]+o*r+a/c*l,i[1]+a*r-o/c*l])}return jo(n)};function Ml(i,{goal:t,high:e,from:n=.115,power:s=0,head:r,s:o=1}){let a=i.len,c=i.p[i.p.length-1];if(t){let f=(r?15.5:We(20,25,Gs(a/22)))*(1+.16*s),h=(r?.15:.35)+a*.012;return{line:i,goal:t,s:o,v:()=>f,y:u=>{let d=Gs(u/a);return ne(.115,We(n,t[1],d)+h*Xu(Os*d)*(t[1]>.7?1:.4))},T:a/f,kind:"shot"}}if(e){let f=c[1]*o>15&&re(c[0])<9,h=.62+a/16.5,u=1+a*.125;return{line:i,s:o,cross:f,v:()=>a/h,y:d=>{let g=Gs(d/a);return ne(.115,We(n,f?1.75:.115,g)+4*u*g*(1-g))},T:h,kind:"high"}}let l=ee(21,9.5+a*.5),A=.34;return{line:i,s:o,v:f=>l*(1-A*Gs(f/a)),y:f=>ne(.115,n-(n-.115)*Gs(f/3)),T:a/(l*(1-A/2)),kind:"pass"}}var Tl=3.1,C0=0,Sl=class{constructor(t,e={},n=Math.random){C0=0,this.lv=t,this.rand=n,this.o={power:0,speed:0,pass:0,dribble:0,...e},this.ai={mind:.5,sp:6.2,tell:.5,press:.5,tackle:.45,aim:.5,gk:{r:.38,s:4},line:0,...t.ai||{}};let s=(l,A,f)=>({id:C0++,team:A,gk:!!f,x:l[0],z:l[1],base:[l[0],l[1]*un(A)],vx:0,vz:0,v:0,yaw:A?Os:0,ph:n(),lean:0,act:null,order:null,wait:0,think:0,cool:0,prot:0,to:null}),r=t.kind==="match",o=t.us||E0,a=t.them||E0.map(l=>[-l[0],-l[1]]);this.p=[...o.map(l=>s(l,0)),...a.map(l=>s(l,1)),s([0,-26+.8],0,!0),s([0,26-.8],1,!0)],r&&this.p.forEach(l=>{!l.gk&&l.base[1]>-1&&(l.z=-1.2*un(l.team))}),this.k=[this.p[this.p.length-2],this.p[this.p.length-1]],this.ball={x:0,y:.115,z:0,vx:0,vy:0,vz:0,owner:null,shot:null},this.f=null,this.from=.115,this.state="play",this.t=0,this.clock=0,this.time=t.time||60,this.score=(t.from||[0,0]).slice(),this.zi=0,this.events=[],this.st={passes:0,chain:0,best:0,steals:0,cuts:0,shots:0,head:0,high:0,runs:0,dribbles:0,held:0,theirs:0,goals:[],conceded:0,side:[0,0,0],switches:0,oneTwo:0},this.last=0,this.lines=0;let c=t.theirs?this.p.find(l=>l.team===1&&!l.gk&&l.id===o.length+(t.ball||0)):this.p[t.ball||0];r&&(c.x=0,c.z=-.3),this.give(c),c.prot=t.theirs?.3:1,this.spots=this.p.map(l=>[l.x,l.z,l.yaw]),this.first=c,t.start&&this.placed()}placed(){let t=this.lv.start,e=t.team||0;this.restart(t.kind,e,t.x,t.z);let n=this.rs.p,s=un(e);n.x=t.x,n.z=t.z-.42*s,n.yaw=Ns(-t.x*.5,26*s-t.z);for(let r of this.p)r.team===e&&!r.gk&&r!==n&&t.kind==="corner"&&r.to&&(r.x=We(r.x,r.to[0],.85),r.z=We(r.z,r.to[1],.85));this.rs.t=.4}again(){this.p.forEach((t,e)=>{let[n,s,r]=this.spots[e];Object.assign(t,{x:n,z:s,yaw:r,vx:0,vz:0,v:0,act:null,order:null,slow:0,cool:0,late:0,dribbling:!1,dived:!1,saved:!1})}),this.state="play",this.f=null,this.last=this.first.team,this.st.chain=0,this.give(this.first),this.first.prot=1,this.lv.start&&this.placed(),this.say("kickoff",{team:this.first.team})}ok(){let t=this.lv.goal,e=this.st;return t.t==="score"?this.score[0]>=(t.n||1)&&(!t.need||xA(t.need,this)):t.t==="hold"?this.score[1]===0:t.t==="zone"?this.zi>=t.z.length:({pass:e.best,steal:e.steals+e.cuts}[t.t]||0)>=t.n}say(t,e={}){this.events.push({type:t,...e})}spot(t,e){return e.at||[this.ball.x,this.ball.z]}team(t){return this.p.filter(e=>e.team===t&&!e.gk)}foesOf(t){return this.p.filter(e=>e.team!==t.team&&!e.gk)}get h(){return this.ball.owner}mates(t=this.h){return t?this.p.filter(e=>e.team===t.team&&e!==t&&!e.gk):[]}get mine(){let t=this.h;return this.state==="play"&&!!t&&t.team===0&&!this.f&&!(t.ready>0)}get theirs(){let t=this.h;return this.state==="play"&&!!t&&t.team===1}get danger(){let t=this.h;return!t||t.team?9:ee(...this.foesOf(t).map(e=>ki(e,t)),9)}give(t,e={}){let n=this.ball,s=this.last;if(n.owner=t,n.shot=null,n.vx=n.vy=n.vz=0,this.f=null,this.wind=0,this.from=.115,t.order=null,t.ready=e.ready??.24,t.prot=ne(t.prot,.55),t.think=this.mull(),this.intent=null,this.poss=t.team,s!==t.team){this.st.chain=0,this.turn=this.t,this.passer=null;for(let r of this.p)r.team!==t.team&&!r.gk&&(r.wait=.15+.3*this.rand());this.say("turnover",{team:t.team,p:t.id,how:e.how||""})}this.last=t.team,this.plan(),this.hold()}mull(){let t=this.ai;return We(.62,.22,t.mind)*(.8+.5*this.rand())}hold(){let t=this.ball,e=t.owner;e&&(t.x=e.x+Xu(e.yaw)*.44,t.z=e.z+p_(e.yaw)*.44,t.y=this.from)}plan(){let t=this.h||this.ball,e=this.poss,n=un(e),s=this.p.filter(a=>a.team!==e&&!a.gk),r=[],o=this.lv;for(let a of this.p.filter(c=>c.team===e&&!c.gk&&c!==this.h)){if(a.order)continue;let c=o.kind==="match",l=t.z*n,A=c?a.base[0]:We(a.x,a.base[0],.35),f=c?a.base[1]*.55+l*.62+4.5:ne(a.z*n,a.base[1]*.6+l*.4),h=null,u=-1e9;for(let d of[-5,-2.5,0,2.5,5])for(let g of[-3,0,3,6]){let m=ne(-17+1.4,ee(17-1.4,A+d)),p=ne(-22,ee(26-3.4,f+g)),b=p*n,y=p*.07-Ot(m-a.x,b-a.z)*.1-re(d)*.04-(p>20&&re(m)>9?1:0);for(let v of s)y-=ne(0,4.4-Ot(v.x-m,v.z-b))*.8;for(let v of r)y-=ne(0,6-Ot(v[0]-m,v[1]-b))*.8;y-=ne(0,4.5-Ot(t.x-m,t.z-b))*.9+ne(0,Ot(t.x-m,t.z-b)-19)*.2,y-=this.risk([t.x,t.z],[m,b],s)*.9,y>u&&(u=y,h=[m,b])}a.to=h,r.push(h)}this.planT=.8}risk(t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=Ot(s,r)||1,a=0;for(let c of n){let l=((c.x-t[0])*s+(c.z-t[1])*r)/o;if(l<.6||l>o+1.2)continue;let A=re((c.x-t[0])*r-(c.z-t[1])*s)/o,f=.65+ee(l,o)*.105;a=ne(a,Gs(1.25-A/f))}return a}aim(t,{high:e=!1}={}){let n=this.h,s=t.p[t.p.length-1],r=this.receiver(n,s[0],s[1],Ml(t,{high:e,from:this.from}).T);if(!r)return{line:t,rx:null,risk:0};let o=[r.x+r.vx*.25,r.z+r.vz*.25];if(r.order){let m=1e9;for(let p of r.order.line.p.slice(-40)){let b=Ot(p[0]-s[0],p[1]-s[1]);b<m&&(m=b,o=p)}}let a=s[0]-o[0],c=s[1]-o[1],l=Ot(a,c),A=l>.7?.7/l:1,f=o[0]+a*A-s[0],h=o[1]+c*A-s[1],u=t.p.length-1,d=l>.7&&jo(t.p.map((m,p)=>[m[0]+f*(p/u)**1.5,m[1]+h*(p/u)**1.5]))||t,g=0;if(!e){let m=Ml(d,{from:this.from}).T/d.len;for(let p of this.foesOf(n))for(let b=1;b<=12;b++){let y=d.len*b/12,v=wr(d,y);if(y<.9)continue;let E=Ot(v[0]-p.x,v[1]-p.z)-.62-this.top(p)*ne(0,y*m-.42);g=ne(g,Gs(1-E/.9))}}return{line:d,rx:r,risk:g}}kick(t,{goal:e=null,high:n=!1}={}){let s=this.h;if(!t||!s||this.f||this.state!=="play"||s.ready>0&&!s.team)return!1;!e&&!s.team&&(t=this.aim(t,{high:n}).line);let r=un(s.team),o=this.from>.9;if(e&&!s.team&&!this.exact){let h=ee(...this.foesOf(s).map(p=>ki(p,s)),9),u=(.1+.021*t.len)*(h<1.7?1.5:1)*(1-.3*ee(1,this.o.power)),d=()=>(this.rand()+this.rand()+this.rand()-1.5)*1.15,g=d()*u,m=t.p.length-1;t={p:t.p.map((p,b)=>[p[0]+g*(b/m)**1.5,p[1]]),len:t.len},e=[e[0]+g,ne(.14,e[1]+d()*u*.75)]}this.f=Ml(t,{goal:e,high:n,from:this.from,power:s.team?0:this.o.power,head:o,s:r}),this.d=0,this.kicker=s,s.order=null,this.intent=null;let a=this.ball,c=wr(t,ee(1.2,t.len*.2));s.yaw=Ns(c[0]-s.x,c[1]-s.z),s.act={type:o?"header":"strike",t:0,C:.24,lift:.18,style:e?re(Wu(t))>.7?"curl":"laces":n?"chip":"pass",foot:c[0]*r<s.x*r?1:-1,face:s.yaw,shot:e?{yaw:s.yaw,tx:e[0],ty:e[1]}:null,pow:.8,len:e?.8:.55,at:[a.x,a.z],high:n},this.wind=o?.24:{laces:.24,curl:.25,pass:.16,chip:.2}[s.act.style];let[l,A]=t.p[t.p.length-1];if(this.end=[l,A],this.rx=null,e)this.shot={p:s,from:[s.x,s.z],head:o,team:s.team},s.team||this.st.shots++;else{if(this.rx=this.receiver(s,l,A,this.f.T),this.rx){if(!n){let h=ne(s.team?.6:.5,ee(1,this.f.T/this.need(this.rx,l,A))),u=this.f.v;this.f.v=d=>u(d)*h,this.f.T/=h}this.rx.order=null}this.stray=!this.rx;for(let h of this.p)h.team===s.team&&h!==s&&!h.gk&&h!==this.rx&&(h.late=s.team||this.rx?this.f.T+.75:.3)}for(let h of this.p)h.team!==s.team&&!h.gk&&(h.wait=h.order?0:(s.team?We(.55,.95,this.ai.mind):We(.62,.34,this.ai.mind))*(.75+.5*(h.id*37%11/11)));let f=this.k[1-s.team];return f.wait=e?f.team?this.ai.gk.r:.31:0,f.dived=!1,s.team||(this.lines++,n&&this.st.high++,e||this.st.side[l<-5?0:l>5?2:1]++),this.say(e?"shot":n?"high":"pass",{team:s.team,head:o,p:s.id}),!0}receiver(t,e,n,s){let r=null,o=1e9;for(let a of this.p){if(a.team!==t.team||a===t)continue;let c=Ot(a.x-e,a.z-n),l=a.gk?[]:a.order?a.order.line.p.slice():a.team?a.to?[[a.x,a.z],a.to]:[]:a.v>1?[[a.x,a.z],[a.x+a.vx*ee(s,.7),a.z+a.vz*ee(s,.7)]]:[];if(!a.order&&l.length){let f=l[1][0]-a.x,h=l[1][1]-a.z,u=Ot(f,h)||1,d=ee(u,4.5)*Gs(((e-a.x)*f+(n-a.z)*h)/u/ee(u,4.5));c=ee(c,Ot(a.x+f/u*d-e,a.z+h/u*d-n)+.25)}else for(let f of l)c=ee(c,Ot(f[0]-e,f[1]-n));if(c>(a.team?1.9:a.gk?2:2.9)||this.need(a,e,n)>s*(a.order?1.7:1.3)+(a.team?.25:.6))continue;let A=c+.1*Ot(a.x-e,a.z-n);A<o&&(o=A,r=a)}return r}carry(t){let e=this.h;return!e||e.team||this.f||!t||e.gk?!1:(e.order={line:t,d:0,ball:!0,after:0},e.dribbling=!0,this.lines++,this.st.dribbles++,this.say("carry",{p:e.id}),!0)}run(t,e){return!e||t.team||t===this.h||t.gk?!1:(t.order={line:e,d:0,after:this.theirs?.7:1.1},t.wait=0,this.lines++,this.theirs||this.st.runs++,this.say("run",{p:t.id}),!0)}top(t){return(t.gk?5.4:t.team?this.ai.sp:6.7*(1+.1*this.o.speed))*(t===this.h?.86:t.order||t===this.rx&&this.f&&!t.team?1.12:1)*(t.slow>0?.4:1)}need(t,e,n){return ne(0,Ot(t.x-e,t.z-n)-.5)/this.top(t)+.25}go(t,e,n,s,r=1){let o=e[0]-t.x,a=e[1]-t.z,c=Ot(o,a),l=ee(this.top(t)*r,c*4.5),A=1-Qu(-n*6),f=c>.05?o/c*l:0,h=c>.05?a/c*l:0;t.vx+=(f-t.vx)*A,t.vz+=(h-t.vz)*A,t.x+=t.vx*n,t.z+=t.vz*n,t.v=Ot(t.vx,t.vz);let u=t.v>.8?Ns(t.vx,t.vz):s;if(u!==void 0){let d=m_(t.yaw,u);t.yaw+=d*(1-Qu(-n*(t.v>.8?11:7))),t.lean=ne(-1,ee(1,-d*1.4))*Gs(t.v/4)}}step(t){let e=this.ball;this.t+=t;for(let s of this.p){s.act&&(s.act.t+=t)>(s.act.len||.6)&&s.act.type!=="cheer"&&(s.act=null);for(let r of["cool","prot","slow","ready","late","hold"])s[r]>0&&(s[r]-=t)}let n=s=>Ns(e.x-s.x,e.z-s.z);if(this.state==="end"){for(let s of this.p)s.act||this.go(s,[s.x,s.z],t,n(s));this.loose(t);return}if(this.state==="goal"){for(let s of this.p)s.act||this.go(s,[s.x,s.z],t,n(s));this.loose(t),this.t-this.gt>3&&this.after();return}if(this.state==="dead"){this.dead(t,n);return}this.clock+=t,(this.planT-=t)<0&&this.plan(),this.h&&(this.h.team?this.st.theirs+=t:this.st.held+=t);for(let s of this.p)s.gk||this.mind(s,t,n);this.keeper(0,t),this.keeper(1,t),this.apart(),this.f?this.fly(t):this.h?(this.hold(),this.duel(t),this.h&&this.h.team&&this.brain(t)):(this.loose(t),this.pick(t)),this.rules()}follow(t,e,n){let s=t.order;s.d=ee(s.line.len,s.d+ne(1.2,t.v)*e*1.05);let r=wr(s.line,ee(s.line.len,s.d+1.1)),o=s.line.p[s.line.p.length-1];if(this.h===t&&!t.gk){this.go(t,r,e),s.d>=s.line.len-.35&&Ot(t.x-o[0],t.z-o[1])<.8&&(t.order=null,t.dribbling=!1,t.ready=.05,this.plan(),this.say("set",{p:t.id}));return}let a=this.h;this.theirs&&a&&ki(t,a)<2.6?(this.go(t,[a.x+a.vx*.15,a.z+a.vz*.15],e),s.hunt=!0):this.go(t,s.d>=s.line.len?o:r,e,n(t)),(s.d>=s.line.len&&Ot(t.x-o[0],t.z-o[1])<1&&(s.after-=e)<0||this.t-(s.t0??(s.t0=this.t))>5)&&(t.order=null)}mind(t,e,n){if(t.act&&["slide","stumble","strike","header"].includes(t.act.type)){this.go(t,[t.x+(t.act.type==="slide"?t.vx*.2:0),t.z+(t.act.type==="slide"?t.vz*.2:0)],e,t.yaw);return}if(this.f&&this.rx===t){let o=this.end;return!t.team&&this.wind<=0&&!this.f.cross&&this.need(t,...o)-.25>(this.f.line.len-this.d)/ne(4,this.f.v(this.d))&&(o=this.cut(t)||o),this.go(t,o,e,n(t))}if(t.order)return this.follow(t,e,n);let s=this.ball,r=this.h;if(t===r)return t.team&&this.intent&&this.intent.type==="carry"?this.go(t,this.intent.at,e):this.go(t,[t.x,t.z],e,Ns(-t.x*.4,26*un(t.team)-t.z));if(!r&&!this.f&&this.p.filter(a=>a.team===t.team&&!a.gk&&!(a.late>0)).sort((a,c)=>ki(a,s)-ki(c,s))[0]===t)return this.go(t,[s.x+s.vx*.3,s.z+s.vz*.3],e);if(t.team===this.poss)return this.go(t,t.to||[t.x,t.z],e,n(t),this.f?1:.8);if(t.hold>0)return this.go(t,[t.x,t.z],e,n(t));if(t.wait>0)return t.wait-=e,this.go(t,[t.x+t.vx*.3,t.z+t.vz*.3],e,n(t),.5);if(this.f&&!this.wind){let o=this.cut(t);if(o)return this.go(t,o,e,n(t))}this.go(t,this.guard(t),e,n(t),t===this.press?1:.86)}shape(t){let e=this.p.filter(h=>h.team===t&&!h.gk),n=this.p.filter(h=>h.team!==t&&!h.gk),s=un(t),r=this.h||{x:this.end&&this.f?this.end[0]:this.ball.x,z:this.end&&this.f?this.end[1]:this.ball.z},o=new Map,a=e.filter(h=>!h.order&&!(h.slow>0)),c=a.slice().sort((h,u)=>ki(h,r)-ki(u,r)),l=c[0];this.press=l,this.press2=t&&this.ai.double?c[1]:null;let A=a.filter(h=>h!==l&&h!==this.press2),f=n.filter(h=>h!==this.h).sort((h,u)=>h.z*s-u.z*s);for(let h of f){if(!A.length)break;let u=0,d=1e9;A.forEach((g,m)=>{let p=ki(g,h);p<d&&(d=p,u=m)}),o.set(A[u],h),A.splice(u,1)}this.marks=o,this.markT=this.t,this.markTeam=t}guard(t){let e=t.team,n=un(e);(this.markT===void 0||this.t-this.markT>.35||this.markTeam!==e)&&this.shape(e);let s=this.h||{x:this.ball.x,z:this.ball.z},r=-26*n,o=(f,h)=>[We(f.x,0,h),We(f.z,r,h)];if(t===this.press){let f=Ot(s.x,s.z-r),h=this.ai,u=e===0,d=this.h&&this.h.gk,g;d?g=7:u?g=f<9?.9:f<14?1.6:2.5:g=h.press>.35||f<17?.55:We(5,2,h.press/.35);let m=g/(f||1);return o(s,ee(.8,m))}if(t===this.press2){let f=o(s,.12);return[f[0]+(s.x>0?-1.6:1.6),f[1]]}let a=this.marks.get(t),c=this.ai,l=e?We(.3,.14,c.mind):.24;if(a){let f=o(a,l),h=this.ball,u=e?this.learn():0,d=We(f[0],h.x,.12)+u,g=We(f[1],h.z,.06);return e&&c.line&&(g=ne(g,c.line)),[d,g]}let A=this.ball.z*n;return[t.base[0]*.7+this.ball.x*.25,n*ne(-20,t.base[1]*.6+A*.5-5)]}learn(){let t=this.st.side,e=t[0]+t[1]+t[2];return e<5?0:(t[2]-t[0])/e*3.2*this.ai.mind}cut(t){let e=this.f,n=null;for(let s=0;s<=14;s++){let r=We(this.d,e.line.len,s/14),o=wr(e.line,r);if(e.y(r)>1.7)continue;let a=(r-this.d)/ne(4,e.v(r));if(ne(0,Ot(o[0]-t.x,o[1]-t.z)-.4)/this.top(t)+.05<=a)return o}return e.goal?null:Ot(this.end[0]-t.x,this.end[1]-t.z)<6?this.end:null}duel(t){let e=this.h;if(!(e.gk||e.prot>0))for(let n of this.foesOf(e)){if(n.cool>0||n.act||ki(n,e)>(n.order?1.15:.92))continue;let s=!!e.dribbling,r;if(n.team?r=s?We(.62,.4,this.o.dribble)*(.6+this.ai.tackle):.45+.5*this.ai.tackle:r=n.order?.72+.12*this.o.dribble:Ot(e.x,e.z+26)<10?.3:.12,n.cool=1.2,this.rand()<r){n.act={type:"poke",t:0,len:.3},n.order=null,n.team||this.st.steals++,e.slow=.7,e.dribbling=!1,e.order=null,this.say("steal",{p:n.id,from:e.id,team:n.team}),this.give(n,{how:"tackle"});return}n.act={type:"stumble",t:0,len:.6},n.order=null,n.slow=.8,e.prot=.5,this.say("beat",{p:e.id,by:n.id})}}brain(t){let e=this.h,n=this.ai;if(e.ready>0)return;if(this.intent){let l=this.intent;if(l.t-=t,l.type==="carry"){(l.t<=0||ki(e,{x:l.at[0],z:l.at[1]})<.5)&&(this.intent=null,e.think=.1);return}if(l.t>0)return;if(l.type==="pass"){let u=l.p,d=this.lead(u);if(this.risk([e.x,e.z],d,this.foesOf(e))>.45&&!l.high&&this.rand()<n.mind&&!l.again){this.intent=null,e.no=u,e.think=.12,this.say("rethink");return}let m=We(1.5,.2,n.mind);this.kick(hs([this.ball.x,this.ball.z],[ne(-17+.6,ee(17-.6,d[0]+(this.rand()-.5)*m)),d[1]+(this.rand()-.5)*m],(this.rand()-.5)*.8),{high:l.high});return}let A=We(1.5,.35,n.aim),f=l.at[0]+(this.rand()-.5)*A*2,h=ne(.15,l.at[1]+(this.rand()-.5)*A);this.kick(hs([this.ball.x,this.ball.z],[f,-26],(this.rand()-.5)*1.4),{goal:[f,h]});return}if((e.think-=t)>0)return;let s=this.foesOf(e),r=Ot(e.x,e.z+26),o=ee(...s.map(l=>ki(l,e)),9),a=[];if(!e.gk){if(r<19){let l=(this.k[0].x>0?-1:1)*(1.2+this.rand()*.9),A=this.risk([e.x,e.z],[l,-26],s);a.push({type:"shot",at:[l,.3+this.rand()*1.5],v:1.42-r*.052-A*.65-re(e.x)*.02})}}for(let l of this.p.filter(A=>A.team===1&&A!==e&&!A.gk)){let A=this.lead(l),f=Ot(A[0]-e.x,A[1]-e.z);if(f<3||f>26)continue;let h=this.risk([e.x,e.z],A,s),u=ee(...s.map(m=>Ot(m.x-A[0],m.z-A[1])),6),d=e.z-A[1],g=A[1]<-16&&re(A[0])<8;a.push({type:"pass",p:l,v:.42+d*.024+u*.045-h*.85-(e.no===l?.5:0)-f*.004}),f>9&&a.push({type:"pass",high:!0,p:l,v:.22+d*.02+u*.06+(g&&re(e.x)>7?.32:0)-(e.no===l?.5:0)})}if(!e.gk)for(let l of[-3,0,3]){let A=[ne(-16,ee(16,e.x+l)),ne(-22,e.z-4.5)],f=ee(...s.map(h=>Ot(h.x-A[0],h.z-A[1])),6);a.push({type:"carry",at:A,v:.24+f*.085-re(l)*.01-(o<1.4?.1:0)-(r<8?.3:0)})}for(let l of a)l.v+=l.type==="shot"?n.shoot||0:l.type==="carry"?n.carry||0:(l.high?n.long||0:n.short||0)+(n.wing&&re(l.p.x)>8?n.wing:0);for(let l of a)l.v+=(this.rand()-.5)*We(.55,.1,n.mind);a.sort((l,A)=>A.v-l.v);let c=a[0];if(!c){e.think=.3;return}e.no=null,c.t=c.type==="carry"?.95:c.type==="shot"?n.tell*.8:n.tell*(o<2?.7:1),c.type==="pass"&&(c.at=this.lead(c.p)),this.intent=c,this.say("intent",{kind:c.type})}lead(t){let e=un(t.team),n=t.to||[t.x,t.z],s=Ot(n[0]-t.x,n[1]-t.z)||1,r=ee(1,3.2/s);return[We(t.x,n[0],r),We(t.z,n[1],r)]}fly(t){let e=this.ball,n=this.f,s=this.kicker;if(this.wind>0){if(this.wind-=t,e.owner){this.hold(),s.act&&(s.act.at=[e.x,e.z]);for(let h of this.foesOf(s))if(!s.gk&&!(s.prot>0)&&!(h.cool>0)&&ki(h,s)<.7&&this.rand()<t*2)return this.f=null,s.act=null,this.say("steal",{p:h.id,from:s.id,team:h.team}),h.team||this.st.steals++,this.give(h,{how:"tackle"})}if(this.wind>0)return;this.wind=0,e.owner=null,e.free=0,s.dribbling=!1,this.say("hit",{goal:!!n.goal,head:this.from>.9,team:s.team})}let r=e.x,o=e.y,a=e.z;this.d+=n.v(this.d)*t;let c=wr(n.line,this.d);e.x=c[0],e.z=c[1],e.y=n.y(this.d),e.vx=(e.x-r)/t,e.vy=(e.y-o)/t,e.vz=(e.z-a)/t,e.free+=t;let l=n.s;if(e.free>.1)for(let h of this.foesOf(s)){if(h.act&&h.act.type==="stumble")continue;let u=n.goal?.42:h.order?.95:h.team?.62:.46;if(Ot(h.x-e.x,h.z-e.z)<u&&e.y<(n.goal?1.7:1.75)){if(n.goal){e.vx*=-.25,e.vz*=-.3,e.vy=2,this.f=null,e.shot=null,this.touch=h.team,this.say("block",{p:h.id,team:h.team});return}return h.act={type:e.y>1.2?"head":"trap",t:0,len:.3},h.team||this.st.cuts++,this.say("cut",{p:h.id,team:h.team}),this.give(h,{how:"cut"})}}if(n.goal)return this.d>=n.line.len||e.z*l>=26?this.mouth():void 0;let A=this.k[1-s.team];if(Ot(A.x-e.x,A.z-e.z)<1.15&&e.y<2.4&&re(e.z)>17)return A.act={type:"claim",t:.15,C:.2,len:.9,x:e.x,y:e.y,z:e.z},this.say("claim",{team:A.team}),this.give(A,{how:"keeper",ready:.6});let f=this.rx;if(f){let h=Ot(f.x-e.x,f.z-e.z),u=this.d/n.line.len;if((u>(n.cross?.86:.5)&&h<(f.team||n.cross?.85:1)||u>=1&&h<1.25)&&e.y<2.2)return this.take(f)}if(!n.cross&&e.free>.18&&e.y<1.1){for(let h of this.p)if(h.team===s.team&&h!==s&&h!==f&&!(h.act&&h.act.type==="stumble")&&Ot(h.x-e.x,h.z-e.z)<.55)return this.rx=h,this.take(h)}if(this.d>=n.line.len){this.f=null,this.touch=s.team,this.stray&&this.say("stray",{team:s.team});let h=s.team?.85:this.stray?.5:.3;e.vx*=h,e.vz*=h,e.vy=ee(0,e.vy)*-.4}}take(t){let e=this.ball,n=e.y,s=un(t.team),r=this.kicker,o=this.f,a=t.z*s>15&&re(t.x)<9;if(!t.team){let l=this.st;l.passes++,l.chain++,l.best=ne(l.best,l.chain),re(o.line.p[0][0]-e.x)>15&&l.switches++,this.passer===t&&r!==t&&l.oneTwo++,this.passer=r,this.say("pass-ok",{p:t.id,n:l.chain})}let c=n>1.15&&a&&!t.gk;if(this.give(t,{ready:c?0:.3}),!t.gk){if(c){if(this.from=1.78,t.x=e.x,t.z=e.z-.1*s,t.yaw=Ns(-t.x,26*s-t.z),t.vx=t.vz=0,t.prot=9,this.hold(),this.say("header",{p:t.id,team:t.team}),t.team){let l=(this.rand()*2-1)*2.9;this.kick(hs([e.x,e.z],[l,-26]),{goal:[l,.3+this.rand()*1.6]})}return}t.act={type:"trap",t:0,len:.22}}}mouth(){let t=this.ball,e=this.f,n=e.s,[s,r]=e.goal,o=this.k[1-this.kicker.team];this.f=null,t.x=s,t.y=r,t.z=26*n,this.touch=this.kicker.team;let a=this.kicker.team;if(o.saved){if(t.z=(26-.7)*n,re(s-o.x)<.8&&r<1.7)return this.say("save",{team:o.team,held:!0}),this.give(o,{how:"keeper",ready:.9});t.vx=(s>=o.x?1:-1)*4,t.vz=-3.2*n,t.vy=2.2,this.touch=o.team,this.say("save",{team:o.team});return}if(re(re(s)-2.6)<.12&&r<2.15+.1||re(r-2.15)<.11&&re(s)<2.6){t.vx*=-.3,t.vz*=-.4,t.vy=1.5,t.z-=.3*n,this.say("post",{team:a});return}if(re(s)>2.6||r>2.15){this.say("miss",{team:a}),t.vx*=.4,t.vz*=.4;return}this.score[a]++;let c=this.shot;a?this.st.conceded++:(this.st.goals.push({p:c.p.id,x:s,y:r,head:c.head,from:c.from,bend:re(Wu(e.line)),chain:this.st.chain,t:this.clock}),c.head&&this.st.head++),this.state="goal",this.gt=this.t,this.scorer=c.p,this.say("goal",{team:a,p:c.p.id,x:s,y:r})}after(){let t=this.lv.kind==="match",e=this.scorer.team===0;if(!t)return!e||this.lv.goal.t==="hold"||this.clock>=this.time||this.ok()&&this.lv.goal.t==="score"?this.finish():this.again();if(this.clock>=this.time||this.lv.golden)return this.finish();this.kickoff(1-this.scorer.team)}kickoff(t){for(let n of this.p){let s=un(n.team);n.act=n.order=null,n.x=n.base[0],n.z=n.gk?n.base[1]*s:ee(n.base[1],-1.2)*s,n.vx=n.vz=n.v=0,n.yaw=n.team?Os:0,n.dived=n.saved=!1,n.slow=n.cool=0,n.dribbling=!1}let e=this.team(t)[0];e.x=0,e.z=-.3*un(t),this.state="play",this.f=null,this.last=t,this.give(e),e.prot=1.4,this.say("kickoff",{team:t})}loose(t){let e=this.ball;if(e.owner)return;e.vy-=9.8*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<.115&&(e.y=.115,e.vy=re(e.vy)*.5,e.vy<.5&&(e.vy=0),e.vx*=.92,e.vz*=.92);let n=Qu(-t*.75);if(e.vx*=n,e.vz*=n,this.state==="goal"){let s=br(e.z);re(e.z)>26+1.05&&(e.z=s*(26+1.05),e.vz*=-.15,e.vx*=.4),re(e.x)>2.6-.12&&re(e.z)>26&&(e.x=br(e.x)*(2.6-.12),e.vx*=-.2)}}pick(){let t=this.ball;if(t.y>1.3)return;let e=null,n=.8;for(let s of this.p){if(s.act&&["dive","stumble"].includes(s.act.type)&&s.act.t<.8)continue;let r=Ot(s.x-t.x,s.z-t.z)-(s.order?.25:0);r<n&&!(s.gk&&re(s.z)<18)&&(n=r,e=s)}e&&(this.say("pickup",{p:e.id,team:e.team}),this.give(e,{how:"loose"}))}rules(){let t=this.ball;if(!this.f&&!t.owner){if(re(t.x)>17+.1)return this.restart("side",1-(this.touch??0),br(t.x)*(17-.15),ne(-24,ee(24,t.z)));if(re(t.z)>26+.1){let s=t.z>0?1:0;return this.touch===s?this.restart("corner",1-s,br(t.x||1)*(17-.6),br(t.z)*(26-.6)):this.restart("goalkick",s,0,0)}}else if(this.f&&!this.f.goal&&(re(t.x)>17+.1||re(t.z)>26-.05)){this.f=null,this.touch=this.kicker.team,t.z=br(t.z)*ee(re(t.z),26+.2);return}if(this.f&&this.f.goal||this.state!=="play")return;let e=this.lv.goal,n=this.st;if(e&&this.lv.kind!=="match"&&(e.t==="zone"&&this.h&&!this.h.team&&!this.f&&Ot(this.h.x-e.z[this.zi][0],this.h.z-e.z[this.zi][1])<Tl&&(this.zi++,this.say("zone",{n:this.zi})),(e.t==="zone"||e.t==="pass"||e.t==="steal")&&this.ok()))return this.finish();this.clock>=this.time&&!this.f&&this.finish()}finish(){if(this.state==="end")return;this.state="end",this.et=this.t;let t=this.lv.goal,e=this.st;this.won=this.lv.kind==="match"?this.score[0]>this.score[1]:this.ok(),this.say("end",{won:this.won})}restart(t,e,n,s){let r=this.ball;this.f=null,this.intent=null,r.shot=null;let o;t==="goalkick"?(o=this.k[e],n=o.x*.3,s=-un(e)*(26-3.2)):o=this.p.filter(a=>a.team===e&&!a.gk).sort((a,c)=>Ot(a.x-n,a.z-s)-Ot(c.x-n,c.z-s))[0];for(let a of this.p)a.order=null,a.dribbling=!1;if(Object.assign(r,{owner:null,x:n,z:s,y:.115,vx:0,vy:0,vz:0}),this.poss=e,this.rs={kind:t,T:e,p:o,x:n,z:s,t:0},t==="free"&&this.lv.wall){let a=this.lv.wall;this.rs.wall=this.p.filter(c=>c.team!==e&&!c.gk).sort((c,l)=>Ot(c.x-n,c.z-s)-Ot(l.x-n,l.z-s)).slice(0,a);for(let c of this.rs.wall)c.wait=0}if(this.state="dead",this.say("out",{kind:t,team:e}),t==="corner"){let a=un(e),c=[[-1.8,20],[2.4,26-7.5],[-4.8,26-9.5],[5.5,15],[0,13]],l=0;for(let A of this.p)if(A.team===e&&!A.gk&&A!==o){let f=c[l++%5];A.to=[f[0],f[1]*a]}}else this.ball.owner=null,this.plan()}dead(t,e){let n=this.rs;n.t+=t;for(let s of this.p){if(s===n.p){let r=un(s.team),o=n.kind==="side"?br(n.x)*.35:n.kind==="corner"?br(n.x)*.3:0;this.go(s,[n.x+o,n.z-(n.kind==="side"?0:.42*r)],t,e(s),1.5);continue}if(s.gk){this.keeper(s.team,t);continue}if(s.team===n.T)this.go(s,s.to||[s.x,s.z],t,e(s),1.25);else{let r=this.guard(s),o=n.wall?n.wall.indexOf(s):-1;if(o>=0){let c=-n.x,l=-26*un(s.team)-n.z,A=Ot(c,l)||1,f=(o-(n.wall.length-1)/2)*.72;this.go(s,[n.x+c/A*6+l/A*f,n.z+l/A*6-c/A*f],t,e(s),1.4);continue}let a=Ot(r[0]-n.x,r[1]-n.z);if(a<4.5){let c=4.5/(a||1);r=[n.x+(r[0]-n.x)*c*.99,n.z+(r[1]-n.z)*c]}this.go(s,r,t,e(s),1.15)}}if(this.apart(),n.t>1.15&&Ot(n.p.x-n.x,n.p.z-n.z)<.9||n.t>2.6){let s=n.p;if(Ot(s.x-n.x,s.z-n.z)>.9&&(s.x=n.x,s.z=n.z-.42*un(s.team)),s.yaw=Ns(-s.x*.5,26*un(s.team)-s.z),s.vx=s.vz=0,this.state="play",this.last=n.T,this.give(s),s.prot=1.6,n.wall)for(let r of n.wall)r.order=null,r.cool=1.2,r.hold=1.1;this.say("restart",{kind:n.kind,team:n.T})}}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,c=Ot(o,a);if(c<.62){let l=(.62-c)/2/(c||.01),A=(o||.01)*l,f=a*l;s!==this.h&&(s.x-=A,s.z-=f),r!==this.h&&(r.x+=A,r.z+=f)}}for(let e of t)e.x=ne(-17-.5,ee(17+.5,e.x)),e.z=ne(-26-.2,ee(26+.2,e.z))}keeper(t,e){let n=this.k[t],s=this.ball,r=un(t),o=-26*r,a=Ns(s.x-n.x,s.z-n.z);if(n===this.h)return this.go(n,[n.x,n.z],e,r>0?0:Os);if(n.act&&n.act.type==="dive")return;if(n.act)return this.go(n,[n.x,n.z],e,a);let c=this.f;if(!(c&&c.goal&&this.kicker.team!==t&&this.wind<=0)){if(!c&&!this.h&&re(s.z)>19&&s.z*o>0&&re(s.x)<9){let x=Ot(n.x-s.x,n.z-s.z),_=ee(...this.p.filter(I=>I.team!==t&&!I.gk).map(I=>Ot(I.x-s.x,I.z-s.z)),9);if(x<_+.8)return this.go(n,[s.x,s.z],e,a)}if(c&&c.cross&&this.kicker.team!==t&&this.end&&Ot(this.end[0]-n.x,this.end[1]-n.z)<3)return this.go(n,this.end,e,a);let v=Ot(s.x,s.z-o),E=ee(2.6,ne(.6,(28-v)*.11)),T=Ns(s.x,re(s.z-o));return n.saved=n.dived=!1,this.go(n,[ne(-1.95,ee(1.95,Xu(T)*(E+1.4))),o+r*E],e,a)}if(n.wait-=e,this.go(n,[n.x,n.z],e,a),n.wait>0||n.dived)return;let l=t?this.ai.gk:{s:4.5+.4*(this.lv.mygk||0)},A=ne(.05,(c.line.len-this.d)/c.v(this.d)-re(n.z-o)/c.v(0)),f=c.goal[0],h=c.goal[1],u=ee(.16,re(Wu(c.line))*.055),d=Ot(f-n.x,ne(0,re(h-1)-.35)*.95),g=.52+ne(0,A-u)*l.s,m=d<g&&d<2.75&&re(f)<2.6+.1&&h<2.15+.1,p=ee(1,(g+.15)/(d||1)),b=m?f:n.x+(f-n.x)*ee(.86,p),y=m?h:We(1,h,ee(.86,p));n.dived=!0,n.saved=m,n.act={type:"dive",t:0,D:ne(.16,A),len:1.5,dir:(f-n.x)/2.4*(t?1:-1),high:h,G:[b,y,n.z],x0:n.x,z0:n.z,saved:m},s.shot={keeper:n,met:!0,t:0}}};var B0={mid:[0,7800],low:[15600,2994],head:[21588,4497],headS:[30584,780],hair_short:[32144,5100],hair_side:[42344,5100],hair_mop:[52544,5100],hair_tail:[62744,5100],hair_curly:[72944,5100],hair_flat:[83144,5100],hair_puffs:[93344,5100]};var Zr={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var li=O,Sr=qe,v_=ei,he={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},$o=.085,P0=Zr.names,Mr=P0.map(i=>new li(...Zr.bones[i])),Zn=i=>P0.indexOf(i),HT=new li(1,0,0),VT=new li(0,1,0),QT=new li(0,0,1),WT=35*Math.PI/180,XT={th:Mr[Zn("thighL")].distanceTo(Mr[Zn("shinL")]),sh:Mr[Zn("shinL")].distanceTo(Mr[Zn("footL")]),ua:Mr[Zn("armL")].distanceTo(Mr[Zn("foreL")]),fa:Mr[Zn("foreL")].distanceTo(Mr[Zn("handL")])},YT=new li,qT=new li,JT=new li,KT=new li,ZT=new li,jT=new Sr,$T=new Sr,tE=new Sr,eE=new v_,nE=new Ft;var jr=()=>{let i=new Float32Array(he.N);return i[he.L]=.095,i[he.R]=-.095,i[he.L+1]=i[he.R+1]=$o,i};var iE=new Sr,sE=new Sr,rE=new Sr,oE=new Sr,aE=new li,lE=new li,cE=new li,hE=new Sr,AE=new li,fE=new li;var uE={L:Zn("thighL"),R:Zn("thighR"),AL:Zn("armL"),AR:Zn("armR")},dE=Zn("head"),pE=Zn("handL"),mE=Zn("handR");var{sin:vE,cos:yE,abs:wE,min:y_,max:w_,PI:R0,exp:bE,sign:_E,hypot:ME,atan2:SE}=Math,TE=R0*2,Un=i=>y_(1,w_(0,i)),Dt=(i,t,e)=>(e=Un((e-i)/(t-i)),e*e*(3-2*e)),we=(i,t,e)=>i+(t-i)*e,EE=R0/180;var I0=(i,t,e,n)=>{for(let s=0;s<he.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var D0={power:{q0:-1,n:142,d:"AQCj/xEAOgCmAtH/IAE8B9H+qf9gBisBiQHR/gz+EAItASUA1f1QA6n8pwmtA2YFkf61BJoBZPTYAwwAlgDL+3AIAAAAAAAAAAAAAAAAAAAAALMKted1+QEAnv8RABwAsgLS//kAUAfP/oj/dgYVAYwBn/4S/iMCKwEdAOf9PgPh/DQJAQPKBIP+FgWxAaP0BgQDAJQAwvtSCAAAAAAAAAAAAAAAAAAAAACwCuvnaPkBAJf/EgAiAMUC5f+zAEQHwv5d/4sGAQGPAWz+G/4ZAhIBEQD6/SYDH/2gCHcCSgRs/k8FzwEW9UME3P+VALH7OggAAAAAAAAAAAAAAAAAAAAArQoh6Fv5AQCO/xIABADaAtz/fQBQB7D+Q//FBu4AkgE7/h7+9gELAQUAD/4KA2L9VggSA5MEUf6bBfcBqfWLBMn/iACY+ygIAAAAAAAAAAAAAAAAAAAAAKkKVuhN+QEAhf8TAO//7QLp/z4ASgel/if/zQbZAJYBCv47/twB6wD6/yT+6QKr/QYH6wGiAzb+yQUaAk322gSl/4QAdvsUCAAAAAAAAAAAAAAAAAAAAACjCo3oP/kBAH3/EwD2/+8C4/8SAGoHnv4H/9oGxACcAdb9Y/4MAu0A7P84/sYC9v3VBT8BDwMg/hYGPQL19i4Fp/99AEv7/AcAAAAAAAAAAAAAAAAAAAAAnArF6DH5AAB1/xMA+P/8Avf/0/9vB5j+7/7bBq8AogGh/X7+GwLwANz/Sv6hAkT+8gRCAfgCDP5BBmACmfeABZf/fwAY+9sHAAAAAAAAAAAAAAAAAAAAAJUK/+gk+QAAb/8TAOT/8wL1/4b/jAd//tT+8AaaAKkBa/2x/kAC+wDO/1r+fQKV/t4D3gCaAvj9gAadAjL4ywWg/3IA4PrBBwAAAAAAAAAAAAAAAAAAAACLCjvpFvkAAGn/EwDU//wC/f9J/5sHcf68/vwGhQCwATP95f5LAv4AyP9n/loC6P7aAqsAZALh/a8G0AK8+BsGlP9pAKT6tAcAAAAAAAAAAAAAAAAAAAAAgAp46Qn5AABk/xQAvv8SAwcAJ//NB2f+nP7eBnIAuQH8/Dz/gwIDAcv/cP44Aj7/sAFLACgCxf0BBwEDNPl+BqP/VwBo+q8HAAAAAAAAAAAAAAAAAAAAAHUKtOn9+P//YP8UAL3/IAMNAOb+3Qda/nL+5AZhAMMBxPyF/4wC/QDS/3j+GQKY/6kAHAAMAqT9Ngc5A5f52gaS/1QAMPqtBwAAAAAAAAAAAAAAAAAAAABoCvDp8fj//13/FAC9/ycDFACl/usHUP5R/voGUgDPAYr81P+FAusA1P9+/v0B8v+g/8//9gGA/WwHdwPn+RwHgf9TAP/5qQcAAAAAAAAAAAAAAAAAAAAAWgov6ub4//9b/xUAyv8/AxoAcP4LCDf+JP71BkQA3AFQ/DcAgwLZAM7/gv7mAUwAs/6o//ABWf2rB8ADJvpNB4H/PwDY+aYHAAAAAAAAAAAAAAAAAAAAAEsKberb+P//Wv8VAMb/UAMmACn+CQgw/uP9fAc4AOsBGfyjAJoC3wDB/4b+0wGlAN79eP/wATT9vwfxA1n6eQdf/0kAvPmpBwAAAAAAAAAAAAAAAAAAAAA6Cq3q0fj//1r/FgDF/3QDIgDy/RUIKv7G/RkHLQD8AeD7HAGWAtsAtf+J/sQB9wA1/VP/6wET/dwHGwSF+qkHRv9OAKv5tQcAAAAAAAAAAAAAAAAAAAAAKQrw6sf4/v9Z/xYA/v9rA0oAwP0jCDf+pf1HByIADgKj+6gBkALCALH/iv65AUIBlPwo//IB+/zuBykErvrfByz/YgCm+dEHAAAAAAAAAAAAAAAAAAAAABcKN+u9+P7/Vv8XAAQAkgNMAJT9QQgp/pP9TwcXACECZvtfAqMCwAC4/43+sQGDAWr86f7hAe38BQhQBNf6Dwgc/1sAqvn5BwAAAAAAAAAAAAAAAAAAAAADCn7rs/j+/1L/FwD3/58DWABq/VIILv50/Y8HEAA1Ain7KQOZAq4Ayv+U/qwBtgFy/K3+xwHo/A4IbwT8+i0IA/9lALf5IQgAAAAAAAAAAAAAAAAAAAAA7QnG66r4/v9Q/xcAEQChA00AV/1zCDH+Tf2NBwsASwLr+gMEfQKRAOf/nP6qAdQBovzC/sIB7PwZCJYEFfteCAD/XQDJ+U0IAAAAAAAAAAAAAAAAAAAAANQJE+yg+P//TP8XAI4AnwM3ADn9hgg2/kT9kgcLAGICq/oCBVkCbgAMAKX+qQHbAcj8Uf6yAff8/AeuBBr7tgj1/l4A4PmJCAAAAAAAAAAAAAAAAAAAAAC4CWHslvgAAEX/FwCBALIDEgDz/I8INv4v/aAHCwB6AnT69wUdAlQAOQCw/qkBxwFo/Vf+jQEI/cUHyAQD+w4J8f5zAPr5vwgAAAAAAAAAAAAAAAAAAAAAmgmv7Iz4AAA6/xgANwC+AwkA1PycCEX+L/21BwgAkwJC+ikHEQJOAHAAvP6qAZcBNv6T/mIBG/2NB9QE0PpqCQL/gQAU+uQIAAAAAAAAAAAAAAAAAAAAAHsJ/+yB+AEALv8YAAEAywPb/6D8mAg+/gv9vQf//6wCE/qcCD0CYACuAMX+qQFLAfP+5f48ASr9NQfqBIL6yAkV/4cALfoQCQAAAAAAAAAAAAAAAAAAAABZCVTtdvgBACP/FwAPALIDyP+A/HsIV/4f/dAH9f/HAuv5IAqUAo0A9QDI/qgB8ABJ/zX/QQEv/c0G5gQd+hAKHP+pAEL6RgkAAAAAAAAAAAAAAAAAAAAANwmv7Wv4AgAZ/xgAPQC7A8f/ivxjCIH+Jf3rB+z/5gLR+fwLIAPmAEQBxf6kAZUAW/8I/0oBKv1rBuIEpvlOCj3/wQBW+nIJAAAAAAAAAAAAAAAAAAAAABUJC+5f+AIADf8XACQAsAO5/3/8Qwik/jn9/wfk/woDw/nyDSkEqwGcAbv+owE5AIj//P5nARv98AXtBCL5hgpu/9wAbPqjCQAAAAAAAAAAAAAAAAAAAADzCGbuU/gCAP7+FwAAAJ4DoP+T/DgIxv5V/RQI2/80A7750A/yBSID/AGt/qcB3//V/8v+fQEI/YkFEQWS+KMKtv/tAIn69AkAAAAAAAAAAAAAAAAAAAAA0QjB7kf4BADw/hYA9/+EA2L/qvwhCAP/dv0OCNb/XwPM+XIRtQl0BmMCnf6zAYf/XwCj/pUB9/wKBSYF+PeZCgIAHAGy+koKAAAAAAAAAAAAAAAAAAAAAK8IHO87+AYA4/4VAPP/VwMR/7z8JAgp/6/9DQjT/44D8/lhEtsMXAnTAo7+xQE1/woBRf6AAev8kgRiBVX3kwp8AD8B5/qbCgAAAAAAAAAAAAAAAAAAAACNCHbvMPgIANX+FADZ/x8DyP7a/DQIUv/l/QUI0/+/AzD6lBNlDtcKSAOF/tkB6P6uASz+cAHo/BwErQWq9qMKFAFvASb78goAAAAAAAAAAAAAAAAAAAAAbAjM7yX4CwDH/hQAwv8WA0v+4/w0CH3/Gf4KCNb/6wOD+sQTOwyWCL8DfP7tAZ7+rAI7//gB7Px9A/gF+fXFCrYBrgFq+0ILAAAAAAAAAAAAAAAAAAAAAEwIIPAb+AwAuP4TAO7/AwMj/hH9VAiQ/0b+DQja/wwE6frqE5YKswYxBGn+AQJS/g0DJP5ZAff8+AJkBkb12wqPAsgBrvuACwAAAAAAAAAAAAAAAAAAAAAwCHbwEvgMAKr+EwDv/wEDG/5T/WQItP+E/goI5f8eBGH7mBOQCE8EmgRQ/hACBP7VAxv+WAEJ/VkCvwaS9OMKXQPxAe77wQsAAAAAAAAAAAAAAAAAAAAAFAjP8Ar4DACe/hMAzf8JAw3+j/1UCNL/yv4BCPf/HQTm++ISSAauAfQEOP4ZArL9XwTX/ScBH/2vATQH4PPECgAEFwIp/BUMAAAAAAAAAAAAAAAAAAAAAPkHK/EE+AwAmf4UAL7/FwMB/uD9Mgj1//z+5wcRAAsEcPyCEYIEyP8/BSD+IAJW/cAEtv0KATb9AwGpBy/zmwpuBDsCXvyKDAAAAAAAAAAAAAAAAAAAAADcB4vxAPgOAJr+FACm/ywDvP1A/hQI8P8o/8QHMwDpAwD9+w+mA8r+eAUN/iQC8fzrBMH9/QBL/VMAMQiA8n4KsAQzAo38Jg0AAAAAAAAAAAAAAAAAAAAAvAfw8f73DwCj/hQAe/8nA4r9iP4DCNz/SP+1B1kAuQOY/UcOMwNM/qAF+f0nAoL8HAXz/Q4BYf2v/5wI2PFtCtIEJAKz/OMNAAAAAAAAAAAAAAAAAAAAAJgHYPL+9xAAtP4WAHf/awNT/ST/ygfe/27/qAeFAH4DOf5KDDkDZf61BeH9MwIN/GoFXv5YAX39Jv8DCTzxWwqUBCMC0PyxDgAAAAAAAAAAAAAAAAAAAABwB9vyAfgTAMr+FAAY//wC2/zF/3sH4f96/6gHugA7A+j+AAo5A4X+tgXJ/UoCj/sdBkv+PAGj/ar+ZQm28DoKHwQuAuT8bg8AAAAAAAAAAAAAAAAAAAAAQwde8wb4FgDj/hMAPf/2Amj8aQAUB9f/dv/BB/kA+AKb/+UHzQJ8/qYFs/1tAhv7NgdD/jcB2P02/skJTvAVCowDOALv/PYPAAAAAAAAAAAAAAAAAAAAABMH5PMO+BkA//4TAI7/9QIM/CgBjwbN/3b/7wc4AbkCUQDIBZwCq/6KBZj9mwKw+hAJ/v65ARz+yP04Cgvw/QngAkcC9fw5EAAAAAAAAAAAAAAAAAAAAADhBnf0GPgcAB3/EQCy/7kCfvvLAQ0Gq/9z/wAIcwGDAgoBvQO8AgX/awV0/dUCSvpcClsCHQRk/mb9vQrv79oJRAJMAvv8ORAAAAAAAAAAAAAAAAAAAAAAqgYa9SX4HwA4/w8A+f+HAgT7ZgKWBYL/bf8YCK8BWALMAc0BBwNe/1UFS/0nA+D5wArsBk0Hpv4M/VML+O+3Cb8BUwID/fwPAAAAAAAAAAAAAAAAAAAAAHMGwPU0+CMATP8OADoAaQJp+vwC9gRl/3f/EAjuATsCmgJzAJsDvv9QBSb9nANj+cwLYwkxCdP+jPzwCyHwpgkdAW8CD/2XDwAAAAAAAAAAAAAAAAAAAAA+Bl/2R/gmAFr/DAAfABoC/flmA3QEM/91//cHJwIsAmcDSP9GBPH/YwUD/TIE1PhRDFsMxQvl/gX8lQxh8KsJsACEAh79GA8AAAAAAAAAAAAAAAAAAAAADQb+9lz4JwBh/woAw/+EAcL5lwMUBP/+YP/fB1QCLAIlBHT+NAXm/4sF4PzbBEr4jA04EUcQ3v5u+yYNsPC/CX8ApQIm/X8OAAAAAAAAAAAAAAAAAAAAAOAFoPd1+CkAXv8HAIn//wBo+bEDsgPC/j3/vAduAjMCxQTY/W8GhP/DBcH8jgXY900O1hbmFcL+1PrADQvxzQlcALkCGP3KDQAAAAAAAAAAAAAAAAAAAAC3BUX4kPgpAFT/BABt/4AATPmoA20DqP4P/5QHbgI7Aj4FPf24B8z+BAam/EIGhvedDe8cxBuW/k36Jg5v8eAJVADlAuP8Dg0AAAAAAAAAAAAAAAAAAAAAkwXu+K/4KgA+/wEAgf/p/035tgO5Aqv+0v55B1ACOAKMBd78LwnJ/UgGjfzqBlj3DAtoH74dW/66+aQO1fHsCcL/FgN5/GMMAAAAAAAAAAAAAAAAAAAAAHIFl/nR+CoAG//9/6z/Tv8z+bsD5QG8/rf+SgcUAiMCsAU+/fcKpfyHBnX8eAdM97sHgx67HBX+QfktDzPy8AkI/z8D0PuxCwAAAAAAAAAAAAAAAAAAAABUBT36+PgrAO/++v+6/9f+DfmxAzkB0f6H/jkHxAH5AawFcv5lCwz8uQZc/NwHYvefBjIf/R3I/Rn5qg928ukJcv5cA+r66QoAAAAAAAAAAAAAAAAAAAAAOAXh+iL5LAC+/vf/lv8+/v74hwNvAPz+Uv4MB2MBvwGEBd//gwkr/NQGPfwMCJP33QWiHk8egf0O+QwQjfLUCbX9iwPN+SwKAAAAAAAAAAAAAAAAAAAAAB8Fg/tS+SwAkP70/2f/qv30+CYDzP8g/yT+1gbrAIQBOQVG/w4HMPzUBhf8AQje97QFiBzHHU39Mfk6EG3ysQkj/bYDifiGCQAAAAAAAAAAAAAAAAAAAAANBSP8h/krAGn+8v8z/yL9QfmgAib/aP8J/sMGbgBlAdgEgP5tB9D7ugbh+7kHTPgtBRsagxw9/Wf5ExAU8o0JlfwBBDP39wgAAAAAAAAAAAAAAAAAAAAADgW8/MH5IwBH/u//Tv/Q/IT6CwLC/tD/yP25BhAAYwFvBMH+Fgey+4sGm/suB/D44ATBGHcbV/3e+XwPj/FzCTn8VgTk9ZIIAAAAAAAAAAAAAAAAAAAAACAFQ/0C+hkAKv7n/5D/4fsa/CQBQf89AIj9mwbN/28BEAQw/x4GqvtSBk37ZgbN+aAEAheqGZj9s/pqDvTwUAme/JMEuPRhCAAAAAAAAAAAAAAAAAAAAAAzBbL9S/oUABn+4P+W/6/6D/1tAPf/dgAW/V8GkP+AAcADt/+jBYL7GQb9+moF4PpkBE4TYxb1/d77lw1e8AcJ8PyEBMbzTAgAAAAAAAAAAAAAAAAAAAAARgUU/pr6EAAR/tz/wv4J+uv9n/+vAH8ApPwnBlT/jQF4Ay8ALgVi++YFtvpEBDb8ywKvD4QSX/4T/ScN5+9vCCj9SgQU804IAAAAAAAAAAAAAAAAAAAAAFsFaP7x+g4AC/7b/xP+uvmL/tb+YAGLACn8CgYg/5MBMAOAAHEEUvu3BYz6GQPi/Rr/ZwynDsj+i/4CDaDvdwdP/RoEmvJyCAAAAAAAAAAAAAAAAAAAAABwBbL+UfsLAAj+2f/X/X75IP8X/s0BugCx+0IG8/6WAeoCtgC0Azf7iQWV+i8C2/97+esGaAsp/zUA7wyY71QGIf0ZBEHytggAAAAAAAAAAAAAAAAAAAAAfwX5/rr7CwAR/tn/3P2O+SP/c/3mAQwBPPuPBsT+mAGkAtMAAAMN+1gF2PrAAdgBkPQVBTcJeP/VAasM2O+DBYv8RwTv8QcJAAAAAAAAAAAAAAAAAAAAAI8FQv8r/AIAJf7X/xr+cvl+AM38FAIaAdH67gaR/pwBVgL4AHcCsPofBUf7zAGIAzzvVwQiCKv/WgN8DGLwUgU6/DYEjvEjCQAAAAAAAAAAAAAAAAAAAACkBYf/pfwCAED+3f9+/m76OwAe/DwCBQFJ+iMHbP6eASQCKgH0AXH63ATY+y8C4ARE79UF4QS2/8METgwr8ZMFFvwHBBTxHgkAAAAAAAAAAAAAAAAAAAAAswWz/yj9AwBh/t7/iP6F+hEAMPs9Au8AvvlEB1L+oQH5AWQBagFM+osEefy/AvMFkPIdCD0Bmf/MBQcMG/IiBvL7+AOB8AUJAAAAAAAAAAAAAAAAAAAAALkF1f+z/QYAjf7e/5D+b/qK/236fQLLAFf5Rgc4/qYByQGXAdsATfoqBBf9WwPCBrDxRwi6/17/GgfQCxrzvAYc/NAD2+/SCAAAAAAAAAAAAAAAAAAAAADABfv/Rv4FAL/+3P/u/j76qf/Y+cgCowAJ+ToHGP6tAY4BuAFPAEj6vQOq/fYDXAcn8XwIZf4X/50ImQsZ9DEHQ/yhAyvvnAgAAAAAAAAAAAAAAAAAAAAAzgUiAOH+AwD2/tv/V/8M+tf/PvkFA3kAu/ghB/n9tgFVAe4Btv9G+ksDNP6LBMoHRPHiCUj8y/4tClsLGvVkB1r8fAN47lsIAAAAAAAAAAAAAAAAAAAAAOAFSACD/wMALv/b/6D/FPq7/874OwNfAJ34zAbl/cEBKAE9Ahn/VPreArL+GwUUCNXx1QlV+3z+7AvqCiz2TQdh/FwDw+0PCAAAAAAAAAAAAAAAAAAAAADvBWkAKwAGAGD/2/+Q/x/6RP9f+FADWwCE+KkGz/3QAf8AyAJv/nX6fQIW/54FRAjK8nQId/si/poNHwpt9/0GNvxiAwjtvAcAAAAAAAAAAAAAAAAAAAAABwaKANgA/f+P/9z/2f9C+nsABPhXA2sAifhnBrf95gHIAI0D1/1D+iwCXf8VBmsIoPOPBlf8uv00D7sIA/mYBvT7gwNE7FAHAAAAAAAAAAAAAAAAAAAAACoGqgCKAf//v//e/8j/o/ouALT3gQN9AFH4/AWv/foBoACfBHH9P/rrAaD/ggZ3CBH02QQE/UX9xhC4BhP7LQbd+64Dd+vUBgAAAAAAAAAAAAAAAAAAAABCBscAPwL+/+7/3//t/8X6SgBn938DnABc+NcFtv0PAn4AtgVW/Sj6uAHf/+UGgQiX9KYDhf3H/O8RpQO5/cEFm/vtA6HqXgYAAAAAAAAAAAAAAAAAAAAAUwbiAPgCAwAXAOH/9f8e+4b/AveVA6YAQ/h4BcT9IQJjAFwGqP1i+pYBFQA1B4III/MtA8/9SPzLEg4A/ABiBWz7KATC6fsFAAAAAAAAAAAAAAAAAAAAAGIG/QCyAwAANgDh/zUAIfsAAKj2ggO4AAz4FwXO/TECPgAEBvL9ivqLAT4AbweFCB71LQDT/8/7GBPd+8YEHwUV+2sE1uitBQAAAAAAAAAAAAAAAAAAAAB7BhwBbgT//08A4v9PADj7EABH9sIDpQDI98wE3f08AiIA6wSr/t/6nAFhAJgHfQgf9hj/eABh+08Tx/fkCBcFM/uLBNznaAUAAAAAAAAAAAAAAAAAAAAAkwY8ASoFAABiAOH/IQAg++z/9fUCBHkAL/dlBPn9PwIWAIQD8/9M+8QBgQCvB24IPfbf/VsBAPsxEzP0Eg1QBWr7kwTd5iQFAAAAAAAAAAAAAAAAAAAAAKMGXAHlBQEAbADi/z0AT/vT/4P1EgRfAMr2JQQc/jwCEgA4ApIBufv3AaAAsgdgCIn2yvwSArD61hLj8QoR1QV2+8AE5+XsBAAAAAAAAAAAAAAAAAAAAAC0Bn0BoAb+/24A4v9XACj7QQAq9RsEHgBl9vUDQv41AhcAEgHXAhH8JgK9AKIHUwgC9yj8WAJ0+lYSbfCVFLQGdvu0BA3lyQQAAAAAAAAAAAAAAAAAAAAAyQadAVkH//9nAOP/PQBq+xIA0vTQAw8AyvXKA23+JQIvANEAxwNp/EsC3AB/BzwINPdF/PcBTvq3EfPvmhfgByb73QRX5LcEAAAAAAAAAAAAAAAAAAAAANwGvgEQCP7/VwDj/zoAeftEALP0CQTN/1T1jgOc/g4CSwCPAPYEyvxqAvkASgchCFv3qfxeAT/6PRHs7hQaQwlG+6UEyeOqBAAAAAAAAAAAAAAAAAAAAADxBuABxAj7/z8A4/9fAGz7qQCn9N8Drv/Z9G4Dzv7zAWgAtgDGBRb9iAIUAQYHAgi393n9bgBC+p4Quu4JHOEK+/qKBF/joQQAAAAAAAAAAAAAAAAAAAAACQcEAnUJ+/8fAOP/awBw+7UAqvS1A5v/Z/RDA/z+1QGDADcBjAVi/asCLQG2Bt8H5vdG/qL/VPoKEKHuiB2fDKb6aAQN450EAAAAAAAAAAAAAAAAAAAAAB8HJwIhCvn/+f/j/5oAW/vwAMz0dAOL//HzIwMX/7wBfQCPAWMDOP3RAkEBWQbAByr47v78/mz6aA+u7qQeVA45+jQEu+KeBAAAAAAAAAAAAAAAAAAAAAAzB0gCyQr4/9D/4v/IADr7DgH09D0Dc/9n8wgDJv+rAVUAgQFUAhX9+AJPAfUFowfx+KD+3f6C+t8Oye5uH/gP4vn3A0zilwQAAAAAAAAAAAAAAAAAAAAARgdoAmsL+P+p/+H/6gD++vAAPPUYA17/A/P4AjL/nwEqAFsBQgH0/BwDWwGRBYMHY/nG/q3+jfpeDuDu7x+iEa35twOm4X4EAAAAAAAAAAAAAAAAAAAAAFcHigIIDPj/hP/f//QAtPrvAIv1IgNW/37y4wIw/5cBBwDuAMIB2vw7A2MBLAVeBy/6k/6f/oj6AQ7l7iYgSxO5+YUDxOBbBAAAAAAAAAAAAAAAAAAAAABmB6wCnwz5/2H/3v/QAJj63wDp9RYDXP888s4CIv+QAej/zADRAbH8VANcAcYEMgdX+lH+xf5y+pANQ+8OINcUyvliA7nfNAQAAAAAAAAAAAAAAAAAAAAAeQfIAi8N9f9B/9//9QCp+mkBUPb7Am//1PHBAhD/jAHD/74A9gF0/GIDRwFiBAoHlfrp/Rj/UPoVDf/vpR9iFvn5YQO43gsEAAAAAAAAAAAAAAAAAAAAAI4H3wK3Dfb/Jf/g//oAxPo9AbT22AKb/5DxzwIN/4UBof+ZAPYBW/xjAywBBATXBmL6OP3I/yf6rAwD8fIeARhM+o0DBd7tAwAAAAAAAAAAAAAAAAAAAACfB/oCOA74/w7/4P8YAdH63QD59ngCW/9i8ecCG/98AX3/WACwAVH8WAMTAasDnQb++bj8TQD/+UYM/vIEHo0ZdfpDA9zd5AMAAAAAAAAAAAAAAAAAAAAArQcZA7IO+P/9/uD/cQHX+sUASfdvAij/O/EPAy3/dQFZ/z0AsgAY/EcD+ABaA2QGwvoR/KMA4fkHDOr06BzxGgL73wJi3ugDAAAAAAAAAAAAAAAAAAAAALsHMQMjD/n/8f7g/6YB0/qPALj3QAIm//bwYQM4/3EBQP8sAH8A8fs1A9YAEwMpBuD6+fvdAM/5iQvi9qYbIhyB+7MCmt/5AwAAAAAAAAAAAAAAAAAAAADIB0YDjA/4/+n+4P+4Adn6qAAE+DMCVv+T8LgDPf9wASv/GgC9AAr8JgO1ANUC6wVf+wD8AAHJ+SkLuPg+GtMcOfzVAm/hGQQAAAAAAAAAAAAAAAAAAAAA1QdXA+4P+P/k/uH/pgHl+rcAafgxAqr/JvBKBET/cgEY/zUAiQAC/BgDlQCeAqkFAvwC/BEBzPm0ClX6shjsHO78FAPB404EAAAAAAAAAAAAAAAAAAAAAOEHZgNHEPf/4/7h/3EBCPvnALP4JAIFAIXvCgVN/3UBBv9KAGMADPwHA3YAbwJlBYP8G/wPAdf5Jwr++wcXshyM/V0DYea/BAAAAAAAAAAAAAAAAAAAAADtB3IDmBD3/+T+4v86ARv7BwEJ+QUCRwDm7uYFWP94AfX+ZAAWAAH87QJYAEgCIQXO/Dv8BgHp+WIJrv1GFUUcAf6KAxfpgwUAAAAAAAAAAAAAAAAAAAAA+Ad/A+MQ+P/n/uL/9AAw+/cATvnwAWcAR+69BmT/ewHk/mkABQAx/MoCPAAoAt0E4/yJ/OwAAPqfCFz/fhOiG3b+nQOr64cGAAAAAAAAAAAAAAAAAAAAAAIIjQMmEfn/7P7i/7MAQfveAIr5ywE/AO/tzgdz/38B0v6QAIX/KvygAiEADQKcBAr9sfzdABj6xwccAbgR1Rrh/nQD9e2jBwAAAAAAAAAAAAAAAAAAAAALCJsDYxH6//H+4/94AGP7ywC6+bkBOgBB7Q4Igv+CAcD+tQAF/zD8cwIJAPYBYARK/dL80wAw+vEGhwL9D/0ZcP+KA+XvowgAAAAAAAAAAAAAAAAAAAAAEwioA5oR+//2/uT/MgCh+60A9vmzAWYAkexhCJD/hAGz/rUA6/5P/EYC8//kAScEaf3w/NQAR/oNBpQDTg5DGf3/4QOF8ZsJAAAAAAAAAAAAAAAAAAAAABkItgPLEf3/+v7l/x0AtvuDAFz6lAFuAEnstgiZ/4YBp/66AOn+hfwdAtv/1QH0A4f9Af3fAFv6FAWWBK8MvhhPABkE5vKfCgAAAAAAAAAAAAAAAAAAAAAgCMMD+BH9///+5f8UAMz7fwCe+p4BjwAi7PcIof+HAZz+swAS/8H89wHE/8kBxwOE/f38BQFn+kEEdwUeC2gYuAB0BBr0rQsAAAAAAAAAAAAAAAAAAAAAJgjRAyES/v8F/+b/EQDm+1UAmvqRAbYA8+s0Cav/iAGU/qgALf/Y/NMBsf+/AZ8Dz/0b/foAZ/pRA0sGngkuGA8B2AQp9cAMAAAAAAAAAAAAAAAAAAAAACoI3wNFEv7/Cf/n/xMABvw/AL36kwHHANvrZAm5/4gBi/6yAMb+y/yxAaD/twF8A8/9F/0TAV36iQIfBzII/BdVASAFGfbYDQAAAAAAAAAAAAAAAAAAAAAtCPADZxIAAAz/5/8KABz8CQAB+5EB3wCk64UJxv+HAYL+pAAD/wv9jQGS/68BWgPO/QX9NQFP+twB2wfbBr0XegFzBen26g4AAAAAAAAAAAAAAAAAAAAAMAgBBIUSAAAQ/+j/DgBC/AYASvuAAeQAneunCdD/hgF3/oQAl/9p/WgBgv+oAT0DF/70/D0BRPpCAZgIlwVZF3oBqQWf9/gPAAAAAAAAAAAAAAAAAAAAADQIDwShEgAAE//p/x4AXvzv/4P7jgEBAXPrhQna/4YBav6NALT+FP1BAXD/ogEjAxf+3fxdAUX6zgAnCWEE3haIAeIFPvgPEQAAAAAAAAAAAAAAAAAAAAA4CBoEuxIBABf/6v8lAJL83P/P+5QBFgFU65cJ4f+GAV/+hgB1/h79GgFd/54BDAMl/tX8dQFQ+mYArAk3A2cWfQH+Bc74IhIAAAAAAAAAAAAAAAAAAAAAPAgiBNIS//8Z/+v/TgCf/AMA/fuVARwBSeuNCeT/hgFT/nQAgv44/fcAS/+ZAfoCPf7T/I4BYfrq/ywKEwLyFXcB+QVT+RsTAAAAAAAAAAAAAAAAAAAAAEIIKQToEv//G//r/0UAv/wRADT8lAEpAUXrjwnn/4YBTP5xAJv+Rf3YAD//lAHnAo7+0fyHAXL6fP+LCvEAZhVtAfIF1PnvEwAAAAAAAAAAAAAAAAAAAABICDEE+xL//x7/7P9LAOL8CABi/JwBNAE666EJ8v+GAUP+bwCh/l/9vQA5/5AB1ALC/tr8iQF++iP/yArO/70UbAHZBVT6pxQAAAAAAAAAAAAAAAAAAAAATQg8BA0T//8h/+z/WgDe/BYAffybATcBOeueCQEAiAE5/nwATv5X/aQAN/+MAcEC7v7i/HwBhPrF/vQKqf4PFGABpAXX+kwVAAAAAAAAAAAAAAAAAAAAAFIISgQcE///JP/s/2IA3fwmAJ78qQE3ARjrjgkRAIkBLv6SACX+Wf2OADf/hwGvAu/+yPyIAYf6hP4WC4P9ZRNaAV4FXfvgFQAAAAAAAAAAAAAAAAAAAABYCFgEKhP//yb/7P9xANr8IQC6/KsBNwEQ63IJHwCLASX+tgDw/VX9fwA3/4QBngL+/rv8hgGI+kP+Jwtg/L4SRQELBef7YBYAAAAAAAAAAAAAAAAAAAAAXghmBDYT/v8m/+z/ZgDf/C4A5fzCAVkB/upuCSwAjAEb/sgA4/1e/XkAPP9/AY4C7v69/IQBiPoY/g0LRfs1EkYB2ARz/MAWAAAAAAAAAAAAAAAAAAAAAGQIdAQ/E///Jv/s/1sA5fwdAOr80QGAAeHqSQk1AIwBEP7bAMf9af1+AET/egF/Anj/zfxJAYj6xf3mCjf6yxFJAaoE//wCFwAAAAAAAAAAAAAAAAAAAABpCIIERxP//yT/7P9VAOv8JgAR/dEBegHk6mkJPACNAQb+1wAy/qD9jQBK/3QBcwIW/7z8RgGI+pP95go8+UMRMgFMBIn9LBcAAAAAAAAAAAAAAAAAAAAAcAiPBE4T//8j/+3/MAAA/RgAIv3aAYEB3epUCUAAjAH+/eAAQ/6s/aAAT/9uAWcC/P6w/C0BiPpQ/c0KVvj0ECMB+gML/kMXAAAAAAAAAAAAAAAAAAAAAHYImwRSE/7/Iv/t/yIAAP02ACD92QF/AdDqQAlCAIwB8/3nAGj+uP2yAFL/aQFcAu/+n/wZAYj68vyzCob33xAEAZYDgf5MFwAAAAAAAAAAAAAAAAAAAAB+CKUEVRP9/yH/7f8NAP78ewA4/dwBigG16kgJRQCOAej99QBl/sn9vwBV/2MBUwLr/on8CwGI+q/8jwrI9rIQ3wA/A+X+QRcAAAAAAAAAAAAAAAAAAAAAhgitBFYT/f8g/+3/FQAO/W0AQP3nAZYBmeouCUwAjwHg/QcBYv7P/cgAW/9fAU0Cx/5s/AABiPpt/GEKHfZ9EMMA8AI2/yEXAAAAAAAAAAAAAAAAAAAAAIsIuARVE/7/H//u/xwAH/1ZAGr9+AGqAYTqPQlUAI8B2v0kAUX+xP3RAGL/WwFHAqL+W/zxAIn6R/wuCoT1XRCnALECcv/uFgAAAAAAAAAAAAAAAAAAAACOCMMEUxP9/x3/7v8XADP9ZQB//QcCvQGG6lwJWQCRAdP9VAEG/pX93gBn/1cBQAKg/kX83QCM+g389Qn/9FYQiQB1Apz/rhYAAAAAAAAAAAAAAAAAAAAAkwjNBE8T/f8c/+7/GAA+/WYAnf0NArsBeeo5CVwAlAHN/WoBFf6Y/fEAaf9TATgCgv4b/NgAkvrV+9IJjfRgEGAAKAK1/2gWAAAAAAAAAAAAAAAAAAAAAJgI1QRKE/z/Gv/v/x0AUf2RAJv9KALMAXTqUglcAJYByP10AVv+vf0IAWz/TwExAmr+6fvQAJ36n/uICSz0bRBLAAACwf8fFgAAAAAAAAAAAAAAAAAAAACcCNwERBP8/xj/7/8VAF/9oADF/TgC2gF36i0JWwCZAcT9kQGZ/tb9IAFx/0sBKALB/t77rwCs+oX7UAnb83wQJgDWAcD/1hUAAAAAAAAAAAAAAAAAAAAAoQjhBDsT+/8X//D/HQBy/cgA7f0/AtwBhuoYCVgAnQG//b4Blf7L/TgBdP9JASACwP7B+6IAuvpo+yQJmPOREPf/sAG4/4sVAAAAAAAAAAAAAAAAAAAAAKYI5gQyE/v/Fv/w/yIAjv3WABz+RwLnAazqBglUAKABvP3bAcf+0/1RAXT/RgEZApT+b/ujAL/6VvvqCGPzrRDQ/7ABqv9BFQAAAAAAAAAAAAAAAAAAAACrCOsEJhP6/xX/8f8zAJ792gAl/loC9QHc6ugIUwCjAbn9/AHr/sv9awF1/0YBEQKb/k37jwC6+jn7oQg788wQs//DAZr//RQAAAAAAAAAAAAAAAAAAAAArgjxBBkT+/8V//L/RgC6/boASf5iAu8BGOvjCFQApQGz/QgCNP/o/YQBd/9FAQcCaf75+pQArPoo+38IIfPwEIT/tQGH/8QUAAAAAAAAAAAAAAAAAAAAALII+gQJE/r/FP/x/0kAsf3bAHf+ZAL1AVnrywhYAKcBqf0vAgD/y/2cAXr/RAH3ATP+3fqMAJ36GvtZCBPzIBFK/6sBdP+VFAAAAAAAAAAAAAAAAAAAAAC4CAQF+BL5/xP/8v9aAL39BQGG/ngCAAK9674IXACoAZ/9JgKL/wn+tAGB/0MB5wH4/fX6gQCS+gj7IQgP81IRIf+tAWL/aBQAAAAAAAAAAAAAAAAAAAAAvggQBeUS+f8S//L/WADJ/RIBo/57AvcBCOyOCGIAqQGX/UoCQf/v/csBh/9DAdcBzP0j+4cAjfr1+ggIEPN9Eer+oAFS/0AUAAAAAAAAAAAAAAAAAAAAAMQIGwXPEvn/E//z/2MA2/0ZAbP+jAIPAnDsWghoAKsBj/1MAnn//f3dAYr/RAHMAd/9gPt0AI365PrJBxTzpRHH/r4BQv8WFAAAAAAAAAAAAAAAAAAAAADICCQFthL4/xf/8/9oAPj9MAG8/pMCBQKu7CAIbQCvAYb9cAJV//T96gGG/0gBxAGQ/VH7hACT+sT6qQca89ARn/64ATP/7hMAAAAAAAAAAAAAAAAAAAAAzggtBZwS9/8a//P/cwD//UwB6f6aAgkCE+0zCHIAswF6/X4Cfv8G/vABgv9LAbwBdP1i+4UAoPq8+ocHH/P5EXz+wQEk/8gTAAAAAAAAAAAAAAAAAAAAANQINQV+Evf/HP/0/3sAEP5jAe/+sAIMAobtMwh2ALYBb/2yAif/9f3zAYL/TAGzAWr9qPuHALT6rvpPByPzGxJw/tkBFv+dEwAAAAAAAAAAAAAAAAAAAADaCD4FXhL2/x//9P9xAB3+igEF/7cCFAKV7c0HdQC4AWf9uQKD/yL+9AGC/04BqwGF/Qn8ggDO+pr6GQck8zkSVf7wAQr/cBMAAAAAAAAAAAAAAAAAAAAA4QhIBTwS9f8j//X/bwAx/qsBEv+4AgYC1+3QB3UAuwFe/c4Cw/8+/vQBf/9QAaMBTv0Q/JEA7Pp5+vQGI/NbEjn+8wEA/0QTAAAAAAAAAAAAAAAAAAAAAOgIUwUXEvX/KP/2/20AT/6iARP/xwIIAgLumwd4AL4BUv3uArH/Tf70AYD/UQGaAUv9gPyOAAn7Xvq3BiHzehIz/hAC+P4ZEwAAAAAAAAAAAAAAAAAAAADvCGAF8BH1/y3/9v9iAGD+pgET/9gCFQIw7m8HewDBAUb9DAP1/3b+9AGC/1MBkQFD/fj8iAAg+0j6agYf85MSMf40AvH+7hIAAAAAAAAAAAAAAAAAAAAA+AhuBccR9v80//f/ZAB//o4BRv/TAhICbO53B34AxgE4/SwDHACi/vQBhP9WAYgBHP04/YwALvs8+kwGHvOoEhv+MALs/sYSAAAAAAAAAAAAAAAAAAAAAAAJfQWcEQ=="},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"CgAv/xsA1/9cBHb+S/+wBXf/3AJsBWL/BQIR/Q8FAAfjAYgCyv1VA0f9sQgbBu0GAAA6AiYCCfq8CNf+3AEO/EMMAAAAAAAAAAAAAAAAAAAAAMULcuW28goAOf8fACsA6QSH/jX/ywVl/8YCnAVx/wsCH/3JBF8F2QBtAtz9SgN8/SYIJgUbBgAAkAJeAhb6nAjM/s4BEvw6DAAAAAAAAAAAAAAAAAAAAAC8C5jlyfIKAEv/HwAXAO0EiP4W//YFVv+rAqwFiv8fAh/9FAOyAPr9PALr/TwDrP21B9QEtwUAAOwCewIq+oQIy/7GARz8OgwAAAAAAAAAAAAAAAAAAAAArgvI5d7yCQBW/x8ACwD2BIv++f4OBkL/igLBBZf/NQIO/fYD9PzB+wAC/P0nA+P9FwctBA4FAQAyA5cCQPp0CLP+ugEr/EMMAAAAAAAAAAAAAAAAAAAAAJ0L++X28goAVv8fAOv/9gR0/t/+KQY3/10CxQWT/0IC8vxgBFX8T/vCARL+DAMm/nEGtQN4BAUAdQOoAlP6dAie/rkBPvw+DAAAAAAAAAAAAAAAAAAAAACMCyvmD/MJAFH/HwDQ/wMFdv6q/kkGHf8/AtYFhf9KAtH8nAQB/EX7iwEr/vECcP6kBSwD1QMOALYDvwJi+n4Ij/68AVX8LAwAAAAAAAAAAAAAAAAAAAAAewtb5irzCQBJ/yAArf8IBWz+WP5xBgX/FQLWBXL/UAKp/PQEi/vc+l8BP/7XAr7+2AQNA2gDIgD/A88CcfqFCI/+0gFs/BkMAAAAAAAAAAAAAAAAAAAAAGoLjuZG8wkAPf8gAJ3/EQV2/jr+kQbz/uQB9AVX/1UCd/zuBCj8I/s9AVT+uwIU/6gDiwFdAkMASQTpAoD6iAh9/tEBgvwXDAAAAAAAAAAAAAAAAAAAAABZC8LmZfMJAC//HwCC//IEd/4I/qoG3v6nAQMGPf9YAkT8SAW/+6/6IQFz/p0Cdf/zAiwCSQJvAIsEBgOO+o0IY/7bAZX8GQwAAAAAAAAAAAAAAAAAAAAARgv75oXzCQAf/x8AdP/1BHX+wf3NBr3+VwEkBif/XAIU/HUFrPux+ggBmf6BAuD/MwIbA0UCpADYBC8DmPqSCFf+4AGj/BkMAAAAAAAAAAAAAAAAAAAAADQLM+em8wkADf8gAHb/FAV8/of9/Aav/nsBgQYV/14C4vuXBZj7dvrxALv+aAJQAGsBHQPKAdoAOAVHA536lQha/u8BrPwUDAAAAAAAAAAAAAAAAAAAAAAiC2rnyfMIAPn+IABf//oEiv5B/SoHg/5cAYoGCP9hArP7yQVW+z/63wDW/lYCvACDAAkDXQEMAZsFgwOa+pYIW/7mAa/8GgwAAAAAAAAAAAAAAAAAAAAADwuh5+3zCADi/iIAr/9XBav+HP1aB2j+AQEQBv7+YwKB+/UFGvvs+dIA8P5GAi8Brf+/AtoAOQEJBrkDj/qICE3+3wGu/D4MAAAAAAAAAAAAAAAAAAAAAPwK1+cS9AgAy/4iANv/ZQXC/r78dwdR/sAAAwb3/mUCTfsnBrX6kfnMAAj/OgKgAf7+cQJlAFwBYgbpA3z6bggv/v0Bqfx5DAAAAAAAAAAAAAAAAAAAAADmCg/oN/QIALT+IgD0/30Fxf6L/JgHQf5/ANwF7/5pAhb7XQZa+jT5yQAb/zACCAJc/gQC+f91AcMGFQRh+lEIBv4KAp/8yAwAAAAAAAAAAAAAAAAAAAAAzQpN6Fz0CACe/iMAFQCPBdH+TPytBzL+ZADkBef+bQLb+psGDPrI+MgAKP8pAmICwf1uAZz/hAEUBz8EP/o3CNP9HgKS/CANAAAAAAAAAAAAAAAAAAAAALEKj+iB9AgAjP4kAGwA2AXe/hT8xAcd/isAzgXe/nMCmfriBqH5dfjIACz/JAKpAmf9UABk/4wBZAd0BBT6GAik/SECg/yFDQAAAAAAAAAAAAAAAAAAAACRCtfopvQJAHr+JABkALsFxf7R+8QHGP7i/8YF1f59AlP6UAco+Rb4xwAv/x4C1AJp/a3/Pf+PAZIHnwTi+fYHZf03AnT89A0AAAAAAAAAAAAAAAAAAAAAbQoo6cn0CgBl/iQAhgDCBbD+kfu9Bxv+wf/FBcj+igII+voHhvib98QANP8WAuMCuf1n/yb/jwGvB88EpfnQByf9UwJp/GYOAAAAAAAAAAAAAAAAAAAAAEUKf+nr9AoATv4kAI8AzgWR/kz7swcw/oP/xAW1/poCwfmeCKD4b/e/ADT/CwLNAn/+P/8U/4wBugf0BFz5qgfz/IECYfzUDgAAAAAAAAAAAAAAAAAAAAAcCtnpC/UMADz+JACyANEFbf4R+50HJf5L/8cFqf6tAoT5xAnz9jn2twAt/wECjQLC/zr/Jv+EAaoHPQUE+Y0Hv/yNAl38OQ8AAAAAAAAAAAAAAAAAAAAA8Ak96ir1DQAt/iQApgDSBTD+8/p7B1H+Kf/HBab+vAJf+UILkvRi9LAAJP/3AS8CTACB/0T/dQGBB1YFnvh2B4X8yAJe/JAPAAAAAAAAAAAAAAAAAAAAAMMJpOpG9Q0AHf4kAL8A5QU3/tr6Vgdl/vb+rgWn/sYCS/lFDUPxwPGyABn/6wHMAWUA4f+H/10BRAeXBSj4Zwdc/O4CY/zVDwAAAAAAAAAAAAAAAAAAAACYCQ3rYPUOAA3+JAC5AOcFA/7U+jAHnP7n/r8Fqf7SAkb5AA9Q7SzuygAN/+EBaQGRAEsA6v86Af4G1AWi91IHSfw6A2z8BBAAAAAAAAAAAAAAAAAAAAAAbwl363j1DwD//SQAgwDgBdn90/oaB8L+2v6NBbD+6AJT+TcQMudD6PwAAv/YAQUBgAAQAWoAEAG/BkYGDvcyB2X8hAN3/BwQAAAAAAAAAAAAAAAAAAAAAEgJ3uuO9RAA9P0kAEwAzwWZ/dD6IQfO/qv+dAW6/g4DcPn6EOTigeNKAfP+0wGeAHUAnAH1AOQAhQblBm72FgfE/MUDg/wcEAAAAAAAAAAAAAAAAAAAAAAhCUTso/USAOv9IwAyAL0FR/3++iIH+v6v/nMFxv5FA5v50RHE4YbhrgHZ/s4BNwBxAK0BfAG6ADoGZwfI9QkHPP0YBI38ARAAAAAAAAAAAAAAAAAAAAAA+wio7Lb1EwDo/SIAAACOBfH8JPsvBwX/k/5hBdT+hgPc+QMTVOM04iICuv7LAdD/jQDDAQMClwDgBRQIIfUCB+b9WASU/O8PAAAAAAAAAAAAAAAAAAAAANQIDe3I9RUA6/0hAAIAcQWe/Hz7Qgc4/5f+iQXp/sEDOfqXEz7mguSgApz+ywFq/6sAFwKUAn8AiwWqCH/09wab/qsElfwJEAAAAAAAAAAAAAAAAAAAAACuCHbt2fUXAPT9IAANAD0FW/wN/FwHYP+a/ooFBP/sA6/61xMF6czmJAN+/s0BAv/LAD4CAANwAEwFXwnk8+wGSP/cBJL8VxAAAAAAAAAAAAAAAAAAAAAAiQjh7er1GAD//SAAz/8+BSj8fvxHB5//if6UBSX/CAQ9+9QTnO3c6qsDX/7QAZn+9QBeAlUDaADXBPoJUvPVBsr/NwWM/N0QAAAAAAAAAAAAAAAAAAAAAGcIS+789RkADP4gAKz/IgXh+zL9XQfj/4P+twVI/xIE1vtkE4jzLfAxBD/+1gEz/iIBcAKcA2UAnwSmCsvyxQZPAHcFiPyaEQAAAAAAAAAAAAAAAAAAAABGCLPuD/YaAB3+IACw/z0FtvvJ/U4H6f+A/rIFb/8LBHX8NBIj+iT2sQQf/t4BzP1uAZwC5wNlAAoEXQtS8v0GqQCOBYr8ixIAAAAAAAAAAAAAAAAAAAAAJAgd7yL2HAAz/iAAdv8qBXj7UP41B/D/av7LBZn/9QMZ/Y8QXv7T+R8F/P3rAV39xwF9AuwDaAA9A+8L5/FmB/EAuwWU/JYTAAAAAAAAAAAAAAAAAAAAAAEIj+839h0AUf4fAGr//QQy++f+AwcZAEX+5AXF/9IDvf14DssA1ftzBdX9BALo/GMCXgLwA3AAcQJnDITxuAcVARgGo/ydFAAAAAAAAAAAAAAAAAAAAADbBwzwT/YfAHX+HgBq/8UE9fp7/9IGPQAP/hkG7v+jA2L+RAwxAu/8qQWm/SoCb/xwAzAC8QN+AMYB5wwl8dsHRAGABrH8dBUAAAAAAAAAAAAAAAAAAAAAtQeV8Gj2HwCd/hwAaf+CBNT6//+RBmMAzv0oBhgAbgML/84JNAO2/cQFcv1bAvz7+QQNAuwDlwAVAVQNxfDkB3AB+wa7/BkWAAAAAAAAAAAAAAAAAAAAAI8HJvGF9iEAx/4aAHn/OASL+k0ARwaEAKf9TwZDADYDuP9kB7cDG/7LBTr9lAKZ+yEHIwILBLkARwCvDWbw4weqAYgHxvyWFgAAAAAAAAAAAAAAAAAAAABoB8HxpPYjAO/+GAB9//MDPPq3AWkGgQBM/WkGbAD+AmgABwVJBHn+wgX5/M4CRfv6CaACggTfAJgAlw4O8NsHwwGxB9b8/BYAAAAAAAAAAAAAAAAAAAAAQQdj8sb2JQAS/xcAjf/CA/r5zgDbBdcA6/ywBpgAygIdAcgCqQSm/q0Fr/wHA/z66QyWBRAHAgG5/jUOyO/gBywC6wjt/EgXAAAAAAAAAAAAAAAAAAAAABsHCvPq9iYAMP8VAIz/YQPH+fMAaAURAaT8ogbFAJsC1QF8AAcFwf6MBWf8TwOq+k4OEAkpChcBv/1uDp/v5AcBAs8JBP3EFwAAAAAAAAAAAAAAAAAAAAD0BrXzEvcnAEb/EwD2/zsDr/nQAScFHQFZ/MUG9AB1AokCYv46Bbf+XAUo/KsDS/qoDiMLOwwXAZD9Mg+Z79wHogFNChL9GxgAAAAAAAAAAAAAAAAAAAAAzwZi9D33JwBX/xAAuv+VAp/5mwG4BGEBGPzuBiUBWAJAA4D8NAW7/hUF8vsaBNv5eA6lDYUO/QBv/FwPuO/bB7YBLgsP/S4YAAAAAAAAAAAAAAAAAAAAAKsGEfVq9ygAX/8NAML/FQJ4+U0BIgStAdT7LwdWAUYC5wPM+h8F1v6zBMT7lARx+SYOjg9nEMYAJvuKD/Xv6wfCAfIL9fwNGAAAAAAAAAAAAAAAAAAAAACIBr/1mvcpAGH/CgDc/5gBavlIAW0D4QGK+50HgwE7AnsEDPnrBBD/NQSY+xYFE/kWDkoRUhJyACv6DxBG8AMIhQFZDMH8uhcAAAAAAAAAAAAAAAAAAAAAaAZu9sz3KQBa/wcAuf8YAV75mwEYA8sBPvvLB6UBMwL2BHb3hwRu/6gDbvuZBcP4gQ5FFG4VAgDF+dkQofA4CDgBVQxz/FMXAAAAAAAAAAAAAAAAAAAAAEoGIPcA+CkASf8FAK3/qABb+XcBuALlAfX63Ae3ASkCUQXn9VQEtP8kA0j7HAaI+LQOhRfoGHv///g7EfrwkAjlAIsMDvwEFwAAAAAAAAAAAAAAAAAAAAAtBtP3N/gpAC7/AgCa/z8AWfllAS4C9QHJ+tYHuQEWAo0Fz/SIBLj/xAIr+5oGZfhtDsEaTxzo/lr4uBFK8fAIUwCQDJX7kRYAAAAAAAAAAAAAAAAAAAAAEgaD+G/4KQAH/wAAgP/X/2f5VwHkAf0BefrhB6sB9gGpBWD0iQSq/5sCFvsLB1/4iw1tHQcfWf7x9w0SifFTCeL/ZQwJ+/kVAAAAAAAAAAAAAAAAAAAAAPkFMPmo+CgA2P7+/3P/av+E+REBTgEfAjj63QeIAcgBpgUF9asEW/+rAgn7ZQd2+CQMIR+cIN79XPc9Eq3xxAlM/zIMavpEFQAAAAAAAAAAAAAAAAAAAADfBdv54/gpAJ/++/+l//z+X/nZANwAOQIF+toHUwGUAYgFcfaxBNj+3AIC+6MHqviYCskfGCF//RT3MxKp8UMKo/7cC7b5mxQAAAAAAAAAAAAAAAAAAAAAxwWD+h/5KgBi/vj/7f+Q/jH5owB5AFgCo/nKBxQBcgFgBUb5YARa/g4D+fq+B/j4EAlnH6YgRv0W99cRcfHJCtX9dwvt+A4UAAAAAAAAAAAAAAAAAAAAALUFJvtb+SkAJf71/1sARv5g+X4ADAB5AlX50AfOAG0BJwVE/g0D5v0hA+H6sQdn+ZQHfR7SHzn9ZvcsEQLxXAvl/PEKEPh3EwAAAAAAAAAAAAAAAAAAAACvBcL7mfklAOP98v+9ANn9BPofAM3/vgIU+eQHggB0AdIE2P76AWX9BwO5+nYH+vlqBqsdDB9g/cL33Q9v8AYMRfxlCin3xBIAAAAAAAAAAAAAAAAAAAAAtAVQ/Nb5HgCm/e7/HwFa/RL79f8nALsCxvj5BzIAegFsBCv/cwHi/MUCgfoKB7X6RgXdG1wdw/3A+FoO2++2DAj8SwlI9hcSAAAAAAAAAAAAAAAAAAAAAMIF0fwV+hkAef3q/9UAsvze+63/VQDTAjf4Cwjc/34BBwQ7/y0Bh/xuAj36bwaE+yQEThnpGmj+tPmvDHLvXg2i+0kIhvVuEQAAAAAAAAAAAAAAAAAAAADYBU39VPoTAFv95/83ABP84fxU/6kA4wIi+P4Hi/+AAaQDfP8IAWv8FwL3+acFcPwHAy8W6xdM/8H6BAtf780Ne/tHB/X0rBAAAAAAAAAAAAAAAAAAAAAA8AXB/ZT6EQBA/eb/d/+0+2/99f4AAfcC1vcmCEj/ggFMA6P/4wBU/MwBw/m3BI79UAKNE1cUXADK+4YJte/dDWj7Xgag9PAPAAAAAAAAAAAAAAAAAAAAAAMGKP7U+hAAJP3l/2j/kPuz/XL+KQEtA4n3NggR/4IB9wK9/80AJPyUAbT5uAP1/k4A6RBnEHkBhfwVCHLwpw0h+7wFhfRgDwAAAAAAAAAAAAAAAAAAAAASBoP+FvsOAAn95P9n/2z7Df7t/UQBZwNK9zkI4/6CAa4C1/+WAN77cwHX+dUCpQA5/bwOSAyCAiz9uAaB8VANwvotBZX09A4AAAAAAAAAAAAAAAAAAAAAHwbW/ln7DAD1/OX/pP+a+zT+Yv2KAYMDIPc3CLX+gQFjAt//TgB1+2wBLvo8AnkCDfvyDEUIXwPt/XIFyvIQDZH6hgS/9KAOAAAAAAAAAAAAAAAAAAAAADAGJv+d+wsA7vzm/5T/zvtu/vv83gGUA/H2OQiF/oEBFQLu/y0ADfuBAbX6AwIaBLr3Fg1ZBA0E3f42BDr0+Axw+s4D7/RhDgAAAAAAAAAAAAAAAAAAAABCBnf/4/sLAPL85/9V//P7a/51/AcCwQPk9koIV/6DAcsB+P8dAJT6qgFa+xMCTQWK8eIPQACRBK//3ALJ9e4MOvpNAxv1IA4AAAAAAAAAAAAAAAAAAAAAVAbF/yv8DAD7/Oj/UP8Q/FH+B/wlAugD5vZZCCf+hAGFAQ8AOAAU+t4B/ftKAisGV/hDDZr+8wSLAJUBcffbDBr6ywI99c8NAAAAAAAAAAAAAAAAAAAAAGUGEAB1/AwAA/3o/1n/IfxU/ob7PQL7A/b2ewjw/YYBPAEcADQAnPkNAoz8iwLIBuj6yQgu/jMFZgF1ADT5oQwN+loCVvVyDQAAAAAAAAAAAAAAAAAAAAB9Bl0AwfwDAAv95/+g/wb8lv8c+2YC+wMX91QIu/2JAfEALgBMAD75LQIa/bwCLAdW/JUK6vtIBWkCgv8S+zcMHPrsAWb1EA0AAAAAAAAAAAAAAAAAAAAAmQakAA/9BgAP/er/8P+I/Cb/lvpNAgcEUvclCJP9igGzADsALAD4+D0Cwf3VAlYHuPzCC2H6JwUrA5T+Ef24C9j5swFw9bsMAAAAAAAAAAAAAAAAAAAAAK8G4ABf/QUAEv3q/+v/jvw3/0j6dQLsA4f33Qd0/Y0BcQB4AC4A2PhBAm7+3AJMB6H9CwoT+s4EKwTQ/Tb/Qwvs+UcBc/VdDAAAAAAAAAAAAAAAAAAAAADCBhoBsv0HABr96/8sAK38zv7m+WIC8AOb95EHXP2VATMAtgDH/474RAIQ/9gCGQdv/hgHdfpHBNcEB/2EAe0K9PkGAXf1zAsAAAAAAAAAAAAAAAAAAAAA1AZPAQf+CgAl/ez////L/F/+f/liAtMDvvcwB0f9oAH7/yYBlv9m+EsCmv/NAsAGOf9eBbr6pgN/BZz88gPPCg/6wgCF9UELAAAAAAAAAAAAAAAAAAAAAOcGhgFf/g4AMv3u/8X/EP3Z/Qb5YQKzA8T31AYs/a0Buv+IAQL/HvhZAgUAvAJMBk8AvAMG+wADEwZw/G0GBwsf+qgAo/XKCgAAAAAAAAAAAAAAAAAAAAAFB8MBuP4IAEH97P+l/9P81/5R+GgCnwPK95EGDf2+AW3/DgIG/pv3cwJWAKgCywWJAXsBMPtmAqUGaPzdCIgLNPrVAM/1XAoAAAAAAAAAAAAAAAAAAAAAMAcFAhP/BwBP/e3/ff8G/fL+1PdgAtIDvfc7BvD8zgEt/7QCZ/0y950CngCQAkQFkQL1/xH74QEwBxX8MAsqDEr6OgEB9ggKAAAAAAAAAAAAAAAAAAAAAFoHQwJv/wgAZf3v/3P/U/3Q/nf3UALvA873zgXY/OEB9v5FA6H8p/bfAtoAcQLABNIDRv/k+nIBwgfE+18N0Axg+nsBLvbQCQAAAAAAAAAAAAAAAAAAAACFB3oCzf8HAH/98v/h/7n9/P7o9h0CFQRw95wFwPz1Abf+zQPj+yj2QQMCAUUCRwQbBbf+5PoVAT0IbPtpD18NQPrmAU32vwkAAAAAAAAAAAAAAAAAAAAAsgezAisABQCU/fL/Pv/C/U3/wvYIAjEETPdSBan8CQJ8/nAEOvt09cQDGQEOAsoDqwT8/NX6wwDYCNb6TxHJDTj6HQJT9tkJAAAAAAAAAAAAAAAAAAAAAOAH8QKJAAcAof32/3f/Yv4H/5P26AFbBBz3AAWa/BoCRv4fBZP6uPRhBCMB0gFqA+gBxP6N+3wAawko+hATJA4d+mYCOPYYCgAAAAAAAAAAAAAAAAAAAAAKCCgD5gAGAKz9+f+3/9b+F/+I9rcBiQT+9qwEk/wpAhj++QWw+b/zCAUWAZ0BIAMeAM3/W/xDAOAJZvmoFIYODvqRAvj1QAoAAAAAAAAAAAAAAAAAAAAANghaA0MBBQC6/fv/ZgAy/0b/u/aXAZsE2/ZMBJb8NQLq/R0Hkvih8qkF9QCCAe8Cn/+nABX9IgBDCqH4CxboDiv6dwKb9TUKAAAAAAAAAAAAAAAAAAAAAGYIiAOdAQUAy/39/6cAnP8n/+T2cAHCBKP28wOu/DkCy/1CCAX3f/EvBsoAgwHLAtn/BAHB/R0Aewrf9zUXQg8A+n8CLfWACgAAAAAAAAAAAAAAAAAAAACSCK0D9QEEAN39/f/0AJb/W/9A90cB2QR59sAD1/w6Aqv90Ajl9cLwkAaXAIgBpgLJ/ygBUP42AGwKKPclGIQPz/liArr0yQoAAAAAAAAAAAAAAAAAAAAAvAjRA0kCAgDt/f3/GwGV/6P/yvclAc8EVfaHAw39PgKK/bUIpvZJ8cgGaACIAYICx/+AAZX+ZAAwCpn24BimD9b5GwJM9McKAAAAAAAAAAAAAAAAAAAAAOYI9gOaAgIA/v39/1YBnv+4/5n4YQGfBHf2SgNP/UkCcP2qCJf39vHbBkAAiAFnAsT/5wHO/poAYgpB9mYZ7Q9m+rEB6vOLCgAAAAAAAAAAAAAAAAAAAAALCRUE5QIEABD+//9KAeb/Z/8k+SQBpQSE9iQDnv1cAl/9ZgmI+WLz1QYfAIgBSQLB/yYCAv/NAGAKcfawGYMQmPrAAaHz/QkAAAAAAAAAAAAAAAAAAAAAKQkwBCwDBAAm/v//YgHs/1z/6vkVAY4EgvYEA/P9dQJQ/SUJlvpX9L4GAQCIASsCw/9mAjf/9QBTCsz2sxkJESX7yAF/8yMJAAAAAAAAAAAAAAAAAAAAAEUJSgRsAwQAPv7//y0B1/9p/5X6DQF6BJT2CwNK/pECSP2CCfj8X/adBuX/iAEKAsb/pgJy/xABPgpj92gZdRGo+wMCjPNcCAAAAAAAAAAAAAAAAAAAAABiCWIEpgMEAFn+/v/uAM3/Tv8t+woBdwSc9v0CpP6rAkf93An1/mL4cwbK/4gB7QGp/9sCpP8gAR8KGPjOGMARBPxpAsTz6AcAAAAAAAAAAAAAAAAAAAAAfgl2BNkDBABz/v//9gDP/07/vvsCAV4Er/btAv/+vwJM/eMJ2QBu+jsGsP+IAdUBtv8JA9z/KQHtCQf56xf0EWb8vwIZ9JYHAAAAAAAAAAAAAAAAAAAAAJoJhwQFBAYAjP7//50Azv8Y/zL88wA8BM320wJd/8oCXv3vCaECkvzyBZr/hwG5AaD/LwMJAC8Bugkc+sgW9hHZ/A8DefRaBwAAAAAAAAAAAAAAAAAAAAC0CZcEKQQEAKP+///XAOT/Wf+d/MQAFwTd9sUCvP/KAnf9+QkhBUn/lQWE/4UBogGE/0wDPAA2AWgJOvtuFb4RLv1UA930UgcAAAAAAAAAAAAAAAAAAAAAzwmlBEYEBAC5/v//7wD1/1v/9fzZAP0D9/ajAhwAwQKZ/ZcIhQRg/yYFbf+EAY0Bd/9mA2cAQgFVCU785RNhEbn9oQNC9ZQHAAAAAAAAAAAAAAAAAAAAAOsJsARbBAQA0f7///UA9P9u/0H9zgDSAxP3aAKAALICsv3PB1AE/P+qBFb/hQF1AUP/ZQOVAFQBEglt/TAS2BAL/toDrPUsCAAAAAAAAAAAAAAAAAAAAAAHCr8EaAQDAOb+//8QAdX/gf+X/d4ArwNO92QC4ACaAtD92QbqA28AKAQ6/4QBXQFh/2IDwABnAeQIZP5PEB4Qbv4ZBBf2+ggAAAAAAAAAAAAAAAAAAAAAJwrMBG4EAQD4/gAAMwHz/8n/4f3YAJEDZfdVAkABegL+/doFoQP2AKADH/+CAUwBd/9lA98AdgGOCDr/Ow5AD7D+XAR+9vQJAAAAAAAAAAAAAAAAAAAAAEYK1ARtBAMACP8AAAUB/P+A/yH+0AB5A4/3OwKkAVMCN/7uBF8DlgERAwv/ggE6AXD/YQMDAXsBGQjp/+8LUQ7r/qoE3PYDCwAAAAAAAAAAAAAAAAAAAABhCt4EZQQDABf/AAAjAQ0Ah/9Y/tMAZAOz9y0CAwIoAm7+uAP4AiACeAL1/oIBKwFM/1gDKwF1Aa4HeQBnCUsNOv8ABS73CwwAAAAAAAAAAAAAAAAAAAAAfQrpBFcEAwAk/wAAAQEVAI3/kv7cAEoD2fcwAl8C/gGk/n4CXQKeAtAB3v6BARkBSf9TA0sBZgFWB/QAoAY5DJT/VAV09xANAAAAAAAAAAAAAAAAAAAAAJwK8wRCBAIAL/8BAO4AHgC1/8D+yQAuA/H3GwK1AtcB2v6WAc0BKAMZAcb+gQEJAUf/NQNxAVAB7AZjAZsDJQvH/6cFsvcrDgAAAAAAAAAAAAAAAAAAAAC7Cv0EKAQBADn/AQDdADYA4//5/roAHAM6+BACBAO1ARH/LAEJAZkDWgCt/oAB+gBO/xQDnAE4AawGwAFdAAUK8/8ABuv3Tg8AAAAAAAAAAAAAAAAAAAAA2woHBQkEAQA//wEAtAAyAN3/F/+wAAgDdvgUAkkDmgE8/wwBuv/TA5//lP5/AeoASP/yArcBIAGQBjIC+/zpCDcAXAYh+FQQAAAAAAAAAAAAAAAAAAAAAPsKEwXmAwEAQf8BAIMANwDg/yz/pQADA5f4BwKAA4gBUP/aAED+6gP7/nr+fgHdAFT/2QLMAQgBjgatApv56weJAMYGVvg+EQAAAAAAAAAAAAAAAAAAAAAcCx0FvwMBAEH/AgBDAD4A6v8x/50A9AK5+P0BogOAAUb/5gDK/LYDfv5g/n0B0QBW/7cC5wHxAG4GVQNv9koH5gAhB4r4GxIAAAAAAAAAAAAAAAAAAAAAPAsmBZUDAQBA/wEACgA7AOj/O//TAO0C/vgGArADfAEn//cAk/tKAzX+Rv59AcgAY/+aAv4B3wBOBhMEp/P7BoABfwe++OISAAAAAAAAAAAAAAAAAAAAAFwLLQVqAwEAP/8CAM3/QwDV/y//iwDgAjX5FAKoA3UBB//nAPT6+wIg/ir+fAHAAGr/cgIWAtIAiwXHBGLx1wadAckH8fiYEwAAAAAAAAAAAAAAAAAAAAB8CzMFPQMAAD3/AQCr/zcA/v8q/3QAzgJu+SECiQNsAen+gwAy+8cCNf4L/nsBuQB0/1UCKQLLANIEfwWp77AG1gEBCCD5RxQAAAAAAAAAAAAAAAAAAAAAoAs6BRAD//88/wIAdv9FADcANP+vAMoCYPkvAl0DYwHS/k8AsvucAmH+7v16AbYAdf8wAkcCxQA0BCAGdu6EBkUCPghM+fEUAAAAAAAAAAAAAAAAAAAAAMELPgXjAv7/Pf8CAGv/VgBSADT/kQC4Akv5SwIsA1wBvP4PAIv8lAKS/tL9egG2AG7/BQJsAr0AGgOhBrjtagZUAloIc/mKFQAAAAAAAAAAAAAAAAAAAADgC0AFtwL9/z7/AwBS/2wAegBJ/5oArAJG+XcC/gJYAaj+yf83/ZICv/61/XkBtQBw/9kBjgKuABsCAAdg7VMGcgJyCJj5EBYAAAAAAAAAAAAAAAAAAAAA/wtDBYwC/P9B/wMAUv94AJQAU/+gAJICs/gCA9gCVgGW/qX/bv2AAun+mf15AbMAe/+wAbUClgAOAUoHWO1CBn0CbAi8+YYWAAAAAAAAAAAAAAAAAAAAAB4MRgVjAvv/RP8DAGb/iACzAFz/tgCDAj/4agO7AlUBh/63/3n9VgIW/3/9eQGxAHn/igHgAnYADwBkB4vtSwaAAmEI3/nzFgAAAAAAAAAAAAAAAAAAAAA8DEkFPAL7/0f/BABu/5QAsgBs/8EAdQKn9+kDowJVAX3+q/91/RgCSf9p/XoBrgBu/2cBCwNSAAn/Vgfk7YMGYAJHCAP6UxcAAAAAAAAAAAAAAAAAAAAAVgxMBRgC+/9J/wQAjv+WAMkAhv/JAFcC8PZtBI0CVQFz/pv/pv3ZAXv/Vv16AawAZv9MATUDMgAV/j0HTu7WBi0CDwgp+qAXAAAAAAAAAAAAAAAAAAAAAG0MUAX1Afz/S/8EAJ7/nwChAJz/zAA7Av716gR2AlQBaf6W/8r9sAGh/0T9egGqAGD/OAFXAxkANv0MB7TuKwfnAcgHUPrcFwAAAAAAAAAAAAAAAAAAAACDDFQF1gH8/03/BAC4/5sAqgC8/9QAEgIS9UsFXQJUAVz+lf/z/ZcBs/8y/XoBqQBc/yABegMIAHP81gYJ74QHlQFlB3r6BxgAAAAAAAAAAAAAAAAAAAAAmgxYBbkB/P9O/wQAuf+lAKkA0v/6APkBLfTGBUMCVAFP/pb/Ef6SAbX/Hf16AacAX/8NAZYD+v/Y+3kGRe/YB2ABBQem+hYYAAAAAAAAAAAAAAAAAAAAALEMWwWfAfv/Tv8EAMb/rwDGAOf/BwHjARnz+wUoAlQBQ/6J/zP+ggGu/wf9eQGmAGf/AAGxA+v/SvsSBmPvDAgPAZsG0/oLGAAAAAAAAAAAAAAAAAAAAADKDF8FhwH6/0//BADE/7IA6QD5/yQBzQFf8osGEgJUATv+gP8//mMBqf/z/HkBpQBm/+0AzQPY/+X6ngVj7yQIzgAqBgD73xcAAAAAAAAAAAAAAAAAAAAA3wxiBXIB+/9O/wQAsP+4ALkABwAoAcUBlPF2BgACVAE3/oD/Rv5SAar/4/x4AaMAYP/bAOUDxP+B+hYFSO8sCHgAwAUq+4sXAAAAAAAAAAAAAAAAAAAAAPEMZAVeAfv/Tv8EAOL/nwC8ABQARAG8AePwmgbuAVMBMP6A/1f+KAG0/9T8dwGhAFT/ywAFBLL/TPqEBBPvHghFAFIFTfsQFwAAAAAAAAAAAAAAAAAAAAADDWgFTQH7/0z/BADv/44AwwAnAFABtAFQ8NMG2wFTASr+gv9a/gIBxf/C/HYBnQBO/7wAGwSm/yH69wPK7u8HAADbBGb7ehYAAAAAAAAAAAAAAAAAAAAAFg1rBT4B+v9L/wQA7/+NAN4AIwCRAa4Ble8KB8gBUwEn/of/Zv7lANn/sfx1AZwAU//KAD0EoP9B+lwDb+6WB/P/XwRx+8UVAAAAAAAAAAAAAAAAAAAAACgNbAUxAfr/Sv8DAOf/hQDrACgApgGsAULvLAe3AVQBJf6D/23+zQDt/6L8dQGcAGP/zwBPBJ3/SvrLAgfuLgfF/98DbPviFAAAAAAAAAAAAAAAAAAAAAA4DW4FJQH7/0n/AwDd/3gAwQAoANYBqQEN7y4HqgFUAST+fP9q/rAAAACW/HYBmwBm/80AWgSc/3X6PAKT7cYGwf9hA1T74hMAAAAAAAAAAAAAAAAAAAAARg1wBRsB+v9I/wMA4v9qAN8ALgC+AaUB8e5DB5sBVQEg/oD/bf6PABMAifx2AZgAgv/LAG8EnP97+sYBFu1JBnv/6AIo+9USAAAAAAAAAAAAAAAAAAAAAFUNcwURAfr/R/8CAND/XADlACcA3gGsAdzuSAeOAVUBHP6F/1n+cAAnAH78dgGVAJb/0gCABJz/0/pJAZPsvwV3/4IC5PqrEQAAAAAAAAAAAAAAAAAAAABkDXYFCgH6/0X/AgDM/1QA9wAeAN4BqwHE7kAHgwFUARb+bf9j/lkAPAB1/HUBkAB+/9wAjASc/xH73gAU7EkFXf8WAoX6chAAAAAAAAAAAAAAAAAAAAAAcQ15BQMB+v9D/wIAzf9VAPcACwC9Aa4B5+5BB3gBUwER/mf/af5KAE4Abfx1AYsAc//iAJsEnP8s+3AApev0BC7/sAEH+igPAAAAAAAAAAAAAAAAAAAAAH0NfAX9APr/Q/8CAMb/VQDqAAwA4QG9AfDuagduAVMBDf5q/2f+QABaAGb8dgGKAGv/5ACsBJz/ofsFAFbrrgRU/1oBZPnLDQAAAAAAAAAAAAAAAAAAAACIDX8F9wD6/0P/AgDH/1sA6QAGAL4BwgHq7poHZAFUAQf+cf9r/jgAYABg/HcBiQBz/+YAvQSc/9T7qf8164MENP8FAZ34cwwAAAAAAAAAAAAAAAAAAAAAkQ2EBfIA+v9D/wIA2v9LAPkA9P+0AdIBB+/QB1oBVQEB/nH/cv4mAGMAWfx4AYQAhf/qAM4EnP8l/Er/TOtmBDD/ygCt9yELAAAAAAAAAAAAAAAAAAAAAJsNiQXuAPr/Qv8CAPf/SwDuAAEAvQHTAUPvDAhTAVUB/f11/3L+EABkAFT8eAF/AHr/6QDdBJz/hPwM/6LrYARJ/40AlfbMCQAAAAAAAAAAAAAAAAAAAACiDY0F6gD6/0L/AgAWAFUA8AD7/6wB3wGA71wITQFUAfr9b/96/gIAZABS/HgBegB1/+sA6QSb/778xP407HIES/9vAFX1eQgAAAAAAAAAAAAAAAAAAAAAqQ2RBeUA+v9B/wIAJwBWAPoA/f+tAe0BvO+SCEgBVAH0/XX/df7z/2QAT/x3AXUAd//wAPYEmP8U/Y/+/Ox2BF3/YgD28zcHAAAAAAAAAAAAAAAAAAAAAK4NlQXhAPr/P/8CACgATADpAPD/wQHxAUTwiAhEAVQB7P1x/3j+7f9kAE38dwFtAF//7AD5BJL/fv1x/vjtdQR9/1cAi/IVBgAAAAAAAAAAAAAAAAAAAACzDZ0F3AD6/z//AgAjADsA4AD0/8UB+QGh8KMIQAFUAeL9a/98/uj/ZABL/HgBZgBe/+MA9wSG/9X9YP4m74YEfv9QADbxNgUAAAAAAAAAAAAAAAAAAAAAtg2mBdcA+/8+/wIAMABEAM8A7f+oAf4B0fC1CD4BVAHa/XH/ef7j/2MASvx4AWIAY//gAPwEdP8I/l7+h/CeBDj/QQAd8MEEAAAAAAAAAAAAAAAAAAAAALcNrAXQAPv/Pf8CAC0AVADIAO7/xAEDAv/w1QhAAVQB1f1y/3/+7P9gAE38eQFgAF7/0gD+BGD/ef5z/hHysAQM/ygAXu+kBAAAAAAAAAAAAAAAAAAAAAC1DbEFyQD7/zz/AgAzAFwAuQDy/wICBwIS8fIIRAFUAc/9cv+C/vX/WgBR/HkBXgBV/8IAAwVO/+H+jv6x8woF9v4KAATvsQQAAAAAAAAAAAAAAAAAAAAAsQ23BcEA/P88/wIAMgBbAJwA5P/6AQACVPEUCUcBVAHH/XT/i/4BAE4AVfx6AVkAWf++APsEQv/f/rH+SvW6BZP+5P8A79kEAAAAAAAAAAAAAAAAAAAAAK4NvgW3APz/Ov8CADwAXACcAML/7AEDAojxFwlIAVQBvv11/5f+CAA9AFj8egFUAFr/sAD2BDz/BP/Y/rX2IgYg/tL/Mu8cBQAAAAAAAAAAAAAAAAAAAACrDcYFrAD8/zn/AgBVAF0AswCU/+4BCQLY8QkJSgFUAbP9ef+b/gIALABc/HsBTwBl/6gA7wQ5/xf/BP/K98EGyP3T/3PvYwUAAAAAAAAAAAAAAAAAAAAAqA3PBaAA/P84/wMAWwBoAJQAaP/9AQsCF/IPCU8BVAGs/Xj/nv4SACEAZPx7AUwAZP+ZAOQEOP8i/zr/YPiMB5392v+f75sFAAAAAAAAAAAAAAAAAAAAAKEN1gWSAA=="},firm:{q0:-1,n:141,d:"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"}};var{sin:F0,cos:__,max:qu,min:M_,PI:U0}=Math,Yu=U0/180,Ju={};for(let[i,t]of Object.entries(D0)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);Ju[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var L0=44,S_={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function wA(i,t,e,n){let s=qu(0,M_(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*L0,c=a+L0,l=t.d,A=h=>(l[a+h]+(l[c+h]-l[a+h])*o)/4e3,f=n>0;for(let h=0;h<41;h++)i[h]=0;for(let h=0;h<11;h++)i[h]=A(h);for(let h=0;h<7;h++)i[(f?he.L:he.R)+h]=A(11+h),i[(f?he.R:he.L)+h]=A(18+h);for(let h=0;h<4;h++)i[(f?he.AL:he.AR)+h]=A(25+h),i[(f?he.AR:he.AL)+h]=A(29+h);if(!f)for(let h of[he.px,he.pyaw,he.proll,he.cyaw,he.croll,he.hyaw,he.L,he.R])i[h]=-i[h];return[A(41)*n,A(42),A(43)*n]}function z0(i,t){let e=jr(),n=wA(e,i,0,t),s=t>0?he.R:he.L,r=__(n[2]),o=F0(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var k0=jr();function N0(i,t,e){let n=wA(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Dt(-.4,-.12,t),r=wA(k0,i.run,t,i.s);I0(e,e,k0,s),n[0]=we(n[0],r[0]+i.ro[0],s),n[1]=we(n[1],r[1]+i.ro[1],s),n[2]=we(n[2],r[2],s)}return n}function O0(i,t){let e=S_[i],n=Ju[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&Ju[e.run]},r=jr(),o=wA(r,n,0,t),a=t>0?he.R:he.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*Yu-r[a+3],yaw:e.yaw*Yu-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*Yu-r[a+5]*.6,knee:e.knee},s.o=z0(n,t),s.run&&(s.ro=z0(s.run,t)),s}function G0(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?he.R:he.L,a=s>0?he.L:he.R,c=Dt(-.13,-.015,e)*(1-Dt(.05+(n.hold||0),.34+(n.hold||0),e)),l=Dt(-.075,-.005,e)*(1-Dt(0,.09,e)),A=Dt(-.13,-.015,e)*(1-Dt(.1,.46,e)),f=Dt(.01,.2,e)*(1-Dt(.34,.62,e));t[o+1]+=r.y*l+n.rise*f,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*c,t[o+5]=we(t[o+5],n.roll*U0/180,c),t[o+6]+=r.knee*Dt(-.16,-.02,e)*(1-Dt(.1,.36,e)),t[o]+=s*n.across*f,t[o+1]=qu(t[o+1],$o*.95+qu(0,F0(t[o+3]))*.105),i.type==="outside"&&(t[he.cyaw]+=s*.16*f,t[he.proll]+=0),i.type==="chip"&&(t[he.cpitch]-=.14*Dt(-.1,.02,e)*(1-Dt(.2,.5,e)),t[o+3]-=.5*Dt(0,.1,e)*(1-Dt(.3,.5,e)))}var{sin:Mn,cos:_A,abs:Ku,min:hi,max:Sn,PI:As,atan2:T_,hypot:FE,sign:ju}=Math,Hs=O,Pl=qe,E_=new Hs(1,0,0),V0=new Hs(0,1,0),C_=new Hs(0,0,1),B_=35*As/180,Bl=1.17,ci=Zr.names.map(i=>new Hs(...Zr.bones[i])),El=Object.fromEntries(Zr.names.map((i,t)=>[i,t])),ta=$o*Bl,MA=new Ft,Tn=i=>new Pl().setFromAxisAngle(E_,i),$r=i=>new Pl().setFromAxisAngle(V0,i),fs=i=>new Pl().setFromAxisAngle(C_,i),ie=(i,t,e)=>new Hs(i,t,e);function bA(i,t){let e=i.clone().negate().normalize(),n=new Hs().crossVectors(e,t).normalize(),s=new Hs().crossVectors(n,e);return MA.makeBasis(n,e,s),new Pl().setFromRotationMatrix(MA)}function Cl(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),m=s(d);return g*m<=0?0:2*g*m/(g+m)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,c=i[n][1],l=i[n+1][1],A=r(n)*o,f=r(n+1)*o,h=a*a,u=h*a;return c*(2*u-3*h+1)+A*(u-2*h+a)+l*(3*h-2*u)+f*(u-h)}function H0(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),c=(n+s)*.998,l=1;a>c&&(r&&(l=hi(r,a/c)),a=hi(a,c*l)),n*=l,s*=l,o.normalize();let A=(a*a+n*n-s*s)/(2*a),f=Math.sqrt(Sn(0,n*n-A*A)),h=e.clone().addScaledVector(o,-e.dot(o));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(h,f),end:i.clone().addScaledVector(o,a),p:h}}function P_(i,t){let e=i.P,n=e.bones;i.keeperSet||(e.set(jr(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,m,p,b)=>{n[g].position.copy(ci[g]).sub(ci[m]).applyQuaternion(p).add(n[m].position),n[g].quaternion.copy(b)};n[0].position.copy(t.hip).divideScalar(Bl),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let c=n[2].position.clone().add(ie(0,.36,0).applyQuaternion(r)),l=t.look.clone().divideScalar(Bl).sub(c).normalize(),A=ie(0,1,0).applyQuaternion(r).lerp(V0,.35).normalize(),f=new Hs().crossVectors(A,l).normalize(),h=new Hs().crossVectors(l,f);MA.makeBasis(f,h,l);let u=new Pl().setFromRotationMatrix(MA),d=r.angleTo(u);d>1.05&&(u=r.clone().slerp(u,1.05/d)),t.nod&&u.multiply(Tn(t.nod)),a(3,2,r,r.clone().slerp(u,.45)),a(4,3,n[3].quaternion,u);for(let g of["L","R"]){let m=g==="L"?1:-1,p=El["arm"+g],b=t.hands[g],y=ci[p].clone().sub(ci[2]).applyQuaternion(r).add(n[2].position),v=b.p.clone().divideScalar(Bl),E=v.clone().sub(y).normalize(),T=Dt(.4,.52,v.distanceTo(y));y.addScaledVector(E,.045*T),v.addScaledVector(E,-.055);let x=H0(y,v,b.pole,ci[El["fore"+g]].distanceTo(ci[p]),ci[El["hand"+g]].distanceTo(ci[El["fore"+g]]),1.07),_=x.p.clone().negate(),I=fs(-m*B_);n[p].position.copy(y),n[p].quaternion.copy(bA(x.mid.clone().sub(y),_)).multiply(I),n[p+1].position.copy(x.mid),n[p+1].quaternion.copy(bA(x.end.clone().sub(x.mid),_)).multiply(I),n[p+2].position.copy(x.end),n[p+2].quaternion.copy(n[p+1].quaternion),n[p+2].scale.setScalar(1.26);let B=t.feet[g],P=El["thigh"+g],k=ci[P].clone().sub(ci[0]).applyQuaternion(s).add(n[0].position),U=H0(k,B.p.clone().divideScalar(Bl),B.pole,ci[P].distanceTo(ci[P+1]),ci[P+1].distanceTo(ci[P+2]));U.mid.y<.075&&(U.mid.y=.075),U.end.y<.06&&(U.end.y=.06),n[P].position.copy(k),n[P].quaternion.copy(bA(U.mid.clone().sub(k),U.p)),n[P+1].position.copy(U.mid);let R=bA(U.end.clone().sub(U.mid),U.p);n[P+1].quaternion.copy(R);let H=B.q.clone().slerp(R.clone().multiply(Tn(B.toe??.55)),B.free||0);n[P+2].position.copy(U.end),n[P+2].quaternion.copy(H),a(P+3,P+2,H,H),!B.free&&B.heel>0&&n[P+3].quaternion.multiply(Tn(-hi(B.heel,.7)))}}function TA(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=Mn(As*Un(o/.8)),c=Dt(.72,1,o),l=(1-Dt(0,.3,o))*(i.calm??1),A=n*4.4,f=Mn(A)*l,h={feet:{},hands:{}},u=.24+.07*c+.05*r,d=.8-.075*c-.1*r+.012*_A(A*2)*l;h.hip=ie(t+.045*f,d+.075*a,e-.1-.03*c);let g=.42+.1*c+.12*r;h.pq=fs(-.035*f).multiply(Tn(.34+.08*c+.1*r)),h.cq=fs(.03*f).multiply(Tn(g)),h.look=s||ie(t,1,e+9);for(let[m,p]of[["L",1],["R",-1]]){let b=Sn(0,-p*f-.25)*.05*l,y=.16+.18*c+b*5;h.feet[m]={p:ie(t+p*(u+0),ta+Mn(y)*.115+b+.06*a,e),q:$r(p*.26).multiply(Tn(y)),heel:y,pole:ie(p*.32,0,1),free:0},h.hands[m]={p:ie(t+.03*f+p*(.33+.05*c),.8+.02*Mn(A+p)*l-.03*c+.05*a,e+.42),pole:ie(p*.75,-.65,-.25)}}return h}var Zu=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:we(i.free||0,t.free||0,e),heel:we(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function R_(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,c=ju(o.x-t)||1,l=s/r,A=Sn(0,s-r),f=Ku(o.x-t),h=Sn(.16,hi(2.35,o.y)),u=c>0?"L":"R",d=c>0?"R":"L",g={feet:{},hands:{}},m=TA({...i,hop:1,crouch:.25}),p=Sn(.32,hi(1.62,T_(f-.12,h-.52))),b=.99,y=ie(o.x-c*b*Mn(p),Sn(.24,h-b*_A(p)),o.z-.16),v=y.y,E=hi(.42,.1+.17*f),T=.72,x=Ku(y.x-m.hip.x)*1.45/r,_=l<=0?0:l<T?1.0069*l*l:.522+1.707*(l-T),I=hi(.6,x*.17),B=we(m.hip.x,y.x,hi(1,_))+c*I*(1-Math.exp(-A/.17)),P=m.hip.y,k=.185,U=l<1?Cl([[0,P],[.3,hi(P,.66)-.03*(1-v)],[T,we(.58,v,.6)],[1,v]],l):0,R=l<1?0:(v-we(.58,v,.6))/(r*.28)*.16,H=v+R*A-4.9*A*A,Y=(R+Math.sqrt(Sn(0,R*R+19.6*Sn(0,v-k))))/9.8;l>=1&&(U=A<Y?Sn(k,H):k+.035*Mn(As*Un((A-Y)/.22))*Un(v-.2)),g.hip=ie(B,U,we(m.hip.z,y.z,Dt(.05,1,l))+.05*Dt(0,.4,A));let X=Dt(0,Y+.05,A),nt=Dt(Y+.05,Y+.55,A),D=1.5,G=p+(D-p)*X,q=Cl([[0,0],[.18,.09],[.42,.36],[T,.73],[1,1]],l),it=Cl([[0,0],[.18,.2],[.42,.54],[T,.86],[1,1.03]],l),yt=c*(.42*Dt(.05,.5,l)*(1-.45*Dt(.6,1,l))+.3*X),J=Mn(As*Un(l))*0;g.pq=fs(-c*(l<1?p*q:we(p,D+.03,X))).multiply($r(yt*.8)).multiply(Tn(we(.42,.1,Dt(.25,.9,l))+.1*X+.1*nt)),g.cq=fs(-c*(l<1?p*it:we(p*1.03,D-.1,X)-.16*nt)).multiply($r(yt)).multiply(Tn(we(.52,-.04,Dt(.25,.95,l))+.12*X+.16*nt));let st=(rn,...N)=>ie(...N).applyQuaternion(rn).add(g.hip),lt=(rn,...N)=>ie(...N).applyQuaternion(rn),_t=t+c*we(.31,.31+E,Dt(0,.24,l)),gt=Cl([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Gt=Mn(As*Un(l/.24))*.05,Be={p:ie(_t+c*Mn(gt)*.03,ta+Mn(hi(gt,1.3))*.135+Gt,e+.04*Dt(0,.3,l)+(1-_A(gt))*.1),q:$r(c*we(.26,.72,Dt(0,.24,l))).multiply(Tn(gt)),heel:gt,pole:ie(c*.75,.1,1),free:0},Pt={p:st(g.pq,c*.07,-.86+.05*Un(A/.3)+.1*nt,-.13-.1*nt),q:g.pq.clone(),pole:lt(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[u]=Zu(Be,Pt,Dt(.76,1.02,l));let jt=Cl([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),Ae={p:ie(t-c*.31+c*.03*Dt(.3,.6,l),ta+Mn(hi(jt,1.3))*.135,e+(1-_A(jt))*.1),q:$r(-c*.2+c*.35*Dt(.1,.5,l)).multiply(Tn(jt)),heel:jt,pole:ie(-c*.1+c*.35*Dt(.1,.5,l),.05,1),free:0},qt=Dt(.62,1.05,l)*(1-.55*Dt(Y*.4,Y+.12,A)),Ve={p:st(g.pq,-c*(.13+.1*qt-.1*X),-.8+.4*qt+.12*nt,-.1+.24*qt+.16*X),q:g.pq.clone(),pole:lt(g.pq,-c*(.55-.35*X),.35,1),free:1,toe:.75};g.feet[d]=Zu(Ae,Ve,Dt(.5,.86,l));let Te=Dt(.22,.97,l),Pn=Dt(.3,1,l),Le=Mn(As*Un(l/.42))*.1,xi=lt(g.pq,1,0,0),Ye=st(g.cq,0,b,.16),Rn=l<1?o.clone().add(ie(g.hip.x-y.x,g.hip.y-y.y,g.hip.z-y.z).multiplyScalar(1-Dt(.75,1,l))):Ye.clone(),$n=Dt(0,.12,A);l>=1&&Rn.copy(o).add(ie(g.hip.x-y.x,g.hip.y-y.y,0)).lerp(Ye,$n);for(let[rn,N,Nn]of[[u,c,Te],[d,-c,Pn]]){let Ee=m.hands[rn].p.clone().sub(m.hip).applyQuaternion(fs(-c*p*it*.7)).add(g.hip);Ee.y-=Le,Ee.z-=Le*.4;let ve=Rn.clone().addScaledVector(xi,N*.095).addScaledVector(lt(g.cq,0,1,0),N===c?.02:-.02);if(i.held)ve.copy(Rn).addScaledVector(xi,N*.12).lerp(st(g.cq,N*.12,.34,.36),Dt(.03,.4,A));else{let ut=st(g.cq,N*.1,N===c?.88:.8,N===c?.2:.3);ut.y=Sn(N===c?.1:.13,ut.y),ve.lerp(ut,nt)}ve.y=Sn(.105,ve.y),g.hands[rn]={p:Ee.lerp(ve,Nn).addScaledVector(lt(g.cq,-N*.25*(N===c?0:1),.25,1),.24*Mn(As*Nn)),pole:ie(N*.6,-.6,-.35).lerp(lt(g.cq,N*.55,-.2,-.75),Te)}}return g.look=l<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(ie(g.hip.x,1,e+8),Dt(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*nt:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function I_(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,c=TA({...i,hop:1,crouch:.1}),l=Dt(.15,1,a),A=Sn(.14,hi(2.6,r.y)),f=Sn(-.9,hi(.9,r.x-t)),h=ju(f)||1,u=1-Dt(.35,.95,A),d=Dt(1.45,2,A),g={feet:{},hands:{}},m=Sn(0,r.z-e-.5)*.85*l,p=i.held?0:Dt(.35,.9,n-s),b=Dt(.05,.8,a)*f*.72,y=d*Sn(0,A-1.86)*Mn(As*Un((n-s*.45)/(s*1.1+.12))),v=Mn(As*Un(a/.55))*.07*d;g.hip=ie(c.hip.x+b,we(we(c.hip.y,.88,d*l),.47,u*l)-v+y,c.hip.z+.08*u*l+.06*d*l+m);let E=-f*.22*l;g.pq=fs(E*.6).multiply(Tn(we(we(.42,.12,d*l),.55,u*l))),g.cq=fs(E).multiply(Tn(we(we(.52,-.05,d*l),1.02,u*l)));for(let[T,x]of[["L",1],["R",-1]]){let _=x===h,I=_?Dt(.02,.34,a):Dt(.34,.72,a),B=Mn(As*Un(_?a/.34:(a-.34)/.38))*.05,P=u*l*(_?0:1),k=we(.34,.15,l)+.9*P+.8*d*Un(y*6),U=d*Un(y*5)*(_?1:0);g.feet[T]={p:ie(t+x*we(.31,.23,l)+b*I,ta+Mn(hi(k,1.3))*.13+B+y+.22*U,e-.34*P+.08*U+m),q:$r(x*.24).multiply(Tn(k)),heel:k,pole:ie(x*we(.32,.5,u*l),-.6*P,1),free:Un(y*6)*.8,toe:.6};let R=(...X)=>ie(...X).applyQuaternion(g.cq).add(g.hip),H=g.hip.clone().add(ie(x*.31,.02,.5)),Y=ie(r.x+x*(i.held?.12:.1),A,r.z-.02);Y.y=Sn(.11,Y.y),i.held&&Y.lerp(R(x*.12,.34,.36),Dt(.03,.35,n-s)),g.hands[T]={p:c.hands[T].p.clone().add(ie(b,0,0)).lerp(Y,l).lerp(H,p),pole:ie(x*we(.7,.45,d),-.65,-.25)}}return g.look=i.held?ie(g.hip.x,1,e+8):i.ball?ie(i.ball.x,i.ball.y,Sn(i.ball.z,e+1.1)):r.clone(),g}function SA(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:we(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=Zu(i.feet[s],t.feet[s],e);return n}function D_(i,t,e){let n=ju(t.go?.G.x-t.x)||1,s=i.hip,r=we(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:ie(r-n*.12,.45,o),pq:fs(-n*.42).multiply(Tn(.62)),cq:fs(-n*.34).multiply(Tn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let A=l===n;a.hands[c]={p:ie(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:ie(l*.6,.2,-.4)},a.feet[c]=A?{p:ie(r-n*.1,ta+.1,o-.42),q:Tn(1.2),heel:1.2,pole:ie(n*.4,-.5,1),free:0}:{p:ie(r-n*.42,ta,o+.02),q:$r(-n*.3).multiply(Tn(.1)),heel:.1,pole:ie(-n*.5,.2,1),free:0}}return SA(SA(i,a,Dt(0,.52,e)),TA({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Dt(.44,1,e))}function Q0(i,t){let e=t.q===void 0?0:t.q<0?Un((t.q+.3)/.3):1,n={...t,hop:e},s=TA(n);if(t.go&&t.go.t>0){let a={...t,...t.go},c=Ku(a.G.x-t.x),l=t.go.dive??c>(a.G.y<.6?.55:.72)?R_(a):I_(a);s=SA(s,l,Dt(0,.07,a.t)),t.up>0&&(s=D_(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Dt(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=SA(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,c]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(ie(1,0,0).applyQuaternion(s.cq),c*.1),t.grab.w);P_(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(ie(0,0,.05).applyQuaternion(s.cq))}var{ss:Ut,mix:jn,angle:W0}=Nu,{sin:to,cos:X0,max:Ui,min:Ai,PI:Vs,exp:L_,atan2:z_}=Math,fi={scene:null},Y0=new O(0,1,0),ea=class{constructor(t){this.pl=new pA(t),fi.scene.add(this.pl.group),this.pose=Ki(),this.t=Ki(),this.b=Ki(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=X0(t.yaw),a=to(t.yaw),c=t.vx*a+t.vz*o,l=t.vx*o-t.vz*a,A=Ui(r,.01);t.ph=(t.ph+Ru(r)*e*(r>.15?1:0))%1;let f=null,h=0,u=Ut(.25,1.1,r),d=t.gk?1:fi.sim&&fi.sim.ball.owner&&fi.sim.ball.owner.team!==t.team?.35:.08;Xn(n,this.time,t.id,d*(t.gk?.9:.8)),u>0&&(Pu(this.b,r,l/A,c/A,t.ph,{low:t.gk?.8:0}),gr(n,n,this.b,u)),n[S.croll]-=t.lean*.2*u,n[S.proll]-=t.lean*.13*u,n[S.px]+=t.lean*.05*u;let g=30;if(this.sp=(this.sp||0)+((t.sprint?1:0)-(this.sp||0))*Ai(1,e*7),this.sp>.02&&(n[S.cpitch]+=.13*this.sp*u,n[S.ppitch]+=.05*this.sp*u,n[S.hpitch]-=.12*this.sp*u,n[S.AL+3]+=.25*this.sp*u,n[S.AR+3]+=.25*this.sp*u),!s&&fi.sim){let y=fi.sim.ball,v=W0(t.yaw,z_(y.x-t.x,y.z-t.z));n[S.hyaw]+=Ui(-1,Ai(1,v))*.7,y.owner===t&&(n[S.hpitch]+=.16*u)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let y=Zo[s.style],v=ml[s.style],E=s.t<y?(s.t-y)*1.25:s.t-y,T=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=O0({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=fi.sim.spot(t,s));let x=this.K,_=N0(x,E,this.b),I=_[0]-x.s*x.W.side,B=_[1]+x.W.fwd-.02,P=X0(T),k=to(T);if(G0(x,this.b,E),s.rise>.06){let U=Ut(-.2,-.01,E)*(1-Ut(.05,.32,E)),R=x.s>0?S.R:S.L,H=this.b;H[R+1]+=Ai(.8,s.rise)*U,H[S.croll]+=(x.s>0?1:-1)*.42*Ai(1,s.rise/.6)*U,H[S.proll]+=(x.s>0?1:-1)*.3*Ai(1,s.rise/.6)*U,H[S.cpitch]-=.16*U,H[R+6]+=.35*U}h=Ut(0,Ai(.1,y*.55),s.t)*(1-Ut(v-.24,v,s.t)),gr(n,n,this.b,h),f=[this.hit[0]+P*I+k*B,this.hit[1]-k*I+P*B,T+_[2]],g=90;break}case"header":{let y=s.C,v=s.t,E=Ut(y*.3,y,v)*(1-Ut(y+.04,y+.34,v)),T=Ut(y*.25,y*.8,v)*(1-Ut(y*.86,y*1.12,v)),x=Ut(y*.84,y*1.1,v)*(1-Ut(y+.12,y+.42,v)),_=Ut(0,y*.22,v)*(1-Ut(y*.28,y*.55,v))+Ut(y+.28,y+.36,v)*(1-Ut(y+.38,s.len,v)),I=Ui(0,s.lift),B=Ai(1,I/.25);h=Ut(0,.08,v)*(1-Ut(s.len-.14,s.len,v));let P=this.b;Xn(P,this.time,t.id,.1),P[S.ry]=I*E,P[S.py]-=.13*_*(.4+.6*B)+Ui(0,-s.lift)*E,P[S.cpitch]+=-.42*T+.62*x,P[S.ppitch]+=.16*T-.18*x,P[S.hpitch]+=-.34*T+.34*x,P[S.pz]+=-.05*T+.05*x;let k=E*B;P[S.L+2]+=-.3*k*(1-.5*x),P[S.R+2]+=-.14*k+.26*x*B,P[S.L+1]+=.2*k,P[S.R+1]+=.1*k,P[S.L+3]=1.05*k,P[S.R+3]=.75*k;for(let[U,R]of[[S.AL,1],[S.AR,-1]])P[U]=jn(P[U],.95-1.5*x,Ui(T,x)*.9),P[U+1]=jn(P[U+1],.95,Ui(E,T)*.9),P[U+3]=jn(P[U+3],1.25,Ui(E,T));gr(n,n,P,h),g=70;break}case"hop":{let y=s.t>0?to(Vs*Ai(1,s.t/s.len)):0;Xn(n,this.time,t.id,.05),n[S.ry]=.3*y,n[S.L+3]=n[S.R+3]=.8*y,n[S.AL]=n[S.AR]=.75,n[S.AL+1]=n[S.AR+1]=-.12,n[S.AL+3]=n[S.AR+3]=1.1,n[S.hpitch]-=.12*y,g=45;break}case"fall":{let y=s.t,v=Ut(.04,.36,y),E=Ut(s.len-.52,s.len-.06,y),T=v*(1-E),x=Ut(.05,.24,y)*(1-Ut(.55,.9,y));Xn(n,this.time,t.id,0),n[S.rpitch]=1.42*T,n[S.ry]=.14*T+.1*to(Vs*Ai(1,y/.36)),n[S.rroll]=s.side*.55*Ut(.4,.75,y)*(1-E),n[S.AL]=jn(n[S.AL],2.1,Ui(x,T*.6)),n[S.AR]=jn(n[S.AR],2.2,Ui(x,T*.6)),n[S.AL+1]=jn(n[S.AL+1],.55,T),n[S.AR+1]=jn(n[S.AR+1],.45,T),n[S.AL+3]=n[S.AR+3]=jn(.5,.9,T),n[S.L+2]-=.16*T,n[S.R+2]+=.1*T,n[S.L+1]+=.1*T,n[S.R+1]+=.05*T,n[S.L+3]=.9*T,n[S.R+3]=.7*T,n[S.hpitch]=-.45*T,n[S.py]-=.16*to(Vs*E),g=40;break}case"throwin":{let y=s.wait?0:s.t,v=s.C||.3,E=s.wait?0:Ut(0,v*.6,y)*(1-Ut(v*.66,v,y)),T=s.wait?0:Ut(v*.66,v+.06,y)*(1-Ut(v+.2,s.len||.72,y)),x=Ut(0,.2,this.hands=Ai(1,(this.hands||0)+e))*(s.wait?1:1-Ut(v+.15,s.len,y));Xn(n,this.time,t.id,.05),n[S.hold]=x,n[S.hx]=0,n[S.hy]=s.h[0],n[S.hz]=s.h[1],n[S.spread]=.105,n[S.cpitch]+=-.36*E+.5*T,n[S.ppitch]+=.14*E-.1*T,n[S.hpitch]+=.2*E-.25*T,n[S.L+2]+=.2,n[S.R+2]-=.2,n[S.R+3]+=.55*Ui(E,T),n[S.R+1]+=.05*Ui(E,T),g=60;break}case"claim":{let y=s.C,v=s.t,E=Ut(y*.25,y,v)*(1-Ut(y+.06,y+.36,v)),T=Ut(y*.15,y*.85,v)*(1-Ut(s.len-.2,s.len,v)),x=Ut(0,y*.2,v)*(1-Ut(y*.25,y*.5,v));Xn(n,this.time,t.id,.35*(1-T)),n[S.ry]=s.lift*E,n[S.py]-=.12*x,n[S.hold]=T,n[S.hx]=0,n[S.hy]=jn(1.25,s.by-s.lift*E,T),n[S.hz]=.24,n[S.spread]=.1,n[S.hpitch]=-.35*T,n[S.L+2]+=.2*E,n[S.L+1]+=.3*E,n[S.L+3]=.3*E,g=60;break}case"trap":gl(n,{foot:-1,bx:-.05,bz:.34},.15),n[S.hpitch]+=.18,g=40;break;case"head":{let y=Ai(1,s.t/s.len),v=Math.sin(Vs*y);n[S.py]+=.34*v,n[S.cpitch]+=(y<.42?-.34*Ut(0,.4,y):-.34+.95*Ut(.42,.58,y))*(1-Ut(.75,1,y)),n[S.AL]+=.9*v,n[S.AR]+=.9*v,g=50;break}case"poke":gl(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":gr(n,n,zu(this.b,s,s.t),1),g=40;break;case"stumble":ku(n,s.t);break;case"dive":Iu(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":Du(n,Ut(0,.12,s.t));break;case"throw":gr(n,n,Lu(this.b,s.t),Ut(0,.08,s.t)),g=45;break;case"step":Fu(n,s.t,s.side),g=50;break;case"drag":{let y=s.t/s.len,v=Ut(.02,.18,y)*(1-Ut(.36,.55,y));n[S.R+1]+=.17*v,n[S.R+2]=jn(n[S.R+2],.34-.22*Ut(.12,.4,y),v),n[S.R+3]=jn(n[S.R+3],-.25,v),n[S.py]-=.07*v,n[S.cpitch]+=.16*v,n[S.hpitch]+=.22*v,n[S.AL+1]+=.7*v,n[S.AR+1]+=.7*v,g=45;break}case"meg":gl(n,{foot:-1,bx:-.04,bz:.5},s.t),g=50;break;case"rain":{let y=s.t/s.len,v=Ut(0,.22,y)*(1-Ut(.45,.9,y)),E=Ut(.18,.4,y)*(1-Ut(.5,.8,y));n[S.cpitch]+=.42*v,n[S.hpitch]-=.25*v,n[S.ry]=.12*E,n[S.R+1]+=.42*E,n[S.R+2]-=.34*E,n[S.R+3]+=1*E,n[S.L+2]+=.1*v,n[S.AL+1]+=.9*v,n[S.AR+1]+=.9*v,n[S.AL]-=.5*v,n[S.AR]-=.5*v,g=50;break}case"spin":n[S.cpitch]+=.12,n[S.py]-=.05,n[S.AL+1]+=.6,n[S.AR+1]+=.6;break;case"look":n[S.hyaw]+=1.05*to(s.t/s.len*Vs*2),n[S.cyaw!==void 0?S.cyaw:S.hyaw]+=.12*to(s.t/s.len*Vs*2);break;case"call":{let y=Ut(0,.18,s.t)*(1-Ut(s.len-.2,s.len,s.t));n[S.AR]=jn(n[S.AR],2.7,y),n[S.AR+3]=jn(n[S.AR+3],.25,y),g=45;break}case"cheer":Uu(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}gr(this.pose,this.pose,n,1-L_(-e*g));let m=this.pl.mat.userData.u,p=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;m.smile.value+=(p-m.smile.value)*Ai(1,e*8),m.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-m.brow.value)*Ai(1,e*10),this.pl.face(0,e);let b=this.at;b[0]=t.x,b[1]=t.z,b[2]=t.yaw,f&&(b[0]=jn(t.x,f[0],h),b[1]=jn(t.z,f[1],h),b[2]=t.yaw+W0(t.yaw,f[2])*h),this.pl.set(this.pose,b[0],b[1],b[2]),t.gk&&this.save(t,e)}save(t,e){let n=fi.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,c=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=Ui(0,Ai(1,this.kw+e*(o?13:-7))),o){let l=t.team?-1:1,A=-l*en,f=(y,v,E)=>new O(y*l*c,v*c,(E-A)*l*c),h=fi.sim.ball,u={x:(s?s.x0:t.x)*l*c,z:((s?s.z0:t.z)-A)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:f(h.x,h.y,h.z)};if(s){let y=f(...s.G);u.go={t:s.t,D:s.D,G:y},s.saved&&fi.sim.ball.shot&&(u.grab={p:u.ball.clone().setZ(y.z),w:Ut(s.D-.1,s.D,s.t)*(1-Ut(s.D+.02,s.D+.12,s.t))}),u.up=Ut(1.02,1.72,s.t),u.upX=t.x*l*c,u.upZ=u.z}let d=a.map(y=>[y.position.clone(),y.quaternion.clone()]),g=this.pl.group,m=this.pl.tilt;g.updateMatrix(),m.updateMatrix();let p=new Ft().makeRotationY(t.team?Vs:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(m.matrix),b=new qe().setFromAxisAngle(Y0,-(t.team?Vs:0)).multiply(g.quaternion).multiply(m.quaternion);Q0(this.H,u),this.solved=a.map(y=>[y.position.clone(),y.quaternion.clone()]),this.frame=[0,A,t.team?Vs:0],this.mixBones(d,p,b)}else if(this.kw>0&&this.solved){let l=a.map(m=>[m.position.clone(),m.quaternion.clone()]),A=this.pl.group,f=this.pl.tilt;A.updateMatrix(),f.updateMatrix();let[h,u,d]=this.frame,g=new Ft().makeRotationY(d).setPosition(h,0,u).invert().multiply(A.matrix).multiply(f.matrix);this.mixBones(l,g,new qe().setFromAxisAngle(Y0,-d).multiply(A.quaternion).multiply(f.quaternion))}}mixBones(t,e,n){let s=Ut(0,1,this.kw),[r,o,a]=this.frame,c=this.pl.group;c.position.set(r,0,o),c.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,A)=>{let f=t[A][1].premultiply(n);l.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/c.scale.x)).lerp(this.solved[A][0],s),l.quaternion.copy(f).slerp(this.solved[A][1],s)})}dispose(){fi.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var{sin:KE,cos:ZE,abs:jE,min:$E,max:tC,hypot:eC,atan2:nC,PI:iC,sign:sC,sqrt:rC,exp:oC}=Math;var q0=1.5,J0=2.1;var $u=[7.4,5.8],K0=[4.2,2.1],Z0=3.6;var Ie=oi+q0,ke=en+J0,Rl=[{id:"park",name:"Lakeside Ground",top:"#3f6fd1",mid:"#f2a66b",low:"#ffd9a0",key:"#ffe2b8",kp:2.7,sun:[-9,9,-8],hemi:["#cfe0ff","#5b7a48",.95],env:.75,grass:["#4c9a3c","#5aab47"],tiers:1,roof:0,ex:1.02,fog:"#e8b68e",seat:"#31508f"},{id:"city",name:"City Stadium",top:"#060a22",mid:"#101a48",low:"#24336f",key:"#f3f6ff",kp:2.9,sun:[7,14,-8],hemi:["#9fb4ff","#2c4a34",.72],env:.55,grass:["#2f8a3e","#3b9b49"],tiers:2,roof:1,ex:1.08,fog:"#182350",seat:"#24306e",night:1},{id:"winter",name:"Northern Arena",top:"#7fa3c9",mid:"#c3d6e8",low:"#f0f5fa",key:"#fff8ee",kp:2.3,sun:[8,12,-6],hemi:["#eaf3ff","#8fa3b0",1.15],env:.85,grass:["#3f8f55","#4b9d61"],tiers:2,roof:1,ex:1,fog:"#d6e4f0",seat:"#7a2331",snow:1}];function k_(i){let t=Math.min(44,Math.floor(2040/(ke*2+3))),e=(Ie*2+3)*t,n=(ke*2+3)*t,s=vl(e,n,r=>{r.save(),r.translate(e/2,n/2),r.scale(t,t);for(let a=0;a<18;a++)r.fillStyle=i.grass[a%2],r.fillRect(-Ie-2,-ke+a*ke/9,Ie*2+4,ke/9+.02);r.fillStyle=i.grass[1],r.fillRect(-Ie-2,-ke-2,Ie*2+4,2),r.fillRect(-Ie-2,ke,Ie*2+4,2);let o=yl(9);for(let a=0;a<5200;a++)r.fillStyle=o()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-Ie-1.5+o()*(Ie*2+3),-ke-1.5+o()*(ke*2+3),.03,.1+o()*.1);if(i.snow)for(let a=0;a<500;a++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((o()<.5?-1:1)*(Ie-.1+o()*1.4),-ke+o()*ke*2,.1+o()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-oi,-en,oi*2,en*2),r.beginPath(),r.moveTo(-oi,0),r.lineTo(oi,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let a of[-1,1]){let c=(A,f)=>r.strokeRect(-A,a>0?en-f:-en,A*2,f);c(...$u),c(...K0),r.beginPath(),r.arc(0,a*(en-Z0),.12,0,7),r.fill(),r.beginPath();let l=a>0?-Math.PI/2:Math.PI/2;r.arc(0,a*(en-$u[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let A of[-1,1]){r.beginPath();let f=Math.atan2(-a,-A);r.arc(A*oi,a*en,.7,f-Math.PI/4,f+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function F_(i,t){let e=yl(21),n=vl(1024,512,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);let a=8,c=26;for(let l=0;l<a;l++)for(let A=-1;A<r/c+1;A++){let f=A*c+l%2*13,h=l*o/a;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(f,h+54,c,10),e()<.1)continue;let u=e()<.42?i[e()*i.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][e()*8|0],d=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][e()*5|0],g=e()<.24;s.fillStyle=u,s.beginPath(),s.roundRect(f+4,h+27+(g?-3:0),18,36,7),s.fill(),s.strokeStyle=g?d:u,s.lineWidth=5,s.lineCap="round",s.beginPath(),g&&(s.moveTo(f+6,h+32),s.lineTo(f+2,h+12),s.moveTo(f+20,h+32),s.lineTo(f+24,h+12)),s.stroke(),s.fillStyle=d,s.beginPath(),s.arc(f+13,h+19+(g?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][e()*5|0],s.beginPath(),s.arc(f+13,h+16.5+(g?-3:0),7.6,Math.PI,0),s.fill()}});return n.wrapS=n.wrapT=rr,n.anisotropy=4,n}function j0(i,t,e){let n=Rl[t]||Rl[0],s={time:{value:0},hype:{value:.1}},r=D=>new ss(D),o=[],a=D=>(i.add(D),o.push(D),D),c=(D,G,q={})=>{let it=new ge(D,G);return it.receiveShadow=q.rs!==!1,it.castShadow=!!q.cs,a(it)};i.fog=new kr(n.fog,55,170),a(new ge(new Es(150,32,20),new xn({side:tn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Mt(n.top)},b:{value:new Mt(n.mid)},c:{value:new Mt(n.low)},n:{value:n.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:k_(n),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new ln(Ie*2+3,ke*2+3).rotateX(-Math.PI/2),l),c(new ln(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:n.snow?"#93a5b8":"#39424f",roughness:1}));let A=u0({add:a},c),f=h0(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),h=D=>r({map:D,roughness:.42,emissive:"#ffffff",emissiveMap:D,emissiveIntensity:n.night?.4:.16}),u=[],d=(D,G,q,it,yt)=>{let J=f.clone();J.repeat.set(yt,1),J.needsUpdate=!0;let st=c(new ln(D,xl),h(J));st.position.set(G,xl/2,q),st.rotation.y=it;let lt=c(new kn(D,.07,.14),r({color:"#f4f7fb",roughness:.4}));return lt.position.set(G,xl+.02,q),lt.rotation.y=it,[st,lt]};d(ke*2,Ie,0,-Math.PI/2,1.7),d(ke*2,-Ie,0,Math.PI/2,1.7);for(let D of[1,-1]){let G=d(Ie*2,0,D*ke,D>0?Math.PI:0,1.15);D<0&&u.push(...G)}{let D=[],G=[];for(let q of[-1,1])for(let it of[-1,1]){let yt=new Ii(.018,.018,1.05,6);yt.translate(q*oi,.525,it*en),D.push(yt);let J=new ln(.34,.24);J.translate(.17,.92,0),J.rotateY(it>0?.5:-.5),J.translate(q*oi,0,it*en),G.push(J)}c(qn(D),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(qn(G),r({color:"#ffd23f",roughness:.8,side:Ke}),{cs:!0})}let g=F_(e.colors,n.seat),m=new Gr({map:g,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:n.night?.1:.04});m.onBeforeCompile=D=>{D.uniforms.uT=s.time,D.uniforms.uH=s.hype,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],b=[],y=[],v=[],E=(D,G,q,it,yt,J,st)=>{let lt=st*.92,_t=st*.62,gt=[];for(let Pt=0;Pt<st;Pt++){let jt=new ln(D,1.12,Math.ceil(D/3),1),Ae=jt.attributes.uv,qt=(st-1-Pt)%8/8;for(let Te=0;Te<Ae.count;Te++)Ae.setXY(Te,Ae.getX(Te)*D/21+Pt*.137,qt+Ae.getY(Te)/8);jt.translate(0,yt+Pt*.62+.4,-J-Pt*.92-.3),jt.rotateY(it),jt.translate(G,0,q),b.push(jt);let Ve=new kn(D,.12,.92);Ve.translate(0,yt+Pt*.62-.08,-J-Pt*.92-.4),Ve.rotateY(it),Ve.translate(G,0,q),p.push(Ve)}let Gt=new kn(D,1.15,.25);Gt.translate(0,yt-.45,-J+.05),Gt.rotateY(it),Gt.translate(G,0,q),p.push(Gt);let Be=new kn(D,_t+yt+1.4,.3);return Be.translate(0,(_t+yt+1.4)/2-.5,-J-lt-.2),Be.rotateY(it),Be.translate(G,0,q),p.push(Be),[J+lt,yt+_t]};for(let[D,G,q,it]of[[ke*2+9,-Ie-1.2,0,Math.PI/2],[ke*2+9,Ie+1.2,0,-Math.PI/2],[Ie*2+6,0,ke+2.4,Math.PI]]){let[yt,J]=E(D,G,q,it,1.75,2,8);if(n.tiers>1&&([yt,J]=E(D,G,q,it,J+1.7,yt-1.4,9)),n.roof){let st=new kn(D+2,.35,8.5);st.rotateX(.1),st.translate(0,J+3.6,-yt+3.2),st.rotateY(it),st.translate(G,0,q),y.push(st);for(let lt=-3;lt<=3;lt++){let _t=new Ii(.12,.12,4,6);_t.translate(lt*D/6.6,J+1.7,-yt-.05),_t.rotateY(it),_t.translate(G,0,q),v.push(_t)}}}c(qn(b),m,{rs:!1}),c(qn(p),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})),y.length&&(c(qn(y),r({color:n.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(qn(v),r({color:"#8a93b5",roughness:.5,metalness:.5})));{b.length=p.length=0;let[D,G]=E(Ie*2+6,0,-ke-2.4,0,1.75,2,8);n.tiers>1&&E(Ie*2+6,0,-ke-2.4,0,G+1.7,D-1.4,9),u.push(c(qn(b),m,{rs:!1}),c(qn(p),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let T=yl(5),x=[];for(let D of[-1,1])for(let G=0;G<2;G++)for(let q=0;q<46;q++)T()<.9&&x.push([D*(Ie+1.6+G*.8),.35+G*.42,-ke+.8+q*1.2+(T()-.5)*.4,-D*Math.PI/2]);for(let D=0;D<2;D++)for(let G=0;G<32;G++)T()<.92&&x.push([-Ie+.9+G*1.12,.35+D*.42,ke+2.5+D*.8,Math.PI]);let _=[];for(let D=0;D<2;D++){for(let q of[-1,1]){let it=new kn(.8,.35+D*.42,ke*2+2);it.translate(q*(Ie+1.6+D*.8),(.35+D*.42)/2,0),_.push(it)}let G=new kn(Ie*2+2,.35+D*.42,.8);G.translate(0,(.35+D*.42)/2,ke+2.5+D*.8),_.push(G)}c(qn(_),r({color:n.seat,roughness:.8}));let I=a(f0(s,240,x)),B=[],P=[];for(let[D,G]of[[Ie+13,ke+10],[-Ie-13,ke+10],[Ie+15,-4],[-Ie-15,-4]]){let q=n.tiers>1?21:15,it=new Ii(.22,.34,q,10);it.translate(D,q/2,G),B.push(it);let yt=Math.atan2(-D,-G*.5),J=new kn(5,2.8,.4);J.rotateX(.4),J.rotateY(yt),J.translate(D,q+1,G),B.push(J);for(let st=0;st<6;st++)for(let lt=0;lt<3;lt++){let _t=new lr(.33,12);_t.translate((st-2.5)*.8,(lt-1)*.84,.22),_t.rotateX(.4),_t.rotateY(yt),_t.translate(D,q+1,G),P.push(_t)}if(n.night){let st=new Fo(new Ur({map:e.glow,blending:Wr,depthWrite:!1,fog:!1}));st.position.set(D*.98,q+1,G*.98),st.scale.setScalar(15),a(st)}}c(qn(B),r({color:"#59628a",roughness:.5,metalness:.5})),c(qn(P),new an({color:n.night?new Mt(4.5,4.4,4.1):new Mt("#f2f4f8")}),{rs:!1});let k=null;if(n.snow){let G=new Se,q=new Float32Array(700*3);for(let it=0;it<700;it++)q[it*3]=(T()-.5)*34,q[it*3+1]=T()*14,q[it*3+2]=(T()-.5)*46;G.setAttribute("position",new Jt(q,3)),k=a(new Ha(G,new xn({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),k.frustumCulled=!1}let U=new Hr(n.key,n.kp);U.castShadow=!0,U.shadow.mapSize.set(2048,2048),Object.assign(U.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),U.shadow.normalBias=.03,U.shadow.bias=-4e-4,U.shadow.radius=3,a(U),a(U.target),a(new Oo(...n.hemi));let R=new Hr(n.night?"#8fb0ff":n.mid,.9);R.position.set(-8,6,14),a(R);let H=[];I.traverse(D=>{D.isInstancedMesh&&H.push([D,D.count])});let[Y,X,nt]=n.sun;return{u:s,nets:A,key:U,near:u,place:n,crowdShare(D){for(let[G,q]of H)G.count=Math.round(q*D)},hitNet(D,G,q,it){let yt=A.find(J=>J.k===D);yt.u.hit.value.set(G,q,D*Si),yt.u.amp.value=it,yt.u.ht.value=0},update(D,G){s.time.value+=D;for(let q of A)q.u.ht.value+=D;U.position.set(G.x*.5+Y,X+4,G.z+nt),U.target.position.set(G.x*.5,0,G.z),U.target.updateMatrixWorld()},dispose(){for(let D of o)i.remove(D),D.traverse&&D.traverse(G=>{G.geometry&&G.geometry.dispose();let q=G.material;if(q){for(let it of["map","emissiveMap"])q[it]&&q[it]!==e.glow&&q[it].dispose();q.dispose()}}),D.shadow&&D.shadow.map&&D.shadow.map.dispose()}}}var Il=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],td=null,Dl=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},eg=()=>"kickademy.hero."+Dl(),$0={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},na=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+Dl())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function EA(i){let t=eo(i),e=na(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in $0.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:$0[t][s])+(o>0?Math.min(2,o):0))}return n}function ed(i){let t=EA(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var eo=(i="kian")=>{let t=td;try{t=localStorage.getItem(eg())||td}catch{}return Il.some(e=>e.id===t)?t:i},ng=i=>{if(Il.some(t=>t.id===i)){td=i;try{localStorage.setItem(eg(),i),localStorage.setItem("kickademy.heroNew."+Dl(),"1")}catch{}}},Ll=i=>{let t=eo(i);return Il.find(e=>e.id===t)},ig=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],tg=()=>"kickademy.spend."+Dl(),U_=i=>{let t=na(),e=t&&t.heroes[eo(i)];return e&&e.free>0?+e.free:0};function N_(i,t){let e=na(),n=eo(t),s=e&&e.heroes[n];if(!s||!(s.free>0)||!ig.some(r=>r[0]===i)||!(s.skills[i]<(e.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(tg())||"[]");r.push([n,i]),localStorage.setItem(tg(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Dl(),JSON.stringify(e))}catch{return!1}return!0}function sg(i,t){let e=na();if(!e)return"";let n=eo(i),s=e.heroes[n];if(!s||!s.skills)return"";let r=e.max||8,o=EA(i),a=U_(i),c=e.next?Math.max(4,Math.min(100,Math.round((e.xp-e.from)/(e.next-e.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${e.next?`${e.next-e.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${ig.map(([l,A])=>{let f=+s.skills[l]||0,h=o[l]-f;return`<div class="hg-row ${t===l?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${o[l]} of ${r+2}">${Array.from({length:r+2},(u,d)=>`<i class="${d<f?"on":d<f+h?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${l}" ${f>=r?"disabled":""} aria-label="Add a point to ${A}">${f>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-grow]");if(!t)return;let e=t.closest(".hgrow");N_(t.dataset.grow,e.dataset.first||void 0)&&(e.innerHTML=sg(e.dataset.first||void 0,t.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var O_='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function rg(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=O_,document.head.append(n)}let e=eo(i);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${Il.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${i||""}">${sg(i)}</div></div>`}var og=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ti=(i,t,e,n,s,r,o,a,c,l,A={})=>({id:i,name:t,role:e,cost:n,look:{head:s,skin:og[r],hair:o,hairColor:a,iris:A.iris||"#4a2c17",girl:c,freckles:A.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),ag=[Ti("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Ti("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Ti("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Ti("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Ti("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Ti("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Ti("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Ti("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Ti("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Ti("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Ti("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Ti("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var nn=(i,t,e,n,s,r,o,a,c,l,A,f,h={})=>({id:i,name:t,nick:e,role:n,tier:s,power:r,cost:0,look:{head:o,skin:a,hair:c,hairColor:l,iris:h.iris||"#4a2c17",girl:A,freckles:h.freckles,band:h.band,boots:h.boots},sk:{shot:f[0],dribble:f[1],pass:f[2],speed:f[3],save:f[4]}}),G_=[nn("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),nn("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),nn("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),nn("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),nn("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),nn("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),nn("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),nn("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),nn("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),nn("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),nn("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),nn("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),nn("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),nn("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),nn("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),nn("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),nn("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),nn("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),nn("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),nn("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];ag.push(...G_);var ia=(i,t,e,n,s,r,o,a,c={})=>Ti(i,t,e,0,n,s,r,o,a,e==="Defender"?[1,2,3,3,1]:e==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),H_=[ia("jo","Jo","Defender","max",1,"short","#3a2215",0),ia("bea","Bea","Defender","zuri",3,"tail","#17100c",1),ia("ali","Ali","Defender","kian",2,"side","#17100c",0),ia("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),ia("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),ia("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var nd=i=>ag.find(t=>t.id===i)||H_.find(t=>t.id===i);var V_=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],lg=(i,t)=>{let e=V_[(t*5+i*3)%16];return{name:e[0],look:{head:e[1],skin:og[e[2]],hair:e[3],hairColor:e[4],girl:e[5]}}};var Qs=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var Q_=(i,t)=>{let e=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),n=e(i),s=e(t);return Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2])<120};var cg=(i,t)=>{let e=Qs.length,n=0;for(;n++<e&&(t===i.kit||Q_(Qs[t].a,Qs[i.kit].a));)t=(t+1)%e;return Qs[t]};var rd="../sound/",sn=null,BA=null,oa=null,PA=null,ji=null,id=null,sa=new Map,DA=()=>sn.currentTime,aa=Math.random,X_=(i,t)=>{try{let e=localStorage.getItem(i);return e===null?t:e==="1"}catch{return t}},Y_=(i,t)=>{try{localStorage.setItem(i,t?"1":"0")}catch{}},Xs=X_("kickademy.voice",!0),od=!0,ad=!0;function fg(i,t){if(sn!==i){sn=i,BA=t,oa=sn.createGain(),oa.gain.value=0,oa.connect(BA),PA=sn.createGain(),PA.gain.value=1.05,PA.connect(BA),K_(),Nl(),ca();for(let e of["pointerup","keydown"])addEventListener(e,Ol,{passive:!0})}}var Nl=()=>id=id||fetch(rd+"voice.json?v=5").then(i=>i.ok?i.json():Promise.reject()).then(i=>ji=i).catch(()=>{id=null,ji=null}),q_=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],ug="floodlights",zl=[],Xe=null,hg=null,Ws="",sd=!1,ld=.3,Ul=1,IA=0,dg=!1,pg=i=>{ug=i},J_="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function K_(){Xe=new Audio,Xe.preload="auto",Xe.src=J_,hg=sn.createMediaElementSource(Xe),hg.connect(oa),Xe.addEventListener("ended",()=>{Ws&&(clearTimeout(IA),IA=setTimeout(ca,1800))}),Xe.play().catch(()=>{})}var mg=()=>od&&!dg&&!document.hidden,Ol=()=>{mg()&&Xe&&Ws&&Xe.paused&&!Xe.ended&&Xe.play().catch(()=>{})};async function ca(){if(!(!sn||sd||!mg())){sd=!0;try{RA||(zl=[ug]),zl.length||(zl=q_.filter(n=>n!==RA).sort(()=>aa()-.5));let i=zl[0],t=await fetch(rd+i+".mp3?v=5");if(!t.ok)throw 0;let e=await t.blob();zl.shift(),RA=i,Ws&&URL.revokeObjectURL(Ws),Ws=URL.createObjectURL(new Blob([e],{type:"audio/mpeg"})),Xe.src=Ws,no(!0),Ol()}catch{clearTimeout(IA),IA=setTimeout(ca,2e4)}finally{sd=!1}}}var RA="";function no(i){oa&&oa.gain.setTargetAtTime(od?ld*Ul:0,DA(),i?.05:.4)}function cd(i){ld=i,no()}function gg(i){od=i,no(!0),sn&&(i?Ws&&!Xe.ended?Ol():ca():Xe.pause())}function xg(i){ad=i,no(!0),i||ha()}function vg(i){dg=i,sn&&(i?Xe.pause():Ws&&!Xe.ended?Ol():ca())}document.addEventListener("visibilitychange",()=>{Xe&&(document.hidden?(Xe.pause(),ha()):Ws&&!Xe.ended?Ol():ca())});function hd(i){let t=ji&&ji[i];if(!t||!sn)return null;let e=sa.get(t);return e||(e=fetch(rd+"v/"+t+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>sn.decodeAudioData(n,s,r))),sa.set(t,e),e.catch(()=>sa.delete(t)),sa.size>90&&sa.delete(sa.keys().next().value)),e}var la=i=>!!(ji&&ji[i]);var yg=[],Fl=null,ra=-1,kl=0,wg=0;function ha(){if(kl++,Fl){try{Fl.stop()}catch{}Fl=null}ra=-1,Ul=1,no()}async function bg(i,t=2,e=1){if(!Xs||!ad||!sn||document.hidden)return!1;await Nl(),i=[].concat(i);for(let s of i)la(s)||yg.push(s);if(i=i.filter(la),!i.length||ra>=0&&t<=ra&&t<3)return!1;ha();let n=kl;ra=t;try{for(let s of i){let r=await hd(s);if(n!==kl)return!1;if(r&&(Ul=.42,no(),await new Promise(o=>{let a=sn.createBufferSource(),c=sn.createGain();c.gain.value=e,a.buffer=r,a.connect(c),c.connect(PA),a.onended=o,setTimeout(o,r.duration*1e3+400),Fl=a,a.start(),window.__snd&&window.__snd.said.push(s)}),n!==kl))return!1}}catch{}return n===kl&&(Fl=null,ra=-1,Ul=1,no(),wg=sn?DA():0),!0}var Z_={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},CA={};function Ag(i){if(!ji)return null;let t=CA[i];if(!t||!t.length){t=[];for(let n=0;la((i.includes(".")?i:"c."+i)+"."+n);n++)t.push(n);t.sort(()=>aa()-.5),t.length>1&&t[0]===CA[i+"!"]&&t.push(t.shift()),CA[i]=t}if(!t.length)return null;let e=t.shift();return CA[i+"!"]=e,(i.includes(".")?i:"c."+i)+"."+e}function Ys(i,t=[]){let e=Z_[i]||[2,1,0];if(!Xs||!sn||!ji){sn&&Nl();return}if(aa()>e[1]||e[0]<3&&DA()-wg<e[2])return;let n=[Ag(i),...[].concat(t).map(s=>s&&(la(s)?s:Ag(s)))].filter(Boolean);return bg(n,e[0])}var _g=i=>Nl().then(()=>{if(!Xs)return;Object.keys(ji||{}).filter(e=>i.some(n=>e.startsWith("c."+n+".")||e.startsWith(n+"."))).slice(0,70).forEach((e,n)=>setTimeout(()=>hd(e),n*60))});function Ad(i,t,e,n){if(!i)return Ys("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],o=[];return t&&la("n."+t+".0")&&aa()<.75?o.push("n."+t):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&aa()<.6&&o.push("again"),aa()<.45&&o.push("emmagoal"),Ys({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[e]||"goal",o)}async function io(i,t=1,e={}){if(!sn||!ad)return null;await Nl();try{let n=await hd("x."+i);if(!n)return null;let s=sn.createBufferSource(),r=sn.createGain();return s.buffer=n,e.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=e.rate||1,r.gain.value=t,s.connect(r),r.connect(e.out||BA),s.start(DA()+(e.at||0)),{n:s,g:r}}catch{return null}}var fd=i=>la("x."+i),Mg=(i="")=>`<button type="button" data-a="vox" class="${i}" aria-pressed="${Xs}">Voices ${Xs?"on":"off"}</button>`;function j_(i){Xs=i,Y_("kickademy.voice",i),i||ha()}document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-a=vox]");t&&(j_(!Xs),t.textContent="Voices "+(Xs?"on":"off"),t.setAttribute("aria-pressed",Xs))});var $_=()=>({song:RA,playing:!!Xe&&!Xe.paused,time:Xe?Xe.currentTime:0,prio:ra,lvl:ld,duck:Ul,map:ji?Object.keys(ji).length:0});location.hash.startsWith("#test")&&(window.__snd={state:$_,say:bg,call:Ys,goalCall:Ad,said:[],get missing(){return[...new Set(yg)]}});var Fe=null,di,Aa,so,Tg=!0,LA,zA,ud=!1,dd="menu",fa=()=>Fe.currentTime;function pd(){if(!Fe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Fe=new i}catch{return}di=Fe.createGain(),di.gain.value=Tg?.8:0;let t=Fe.createDynamicsCompressor();di.connect(t),t.connect(Fe.destination),LA=Fe.createBuffer(1,Fe.sampleRate*3,Fe.sampleRate);let e=LA.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=Fe.createBufferSource();s.buffer=LA,s.loop=!0,so=Fe.createBiquadFilter(),so.type="bandpass",so.frequency.value=620,so.Q.value=.6,Aa=Fe.createGain(),Aa.gain.value=.05,s.connect(so),so.connect(Aa),Aa.connect(di),s.start(),cd(Pg[dd]||.2),fg(Fe,t),io("crowd",1,{loop:!0,out:zA=Fe.createGain()}).then(r=>{r&&(ud=!0,zA.connect(di),zA.gain.value=.05)})}Fe.state==="suspended"&&Fe.resume().catch(()=>{})}function md(i){Tg=i,xg(i),di&&di.gain.setTargetAtTime(i?.8:0,fa(),.03)}function Eg(i){vg(i),Fe&&(i?Fe.suspend():Fe.resume()).catch(()=>{})}function Cg(i){Aa&&(ud&&zA.gain.setTargetAtTime(.05+i*.55,fa(),.3),Aa.gain.setTargetAtTime((.035+i*.26)*(ud?.35:1),fa(),.25),so.frequency.setTargetAtTime(560+i*500,fa(),.3))}function En(i,t,e,n=1,s="bandpass",r,o=0){if(!Fe)return;let a=Fe.createBufferSource(),c=Fe.createBiquadFilter(),l=Fe.createGain(),A=fa()+o;a.buffer=LA,c.type=s,c.frequency.setValueAtTime(e,A),r&&c.frequency.exponentialRampToValueAtTime(r,A+i),c.Q.value=n,l.gain.setValueAtTime(0,A),l.gain.linearRampToValueAtTime(t,A+.004),l.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(c),c.connect(l),l.connect(di),a.start(A,Math.random()*2),a.stop(A+i+.02)}function ui(i,t,e,n="sine",s,r=0){if(!Fe)return;let o=Fe.createOscillator(),a=Fe.createGain(),c=fa()+r;o.type=n,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(e,c+.005),a.gain.exponentialRampToValueAtTime(8e-4,c+t),o.connect(a),a.connect(di),o.start(c),o.stop(c+t+.02)}var Bg={step(i){En(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)En(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){for(let i=0;i<3;i++){for(let t of[0,.45,.9,1.125,1.35])io("claps",.5,{at:i*1.8+t,out:di});io("hey",.55,{at:i*1.8+1.35,out:di})}},call(){Math.random()<.22&&io("pal"+(Math.random()*8|0),.5,{out:di})},kick(i=.7){ui(150,.13,.75*i+.2,"sine",48),En(.06,.5*i+.15,1900,.8)},pass(){ui(170,.08,.4,"sine",70),En(.04,.25,1500)},tap(){ui(190,.05,.13,"sine",110)},bounce(i=4){ui(125,.09,Math.min(.4,i*.06),"sine",60),En(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);ui(92,.16,t,"triangle",58),En(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);En(.5,t,3600,3),En(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){ui(830,.7,.4,"triangle"),ui(1370,.5,.22),En(.05,.5,2500)},net(){En(.42,.5,2600,.7,"bandpass",900)},save(){En(.1,.6,700,.8),ui(210,.1,.4,"sine",90)},tackle(){En(.22,.32,1200,.6,"bandpass",500)},skill(){En(.18,.2,1800,1.2,"bandpass",4200)},dive(){En(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)ui(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),ui(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){let i=fd("roar");i&&io("roar",1,{out:di}),En(2.8,i?.2:.75,760,.5,"bandpass",620),En(2.2,i?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(fd("ooh")){io("ooh",.6,{out:di});return}En(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>ui(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>ui(i,.35,.16,"triangle",i,.18*t))},ui(){ui(620,.06,.16,"triangle",900)},tick(){ui(1100,.05,.14,"square")}},Pg={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function ua(i){i!==dd&&(dd=i,cd(Pg[i]||.2))}function gd(i){gg(i)}pg("derbyday");var He=Bg,{sin:Vl,cos:Rg,abs:Zl,min:Ze,max:Ue,PI:Cn,hypot:Ei,atan2:eM,exp:Ql}=Math,Bn=(i,t,e)=>i+(t-i)*e,pa=i=>Ze(1,Ue(0,i)),oo=i=>String(i).replace(/[&<>"]/g,t=>"&#"+t.charCodeAt(0)+";"),[Kt,Tr]=x0("drawmatch",{v:1,stars:{},kit:0,number:10,sound:!0,music:!0,fails:{},book:{},seen:{}}),Gl="",OA=g0(i=>{Gl=i;let t=se("#board");t&&(t.textContent=i)}),be=M0({key:"draw2",blobs:52}),{scene:Cr,cam:Cd,ball:jl,trail:Ks,sparks:Ig,C:Js}=be,$i,_d=-1,de="load",Ce=0,z=null,Ci=!1,Vt=null,ds=1,Hl=0,Zs=0,ps=0;var qs=.15,ro=0,VA=!1,ts=[],De=null,Wl=[],xd=0;fi.scene=Cr;Object.defineProperty(fi,"sim",{get:()=>z});var vd={a:"#22c7b8",b:"#10142e",shorts:"#10142e",socks:"#22c7b8",style:"plain"},Dg=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e"];function QA(i,t){let e=fn[Ce];if(!i.team){let r=Qs[Kt.kit];if(i.gk){let a=nd("nora");return{...a.look,...vd,band:a.look.hair==="tail"?vd.b:null,number:1,name:a.name,boots:"#ffffff",gloves:"#ffffff",sleeves:!0}}if(t===0)return{...Ll().look,...r,band:Ll().look.hair==="tail"?r.b:null,number:Kt.number,name:Ll().name,boots:"#ffe600"};let o=nd(["ines","ben","sam","jo","bea","ali"][(t-1)%6]);return{...o.look,...r,band:o.look.hair==="tail"?r.b:null,number:[7,9,11,8,6,4][t-1],name:o.name,boots:Dg[t*3%7]}}let n=lg(1+Ce%7,t%11),s=i.gk?{...vd,a:"#ff9d2e",socks:"#ff9d2e"}:cg(Kt,(Ce*3+1)%Qs.length);return{...n.look,...s,band:n.look.hair==="tail"?s.b:null,number:i.gk?1:[9,4,5,7,8,11,6][t%7],name:n.name,boots:Dg[(t*2+Ce)%7],gloves:i.gk?"#ffffff":null,sleeves:i.gk}}var Md=i=>!i||i.team?"":QA(i,z.p.indexOf(i)).name,yd;function GA(i){if(_d===i)return;$i&&$i.dispose(),_d=i;let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(235,242,255,.8)"),n.addColorStop(.25,"rgba(200,215,255,.2)"),n.addColorStop(1,"rgba(200,215,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),yd=yd||new Xi(t);let s=Qs[Kt.kit];$i=j0(Cr,i,{colors:[s.a,s.b],glow:yd}),be.key=$i.key,Cr.environmentIntensity=Rl[i].env,be.r.toneMappingExposure=Rl[i].ex;for(let r of $i.near)r.visible=!1;be.size()}var Og=(i,t,e)=>{let n=new Se,s=new Float32Array(i*6),r=[];for(let a=0;a<i-1;a++)r.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);n.setAttribute("position",new Jt(s,3)),n.setIndex(r);let o=new ge(n,new an({color:t,transparent:!0,opacity:.95,side:Ke,depthTest:!1}));return o.frustumCulled=!1,o.renderOrder=7,o.visible=!1,Cr.add(o),o.lay=(a,c,l=e)=>{for(let A=0;A<i;A++){let f=A/(i-1)*(a.length-1),h=Ze(a.length-2,f|0),u=f-h,d=Bn(a[h][0],a[h+1][0],u),g=Bn(a[h][1],a[h+1][1],u),m=a[h+1][0]-a[h][0],p=a[h+1][1]-a[h][1],b=Ei(m,p)||1,y=typeof c=="function"?c(A/(i-1)):c,v=l*(A<2?.6:1);s[A*6]=d-p/b*v,s[A*6+1]=y,s[A*6+2]=g+m/b*v,s[A*6+3]=d+p/b*v,s[A*6+4]=y,s[A*6+5]=g-m/b*v}n.attributes.position.needsUpdate=!0,o.visible=!0},o},nM=(i,t,e=1)=>{let n=new ge(new lr(i,3).rotateX(-Cn/2),new an({color:t,transparent:!0,opacity:e,depthTest:!1}));return n.renderOrder=8,n.visible=!1,Cr.add(n),n},WA=(i,t,e)=>{let n=Og(32,i,t),s=nM(e,i);return n.renderOrder=7,{t:n,h:s,show(r,o=.05,a){n.lay(r,o);let c=r.length,l=r[c-2],A=r[c-1];s.position.set(A[0],(typeof o=="function"?o(1):o)+.01,A[1]),s.rotation.y=eM(A[0]-l[0],A[1]-l[1])-Cn/2,s.visible=!0,a&&(n.material.color.set(a),s.material.color.set(a))},hide(){n.visible=s.visible=!1}}},$l=WA("#ffd23f",.15,.5),tc=Og(32,"#0b102e",.1);tc.material.opacity=.35;tc.renderOrder=6;var ao=WA("#ff3b3b",.13,.5),ic=Array.from({length:6},()=>WA("#35e0ff",.1,.42)),ec=Array.from({length:8},()=>WA("#ffd23f",.13,.45));for(let i of ic)i.t.material.opacity=.75;var Er=new ge(new No(.2,.3,32),new an({color:"#ffd23f",transparent:!0,depthTest:!1,side:Ke}));Er.renderOrder=8;Er.visible=!1;Cr.add(Er);var ma=(i,t,e,n)=>{let s=new ge(new No(i,t,40).rotateX(-Cn/2),new an({color:e,transparent:!0,opacity:n,depthWrite:!1}));return s.renderOrder=2,s.visible=!1,Cr.add(s),s},Bd=Array.from({length:7},()=>ma(.48,.6,"#ffffff",.75)),Xl=ma(.52,.74,"#d6ff3a",1),Yl=ma(.7,.92,"#ff3b3b",1),ql=ma(.8,1.05,"#ff3b3b",.9),Jl=ma(Tl-.28,Tl,"#ffd23f",.95),HA=ma(.01,Tl-.28,"#ffd23f",.22),iM=[1,-1].map(i=>{let t=new ge(new ln(2.6*2,2.15),new an({color:"#ffd23f",transparent:!0,opacity:0,depthWrite:!1,side:Ke}));return t.position.set(0,2.15/2,(26+.02)*i),Cr.add(t),t})[0],kA=new Za,Lg=new Ht,zg=new O,sM=new ti(new O(0,1,0),0),rM=new ti(new O(0,0,1),-26),wd=new O;function Gg(i,t){Lg.set(i/innerWidth*2-1,-(t/innerHeight)*2+1),kA.setFromCamera(Lg,Cd);let e=kA.ray.direction.z,n=e>.45&&kA.ray.intersectPlane(rM,zg);if(n&&Zl(n.x)<2.6+.9&&n.y>0&&n.y<2.15+.9)return{x:n.x,z:26,goal:[n.x,Ue(.14,n.y)]};let s=kA.ray.intersectPlane(sM,zg);return s?s.z>26-.9&&s.z<30&&Zl(s.x)<2.6+.7?{x:s.x,z:26,goal:[Ue(-2.6+.25,Ze(2.6-.25,s.x)),Ci?1.7:.5]}:{x:Ue(-17+.3,Ze(17-.3,s.x)),z:Ue(-26+.5,Ze(26-.8,s.z)),goal:null}:null}var nc=(i,t=.75)=>(wd.set(i.x,t,i.z).project(Cd),[(wd.x+1)/2*innerWidth,(1-wd.y)/2*innerHeight]);function oM(i,t){let e=z.p.filter(r=>!r.team&&!r.gk||r===z.h&&!r.team),n=(r,o=1)=>r.map(a=>{let[c,l]=nc(a);return[Ei(c-i,l-t)*o,a]}).sort((a,c)=>a[0]-c[0])[0];if(z.mine){let[r,o]=nc(z.h,.4),a=Ei(r-i,o-t),c=n(e.filter(l=>l!==z.h));return c&&c[0]<46&&c[0]<a*.8&&!(z.from>.9)?{p:c[1],run:!0}:{p:z.h}}let s=n(e.filter(r=>r!==z.h&&r!==z.kicker&&!(r.act&&r.act.type==="stumble")||z.theirs));return s&&(z.theirs||s[0]<60)?{p:s[1],run:!0}:null}var aM=()=>de==="play"&&z.state==="play";function lM(i){if(!aM()||Vt)return;i.preventDefault();let t=oM(i.clientX,i.clientY);t&&(se("#c").setPointerCapture(i.pointerId),se("#tip").hidden=!0,se("#pop").classList.remove("go"),Vt={id:i.pointerId,...t,pts:[],goal:null,turn:z.poss,t:Zs},Hg(i))}function Hg(i){if(!(!Vt||i.pointerId!==Vt.id))for(let t of i.getCoalescedEvents&&i.getCoalescedEvents().length?i.getCoalescedEvents():[i]){let e=Gg(t.clientX,t.clientY);if(!e)continue;let n=Vt.pts[Vt.pts.length-1];if(Vt.run&&(e.goal=null),Vt.goal&&e.goal){Vt.pts[Vt.pts.length-1]=[e.x,e.z],Vt.goal=e.goal;continue}Vt.goal&&!e.goal&&Vt.pts.pop(),Vt.goal=e.goal,(!n||Ei(n[0]-e.x,n[1]-e.z)>.3||e.goal)&&Vt.pts.push([e.x,e.z]),Vt.pts.length>220&&Vt.pts.splice(100,1)}}var Pd=null;function ms(){Pd=null,$l.hide(),tc.visible=Er.visible=!1,se("#what").hidden=!0}function Rd(){if(!Vt||!z||!Vt.pts.length)return null;let i=Vt.p,t=z.ball,e=Vt.run?[i.x,i.z]:[t.x,t.z],n=jo([e,...Vt.pts]);if(!n)return null;let s=n.p[n.p.length-1];if(Vt.run){let l=z.h,A=l&&l.team&&Ei(l.x-s[0],l.z-s[1])<2.4,f=z.intent,h=!A&&f&&f.type==="pass"&&n.p.some(u=>{let d=[l.x,l.z],g=f.at[0]-d[0],m=f.at[1]-d[1],p=Ei(g,m)||1,b=((u[0]-d[0])*g+(u[1]-d[1])*m)/p;return b>.8&&b<p+.8&&Zl((u[0]-d[0])*m-(u[1]-d[1])*g)/p<1.1});return{k:A?"tackle":h?"cut":"run",line:n,word:A?"Tackle!":h?"Cut it out!":"Run",c:A||h?"#ff9d2e":"#35e0ff"}}if(Vt.goal)return{k:"kick",goal:Vt.goal,line:n,word:z.from>.9?"Header":"Shot",c:"#ff9d2e"};let r=Ze(...z.mates().map(l=>Ze(Ei(l.x-s[0],l.z-s[1]),...l.to?[Ei(l.to[0]-s[0],l.to[1]-s[1])+.6]:[])),99);if(!Ci&&n.len<6.2&&r>2.3&&!i.gk&&!(z.from>.9))return{k:"carry",line:n,word:"Dribble",c:"#7dff6a"};let o=z.aim(n,{high:Ci}),a=o.rx,c=!!a&&o.risk>.3;return{k:"kick",high:Ci,line:o.line,to:a,bad:c,word:a?c?"Risky!":(Ci?"High to ":"To ")+(a.gk?"the keeper":Md(a)):"Nobody there",c:a?c?"#ff4d4d":"#ffd23f":"#c9cfdd"}}function cM(){let i=Rd();if(!i){ms();return}Pd=i.to||null;let t=i.k==="kick"&&Ml(i.line,{goal:i.goal,high:i.high,from:z.from,head:z.from>.9}),e=t&&(i.goal||i.high),n=e?r=>Ue(.06,t.y(r*i.line.len)):.06;$l.show(i.line.p,n,i.c),e?tc.lay(i.line.p,.03):tc.visible=!1,i.goal?($l.h.visible=!1,Er.position.set(i.goal[0],i.goal[1],26-.05),Er.visible=!0,Er.material.color.set(i.c)):Er.visible=!1;let s=se("#what");s.hidden=!1,s.textContent!==i.word&&(s.textContent=i.word),s.style.background=i.c}function kg(i){if(!Vt||i.pointerId!==Vt.id)return;let t=i.type==="pointercancel"?null:Rd(),e=Vt;Vt=null,ms(),!(!t||t.line.len<1.3&&!t.goal)&&Vg(t,e.p)}function Vg(i,t){if(!z||z.state!=="play")return!1;let e;if(i.k==="kick"?e=z.kick(i.line,i):i.k==="carry"?e=z.carry(i.line):e=z.run(t,i.line),!e)return!1;VA=!0,ro=0,ts.push({pts:i.line.p.map(n=>n.slice()),c:i.c,t:z.t}),ts.length>8&&ts.shift(),i.high&&(Ci=!1),lo(""),Ni();try{navigator.vibrate&&navigator.vibrate(12)}catch{}return!0}function Id(){for(let i of be.players)i.dispose();be.players=[]}var Dd=i=>i/10|0;function NA(i){Ce=i;let t=fn[i],e=Ze(3,(Kt.fails[i]||0)/3|0),n=ed();GA(yr[Dd(i)].place),Id();let s=t;if(e){let r={...t.ai};r.mind=Ue(.02,r.mind-.13*e),r.sp-=.35*e,r.tell+=.12*e,r.tackle=Ue(.1,r.tackle-.1*e),r.gk={r:r.gk.r+.04*e,s:r.gk.s-.35*e},s={...t,ai:r,time:t.kind==="match"?t.time:t.time*(1+.25*e),mygk:e}}z=new Sl(s,{power:n.shot,speed:n.speed,pass:n.pass,dribble:n.dribble}),z.ease=e,be.players=z.p.map(r=>new ea(QA(r,r.gk?0:r.team?r.id-z.team(0).length:r.id))),jl.visible=!0,jl.position.set(z.ball.x,.115,z.ball.z),Ks.clear(),Js.snap=!0,Ci=!1,ds=1,Hl=0,ro=0,VA=!1,ts=[],Wl=[],De=null,Vt=null,ms(),se("#menu").hidden=!0,ua("play"),OA.where(t.name),_g(["shot","goal","save","miss","post","cross","them","level","x"]),de="intro";for(let r of["#pop","#card"])se(r).classList.remove("go");z.events.length=0,Ni(),hM()}var Fg;function lo(i,t=5200){let e=se("#tip");e.textContent=i,e.hidden=!i,clearTimeout(Fg),i&&t&&(Fg=setTimeout(()=>{e.hidden=!0},t))}function hM(){let i=fn[Ce];sc(`<small class="ch">${yr[Dd(Ce)].t}, level ${Ce+1}</small><h2>${oo(i.name)}</h2>${i.boss?`<p class="boss">Boss: ${oo(i.boss)}</p>`:""}<p>${oo(i.tip)}</p><ul class="aims"><li>\u2605 ${i.kind==="match"?"Win the match":i.goal.text}</li>${i.stars.map(t=>`<li>\u2605 ${Vu(t)}</li>`).join("")}</ul>${z.ease?'<p class="hint">A bit easier this time. You can do it!</p>':""}${xr()&&i.kind==="match"?'<p class="hint">Turn your phone sideways to see more of the pitch.</p>':""}<button class="big" data-a="kickoff">${i.kind==="match"?"Kick off":"Play"}</button>`)}function pi(i,t=""){let e=se("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.classList.toggle("sm",!/GOAL/.test(i)),e.offsetWidth,e.classList.add("go")}var Sd=-9;function AM(i,t){let e=se("#card");e.innerHTML=`<small>New in your playbook</small><b>${i}</b><span>${t}</span>`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}function fM(i){let t=z.st.goals[z.st.goals.length-1],e={one:z.st.oneTwo>0&&t.chain>1,long:t.chain>=6,counter:z.t-Sd<8&&Sd>0,head:t.head,run:ts.some(n=>n.c==="#35e0ff")&&t.chain>0,far:Ei(t.from[0],26-t.from[1])>15,switch:z.st.switches>0,bend:t.bend>.8};for(let[n,s,r]of vA)if(e[n]&&!Kt.book[n]){Kt.book[n]=1,Tr(),setTimeout(()=>AM(s,r),900);break}}function uM(){for(let i of z.events){let t=z.ball,e=i.team===0;switch(i.type){case"shot":Ys("shot"),qs=.55;break;case"high":z.f&&z.f.cross&&Ys("cross");break;case"hit":i.goal?(He.kick(.9),Js.shake=.08,qs=.6,Ks.material.uniforms.c.value.set("#ffb01f"),be.dust(t.x,t.z,8)):(He.pass(),e&&He.call(),Ks.material.uniforms.c.value.set(e?"#ffffff":"#ff8a7a")),Ks.clear();break;case"pass-ok":{let n=i.n,s=z.lv.goal;s&&s.t==="pass"?pi(n+" of "+s.n):s&&/^pass/.test(s.need||"")&&!z.score[0]&&n<=+s.need.split(":")[1]?pi(n+" of "+s.need.split(":")[1]):(n===5||n===8||n===12)&&pi(n+" passes!"),He.tap();break}case"header":e&&lo("Header! Draw it into the goal.",3500);break;case"turnover":if(z.t<.1)break;ts=[],e&&i.how!=="keeper"?(Sd=z.t,pi(i.how==="cut"?"Cut out!":i.how==="tackle"?"Won it!":"Your ball!","Now attack"),He.tackle(),qs=Ue(qs,.4)):!e&&i.how!=="keeper"&&(Wg=Zs,pi(i.how==="cut"?"Cut out!":i.how==="tackle"?"Tackled!":"They have it!",i.how==="cut"?"Somebody stood in the way":"Win it back"),He.tackle(),Kt.seen.def||(Kt.seen.def=1,Tr(),lo("Red arrow: what they want to do. Draw your player into it.",6e3))),Vt&&Vt.turn!==z.poss&&(Vt=null,ms()),Ni();break;case"restart":Ni();break;case"zone":pi(i.n+" of "+z.lv.goal.z.length),He.win(),be.confetti(z.ball.x,z.ball.z,40);break;case"stray":e&&(pi("Nobody there!","End your line at a friend"),He.ooh());break;case"beat":{z.p[i.p].team||pi("Past him!"),He.skill();break}case"goal":{lo(""),ms(),Vt=null,He.net(),qs=1,Js.shake=.2,$i.hitNet(e?1:-1,i.x,i.y,.55);let n=z.p[i.p];e?(He.goal(),be.confetti(0,23),fM(i)):He.ooh();for(let s of z.p)(s.team===i.team&&!s.gk&&!s.act||s===n)&&(s.act={type:"cheer",kind:s===n?["slide","jump","arms"][(z.score[0]+Ce)%3]:"jump",t:s===n?0:-.3,len:99});Ad(e,Md(n),z.shot.head?"header":"",[z.score[0],z.score[1]]),ua("goal"),pi("GOAL!",e?Md(n):z.score[0]+" \u2013 "+z.score[1]),e&&(De={at:1.7,t:0,on:!1}),Ni();break}case"kickoff":z.lv.kind!=="match"&&z.lv.goal.need&&!z.ok()&&setTimeout(()=>pi("Good goal!",z.lv.goal.text),50),ua("play"),He.whistle(),Js.snap=!0,ts=[],Ni();break;case"save":He.save(),He.ooh(),Ys("save"),pi(e?"Great save!":"Saved!");break;case"post":He.post(),He.ooh(),Js.shake=.12,Ys("post"),pi("Off the post!");break;case"miss":He.ooh(),Ys("miss");break;case"block":He.bounce(6),He.ooh(),pi("Blocked!");break;case"out":He.whistle(),pi(i.kind==="corner"?"Corner":i.kind==="side"?"Out":i.kind==="free"?"Free kick":"Goal kick",e?"Your ball":"Their ball");break;case"intent":Ni();break;case"end":Qg=Zs;break}}z.events.length=0}var Qg=0,Wg=-9;function dM(){de="end";let i=fn[Ce],t=z.won,e=i.stars.map(l=>t&&xA(l,z)),n=t?1+e.filter(Boolean).length:0,s=Kt.stars[Ce]||0,r=Ce+1<fn.length;ms(),lo(""),ao.hide(),se("#card").classList.remove("go"),t?(Kt.stars[Ce]=Ue(s,n),Kt.fails[Ce]=0,Tr(),!s&&OA.on?(Gl="Saving board points\u2026",OA.award("level-"+(Ce+1))):Gl="",He.win(),ua("end")):(Kt.fails[Ce]=(Kt.fails[Ce]||0)+1,Tr(),He.lose());let o=i.kind==="match",a=t?n===3?"Perfect play!":o?"You win!":"You did it!":o&&z.score[0]===z.score[1]?"A draw":o?"So close":z.score[1]?"They scored":"Time is up",c=3-(Kt.fails[Ce]||0)%3;sc(`<h2 class="${t?"win":""}">${a}</h2>${o?`<p class="sc">${z.score[0]} \u2013 ${z.score[1]}</p>`:""}${t?`<div class="stars">${[0,1,2].map(l=>`<i class="${l<n?"on":""}" style="--d:${l*.2}s">\u2605</i>`).join("")}</div>`:""}<ul class="aims">${[[o?"Win the match":i.goal.text,t],...i.stars.map((l,A)=>[Vu(l),e[A]])].map(([l,A])=>`<li class="${A?"ok":""}">${A?"\u2605":"\u2606"} ${l}</li>`).join("")}</ul><p class="nums">Passes: ${z.st.passes}. Balls won: ${z.st.steals+z.st.cuts}</p>${t?"":`<p class="hint">${c<3?`${c} more ${c===1?"try":"tries"} and it gets easier.`:"Next time it gets easier."}</p>`}${Gl?`<p id="board" role="status">${Gl}</p>`:""}<div class="row">${t?`<button data-a="again">Again</button>${r?'<button class="big" data-a="next">Next</button>':'<button class="big" data-a="menu">Champion!</button>'}`:'<button data-a="menu">Levels</button><button class="big" data-a="again">Try again</button>'}</div>`),Ni()}function pM(){if(z.t-xd<1/30&&z.t>=xd)return;xd=z.t;let i=z.ball;Wl.push({t:z.t,b:[i.x,i.y,i.z],p:z.p.map(t=>({x:t.x,z:t.z,yaw:t.yaw,vx:t.vx,vz:t.vz,v:t.v,lean:t.lean,act:t.act,at:t.act?t.act.t:0,b:t.act&&t.act.at?t.act.at.slice():null}))}),Wl.length>260&&Wl.shift()}function mM(){let i=z.gt+.45,t=ts.length?Ue(ts[Math.max(0,ts.length-4)].t-.3,i-6.5):i-4,e=Wl.filter(s=>s.t>=t&&s.t<=i);if(e.length<20){De=null;return}let n=new Map;De={on:!0,F:e,t:e[0].t,end:i,men:z.p.map(s=>({id:s.id,team:s.team,gk:s.gk,ph:s.ph,act:null})),act(s,r){if(!s)return null;let o=n.get(s);return o||n.set(s,o={...s}),o.t=r.at,r.b&&(o.at=r.b),o},lines:ts.slice(-6)},Ks.clear(),Js.snap=!0,se("#rep").hidden=!1,se("#pop").classList.remove("go")}function Ld(){De=null,se("#rep").hidden=!0;for(let i of ec)i.hide();Js.snap=!0,Ks.clear()}function gM(i){if(De.t+=i*.8,De.t>=De.end)return Ld();let t=De.F,e=0;for(;e<t.length-2&&t[e+1].t<De.t;)e++;let n=t[e],s=t[e+1],r=pa((De.t-n.t)/(s.t-n.t||1));De.men.forEach((A,f)=>{let h=n.p[f],u=s.p[f];A.x=Bn(h.x,u.x,r),A.z=Bn(h.z,u.z,r);let d=(u.yaw-h.yaw)%(2*Cn);d>Cn&&(d-=2*Cn),d<-Cn&&(d+=2*Cn),A.yaw=h.yaw+d*r,A.vx=h.vx,A.vz=h.vz,A.v=h.v,A.lean=h.lean,A.act=De.act(h.act,h),A.act&&u.act===h.act&&(A.act.t=Bn(h.at,u.at,r)),be.players[f].update(A,i*.8)});let o=Bn(n.b[0],s.b[0],r),a=Bn(n.b[1],s.b[1],r),c=Bn(n.b[2],s.b[2],r);be.roll(o,a,c),Ks.push(o,a,c,.8),De.lines.forEach((A,f)=>{let h=pa((De.t-A.t)/.6),u=Ue(2,Math.ceil(h*A.pts.length));h>0?ec[f].show(A.pts.slice(0,u),.05,A.c):ec[f].hide()});let l=xr();mi.set(o*.5+(l?0:-9),l?11:7.5,c-(l?13:9)),gi.set(o*.8,.3,c+3),be.camera(i,{p:mi,t:gi,f:l?56:44,k:4})}var mi=new O,gi=new O,FA=.2,us=1;function xM(i){if(de==="menu"){let h=Zs*.1;mi.set(Vl(h)*1.4+(xr()?0:1.6),1.75,26-13.2),gi.set(xr()?0:1.9,xr()?.3:1,20),be.camera(i,{p:mi,t:gi,f:xr()?52:36,k:4});return}let t=z.ball,e=xr();if(z.state==="goal"&&z.t-z.gt>.5&&z.scorer){let h=z.scorer,u=(h.team?0:Cn)+.45-(z.t-z.gt)*.12;mi.set(h.x+Vl(u)*3.8,1.5,Ue(-26-.4,Ze(26+.4,h.z+Rg(u)*3.8))),gi.set(h.x,1.05,h.z);let d=(h.team?0:Cn)+.2;h.yaw+=(((d-h.yaw+Cn)%(2*Cn)+2*Cn)%(2*Cn)-Cn)*Ze(1,i*6),be.camera(i,{p:mi,t:gi,f:e?56:42,k:5});return}if(z.f&&z.f.goal&&z.wind<=0&&!z.kicker.team)return mi.set(t.x*.6+(e?0:-3),e?4.4:3.6,Ze(17,t.z-6)),gi.set(t.x*.4+z.f.goal[0]*.4,1,26),be.camera(i,{p:mi,t:gi,f:e?52:40,k:3});if(z.mine&&z.from>.9)return mi.set(t.x*.9+(t.x>0?-1:1)*.9,2.9,t.z-5.6),gi.set(t.x*.35,1.05,26),be.camera(i,{p:mi,t:gi,f:e?56:40,k:4});let s=z.f&&z.end&&!z.f.goal?z.end:[t.x,t.z],r=z.poss===0?e?4.5:3.5:e?-2.5:-3.5,o=Ue(-19,Ze(26-(e?6:7),Bn(t.z,s[1],.45)+r)),a=1,c=z.lv.goal&&z.lv.goal.t==="zone"&&z.lv.goal.z[z.zi],l=[[t.x,t.z],...c&&z.poss===0?[c]:[],...z.poss===0?z.mates(z.h||z.kicker||z.p[0]).sort((h,u)=>Ei(h.x-t.x,h.z-t.z)-Ei(u.x-t.x,u.z-t.z)).slice(0,e?3:4).map(h=>[h.x,h.z]):[],...z.intent&&z.intent.at?[z.intent.at]:[],...z.theirs?z.team(0).filter(h=>Ei(h.x-t.x,h.z-t.z)<9).map(h=>[h.x,h.z]):[]],A=l.map(h=>h[0]),f=Bn(Bn(t.x,s[0],.45),A.length?(Ze(t.x,...A)+Ue(t.x,...A))/2:t.x,e?.9:c?.6:.35);if(e&&z.mine&&l.length){let h=[t.z,...l.map(u=>u[1])];o=Bn(o,Ue(-19,Ze(20,(Ze(...h)+Ue(...h))/2+2)),t.z>12?.2:.6)}if(e){let h=Math.tan(27*Cn/180)*innerWidth/innerHeight*.9;for(let[m,p]of l){let b=Ei(17,15)+(p-o)*.72;a=Ue(a,Ze(2.2,(Zl(m-f*.9)+1.5)/(h*Ue(6,b))))}us=Js.snap?a:us+(a-us)*(1-Ql(-i*2.5));let u=pa((o-9)/9)*.22,d=Ue(1,h*22*us*.8-1.3),g=Ue(t.x-d,Ze(t.x+d,f*.9));mi.set(g,17.5*us*(1-u),o-14.5*us),gi.set(g,0,o+1.2),be.camera(i,{p:mi,t:gi,f:54,k:3.2})}else{for(let[g,m]of l)a=Ue(a,Ze(1.55,Zl(m-o)/12.5),Ze(1.6,(f*.62-g)/7.4));us+=(a-us)*(1-Ql(-i*2.5));let h=.14+.8*pa((t.z-7)/9)*(z.poss===0?1:.3);FA+=(h-FA)*(1-Ql(-i*2));let u=16.6*us,d=f*.62;mi.set(d-Rg(FA)*u,10.6*us,o-Vl(FA)*u),gi.set(d+.9,0,o),be.camera(i,{p:mi,t:gi,f:38,k:3.2})}}function vM(){let i=de==="play"&&z.state==="play"&&!De,t=pa(.5+.5*Vl(Zs*6)),e=i&&z.h&&z.h.team===0;Xl.visible=!!e,e&&(Xl.position.set(z.h.x,.014,z.h.z),Xl.scale.setScalar(1+.12*t));let n=!!e&&z.danger<2.6;ql.visible=n,n&&(ql.position.set(z.h.x,.012,z.h.z),ql.scale.setScalar(1.1+.25*t));let s=i&&z.lv.goal&&z.lv.goal.t==="zone"&&z.lv.goal.z[z.zi];Jl.visible=HA.visible=!!s,s&&(Jl.position.set(s[0],.011,s[1]),HA.position.set(s[0],.0105,s[1]),Jl.scale.setScalar(1+.05*t));let r=!!z.theirs&&i;Yl.visible=!!r,r&&(Yl.position.set(z.h.x,.013,z.h.z),Yl.scale.setScalar(.9+.1*t));let o=i?z.team(0).filter(c=>c!==z.h):[];Bd.forEach((c,l)=>{let A=o[l];if(c.visible=!!A,A){c.position.set(A.x,.012,A.z);let f=Vt&&Vt.p===A||Pd===A;c.material.color.set(f?"#ffd23f":A.order?"#35e0ff":"#ffffff"),c.scale.setScalar(f?1.35:1)}}),ic.forEach((c,l)=>{let A=o[l],f=A&&A.order;if(f&&!(Vt&&Vt.p===A)){let h=[];for(let u=0;u<=8;u++)h.push(wr(f.line,Bn(f.d,f.line.len,u/8)));if(f.line.len-f.d>.6){c.show(h,.03);return}}c.hide()});let a=i&&z.intent;if(a&&z.h&&(a.type==="pass"||a.type==="shot")){let c=[z.h.x,z.h.z],l=a.type==="shot"?[a.at[0],-26]:a.at,A=hs(c,l,0);A&&ao.show(A.p,a.high?f=>.08+4*(1+A.len*.12)*f*(1-f):.07),ao.t.material.opacity=.7+.3*t}else ao.hide();iM.material.opacity=Vt&&!Vt.run&&yM()>4?.14+.06*Vl(Zs*6):0}var yM=()=>z.ball.z,UA=0;function wM(i){let t=se("#hand"),e=fn[Ce].show,n=de==="play"&&e&&!VA&&!Vt&&(z.mine||z.theirs&&(e!=="cut"||z.intent));if(t.hidden=!n,!n)return;UA=(UA+i/2)%1.25;let s,r,o=z.team(0)[1],a=z.ball;if(e==="pass")s=[a.x,a.z],r=[o.x,o.z];else if(e==="run")s=[o.x,o.z],r=[8.5,15];else if(e==="dribble")s=[a.x,a.z],r=[a.x+3.4,a.z+4];else{let h=z.team(0)[0];s=[h.x,h.z],r=e==="cut"&&z.intent&&z.intent.at?[(z.h.x+z.intent.at[0])/2,(z.h.z+z.intent.at[1])/2]:[a.x,a.z]}let c=pa(UA),l=nc({x:s[0],z:s[1]},.1),A=nc({x:r[0],z:r[1]},.1);t.style.transform=`translate(${Bn(l[0],A[0],c)}px,${Bn(l[1],A[1],c)}px)`,t.style.opacity=UA>1.05?0:1;let f=hs(s,[Bn(s[0],r[0],Ue(.05,c)),Bn(s[1],r[1],Ue(.05,c))]);f&&$l.show(f.p,.05,e==="run"||e==="tackle"||e==="cut"?"#35e0ff":e==="dribble"?"#7dff6a":"#ffd23f"),t.w=1}function Td(i){if(z.state!=="play")return 1;if(!VA&&(z.mine||z.theirs&&(fn[Ce].show==="tackle"||fn[Ce].show==="cut"&&z.intent)))return 0;if(z.mine)return ro+=i,z.h.dribbling&&!Vt?.75:z.from>.9?0:Vt?.03:.08;if(z.theirs){let t=z.intent&&z.intent.type!=="carry"&&Zs-Wg>1;return t&&z.intent!==Td.q&&(Td.q=z.intent,ro=0),ro+=i,Vt?.06:t&&ro<2.2?.2:.85}return ro=0,z.f&&z.f.goal?!z.kicker.team&&z.f.line.len-z.d<8?.42:.9:1}function bM(){let i=se("#turn"),t=de==="play"&&z.state==="play"&&!De&&!Vt&&ds<.5&&!se("#hud").hidden,e=t?z.mine?z.from>.9?"Header! Draw to the goal":z.h&&z.h.gk?"Keeper: draw a pass":"Your turn: draw":z.theirs&&z.intent?z.intent.type==="shot"?"They shoot! Draw a player in the way":"Draw a player into the red arrow":"":"";i.dataset.k!==e&&(i.dataset.k=e,i.hidden=!e,e&&(i.textContent=e,i.className=z.mine?"us":"them"))}var Ug=0;function Xg(i){if(Zs+=i,!z)return;if(De&&De.on){$i.u.hype.value=.7,$i.update(i,jl.position),Ig.update(i),gM(i),be.detail(),be.shadows();for(let e of[Xl,ql,Yl,Jl,HA,...Bd])e.visible=!1;ao.hide();for(let e of ic)e.hide();return}if(de!=="menu"){if(de==="play"||de==="end"){let n=de==="end"?1:Td(i);ds+=(n-ds)*(1-Ql(-i*(n<ds?14:9))),n===0&&ds<.02&&(ds=0),Hl+=i*ds;let s=0;for(;Hl>=_l&&s++<10;)z.step(_l),Hl-=_l,pM();s>10&&(Hl=0),z.events.length&&uM()}De&&!De.on&&z.t-z.gt>De.at&&de==="play"&&mM(),z.state==="end"&&de==="play"&&Zs-Qg>1.1&&!De&&dM();let e=z.ball;be.roll(e.x,e.y,e.z),Ks.push(e.x,e.y,e.z,z.f&&!e.owner?z.f.goal?1:.55:0),Vt?cM():se("#hand").w||ms(),de==="play"&&(Ug-=i)<0&&(Ug=.2,Yg())}let t=de==="menu"?i:de==="intro"||de==="pause"?i*.3:i*Ue(.1,ds);z.p.forEach((e,n)=>be.players[n]&&be.players[n].update(e,t)),qs+=(.25-qs)*(1-Ql(-i*.5)),$i.u.hype.value+=(qs-$i.u.hype.value)*Ze(1,i*6),$i.update(i,jl.position),Ig.update(i),Cg(qs),xM(i),be.detail(),be.shadows(),de!=="menu"&&(se("#hand").w=0,vM(),bM(),wM(i),!Vt&&!se("#hand").w&&ms())}function sc(i){let t=se("#sheet");t.hidden=!i,t.innerHTML=i?`<div class="card">${i}</div>`:"",i&&setTimeout(()=>{let e=t.querySelector(".big");e&&e.focus({preventScroll:!0})},60)}function Yg(){let i=fn[Ce],t=i.kind==="match",e=Ue(0,z.time-z.clock);se("#n").textContent=t?Math.min(90,Math.ceil(z.clock/z.time*90))+"\u2019":Math.ceil(e)+" s";let n=i.goal;se("#lv").innerHTML=t?`<u>You</u> ${z.score[0]} \u2013 ${z.score[1]} <u>${oo(i.boss||"Them")}</u>`:oo(n.t==="pass"?`Passes ${Ze(n.n,z.st.chain)} of ${n.n}`:n.t==="steal"?`Balls won ${z.st.steals+z.st.cuts} of ${n.n}`:n.t==="zone"?`Gold circles ${z.zi} of ${n.z.length}`:n.n>1?`Goals ${z.score[0]} of ${n.n}`:n.text)}function Ni(){let i=de==="play";se("#hud").hidden=de==="menu"||de==="load";let t=se("#high");t.hidden=!(i&&z.poss===0&&z.state==="play"&&z.from<.9),t.classList.toggle("on",Ci),t.setAttribute("aria-pressed",Ci),z&&de!=="menu"&&Yg()}var _M=i=>i===0||Kt.stars[i-1]>0||Kr||/[#&]all/.test(location.hash),Ng=()=>Object.values(Kt.stars).reduce((i,t)=>i+t,0),qg=()=>{for(let i=0;i<fn.length;i++)if(!Kt.stars[i])return i;return fn.length-1};function Jg(){ha(),de="menu",sc(""),lo(""),se("#pop").classList.remove("go"),se("#rep").hidden=!0,De=null,Vt=null,Ks.clear(),ms(),ao.hide();for(let t of[...ic,...ec])t.hide();for(let t of[Xl,ql,Yl,Jl,HA,...Bd])t.visible=!1;se("#hand").hidden=!0,Ce=qg(),ps=Dd(Ce),GA(yr[ps].place),Id(),z=new Sl(fn[0]),z.p=[z.p[0]];let i=z.p[0];i.x=0,i.z=17,i.yaw=Cn,be.players=[new ea(QA(i,0))],jl.position.set(.55,.115,26-9.3),Js.snap=!0,Ni(),da(),ua("menu"),OA.where("Menu")}var Ed="";function da(){let i=se("#menu"),t=yr[ps],e=qg(),n=ps*10<fn.length,s=Object.keys(Kt.book).length;i.hidden=!1,i.innerHTML=`<header><h1><small>KICKADEMY</small>DRAW <em>THE PLAY</em></h1><span class="ics"><span class="tot">\u2605 ${Ng()}<small>/${fn.length*3}</small></span><button class="ic ${Kt.music?"":"off"}" data-a="mus" aria-label="Music ${Kt.music?"on":"off"}">${mA.music}</button><button class="ic ${Kt.sound?"":"off"}" data-a="snd" aria-label="Sound ${Kt.sound?"on":"off"}">${mA.sound}</button></span></header><div class="sp"></div>`+(Ed==="room"?`<section class="room">${rg(void 0,"../street-3v3/")}<div class="row"><button data-a="kit" class="alt">Kit</button><button data-a="num" class="alt">Number ${Kt.number}</button><button data-a="story" class="big">Done</button></div></section>`:Ed==="book"?`<section class="room book"><h2>Playbook</h2><div class="bk">${vA.map(([a,c,l])=>`<div class="${Kt.book[a]?"on":""}"><b>${Kt.book[a]?"\u2605 ":""}${c}</b><span>${l}</span></div>`).join("")}</div><button data-a="story" class="big">Done</button></section>`:`<section class="story"><div class="chs" role="group" aria-label="Chapters">${yr.map((a,c)=>`<button data-c="${c}" class="${c===ps?"on":""}" aria-pressed="${c===ps}">${c+1}. ${a.t}</button>`).join("")}</div>${n?`<div class="lvs">${[...Array(10).keys()].map(a=>{let c=ps*10+a,l=fn[c],A=_M(c),f=Kt.stars[c]||0;return`<button data-l="${c}" class="${c===e?"nx":""} ${l.kind==="match"?"mt":""}" ${A?"":"disabled"} aria-label="Level ${c+1}: ${oo(l.name)}${A?`, ${f} stars`:", locked"}"><b>${A?c+1:mA.lock}</b><span>${"\u2605".repeat(f)}<u>${"\u2605".repeat(3-f)}</u></span></button>`}).join("")}</div>`:'<p class="soon">Ten new levels are on their way.</p>'}<div class="row"><button data-a="room" class="alt">${Ll().name}</button><button data-a="book" class="alt">Playbook ${s}/${vA.length}</button></div><div class="row"><button data-l="${e}" class="big">${Ng()?"Continue: level "+(e+1):"Play"}</button></div></section>`);let r=i.querySelector(".chs"),o=r&&r.querySelector(".on");o&&(r.scrollLeft=o.offsetLeft-r.offsetWidth/2+o.offsetWidth/2)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t){De&&De.on&&Ld();return}if(t.disabled)return;let e=t.dataset,n=e.a;if(pd(),He.ui(),e.l!==void 0)return NA(+e.l);if(e.c!==void 0&&(ps=+e.c,GA(yr[ps].place),da()),e.hero&&(ng(e.hero),bd()),t.id==="high"&&(Ci=!Ci,Ni()),t.id==="back")return Kl();(n==="kickoff"||n==="go")&&(sc(""),de="play",Ni(),n==="kickoff"&&(He.whistle(),lo(fn[Ce].tip,7e3))),n==="again"&&NA(Ce),n==="next"&&NA(Ce+1),n==="menu"&&Jg(),(n==="room"||n==="book"||n==="story")&&(Ed=n==="story"?"":n,da()),n==="kit"&&(Kt.kit=(Kt.kit+1)%Qs.length,Tr(),_d=-1,GA(yr[ps].place),bd()),n==="num"&&(Kt.number=Kt.number%99+1,Tr(),bd()),n==="mus"&&(Kt.music=!Kt.music,Tr(),gd(Kt.music),de==="menu"?da():Kl()),n==="snd"&&(Kt.sound=!Kt.sound,Tr(),md(Kt.sound),de==="menu"?da():Kl())});function bd(){Id(),be.players=[new ea(QA(z.p[0],0))],da()}function Kl(){de!=="play"&&de!=="pause"||(de="pause",Vt=null,ms(),sc(`<h2>Paused</h2><p>${oo(fn[Ce].tip)}</p><ul class="keys"><li><i style="background:#ffd23f"></i>Long line from the ball: pass</li><li><i style="background:#7dff6a"></i>Short line: dribble</li><li><i style="background:#35e0ff"></i>Line from a friend: run</li><li><i style="background:#ff9d2e"></i>Into the goal: shot. To a rival: tackle</li><li><i style="background:#ff3b3b"></i>Red: what they want to do</li></ul><button class="big" data-a="go">Keep playing</button><div class="row"><button data-a="again">Start again</button><button data-a="menu">Levels</button></div><div class="row"><button data-a="mus">${Kt.music?"Music: on":"Music: off"}</button><button data-a="snd">${Kt.sound?"Sound: on":"Sound: off"}</button>${Mg()}</div>`))}async function MM(){let[i,t]=await Promise.all([fetch("../street-3v3/player.bin?v=2").then(n=>n.arrayBuffer()),fetch("../stadium-league/lod.bin?v=1").then(n=>n.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);o0(i),a0(t,B0),md(Kt.sound),gd(Kt.music);for(let n of["pointerdown","pointerup","touchend","keydown"])addEventListener(n,()=>pd(),{passive:!0});let e=se("#c");e.addEventListener("pointerdown",lM),e.addEventListener("pointermove",Hg),e.addEventListener("pointerup",kg),e.addEventListener("pointercancel",kg),document.addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("visibilitychange",()=>{Eg(document.hidden),document.hidden&&de==="play"&&Kl()}),addEventListener("keydown",n=>{n.code==="Escape"&&Kl(),n.code==="KeyH"&&de==="play"&&(Ci=!Ci,Ni())}),Jg(),se("#load").remove(),Kr||be.run(Xg,()=>de==="play")}MM().catch(i=>{console.error(i),se("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});Kr&&(window.__g={poster(){let i=z.team(0),t=hs([z.ball.x,z.ball.z],[i[1].x,i[1].z+.2],-1.2),e=hs([i[1].x,i[1].z],[-1.5,18],1.2),n=hs([i[2].x,i[2].z],[1.9,26],1);$l.show(t.p,.05,"#ffd23f"),ic[0].show(e.p,.05,"#35e0ff"),ao.hide(),ec[0].show(n.p,s=>.1+1.5*Math.sin(s*2),"#ff9d2e")},get g(){return z},get mode(){return de},get rep(){return De},get slow(){return ds},start:NA,go:Vg,smooth:jo,curve:hs,tick:Xg,G:be,S:Kt,pick:Gg,cam:Cd,onScreen:nc,replayStop:Ld,LEVELS:fn,read:Rd,get dr(){return Vt}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
