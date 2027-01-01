(()=>{var Nx=Object.defineProperty;var Ux=(n,e)=>{for(var t in e)Nx(n,t,{get:e[t],enumerable:!0})};var Wd={};Ux(Wd,{CONTACT:()=>du,DIVE_AT:()=>wg,KICKLEN:()=>Nd,angle:()=>Dd,cheer:()=>Hd,dive:()=>Od,holdBall:()=>Fw,idle:()=>Ds,key:()=>Tt,lerpPose:()=>kl,mix:()=>De,poke:()=>Uw,run:()=>zd,sat:()=>or,slide:()=>Bd,ss:()=>Xe,stepover:()=>Vd,strideRate:()=>Fd,strike:()=>Ud,stumble:()=>Gd,throwBall:()=>Nw});var Km=0,kf=1,Ym=2;var Zr=1,Jm=2,Ja=3,Cs=0,Kt=1,Rt=2,Qr=0,$a=1,$i=2,Pf=3,Lf=4,$m=5;var ea=100,Zm=101,Qm=102,e0=103,t0=104,n0=200,i0=201,s0=202,r0=203,If=204,Df=205,a0=206,o0=207,l0=208,c0=209,h0=210,u0=211,f0=212,d0=213,p0=214,Ic=0,Dc=1,zc=2,za=3,Fc=4,Nc=5,Uc=6,Oc=7,hh=0,m0=1,g0=2,ks=0,zf=1,Ff=2,Nf=3,Uf=4,Of=5,Bf=6,ml=7,_f="attached",b0="detached",Gf=300,ta=301,Za=302,uh=303,fh=304,_n=1e3,ji=1001,Bc=1002,In=1003,x0=1004;var gl=1005;var Un=1006,dh=1007;var ci=1008;var Zn=1009,Vf=1010,Hf=1011,Qa=1012,ph=1013,fs=1014,Di=1015,ds=1016,mh=1017,gh=1018,na=1020,Wf=35902,qf=35899,Xf=1021,jf=1022,vi=1023,$s=1026,er=1027,bh=1028,xh=1029,Er=1030,vh=1031;var yh=1033,bl=33776,xl=33777,vl=33778,yl=33779,_h=35840,wh=35841,Mh=35842,Sh=35843,Th=36196,Ah=37492,Eh=37496,Rh=37488,Ch=37489,_l=37490,kh=37491,Ph=37808,Lh=37809,Ih=37810,Dh=37811,zh=37812,Fh=37813,Nh=37814,Uh=37815,Oh=37816,Bh=37817,Gh=37818,Vh=37819,Hh=37820,Wh=37821,qh=36492,Xh=36494,jh=36495,Kh=36283,Yh=36284,wl=36285,Jh=36286;var Jo=2300,Gc=2301,kc=2302,wf=2303,Mf=2400,Sf=2401,Tf=2402;var v0=3200;var Ml=0,y0=1,tr="",zt="srgb",$o="srgb-linear",Zo="linear",kt="srgb";var Pc=7680;var _0=519,w0=512,M0=513,S0=514,Kf=515,T0=516,A0=517,Yf=518,Jf=519,$f=35044;var Zf="300 es",Ki=2e3,Fa=2001;function Ox(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E0(){let n=Na("canvas");return n.style.display="block",n}var cm={},Ua=null;function Qo(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function R0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=R0(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=R0(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jo(...n){let e=n.join(" ");e in cm||(cm[e]=!0,Ve(...n))}function C0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var k0={[Ic]:Ic,[zc]:Uc,[Fc]:Fc,[za]:Nc,[Dc]:Dc,[Uc]:zc,[Oc]:Oc,[Nc]:za},Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hm=1234567,Ko=Math.PI/180,Oa=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Qf(n,e){return(n%e+e)%e}function Gx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vx(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function Hx(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function Wx(n,e=1){return e-Math.abs(Qf(n,e*2)-e)}function qx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kx(n,e){return n+Math.random()*(e-n)}function Yx(n){return n*(.5-Math.random())}function Jx(n){n!==void 0&&(hm=n);let e=hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $x(n){return n*Ko}function Zx(n){return n*Oa}function Qx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function e1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function t1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*f,o*h,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(n,e){if(e.constructor===Float32Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nd(n,e){if(e.constructor===Float32Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Zh={DEG2RAD:Ko,RAD2DEG:Oa,generateUUID:nr,clamp:lt,euclideanModulo:Qf,mapLinear:Gx,inverseLerp:Vx,lerp:Yo,damp:Hx,pingpong:Wx,smoothstep:qx,smootherstep:Xx,randInt:jx,randFloat:Kx,randFloatSpread:Yx,seededRandom:Jx,degToRad:$x,radToDeg:Zx,isPowerOfTwo:Qx,ceilPowerOfTwo:e1,floorPowerOfTwo:ed,setQuaternionFromProperEuler:t1,normalize:nd,denormalize:td},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var qe=ld,gi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*b;g<0&&(u=-u,f=-f,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);p=Math.sin(p*v)/M,o=Math.sin(o*v)/M,c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+b*o;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-o*f,e[t+2]=l*m+h*f+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ku.copy(this).projectOnVector(e),this.sub(Ku)}reflect(e){return this.sub(Ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var N=cd,Ku=new N,um=new gi,hd=class hd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],b=s[0],g=s[3],p=s[6],v=s[1],M=s[4],y=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*b+o*v+c*A,r[3]=a*g+o*M+c*E,r[6]=a*p+o*y+c*x,r[1]=l*b+h*v+d*A,r[4]=l*g+h*M+d*E,r[7]=l*p+h*y+d*x,r[2]=u*b+f*v+m*A,r[5]=u*g+f*M+m*E,r[8]=u*p+f*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=t*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=d*b,e[1]=(s*l-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var Ze=hd,Yu=new Ze,fm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let n={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Da(s.r),s.g=Da(s.g),s.b=Da(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tr?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$o]:{primaries:e,whitePoint:i,transfer:Zo,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var ft=n1();function Js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ma,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ma===void 0&&(ma=Na("canvas")),ma.width=e.width,ma.height=e.height;let s=ma.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ma}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Js(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Js(t[i]/255)*255):t[i]=Js(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i1=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ju(s[a].image)):r.push(Ju(s[a]))}else r=Ju(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var s1=0,$u=new N,gn=class n extends Ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,s=ji,r=Un,a=ci,o=vi,c=Zn,l=n.DEFAULT_ANISOTROPY,h=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=nr(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Gf;gn.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,A=(p+1)/2,E=(h+u)/4,x=(d+b)/4,w=(m+g)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=x/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var dt=ud,Hc=class extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kr=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ch=class ch{constructor(e,t,i,s,r,a,o,c,l,h,d,u,f,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,f,m,b,g)}set(e,t,i,s,r,a,o,c,l,h,d,u,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ch().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,b=o*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r1,e,a1)}lookAt(e,t,i){let s=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),gr.crossVectors(i,Ci),gr.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),gr.crossVectors(i,Ci)),gr.normalize(),ic.crossVectors(Ci,gr),s[0]=gr.x,s[4]=ic.x,s[8]=Ci.x,s[1]=gr.y,s[5]=ic.y,s[9]=Ci.y,s[2]=gr.z,s[6]=ic.z,s[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],b=i[6],g=i[10],p=i[14],v=i[3],M=i[7],y=i[11],A=i[15],E=s[0],x=s[4],w=s[8],R=s[12],T=s[1],k=s[5],I=s[9],F=s[13],L=s[2],G=s[6],Y=s[10],V=s[14],se=s[3],D=s[7],B=s[11],q=s[15];return r[0]=a*E+o*T+c*L+l*se,r[4]=a*x+o*k+c*G+l*D,r[8]=a*w+o*I+c*Y+l*B,r[12]=a*R+o*F+c*V+l*q,r[1]=h*E+d*T+u*L+f*se,r[5]=h*x+d*k+u*G+f*D,r[9]=h*w+d*I+u*Y+f*B,r[13]=h*R+d*F+u*V+f*q,r[2]=m*E+b*T+g*L+p*se,r[6]=m*x+b*k+g*G+p*D,r[10]=m*w+b*I+g*Y+p*B,r[14]=m*R+b*F+g*V+p*q,r[3]=v*E+M*T+y*L+A*se,r[7]=v*x+M*k+y*G+A*D,r[11]=v*w+M*I+y*Y+A*B,r[15]=v*R+M*F+y*V+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15],v=c*f-l*u,M=o*f-l*d,y=o*u-c*d,A=a*f-l*h,E=a*u-c*h,x=a*d-o*h;return t*(b*v-g*M+p*y)-i*(m*v-g*A+p*E)+s*(m*M-b*A+p*x)-r*(m*y-b*E+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=t*o-i*a,M=t*c-s*a,y=t*l-r*a,A=i*c-s*o,E=i*l-r*o,x=s*l-r*c,w=h*b-d*m,R=h*g-u*m,T=h*p-f*m,k=d*g-u*b,I=d*p-f*b,F=u*p-f*g,L=v*F-M*I+y*k+A*T-E*R+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*F-c*I+l*k)*G,e[1]=(s*I-i*F-r*k)*G,e[2]=(b*x-g*E+p*A)*G,e[3]=(u*E-d*x-f*A)*G,e[4]=(c*T-a*F-l*R)*G,e[5]=(t*F-s*T+r*R)*G,e[6]=(g*y-m*x-p*M)*G,e[7]=(h*x-u*y+f*M)*G,e[8]=(a*I-o*T+l*w)*G,e[9]=(i*T-t*I-r*w)*G,e[10]=(m*E-b*y+p*v)*G,e[11]=(d*y-h*E-f*v)*G,e[12]=(o*R-a*k-c*w)*G,e[13]=(t*k-i*R+s*w)*G,e[14]=(b*M-m*A-g*v)*G,e[15]=(h*A-d*M+u*v)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,b=a*h,g=a*d,p=o*d,v=c*l,M=c*h,y=c*d,A=i.x,E=i.y,x=i.z;return s[0]=(1-(b+p))*A,s[1]=(f+y)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+M)*x,s[9]=(g-v)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ga.set(s[0],s[1],s[2]).length(),o=ga.set(s[4],s[5],s[6]).length(),c=ga.set(s[8],s[9],s[10]).length();r<0&&(a=-a),as.copy(this);let l=1/a,h=1/o,d=1/c;return as.elements[0]*=l,as.elements[1]*=l,as.elements[2]*=l,as.elements[4]*=h,as.elements[5]*=h,as.elements[6]*=h,as.elements[8]*=d,as.elements[9]*=d,as.elements[10]*=d,t.setFromRotationMatrix(as),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ki,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===Ki)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Fa)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ki,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===Ki)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Fa)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ch.prototype.isMatrix4=!0;var et=ch,ga=new N,as=new et,r1=new N(0,0,0),a1=new N(1,1,1),gr=new N,ic=new N,Ci=new N,pm=new et,mm=new gi,Yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var el=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o1=0,gm=new N,ba=new gi,Ws=new et,sc=new N,No=new N,l1=new N,c1=new gi,bm=new N(1,0,0),xm=new N(0,1,0),vm=new N(0,0,1),ym={type:"added"},h1={type:"removed"},xa={type:"childadded",child:null},Zu={type:"childremoved",child:null},sn=class n extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Yi,i=new gi,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Ze}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(bm,e)}rotateY(e){return this.rotateOnAxis(xm,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bm,e)}translateY(e){return this.translateOnAxis(xm,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sc.copy(e):sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(No,sc,this.up):Ws.lookAt(sc,No,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(Ws),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ym),xa.child=e,this.dispatchEvent(xa),xa.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h1),Zu.child=e,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ym),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,c1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new N(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},u1={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Qu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Qf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Qu(a,r,e+1/3),this.g=Qu(a,r,e),this.b=Qu(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=P0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ft.workingToColorSpace(Jn.copy(this),e),Math.round(lt(Jn.r*255,0,255))*65536+Math.round(lt(Jn.g*255,0,255))*256+Math.round(lt(Jn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=zt){ft.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(rc);let i=Yo(br.h,rc.h,t),s=Yo(br.s,rc.s,t),r=Yo(br.l,rc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ke;ke.NAMES=P0;var As=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new N,qs=new N,ef=new N,Xs=new N,va=new N,ya=new N,_m=new N,tf=new N,nf=new N,sf=new N,rf=new dt,af=new dt,of=new dt,Ys=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),os.subVectors(e,t),s.cross(os);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){os.subVectors(s,t),qs.subVectors(i,t),ef.subVectors(e,t);let a=os.dot(os),o=os.dot(qs),c=os.dot(ef),l=qs.dot(qs),h=qs.dot(ef),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xs.x),c.addScaledVector(a,Xs.y),c.addScaledVector(o,Xs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return rf.setScalar(0),af.setScalar(0),of.setScalar(0),rf.fromBufferAttribute(e,t),af.fromBufferAttribute(e,i),of.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rf,r.x),a.addScaledVector(af,r.y),a.addScaledVector(of,r.z),a}static isFrontFacing(e,t,i,s){return os.subVectors(i,t),qs.subVectors(e,t),os.cross(qs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),os.cross(qs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;va.subVectors(s,i),ya.subVectors(r,i),tf.subVectors(e,i);let c=va.dot(tf),l=ya.dot(tf);if(c<=0&&l<=0)return t.copy(i);nf.subVectors(e,s);let h=va.dot(nf),d=ya.dot(nf);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(va,a);sf.subVectors(e,r);let f=va.dot(sf),m=ya.dot(sf);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ya,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return _m.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(_m,o);let p=1/(g+b+u);return a=b*p,o=u*p,t.copy(i).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ls):ls.fromBufferAttribute(r,a),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),oc.subVectors(this.max,Uo),_a.subVectors(e.a,Uo),wa.subVectors(e.b,Uo),Ma.subVectors(e.c,Uo),xr.subVectors(wa,_a),vr.subVectors(Ma,wa),Wr.subVectors(_a,Ma);let t=[0,-xr.z,xr.y,0,-vr.z,vr.y,0,-Wr.z,Wr.y,xr.z,0,-xr.x,vr.z,0,-vr.x,Wr.z,0,-Wr.x,-xr.y,xr.x,0,-vr.y,vr.x,0,-Wr.y,Wr.x,0];return!lf(t,_a,wa,Ma,oc)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,_a,wa,Ma,oc))?!1:(lc.crossVectors(xr,vr),t=[lc.x,lc.y,lc.z],lf(t,_a,wa,Ma,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(js),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},js=[new N,new N,new N,new N,new N,new N,new N,new N],ls=new N,ac=new hs,_a=new N,wa=new N,Ma=new N,xr=new N,vr=new N,Wr=new N,Uo=new N,oc=new N,lc=new N,qr=new N;function lf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qr.fromArray(n,r);let o=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),c=e.dot(qr),l=t.dot(qr),h=i.dot(qr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var mn=new N,cc=new qe,f1=0,tt=class extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$f,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}};var tl=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nl=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},d1=new hs,Oo=new N,cf=new N,li=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):d1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(cf)),this.expandByPoint(Oo.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p1=0,Xi=new et,hf=new sn,Sa=new N,ki=new hs,Bo=new hs,Ln=new N,vt=class n extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ox(e)?nl:tl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ki.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(ki.min,Bo.min),ki.expandByPoint(Ln),Ln.addVectors(ki.max,Bo.max),ki.expandByPoint(Ln)):(ki.expandByPoint(Bo.min),ki.expandByPoint(Bo.max))}ki.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ln));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ln.fromBufferAttribute(o,l),c&&(Sa.fromBufferAttribute(e,l),Ln.add(Sa)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new N,c[R]=new N;let h=new N,d=new N,u=new N,f=new qe,m=new qe,b=new qe,g=new N,p=new N;function v(R,T,k){l[R]=l[T]=l[k]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,k),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),b.fromBufferAttribute(r,k),d.sub(h),u.sub(h),m.sub(f),b.sub(f);let I=1/(m.x*b.y-b.x*m.y);isFinite(I)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(I),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-b.x).multiplyScalar(I),o[R].add(g),o[T].add(g),o[k].add(g),c[R].add(p),c[T].add(p),c[k].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,T=M.length;R<T;++R){let k=M[R],I=k.start,F=k.count;for(let L=I,G=I+F;L<G;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new N,A=new N,E=new N,x=new N;function w(R){E.fromBufferAttribute(s,R),x.copy(E);let T=o[R];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),A.crossVectors(x,T);let I=A.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,T=i.count;R<T;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new tt(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$f,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function wm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new N,bi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?$h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.data.array)}},uf=new N,m1=new N,g1=new Ze,cs=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uf.subVectors(i,t).cross(m1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(uf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||g1.getNormalMatrix(e),s=this.coplanarPoint(uf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},b1=0,Ji=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=$a,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Df,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_r=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ta,Go=new N,Aa=new N,Ea=new N,Ra=new qe,Vo=new qe,L0=new et,hc=new N,Ho=new N,uc=new N,Mm=new qe,ff=new qe,Sm=new qe,Yr=class extends sn{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Li(t,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new bi(i,3,0,!1)),Ta.setAttribute("uv",new bi(i,2,3,!1))}this.geometry=Ta,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),L0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ea.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;fc(hc.set(-.5,-.5,0),Ea,a,Aa,s,r),fc(Ho.set(.5,-.5,0),Ea,a,Aa,s,r),fc(uc.set(.5,.5,0),Ea,a,Aa,s,r),Mm.set(0,0),ff.set(1,0),Sm.set(1,1);let o=e.ray.intersectTriangle(hc,Ho,uc,!1,Go);if(o===null&&(fc(Ho.set(-.5,.5,0),Ea,a,Aa,s,r),ff.set(0,1),o=e.ray.intersectTriangle(hc,uc,Ho,!1,Go),o===null))return;let c=e.ray.origin.distanceTo(Go);c<e.near||c>e.far||t.push({distance:c,point:Go.clone(),uv:Ys.getInterpolation(Go,hc,Ho,uc,Mm,ff,Sm,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fc(n,e,t,i,s,r){Ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Ra.x-s*Ra.y,Vo.y=s*Ra.x+r*Ra.y):Vo.copy(Ra),n.copy(e),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(L0)}var Ks=new N,df=new N,dc=new N,pc=new N,Va=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ks.copy(this.origin).addScaledVector(this.direction,t),Ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){df.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(df);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=pc.dot(this.direction),c=-pc.dot(dc),l=pc.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(df).addScaledVector(dc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ks.subVectors(e.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ks)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=i.x-a.x,v=i.y-a.y,M=i.z-a.z,y=Math.abs(c),A=Math.abs(l),E=Math.abs(h),x,w,R,T,k,I,F,L,G,Y,V,se;if(y>=A&&y>=E?(R=c,I=d,G=m,se=p,c>=0?(x=l,w=h,T=u,k=f,F=b,L=g,Y=v,V=M):(x=h,w=l,T=f,k=u,F=g,L=b,Y=M,V=v)):A>=E?(R=l,I=u,G=b,se=v,l>=0?(x=h,w=c,T=f,k=d,F=g,L=m,Y=M,V=p):(x=c,w=h,T=d,k=f,F=m,L=g,Y=p,V=M)):(R=h,I=f,G=g,se=M,h>=0?(x=c,w=l,T=d,k=u,F=m,L=b,Y=p,V=v):(x=l,w=c,T=u,k=d,F=b,L=m,Y=v,V=p)),R===0)return null;let D=x/R,B=w/R,q=1/R,re=T-D*I,Ae=k-B*I,K=F-D*G,ae=L-B*G,be=Y-D*se,Ee=V-B*se,ye=be*ae-Ee*K,Ke=re*Ee-Ae*be,Bt=K*Ae-ae*re;if(s){if(ye<0||Ke<0||Bt<0)return null}else if((ye<0||Ke<0||Bt<0)&&(ye>0||Ke>0||Bt>0))return null;let Ue=ye+Ke+Bt;if(Ue===0)return null;let mt=q*(ye*I+Ke*G+Bt*se);return(Ue>0?mt<0:mt>0)?null:this.at(mt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=new et,Xr=new Va,mc=new li,Am=new N,gc=new N,bc=new N,xc=new N,pf=new N,vc=new N,Em=new N,yc=new N,He=class extends sn{constructor(e=new vt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(pf.fromBufferAttribute(d,e),a?vc.addScaledVector(pf,h):vc.addScaledVector(pf.sub(t),h))}t.add(vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(mc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(mc,Am)===null||Xr.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(Tm.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(Tm),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=M;y<A;y+=3){let E=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=_c(this,p,e,i,l,h,d,E,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=_c(this,a,e,i,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,A=M;y<A;y+=3){let E=y,x=y+1,w=y+2;s=_c(this,p,e,i,l,h,d,E,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=g,M=g+1,y=g+2;s=_c(this,a,e,i,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function x1(n,e,t,i,s,r,a,o){let c;if(e.side===Kt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Cs,o),c===null)return null;yc.copy(o),yc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yc);return l<t.near||l>t.far?null:{distance:l,point:yc.clone(),object:n}}function _c(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,gc),n.getVertexPosition(c,bc),n.getVertexPosition(l,xc);let h=x1(n,e,t,i,gc,bc,xc,Em);if(h){let d=new N;Ys.getBarycoord(Em,gc,bc,xc,d),s&&(h.uv=Ys.getInterpolatedAttribute(s,o,c,l,d,new qe)),r&&(h.uv1=Ys.getInterpolatedAttribute(r,o,c,l,d,new qe)),a&&(h.normal=Ys.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ys.getNormal(gc,bc,xc,u.normal),h.face=u,h.barycoord=d}return h}var Wo=new dt,Rm=new dt,Cm=new dt,v1=new dt,km=new et,wc=new N,mf=new li,Pm=new et,gf=new Va,il=class extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hs),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mf.copy(this.boundingSphere),mf.applyMatrix4(s),e.ray.intersectsSphere(mf)!==!1&&(Pm.copy(s).invert(),gf.copy(e.ray).applyMatrix4(Pm),!(this.boundingBox!==null&&gf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Rm.fromBufferAttribute(s.attributes.skinIndex,e),Cm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wo.copy(t),t.set(0,0,0,0)):(Wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cm.getComponent(r);if(a!==0){let o=Rm.getComponent(r);km.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(v1.copy(Wo).applyMatrix4(km),a)}}return t.isVector4&&(t.w=Wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wa=class extends gn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=In,h=In,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lm=new et,y1=new et,sl=class n{constructor(e=[],t=[]){this.uuid=nr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:y1;Lm.multiplyMatrices(o,t[r]),Lm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wa(t,e,e,vi,Di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},On=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new et,Im=new et,Mc=[],Dm=new hs,_1=new et,qo=new He,Xo=new li,rl=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Dm.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(Dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Xo.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),Im.multiplyMatrices(i,Ca),qo.matrixWorld=Im,qo.raycast(e,Mc);for(let a=0,o=Mc.length;a<o;a++){let c=Mc[a];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,bh,Di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jr=new li,w1=new qe(.5,.5),Sc=new N,wr=class{constructor(e=new cs,t=new cs,i=new cs,s=new cs,r=new cs,a=new cs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ki,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],v=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,p-m,A-v).normalize(),s[1].setComponents(l+a,f+h,p+m,A+v).normalize(),s[2].setComponents(l+o,f+d,p+b,A+M).normalize(),s[3].setComponents(l-o,f-d,p-b,A-M).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,f-u,p-g,A-y).normalize();else if(s[4].setComponents(l-c,f-u,p-g,A-y).normalize(),t===Ki)s[5].setComponents(l+c,f+u,p+g,A+y).normalize();else if(t===Fa)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);let t=w1.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new et,qc=class n{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wr),i[s].setFromProjectionMatrix(zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xc=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fm=new et,Af=new Va,Tc=new li,Ac=new N,qa=class extends sn{constructor(e=new vt,t=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;Fm.copy(s).invert(),Af.copy(e.ray).applyMatrix4(Fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,b=f;m<b;m++){let g=l.getX(m);Ac.fromBufferAttribute(d,g),Nm(Ac,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,b=f;m<b;m++)Ac.fromBufferAttribute(d,m),Nm(Ac,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nm(n,e,t,i,s,r,a){let o=Af.distanceSqToPoint(n);if(o<t){let c=new N;Af.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var al=class extends gn{constructor(e=[],t=ta,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xi=class extends gn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class extends gn{constructor(e,t,i=fs,s,r,a,o=In,c=In,l,h=$s,d=1){if(h!==$s&&h!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ol=class extends Zs{constructor(e,t=fs,i=ta,s,r,a=In,o=In,c,l=$s){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class n extends vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function m(b,g,p,v,M,y,A,E,x,w,R){let T=y/x,k=A/w,I=y/2,F=A/2,L=E/2,G=x+1,Y=w+1,V=0,se=0,D=new N;for(let B=0;B<Y;B++){let q=B*k-F;for(let re=0;re<G;re++){let Ae=re*T-I;D[b]=Ae*v,D[g]=q*M,D[p]=L,l.push(D.x,D.y,D.z),D[b]=0,D[g]=0,D[p]=E>0?1:-1,h.push(D.x,D.y,D.z),d.push(re/x),d.push(1-B/w),V+=1}}for(let B=0;B<w;B++)for(let q=0;q<x;q++){let re=u+q+G*B,Ae=u+q+G*(B+1),K=u+(q+1)+G*(B+1),ae=u+(q+1)+G*B;c.push(re,Ae,ae),c.push(Ae,K,ae),se+=6}o.addGroup(f,se,R),f+=se,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cl=class n extends vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=i*2+r,b=s+1,g=new N,p=new N;for(let v=0;v<=m;v++){let M=0,y=0,A=0,E=0;if(v<=i){let R=v/i,T=R*Math.PI/2;y=-h-e*Math.cos(T),A=e*Math.sin(T),E=-e*Math.cos(T),M=R*d}else if(v<=i+r){let R=(v-i)/r;y=-h+R*t,A=e,E=0,M=d+R*u}else{let R=(v-i-r)/i,T=R*Math.PI/2;y=h+e*Math.sin(T),A=e*Math.cos(T),E=e*Math.sin(T),M=d+u+R*d}let x=Math.max(0,Math.min(1,M/f)),w=0;v===0?w=.5/s:v===m&&(w=-.5/s);for(let R=0;R<=s;R++){let T=R/s,k=T*Math.PI*2,I=Math.sin(k),F=Math.cos(k);p.x=-A*F,p.y=y,p.z=A*I,o.push(p.x,p.y,p.z),g.set(-A*F,E,A*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(T+w,x)}if(v>0){let R=(v-1)*b;for(let T=0;T<s;T++){let k=R+T,I=R+T+1,F=v*b+T,L=v*b+T+1;a.push(k,I,F),a.push(I,L,F)}}}this.setIndex(a),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Mr=class n extends vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new qe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class n extends vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,b=[],g=i/2,p=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(f,2));function v(){let y=new N,A=new N,E=0,x=(t-e)/i;for(let w=0;w<=r;w++){let R=[],T=w/r,k=T*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,L=F*c+o,G=Math.sin(L),Y=Math.cos(L);A.x=k*G,A.y=-T*i+g,A.z=k*Y,d.push(A.x,A.y,A.z),y.set(G,x,Y).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-T),R.push(m++)}b.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=b[R][w],k=b[R+1][w],I=b[R+1][w+1],F=b[R][w+1];(e>0||R!==0)&&(h.push(T,k,F),E+=3),(t>0||R!==r-1)&&(h.push(k,I,F),E+=3)}l.addGroup(p,E,0),p+=E}function M(y){let A=m,E=new qe,x=new N,w=0,R=y===!0?e:t,T=y===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*T,0),u.push(0,T,0),f.push(.5,.5),m++;let k=m;for(let I=0;I<=s;I++){let L=I/s*c+o,G=Math.cos(L),Y=Math.sin(L);x.x=R*Y,x.y=g*T,x.z=R*G,d.push(x.x,x.y,x.z),u.push(0,T,0),E.x=G*.5+.5,E.y=Y*.5*T+.5,f.push(E.x,E.y),m++}for(let I=0;I<s;I++){let F=A+I,L=k+I;y===!0?h.push(L,L+1,F):h.push(L+1,L,F),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new qe:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,c=new et;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function id(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Um=new N,Om=new N,bf=new id,xf=new id,vf=new id,Xa=class extends jc{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Om.subVectors(s[0],s[1]).add(s[0]),l=Om);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Um.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Um),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),bf.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,b,g),xf.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,b,g),vf.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(bf.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),xf.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),vf.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(bf.calc(c),xf.calc(c),vf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var gt=class n extends vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let M=0;M<l;M++){let y=M*d-r;m.push(y,-v,0),b.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let M=v+l*p,y=v+l*(p+1),A=v+1+l*(p+1),E=v+1+l*p;f.push(M,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class n extends vt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new N,m=new qe;for(let b=0;b<=s;b++){for(let g=0;g<=i;g++){let p=r+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let b=0;b<s;b++){let g=b*(i+1);for(let p=0;p<i;p++){let v=p+g,M=v,y=v+i+1,A=v+i+2,E=v+1;o.push(M,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $n=class n extends vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new N,u=new N,f=[],m=[],b=[],g=[];for(let p=0;p<=i;p++){let v=[],M=p/i,y=a+M*o,A=e*Math.cos(y),E=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let R=w/t,T=s+R*r;d.x=-E*Math.cos(T),d.y=A,d.z=E*Math.sin(T),m.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),g.push(R+x,1-M),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let M=h[p][v+1],y=h[p][v],A=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(M,y,E),(p!==i-1||c<Math.PI)&&f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(b,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hl=class extends Ji{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bm(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let s in i)e[s]=i[s]}return e}function Bm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var I0={clone:ia,merge:Qn},S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=T1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kc=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jr=class extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jc=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends Sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sf:r=e,o=2*t-i;break;case Tf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sf:a=e,c=2*i-t;break;case Tf:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),b=m*m,g=b*m,p=-u*g+2*u*b-u*m,v=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*b+.5*m,y=f*g-f*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[l+A]+M*a[c+A]+y*a[d+A];return r}},Zc=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Qc=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends Sr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=f*u+m*2,v=d[p],M=d[p+1],y=e*u+m*2,A=h[y],E=h[y+1],x=E1(i,t,v,A,s);r[m]=D0(x,b,M,E,g)}return r}};function D0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function A1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function E1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=D0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=A1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ec(e.settings)&&(i.settings={inTangents:ka(e.settings.inTangents,Array),outTangents:ka(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case wf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ec(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ec(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Bx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let b=t[d+m];if(b!==t[u+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Gc;var Tr=class extends Ii{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Jo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};th.prototype.ValueTypeName="color";var nh=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};nh.prototype.ValueTypeName="number";var ih=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)gi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ul=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ii{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=Jo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};sh.prototype.ValueTypeName="vector";var Lc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Hm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Hm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new rh,Ka=class{constructor(e){this.manager=e!==void 0?e:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new WeakMap,ah=class extends Ka{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Lc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Pa.get(a);d===void 0&&(d=[],Pa.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Na("img");function c(){h(),t&&t(this);let d=Pa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Pa.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Lc.remove(`image:${e}`);let u=Pa.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Lc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Rs=class extends Ka{constructor(e){super(e)}load(e,t,i,s){let r=new gn,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},fl=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yf=new et,Wm=new N,qm=new N,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wm),qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rc=new N,Cc=new gi,Ss=new N,dl=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rc,Cc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Rc,Cc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yr=new N,Xm=new qe,jm=new qe,oi=class extends dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Xm,jm),t.subVectors(jm,Xm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pl=class extends dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends oh{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var La=-90,Ia=1,Ya=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(La,Ia,e,t);s.layers=this.layers,this.add(s);let r=new oi(La,Ia,e,t);r.layers=this.layers,this.add(r);let a=new oi(La,Ia,e,t);a.layers=this.layers,this.add(a);let o=new oi(La,Ia,e,t);o.layers=this.layers,this.add(o);let c=new oi(La,Ia,e,t);c.layers=this.layers,this.add(c);let l=new oi(La,Ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},lh=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rd="\\[\\]\\.:\\/",R1=new RegExp("["+rd+"]","g"),ad="[^"+rd+"]",C1="[^"+rd.replace("\\.","")+"]",k1=/((?:WC+[\/:])*)/.source.replace("WC",ad),P1=/(WCOD+)?/.source.replace("WCOD",C1),L1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),D1=new RegExp("^"+k1+P1+L1+I1+"$"),z1=["material","materials","bones","map"],Rf=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Rf;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zS=new Float32Array(1);var fd=class fd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};fd.prototype.isMatrix2=!0;var Cf=fd;function od(n,e,t,i){let s=F1(i);switch(t){case Xf:return n*e;case bh:return n*e/s.components*s.byteLength;case xh:return n*e/s.components*s.byteLength;case Er:return n*e*2/s.components*s.byteLength;case vh:return n*e*2/s.components*s.byteLength;case jf:return n*e*3/s.components*s.byteLength;case vi:return n*e*4/s.components*s.byteLength;case yh:return n*e*4/s.components*s.byteLength;case bl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:case Sh:return Math.max(n,16)*Math.max(e,8)/4;case _h:case Mh:return Math.max(n,8)*Math.max(e,8)/2;case Th:case Ah:case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eh:case _l:case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qh:case Xh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wl:case Jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(n){switch(n){case Zn:case Vf:return{byteLength:1,components:1};case Qa:case Hf:case ds:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case fs:case ph:case Di:return{byteLength:4,components:1};case Wf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ig(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function q1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],b=d[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,d[u]=b)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let b=d[f];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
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
#endif`,Hv=`uniform sampler2D dfgLUT;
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
}`,Wv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ty=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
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
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,Zy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,x_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,M_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:X1,alphahash_pars_fragment:j1,alphamap_fragment:K1,alphamap_pars_fragment:Y1,alphatest_fragment:J1,alphatest_pars_fragment:$1,aomap_fragment:Z1,aomap_pars_fragment:Q1,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:av,clipping_planes_fragment:ov,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:fv,color_pars_vertex:dv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:bv,displacementmap_vertex:xv,emissivemap_fragment:vv,emissivemap_pars_fragment:yv,colorspace_fragment:_v,colorspace_pars_fragment:wv,envmap_fragment:Mv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Nv,envmap_vertex:Ev,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:kv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:zv,lights_pars_begin:Fv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Ov,lights_phong_fragment:Bv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Wv,lights_fragment_maps:qv,lights_fragment_end:Xv,lightprobes_pars_fragment:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:$v,map_fragment:Zv,map_pars_fragment:Qv,map_particle_fragment:ey,map_particle_pars_fragment:ty,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:ay,morphtarget_pars_vertex:oy,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:fy,normal_vertex:dy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:by,iridescence_pars_fragment:xy,opaque_fragment:vy,packing:yy,premultiplied_alpha_fragment:_y,project_vertex:wy,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ry,shadowmap_vertex:Cy,shadowmask_pars_fragment:ky,skinbase_vertex:Py,skinning_pars_vertex:Ly,skinning_vertex:Iy,skinnormal_vertex:Dy,specularmap_fragment:zy,specularmap_pars_fragment:Fy,tonemapping_fragment:Ny,tonemapping_pars_fragment:Uy,transmission_fragment:Oy,transmission_pars_fragment:By,uv_pars_fragment:Gy,uv_pars_vertex:Vy,uv_vertex:Hy,worldpos_vertex:Wy,background_vert:qy,background_frag:Xy,backgroundCube_vert:jy,backgroundCube_frag:Ky,cube_vert:Yy,cube_frag:Jy,depth_vert:$y,depth_frag:Zy,distance_vert:Qy,distance_frag:e_,equirect_vert:t_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:a_,meshlambert_vert:o_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:f_,meshphong_vert:d_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:b_,meshtoon_frag:x_,points_vert:v_,points_frag:y_,shadow_vert:__,shadow_frag:w_,sprite_vert:M_,sprite_frag:S_},Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ls={basic:{uniforms:Qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Qn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Qn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Qn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Qn([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Qn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Qn([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Qn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Qn([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Qn([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Qn([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ls.physical={uniforms:Qn([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Qh={r:0,b:0,g:0},T_=new et,sg=new Ze;sg.set(-1,0,0,0,1,0,0,0,1);function A_(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(v){let M=!1,y=f(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,M){let y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new He(new rn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ia(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sg),l.material.toneMapped=ft.getTransfer(y.colorSpace)!==kt,(h!==y||d!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new He(new gt(2,2),new nn({name:"BackgroundMaterial",uniforms:ia(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,M){v.getRGB(Qh,sd(n)),t.buffers.color.setClear(Qh.r,Qh.g,Qh.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:b,dispose:p}}function E_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(k,I,F,L,G){let Y=!1,V=d(k,L,F,I);r!==V&&(r=V,l(r.object)),Y=f(k,L,F,G),Y&&m(k,L,F,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(k,I,F,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function d(k,I,F,L){let G=L.wireframe===!0,Y=i[I.id];Y===void 0&&(Y={},i[I.id]=Y);let V=k.isInstancedMesh===!0?k.id:0,se=Y[V];se===void 0&&(se={},Y[V]=se);let D=se[F.id];D===void 0&&(D={},se[F.id]=D);let B=D[G];return B===void 0&&(B=u(c()),D[G]=B),B}function u(k){let I=[],F=[],L=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:L,object:k,attributes:{},index:null}}function f(k,I,F,L){let G=r.attributes,Y=I.attributes,V=0,se=F.getAttributes();for(let D in se)if(se[D].location>=0){let q=G[D],re=Y[D];if(re===void 0&&(D==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),D==="instanceColor"&&k.instanceColor&&(re=k.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function m(k,I,F,L){let G={},Y=I.attributes,V=0,se=F.getAttributes();for(let D in se)if(se[D].location>=0){let q=Y[D];q===void 0&&(D==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),D==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),G[D]=re,V++}r.attributes=G,r.attributesNum=V,r.index=L}function b(){let k=r.newAttributes;for(let I=0,F=k.length;I<F;I++)k[I]=0}function g(k){p(k,0)}function p(k,I){let F=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;F[k]=1,L[k]===0&&(n.enableVertexAttribArray(k),L[k]=1),G[k]!==I&&(n.vertexAttribDivisor(k,I),G[k]=I)}function v(){let k=r.newAttributes,I=r.enabledAttributes;for(let F=0,L=I.length;F<L;F++)I[F]!==k[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function M(k,I,F,L,G,Y,V){V===!0?n.vertexAttribIPointer(k,I,F,G,Y):n.vertexAttribPointer(k,I,F,L,G,Y)}function y(k,I,F,L){b();let G=L.attributes,Y=F.getAttributes(),V=I.defaultAttributeValues;for(let se in Y){let D=Y[se];if(D.location>=0){let B=G[se];if(B===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&(B=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&(B=k.instanceColor)),B!==void 0){let q=B.normalized,re=B.itemSize,Ae=e.get(B);if(Ae===void 0)continue;let K=Ae.buffer,ae=Ae.type,be=Ae.bytesPerElement,Ee=ae===n.INT||ae===n.UNSIGNED_INT||B.gpuType===ph;if(B.isInterleavedBufferAttribute){let ye=B.data,Ke=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Bt=B.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ue=0;Ue<D.locationSize;Ue++)p(D.location+Ue,ye.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ue=0;Ue<D.locationSize;Ue++)g(D.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ue=0;Ue<D.locationSize;Ue++)M(D.location+Ue,re/D.locationSize,ae,q,Ke*be,(Bt+re/D.locationSize*Ue)*be,Ee)}else{if(B.isInstancedBufferAttribute){for(let ye=0;ye<D.locationSize;ye++)p(D.location+ye,B.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ye=0;ye<D.locationSize;ye++)g(D.location+ye);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ye=0;ye<D.locationSize;ye++)M(D.location+ye,re/D.locationSize,ae,q,re*be,re/D.locationSize*ye*be,Ee)}}else if(V!==void 0){let q=V[se];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(D.location,q);break;case 3:n.vertexAttrib3fv(D.location,q);break;case 4:n.vertexAttrib4fv(D.location,q);break;default:n.vertexAttrib1fv(D.location,q)}}}}v()}function A(){R();for(let k in i){let I=i[k];for(let F in I){let L=I[F];for(let G in L){let Y=L[G];for(let V in Y)h(Y[V].object),delete Y[V];delete L[G]}}delete i[k]}}function E(k){if(i[k.id]===void 0)return;let I=i[k.id];for(let F in I){let L=I[F];for(let G in L){let Y=L[G];for(let V in Y)h(Y[V].object),delete Y[V];delete L[G]}}delete i[k.id]}function x(k){for(let I in i){let F=i[I];for(let L in F){let G=F[L];if(G[k.id]===void 0)continue;let Y=G[k.id];for(let V in Y)h(Y[V].object),delete Y[V];delete G[k.id]}}}function w(k){for(let I in i){let F=i[I],L=k.isInstancedMesh===!0?k.id:0,G=F[L];if(G!==void 0){for(let Y in G){let V=G[Y];for(let se in V)h(V[se].object),delete V[se];delete G[Y]}delete F[L],Object.keys(F).length===0&&delete i[I]}}}function R(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function R_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==vi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==Di&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:E}}function k_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new cs,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,M=v*4,y=p.clippingState||null;c.value=y,y=h(m,u,M,f);for(let A=0;A!==M;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==b;++M,y+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Al=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new al(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Qr});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Un),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},F0=256,P_=3,L_=20,rg=256,ag=16,I_=3,D_=new N,z_=new ke,Is=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new He(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=D_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(z_));let g=new Ya(i,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(F0,ed(e))}_fromTexture(e,t){e.mapping===ta||e.mapping===Za?this._setSize(e.image.length===0?F0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=N0(e,!1,!1),i=Math.log2(e)-P_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=N0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ta||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=N_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ag);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-I_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(rg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function N0(n,e,t){return new Al(n,{minFilter:ci,generateMipmaps:e,type:ds,colorSpace:$o,depthBuffer:t})}function El(n,e,t){return new nn({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Kt,blending:Qr,depthTest:!1,depthWrite:!1})}function F_(){return El("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rg}u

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
	`)}function N_(){return El("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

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
	`)}function U_(){return El("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L_}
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
	`)}function U0(){return El("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(){return El("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===uh||f===fh)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new Al(m.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===uh||f===fh,b=f===ta||f===Za;if(m||b){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Is(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||b&&v&&c(v)?(i===null&&(i=new Is(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===uh?u.mapping=ta:f===fh&&(u.mapping=Za),u}function c(u){let f=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function B_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jo("WebGLRenderer: "+i+" extension not supported."),s}}}function G_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function d(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=b!==null?b.array.length:g.array.length/3-1,M=g.count>=65535?nl:tl,y=new M(Math.ceil(v/3)*6,1),A=y.array;if(b!==null){let x=b.array;p=b.version;for(let w=0,R=0;w<v;w+=3){let T=x[w+0],k=x[w+1],I=x[w+2];A[R++]=T,A[R++]=k,A[R++]=k,A[R++]=I,A[R++]=I,A[R++]=T}}else{p=g.version;for(let x=0,w=0;x<v;x+=3){let R=x+0,T=x+1,k=x+2;A[w++]=R,A[w++]=T,A[w++]=T,A[w++]=k,A[w++]=k,A[w++]=R}}y.version=p;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function u(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function V_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function H_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function W_(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),b===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*d),x=new Kr(E,y,A,d);x.type=Di,x.needsUpdate=!0;let w=M*4;for(let T=0;T<d;T++){let k=g[T],I=p[T],F=v[T],L=y*A*4*T;for(let G=0;G<k.count;G++){let Y=G*w;f===!0&&(s.fromBufferAttribute(k,G),E[L+Y+0]=s.x,E[L+Y+1]=s.y,E[L+Y+2]=s.z,E[L+Y+3]=0),m===!0&&(s.fromBufferAttribute(I,G),E[L+Y+4]=s.x,E[L+Y+5]=s.y,E[L+Y+6]=s.z,E[L+Y+7]=0),b===!0&&(s.fromBufferAttribute(F,G),E[L+Y+8]=s.x,E[L+Y+9]=s.y,E[L+Y+10]=s.z,E[L+Y+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new qe(y,A)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function q_(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var X_={[zf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[Nf]:"CINEON_TONE_MAPPING",[Uf]:"ACES_FILMIC_TONE_MAPPING",[Bf]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[Of]:"CUSTOM_TONE_MAPPING"};function j_(n,e,t,i,s,r){let a=new Pi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new vt;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new pl(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,v=null,M=[],y=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(A,E)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;let E=a.width,x=a.height;M.length>0&&o===null&&(o=new Pi(E,x,{type:ds,depthBuffer:!1,stencilBuffer:!1}),c=new Pi(E,x,{type:ds,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Zs(E,x),r===!0&&(l.format=er,l.type=na)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<M.length;R++){let T=M[R];T.setSize&&T.setSize(E,x),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(A,E){if(g||A.toneMapping===ks&&M.length===0)return!1;if(v=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=ks,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=p,g=!0;let x=a,w=o;for(let R=0;R<M.length;R++){let T=M[R];T.enabled!==!1&&(T.render(A,w,x,E),T.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(m!==A.outputColorSpace||b!==A.toneMapping){m=A.outputColorSpace,b=A.toneMapping,d.defines={},ft.getTransfer(m)===kt&&(d.defines.SRGB_TRANSFER="");let R=X_[b];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var og=new gn,lg=new Zs(1,1),cg=new ol(1),hg=new Kr,ug=new Wc,fg=new al,B0=[],G0=[],V0=new Float32Array(16),H0=new Float32Array(9),W0=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=B0[s];if(r===void 0&&(r=new Float32Array(s),B0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nu(n,e){let t=G0[e];t===void 0&&(t=new Int32Array(e),G0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function Z_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(wn(t,i))return;W0.set(i),n.uniformMatrix2fv(this.addr,!1,W0),Mn(t,i)}}function Q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(wn(t,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),Mn(t,i)}}function e2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(wn(t,i))return;V0.set(i),n.uniformMatrix4fv(this.addr,!1,V0),Mn(t,i)}}function t2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function i2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function s2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function r2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function iu(n){return n.version===0&&(n.compareFunction=Jf,n.needsUpdate=!0),n}function c2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=iu(lg):r=og,t.setTexture2D(e||r,s)}function h2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ug,s)}function u2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=iu(cg):r=fg,t.setTextureCube(e||r,s)}function f2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hg,s)}function d2(n){switch(n){case 5126:return K_;case 35664:return Y_;case 35665:return J_;case 35666:return $_;case 35674:return Z_;case 35675:return Q_;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}function p2(n,e){n.uniform1fv(this.addr,e)}function m2(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function g2(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function b2(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function x2(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v2(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function y2(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _2(n,e){n.uniform1iv(this.addr,e)}function w2(n,e){n.uniform2iv(this.addr,e)}function M2(n,e){n.uniform3iv(this.addr,e)}function S2(n,e){n.uniform4iv(this.addr,e)}function T2(n,e){n.uniform1uiv(this.addr,e)}function A2(n,e){n.uniform2uiv(this.addr,e)}function E2(n,e){n.uniform3uiv(this.addr,e)}function R2(n,e){n.uniform4uiv(this.addr,e)}function C2(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=iu(lg):a=og;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function k2(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ug,r[a])}function P2(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=iu(cg):a=fg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function L2(n,e,t){let i=this.cache,s=e.length,r=nu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hg,r[a])}function I2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return b2;case 35674:return x2;case 35675:return v2;case 35676:return y2;case 5124:case 35670:return _2;case 35667:case 35671:return w2;case 35668:case 35672:return M2;case 35669:case 35673:return S2;case 5125:return T2;case 36294:return A2;case 36295:return E2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}var md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=d2(t.type)}},gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I2(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dd=/(\w+)(\])?(\[|\.)?/g;function q0(n,e){n.seq.push(e),n.map[e.id]=e}function D2(n,e,t){let i=n.name,s=i.length;for(dd.lastIndex=0;;){let r=dd.exec(i),a=dd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){q0(t,l===void 0?new md(o,n,e):new gd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bd(o),q0(t,d)),t=d}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);D2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function X0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var z2=37297,F2=0;function N2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var j0=new Ze;function U2(n){ft._getMatrix(j0,ft.workingColorSpace,n);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Zo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function K0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N2(n.getShaderSource(e),o)}else return r}function O2(n,e){let t=U2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B2={[zf]:"Linear",[Ff]:"Reinhard",[Nf]:"Cineon",[Uf]:"ACESFilmic",[Bf]:"AgX",[ml]:"Neutral",[Of]:"Custom"};function G2(n,e){let t=B2[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new N;function V2(){ft.getLuminanceCoefficients(eu);let n=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function W2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Tl(n){return n!==""}function Y0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function J0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(X2,j2)}function j2(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xd(t)}var K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(n){return n.replace(K2,Y2)}function Y2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var J2={[Zr]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function $2(n){return J2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z2={[Za]:"ENVMAP_MODE_REFRACTION"};function Q2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ew={[hh]:"ENVMAP_BLENDING_MULTIPLY",[m0]:"ENVMAP_BLENDING_MIX",[g0]:"ENVMAP_BLENDING_ADD"};function tw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ew[n.combine]||"ENVMAP_BLENDING_NONE"}function nw(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=$2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q2(t),d=tw(t),u=H2(t),f=W2(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tl).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(b=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),g=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ks?"#define TONE_MAPPING":"",t.toneMapping!==ks?it.tonemapping_pars_fragment:"",t.toneMapping!==ks?G2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,O2("linearToOutputTexel",t.outputColorSpace),V2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),a=xd(a),a=Y0(a,t),a=J0(a,t),o=xd(o),o=Y0(o,t),o=J0(o,t),a=$0(a),o=$0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+b+a,M=p+g+o,y=X0(s,s.VERTEX_SHADER,v),A=X0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(A)||"",L=k.trim(),G=I.trim(),Y=F.trim(),V=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,A);else{let D=K0(s,y,"vertex"),B=K0(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+D+`
`+B)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(G===""||Y==="")&&(se=!1);se&&(T.diagnostics={runnable:V,programLog:L,vertexShader:{log:G,prefix:b},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(y),s.deleteShader(A),x=new eo(s,m),w=q2(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,z2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var iw=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yd(e),t.set(e,i)),i}},yd=class{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}};function sw(n){return n===Er||n===_l||n===wl}function rw(n,e,t,i,s,r){let a=new el,o=new vd,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,R,T,k,I){let F=T.fog,L=k.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||G,Y),se=u[x.type],D=i.precision;x.precision!==null&&(D=i.getMaxPrecision(x.precision),D!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=B!==void 0?B.length:0,re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let Ae,K,ae,be;if(se){let Se=Ls[se];Ae=Se.vertexShader,K=Se.fragmentShader}else{Ae=x.vertexShader,K=x.fragmentShader;let Se=o.getVertexShaderStage(x),Lt=o.getFragmentShaderStage(x);o.update(x,Se,Lt),ae=Se.id,be=Lt.id}let Ee=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ke=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,Ue=!!x.map,mt=!!x.matcap,St=!!V,ot=St&&V.isPMREMTexture===!0,tn=!!x.aoMap,Gt=!!x.lightMap,mi=!!x.bumpMap&&x.wireframe===!1,Zt=!!x.normalMap,Ms=!!x.displacementMap,Cn=!!x.emissiveMap,Vi=!!x.metalnessMap,Hi=!!x.roughnessMap,Wi=x.anisotropy>0,O=x.clearcoat>0,qi=x.diffuseRoughness>0,Wt=x.dispersion>0,qt=x.retroreflectivity>0,Me=x.iridescence>0,yn=x.sheen>0,je=x.transmission>0,Qe=Wi&&!!x.anisotropyMap,P=O&&!!x.clearcoatMap,_=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,oe=qi&&!!x.diffuseRoughnessMap,ie=Me&&!!x.iridescenceMap,de=Me&&!!x.iridescenceThicknessMap,_e=yn&&!!x.sheenColorMap,ee=yn&&!!x.sheenRoughnessMap,te=!!x.specularMap,me=!!x.specularColorMap,z=!!x.specularIntensityMap,ne=je&&!!x.transmissionMap,Q=je&&!!x.thicknessMap,ge=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Be=!!x.alphaHash,at=!!x.extensions,ce=ks;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ge=ot?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,rt={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Ae,fragmentShader:K,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&k.instanceColor!==null,instancingMorph:Ke&&k.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:mt,envMap:St,envMapMode:St&&V.mapping,envMapPMREM:ot,envMapMaxLod:ot?Ge.length-1:null,envMapSize:ot?Ge[0].width:null,aoMap:tn,lightMap:Gt,bumpMap:mi,normalMap:Zt,displacementMap:Ms,emissiveMap:Cn,normalMapObjectSpace:Zt&&x.normalMapType===y0,normalMapTangentSpace:Zt&&x.normalMapType===Ml,packedNormalMap:Zt&&x.normalMapType===Ml&&sw(x.normalMap.format),metalnessMap:Vi,roughnessMap:Hi,anisotropy:Wi,anisotropyMap:Qe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:qi,diffuseRoughnessMap:oe,dispersion:Wt,retroreflection:qt,iridescence:Me,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:yn,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:te,specularColorMap:me,specularIntensityMap:z,transmission:je,transmissionMap:ne,thicknessMap:Q,gradientMap:ge,opaque:x.transparent===!1&&x.blending===$a&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Be,combine:x.combine,mapUv:Ue&&f(x.map.channel),aoMapUv:tn&&f(x.aoMap.channel),lightMapUv:Gt&&f(x.lightMap.channel),bumpMapUv:mi&&f(x.bumpMap.channel),normalMapUv:Zt&&f(x.normalMap.channel),displacementMapUv:Ms&&f(x.displacementMap.channel),emissiveMapUv:Cn&&f(x.emissiveMap.channel),metalnessMapUv:Vi&&f(x.metalnessMap.channel),roughnessMapUv:Hi&&f(x.roughnessMap.channel),anisotropyMapUv:Qe&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:me&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:ne&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Zt||Wi),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Ue||ue),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Zt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:Cn&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rt,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=u[x.type],R;if(w){let T=Ls[w];R=I0.clone(T.uniforms)}else R=x.uniforms;return R}function M(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new nw(n,w,x,s),l.push(R),h.set(w,R)),R}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:E}}function aw(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ow(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,b,g,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function c(u,f,m,b,g,p,v){v.reversedDepth===!0&&(g=-g);let M=o(u,f,m,b,g,p);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function l(u,f,m,b,g,p){let v=o(u,f,m,b,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||ow),i.length>1&&i.sort(f||Q0),s.length>1&&s.sort(f||Q0)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function lw(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new eg,n.set(i,[a])):s>=r.length?(a=new eg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function cw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function hw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uw=0;function fw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dw(n){let e=new cw,t=hw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new et,a=new et;function o(l){let h=0,d=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,v=0,M=0,y=0,A=0,E=0,x=0,w=0,R=0,T=0;l.sort(fw);for(let I=0,F=l.length;I<F;I++){let L=l[I],G=L.color,Y=L.intensity,V=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Er?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*Y,d+=G.g*Y,u+=G.b*Y;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],Y);T++}else if(L.isSunLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=se;let re=B.getViewportCount();for(let Ae=0;Ae<re;Ae++)i.sunShadowMatrix[b+Ae]=B.getMatrix(Ae),i.sunShadowCascade[b+Ae]=B._cascadeData[Ae];b+=re,m++}i.sun[f]=D,f++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=se,i.directionalShadowMatrix[g]=L.shadow.matrix,A++}i.directional[g]=D,g++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(G).multiplyScalar(Y),D.distance=V,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[v]=D;let B=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,B.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=B.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=se,x++}v++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(G).multiplyScalar(Y),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=D,M++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=D,p++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(Y),D.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[y]=D,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let k=i.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==p||k.spotLength!==v||k.rectAreaLength!==M||k.hemiLength!==y||k.numSunShadows!==m||k.numDirectionalShadows!==A||k.numPointShadows!==E||k.numSpotShadows!==x||k.numSpotMaps!==w||k.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,k.sunLength=f,k.directionalLength=g,k.pointLength=p,k.spotLength=v,k.rectAreaLength=M,k.hemiLength=y,k.numSunShadows=m,k.numDirectionalShadows=A,k.numPointShadows=E,k.numSpotShadows=x,k.numSpotMaps=w,k.numLightProbes=T,i.version=uw++)}function c(l,h){let d=0,u=0,f=0,m=0,b=0,g=0,p=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let y=l[v];if(y.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function tg(n){let e=new dw(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function pw(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tg(n),e.set(s,[o])):r>=a.length?(o=new tg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gw=`uniform sampler2D shadow_pass;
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
}`,bw=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],xw=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ng=new et,Sl=new N,pd=new N;function vw(n,e,t){let i=new wr,s=new qe,r=new qe,a=new dt,o=new Yc,c=new Jc,l={},h=t.maxTextureSize,d={[Cs]:Kt,[Kt]:Cs,[Rt]:Rt},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:mw,fragmentShader:gw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new He(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let p=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Jm&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Qr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==this.type;F&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=E.length;L<G;L++){let Y=E[L],V=Y.shadow;if(V===void 0){Ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=D,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ja){if(Y.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Pi(s.x,s.y,{format:Er,type:ds,minFilter:Un,magFilter:Un,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Zs(s.x,s.y,Di),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=$s,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In}else Y.isPointLight?(V.map=new Al(s.x),V.map.depthTexture=new ol(s.x,fs)):(V.map=new Pi(s.x,s.y),V.map.depthTexture=new Zs(s.x,s.y,fs)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=$s,this.type===Zr?(V.map.depthTexture.compareFunction=D?Yf:Kf,V.map.depthTexture.minFilter=Un,V.map.depthTexture.magFilter=Un):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,w);let q=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let re=0;re<B;re++){let Ae=V.getCamera(re);if(Y.isPointLight){let K=V.camera,ae=V.matrix,be=Y.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),Sl.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Sl),pd.copy(K.position),pd.add(bw[re]),K.up.copy(xw[re]),K.lookAt(pd),K.updateMatrixWorld(),ae.makeTranslation(-Sl.x,-Sl.y,-Sl.z),ng.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ng,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,re),n.clear();else{re===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(re);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(a)}i=V.getFrustum(re),y(x,w,Ae,Y,q,this.type)}V.isPointLightShadow!==!0&&this.type===Ja&&v(V,w),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,T,k)};function v(E,x){let w=e.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Pi(s.x,s.y,{format:Er,type:ds}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,f,b,null)}function M(E,x,w,R){let T=null,k=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)T=k;else if(T=w.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,F=x.uuid,L=l[I];L===void 0&&(L={},l[I]=L);let G=L[F];G===void 0&&(G=T.clone(),L[F]=G,x.addEventListener("dispose",A)),T=G}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Ja?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=w}return T}function y(E,x,w,R,T,k){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Ja)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=e.update(E),G=E.material;if(Array.isArray(G)){let Y=L.groups;for(let V=0,se=Y.length;V<se;V++){let D=Y[V],B=G[D.materialIndex];if(B&&B.visible){let q=M(E,B,R,k);E.onBeforeShadow(n,E,x,w,L,q,D),n.renderBufferDirect(w,null,L,q,E,D),E.onAfterShadow(n,E,x,w,L,q,D)}}}else if(G.visible){let Y=M(E,G,R,k);E.onBeforeShadow(n,E,x,w,L,Y,null),n.renderBufferDirect(w,null,L,Y,E,null),E.onAfterShadow(n,E,x,w,L,Y,null)}}let F=E.children;for(let L=0,G=F.length;L<G;L++)y(F[L],x,w,R,T,k)}function A(E){E.target.removeEventListener("dispose",A);for(let w in l){let R=l[w],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function yw(n,e){function t(){let z=!1,ne=new dt,Q=null,ge=new dt(0,0,0,0);return{setMask:function(ue){Q!==ue&&!z&&(n.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){z=ue},setClear:function(ue,pe,Be,at,ce){ce===!0&&(ue*=at,pe*=at,Be*=at),ne.set(ue,pe,Be,at),ge.equals(ne)===!1&&(n.clearColor(ue,pe,Be,at),ge.copy(ne))},reset:function(){z=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let z=!1,ne=!1,Q=null,ge=null,ue=null;return{setReversed:function(pe){if(ne!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ne=pe;let at=ue;ue=null,this.setClear(at)}},getReversed:function(){return ne},setTest:function(pe){pe?ye(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(pe){Q!==pe&&!z&&(n.depthMask(pe),Q=pe)},setFunc:function(pe){if(ne&&(pe=k0[pe]),ge!==pe){switch(pe){case Ic:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=pe}},setLocked:function(pe){z=pe},setClear:function(pe){ue!==pe&&(ue=pe,ne&&(pe=1-pe),n.clearDepth(pe))},reset:function(){z=!1,Q=null,ge=null,ue=null,ne=!1}}}function s(){let z=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Be=null,at=null,ce=null;return{setTest:function(Ge){z||(Ge?ye(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!z&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,rt,Se){(Q!==Ge||ge!==rt||ue!==Se)&&(n.stencilFunc(Ge,rt,Se),Q=Ge,ge=rt,ue=Se)},setOp:function(Ge,rt,Se){(pe!==Ge||Be!==rt||at!==Se)&&(n.stencilOp(Ge,rt,Se),pe=Ge,Be=rt,at=Se)},setLocked:function(Ge){z=Ge},setClear:function(Ge){ce!==Ge&&(n.clearStencil(Ge),ce=Ge)},reset:function(){z=!1,ne=null,Q=null,ge=null,ue=null,pe=null,Be=null,at=null,ce=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],b=null,g=!1,p=null,v=null,M=null,y=null,A=null,E=null,x=null,w=new ke(0,0,0),R=0,T=!1,k=null,I=null,F=null,L=null,G=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(D)[1]),V=se>=1):D.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),V=se>=2);let B=null,q={},re=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),K=new dt().fromArray(re),ae=new dt().fromArray(Ae);function be(z,ne,Q,ge){let ue=new Uint8Array(4),pe=n.createTexture();n.bindTexture(z,pe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Q;Be++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ne+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return pe}let Ee={};Ee[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(za),mi(!1),Zt(kf),ye(n.CULL_FACE),tn(Qr);function ye(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Ke(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Bt(z,ne){return u[z]!==ne?(n.bindFramebuffer(z,ne),u[z]=ne,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(z,ne){let Q=m,ge=!1;if(z){Q=f.get(ne),Q===void 0&&(Q=[],f.set(ne,Q));let ue=z.textures;if(Q.length!==ue.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Be=ue.length;pe<Be;pe++)Q[pe]=n.COLOR_ATTACHMENT0+pe;Q.length=ue.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function mt(z){return b!==z?(n.useProgram(z),b=z,!0):!1}let St={[ea]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};St[e0]=n.MIN,St[t0]=n.MAX;let ot={[n0]:n.ZERO,[i0]:n.ONE,[s0]:n.SRC_COLOR,[If]:n.SRC_ALPHA,[h0]:n.SRC_ALPHA_SATURATE,[l0]:n.DST_COLOR,[a0]:n.DST_ALPHA,[r0]:n.ONE_MINUS_SRC_COLOR,[Df]:n.ONE_MINUS_SRC_ALPHA,[c0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[u0]:n.CONSTANT_COLOR,[f0]:n.ONE_MINUS_CONSTANT_COLOR,[d0]:n.CONSTANT_ALPHA,[p0]:n.ONE_MINUS_CONSTANT_ALPHA};function tn(z,ne,Q,ge,ue,pe,Be,at,ce,Ge){if(z===Qr){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(ye(n.BLEND),g=!0),z!==$m){if(z!==p||Ge!==T){if((v!==ea||A!==ea)&&(n.blendEquation(n.FUNC_ADD),v=ea,A=ea),Ge)switch(z){case $a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",z);break}else switch(z){case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pf:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",z);break}M=null,y=null,E=null,x=null,w.set(0,0,0),R=0,p=z,T=Ge}return}ue=ue||ne,pe=pe||Q,Be=Be||ge,(ne!==v||ue!==A)&&(n.blendEquationSeparate(St[ne],St[ue]),v=ne,A=ue),(Q!==M||ge!==y||pe!==E||Be!==x)&&(n.blendFuncSeparate(ot[Q],ot[ge],ot[pe],ot[Be]),M=Q,y=ge,E=pe,x=Be),(at.equals(w)===!1||ce!==R)&&(n.blendColor(at.r,at.g,at.b,ce),w.copy(at),R=ce),p=z,T=!1}function Gt(z,ne){z.side===Rt?Ke(n.CULL_FACE):ye(n.CULL_FACE);let Q=z.side===Kt;ne&&(Q=!Q),mi(Q),z.blending===$a&&z.transparent===!1?tn(Qr):tn(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ge=z.stencilWrite;o.setTest(ge),ge&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Cn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function mi(z){k!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),k=z)}function Zt(z){z!==Km?(ye(n.CULL_FACE),z!==I&&(z===kf?n.cullFace(n.BACK):z===Ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),I=z}function Ms(z){z!==F&&(V&&n.lineWidth(z),F=z)}function Cn(z,ne,Q){z?(ye(n.POLYGON_OFFSET_FILL),(L!==ne||G!==Q)&&(L=ne,G=Q,a.getReversed()&&(ne=-ne,Q=-Q),n.polygonOffset(ne,Q))):Ke(n.POLYGON_OFFSET_FILL)}function Vi(z){z?ye(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Hi(z){z===void 0&&(z=n.TEXTURE0+Y-1),B!==z&&(n.activeTexture(z),B=z)}function Wi(z,ne,Q){Q===void 0&&(B===null?Q=n.TEXTURE0+Y-1:Q=B);let ge=q[Q];ge===void 0&&(ge={type:void 0,texture:void 0},q[Q]=ge),(ge.type!==z||ge.texture!==ne)&&(B!==Q&&(n.activeTexture(Q),B=Q),n.bindTexture(z,ne||Ee[z]),ge.type=z,ge.texture=ne)}function O(){let z=q[B];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function qi(){try{n.compressedTexImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function Wt(){try{n.compressedTexImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function qt(){try{n.texSubImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function Me(){try{n.texSubImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function yn(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function Qe(){try{n.texStorage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function P(){try{n.texStorage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function _(){try{n.texImage2D(...arguments)}catch(z){Je("WebGLState:",z)}}function W(){try{n.texImage3D(...arguments)}catch(z){Je("WebGLState:",z)}}function oe(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function ie(z,ne){d[z]!==ne&&(n.pixelStorei(z,ne),d[z]=ne)}function de(z){K.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function _e(z){ae.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ae.copy(z))}function ee(z,ne){let Q=l.get(ne);Q===void 0&&(Q=new WeakMap,l.set(ne,Q));let ge=Q.get(z);ge===void 0&&(ge=n.getUniformBlockIndex(ne,z.name),n.uniformBlockBinding(ne,ge,ge),Q.set(z,ge))}function te(z,ne,Q){let ue=l.get(ne).get(z);c[ue]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Q),c[ue]=Q)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,q={},u={},c={},f=new WeakMap,m=[],b=null,g=!1,p=null,v=null,M=null,y=null,A=null,E=null,x=null,w=new ke(0,0,0),R=0,T=!1,k=null,I=null,F=null,L=null,G=null,K.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Ke,bindFramebuffer:Bt,drawBuffers:Ue,useProgram:mt,setBlending:tn,setMaterial:Gt,setFlipSided:mi,setCullFace:Zt,setLineWidth:Ms,setPolygonOffset:Cn,setScissorTest:Vi,activeTexture:Hi,bindTexture:Wi,unbindTexture:O,compressedTexImage2D:qi,compressedTexImage3D:Wt,texImage2D:_,texImage3D:W,pixelStorei:ie,getParameter:oe,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:Qe,texStorage3D:P,texSubImage2D:qt,texSubImage3D:Me,compressedTexSubImage2D:yn,compressedTexSubImage3D:je,scissor:de,viewport:_e,reset:me}}function _w(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,b=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,_){return g?new OffscreenCanvas(P,_):Na("canvas")}function v(P,_,W){let oe=1,ie=Qe(P);if((ie.width>W||ie.height>W)&&(oe=W/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(oe*ie.width),_e=Math.floor(oe*ie.height);u===void 0&&(u=p(de,_e));let ee=_?p(de,_e):u;return ee.width=de,ee.height=_e,ee.getContext("2d").drawImage(P,0,0,de,_e),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+_e+")."),ee}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,_,W,oe,ie,de=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),W===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),_===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),W===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),W===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){let te=de?Zo:ft.getTransfer(ie);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=te===kt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),W===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(P,_){let W;return P?_===null||_===fs||_===na?W=n.DEPTH24_STENCIL8:_===Di?W=n.DEPTH32F_STENCIL8:_===Qa&&(W=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===fs||_===na?W=n.DEPTH_COMPONENT24:_===Di?W=n.DEPTH_COMPONENT32F:_===Qa&&(W=n.DEPTH_COMPONENT16),W}function w(P,_){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==In&&P.minFilter!==Un?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function R(P){let _=new WeakRef(P);i.get(P).__ref=_,m.add(_),b.register(P,_,_)}function T(P){let _=i.get(P).__ref;_!==void 0&&(m.delete(_),b.unregister(_))}function k(P){F(P.target)}function I(P){L(P.target)}function F(P){P.removeEventListener("dispose",k),T(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function L(P){P.removeEventListener("dispose",I),T(P),se(P)}function G(){for(let P of m){let _=P.deref();_!==void 0&&(_.isRenderTarget===!0?L(_):F(_))}m.clear(),d.clear()}function Y(P){let _=i.get(P);if(_.__webglInit===void 0)return;let W=P.source,oe=f.get(W);if(oe){let ie=oe[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(P),Object.keys(oe).length===0&&f.delete(W)}i.remove(P)}function V(P){let _=i.get(P);n.deleteTexture(_.__webglTexture);let W=P.source,oe=f.get(W);delete oe[_.__cacheKey],a.memory.textures--}function se(P){let _=i.get(P);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&F(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let de=0;de<_.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(_.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[ie]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=P.textures;for(let ie=0,de=oe.length;ie<de;ie++){let _e=i.get(oe[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(oe[ie])}i.remove(P)}let D=0;function B(){D=0}function q(){return D}function re(P){D=P}function Ae(){let P=D;return P>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function K(P){let _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.mipmapsAutoUpdate),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function ae(P,_){let W=i.get(P);if(P.isVideoTexture&&yn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let oe=P.image;if(oe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(W,P,_);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function be(P,_){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Gt(W,P,_);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function Ee(P,_){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Gt(W,P,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function ye(P,_){let W=i.get(P);if(P.version>0&&W.__version!==P.version){mi(W,P,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}let Ke={[_n]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},Bt={[In]:n.NEAREST,[x0]:n.NEAREST_MIPMAP_NEAREST,[gl]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},Ue={[w0]:n.NEVER,[Jf]:n.ALWAYS,[M0]:n.LESS,[Kf]:n.LEQUAL,[S0]:n.EQUAL,[Yf]:n.GEQUAL,[T0]:n.GREATER,[A0]:n.NOTEQUAL};function mt(P,_){if(_.type===Di&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Un||_.magFilter===dh||_.magFilter===gl||_.magFilter===ci||_.minFilter===Un||_.minFilter===dh||_.minFilter===gl||_.minFilter===ci)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ke[_.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ke[_.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ke[_.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Bt[_.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Bt[_.minFilter]),_.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===In||_.minFilter!==gl&&_.minFilter!==ci||_.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function St(P,_){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",k),R(_));let oe=_.source,ie=f.get(oe);ie===void 0&&(ie={},f.set(oe,ie));let de=K(_);if(de!==P.__cacheKey){ie[de]===void 0&&(ie[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[de].usedTimes++;let _e=ie[P.__cacheKey];_e!==void 0&&(ie[P.__cacheKey].usedTimes--,_e.usedTimes===0&&V(_)),P.__cacheKey=de,P.__webglTexture=ie[de].texture}return W}function ot(P,_,W){return Math.floor(Math.floor(P/W)/_)}function tn(P,_,W,oe){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,oe,_.data);else{de.sort((z,ne)=>z.start-ne.start);let _e=0;for(let z=1;z<de.length;z++){let ne=de[_e],Q=de[z],ge=ne.start+ne.count,ue=ot(Q.start,_.width,4),pe=ot(ne.start,_.width,4);Q.start<=ge+1&&ue===pe&&ot(Q.start+Q.count-1,_.width,4)===ue?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++_e,de[_e]=Q)}de.length=_e+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let z=0,ne=de.length;z<ne;z++){let Q=de[z],ge=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),pe=ge%_.width,Be=Math.floor(ge/_.width),at=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,pe,Be,at,ce,W,oe,_.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Gt(P,_,W){let oe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=n.TEXTURE_3D);let ie=St(P,_),de=_.source;t.bindTexture(oe,P.__webglTexture,n.TEXTURE0+W);let _e=i.get(de);if(de.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ce=ft.getPrimaries(ft.workingColorSpace),Ge=_.colorSpace===tr?null:ft.getPrimaries(_.colorSpace),rt=_.colorSpace===tr||ce===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let te=v(_.image,!1,s.maxTextureSize);te=je(_,te);let me=r.convert(_.format,_.colorSpace),z=r.convert(_.type),ne=E(_.internalFormat,me,z,_.normalized,_.colorSpace,_.isVideoTexture);mt(oe,_);let Q,ge=_.mipmaps,ue=_.isVideoTexture!==!0,pe=_e.__version===void 0||ie===!0,Be=de.dataReady,at=w(_,te);if(_.isDepthTexture)ne=x(_.format===er,_.type),pe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,z,null));else if(_.isDataTexture)if(ge.length>0){ue&&pe&&t.texStorage2D(n.TEXTURE_2D,at,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,z,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,z,Q.data);_.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(n.TEXTURE_2D,at,ne,te.width,te.height),Be&&tn(_,te,me,z)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,z,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ne,ge[0].width,ge[0].height,te.depth);for(let ce=0,Ge=ge.length;ce<Ge;ce++)if(Q=ge[ce],_.format!==vi)if(me!==null)if(ue){if(Be)if(_.layerUpdates.size>0){let rt=od(Q.width,Q.height,_.format,_.type);for(let Se of _.layerUpdates){let Lt=Q.data.subarray(Se*rt/Q.data.BYTES_PER_ELEMENT,(Se+1)*rt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Se,Q.width,Q.height,1,me,Lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,me,z,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,me,z,Q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(n.TEXTURE_2D,at,ne,ge[0].width,ge[0].height);for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],_.format!==vi?me!==null?ue?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,z,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,me,z,Q.data)}else if(_.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ne,te.width,te.height,te.depth),Be)if(_.layerUpdates.size>0){let ce=od(te.width,te.height,_.format,_.type);for(let Ge of _.layerUpdates){let rt=te.data.subarray(Ge*ce/te.data.BYTES_PER_ELEMENT,(Ge+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,te.width,te.height,1,me,z,rt)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,z,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,me,z,te.data);else if(_.isData3DTexture)ue?(pe&&t.texStorage3D(n.TEXTURE_3D,at,ne,te.width,te.height,te.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,z,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,me,z,te.data);else if(_.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(n.TEXTURE_2D,at,ne,te.width,te.height);else{let ce=te.width,Ge=te.height;for(let rt=0;rt<at;rt++)t.texImage2D(n.TEXTURE_2D,rt,ne,ce,Ge,0,me,z,null),ce>>=1,Ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),d.add(_),ce.onpaint=Ge=>{let rt=Ge.changedElements;for(let Se of d)rt.includes(Se.image)&&(Se.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let rt=n.RGBA,Se=n.RGBA,Lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,rt,Se,Lt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&pe){let ce=Qe(ge[0]);t.texStorage2D(n.TEXTURE_2D,at,ne,ce.width,ce.height)}for(let ce=0,Ge=ge.length;ce<Ge;ce++)Q=ge[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,z,Q):t.texImage2D(n.TEXTURE_2D,ce,ne,me,z,Q);_.generateMipmaps=!1}else if(ue){if(pe){let ce=Qe(te);t.texStorage2D(n.TEXTURE_2D,at,ne,ce.width,ce.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,z,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,me,z,te);M(_)&&_.mipmapsAutoUpdate===!0&&y(oe),_e.__version=de.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function mi(P,_,W){if(_.image.length!==6)return;let oe=St(P,_),ie=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let de=i.get(ie);if(ie.version!==de.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);let _e=ft.getPrimaries(ft.workingColorSpace),ee=_.colorSpace===tr?null:ft.getPrimaries(_.colorSpace),te=_.colorSpace===tr||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,z=_.image[0]&&_.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!me&&!z?ne[Se]=v(_.image[Se],!0,s.maxCubemapSize):ne[Se]=z?_.image[Se].image:_.image[Se],ne[Se]=je(_,ne[Se]);let Q=ne[0],ge=r.convert(_.format,_.colorSpace),ue=r.convert(_.type),pe=E(_.internalFormat,ge,ue,_.normalized,_.colorSpace),Be=_.isVideoTexture!==!0,at=de.__version===void 0||oe===!0,ce=ie.dataReady,Ge=w(_,Q);mt(n.TEXTURE_CUBE_MAP,_);let rt;if(_.isDepthTexture){if(pe=x(_.format===er,_.type),at)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,Q.width,Q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,Q.width,Q.height,0,ge,ue,null)}else if(me){Be&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,Q.width,Q.height);for(let Se=0;Se<6;Se++){rt=ne[Se].mipmaps;for(let Lt=0;Lt<rt.length;Lt++){let kn=rt[Lt];_.format!==vi?ge!==null?Be?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,0,0,kn.width,kn.height,ge,kn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,pe,kn.width,kn.height,0,kn.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,0,0,kn.width,kn.height,ge,ue,kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt,pe,kn.width,kn.height,0,ge,ue,kn.data)}}}else{if(rt=_.mipmaps,Be&&at){rt.length>0&&Ge++;let Se=Qe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(z){Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,ge,ue,ne[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ne[Se].width,ne[Se].height,0,ge,ue,ne[Se].data);for(let Lt=0;Lt<rt.length;Lt++){let pr=rt[Lt].image[Se].image;Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,0,0,pr.width,pr.height,ge,ue,pr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,pe,pr.width,pr.height,0,ge,ue,pr.data)}}else{Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge,ue,ne[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ge,ue,ne[Se]);for(let Lt=0;Lt<rt.length;Lt++){let kn=rt[Lt];Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,0,0,ge,ue,kn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Lt+1,pe,ge,ue,kn.image[Se])}}}M(_)&&_.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),de.__version=ie.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function Zt(P,_,W,oe,ie,de){let _e=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=E(W.internalFormat,_e,ee,W.normalized,W.colorSpace),me=i.get(_),z=i.get(W);if(z.__renderTarget=_,!me.__hasExternalTextures){let ne=Math.max(1,_.width>>de),Q=Math.max(1,_.height>>de);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,ne,Q,_.depth,0,_e,ee,null):t.texImage2D(ie,de,te,ne,Q,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Me(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,z.__webglTexture,0,qt(_)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,z.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ms(P,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),_.depthBuffer){let oe=_.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=x(_.stencilBuffer,ie),_e=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(_),de,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(_),de,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,de,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{let oe=_.textures;for(let ie=0;ie<oe.length;ie++){let de=oe[ie],_e=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=E(de.internalFormat,_e,ee,de.normalized,de.colorSpace);Me(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(_),te,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Cn(P,_,W){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(_.depthTexture);ie.__renderTarget=_;let de=oe?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||de.width!==_.width||de.height!==_.height)&&(de.width=_.width,de.height=_.height,_.depthTexture.needsUpdate=!0),oe?ye(_.depthTexture,0):ae(_.depthTexture,0);let _e=ie.__webglTexture,ee=qt(_),te=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,me=_.depthTexture.format===er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===$s)Me(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,_e,0);else if(_.depthTexture.format===er)Me(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vi(P){let _=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){let oe=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=oe}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Cn(_.__webglFramebuffer[oe],P,oe);else P.texture.mipmaps.length>0?Cn(_.__webglFramebuffer[0],P,0):Cn(_.__webglFramebuffer,P,0);else if(W){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ms(_.__webglDepthbuffer[oe],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ms(_.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hi(P,_,W){let oe=i.get(P);_!==void 0&&Zt(oe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Vi(P)}function Wi(P){let _=P.texture,W=i.get(P),oe=i.get(_);P.addEventListener("dispose",I),R(P);let ie=P.textures,de=P.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=_.version,a.memory.textures++),de){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<_.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,te=ie.length;ee<te;ee++){let me=i.get(ie[ee]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Me(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let me=r.convert(te.format,te.colorSpace),z=r.convert(te.type),ne=E(te.internalFormat,me,z,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),Q=qt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ne,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ms(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),mt(n.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Zt(W.__webglFramebuffer[ee][te],P,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Zt(W.__webglFramebuffer[ee],P,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(_)?y(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,te=ie.length;ee<te;ee++){let me=ie[ee],z=i.get(me),ne=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,z.__webglTexture),mt(ne,me),Zt(W.__webglFramebuffer,P,me,n.COLOR_ATTACHMENT0+ee,ne,0),M(me)&&y(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),mt(ee,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Zt(W.__webglFramebuffer[te],P,_,n.COLOR_ATTACHMENT0,ee,te);else Zt(W.__webglFramebuffer,P,_,n.COLOR_ATTACHMENT0,ee,0);M(_)?y(ee):_.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Vi(P)}function O(P){let _=P.textures;for(let W=0,oe=_.length;W<oe;W++){let ie=_[W];if(M(ie)&&ie.mipmapsAutoUpdate===!0){let de=A(P),_e=i.get(ie).__webglTexture;t.bindTexture(de,_e),y(de),t.unbindTexture()}}}let qi=[];function Wt(P){if(P.samples>0){if(Me(P)===!1){let _=P.textures,W=P.width,oe=P.height,ie=n.COLOR_BUFFER_BIT,de=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),ee=_.length>1;if(ee)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<_.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let z=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,ie,n.NEAREST),c===!0&&(qi.length=0,qi.push(n.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qi.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let z=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,z,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let _=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function Me(P){let _=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function yn(P){let _=a.render.frame;h.get(P)!==_&&(h.set(P,_),P.update())}function je(P,_){let W=P.colorSpace,oe=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==$o&&W!==tr&&(ft.getTransfer(W)===kt?(oe!==vi||ie!==Zn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",W)),_}function Qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=be,this.setTexture3D=Ee,this.setTextureCube=ye,this.rebindTextures=Hi,this.setupRenderTarget=Wi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Vi,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=Me,this.dispose=G}function ww(n,e){function t(i,s=tr){let r,a=ft.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===ph)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===jf)return n.RGB;if(i===vi)return n.RGBA;if(i===$s)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===xh)return n.RED_INTEGER;if(i===Er)return n.RG;if(i===vh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===bl||i===xl||i===vl||i===yl)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===wh||i===Mh||i===Sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Eh||i===Rh||i===Ch||i===_l||i===kh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rh)return r.COMPRESSED_R11_EAC;if(i===Ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_l)return r.COMPRESSED_RG11_EAC;if(i===kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ph||i===Lh||i===Ih||i===Dh||i===zh||i===Fh||i===Nh||i===Uh||i===Oh||i===Bh||i===Gh||i===Vh||i===Hh||i===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ph)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ih)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qh||i===Xh||i===jh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qh)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Yh||i===wl||i===Jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sw=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:Mw,fragmentShader:Sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Ts{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new _d,p={},v=t.getContextAttributes(),M=null,y=null,A=[],E=[],x=new qe,w=null,R=null,T=new oi;T.viewport=new dt;let k=new oi;k.viewport=new dt;let I=[T,k],F=new lh,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=A[K];return ae===void 0&&(ae=new Ga,A[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=A[K];return ae===void 0&&(ae=new Ga,A[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=A[K];return ae===void 0&&(ae=new Ga,A[K]=ae),ae.getHandSpace()};function Y(K){let ae=E.indexOf(K.inputSource);if(ae===-1)return;let be=A[ae];be!==void 0&&(be.update(K.inputSource,K.frame,l||a),be.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){let ae=E[K];ae!==null&&(E[K]=null,A[K].disconnect(ae))}L=null,G=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ee=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?er:$s,Ee=v.stencil?na:fs);let Ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Pi(u.textureWidth,u.textureHeight,{format:vi,type:Zn,depthTexture:new Zs(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pi(f.framebufferWidth,f.framebufferHeight,{format:vi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(K){for(let ae=0;ae<K.removed.length;ae++){let be=K.removed[ae],Ee=E.indexOf(be);Ee>=0&&(E[Ee]=null,A[Ee].disconnect(be))}for(let ae=0;ae<K.added.length;ae++){let be=K.added[ae],Ee=E.indexOf(be);if(Ee===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=E.length){E.push(be),Ee=Ke;break}else if(E[Ke]===null){E[Ke]=be,Ee=Ke;break}if(Ee===-1)break}let ye=A[Ee];ye&&ye.connect(be)}}function D(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,be=K.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(be=g.depthFar)),F.near=k.near=T.near=ae,F.far=k.far=T.far=be,(L!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,G=F.far),F.layers.mask=K.layers.mask|6,T.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ee=K.parent,ye=F.cameras;D(F,Ee);for(let Ke=0;Ke<ye.length;Ke++)D(ye[Ke],Ee);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),B(K,F,Ee)};function B(K,ae,be){be===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Oa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let q=null;function re(K,ae){if(h=ae.getViewerPose(l||a),m=ae,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ee=!1;be.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let Ue=0;Ue<be.length;Ue++){let mt=be[Ue],St=null;if(f!==null)St=f.getViewport(mt);else{let tn=d.getViewSubImage(u,mt);St=tn.viewport,Ue===0&&(e.setRenderTargetTextures(y,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(y))}let ot=I[Ue];ot===void 0&&(ot=new oi,ot.layers.enable(Ue),ot.viewport=new dt,I[Ue]=ot),ot.matrix.fromArray(mt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(mt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(St.x,St.y,St.width,St.height),Ue===0&&(F.matrix.copy(ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(ot)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let Ue=d.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(ye&&ye.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let Ue=0;Ue<be.length;Ue++){let mt=be[Ue].camera;if(mt){let St=p[mt];St||(St=new ll,p[mt]=St);let ot=d.getCameraImage(mt);St.sourceTexture=ot}}}}for(let be=0;be<A.length;be++){let Ee=E[be],ye=A[be];Ee!==null&&ye!==void 0&&ye.update(Ee,ae,l||a)}q&&q(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Ae=new ig;Ae.setAnimationLoop(re),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},Tw=new et,dg=new Ze;dg.set(-1,0,0,0,1,0,0,0,1);function Aw(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ew(n,e,t,i){let s={},r={};function a(v,M){let y=M.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(m(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let A=M.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let M=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,x=y.length;E<x;E++){let w=y[E];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)h(w[R],E,R,A);else h(w,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,y,A){if(u(v,M,y,A)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let T=x[R],k=b(T,!0);d(T,v.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,A){let E=v.value,x=M+"_"+y;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let w=A[x],R=!1;for(let T=0;T<E.length;T++)f(E[T],w,T)===!0&&(R=!0);return R}return f(E,A,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let A=M[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let M=v.uniforms,y=0,A=16;for(let x=0,w=M.length;x<w;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,k=R.length;T<k;T++){let I=R[T],F=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value),G=y;for(let V=0,se=F.length;V<se;V++){let D=F[V],B=b(D,L),q=y%A,re=q%B.boundary,Ae=q+re;y+=re,Ae!==0&&A-Ae<B.storage&&(y+=A-Ae),V===0&&(G=y),y+=B.storage}let Y=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let E=y%A;return E>0&&(y+=A-E),v.__size=y,v.__cache={},this}function b(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let M=v.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Rw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;function Cw(){return Ps===null&&(Ps=new Wa(Rw,16,16,Er,ds),Ps.name="DFG_LUT",Ps.minFilter=Un,Ps.magFilter=Un,Ps.wrapS=ji,Ps.wrapT=ji,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var tu=class{constructor(e={}){let{canvas:t=E0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let b=f,g=new Set([yh,vh,xh]),p=new Set([Zn,fs,Qa,na,mh,gh]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1,I=null,F=null,L=null,G=null;this._outputColorSpace=zt;let Y=0,V=0,se=null,D=-1,B=null,q=new dt,re=new dt,Ae=null,K=new ke(0),ae=0,be=t.width,Ee=t.height,ye=1,Ke=null,Bt=null,Ue=new dt(0,0,be,Ee),mt=new dt(0,0,be,Ee),St=!1,ot=new wr,tn=new qc,Gt=!1,mi=!1,Zt=new et,Ms=new N,Cn=new dt,Vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hi=!1;function Wi(){return se===null?ye:1}let O=i;function qi(S,U){return t.getContext(S,U)}let Wt,qt,Me,yn,je,Qe,P,_,W,oe,ie,de,_e,ee,te,me,z,ne,Q,ge,ue,pe,Be;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let U="webgl2";if(O=qi(U,S),O===null)throw qi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(S){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Je("WebGLRenderer: "+S.message),S}function at(){Wt=new B_(O),Wt.init(),ue=new ww(O,Wt),qt=new C_(O,Wt,e,ue),Me=new yw(O,Wt),qt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),F=O.createFramebuffer(),L=O.createFramebuffer(),G=O.createFramebuffer(),yn=new H_(O),je=new aw,Qe=new _w(O,Wt,Me,je,qt,ue,yn),P=new O_(T),_=new q1(O),pe=new E_(O,_),W=new G_(O,_,yn,pe),oe=new q_(O,W,_,pe,yn),ne=new W_(O,qt,Qe),te=new k_(je),ie=new rw(T,P,Wt,qt,pe,te),de=new Aw(T,je),_e=new lw,ee=new pw(Wt),z=new A_(T,P,Me,oe,m,c),me=new vw(T,oe,qt),Be=new Ew(O,yn,qt,Me),Q=new R_(O,Wt,yn),ge=new V_(O,Wt,yn),yn.programs=ie.programs,T.capabilities=qt,T.extensions=Wt,T.properties=je,T.renderLists=_e,T.shadowMap=me,T.state=Me,T.info=yn}b!==Zn&&(R=new j_(b,t.width,t.height,o,s,r));let ce=new wd(T,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(S){S!==void 0&&(ye=S,this.setSize(be,Ee,!1))},this.getSize=function(S){return S.set(be,Ee)},this.setSize=function(S,U,Z=!0){if(ce.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}be=S,Ee=U,t.width=Math.floor(S*ye),t.height=Math.floor(U*ye),Z===!0&&(t.style.width=S+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(be*ye,Ee*ye).floor()},this.setDrawingBufferSize=function(S,U,Z){be=S,Ee=U,ye=Z,t.width=Math.floor(S*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(b===Zn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(q)},this.getViewport=function(S){return S.copy(Ue)},this.setViewport=function(S,U,Z,H){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,U,Z,H),Me.viewport(q.copy(Ue).multiplyScalar(Wi()).round())},this.getScissor=function(S){return S.copy(mt)},this.setScissor=function(S,U,Z,H){S.isVector4?mt.set(S.x,S.y,S.z,S.w):mt.set(S,U,Z,H),Me.scissor(re.copy(mt).multiplyScalar(Wi()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(S){Me.setScissorTest(St=S)},this.setOpaqueSort=function(S){Ke=S},this.setTransparentSort=function(S){Bt=S},this.getClearColor=function(S){return S.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Z=!0){let H=0;if(S){let X=!1;if(se!==null){let we=se.texture.format;X=g.has(we)}if(X){let we=se.texture.type,Pe=p.has(we),xe=z.getClearColor(),Re=z.getClearAlpha(),ze=xe.r,nt=xe.g,ht=xe.b;Pe?(v[0]=ze,v[1]=nt,v[2]=ht,v[3]=Re,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=ze,M[1]=nt,M[2]=ht,M[3]=Re,O.clearBufferiv(O.COLOR,0,M))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),z.dispose(),_e.dispose(),ee.dispose(),Qe.dispose(),je.dispose(),P.dispose(),oe.dispose(),W.dispose(),pe.dispose(),Be.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Qp),ce.removeEventListener("sessionend",em),Gr.stop()};function Ge(S){S.preventDefault(),Qo("WebGLRenderer: Context Lost."),k=!0}function rt(){Qo("WebGLRenderer: Context Restored."),k=!1;let S=yn.autoReset,U=me.enabled,Z=me.autoUpdate,H=me.needsUpdate,X=me.type;at(),yn.autoReset=S,me.enabled=U,me.autoUpdate=Z,me.needsUpdate=H,me.type=X}function Se(S){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Lt(S){let U=S.target;U.removeEventListener("dispose",Lt),kn(U)}function kn(S){pr(S),je.remove(S)}function pr(S){let U=je.get(S).programs;U!==void 0&&(U.forEach(function(Z){ie.releaseProgram(Z)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Z,H,X,we){U===null&&(U=Vi);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Dx(S,U,Z,H,X);Me.setMaterial(H,Pe);let Re=Z.index,ze=1;if(H.wireframe===!0){if(Re=W.getWireframeAttribute(Z),Re===void 0)return;ze=2}let nt=Z.drawRange,ht=Z.attributes.position,Le=nt.start*ze,ut=(nt.start+nt.count)*ze;we!==null&&(Le=Math.max(Le,we.start*ze),ut=Math.min(ut,(we.start+we.count)*ze)),Re!==null?(Le=Math.max(Le,0),ut=Math.min(ut,Re.count)):ht!=null&&(Le=Math.max(Le,0),ut=Math.min(ut,ht.count));let pn=ut-Le;if(pn<0||pn===1/0)return;pe.setup(X,H,xe,Z,Re);let Nt,Ft=Q;if(Re!==null&&(Nt=_.get(Re),Ft=ge,Ft.setIndex(Nt)),X.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*Wi()),Ft.setMode(O.LINES)):Ft.setMode(O.TRIANGLES);else if(X.isLine){let jn=H.linewidth;jn===void 0&&(jn=1),Me.setLineWidth(jn*Wi()),X.isLineSegments?Ft.setMode(O.LINES):X.isLineLoop?Ft.setMode(O.LINE_LOOP):Ft.setMode(O.LINE_STRIP)}else X.isPoints?Ft.setMode(O.POINTS):X.isSprite&&Ft.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let jn=X._multiDrawStarts,Ie=X._multiDrawCounts,ri=X._multiDrawCount,At=Re?_.get(Re).bytesPerElement:1,Vr=je.get(H).currentProgram.getUniforms();for(let Kn=0;Kn<ri;Kn++)Vr.setValue(O,"_gl_DrawID",Kn),Ft.render(jn[Kn]/At,Ie[Kn])}else if(X.isInstancedMesh)Ft.renderInstances(Le,pn,X.count);else if(Z.isInstancedBufferGeometry){let jn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,jn);Ft.renderInstances(Le,pn,Ie)}else Ft.render(Le,pn)};function Zp(S,U,Z,H){I!==null&&S.isNodeMaterial&&I.setObject(H,S),Gt===!0&&te.setState(S,Z,!1),S.transparent===!0&&S.side===Rt&&S.forceSinglePass===!1?(S.side=Kt,S.needsUpdate=!0,Fo(S,U,H),S.side=Cs,S.needsUpdate=!0,Fo(S,U,H),S.side=Rt):Fo(S,U,H)}this.compile=function(S,U,Z=null){Z===null&&(Z=S),I!==null&&I.renderStart(S,U,Z),E=ee.get(Z),E.init(U),w.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),S!==Z&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),mi=this.localClippingEnabled,Gt=te.init(this.clippingPlanes,mi),Gt===!0&&te.setGlobalState(this.clippingPlanes,U),I!==null&&me.render(E.state.shadowsArray,Z,U);let H=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let we=X.material;if(we)if(Array.isArray(we))for(let Pe=0;Pe<we.length;Pe++){let xe=we[Pe];Zp(xe,Z,U,X),H.add(xe)}else Zp(we,Z,U,X),H.add(we)}),E=w.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(S,U,Z=null){let H=this.compile(S,U,Z);return new Promise(X=>{function we(){if(H.forEach(function(Pe){let Re=je.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Pe)}),H.size===0){X(S);return}setTimeout(we,10)}Wt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Xu=null;function Lx(S){Xu&&Xu(S)}function Qp(){Gr.stop()}function em(){Gr.start()}let Gr=new ig;Gr.setAnimationLoop(Lx),typeof self<"u"&&Gr.setContext(self),this.setAnimationLoop=function(S){Xu=S,ce.setAnimationLoop(S),S===null?Gr.stop():Gr.start()},ce.addEventListener("sessionstart",Qp),ce.addEventListener("sessionend",em),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;I!==null&&I.renderStart(S,U);let Z=ce.enabled===!0&&ce.isPresenting===!0,H=R!==null&&(se===null||Z)&&R.begin(T,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,U,se),E=ee.get(S,w.length),E.init(U),E.state.textureUnits=Qe.getTextureUnits(),w.push(E),Zt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?tn.setFromArrayCamera(U):ot.setFromProjectionMatrix(Zt,Ki,U.reversedDepth),mi=this.localClippingEnabled,Gt=te.init(this.clippingPlanes,mi),A=_e.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&ju(Pe,U,-1/0,T.sortObjects)}ju(S,U,0,T.sortObjects),A.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&A.sort(Ke,Bt),Hi=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Hi&&z.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&te.beginShadows();let X=E.state.shadowsArray;if(me.render(X,S,U),Gt===!0&&te.endShadows(),(H&&R.hasRenderPass())===!1){let Pe=A.opaque,xe=A.transmissive;if(E.setupLights(),U.isArrayCamera){let Re=U.cameras;if(xe.length>0)for(let ze=0,nt=Re.length;ze<nt;ze++){let ht=Re[ze];nm(Pe,xe,S,ht)}Hi&&z.render(S);for(let ze=0,nt=Re.length;ze<nt;ze++){let ht=Re[ze];tm(A,S,ht,ht.viewport)}}else xe.length>0&&nm(Pe,xe,S,U),Hi&&z.render(S),tm(A,S,U)}se!==null&&V===0&&(Qe.updateMultisampleRenderTarget(se),Qe.updateRenderTargetMipmap(se)),H&&R.end(T),S.isScene===!0&&S.onAfterRender(T,S,U),pe.resetDefaultState(),D=-1,B=null,w.pop(),w.length>0?(E=w[w.length-1],Qe.setTextureUnits(E.state.textureUnits),Gt===!0&&te.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function ju(S,U,Z,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Pe=U.isArrayCamera?tn:ot;if(!S.frustumCulled||S.intersectsFrustum(Pe)){H&&Cn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Zt);let xe=oe.update(S),Re=S.material;Re.visible&&A.push(S,xe,Re,Z,Cn.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=U.isArrayCamera?tn:ot;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let xe=oe.update(S),Re=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Cn.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Cn.copy(xe.boundingSphere.center)),Cn.applyMatrix4(S.matrixWorld).applyMatrix4(Zt)),Array.isArray(Re)){let ze=xe.groups;for(let nt=0,ht=ze.length;nt<ht;nt++){let Le=ze[nt],ut=Re[Le.materialIndex];ut&&ut.visible&&A.push(S,xe,ut,Z,Cn.z,Le,U)}}else Re.visible&&A.push(S,xe,Re,Z,Cn.z,null,U)}}}let we=S.children;for(let Pe=0,xe=we.length;Pe<xe;Pe++)ju(we[Pe],U,Z,H)}function tm(S,U,Z,H){let{opaque:X,transmissive:we,transparent:Pe}=S;E.setupLightsView(Z),Gt===!0&&te.setGlobalState(T.clippingPlanes,Z),H&&Me.viewport(q.copy(H)),X.length>0&&tc(X,U,Z),we.length>0&&tc(we,U,Z),Pe.length>0&&tc(Pe,U,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function nm(S,U,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Le=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Pi(1,1,{generateMipmaps:!0,type:Le?ds:Zn,minFilter:ci,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let we=E.state.transmissionRenderTarget[H.id],Pe=H.viewport||q;we.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Re=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(we),T.getClearColor(K),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Hi&&z.render(Z);let nt=T.toneMapping;T.toneMapping=ks;let ht=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Gt===!0&&te.setGlobalState(T.clippingPlanes,H),tc(S,Z,H),Qe.updateMultisampleRenderTarget(we),Qe.updateRenderTargetMipmap(we),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ut=0,pn=U.length;ut<pn;ut++){let Nt=U[ut],{object:Ft,geometry:jn,material:Ie,group:ri}=Nt;if(Ie.side===Rt&&Ft.layers.test(H.layers)){let At=Ie.side;Ie.side=Kt,Ie.needsUpdate=!0,im(Ft,Z,H,jn,Ie,ri),Ie.side=At,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Qe.updateMultisampleRenderTarget(we),Qe.updateRenderTargetMipmap(we))}T.setRenderTarget(xe,Re,ze),T.setClearColor(K,ae),ht!==void 0&&(H.viewport=ht),T.toneMapping=nt}function tc(S,U,Z){let H=U.isScene===!0?U.overrideMaterial:null;for(let X=0,we=S.length;X<we;X++){let Pe=S[X],{object:xe,geometry:Re,group:ze}=Pe,nt=Pe.material;nt.allowOverride===!0&&H!==null&&(nt=H),xe.layers.test(Z.layers)&&im(xe,U,Z,Re,nt,ze)}}function im(S,U,Z,H,X,we){I!==null&&X.isNodeMaterial&&I.setObject(S,X),S.onBeforeRender(T,U,Z,H,X,we),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(T,U,Z,H,S,we),X.transparent===!0&&X.side===Rt&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,T.renderBufferDirect(Z,U,H,X,S,we),X.side=Cs,X.needsUpdate=!0,T.renderBufferDirect(Z,U,H,X,S,we),X.side=Rt):T.renderBufferDirect(Z,U,H,X,S,we),S.onAfterRender(T,U,Z,H,X,we)}function sm(S){let U=0;for(let Z of S)Z.texture!==null&&U++;return U}function Fo(S,U,Z){U.isScene!==!0&&(U=Vi);let H=je.get(S),X=E.state.lights,we=E.state.shadowsArray,Pe=X.state.version,xe=ie.getParameters(S,X.state,we,U,Z,E.state.lightProbeGridArray),Re=ie.getProgramCacheKey(xe),ze=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let nt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=P.get(S.envMap||H.environment,nt),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",Lt),ze=new Map,H.programs=ze,H.programVariants=new Map);let ht=ze.get(Re);if(ht!==void 0){if(H.currentProgram===ht&&H.lightsStateVersion===Pe)return am(S,xe),ht}else xe.uniforms=ie.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,Z,xe),S.onBeforeCompile(xe,T),ht=ie.acquireProgram(xe,Re),ze.set(Re,ht),H.uniforms=xe.uniforms;let Le=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=te.uniform),am(S,xe),H.needsLights=Fx(S),H.lightsStateVersion=Pe,H.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=sm(E.state.lightProbeGridArray),H.currentProgram=ht,H.uniformsList=null,ht}function Ix(S,U,Z,H,X){let we=je.get(S),Pe=we.currentProgram.id+","+H+","+X,xe=we.programVariants.get(Pe);return xe===void 0?(xe=Fo(S,U,Z),we.programVariants.set(Pe,xe)):(we.currentProgram=xe,we.uniformsList=null,we.outputColorSpace=H,we.toneMapping=X),xe}function rm(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=eo.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function am(S,U){let Z=je.get(S);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Dx(S,U,Z,H,X){U.isScene!==!0&&(U=Vi),Qe.resetTextureUnits();let we=U.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,xe=se===null?T.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ft.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ze=P.get(H.envMap||Pe,Re),nt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!Z.morphAttributes.position,ut=!!Z.morphAttributes.normal,pn=!!Z.morphAttributes.color,Nt=ks;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Nt=T.toneMapping);let Ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,jn=Ft!==void 0?Ft.length:0,Ie=je.get(H),ri=E.state.lights;if(Gt===!0&&(mi===!0||S!==B)){let Qt=S===B&&H.id===D;te.setState(H,S,Qt)}let At=!1,Vr=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==ri.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==ze||H.fog===!0&&Ie.fog!==we||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==nt||Ie.vertexTangents!==ht||Ie.morphTargets!==Le||Ie.morphNormals!==ut||Ie.morphColors!==pn||Ie.morphTargetsCount!==jn||Ie.numLightProbeGrids!==sm(E.state.lightProbeGridArray)?At=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Nt)&&(Vr=!0):(At=!0,Ie.__version=H.version);let Kn=Ie.currentProgram;(At===!0||Vr===!0)&&(Kn=Vr===!0?Ix(H,U,X,xe,Nt):Fo(H,U,X),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Kn,Ie));let nc=!1,mr=!1,Hr=!1,_t=Kn.getUniforms(),Nn=Ie.uniforms;if(Me.useProgram(Kn.program)&&(nc=!0,mr=!0,Hr=!0),H.id!==D&&(D=H.id,mr=!0),nc||B!==S){Me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",S.projectionMatrix),_t.setValue(O,"viewMatrix",S.matrixWorldInverse);let Pn=_t.map.cameraPosition;Pn!==void 0&&Pn.setValue(O,Ms.setFromMatrixPosition(S.matrixWorld)),qt.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_t.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),B!==S&&(B=S,mr=!0,Hr=!0)}if(Ie.needsLights&&(ri.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",ri.state.sunShadowMap,Qe),ri.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,Qe),ri.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",ri.state.spotShadowMap,Qe),ri.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",ri.state.pointShadowMap,Qe)),X.isSkinnedMesh){_t.setOptional(O,X,"bindMatrix"),_t.setOptional(O,X,"bindMatrixInverse");let Qt=X.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),_t.setValue(O,"boneTexture",Qt.boneTexture,Qe))}X.isBatchedMesh&&(_t.setOptional(O,X,"batchingTexture"),_t.setValue(O,"batchingTexture",X._matricesTexture,Qe),_t.setOptional(O,X,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",X._indirectTexture,Qe),_t.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",X._colorsTexture,Qe));let rs=Z.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&ne.update(X,Z,Kn),(mr||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,_t.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Nn.envMapIntensity.value=U.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=Cw()),mr){if(_t.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&zx(Nn,Hr),we&&H.fog===!0&&de.refreshFogUniforms(Nn,we),de.refreshMaterialUniforms(Nn,H,ye,Ee,E.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Qt=y,Pn=0;for(let Hs of E.state.lightProbeGridArray)Hs.texture!==null&&(Qt.textures[Pn]=Hs.texture,Qt.min[Pn]=Hs.boundingBox.min,Qt.max[Pn]=Hs.boundingBox.max,Qt.resolution[Pn]=Hs.resolution,Pn++);for(let Hs in Qt)Qt[Hs].length=Pn;Nn.probesSH.value=Qt.textures,Nn.probesMin.value=Qt.min,Nn.probesMax.value=Qt.max,Nn.probesResolution.value=Qt.resolution}eo.upload(O,rm(Ie),Nn,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(eo.upload(O,rm(Ie),Nn,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_t.setValue(O,"center",X.center),_t.setValue(O,"modelViewMatrix",X.modelViewMatrix),_t.setValue(O,"normalMatrix",X.normalMatrix),_t.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Qt=H.uniformsGroups;for(let Pn=0,Hs=Qt.length;Pn<Hs;Pn++){let lm=Qt[Pn];Be.update(lm,Kn),Be.bind(lm,Kn)}}return Kn}function zx(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Fx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,U,Z){let H=je.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),je.get(S.texture).__webglTexture=U,je.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let Z=je.get(S);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Z=0){se=S,Y=U,V=Z;let H=null,X=!1,we=!1;if(S){let xe=je.get(S);if(xe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),q.copy(S.viewport),re.copy(S.scissor),Ae=S.scissorTest,Me.viewport(q),Me.scissor(re),Me.setScissorTest(Ae),D=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(S);else if(xe.__hasExternalTextures)Qe.rebindTextures(S,je.get(S.texture).__webglTexture,je.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let nt=S.depthTexture;if(xe.__boundDepthTexture!==nt){if(nt!==null&&je.has(nt)&&(S.width!==nt.image.width||S.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);let ze=je.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?H=ze[U][Z]:H=ze[U],X=!0):S.samples>0&&Qe.useMultisampledRTT(S)===!1?H=je.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[Z]:H=ze,q.copy(S.viewport),re.copy(S.scissor),Ae=S.scissorTest}else q.copy(Ue).multiplyScalar(ye).floor(),re.copy(mt).multiplyScalar(ye).floor(),Ae=St;if(Z!==0&&(H=F),Me.bindFramebuffer(O.FRAMEBUFFER,H)&&Me.drawBuffers(S,H),Me.viewport(q),Me.scissor(re),Me.setScissorTest(Ae),X){let xe=je.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,Z)}else if(we){let xe=U;for(let Re=0;Re<S.textures.length;Re++){let ze=je.get(S.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,ze.__webglTexture,Z,xe)}}else if(S!==null&&Z!==0){let xe=je.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Z)}D=-1};function om(S){let U=je.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=qt.textureFormatReadable(S.format),U.__typeReadable=qt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Z,H,X,we,Pe,xe=0){if(!(S&&S.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=je.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re){Me.bindFramebuffer(O.FRAMEBUFFER,Re);try{let ze=S.textures[xe],nt=ze.format,ht=ze.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Le=om(ze);if(Le.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&Z>=0&&Z<=S.height-X&&O.readPixels(U,Z,H,X,ue.convert(nt),ue.convert(ht),we)}finally{let ze=se!==null?je.get(se).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,U,Z,H,X,we,Pe,xe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=je.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=S.width-H&&Z>=0&&Z<=S.height-X){Me.bindFramebuffer(O.FRAMEBUFFER,Re);let ze=S.textures[xe],nt=ze.format,ht=ze.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Le=om(ze);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),O.readPixels(U,Z,H,X,ue.convert(nt),ue.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let pn=se!==null?je.get(se).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,pn);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await C0(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Nt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Z=0){let H=Math.pow(2,-Z),X=Math.floor(S.image.width*H),we=Math.floor(S.image.height*H),Pe=U!==null?U.x:0,xe=U!==null?U.y:0;Qe.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Pe,xe,X,we),Me.unbindTexture()},this.copyTextureToTexture=function(S,U,Z=null,H=null,X=0,we=0){let Pe,xe,Re,ze,nt,ht,Le,ut,pn,Nt=S.isCompressedTexture?S.mipmaps[we]:S.image;if(Z!==null)Pe=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,nt=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let _t=Math.pow(2,-X);Pe=Math.floor(Nt.width*_t),xe=Math.floor(Nt.height*_t),S.isDataArrayTexture?Re=Nt.depth:S.isData3DTexture?Re=Math.floor(Nt.depth*_t):Re=1,ze=0,nt=0,ht=0}H!==null?(Le=H.x,ut=H.y,pn=H.z):(Le=0,ut=0,pn=0);let Ft=ue.convert(U.format),jn=ue.convert(U.type),Ie;U.isData3DTexture?(Qe.setTexture3D(U,0),Ie=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Qe.setTexture2DArray(U,0),Ie=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(U,0),Ie=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let ri=Me.getParameter(O.UNPACK_ROW_LENGTH),At=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),Vr=Me.getParameter(O.UNPACK_SKIP_PIXELS),Kn=Me.getParameter(O.UNPACK_SKIP_ROWS),nc=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,ze),Me.pixelStorei(O.UNPACK_SKIP_ROWS,nt),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let mr=S.isDataArrayTexture||S.isData3DTexture,Hr=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let _t=je.get(S),Nn=je.get(U),rs=je.get(_t.__renderTarget),Qt=je.get(Nn.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,rs.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Pn=0;Pn<Re;Pn++)mr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.get(S).__webglTexture,X,ht+Pn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.get(U).__webglTexture,we,pn+Pn)),O.blitFramebuffer(ze,nt,ze+Pe,nt+xe,Le,ut,Le+Pe,ut+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||je.has(S)){let _t=je.get(S),Nn=je.get(U);Me.bindFramebuffer(O.READ_FRAMEBUFFER,L),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let rs=0;rs<Re;rs++)mr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,X,ht+rs):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,X),Hr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nn.__webglTexture,we,pn+rs):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nn.__webglTexture,we),X!==0?O.blitFramebuffer(ze,nt,ze+Pe,nt+xe,Le,ut,Le+Pe,ut+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Hr?O.copyTexSubImage3D(Ie,we,Le,ut,pn+rs,ze,nt,Pe,xe):O.copyTexSubImage2D(Ie,we,Le,ut,ze,nt,Pe,xe);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hr?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Ie,we,Le,ut,pn,Pe,xe,Re,Ft,jn,Nt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,we,Le,ut,pn,Pe,xe,Re,Ft,Nt.data):O.texSubImage3D(Ie,we,Le,ut,pn,Pe,xe,Re,Ft,jn,Nt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,Le,ut,Pe,xe,Ft,jn,Nt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,Le,ut,Nt.width,Nt.height,Ft,Nt.data):O.texSubImage2D(O.TEXTURE_2D,we,Le,ut,Pe,xe,Ft,jn,Nt);Me.pixelStorei(O.UNPACK_ROW_LENGTH,ri),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Vr),Me.pixelStorei(O.UNPACK_SKIP_ROWS,Kn),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,nc),we===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),Me.unbindTexture()},this.initRenderTarget=function(S){je.get(S).__webglFramebuffer===void 0&&Qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Qe.setTextureCube(S,0):S.isData3DTexture?Qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Qe.setTexture2DArray(S,0):Qe.setTexture2D(S,0),Me.unbindTexture()},this.resetState=function(){Y=0,V=0,se=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var hi={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Ht=N,zi=gi,Pw=Yi,C={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Tn=.085,Rd=hi.names,Lw=["index","middle","ring","pinky"],Sn=n=>Rd.indexOf(n),cu=new Ht(1,0,0),pg=new Ht(0,1,0),ar=new Ht(0,0,1),ps=35*Math.PI/180,ao={};for(let n in hi.kinds){let e=Rd.map(t=>new Ht(...hi.kinds[n].bones[t]));ao[n]={rest:e,LEN:{th:e[Sn("thighL")].distanceTo(e[Sn("shinL")]),sh:e[Sn("shinL")].distanceTo(e[Sn("footL")]),ua:e[Sn("armL")].distanceTo(e[Sn("foreL")]),fa:e[Sn("foreL")].distanceTo(e[Sn("handL")])}}}var bg=n=>ao[n],ir=new Ht,Rl=new Ht,Iw=new Ht,su=new Ht,Md=new Ht,an=new zi,ei=new zi,so=new zi,ru=new Pw,mg=new et;function au(n,e,t){su.copy(e).negate(),Md.crossVectors(su,t).normalize();let i=Iw.crossVectors(Md,su).normalize();return mg.makeBasis(Md,su,i),n.setFromRotationMatrix(mg)}var ms=()=>{let n=new Float32Array(C.N);return n[C.L]=.095,n[C.R]=-.095,n[C.L+1]=n[C.R+1]=Tn,n};function hu(n="M"){return Rd.map((e,t)=>{let i=new Ha;return i.name=e,i.position.copy(ao[n].rest[t]),i})}var xg=(n="M")=>ao[n].rest.map(e=>new et().makeTranslation(-e.x,-e.y,-e.z)),Cl=new zi,sr=new zi,Sd=new zi,Td=new zi,no=new Ht,ou=new Ht,Rr=new Ht,lu=new zi,Qi=new Ht,rr=new Ht;function uu(n,e,t="M"){let{rest:i,LEN:s}=ao[t];Cl.setFromEuler(ru.set(e[C.ppitch],e[C.pyaw],e[C.proll],"YXZ")),sr.setFromEuler(ru.set(e[C.cpitch],e[C.cyaw],e[C.croll],"YXZ")),Sd.slerpQuaternions(Cl,sr,.5);let r=n[0];r.position.copy(i[0]).add(ir.set(e[C.px],e[C.py],e[C.pz])),r.quaternion.copy(Cl);let a=n[1];a.position.copy(i[1]).sub(i[0]).applyQuaternion(Cl).add(r.position),a.quaternion.copy(Sd);let o=n[2];o.position.copy(i[2]).sub(i[1]).applyQuaternion(Sd).add(a.position),o.quaternion.copy(sr),Td.setFromEuler(ru.set(e[C.hpitch],e[C.hyaw],0,"YXZ"));let c=n[3];c.position.copy(i[3]).sub(i[2]).applyQuaternion(sr).add(o.position),c.quaternion.slerpQuaternions(sr,Td,.45);let l=n[4];l.position.copy(i[4]).sub(i[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(Td);for(let h=0;h<2;h++){let d=h?-1:1,u=h?C.R:C.L,f=h?"R":"L",m=h?ro.R:ro.L;no.copy(i[m]).sub(i[0]).applyQuaternion(Cl).add(r.position),Rr.set(e[u],e[u+1],e[u+2]),Qi.subVectors(Rr,no);let b=Qi.length(),g=(s.th+s.sh)*.9995;b>g&&(Qi.multiplyScalar(g/b),Rr.copy(no).add(Qi),b=g),Qi.divideScalar(b);let p=d*e[u+6];rr.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(an.setFromAxisAngle(pg,e[C.pyaw]*.6)),rr.addScaledVector(Qi,-rr.dot(Qi)),rr.lengthSq()<.02&&rr.set(0,Qi.z>0?1:-1,0).addScaledVector(Qi,-Qi.y*(Qi.z>0?1:-1)),rr.normalize();let v=(s.th*s.th+b*b-s.sh*s.sh)/(2*b),M=Math.sqrt(Math.max(0,s.th*s.th-v*v));ou.copy(no).addScaledVector(Qi,v).addScaledVector(rr,M);let y=n[m],A=n[m+1],E=n[m+2],x=n[m+3];y.position.copy(no),au(y.quaternion,ir.subVectors(ou,no).normalize(),rr),A.position.copy(ou),au(A.quaternion,ir.subVectors(Rr,ou).normalize(),rr),lu.setFromEuler(ru.set(e[u+3],d*e[u+4],d*e[u+5],"YXZ")),E.position.copy(Rr),E.quaternion.copy(lu),x.position.copy(i[m+3]).sub(i[m+2]).applyQuaternion(lu).add(Rr);let w=Rr.y<.24&&e[u+3]>0?Math.min(e[u+3],.75)*Zh.smoothstep(.26-Rr.y,0,.08):0;x.quaternion.copy(lu).multiply(an.setFromAxisAngle(cu,-w));let R=h?C.AR:C.AL,T=h?ro.AR:ro.AL,k=n[T],I=n[T+1],F=n[T+2],L=Cd[f],G=n[L.clav],Y=vg[f],V=Math.max(0,Math.max(e[R+1],Math.abs(e[R]))-1.1);if(G.position.copy(i[L.clav]).sub(i[2]).applyQuaternion(sr).add(o.position),G.quaternion.copy(sr).multiply(an.setFromAxisAngle(ar,d*Math.min(.32,V*.24))),k.position.copy(i[T]).sub(i[L.clav]).applyQuaternion(G.quaternion).add(G.position),ei.setFromAxisAngle(ar,d*e[R+1]).multiply(an.setFromAxisAngle(cu,-e[R])).multiply(an.setFromAxisAngle(pg,-d*e[R+2])),so.copy(sr).multiply(ei),k.quaternion.copy(so).multiply(Y),ir.set(0,-s.ua,0).applyQuaternion(so).add(k.position),I.position.copy(ir),ei.copy(so).multiply(an.setFromAxisAngle(cu,-e[R+3])),I.quaternion.copy(ei).multiply(Y),F.position.set(0,-s.fa,0).applyQuaternion(ei).add(I.position),F.quaternion.copy(I.quaternion),e[C.hold]>.001){let se=e[C.hold];Rl.set(e[C.hx]+d*e[C.spread],e[C.hy],e[C.hz]).sub(k.position);let D=Rl.length(),B=(s.ua+s.fa)*.995;D>B&&(Rl.multiplyScalar(B/D),D=B);let q=Rl.clone().divideScalar(D),re=new Ht(d*.75,-.55,-.35).applyQuaternion(sr);re.addScaledVector(q,-re.dot(q)).normalize();let Ae=(s.ua**2+D*D-s.fa**2)/(2*D),K=Math.sqrt(Math.max(0,s.ua**2-Ae*Ae)),ae=k.position.clone().addScaledVector(q,Ae).addScaledVector(re,K),be=k.position.clone().add(Rl),Ee=re.clone().negate(),ye=au(new zi,ae.clone().sub(k.position).normalize(),Ee).multiply(an.setFromAxisAngle(ar,-d*ps)),Ke=au(new zi,be.clone().sub(ae).normalize(),Ee).multiply(an.setFromAxisAngle(ar,-d*ps));k.quaternion.slerp(ye,se),ir.set(d*Math.sin(ps),-Math.cos(ps),0).applyQuaternion(k.quaternion),I.position.copy(k.position).addScaledVector(ir,s.ua),I.quaternion.slerp(Ke,se),ir.set(d*Math.sin(ps),-Math.cos(ps),0).applyQuaternion(I.quaternion),F.position.copy(I.position).addScaledVector(ir,s.fa),F.quaternion.copy(I.quaternion)}}Dw(n,t,e[C.hold])}function Dw(n,e="M",t=0){let{rest:i}=ao[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?ro.AR:ro.AL,c=n[o+1],l=n[o+2],h=Cd[a];an.copy(c.quaternion).invert().multiply(l.quaternion);let d=Ad[a],u=an.x*d.x+an.y*d.y+an.z*d.z;ei.set(d.x*u,d.y*u,d.z*u,an.w),ei.lengthSq()<1e-6?ei.identity():ei.normalize(),ei.w<0&&ei.set(-ei.x,-ei.y,-ei.z,-ei.w),so.identity().slerp(ei,.62),n[h.fore2].position.copy(i[h.fore2]).sub(i[o+1]).applyQuaternion(c.quaternion).add(c.position),n[h.fore2].quaternion.copy(c.quaternion).multiply(so);let f=l.scale.x,m=gg.a*(1-t)+.12*t,b=gg.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(m+b-.5)/2.4)),v=(M,y,A,E)=>{M.position.copy(i[y]).sub(i[E]).applyQuaternion(A.quaternion).multiplyScalar(f).add(A.position),M.scale.setScalar(f)};for(let M=0;M<4;M++){let y=h.f[M],A=n[y],E=n[y+1],x=n[y+2];v(A,y,l,o+2),A.quaternion.copy(l.quaternion).multiply(an.setFromAxisAngle(ar,-r*(m*(1+.05*M)))).multiply(an.setFromAxisAngle(cu,(M-1.5)*.03*p)),v(E,y+1,A,y),E.quaternion.copy(A.quaternion).multiply(an.setFromAxisAngle(ar,-r*b*1.08)),v(x,y+2,E,y+1),x.quaternion.copy(E.quaternion).multiply(an.setFromAxisAngle(ar,-r*b*.78))}{let M=h.thumb,y=n[M],A=n[M+1],E=n[M+2],x=Math.max(0,g-.25);v(y,M,l,o+2),y.quaternion.copy(l.quaternion).multiply(an.setFromAxisAngle(Ad[a],r*io.a*x)).multiply(an.setFromAxisAngle(ar,r*(io.b+(io.f-io.b)*p))),v(A,M+1,y,M),A.quaternion.copy(y.quaternion).multiply(an.setFromAxisAngle(Ed[a],r*(io.c*x+.62*p))),v(E,M+2,A,M+1),E.quaternion.copy(A.quaternion).multiply(an.setFromAxisAngle(Ed[a],r*(io.e*x*.5+.55*p)))}}}var BA=new Ht,GA=new Ht,VA=new Ht,HA=new Ht,WA=new Ht,qA=new Ht,XA=new Ht,jA=new Ht,KA=new zi,YA=new zi,Cd={},vg={},Ad={},Ed={};for(let n of"LR"){let e=n==="L"?1:-1;Cd[n]={clav:Sn("clav"+n),fore2:Sn("fore2"+n),f:Lw.map(t=>Sn(t+"1"+n)),thumb:Sn("thumb1"+n)},vg[n]=new zi().setFromAxisAngle(ar,-e*ps),Ed[n]=new Ht(e*Math.cos(ps),Math.sin(ps),0),Ad[n]=new Ht(e*Math.sin(ps),-Math.cos(ps),0)}var gg={a:.62,b:.72},io={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},ro={L:Sn("thighL"),R:Sn("thighR"),AL:Sn("armL"),AR:Sn("armR")},yg=Sn("head"),JA=Sn("handL"),$A=Sn("handR");var{sin:yi,cos:Pd,abs:Ld,min:Id,max:fu,PI:Fi,exp:eE,sign:tE,hypot:nE,atan2:iE}=Math,oo=Fi*2,or=n=>Id(1,fu(0,n)),Xe=(n,e,t)=>(t=or((t-n)/(e-n)),t*t*(3-2*t)),De=(n,e,t)=>n+(e-n)*t,kd=Fi/180,Dd=(n,e)=>{let t=(e-n)%oo;return t>Fi&&(t-=oo),t<-Fi&&(t+=oo),t},kl=(n,e,t,i)=>{for(let s=0;s<C.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};function Tt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[a,o]=n[i+1],c=a-s,l=(e-s)/c,h=i?(o-n[i-1][1])/(a-n[i-1][0])*c:0,d=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*o-2*h-d+l*(2*r-2*o+h+d)))}function Ds(n,e,t=0,i=0){let s=yi(e*2.1+t*3);n.set(ms());let r=.03+i*.05;n[C.py]=-.035-i*.13+s*.004,n[C.px]=yi(e*.9+t)*.012,n[C.cpitch]=.05+i*.42+s*.012,n[C.ppitch]=i*.22,n[C.hpitch]=-i*.05,n[C.pz]=-i*.05;for(let[a,o]of[[C.L,1],[C.R,-1]])n[a]=o*(.105+r),n[a+1]=Tn,n[a+2]=o*.03,n[a+4]=.22,n[a+6]=.2;for(let a of[C.AL,C.AR])n[a]=.12+i*.55+s*.02,n[a+1]=.16+i*.42,n[a+3]=.35+i*.55,n[a+2]=.3;return n}var _g=[0,0],gs={y:0,d:0,t:0};function zw(n,e,t,i,s){if(n<e){let r=n/e;gs.d=De(t,-t,r);let a=Xe(.62,1,r);gs.y=Tn+a*(.055+.045*s),gs.t=a*(.75+.25*s)-Xe(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;gs.d=De(-t,t*(1+.12*s*(1-r)),a);let o=yi(Fi*Id(1,r*1.18))*(1-r*.35);gs.y=Tn+.1*(1-Xe(0,.25,r))*1+i*o,gs.t=De(1,-.28,Xe(.1,.75,r))+s*.55*o*(1-r)}}function zd(n,e,t,i,s,r={}){let a=Xe(1.2,5.2,e),o=.42+.17*e,c=De(.6,.36,Xe(.5,5,e)),l=o*c,h=De(.07,.36,a);n.set(ms());let d=Pd(oo*2*s),u=r.low||0,f=0;for(let[b,g]of[[C.L,1],[C.R,-1]]){let p=(s+f++*.5)%1;zw(p,c,l,h,a);let v=De(.095,.052,a)+Ld(t)*.05;n[b]=g*v+t*gs.d,n[b+2]=i*gs.d+.02*a,n[b+1]=gs.y,n[b+3]=gs.t*i,n[b+4]=.1,n[b+6]=.06,_g[f-1]=gs.d/l}let m=_g[0];n[C.py]=-.04-.035*a+.024*a*-d*-1+.008*d-u*.08,n[C.pz]=-.02*a,n[C.pyaw]=-m*.17*a*i,n[C.ppitch]=.1*a,n[C.proll]=.05*a*yi(oo*s+.6),n[C.cpitch]=De(.05,.27,a)*fu(.25,i)+u*.25,n[C.cyaw]=m*.24*(.3+.7*a)*i,n[C.croll]=-n[C.proll]*.7,n[C.hpitch]=.02,n[C.hyaw]=0;for(let[b,g]of[[C.AL,-1],[C.AR,1]]){let p=g*m;n[b]=.12*a+p*De(.28,.92,a),n[b+1]=De(.14,.2,a)+(p<0?.1*a:0),n[b+3]=De(.35,1.55,a)+(p>0?.25*a:-.15*a),n[b+2]=.35*a+(p>0?.35*a:0)}return n}var Fd=n=>n/(2*(.42+.17*n)),du={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},Nd={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function Ud(n,e,t){let i=du[e.style],s=e.foot,r=s>0?C.L:C.R,a=s>0?C.R:C.L,o=s>0?C.AR:C.AL,c=s>0?C.AL:C.AR,l=t/i,h=e.pow??.8,d=yi(e.dir),u=Pd(e.dir),f=u,m=-d,b=(G,Y)=>[e.bx+d*G+f*Y,e.bz+u*G+m*Y],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,v=b(-.03,-s*.21);n[a]=v[0],n[a+2]=v[1]-(e.slip||0),n[a+1]=Tn+.05*(1-Xe(.1,.5,l))+(l>1.5?.05*Xe(1.5,2,l)*h:0),n[a+3]=-.18*(1-Xe(.2,.55,l))+.5*Xe(1.35,2,l)*h,n[a+4]=-s*-e.dir*1+0,n[a+6]=.1;let M,y,A,E,x,w=0;g==="pass"?(M=Tt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),y=Tt([[0,s*.06],[1,0],[2.9,s*.1]],l),A=Tt([[0,Tn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Tn]],l),E=-.12,x=Xe(.2,.8,l)*(1-Xe(1.8,2.8,l))*78*kd):g==="curl"?(M=Tt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),y=Tt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),A=Tt([[0,Tn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Tn]],l),E=Tt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),x=Xe(.3,.9,l)*(1-Xe(1.3,2.4,l))*52*kd,w=-.18*Xe(.6,1,l)*(1-Xe(1.3,2,l))):g==="chip"?(M=Tt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),y=0,A=Tt([[0,Tn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Tn]],l),E=Tt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),x=.12):(M=Tt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),y=Tt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),A=Tt([[0,Tn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Tn]],l),E=Tt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),x=Xe(.4,.9,l)*(1-Xe(1.2,2,l))*.24);let R=b(M,y);n[r]=R[0],n[r+2]=R[1],n[r+1]=fu(Tn*.8,A),n[r+3]=E,n[r+4]=x+s*e.dir,n[r+5]=w,n[r+6]=x*.62+.12*Xe(.2,.6,l)*(1-Xe(.9,1.2,l));let T=g==="pass"?.45:g==="chip"?.6:1,k=Tt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*T;n[C.pyaw]=e.dir*.8-s*-1*k*-1,n[C.cyaw]=e.dir*.7+s*Tt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*T*1;let I=v[0]*.62,F=v[1]*.55;n[C.px]=De(n[C.px],I,Xe(0,.6,l)*(1-Xe(2,3,l))),n[C.pz]=De(n[C.pz],F-.13*Xe(.1,.6,l)*T+.12*Xe(1,1.7,l)*T,Xe(0,.6,l)*(1-Xe(2.2,3,l))),n[C.py]=-.075-.03*Xe(0,.7,l)*(1-Xe(1,1.6,l))+.03*Xe(1.1,1.8,l)*(1-Xe(2,2.8,l))*h,n[C.ppitch]=Tt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*T],[3,.03]],l),n[C.proll]=s*Tt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*T*(g==="curl"?1.35:1),n[C.cpitch]=Tt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*Xe(.6,1.2,l):0),n[C.croll]=s*Tt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*T*(g==="curl"?1.5:1),n[C.hyaw]=e.dir*.5*Xe(1.2,1.9,l),n[C.hpitch]=.42*Xe(.1,.5,l)*(1-Xe(1.25,1.7,l));let L=T;return n[o]=Tt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),n[o+1]=Tt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*L+(1-L)*.4,n[o+3]=Tt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),n[o+2]=0,n[c]=Tt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*L,n[c+1]=Tt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*L,n[c+3]=.55,n[c+2]=0,n}var wg=.34;function Od(n,e,t){let i=e.dir<0?-1:1,s=Ld(e.dir),r=Xe(0,.16,t),a=Xe(.12,.36,t),o=Xe(.42,.66,t),c=Xe(1.25,1.8,t),l=s*(72+14*o)*kd*a*(1-c);Ds(n,t,0,.9*(1-c));let h=e.high*.62*yi(Fi*or((t-.12)/.62))*s+(1-s)*e.high*.35*yi(Fi*or((t-.1)/.6)),d=s*(1-c);n[C.rroll]=-i*l,n[C.ry]=h+d*De(0,.115,a)*1;let u=i>0?C.L:C.R,f=i>0?C.R:C.L;return n[C.py]=De(n[C.py],-.05,a*d)-.08*r*(1-a),n[u+1]=De(n[u+1],.16,a*d),n[u+2]=De(n[u+2],-.18,a*d),n[u+3]=De(0,.7,a*d),n[f+1]=De(n[f+1],.34,a*d),n[f]=De(n[f],i*-.12,a*d),n[f+2]=De(n[f+2],.1,a*d),n[f+3]=De(0,.5,a*d),n[C.cpitch]=De(n[C.cpitch],.12,a),n[C.croll]=-i*.22*a*d,n[C.hpitch]=0,n[C.hold]=Xe(.06,.28,t)*(1-c),n[C.hx]=De(0,i*.05,s*a),n[C.hy]=De(.95+e.high*.75,1.72,s*a),n[C.hz]=De(.36,.2,a),n[C.spread]=.1,n}function Fw(n,e=1){return n[C.hold]=e,n[C.hx]=0,n[C.hy]=1.02,n[C.hz]=.27,n[C.spread]=.105,n[C.cpitch]=fu(n[C.cpitch],.1),n}function Nw(n,e){let t=e/.5;return Ds(n,e),n[C.AR]=Tt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[C.AR]=Tt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[C.AR+3]=Tt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[C.AR+1]=.25,n[C.AL]=Tt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[C.cyaw]=Tt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[C.cpitch]=Tt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[C.L+2]=.18,n[C.R+2]=-.16,n}function Bd(n,e,t){let i=Xe(0,.16,t),s=Xe(.55,.95,t),r=i*(1-s),a=e.foot||1,o=a>0?C.L:C.R,c=a>0?C.R:C.L;return Ds(n,t),n[C.py]=De(n[C.py],-.6,r),n[C.pz]=-.28*r,n[C.ppitch]=-.85*r,n[C.cpitch]=De(.05,-.52,r),n[C.hpitch]=.1,n[C.proll]=a*.25*r,n[o]=De(n[o],a*.04,r),n[o+1]=De(Tn,.13,r),n[o+2]=De(0,.52,r),n[o+3]=De(0,-.5,r),n[c]=De(n[c],-a*.12,r),n[c+1]=De(Tn,.1,r),n[c+2]=De(0,.1,r),n[c+3]=De(0,.5,r),n[c+6]=.9*r,n[C.AL]=De(.1,-.7,r),n[C.AR]=De(.1,-.7,r),n[C.AL+1]=n[C.AR+1]=De(.2,.85,r),n[C.AL+3]=n[C.AR+3]=.35,n}function Uw(n,e,t){let i=Xe(0,.1,t)*(1-Xe(.22,.42,t)),s=e.foot>0?C.L:C.R;return n[s]=De(n[s],e.bx,i),n[s+2]=De(n[s+2],Id(.55,e.bz),i),n[s+1]=De(n[s+1],.12,i),n[s+3]=De(n[s+3],-.1,i),n[C.py]-=.1*i,n[C.pz]+=.1*i,n[C.cpitch]+=.2*i,n[C.AL+1]+=.5*i,n[C.AR+1]+=.5*i,n}function Gd(n,e){let t=yi(Fi*or(e/.75));return n[C.cpitch]+=.7*t,n[C.py]-=.1*t,n[C.AL]+=1.1*t,n[C.AR]+=.9*t,n[C.AL+1]+=.7*t,n[C.AR+1]+=.8*t,n[C.hpitch]+=.2*t,n}function Vd(n,e,t){let i=or(e/.42),s=yi(Fi*i),r=t>0?C.L:C.R,a=-Fi*.75+i*oo*.8;return n[r]=De(n[r],t*(.02+.22*Pd(a+Fi*.5)),s),n[r+2]=De(n[r+2],.36+.17*yi(a+Fi*.5),s),n[r+1]=De(n[r+1],.27,s),n[r+3]=De(n[r+3],.3,s),n[C.pyaw]+=-t*.35*s,n[C.cyaw]+=t*.45*s,n[C.croll]+=-t*.2*s,n[C.px]+=t*.06*s,n[C.py]-=.04*s,n[C.AL+1]+=.6*s,n[C.AR+1]+=.6*s,n}function Hd(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,a=yi(Fi*or((r-.22)/.6));Ds(n,t);let o=Xe(0,.18,r)*(1-Xe(.2,.3,r))+Xe(.82,.9,r)*(1-Xe(.92,1,r));n[C.ry]=.34*a,n[C.py]-=.13*o;for(let l of[C.L,C.R])n[l+3]=.8*a,n[l+1]=Tn+.05*a,n[l+2]=-.14*a;let c=Xe(.12,.3,r)*(1-Xe(.85,1,r));n[C.AL]=De(1.2,2.9,c),n[C.AR]=De(1.2,2.9,c),n[C.AL+1]=n[C.AR+1]=.32,n[C.AL+3]=n[C.AR+3]=De(1.3,.35,c),n[C.hpitch]=-.25*a,n[C.cpitch]=-.1*a}else if(e==="slide"){let r=Xe(0,.3,t);Ds(n,t),n[C.py]=De(-.035,-.4,r),n[C.ppitch]=-.22*r,n[C.cpitch]=-.42*r,n[C.hpitch]=-.35*r;for(let[o,c]of[[C.L,1],[C.R,-1]])n[o]=c*De(.1,.16,r),n[o+2]=De(0,-.38,r),n[o+1]=De(Tn,.07,r),n[o+3]=1.45*r,n[o+6]=.25;let a=yi(t*9)*.08;n[C.AL]=n[C.AR]=De(.2,.55+a,r),n[C.AL+1]=n[C.AR+1]=De(.2,1.75+a,r),n[C.AL+3]=n[C.AR+3]=De(.4,.35,r)}else if(e==="pump"){Ds(n,t);let r=Ld(yi(s*5));n[C.py]-=.03*r,n[C.AR]=De(1.9,2.6,r),n[C.AR+1]=.2,n[C.AR+3]=De(1.7,1,r),n[C.AL]=.5,n[C.AL+3]=1.4,n[C.AL+1]=.3,n[C.cyaw]=-.25,n[C.hpitch]=-.15,n[C.croll]=.08*yi(s*5)}else e==="sad"&&(Ds(n,t),n[C.cpitch]=.22,n[C.hpitch]=.55,n[C.AL]=n[C.AR]=.5,n[C.AL+1]=n[C.AR+1]=.62,n[C.AL+3]=n[C.AR+3]=1.75,n[C.AL+2]=n[C.AR+2]=.9);return n}var{sin:rE,cos:aE,abs:oE,min:lE,max:cE,hypot:hE,atan2:uE,PI:fE,sign:dE,sqrt:pE,exp:mE}=Math,on=8,$=14,Mg=(n,e)=>{on=n,$=e},ti=2.05,bn=2,Sg=4,Tg=(n,e)=>{ti=n,bn=e},bt=.115;var Cr=1.05;var _i=1.15;var Ow=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],Ag=(n,e)=>{Sg=n,Ow=e};Mg(17,26);Tg(2.6,2.15);Ag(11,Array.from({length:10},()=>[0,0]));var zs={},kg={},sa={},Eg=Promise.resolve(),qd=n=>hi.names.indexOf(n);function Pg(n){for(let[e,t]of Object.entries(hi.meshes)){let i=new vt,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;i.setAttribute("position",new tt(r,3)),i.setAttribute("normal",new bi(new Li(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new tt(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new tt(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new tt(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new tt(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new tt(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new li(new N(0,.8,0),2.2),zs[e]=i;let a=hi.lod[e];if(a)for(let o in a)kg[e+o]=new tt(new Uint16Array(n,a[o][0],a[o][1]*3),1)}return Eg=Promise.all(Object.entries(hi.tex).map(([e,[t,i]])=>{let s=sa[e]=new gn,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=_n,/^(nrm|hn)/.test(e)||(s.colorSpace=zt),s.minFilter=ci,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),Eg}var Bw=(n,e,t)=>{let i=kg[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new vt;for(let a in n.attributes)r.setAttribute(a,n.attributes[a]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r};var Lg=n=>zs[n],{exp:Gw,abs:jd,atan2:Vw,cos:Hw,sin:Ww,max:Ig,min:qw,hypot:Ll}=Math,ui=(n,e,t)=>(t=qw(1,Ig(0,(t-n)/(e-n))),t*t*(3-2*t)),Ni=(n,e)=>Gw(-n*n/(e*e)),Xd={},Dg={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function Xw(n,e,t,i){let s=hi.kinds[n],[r,a,o]=s.eye,c=Dg[n],l=t[i],h=t[i+1],d=t[i+2],u=jd(l),f=l<0?-1:1,m=ui(-.03,.03,d-o+.06),b=l,g=h,p=d,v=ui(a-.16,a-.1,h);if(e.jaw){let M=v*ui(a-.02,a-.075,h)*ui(a-.135,a-.1,h);b+=f*M*e.jaw*.01*ui(0,.03,u)}if(e.wide&&(b+=l*v*e.wide*.07),e.chin){let M=Ni(h-(a-.112),.026)*Ni(l,.034)*ui(o-.06,o-.01,d);g-=M*e.chin*.008,p+=M*e.chin*.004}if(e.nose){let M=Ni(h-(a+c.ny),.018)*Ni(l,.02)*ui(o+.004,o+.018,d);b+=l*M*e.nose*.38,p+=M*e.nose*.004}if(e.tip){let M=Ni(h-(a+c.ny+.004),.012)*Ni(l,.013)*ui(o+.01,o+.024,d);g+=M*e.tip*.005}if(e.lips){let M=h-(a+c.my),y=Ni(M,.012)*Ni(l,.026)*ui(o-.01,o+.005,d);p+=y*e.lips*.004,g+=M*y*e.lips*.35}if(e.cheek){let M=Ni(h-(a-.03),.026)*Ni(u-.045,.022)*ui(o-.05,o-.01,d);b+=f*M*e.cheek*.005,p+=M*e.cheek*.004}if(e.eye){let M=u-r,y=h-a,A=Ll(M,y),E=Ni(A,.026)*ui(o-.03,o,d);b+=f*M*E*e.eye*.26,g+=y*E*e.eye*.3}t[i]=b,t[i+1]=g,t[i+2]=p}function pu(n,e,t){let i=n+JSON.stringify(t||0);if(Xd[i])return Xd[i];let s=zs[n].clone(),r=s.attributes.position=new tt(new Float32Array(zs[n].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)Xw(e,t,a,c*3);if(n.startsWith("skin")||n.startsWith("brows")){let c=hi.kinds[e],[l,h,d]=c.eye,u=c.r,f=Dg[e],m=new Float32Array(o*3),b=new Float32Array(o*3),g=.5,p=-.42;for(let v=0;v<o;v++){let M=v*3,y=a[M],A=a[M+1],E=a[M+2];if(A<h-.13||n[0]==="b"&&A>h+(e==="M"?.011:.0175))continue;let x=y<0?-1:1,w=jd(y),R=(w-l)/u,T=A-h,k=E-d,I=Ll(T,k),F=Ll(w-l,T,k)/u;if(F<1.7&&k>-.2*u&&jd(R)<1.25){let Y=Vw(T,k),V=Ig(0,1-R*R*.62),se=g*V+.02,D=Y>p*V-.02?1-ui(se+.05,se+.62,Y):0,B=Y>se-.4?1:0,q=Y-D*B*(se-p*V)*ui(1.7,1.25,F);D*B>0&&(m[M+1]=I*Ww(q)-T,m[M+2]=I*Hw(q)-k+D*.0012)}let L=Ni(Ll(w-f.mx-.003,(A-h-f.my)*1.1),.017)*ui(d-.035,d-.005,E);b[M]=x*L*.0062,b[M+1]=L*.0075,b[M+2]=-L*.0028;let G=Ni(Ll(w-.04,A-h+.04),.022)*ui(d-.05,d-.01,E);b[M+1]+=G*.003,b[M+2]+=G*.0022}s.setAttribute("dB",new tt(m,3)),s.setAttribute("dS",new tt(b,3))}return Xd[i]=s}var Rg="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",jw="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function Pl(n,e,t,i,s,r){let a=new jt({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${Rg} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Rg} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+jw).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}var Kw=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,Yw=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,Jw="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",$w="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",Zw="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function Qw(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(n.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,d]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-h:h,d);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,n.a),h.addColorStop(1,n.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let o=String(n.number),c=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new xi(i);return r.colorSpace=zt,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}var Cg={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},eM=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};function tM(n){if(n.kind)return n;let e=n.girl?"F":"M",t=eM((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=Cg[s]||{};if(r){let[h,d]=r.split("*"),u=Cg[h]||{},f=+d||.5;for(let m of new Set([...Object.keys(a),...Object.keys(u)]))i[m]=(a[m]||0)*(1-f)+(u[m]||0)*f}else i={...a};let o=n.hairX||n.hair==="none"?n.hairX||"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",c=new ke(n.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...n,skin:c,kind:e,hair:o,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var nM={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},mu=class{constructor(e){this.look=e;let t=tM(e),i=this.kind=t.kind,s=bg(i),r=(p,v)=>({value:new ke(p||v)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[qd("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[qd("armL")]},hand0:{value:s.rest[qd("handL")]},eyeY:{value:hi.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:Qw(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new qe}};this.bones=hu(i),this.group=new Xt,this.tilt=new Xt,this.group.add(this.tilt),this.skel=new sl(this.bones,xg(i));for(let p of this.bones)this.tilt.add(p);let l=Pl(c,"skin",{map:sa["skin"+i],normalMap:sa["nrm"+i],normalScale:new qe(.9,.9)},"transformed+=dB*blink+dS*smile;",Kw),h=Pl(c,"cloth",{},"",Yw),d=p=>Pl(c,"hair",{map:sa["hair"+p],normalMap:sa["hn"+p],side:p===2?Rt:Cs},"",Jw),u=Pl(c,"brow",{map:sa.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",$w),f=Pl(c,"eye",{map:sa.eye},"",Zw);this.mats=[l,h,u,f],this.parts=[];let m=(p,v,M,y)=>{let A=new il(v,M);return A.bind(this.skel,new et),A.frustumCulled=!1,A.castShadow=!!y,A.receiveShadow=!y,this.tilt.add(A),y||this.parts.push([A,v,p]),A};if(this.body=m("skin"+i,pu("skin"+i,i,o),l),this.eyes=m("eyes"+i,pu("eyes"+i,i,o),f),this.brows=m("brows"+i,pu("brows"+i,i,o),u),m("kit"+i,zs["kit"+i],h),a!=="none"){let p=d(nM[a]),v=`hair${i}_${a}`;this.mats.push(p),this.hair=m(v,zs[v],p)}if(t.beard){let p=d(1);this.mats.push(p),m("beardM",pu("beardM",i,o),p)}t.band&&m("",zs[`band${i}_${a}`]||zs[`band${i}_buzz`],h);let b=new Et({colorWrite:!1,depthWrite:!1});this.shadow=m("",zs["low"+i],b,!0),this.mats.push(b),this.mat=l;let g=l.dispose.bind(l);l.dispose=()=>{g();for(let p of this.mats)p!==l&&p.dispose()},this.headS=t.headS||1,this.pose=ms(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=i&&a&&!/^hair/.test(a)?Bw(r,a,i):r;this.brows.visible=t>0,this.shadow.geometry=zs[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[C.ry],this.tilt.rotation.set(e[C.rpitch],0,e[C.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),uu(this.bones,e,this.kind),this.bones[yg].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}};function Bn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new vt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=zg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][u]);let m=zg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function zg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new tt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let b=h.getComponent(u,m);o.setComponent(u+d,m,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var lr=(n,e,t,i=!0)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new xi(s);return i&&(r.colorSpace=zt),r.anisotropy=8,r};function Il(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var iM="Lilita One, Arial Black, sans-serif";var sM=()=>lr(64,64,n=>{n.clearRect(0,0,64,64),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(0,0,64,64)});function Kd(n,e){return lr(2048,128,(t,i,s)=>{let r=0;n.forEach((a,o)=>{let c=i/n.length;t.fillStyle=e[o%e.length][0],t.fillRect(r,0,c+1,s),t.fillStyle=e[o%e.length][1],t.font="400 84px "+iM,t.textAlign="center",t.textBaseline="middle",t.fillText(a,r+c/2,s/2+4,c-30),r+=c}),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,0,i,10)})}var Fg="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function rM(n){let e=Lg("crowd"),t=e.attributes.position.count,i=hu("C");uu(i,n,"C");for(let m of i)m.updateMatrix();let s=hi.names.map(m=>new N(...hi.kinds.C.bones[m])),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),c=new N,l=new N,h=new N,d=new N,u=new N;for(let m=0;m<t;m++){c.fromBufferAttribute(e.attributes.position,m),d.fromBufferAttribute(e.attributes.normal,m),h.set(0,0,0),u.set(0,0,0);for(let b=0;b<4;b++){let g=e.attributes.skinWeight.getComponent(m,b);if(!g)continue;let p=e.attributes.skinIndex.getComponent(m,b);l.copy(c).sub(s[p]).applyMatrix4(i[p].matrix),h.addScaledVector(l,g),l.copy(d).applyQuaternion(i[p].quaternion),u.addScaledVector(l,g)}h.toArray(r,m*3),u.normalize().toArray(a,m*3),o[m]=e.attributes.za.getX(m)}let f=new vt;return f.setAttribute("position",new tt(r,3)),f.setAttribute("normal",new tt(a,3)),f.setAttribute("zone",new tt(o,1)),f.setIndex(e.index),f}function Ng(n,e,t){let i=Il(3),s=new Xt,r=t?t.slice():[];if(!t){let u=(f,m)=>{for(let b=0;b<f;b++)i()<.9&&r.push(m(b))};for(let f=0;f<3;f++)for(let m of[-1,1])u(26,b=>[m*(on+1.5+f*.95),.35+f*.5,-$+1+b*1.07+(i()-.5)*.4,-m*Math.PI/2]);for(let f=0;f<3;f++)u(18,m=>[-on+.5+m*.93+(i()-.5)*.3,.35+f*.5,$+2.6+f*.95,Math.PI])}for(let u=r.length-1;u>0;u--){let f=i()*(u+1)|0;[r[u],r[f]]=[r[f],r[u]]}r.length=Math.min(r.length,e);let a=[0,1,2].map(u=>{let f=ms();return f[C.py]=-.02,u===0&&(f[C.AL]=f[C.AR]=2.7,f[C.AL+1]=f[C.AR+1]=.35,f[C.AL+3]=f[C.AR+3]=.4),u===1&&(f[C.AL]=f[C.AR]=1,f[C.AL+3]=f[C.AR+3]=1.2,f[C.AL+2]=f[C.AR+2]=.7),u===2&&(f[C.AL]=.2,f[C.AR]=2.6,f[C.AR+1]=.3,f[C.AR+3]=.5,f[C.AL+3]=1),rM(f)}),o=new Jr;o.onBeforeCompile=u=>{u.uniforms.uT=n.time,u.uniforms.uH=n.hype,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],h=["#1a2140","#3a2f55","#20303c","#4a3030"],d=new ke;for(let u=0;u<3;u++){let f=r.filter((v,M)=>M%3===u),m=new rl(a[u],o,f.length),b=[new Float32Array(f.length*3),new Float32Array(f.length*3),new Float32Array(f.length*3)],g=new Float32Array(f.length),p=new sn;f.forEach((v,M)=>{p.position.set(v[0],v[1],v[2]),p.rotation.y=v[3]+(i()-.5)*.6,p.scale.setScalar(.92+i()*.2),p.updateMatrix(),m.setMatrixAt(M,p.matrix),d.set(c[i()*c.length|0]).toArray(b[0],M*3),d.set(l[i()*l.length|0]).toArray(b[1],M*3),d.set(h[i()*h.length|0]).toArray(b[2],M*3),g[M]=i()}),m.geometry.setAttribute("iA",new On(b[0],3)),m.geometry.setAttribute("iB",new On(b[1],3)),m.geometry.setAttribute("iC",new On(b[2],3)),m.geometry.setAttribute("iP",new On(g,1)),m.frustumCulled=!1,s.add(m)}return s}function Yd(n,e){let t=r=>new jt(r),i=[],s=sM();s.wrapS=s.wrapT=_n;for(let r of[1,-1]){let a=[];for(let m of[-ti,ti]){let b=new Dn(.06,.06,bn,14);b.translate(m,bn/2,0),a.push(b);let g=new Dn(.03,.03,_i,8);g.rotateX(Math.PI/2),g.translate(m,.03,r*_i/2),a.push(g);let p=new Dn(.03,.03,bn,8);p.translate(m,bn/2,r*_i),a.push(p)}let o=new Dn(.06,.06,ti*2+.12,14);o.rotateZ(Math.PI/2),o.translate(0,bn,0),a.push(o);let c=e(Bn(a),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*$;let l={hit:{value:new N(0,1,0)},amp:{value:0},ht:{value:9}},h=(m,b,g,p)=>{let v=new gt(m,b,Math.ceil(m*6),Math.ceil(b*6)),M=v.attributes.uv;for(let y=0;y<M.count;y++)M.setXY(y,M.getX(y)*m/.13,M.getY(y)*b/.13);return v},d=Bn([h(ti*2,bn).translate(0,bn/2,r*_i),h(_i,bn).rotateY(Math.PI/2).translate(ti,bn/2,r*_i/2),h(_i,bn).rotateY(Math.PI/2).translate(-ti,bn/2,r*_i/2),h(ti*2,_i).rotateX(Math.PI/2).translate(0,bn,r*_i/2)]),u=new Et({map:s,transparent:!0,side:Rt,opacity:.72,depthWrite:!1});u.onBeforeCompile=m=>{Object.assign(m.uniforms,l),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let f=new He(d,u);f.position.z=r*$,f.renderOrder=4,n.add(f),i.push({k:r,u:l})}return i}function Ug(n){let e=(1+Math.sqrt(5))/2,t=new jt({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let i=new He(new $n(n,32,22),t);return i.castShadow=!0,i}function Og(){let e=new vt,t=new Float32Array(156),i=new Float32Array(52),s=[];for(let d=0;d<25;d++)s.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);e.setIndex(s),e.setAttribute("position",new tt(t,3)),e.setAttribute("al",new tt(i,1)),e.setAttribute("sd",new tt(new Float32Array(52).map((d,u)=>u%2?1:-1),1));let r=new nn({transparent:!0,depthWrite:!1,side:Rt,blending:$i,uniforms:{c:{value:new ke("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),a=new He(e,r);a.frustumCulled=!1,a.renderOrder=5;let o=[],c=new N,l=new N,h=new N;return a.push=(d,u,f,m)=>{for(let b of o)b[3]*=.95;if(o.length&&Math.hypot(o[0][0]-d,o[0][1]-u,o[0][2]-f)<.06){o[0][3]=Math.max(o[0][3],m*.5);return}o.unshift([d,u,f,m]),o.length>26&&o.pop()},a.clear=()=>{o.length=0},a.draw=d=>{for(let u=0;u<26;u++){let f=o[Math.min(u,o.length-1)]||[0,-9,0,0],m=o[Math.min(u+1,o.length-1)]||f;c.set(f[0]-m[0],f[1]-m[1],f[2]-m[2]),h.set(f[0],f[1],f[2]).sub(d.position),h.cross(c),h.lengthSq()>1e-7&&c.lengthSq()>1e-5?(h.normalize(),u&&h.dot(l)<0&&h.negate(),l.copy(h)):u||l.set(1,0,0);let b=1-u/25,g=.115*Math.pow(b,.7);t.set([f[0]+l.x*g,f[1]+l.y*g,f[2]+l.z*g,f[0]-l.x*g,f[1]-l.y*g,f[2]-l.z*g],u*6),i[u*2]=i[u*2+1]=u<o.length?f[3]*b*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},a}function Bg(n=420){let e=new $r,t=new gt(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let i=new Float32Array(n*3),s=new Float32Array(n*4),r=new Float32Array(n*3),a=Array.from({length:n},()=>({l:0})),o=0;e.setAttribute("iP",new On(i,3)),e.setAttribute("iC",new On(s,4)),e.setAttribute("iS",new On(r,3));let c=new nn({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new He(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=new ke;return l.emit=(d,u,f,m,b)=>{for(let g=0;g<m;g++){let p=a[o];Object.assign(p,{x:d,y:u,z:f,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},b(g)),p.L=p.l,h.set(p.c),p.cr=h.r,p.cg=h.g,p.cb=h.b,o=(o+1)%n}},l.update=d=>{for(let u=0;u<n;u++){let f=a[u];if(f.l<=0){s[u*4+3]=0;continue}f.l-=d;let m=Math.exp(-d*f.d);f.vx*=m,f.vz*=m,f.vy=f.vy*m-f.g*d,f.x+=f.vx*d,f.y=Math.max(.02,f.y+f.vy*d),f.z+=f.vz*d,f.r+=f.w*d,i[u*3]=f.x,i[u*3+1]=f.y,i[u*3+2]=f.z,s[u*4]=f.cr,s[u*4+1]=f.cg,s[u*4+2]=f.cb,s[u*4+3]=Math.min(1,f.l/f.L*2)*(f.a||1),r[u*3]=f.s*(f.grow?1+f.grow*(1-f.l/f.L):1),r[u*3+1]=f.r,r[u*3+2]=f.q}for(let u of["iP","iC","iS"])e.attributes[u].needsUpdate=!0},e.instanceCount=n,l}var We=n=>document.querySelector(n),kr=location.hash.includes("test"),Gg=()=>innerWidth/innerHeight<.8;function Vg(n){let e=null;window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(e=i.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&n(r.text)})});let t=i=>{try{e&&e.postMessage(i)}catch{}};return{get on(){return!!e},award(i){return e?(t({type:"award",ref:i}),!0):!1},where(i){t({type:"where",place:i})}}}var Hg=(n,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),i="kickademy."+n+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(i)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(i,JSON.stringify(s))}catch{}}]},Jd={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:Wg,cos:qg,abs:aM,min:$d,max:Xg,PI:oM,exp:jg}=Math,lM=(n,e,t)=>n+(e-n)*t,Kg=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Zd=[{pr:Kg?1.6:1.75,sh:Kg?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function Yg({key:n="x",fog:e="#8a4f78",R:t=.115,blobs:i=60}={}){let s="kickademy."+n+".quality",r=0;try{r=kr?0:Math.min(4,Xg(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let a=new tu({canvas:We("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:kr});a.toneMapping=ml,a.shadowMap.enabled=!0,a.shadowMap.type=Zr;let o=new Es;o.fog=new As(e,45,150);let c=new oi(46,1,.1,260),l=new Es,h=new He(new $n(10,24,16),new nn({side:Kt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Fg+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));l.add(h);for(let[w,R]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let T=new He(new gt(2.4,1.1),new Et({color:new ke(14,13,11.5),side:Rt}));T.position.set(w,5.2,R),T.lookAt(0,0,0),l.add(T)}let d=new Is(a);o.environment=d.fromScene(l,.02).texture,d.dispose();let u=Ug(t),f=Og(),m=Bg();o.add(u,f,m);let b=new xi(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let w=b.image.getContext("2d"),R=w.createRadialGradient(32,32,2,32,32,32);R.addColorStop(0,"rgba(5,8,30,.75)"),R.addColorStop(1,"rgba(5,8,30,0)"),w.fillStyle=R,w.fillRect(0,0,64,64),b.needsUpdate=!0}let g=Array.from({length:i},()=>{let w=new He(new gt(1,1).rotateX(-oM/2),new Et({map:b,transparent:!0,depthWrite:!1}));return w.renderOrder=1,w.visible=!1,o.add(w),w}),p={p:new N(0,8,-10),t:new N,f:46,shake:0,snap:!0},v=new N,M=new N,y=new gi,A=new N,E=w=>isFinite(w.x+w.y+w.z),x={r:a,scene:o,cam:c,ball:u,trail:f,sparks:m,C:p,players:[],key:null,get lv(){return r},size(){let w=innerWidth,R=innerHeight,T=Zd[r];a.setPixelRatio($d(devicePixelRatio||1,T.pr)),a.setSize(w,R,!1),c.aspect=w/R,c.updateProjectionMatrix();let k=x.key;k&&k.shadow.mapSize.x!==T.sh&&(k.shadow.mapSize.set(T.sh,T.sh),k.shadow.map&&(k.shadow.map.dispose(),k.shadow.map=null)),x.onsize&&x.onsize(r)},camera(w,R){if(!E(R.p)||!E(R.t)||!isFinite(R.f))return;(!E(p.p)||!E(p.t)||!isFinite(p.f))&&(p.snap=!0);let T=p.snap?1:1-jg(-w*(R.k||4.5));p.p.lerp(R.p,T),p.t.lerp(R.t,T),p.f=p.snap?R.f:lM(p.f,R.f,T),p.snap=!1,p.shake*=jg(-w*7),c.position.copy(p.p),p.shake>.002&&c.position.add(v.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),c.lookAt(p.t),aM(c.fov-p.f)>.01&&(c.fov=p.f,c.updateProjectionMatrix()),c.updateMatrixWorld()},roll(w,R,T){A.copy(u.position),u.position.set(w,R,T);let k=w-A.x,I=T-A.z,F=Math.hypot(k,I);F>1e-5&&F<2&&(M.set(I/F,0,-k/F),y.setFromAxisAngle(M,F/t),u.quaternion.premultiply(y))},shadows(){let w=0,R=(T,k,I,F)=>{let L=g[w];L&&(w++,L.visible=!0,L.position.set(T,.009,k),L.scale.set(F,1,F),L.material.opacity=Xg(0,1-I*1.6))};for(let T of x.players){if(!T.pl.group.visible)continue;let k=T.pl.group.position,I=T.pl.group.rotation.y,F=T.pose;for(let L of[C.L,C.R]){let G=F[L],Y=F[L+2]+.03;R(k.x+G*qg(I)+Y*Wg(I),k.z-G*Wg(I)+Y*qg(I),F[L+1]-.085+F[C.ry],.42)}}for(u.visible&&R(u.position.x,u.position.z,(u.position.y-t)*.35,.42);w<g.length;w++)g[w].visible=!1},detail(w){for(let R of x.players){let T=R.pl.group.position,k=Math.hypot(T.x-c.position.x,T.y-c.position.y,T.z-c.position.z)*c.fov,I=k<520?Zd[r].d:0;R.dw!==I&&(R.dw=I,R.pl.detail(I))}},confetti(w,R,T=130){let k=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];m.emit(0,0,0,T,()=>({x:w+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:R+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:k[Math.random()*6|0]}))},dust(w,R,T,k="#cfd6ff"){m.emit(0,0,0,T,()=>({x:w+(Math.random()-.5)*.25,y:.05,z:R+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:k}))},draw(){a.render(o,c)},run(w,R=()=>!0){let T=0,k=0,I=0,F=L=>{requestAnimationFrame(F);let G=$d(.5,(L-T)/1e3||.016);if(T=L,!document.hidden&&(w($d(.05,G)),x.draw(),k+=G,I++,I>=70||k>1.6)){let Y=k/I;if(k=I=0,Y>.0265&&r<Zd.length-1&&R()){r++;try{localStorage.setItem(s,String(r))}catch{}x.size()}}};requestAnimationFrame(F)}};return addEventListener("resize",()=>x.size()),We("#c").addEventListener("webglcontextlost",w=>{w.preventDefault();let R=document.createElement("div");R.id="load",R.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",R.onclick=()=>location.reload(),document.body.append(R)}),x}var Jg="kc.coach",gu=(()=>{let n=new URLSearchParams(location.search).get("c");try{n!==null?sessionStorage.setItem(Jg,n):n=sessionStorage.getItem(Jg)}catch{}return/^[a-z0-9][a-z0-9-]{1,80}$/.test(n||"")?n:""})(),cM=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n}),$g=null,hM=()=>$g||($g=(async()=>{if(!gu)return null;let n=location.protocol==="file:"?"../coach/":"/game/coach/",[e,t]=await Promise.all([cM(n+gu+".webp"),fetch("/a/"+gu+"/manifest.webmanifest").then(i=>i.ok?i.json():null).catch(()=>null)]);try{await document.fonts.load('400 40px "Lilita One"')}catch{}return e&&{i:e,name:String(t&&t.short_name||"Academy").slice(0,18).toUpperCase()}})()),Zg=["LOOK UP FIRST!","PLAY AS A TEAM!","KEEP GOING!"],Qd={};function uM(n,e,t){let i=e+t;if(Qd[i])return Qd[i];let s=e==="w"?1024:512,r=e==="w"?448:704,a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d"),c=o.createLinearGradient(0,0,s*.6,r);c.addColorStop(0,"#0a1746"),c.addColorStop(1,"#1f5ad8"),o.fillStyle=c,o.fillRect(0,0,s,r);for(let[b,g,p]of[[-.05,.16,"#3f9bff"],[.17,.07,"#ffffff"],[.28,.1,"#e0283c"]]){o.fillStyle=p,o.globalAlpha=.9,o.beginPath();let v=(e==="w"?.02:.25)*s+b*r;o.moveTo(v,r),o.lineTo(v+g*r,r),o.lineTo(v+g*r+r*.55,0),o.lineTo(v+r*.55,0),o.fill()}o.globalAlpha=1;let{i:l}=n,h=e==="w"?r*.97:r*.7,d=h*l.width/l.height;o.save(),o.shadowColor="#000a",o.shadowBlur=18,o.drawImage(l,e==="w"?-d*.06:(s-d)/2,e==="w"?r-h:r*.845-h,d,h),o.restore();let u=(b,g,p,v,M,y,A="center")=>{o.font=`400 ${v}px "Lilita One",Nunito,"Arial Black",sans-serif`,o.textAlign=A,o.textBaseline="middle",o.lineJoin="round",o.lineWidth=v*.18,o.strokeStyle="#081238",o.strokeText(b,g,p,M),o.fillStyle=y,o.fillText(b,g,p,M)},f=Zg[t%Zg.length];if(e==="w"){let b=d*.9,g=s-b-26,p=f.split(" "),v=[p.slice(0,Math.ceil(p.length/2)).join(" "),p.slice(Math.ceil(p.length/2)).join(" ")];u(n.name,b+g/2,r*.17,62,g,"#ffd23f"),u(v[0],b+g/2,r*.46,118,g,"#ffffff"),u(v[1],b+g/2,r*.76,118,g,"#ffffff")}else o.fillStyle="#ffffff",o.fillRect(0,r*.845,s,r*.155),o.fillStyle="#e0283c",o.fillRect(0,r*.845,s,8),o.font='400 58px "Lilita One",Nunito,"Arial Black",sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#0a1746",o.fillText(f,s/2,r*.93,s*.92),u(n.name,s/2,r*.075,64,s*.9,"#ffd23f");o.strokeStyle="#ffffff",o.lineWidth=10,o.strokeRect(5,5,s-10,r-10);let m=new xi(a);return m.colorSpace=zt,m.anisotropy=8,Qd[i]=m}function Qg(n,e=.55){let t=new Xt;return t.name="coach",gu&&hM().then(i=>{if(!i)return;let s=new jt({color:"#1a2340",roughness:.5,metalness:.4});n.forEach(([r,a,o,c,l=.35,h],d)=>{let u=h||(c==="w"?4.2:1.55),f=u*(c==="w"?448/1024:704/512),m=uM(i,c,d),b=new Xt,g=new He(new gt(u,f),new jt({map:m,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:e,color:"#9a9a9a",roughness:.6,envMapIntensity:.2}));g.position.set(0,l+f/2,.05);let p=new He(new rn(u+.08,f+.08,.08),s);if(p.position.set(0,l+f/2,0),p.castShadow=!0,b.add(g,p),l>.02)for(let v of[-1,1]){let M=new He(new Dn(.045,.045,l,8),s);M.position.set(v*u*.36,l/2,0),M.castShadow=!0,b.add(M)}b.position.set(r,0,a),b.rotation.y=o,t.add(b)}),t.userData.done&&t.userData.done()}),t}var{sin:GE,cos:VE,abs:HE,min:WE,max:qE,hypot:XE,atan2:jE,PI:KE,sign:YE,sqrt:JE,exp:$E}=Math;var eb=1.5,tb=2.1;var Dl=[7.4,5.8],ep=[4.2,2.1],tp=3.6;var bu=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),M=0;M<p.length;++M){var y=p.charCodeAt(M);v[M]=y>96?y-97:y>64?y-39:y+4}for(var A=0,M=0;M<p.length;++M)v[A++]=v[M]<60?i[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,A)}function c(p,v,M,y,A,E,x){var w=p.exports.sbrk,R=y+3&-4,T=w(R*A),k=w(E.length),I=new Uint8Array(p.exports.memory.buffer);I.set(E,k);var F=v(T,y,A,k,E.length);if(F==0&&x&&x(T,R,A),M.set(I.subarray(T,T+y*A)),w(T-w(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(M){var y=M.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),M=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(M),A=d.length;A<p;++A)d[A]=f(y);for(var A=p;A<d.length;++A)d[A].object.postMessage({});d.length=p,URL.revokeObjectURL(y)}function b(p,v,M,y,A){for(var E=d[0],x=1;x<d.length;++x)d[x].pending<E.pending&&(E=d[x]);return new Promise(function(w,R){var T=new Uint8Array(M),k=++u;E.pending+=p,E.requests[k]={resolve:w,reject:R},E.object.postMessage({id:k,count:p,size:v,source:T,mode:y,filter:A},[T.buffer])})}function g(p){var v=p.data;self.ready.then(function(M){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(M,M.exports[v.mode],y,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(A){self.postMessage({id:v.id,count:v.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,M,y,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,M,y,r.exports[l[A]])},decodeIndexBuffer:function(p,v,M,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,M,y)},decodeIndexSequence:function(p,v,M,y){c(r,r.exports.meshopt_decodeIndexSequence,p,v,M,y)},decodeGltfBuffer:function(p,v,M,y,A,E){c(r,r.exports[h[A]],p,v,M,y,r.exports[l[E]])},decodeGltfBufferAsync:function(p,v,M,y,A){return d.length>0?b(p,v,M,h[y],l[A]):a.then(function(){var E=new Uint8Array(p*v);return c(r,r.exports[h[y]],E,p,v,M,r.exports[l[A]]),E})}}})();async function nb(n,e){let t=await fetch(n),i=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],h=0;for(;;){let{done:u,value:f}=await c.read();if(u)break;l.push(f),h+=f.length,e(h,i)}s=new Uint8Array(h);let d=0;for(let u of l)s.set(u,d),d+=u.length}else s=new Uint8Array(await t.arrayBuffer());await bu.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function ib(n,e){let i=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);bu.decodeVertexBuffer(i,e.n,24,n.data.subarray(n.base+e.o,n.base+e.o+e.vl)),bu.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,n.data.subarray(n.base+e.o+e.vl,n.base+e.o+e.vl+e.il));let r=new vt,a=new Float32Array(e.n*2),o=new DataView(i.buffer),c=new Int16Array(i.buffer);for(let p=0;p<e.n;p++)a[p*2]=o.getUint16(p*24+12,!0)*e.us,a[p*2+1]=o.getUint16(p*24+14,!0)*e.us;let l=new Li(c,24/2),h=new Li(new Int8Array(i.buffer),24),d=new Li(i,24);r.setAttribute("position",new bi(l,3,0)),r.setAttribute("layer",new bi(l,1,3));let u=new Int8Array(e.n*4),f=new Uint8Array(e.n*4),m=new Uint8Array(e.n*4),b=new Int16Array(e.n*4);for(let p=0;p<e.n;p++)for(let v=0;v<4;v++)b[p*4+v]=c[p*12+v],u[p*4+v]=o.getInt8(p*24+8+v),f[p*4+v]=i[p*24+16+v],m[p*4+v]=i[p*24+20+v];let g=new Li(b,4);return r.setAttribute("position",new bi(g,3,0)),r.setAttribute("layer",new bi(g,1,3)),r.setAttribute("normal",new bi(new Li(u,4),3,0,!0)),r.setAttribute("uv",new tt(a,2)),r.setAttribute("tint",new tt(f,4,!0)),r.setAttribute("amb",new tt(m,4,!0)),r.setIndex(new tt(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new li(new N,e.r/e.sc),r}var sb=n=>{n.data=null};var Pr={value:0},Fl=()=>window.BASE||"";{let n=it;n.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+n.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";n.lights_fragment_begin.includes(e)||console.error("light chunk"),n.lights_fragment_begin=n.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}var op={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0,st1:0,st2:0,st3:0,st4:0,st5:0,st6:0,sfloor:0},fM={pave:"cobble"},dM={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45,st1:.5,st2:.5,st3:.5,st4:.5,st5:.3,st6:.3,sfloor:.16},pM={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},ab={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3,st1:.22,st2:.22,st3:.22,st4:.22,st5:.36,st6:.4},rb=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=Fl()+"t/"+n+".webp?v="+(window.VER||1)});async function lp(n,e,t,i,s){let r=n.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let u=0;u<o.length;u+=4)o[u]=128,o[u+1]=128,o[u+2]=255,o[u+3]=255;let h=(u,f,m,b)=>{c.width=c.height=m,l.setTransform(1,0,0,-1,0,m),l.imageSmoothingQuality="high",l.drawImage(u,0,0,m,m),f.set(l.getImageData(0,0,m,m).data,m*m*4*b)};await Promise.all(n.map(async(u,f)=>{if(!(u in op))return;let m=fM[u]||u,[b,g]=await Promise.all([rb(m),op[u]?rb(m+"_n"):null]);b&&h(b,a,e,f),g&&h(g,o,t,f),s?.()}));let d=(u,f,m)=>{let b=new Kr(u,f,f,r);return b.format=vi,b.type=Zn,m&&(b.colorSpace=zt),b.wrapS=b.wrapT=_n,b.minFilter=ci,b.magFilter=Un,b.generateMipmaps=!0,b.anisotropy=i,b.needsUpdate=!0,b};return c.width=1,{A:d(a,e,!0),N:d(o,t,!1)}}var np="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",ip="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",sp=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,rp=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",it.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",it.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},zl=16,ob=`uniform vec4 wR[${zl}],wC[${zl}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${zl};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;function lb(n){let e=[],t=[];for(let i=0;i<zl;i++)e.push(new dt(0,0,0,1)),t.push(new dt(0,0,0,9));return{y:n,wR:{value:e},wC:{value:t}}}function cb(n,e,t,i,s){for(let r of n){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,h=c[2]-t.z,d=Math.hypot(l,h)+.01,u=mM(.05,c[1]-r.y),f=a/(a+u),m=(l*s.x+h*s.z)/d;return{q:c,dx:l,dz:h,d,t:f,s:(c[3]+c[4]+c[5])/(6+d)*(m>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<zl;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let h=Math.hypot(l.d,a+l.q[1]-r.y),d=t.x+l.dx*l.t,u=t.z+l.dz*l.t,f=Math.min(1,h/3),m=l.q.v??1;if(i&&r.k===c%8){let g=1;for(let p=1;p<9;p++){let v=p/9;if(i.solid(d+(l.q[0]-d)*v,r.y+(l.q[1]-r.y)*v,u+(l.q[2]-u)*v)){g=0;break}}l.q.v=m=m+(g-m)*.5}r.wR.value[c].set(d,u,l.dx/l.d,l.dz/l.d);let b=m*f*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*b,l.q[4]*b,l.q[5]*b,h)}}}var mM=Math.max;function hb(n,e,t,i,s){let r=n.length,a=(b,g)=>n.map(p=>(b[p]??g).toFixed(3)).join(","),o=b=>{let g=new jt({roughness:1,metalness:0});return g.onBeforeCompile=p=>{Object.assign(p.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new dt(i[0],i[1],1/i[2],1/i[3])}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+np).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ip),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${sp}
const int FOR=${n.indexOf("forest")};const int CLI=${n.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(dM,.88)});const float ME[${r}]=float[${r}](${a(pM,0)});const float GL[${r}]=float[${r}](${a(ab,0)});const float NO[${r}]=float[${r}](${n.map(v=>op[v]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${b?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),b&&s.wet&&(Object.assign(p.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),p.fragmentShader=p.fragmentShader.replace("void main() {",ob+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),rp(p)},g.customProgramCacheKey=()=>"city"+b+s.nrm+(s.wet?"w":"")+(s.mk||""),g},c,l=new Promise(b=>c=b),h=new Rs().load(Fl()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());h.colorSpace=zt,h.anisotropy=4;let d=new jt({map:h,alphaTest:.45,side:Rt,roughness:.75});d.onBeforeCompile=b=>{b.uniforms.tm=Pr,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+np).replace("#include <begin_vertex>",`#include <begin_vertex>
${ip}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
`+sp+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),rp(b)},d.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let u=new jt({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Rt}),f=new Rs().load(Fl()+"t/mesh.webp?v="+(window.VER||1));f.wrapS=f.wrapT=_n,f.colorSpace=zt,f.anisotropy=8;let m=new jt({map:f,transparent:!0,depthWrite:!1,roughness:.6});return m.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
`+np).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ip),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
`+sp+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),rp(b)},m.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:d,glass:u,mesh:m,all:[h,f],ready:l}}function ub(n,e,t){let i=n.length,s={sD:{value:new N(...t.sun).normalize()},sC:{value:new ke(t.sunC||"#ffe8c4").multiplyScalar((t.sunI||3.3)/Math.PI*(t.mk||1))}},r="vec3 bN=normalize(normal);vT=tint.rgb*tint.rgb*(amb.rgb*amb.rgb*1.66+tint.a*max(0.,dot(bN,sD))*sC",a=new Et;a.onBeforeCompile=f=>{Object.assign(f.uniforms,{tA:{value:e.A}},s),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec2 vU;flat varying float vL;uniform vec3 sD,sC;const float GL[${i}]=float[${i}](${n.map(m=>(ab[m]??0).toFixed(3)).join(", ")});`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r}+GL[int(layer+.5)]);vU=uv;vL=layer;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
precision mediump sampler2DArray;uniform sampler2DArray tA;varying vec3 vT;varying vec2 vU;flat varying float vL;`).replace("#include <map_fragment>","diffuseColor.rgb=vT*texture(tA,vec3(vU,vL)).rgb;")},a.customProgramCacheKey=()=>"lite"+n.join();let o,c=new Promise(f=>o=f),l=new Rs().load(Fl()+"t/"+(t.leaf||"leaf")+".webp?v="+(window.VER||1),()=>o(),void 0,()=>o());l.colorSpace=zt;let h=new Et({map:l,alphaTest:.45,side:Rt});h.onBeforeCompile=f=>{Object.assign(f.uniforms,s,{tm:Pr}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint;attribute vec4 amb;varying vec3 vT;uniform vec3 sD,sC;uniform float tm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${r.replace("tint.a*max(0.,dot(bN,sD))","(.35+.65*tint.a)*abs(dot(bN,sD))")}+.12*tint.a);`).replace("#include <project_vertex>","vec4 mvPosition=modelMatrix*vec4(transformed,1.);mvPosition.xz+=(sin(tm*1.3+mvPosition.x*.35+mvPosition.z*.27))*.03*vec2(1.,.6);mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;`)},h.customProgramCacheKey=()=>"liteleaf";let d=new Et({color:"#a9d6ea",transparent:!0,opacity:.22,depthWrite:!1}),u=new Rs().load(Fl()+"t/mesh.webp?v="+(window.VER||1));return u.wrapS=u.wrapT=_n,u.colorSpace=zt,{solid:a,ground:a,leaf:h,glass:d,mesh:new Et({map:u,color:"#8a9098",transparent:!0,depthWrite:!1}),all:[l,u],ready:c}}var ap=null;function cp(){if(ap)return ap;let n=256,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=new Float32Array(n*n),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),h=a()*6.283;return[Math.round(Math.cos(h)*l),Math.round(Math.sin(h)*l),a()*6.283,1/(l+1)]});for(let l=0;l<n;l++)for(let h=0;h<n;h++){let d=0;for(let[u,f,m,b]of o)d+=b*Math.sin((u*h+f*l)/n*6.2832+m);s[l*n+h]=d}for(let l=0;l<n;l++)for(let h=0;h<n;h++){let d=(g,p)=>s[(p+n)%n*n+(g+n)%n],u=(d(h-1,l)-d(h+1,l))*2.2,f=(d(h,l-1)-d(h,l+1))*2.2,m=Math.hypot(u,f,1),b=(l*n+h)*4;i.data[b]=u/m*127+128,i.data[b+1]=f/m*127+128,i.data[b+2]=127/m+128,i.data[b+3]=255}t.putImageData(i,0,0);let c=new xi(e);return c.wrapS=c.wrapT=_n,c.anisotropy=8,ap=c,c.keep=1,c}function fb(n,e,t){let i=cp(),s=new jt({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",ob+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:Pr,nm:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new He(new gt(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,n,-100),r}var{sin:a5,cos:o5,abs:l5,min:db,max:pb,hypot:c5,atan2:h5,PI:gM,random:u5,floor:f5}=Math,bM=(n,e,t)=>(t=db(1,pb(0,(t-n)/(e-n))),t*t*(3-2*t));function xM(n){let e=new jt({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:n?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:Pr,nm:{value:cp()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${n?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",n?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(n?1:0),e}function mb(n){let e=new Xt,t=xM(0),i=n.w*n.h,s=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=[];for(let f=0;f<n.h;f++)for(let m=0;m<n.w;m++){let b=f*n.w+m;s[b*3]=n.x0+m*n.s,s[b*3+1]=n.y,s[b*3+2]=n.z0+f*n.s,a[b*3+1]=1;let g=db(m,f,n.w-1-m,n.h-1-f)*n.s;if(r[b]=n.d[b]/20,r[b]>4&&(r[b]=r[b]+(9-r[b])*bM(14,0,g)),m&&f){let p=b-n.w-1,v=b-n.w,M=b-1;pb(n.d[p],n.d[v],n.d[M],n.d[b])>-8&&o.push(p,M,v,v,M,b)}}let c=new vt;c.setAttribute("position",new tt(s,3)),c.setAttribute("normal",new tt(a,3)),c.setAttribute("dep",new tt(r,1)),c.setIndex(o);let l=new He(c,t);l.renderOrder=3,e.add(l);let h=n.x0+(n.w-1)*n.s,d=n.z0+(n.h-1)*n.s,u=2600;for(let[f,m,b,g]of[[h,-u,u,u],[n.x0,-u,h,n.z0],[n.x0,d,h,u],[-u,-u,n.x0,u]]){let p=new gt(b-f,g-m).rotateX(-gM/2).translate((f+b)/2,n.y,(m+g)/2);p.setAttribute("dep",new tt(new Float32Array(4).fill(9),1));let v=new He(p,t);v.renderOrder=3,e.add(v)}return e}window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);var{PI:vM,sin:b5,cos:x5,min:v5,max:y5,abs:_5}=Math,hp=n=>window.BASE+n+"?v="+window.VER,xu=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),yM=new Rs,lo=(n,e=1)=>new Promise(t=>yM.load(hp("t/"+n+".webp"),i=>{e&&(i.colorSpace=zt),i.wrapS=i.wrapT=_n,i.anisotropy=8,t(i)},void 0,()=>t(null)));function Nl(n,e){let t=new N(...n.sun).normalize(),i={m:{value:null},on:{value:0},s:{value:t},off:{value:n.off},hz:{value:new ke().setRGB(...n.hz)},mo:{value:new ke().setRGB(...n.mo||[1,.9,.7])},k:{value:n.k||1}},s=new nn({side:Kt,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${n.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new He(new $n(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(i.m.value=e,i.on.value=1,r):n.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(lo(n.sky||"sky").then(a=>{a&&(Nl.last=a,i.m.value=a,i.on.value=1,r.userData.done?.())}),r)}function gb(n,e){let t=new Es,i=Nl(e,Nl.last);i.scale.setScalar(50),t.add(i);let s=new He(new Mr(60,24).rotateX(-vM/2),new Et({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new Is(n),a=r.fromScene(t,.015,.1,120);return r.dispose(),i.geometry.dispose(),i.material.dispose(),a}function _M(n,e,t="#ffffff"){let i=n.length,s=new $r,r=new gt(.867,1.04).translate(0,.52,0);s.index=r.index;for(let f of["position","uv","normal"])s.setAttribute(f,r.attributes[f]);let a=new Float32Array(i*3),o=new Float32Array(i*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,h=n.slice();for(let f=i-1;f>0;f--){let m=l()*(f+1)|0;[h[f],h[m]]=[h[m],h[f]]}h.forEach((f,m)=>{a.set([f[0],f[1],f[2]],m*3),o.set([l()*24|0,l(),.94+l()*.16,f[3]],m*4)}),s.setAttribute("iP",new On(a,3)),s.setAttribute("iS",new On(o,4)),s.instanceCount=i;let d=new Et({color:t,alphaTest:.42,side:Rt});d.onBeforeCompile=f=>{Object.assign(f.uniforms,{uT:e.time,uH:e.hype}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let u=new He(s,d);return u.frustumCulled=!1,lo("fans").then(f=>{f&&(f.wrapS=f.wrapT=ji,f.anisotropy=4,d.map=f,d.needsUpdate=!0,u.visible=!0)}),u.visible=!1,u.userData.n=i,u}async function vu(n,e,t,i=0){let s=n,[r,a]=await Promise.all([nb(hp(n+".bin")),new Promise((g,p)=>{let v=new Image;v.onload=()=>g(v),v.onerror=p,v.src=hp("t/sun-"+n+".webp")})]),o=!xu&&i<2,c=await(xu?lp(r.lay,384,4,4):lp(r.lay,o?768:512,o?512:256,o?8:4)),l=new gn(a);l.generateMipmaps=!0,l.minFilter=ci,l.needsUpdate=!0;let h=r.marks.lights?[lb(r.marks.wety??0)]:null,d=hb(r.lay,c,l,r.sun,{nrm:!xu&&i<4,leaf:e.leaf,mk:e.mk,wet:h&&h[0]}),u=xu?{...ub(r.lay,c,{leaf:e.leaf,mk:e.mk,sun:e.sun||[0,1,0],sunC:e.col,sunI:e.int}),ground:d.ground}:d,f=new Xt,m=[];await u.ready;for(let g of r.m){let p=u[{detail:"solid",far:"solid"}[g.b]||g.b],v=new He(ib(r,g),p);v.position.set(...g.ce),v.scale.setScalar(g.sc),v.updateMatrix(),v.matrixAutoUpdate=!1,v.receiveShadow=g.b==="ground",(g.b==="glass"||g.b==="mesh")&&(v.renderOrder=g.b==="mesh"?4:5),g.b==="detail"&&m.push(v),f.add(v)}if(sb(r),r.marks.sea)f.add(mb(r.marks.sea));else if(r.marks.water!==void 0){let g=fb(r.marks.water,0);e.wcol&&g.material.color.set(e.wcol),e.wenv&&(g.material.envMapIntensity=e.wenv),f.add(g)}if(r.marks.beam?.length){let g=[],p=[];for(let[y,A,E,x,w,R,T,k,I]of r.marks.beam){let F=[x-y,w-A,R-E],L=Math.hypot(F[0],F[2])||1,G=-F[2]/L,Y=F[0]/L;for(let[V,se,D]of[[G,0,Y],[F[0]/L*.8,0,F[2]/L*.8]]){let B=[y-V*T,A,E-D*T],q=[y+V*T,A,E+D*T],re=[x+V*k,w,R+D*k],Ae=[x-V*k,w,R-D*k],K=[y,A,E],ae=[x,w,R];for(let[be,Ee]of[[[B,K,ae,Ae],[0,I,0,0]],[[K,q,re,ae],[I,0,0,0]]])for(let ye of[0,1,2,0,2,3])g.push(...be[ye]),p.push(Ee[ye],Ee[ye],Ee[ye])}}let v=new vt;v.setAttribute("position",new wt(g,3)),v.setAttribute("color",new wt(p,3));let M=new He(v,new Et({vertexColors:!0,color:e.beam||"#dfeaff",blending:$i,transparent:!0,depthWrite:!1,side:Rt,fog:!1}));M.renderOrder=7,f.add(M)}let b=null;return r.marks.seats?.length&&t&&(b=_M(r.marks.seats,t,e.fan),f.add(b)),{G:f,J:r,sm:l,det:m,fan:b,wet:h&&((g,p)=>cb(h,r.marks.lights,g,null,p)),own:[c.A,c.N,l,...u.all]}}function bb(n,e,t,i,s,r={}){let a={gA:{value:null},gN:{value:null},ln:{value:s},sm:{value:null},rc:{value:new dt(0,0,1,1)},on:{value:0},a:{value:new ke(n.grass[0])},b:{value:new ke(n.grass[1])},sz:{value:new dt(t,i,r.n||9,r.along?1:0)},wet:{value:n.wet||0},fr:{value:n.frost||0},lg:{value:n.lglow||0},sc:{value:n.tex?.34:.52},mv:{value:new qe(...r.at||[0,0])}},o=new jt({roughness:.94,envMapIntensity:.35});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D gA,gN,ln,sm;uniform vec4 rc,sz;uniform vec3 a,b;uniform float on,wet,fr,lg,sc;uniform vec2 mv;vec3 lnG=vec3(0.);float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float sunk=1.;
#define SUNK (sunk*${(e.tmk||1).toFixed(2)})`).replace("#include <map_fragment>",`{float dz=-vViewPosition.z;dz=length(vViewPosition);float q=(sz.w>.5?(vW.x-mv.x)/sz.x:(vW.z-mv.y)/sz.y)*sz.z,e=fwidth(q)*.7+.012,st=smoothstep(-e,e,sin(q*3.14159)*.3183);vec3 g=mix(a,b,st);vec3 t1=texture2D(gA,vW.xz*sc).rgb,t2=texture2D(gA,vW.zx*.17+.3).rgb;float lu=dot(t1,vec3(.35,.55,.1))*1.9+dot(t2,vec3(.35,.55,.1))*1.9;lu=mix(lu,1.,.0);float bl=nn(vW.xz*vec2(70.,24.))*.6+nn(vW.xz*vec2(150.,60.))*.4,fd=smoothstep(26.,3.,dz);g*=mix(1.,.42+lu*${n.tex?".353":"2.1"},on*${n.tex?".95":".55"});g*=1.+(bl-.5)*.75*fd+(nn(vW.xz*.55)-.5)*.16+(nn(vW.xz*3.1)-.5)*.10;float ed=fr*smoothstep(sz.x-3.4,sz.x+1.,abs(vW.x-mv.x)+nn(vW.xz*.9)*2.6)+fr*smoothstep(sz.y-3.4,sz.y+1.,abs(vW.z-mv.y)+nn(vW.xz*.8)*2.6);g=mix(g,vec3(.78,.84,.90),clamp(ed,0.,1.)*.75*(.45+.55*nn(vW.xz*7.)));vec4 L4=texture2D(ln,vec2((vW.x-mv.x)/(2.*(sz.x+3.))+.5,.5-(vW.z-mv.y)/(2.*(sz.y+3.))));g=mix(g,L4.rgb,L4.a*(.90-.22*bl*fd));lnG=L4.rgb*L4.a*lg;diffuseColor.rgb=g;sunk=on>.5&&${e.open?"false":"true"}?texture2D(sm,vec2((vW.x-rc.x)*rc.z,1.-(vW.z-rc.y)*rc.w)).r:1.;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;if(wet>0.){float w=smoothstep(.45,.75,nn(vW.xz*.6)*.7+nn(vW.xz*2.2)*.3)*wet;roughnessFactor=mix(roughnessFactor,.16,w);diffuseColor.rgb*=1.-.35*w;}").replace("#include <normal_fragment_maps>",`if(on>.5){float fd=smoothstep(30.,4.,length(vViewPosition));vec2 n2=(texture2D(gN,vW.xz*sc).xy-.5)*.9*fd;${n.bump?"{vec2 q=vW.xz*1.15;float e=.22,h0=nn(q)*.7+nn(q*2.1)*.3;n2+=vec2(h0-(nn(q+vec2(e,0.))*.7+nn((q+vec2(e,0.))*2.1)*.3),-(h0-(nn(q+vec2(0.,e))*.7+nn((q+vec2(0.,e))*2.1)*.3)))*"+n.bump.toFixed(2)+"*smoothstep(60.,8.,length(vViewPosition));}":""}normal=normalize((viewMatrix*vec4(n2.x,1.,-n2.y,0.)).xyz);}`)},wM(o),o.customProgramCacheKey=()=>"turf"+(e.open||0)+(n.bump||0),Promise.all([lo(n.tex||"grass"),lo((n.tex||"grass")+"_n",0)]).then(([c,l])=>{a.gA.value=c,a.gN.value=l,o.userData.g=1,a.sm.value&&(a.on.value=1)}),o.userData.sun=(c,l)=>{a.sm.value=c,a.rc.value.set(l[0],l[1],1/l[2],1/l[3]),o.userData.g&&(a.on.value=1)},o}var wM=n=>{let e=n.onBeforeCompile;n.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lnG;")}};var xt=on+eb,Mt=$+tb,yu=[{id:"park",name:"Lakeside Ground",bl:.6,ex:1.02,env:.72,grass:["#4f8020","#6d9e2c"],hemi:["#ffe0bc","#54603a",.85],boards:0,pack:"pl_lake",l:{sky:"sky3",sun:[-.12,.42,-.9],off:.283,col:"#ffd49a",int:4.6,hz:[1,.72,.5],mo:[1,.72,.36],fog:"#e8c29a",near:90,far:900,leaf:"leaf",wcol:"#1d5674",wenv:.95}},{id:"city",name:"City Stadium",bl:.5,ex:1.06,env:2,grass:["#377a22","#4d962c"],hemi:["#c8d8ff","#4a7038",.95],night:1,pack:"pl_city",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#f4f7ff",int:3.4,mk:.01,open:1,hz:[.03,.055,.13],mo:[0,0,0],fog:"#20335a",near:90,far:700,leaf:"leaf",gnd:"#3a6a2c",fan:"#e4eaf8",k:1.2}},{id:"winter",name:"Northern Arena",bl:.12,ex:.94,env:.8,grass:["#437f2c","#5a9a38"],hemi:["#dfeaff","#8a9a86",1],snow:1,frost:1,pack:"pl_north",l:{sky:"sky",sun:[.36,.44,-.82],off:.197,col:"#fff0d8",int:3.7,hz:[.7,.83,.96],fog:"#d4e4f4",near:90,far:1300,leaf:"leaf-frost",gnd:"#8a9a90"}},{id:"beach",name:"Crab Beach",ex:.98,bl:.05,env:.55,grass:["#cfa766","#d3ac6c"],tex:"sand",bump:1.6,line:"#2f5fd0",lw:.14,hemi:["#eaf6ff","#c8a870",.62],boards:0,flag:"#e8402a",goal:{color:"#c08a4e",emissiveIntensity:.03},pack:"pl_beach",l:{sky:"sky",sun:[-.42,.78,-.46],off:.379,col:"#fff2d8",int:3,hz:[.62,.82,.95],fog:"#cfe6ee",near:120,far:1200,leaf:"leaf-bay",gnd:"#d8b884"}},{id:"neon",name:"Neon Dome",ex:1.08,bl:.7,env:1.7,grass:["#0d4a1e","#115624"],wet:.8,line:"#46f4ff",lglow:1.6,hemi:["#a8b4ff","#2a4a4a",.8],boards:0,flag:"#ff4ad0",goal:{color:"#ffffff",emissiveIntensity:1.5},night:1,pack:"pl_neon",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#e8e6ff",int:3,mk:.01,open:1,hz:[.06,.035,.15],mo:[0,0,0],fog:"#2a1c5a",near:80,far:620,leaf:"leaf",gnd:"#1a4a3a",fan:"#d8d4f4",k:1.25}},{id:"moon",name:"The Moon",ex:1.05,bl:.15,env:.6,grass:["#70727b","#74767f"],tex:"sand",bump:1.3,hemi:["#8a94b4","#6a6a70",.6],boards:0,flag:"#7b4dff",goal:{color:"#cfd6e0",metalness:.85,roughness:.22,emissiveIntensity:.02},night:1,pack:"pl_moon",l:{sky:"none",sun:[-.5,.52,-.62],off:.606,col:"#ffffff",int:3.4,hz:[.004,.005,.012],mo:[1,1,1],fog:"#05060c",near:300,far:2e3,leaf:"leaf",gnd:"#70727c",stars:1,earth:[.985,.165,.03,.075]}},{id:"academy",name:"Training Centre",ex:1.02,bl:.25,env:.7,grass:["#3a7420","#54922e"],hemi:["#e4f0ff","#54703a",.75],boards:0,pack:"pl_academy",l:{sky:"sky",sun:[-.4,.62,-.66],off:.349,col:"#fff0cc",int:3.5,hz:[.62,.78,.92],fog:"#cfe2ee",near:120,far:1200,leaf:"leaf",gnd:"#5a7a34"}}],up=18.5,fp=28.1;function MM(n="#ffffff",e=.1){let i=up+3,s=fp+3,r=lr(i*2*40,s*2*40,(a,o,c)=>{a.clearRect(0,0,o,c),a.translate(o/2,c/2),a.scale(40,40),a.strokeStyle=a.fillStyle=n,a.lineWidth=e,a.strokeRect(-on,-$,on*2,$*2),a.beginPath(),a.moveTo(-on,0),a.lineTo(on,0),a.stroke(),a.beginPath(),a.arc(0,0,3.8,0,7),a.stroke(),a.beginPath(),a.arc(0,0,.15,0,7),a.fill();for(let l of[-1,1]){let h=(u,f)=>a.strokeRect(-u,l>0?$-f:-$,u*2,f);h(...Dl),h(...ep),a.beginPath(),a.arc(0,l*($-tp),.13,0,7),a.fill(),a.beginPath();let d=l>0?-Math.PI/2:Math.PI/2;a.arc(0,l*($-Dl[1]),2,d-Math.PI/2,d+Math.PI/2),a.stroke();for(let u of[-1,1]){a.beginPath();let f=Math.atan2(-l,-u);a.arc(u*on,l*$,.7,f-Math.PI/4,f+Math.PI/4),a.stroke()}}});return r.anisotropy=8,r}function SM(n,e,t){let i=!1,s=e.l,r={time:{value:0},hype:{value:.1}},a=R=>new jt(R),o=[],c=R=>(n.add(R),o.push(R),R),l=(R,T,k={})=>{let I=new He(R,T);return I.receiveShadow=k.rs!==!1,I.castShadow=!!k.cs,c(I)};n.fog=new As(s.fog,s.near,s.far);let h=c(Nl(s));h.userData.done=()=>{if(i||!t.r)return;let R=gb(t.r,s);w.env=R,n.environment=R.texture};let d=MM(e.line,e.lw),u=bb(e,s,up,fp,d,{n:9});l(new gt(up*2+3,fp*2+3).rotateX(-Math.PI/2),u);let f=l(new gt(260,260).rotateX(-Math.PI/2).translate(0,-.35,0),a({color:e.grass[0],roughness:1,envMapIntensity:.3}),{rs:!1});c(xb());let m=Yd({add:c},(R,T,k)=>(e.goal&&Object.assign(T,{...e.goal,color:new ke(e.goal.color)}),l(R,T,k)));if(e.boards!==0){let R=Kd(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),T=I=>a({map:I,roughness:.42,emissive:"#ffffff",emissiveMap:I,emissiveIntensity:e.night?.45:.16}),k=(I,F,L,G,Y)=>{let V=R.clone();V.repeat.set(Y,1),V.needsUpdate=!0;let se=l(new gt(I,Cr),T(V));se.position.set(F,Cr/2,L),se.rotation.y=G;let D=l(new rn(I,.07,.14),a({color:"#f4f7fb",roughness:.4}));D.position.set(F,Cr+.02,L),D.rotation.y=G};k(Mt*2,xt,0,-Math.PI/2,1.7),k(Mt*2,-xt,0,Math.PI/2,1.7);for(let I of[1,-1])k(xt*2,0,I*Mt,I>0?Math.PI:0,1.15)}{let R=[],T=[];for(let k of[-1,1])for(let I of[-1,1]){let F=new Dn(.018,.018,1.05,6);F.translate(k*on,.525,I*$),R.push(F);let L=new gt(.34,.24);L.translate(.17,.92,0),L.rotateY(I>0?.5:-.5),L.translate(k*on,0,I*$),T.push(L)}l(Bn(R),a({color:"#ffffff",roughness:.5}),{cs:!0}),l(Bn(T),a({color:e.flag||"#ffd23f",roughness:.8,side:Rt}),{cs:!0})}let b=new N,g=new N(...s.sun).normalize(),p=new us(s.col,s.int);p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-19,right:19,top:17,bottom:-17,near:2,far:70}),p.shadow.normalBias=.03,p.shadow.bias=-4e-4,p.shadow.radius=3,c(p),c(p.target),c(new Qs(...e.hemi));let v=null,M=1,y=null;if(t.cam&&(t.cam.far=1400,t.cam.updateProjectionMatrix()),e.snow){let T=new vt,k=new Float32Array(700*3);for(let I=0;I<700;I++)k[I*3]=(Math.random()-.5)*44,k[I*3+1]=Math.random()*14,k[I*3+2]=(Math.random()-.5)*66;T.setAttribute("position",new tt(k,3)),v=c(new qa(T,new nn({transparent:!0,depthWrite:!1,uniforms:{t:r.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),v.frustumCulled=!1}if(s.earth){let[R,T,k,I]=s.earth,F=c(new He(new gt(1,1),new Et({color:"#ffffff",transparent:!0,fog:!1,depthWrite:!1})));F.visible=!1,F.renderOrder=-8,F.frustumCulled=!1,lo("earth").then(G=>{G&&(F.material.map=G,F.material.needsUpdate=!0,F.visible=!0)});let L=new N(R,T,k).normalize().multiplyScalar(900);F.scale.setScalar(900*I*2),F.onBeforeRender=(G,Y,V)=>{F.position.copy(V.position).add(L),F.quaternion.copy(V.quaternion),F.updateMatrixWorld(),F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld)}}let A=vu(e.pack,s,r,t.q||0).then(R=>{if(i){R.G.traverse(T=>T.geometry?.dispose());for(let T of R.own)T.dispose();return}y=R,c(R.G),f.visible=!1,u.userData.sun(R.sm,R.J.sun),w.crowdShare(M),R.J.marks.rail&&x(R.J.marks.rail);for(let T of R.J.marks.glow||[]){let k=new Yr(new _r({map:t.glow,color:T[4]||"#ffffff",blending:$i,depthWrite:!1,fog:!1,opacity:T[5]||1}));k.position.set(T[0],T[1],T[2]),k.scale.setScalar(T[3]),c(k)}}).catch(R=>console.warn("ground",R)),E=null,x=R=>{let T=R.map(V=>new N(...V)),k=new Xa(T),I=k.getLength(),F=a({color:"#d8202c",roughness:.28,metalness:.2,envMapIntensity:1.4,emissive:"#5a0810"}),L=new Et({color:new ke(1.5,1.15,.7)}),G=new cl(1.35,6.4,6,14).rotateX(Math.PI/2),Y=new rn(2.76,.85,6.2);E=[];for(let V=0;V<3;V++){let se=new Xt,D=new He(G,F),B=new He(Y,L);D.scale.y=1.12,B.position.y=.25,se.add(D,B),c(se),E.push(se)}E.step=V=>E.forEach((se,D)=>{let B=((V*9+D*-9.4)%I+I)%I/I;k.getPointAt(B,se.position);let q=k.getTangentAt(B);se.rotation.y=Math.atan2(q.x,q.z),se.position.y+=1.75,se.visible=B>.03&&B<.97}),E.step(0)},w={u:r,nets:m,key:p,near:[],place:e,far:1400,ready:Promise.race([A,new Promise(R=>setTimeout(R,2e4))]),crowdShare(R){if(M=R,y){y.fan&&(y.fan.geometry.instanceCount=Math.round(y.fan.userData.n*R));for(let T of y.det)T.visible=R>.5}},hitNet(R,T,k,I){let F=m.find(L=>L.k===R);F.u.hit.value.set(T,k,R*_i),F.u.amp.value=I,F.u.ht.value=0},update(R,T){r.time.value+=R,Pr.value=r.time.value,E&&E.step(r.time.value+8);for(let k of m)k.u.ht.value+=R;p.target.position.set(T.x*.5,0,T.z),p.position.copy(p.target.position).addScaledVector(g,34),p.target.updateMatrixWorld(),y&&y.wet&&t.cam&&(t.cam.getWorldDirection(b),y.wet(t.cam.position,b))},dispose(){i=!0;for(let R of o)n.remove(R),R.traverse&&R.traverse(T=>{T.geometry&&T.geometry.dispose();let k=T.material;if(k){for(let I of["map","emissiveMap"])k[I]&&k[I]!==t.glow&&k[I].dispose();k.dispose()}}),R.shadow&&R.shadow.map&&R.shadow.map.dispose();if(d.dispose(),y)for(let R of y.own)R.dispose();w.env&&(n.environment===w.env.texture&&(n.environment=t.env||null),w.env.dispose())}};return w}function TM(n){let e=Math.min(44,Math.floor(2040/(Mt*2+3))),t=(xt*2+3)*e,i=(Mt*2+3)*e,s=lr(t,i,r=>{r.save(),r.translate(t/2,i/2),r.scale(e,e);for(let o=0;o<18;o++)r.fillStyle=n.grass[o%2],r.fillRect(-xt-2,-Mt+o*Mt/9,xt*2+4,Mt/9+.02);r.fillStyle=n.grass[1],r.fillRect(-xt-2,-Mt-2,xt*2+4,2),r.fillRect(-xt-2,Mt,xt*2+4,2);let a=Il(9);for(let o=0;o<5200;o++)r.fillStyle=a()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-xt-1.5+a()*(xt*2+3),-Mt-1.5+a()*(Mt*2+3),.03,.1+a()*.1);if(n.snow)for(let o=0;o<500;o++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((a()<.5?-1:1)*(xt-.1+a()*1.4),-Mt+a()*Mt*2,.1+a()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-on,-$,on*2,$*2),r.beginPath(),r.moveTo(-on,0),r.lineTo(on,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let o of[-1,1]){let c=(h,d)=>r.strokeRect(-h,o>0?$-d:-$,h*2,d);c(...Dl),c(...ep),r.beginPath(),r.arc(0,o*($-tp),.12,0,7),r.fill(),r.beginPath();let l=o>0?-Math.PI/2:Math.PI/2;r.arc(0,o*($-Dl[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let h of[-1,1]){r.beginPath();let d=Math.atan2(-o,-h);r.arc(h*on,o*$,.7,d-Math.PI/4,d+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function AM(n,e){let t=Il(21),i=lr(1024,512,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a);let o=8,c=26;for(let l=0;l<o;l++)for(let h=-1;h<r/c+1;h++){let d=h*c+l%2*13,u=l*a/o;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(d,u+54,c,10),t()<.1)continue;let f=t()<.42?n[t()*n.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][t()*8|0],m=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][t()*5|0],b=t()<.24;s.fillStyle=f,s.beginPath(),s.roundRect(d+4,u+27+(b?-3:0),18,36,7),s.fill(),s.strokeStyle=b?m:f,s.lineWidth=5,s.lineCap="round",s.beginPath(),b&&(s.moveTo(d+6,u+32),s.lineTo(d+2,u+12),s.moveTo(d+20,u+32),s.lineTo(d+24,u+12)),s.stroke(),s.fillStyle=m,s.beginPath(),s.arc(d+13,u+19+(b?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][t()*5|0],s.beginPath(),s.arc(d+13,u+16.5+(b?-3:0),7.6,Math.PI,0),s.fill()}});return i.wrapS=i.wrapT=_n,i.anisotropy=4,i}var xb=()=>Qg([[xt-.14,-Mt*.38,-Math.PI/2,"w",.06,6],[xt-.14,Mt*.38,-Math.PI/2,"w",.06,6],[xt-.14,0,-Math.PI/2,"s",.06,2],[xt*.58,Mt-.14,Math.PI,"w",.06,5.6],[xt*.58,-Mt+.14,0,"w",.06,5.6]]);function vb(n,e,t){let i=yu[e]||yu[0];if(i.pack)return SM(n,i,t);t.cam&&(t.cam.far=260,t.cam.updateProjectionMatrix());let s={time:{value:0},hype:{value:.1}},r=D=>new jt(D),a=[],o=D=>(n.add(D),a.push(D),D),c=(D,B,q={})=>{let re=new He(D,B);return re.receiveShadow=q.rs!==!1,re.castShadow=!!q.cs,o(re)};n.fog=new As(i.fog,55,170),o(new He(new $n(150,32,20),new nn({side:Kt,depthWrite:!1,fog:!1,uniforms:{a:{value:new ke(i.top)},b:{value:new ke(i.mid)},c:{value:new ke(i.low)},n:{value:i.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:TM(i),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new gt(xt*2+3,Mt*2+3).rotateX(-Math.PI/2),l),c(new gt(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:i.snow?"#93a5b8":"#39424f",roughness:1})),o(xb());let h=Yd({add:o},c),d=Kd(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),u=D=>r({map:D,roughness:.42,emissive:"#ffffff",emissiveMap:D,emissiveIntensity:i.night?.4:.16}),f=[],m=(D,B,q,re,Ae)=>{let K=d.clone();K.repeat.set(Ae,1),K.needsUpdate=!0;let ae=c(new gt(D,Cr),u(K));ae.position.set(B,Cr/2,q),ae.rotation.y=re;let be=c(new rn(D,.07,.14),r({color:"#f4f7fb",roughness:.4}));return be.position.set(B,Cr+.02,q),be.rotation.y=re,[ae,be]};m(Mt*2,xt,0,-Math.PI/2,1.7),m(Mt*2,-xt,0,Math.PI/2,1.7);for(let D of[1,-1]){let B=m(xt*2,0,D*Mt,D>0?Math.PI:0,1.15);D<0&&f.push(...B)}{let D=[],B=[];for(let q of[-1,1])for(let re of[-1,1]){let Ae=new Dn(.018,.018,1.05,6);Ae.translate(q*on,.525,re*$),D.push(Ae);let K=new gt(.34,.24);K.translate(.17,.92,0),K.rotateY(re>0?.5:-.5),K.translate(q*on,0,re*$),B.push(K)}c(Bn(D),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(Bn(B),r({color:"#ffd23f",roughness:.8,side:Rt}),{cs:!0})}let b=AM(t.colors,i.seat),g=new Jr({map:b,emissive:"#ffffff",emissiveMap:b,emissiveIntensity:i.night?.1:.04});g.onBeforeCompile=D=>{D.uniforms.uT=s.time,D.uniforms.uH=s.hype,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],v=[],M=[],y=[],A=(D,B,q,re,Ae,K,ae)=>{let be=ae*.92,Ee=ae*.62,ye=[];for(let Ue=0;Ue<ae;Ue++){let mt=new gt(D,1.12,Math.ceil(D/3),1),St=mt.attributes.uv,ot=(ae-1-Ue)%8/8;for(let Gt=0;Gt<St.count;Gt++)St.setXY(Gt,St.getX(Gt)*D/21+Ue*.137,ot+St.getY(Gt)/8);mt.translate(0,Ae+Ue*.62+.4,-K-Ue*.92-.3),mt.rotateY(re),mt.translate(B,0,q),v.push(mt);let tn=new rn(D,.12,.92);tn.translate(0,Ae+Ue*.62-.08,-K-Ue*.92-.4),tn.rotateY(re),tn.translate(B,0,q),p.push(tn)}let Ke=new rn(D,1.15,.25);Ke.translate(0,Ae-.45,-K+.05),Ke.rotateY(re),Ke.translate(B,0,q),p.push(Ke);let Bt=new rn(D,Ee+Ae+1.4,.3);return Bt.translate(0,(Ee+Ae+1.4)/2-.5,-K-be-.2),Bt.rotateY(re),Bt.translate(B,0,q),p.push(Bt),[K+be,Ae+Ee]};for(let[D,B,q,re]of[[Mt*2+9,-xt-1.2,0,Math.PI/2],[Mt*2+9,xt+1.2,0,-Math.PI/2],[xt*2+6,0,Mt+2.4,Math.PI]]){let[Ae,K]=A(D,B,q,re,1.75,2,8);if(i.tiers>1&&([Ae,K]=A(D,B,q,re,K+1.7,Ae-1.4,9)),i.roof){let ae=new rn(D+2,.35,8.5);ae.rotateX(.1),ae.translate(0,K+3.6,-Ae+3.2),ae.rotateY(re),ae.translate(B,0,q),M.push(ae);for(let be=-3;be<=3;be++){let Ee=new Dn(.12,.12,4,6);Ee.translate(be*D/6.6,K+1.7,-Ae-.05),Ee.rotateY(re),Ee.translate(B,0,q),y.push(Ee)}}}c(Bn(v),g,{rs:!1}),c(Bn(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})),M.length&&(c(Bn(M),r({color:i.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(Bn(y),r({color:"#8a93b5",roughness:.5,metalness:.5})));{v.length=p.length=0;let[D,B]=A(xt*2+6,0,-Mt-2.4,0,1.75,2,8);i.tiers>1&&A(xt*2+6,0,-Mt-2.4,0,B+1.7,D-1.4,9),f.push(c(Bn(v),g,{rs:!1}),c(Bn(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let E=Il(5),x=[];for(let D of[-1,1])for(let B=0;B<2;B++)for(let q=0;q<46;q++)E()<.9&&x.push([D*(xt+1.6+B*.8),.35+B*.42,-Mt+.8+q*1.2+(E()-.5)*.4,-D*Math.PI/2]);for(let D=0;D<2;D++)for(let B=0;B<32;B++)E()<.92&&x.push([-xt+.9+B*1.12,.35+D*.42,Mt+2.5+D*.8,Math.PI]);let w=[];for(let D=0;D<2;D++){for(let q of[-1,1]){let re=new rn(.8,.35+D*.42,Mt*2+2);re.translate(q*(xt+1.6+D*.8),(.35+D*.42)/2,0),w.push(re)}let B=new rn(xt*2+2,.35+D*.42,.8);B.translate(0,(.35+D*.42)/2,Mt+2.5+D*.8),w.push(B)}c(Bn(w),r({color:i.seat,roughness:.8}));let R=o(Ng(s,240,x)),T=[],k=[];for(let[D,B]of[[xt+13,Mt+10],[-xt-13,Mt+10],[xt+15,-4],[-xt-15,-4]]){let q=i.tiers>1?21:15,re=new Dn(.22,.34,q,10);re.translate(D,q/2,B),T.push(re);let Ae=Math.atan2(-D,-B*.5),K=new rn(5,2.8,.4);K.rotateX(.4),K.rotateY(Ae),K.translate(D,q+1,B),T.push(K);for(let ae=0;ae<6;ae++)for(let be=0;be<3;be++){let Ee=new Mr(.33,12);Ee.translate((ae-2.5)*.8,(be-1)*.84,.22),Ee.rotateX(.4),Ee.rotateY(Ae),Ee.translate(D,q+1,B),k.push(Ee)}if(i.night){let ae=new Yr(new _r({map:t.glow,blending:$i,depthWrite:!1,fog:!1}));ae.position.set(D*.98,q+1,B*.98),ae.scale.setScalar(15),o(ae)}}c(Bn(T),r({color:"#59628a",roughness:.5,metalness:.5})),c(Bn(k),new Et({color:i.night?new ke(4.5,4.4,4.1):new ke("#f2f4f8")}),{rs:!1});let I=null;if(i.snow){let B=new vt,q=new Float32Array(700*3);for(let re=0;re<700;re++)q[re*3]=(E()-.5)*34,q[re*3+1]=E()*14,q[re*3+2]=(E()-.5)*46;B.setAttribute("position",new tt(q,3)),I=o(new qa(B,new nn({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),I.frustumCulled=!1}let F=new us(i.key,i.kp);F.castShadow=!0,F.shadow.mapSize.set(2048,2048),Object.assign(F.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),F.shadow.normalBias=.03,F.shadow.bias=-4e-4,F.shadow.radius=3,o(F),o(F.target),o(new Qs(...i.hemi));let L=new us(i.night?"#8fb0ff":i.mid,.9);L.position.set(-8,6,14),o(L);let G=[];R.traverse(D=>{D.isInstancedMesh&&G.push([D,D.count])});let[Y,V,se]=i.sun;return{u:s,nets:h,key:F,near:f,place:i,crowdShare(D){for(let[B,q]of G)B.count=Math.round(q*D)},hitNet(D,B,q,re){let Ae=h.find(K=>K.k===D);Ae.u.hit.value.set(B,q,D*_i),Ae.u.amp.value=re,Ae.u.ht.value=0},update(D,B){s.time.value+=D;for(let q of h)q.u.ht.value+=D;F.position.set(B.x*.5+Y,V+4,B.z+se),F.target.position.set(B.x*.5,0,B.z),F.target.updateMatrixWorld()},dispose(){for(let D of a)n.remove(D),D.traverse&&D.traverse(B=>{B.geometry&&B.geometry.dispose();let q=B.material;if(q){for(let re of["map","emissiveMap"])q[re]&&q[re]!==t.glow&&q[re].dispose();q.dispose()}}),D.shadow&&D.shadow.map&&D.shadow.map.dispose()}}}var dp=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],yb=null,_u=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},EM=()=>"kickademy.hero."+_u(),_b={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},co=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+_u())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};function pp(n){let e=ho(n),t=co(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in _b.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:_b[e][s])+(a>0?Math.min(2,a):0))}return i}var ho=(n="kian")=>{let e=yb;try{e=localStorage.getItem(EM())||yb}catch{}return dp.some(t=>t.id===e)?e:n};var mp=n=>{let e=ho(n);return dp.find(t=>t.id===e)},Mb=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],wb=()=>"kickademy.spend."+_u(),RM=n=>{let e=co(),t=e&&e.heroes[ho(n)];return t&&t.free>0?+t.free:0};function CM(n,e){let t=co(),i=ho(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!Mb.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(wb())||"[]");r.push([i,n]),localStorage.setItem(wb(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+_u(),JSON.stringify(t))}catch{return!1}return!0}function kM(n,e){let t=co();if(!t)return"";let i=ho(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,a=pp(n),o=RM(n),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${Mb.map(([l,h])=>{let d=+s.skills[l]||0,u=a[l]-d;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${a[l]} of ${r+2}">${Array.from({length:r+2},(f,m)=>`<i class="${m<d?"on":m<d+u?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${d>=r?"disabled":""} aria-label="Add a point to ${h}">${d>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");CM(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=kM(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var Sb=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ui=(n,e,t,i,s,r,a,o,c,l,h={})=>({id:n,name:e,role:t,cost:i,look:{head:s,skin:Sb[r],hair:a,hairColor:o,iris:h.iris||"#4a2c17",girl:c,freckles:h.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),Tb=[Ui("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Ui("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Ui("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Ui("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Ui("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Ui("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Ui("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Ui("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Ui("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Ui("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Ui("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Ui("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var xn=(n,e,t,i,s,r,a,o,c,l,h,d,u={})=>({id:n,name:e,nick:t,role:i,tier:s,power:r,cost:0,look:{head:a,skin:o,hair:c,hairColor:l,iris:u.iris||"#4a2c17",girl:h,freckles:u.freckles,band:u.band,boots:u.boots},sk:{shot:d[0],dribble:d[1],pass:d[2],speed:d[3],save:d[4]}}),PM=[xn("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),xn("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),xn("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),xn("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),xn("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),xn("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),xn("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),xn("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),xn("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),xn("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),xn("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),xn("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),xn("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),xn("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),xn("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),xn("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),xn("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),xn("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),xn("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),xn("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];Tb.push(...PM);var uo=(n,e,t,i,s,r,a,o,c={})=>Ui(n,e,t,0,i,s,r,a,o,t==="Defender"?[1,2,3,3,1]:t==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),LM=[uo("jo","Jo","Defender","max",1,"short","#3a2215",0),uo("bea","Bea","Defender","zuri",3,"tail","#17100c",1),uo("ali","Ali","Defender","kian",2,"side","#17100c",0),uo("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),uo("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),uo("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var Ab=n=>Tb.find(e=>e.id===n)||LM.find(e=>e.id===n);var IM=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],gp=(n,e)=>{let t=IM[(e*5+n*3)%16];return{name:t[0],look:{head:t[1],skin:Sb[t[2]],hair:t[3],hairColor:t[4],girl:t[5]}}};var Eb=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var vp="../sound/",ln=null,Mu=null,Lr=null,Su=null,bs=null,bp=null,fo=new Map,Gl=()=>ln.currentTime,go=Math.random,zM=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},FM=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},Ir=zM("kickademy.voice",!0),yp=!0,_p=!0;function kb(n,e){if(ln!==n){ln=n,Mu=e,Lr=ln.createGain(),Lr.gain.value=0,Lr.connect(Mu),Su=ln.createGain(),Su.gain.value=1.05,Su.connect(Mu),OM(),Vl(),Dr();for(let t of["pointerup","keydown"])addEventListener(t,xo,{passive:!0})}}var Vl=()=>bp=bp||fetch(vp+"voice.json?v=5").then(n=>n.ok?n.json():Promise.reject()).then(n=>bs=n).catch(()=>{bp=null,bs=null}),NM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Pb="floodlights",po=[],en=null,Rb=null,Fs="",Tu=!1,wp=.3,Bl=1,bo=0,Lb=!1,fi="",Ib=(n,e)=>{Pb=n,fi=e?n:"",e&&ln&&Ns&&Ns!==n&&(clearTimeout(bo),Lr&&Lr.gain.setTargetAtTime(0,Gl(),.12),bo=setTimeout(Dr,Tu?900:380))},UM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function OM(){en=new Audio,en.preload="auto",en.src=UM,Rb=ln.createMediaElementSource(en),Rb.connect(Lr),en.addEventListener("ended",()=>{Fs&&(clearTimeout(bo),bo=setTimeout(Dr,fi?60:1800))}),en.play().catch(()=>{})}var xp=()=>yp&&!Lb&&!document.hidden,xo=()=>{xp()&&en&&Fs&&en.paused&&!en.ended&&en.play().catch(()=>{})};async function Dr(){if(!ln||Tu||!xp())return;if(fi&&fi===Ns&&Fs){en.currentTime=0,zr(!0),xo();return}Tu=!0;let n=fi;try{fi?po=[fi]:Ns||(po=[Pb]),po.length||(po=NM.filter(s=>s!==Ns).sort(()=>go()-.5));let e=po[0],t=await fetch(vp+e+".mp3?v=5");if(!t.ok)throw 0;let i=await t.blob();po.shift(),Ns=e,Fs&&URL.revokeObjectURL(Fs),Fs=URL.createObjectURL(new Blob([i],{type:"audio/mpeg"})),en.src=Fs,zr(!0),xo()}catch{clearTimeout(bo),bo=setTimeout(Dr,2e4)}finally{Tu=!1,fi&&fi!==n&&xp()&&Dr()}}var Ns="";function zr(n){Lr&&Lr.gain.setTargetAtTime(yp?wp*Bl:0,Gl(),n?.05:.4)}function Mp(n){wp=n,zr()}function Db(n){yp=n,zr(!0),ln&&(n?Fs&&!en.ended&&!(fi&&fi!==Ns)?xo():Dr():en.pause())}function zb(n){_p=n,zr(!0),n||yo()}function Fb(n){Lb=n,ln&&(n?en.pause():Fs&&!en.ended&&!(fi&&fi!==Ns)?xo():Dr())}document.addEventListener("visibilitychange",()=>{en&&(document.hidden?(en.pause(),yo()):Fs&&!en.ended&&!(fi&&fi!==Ns)?xo():Dr())});function Sp(n){let e=bs&&bs[n];if(!e||!ln)return null;let t=fo.get(e);return t||(t=fetch(vp+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>ln.decodeAudioData(i,s,r))),fo.set(e,t),t.catch(()=>fo.delete(e)),fo.size>90&&fo.delete(fo.keys().next().value)),t}var vo=n=>!!(bs&&bs[n]);var Nb=[],Ol=null,mo=-1,Ul=0,Ub=0;function yo(){if(Ul++,Ol){try{Ol.stop()}catch{}Ol=null}mo=-1,Bl=1,zr()}async function Ob(n,e=2,t=1){if(!Ir||!_p||!ln||document.hidden)return!1;await Vl(),n=[].concat(n);for(let s of n)vo(s)||Nb.push(s);if(n=n.filter(vo),!n.length||mo>=0&&e<=mo&&e<3)return!1;yo();let i=Ul;mo=e;try{for(let s of n){let r=await Sp(s);if(i!==Ul)return!1;if(r&&(Bl=.42,zr(),await new Promise(a=>{let o=ln.createBufferSource(),c=ln.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(Su),o.onended=a,setTimeout(a,r.duration*1e3+400),Ol=o,o.start(),window.__snd&&window.__snd.said.push(s)}),i!==Ul))return!1}}catch{}return i===Ul&&(Ol=null,mo=-1,Bl=1,zr(),Ub=ln?Gl():0),!0}var BM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},wu={};function Cb(n){if(!bs)return null;let e=wu[n];if(!e||!e.length){e=[];for(let i=0;vo((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>go()-.5),e.length>1&&e[0]===wu[n+"!"]&&e.push(e.shift()),wu[n]=e}if(!e.length)return null;let t=e.shift();return wu[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Gn(n,e=[]){let t=BM[n]||[2,1,0];if(!Ir||!ln||!bs){ln&&Vl();return}if(go()>t[1]||t[0]<3&&Gl()-Ub<t[2])return;let i=[Cb(n),...[].concat(e).map(s=>s&&(vo(s)?s:Cb(s)))].filter(Boolean);return Ob(i,t[0])}var Bb=n=>Vl().then(()=>{if(!Ir)return;Object.keys(bs||{}).filter(t=>n.some(i=>t.startsWith("c."+i+".")||t.startsWith(i+"."))).slice(0,70).forEach((t,i)=>setTimeout(()=>Sp(t),i*60))});function GM(n,e,t,i){if(!n)return Gn("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],a=[];return e&&vo("n."+e+".0")&&go()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&go()<.6&&a.push("again"),go()<.45&&a.push("emmagoal"),Gn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function wi(n,e=1,t={}){if(!ln||!_p)return null;await Vl();try{let i=await Sp("x."+n);if(!i)return null;let s=ln.createBufferSource(),r=ln.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||Mu),s.start(Gl()+(t.at||0)),{n:s,g:r}}catch{return null}}var Tp=n=>vo("x."+n);var Gb=()=>Ir;function VM(n){Ir=n,FM("kickademy.voice",n),n||yo()}document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(VM(!Ir),e.textContent="Voices "+(Ir?"on":"off"),e.setAttribute("aria-pressed",Ir))});var HM=()=>({song:Ns,playing:!!en&&!en.paused,time:en?en.currentTime:0,prio:mo,lvl:wp,duck:Bl,map:bs?Object.keys(bs).length:0});location.hash.startsWith("#test")&&(window.__snd={state:HM,say:Ob,call:Gn,goalCall:GM,said:[],get missing(){return[...new Set(Nb)]}});var Ut=null,Mi,_o,ra,Hb=!0,Au,Eu,Ap=!1,Ep="menu",wo=()=>Ut.currentTime;function Rp(){if(!Ut){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Ut=new n}catch{return}Mi=Ut.createGain(),Mi.gain.value=Hb?.8:0;let e=Ut.createDynamicsCompressor();Mi.connect(e),e.connect(Ut.destination),Au=Ut.createBuffer(1,Ut.sampleRate*3,Ut.sampleRate);let t=Au.getChannelData(0),i=0;for(let r=0;r<t.length;r++){let a=Math.random()*2-1;i=.97*i+.03*a,t[r]=a*.35+i*3}let s=Ut.createBufferSource();s.buffer=Au,s.loop=!0,ra=Ut.createBiquadFilter(),ra.type="bandpass",ra.frequency.value=620,ra.Q.value=.6,_o=Ut.createGain(),_o.gain.value=.05,s.connect(ra),ra.connect(_o),_o.connect(Mi),s.start(),Mp(jb[Ep]||.2),kb(Ut,e),wi("crowd",1,{loop:!0,out:Eu=Ut.createGain()}).then(r=>{r&&(Ap=!0,Eu.connect(Mi),Eu.gain.value=.05)})}Ut.state==="suspended"&&Ut.resume().catch(()=>{})}function Cp(n){Hb=n,zb(n),Mi&&Mi.gain.setTargetAtTime(n?.8:0,wo(),.03)}function Wb(n){Fb(n),Ut&&(n?Ut.suspend():Ut.resume()).catch(()=>{})}function qb(n){_o&&(Ap&&Eu.gain.setTargetAtTime(.05+n*.55,wo(),.3),_o.gain.setTargetAtTime((.035+n*.26)*(Ap?.35:1),wo(),.25),ra.frequency.setTargetAtTime(560+n*500,wo(),.3))}function Vn(n,e,t,i=1,s="bandpass",r,a=0){if(!Ut)return;let o=Ut.createBufferSource(),c=Ut.createBiquadFilter(),l=Ut.createGain(),h=wo()+a;o.buffer=Au,c.type=s,c.frequency.setValueAtTime(t,h),r&&c.frequency.exponentialRampToValueAtTime(r,h+n),c.Q.value=i,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.004),l.gain.exponentialRampToValueAtTime(8e-4,h+n),o.connect(c),c.connect(l),l.connect(Mi),o.start(h,Math.random()*2),o.stop(h+n+.02)}function ni(n,e,t,i="sine",s,r=0){if(!Ut)return;let a=Ut.createOscillator(),o=Ut.createGain(),c=wo()+r;a.type=i,a.frequency.setValueAtTime(n,c),s&&a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(t,c+.005),o.gain.exponentialRampToValueAtTime(8e-4,c+e),a.connect(o),o.connect(Mi),a.start(c),a.stop(c+e+.02)}var Xb={step(n){Vn(.045,.035+.05*n,620,.9,"bandpass",300)},clap(){for(let n=0;n<3;n++)for(let e=0;e<5;e++)Vn(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][n]+e*.008)},chant(){for(let n=0;n<3;n++){for(let e of[0,.45,.9,1.125,1.35])wi("claps",.5,{at:n*1.8+e,out:Mi});wi("hey",.55,{at:n*1.8+1.35,out:Mi})}},call(){Math.random()<.22&&wi("pal"+(Math.random()*8|0),.5,{out:Mi})},kick(n=.7){ni(150,.13,.75*n+.2,"sine",48),Vn(.06,.5*n+.15,1900,.8)},pass(){ni(170,.08,.4,"sine",70),Vn(.04,.25,1500)},tap(){ni(190,.05,.13,"sine",110)},bounce(n=4){ni(125,.09,Math.min(.4,n*.06),"sine",60),Vn(.03,Math.min(.2,n*.03),900)},wall(n=8){let e=Math.min(.6,n*.045);ni(92,.16,e,"triangle",58),Vn(.12,e*.7,380,.8)},fence(n=6){let e=Math.min(.35,n*.04);Vn(.5,e,3600,3),Vn(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){ni(830,.7,.4,"triangle"),ni(1370,.5,.22),Vn(.05,.5,2500)},net(){Vn(.42,.5,2600,.7,"bandpass",900)},save(){Vn(.1,.6,700,.8),ni(210,.1,.4,"sine",90)},tackle(){Vn(.22,.32,1200,.6,"bandpass",500)},skill(){Vn(.18,.2,1800,1.2,"bandpass",4200)},dive(){Vn(.25,.2,900,.7,"bandpass",300)},whistle(n=1){for(let e=0;e<n;e++)ni(2350,e===n-1&&n>1?.55:.22,.16,"square",2290,e*.3),ni(2480,e===n-1&&n>1?.55:.22,.12,"square",2410,e*.3)},goal(){let n=Tp("roar");n&&wi("roar",1,{out:Mi}),Vn(2.8,n?.2:.75,760,.5,"bandpass",620),Vn(2.2,n?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Tp("ooh")){wi("ooh",.6,{out:Mi});return}Vn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((n,e)=>ni(n,.28,.22,"triangle",n,.12*e))},lose(){[440,392,330].forEach((n,e)=>ni(n,.35,.16,"triangle",n,.18*e))},ui(){ni(620,.06,.16,"triangle",900)},tick(){ni(1100,.05,.14,"square")}},jb={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function aa(n){n!==Ep&&(Ep=n,Mp(jb[n]||.2))}function kp(n){Db(n)}var Kb=n=>{let e=[392,494,587,784][n];ni(e,.32,.22,"triangle",e,0),ni(e*2,.2,.06,"sine",e*2,0)};var qM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Fe=(n,e,t,i,s,r,a,o,c,l)=>({id:n,name:e,nick:t,role:i,tier:s,power:r,st:{sh:a[0],df:a[1],ps:a[2],sp:a[3]},w:o,f:c,look:l&&{head:l[0],skin:qM[l[1]],hair:l[2],hairColor:l[3],girl:l[4],iris:l[5]||"#4a2c17",boots:l[6]||"#ffffff",freckles:l[7]}}),Pp=[Fe("omar","Omar","Cat Hands","K","r","cat",[8,5,5,4],"Flies to every shot. Kicks the ball away in panic.","tara"),Fe("freya","Freya","Snow Leopard","K","s","cat",[9,6,5,5],"Cold as ice in goal. Doesn\u2019t say much to her defenders.","rex"),Fe("blaze","Blaze","The Octopus","K","l","cat",[10,6,7,6],"Eight arms, or it feels like it. Wants to be the only legend.",""),Fe("gigi","Gigi","Long Throw","K","r","throw",[6,5,9,4],"Throws the ball to the halfway line. Shots can surprise her.","pax",["lina+max*.3",2,"tail","#17100c",1]),Fe("bruno","Bruno","Big Gloves","K","r","sky",[7,7,4,3],"Catches every high ball. Slow to get down.","gus",["max+kofi*.3",3,"short","#120c09",0]),Fe("wren","Wren","Quick Feet","K","r","sweep",[6,8,7,8],"Runs out and helps the defence. Leaves the goal empty.","bea2",["ruby+mika*.5",0,"side","#c98a3a",1,"#3a6ea5"]),Fe("tomo","Tomo","The Student","K","r","cat",[7,5,7,5],"Knows where you\u2019ll shoot. A little small for corners.","hana",["mika",1,"mop","#17130f",0]),Fe("sol","Sol","Sunny","K","s","throw",[8,5,8,5],"Starts attacks with one kick. Laughs, even after a mistake.","lola",["zuri+kian*.4",4,"curly","#5a2a12",0]),Fe("tara","Tara","The Lock","D","r","lock",[3,9,5,6],"Wins the ball back. Then doesn\u2019t know what to do with it.","omar"),Fe("jabari","Jabari","Skyscraper","D","r","sky",[5,8,5,4],"Wins every header. Fast wingers run past him.","dami"),Fe("rex","Rex","Iron","D","s","lock",[4,9,6,7],"Nobody gets past. He doesn\u2019t go forward either.","freya"),Fe("atlas","Atlas","The Wall","D","l","lock",[5,10,7,8],"The best defender anywhere. Wants to be the only legend.",""),Fe("gus","Gus","The Fridge","D","r","sky",[3,10,3,3],"Nobody can move him. He can\u2019t move much either.","bruno",["max",0,"flat","#c98a3a",0,"#3f7d4a"]),Fe("bea2","Birdie","Overlap","D","r","cross",[5,5,7,9],"Attacks like a winger. Forgets to run back.","wren",["ruby+lina*.3",0,"tail","#b0461c",1,"#3f7d4a","#19e0c5",1]),Fe("ike","Ike","Sprinter","D","r","turbo",[3,7,4,10],"Catches every fast winger. His passes go to the parents.","nico",["kofi",5,"short","#0d0a08",0]),Fe("mila","Mila","Calm","D","r","radar",[3,6,9,5],"Passes like a midfielder. Gets pushed around by big strikers.","emi",["lina+kian*.4",1,"side","#3a2215",1]),Fe("dov","Dov","Long Legs","D","r","lock",[4,8,6,5],"Always gets a foot in. Gives away corners.","otis",["kian+max*.6",1,"curly","#17100c",0]),Fe("safi","Safi","The Shadow","D","s","turbo",[4,8,5,9],"Follows one player all day. Hates high balls.","aria",["zuri+lina*.3",5,"puffs","#0d0a08",1]),Fe("kojo","Kojo","Captain","D","s","boss",[5,8,8,5],"Tells everybody where to stand. Two captains will argue.","kenji",["kofi+max*.2",4,"flat","#120c09",0]),Fe("petra","Petra","The Tower","D","r","sky",[6,8,5,4],"Scores from corners. Turns like a bus.","zola",["ruby+max*.35",0,"tail","#f0dca0",1,"#3a86c8"]),Fe("ravi","Ravi","Slide","D","r","lock",[3,8,4,7],"Loves a sliding tackle. Sometimes too much.","sana",["kian+lina*.3",3,"short","#0f0a08",0]),Fe("juno2","Juno","Wing Back","D","s","cross",[5,7,7,8],"Up and down the line all day. Not tall, not strong.","maya",["lina+zuri*.5",3,"curly","#2b150c",1]),Fe("olek","Olek","Ice","D","r","radar",[2,8,8,4],"Never in a hurry. Which is bad against fast teams.","mateo",["max+mika*.3",0,"short","#e8c56a",0,"#5aa7d6"]),Fe("tess","Tess","Bulldozer","D","r","lock",[6,9,3,5],"Tackles, runs, shoots. Never looks up to pass.","ivy",["ruby+zuri*.4",2,"side","#7a4522",1]),Fe("emi","Emi","Radar","M","r","radar",[4,4,9,6],"Finds everybody. Can\u2019t win the ball back.","mila"),Fe("luca","Luca","Banana","M","r","banana",[8,3,7,4],"Bends the ball around walls. Walks when you lose it.","ivy"),Fe("kenji","Kenji","Wizard","M","s","glue",[6,4,8,7],"Three defenders? No problem. Defending? No thanks.","kojo"),Fe("mateo","Mateo","Maestro","M","s","radar",[7,5,9,5],"The game goes at his speed. His speed is slow.","olek"),Fe("nova","Nova","The Brain","M","l","radar",[9,6,10,7],"Sees the pass before you do. Wants to be the only legend.",""),Fe("bo","Bo","Engine","M","r","lock",[4,9,5,7],"Runs for three people. Scores once a year.","dash",["kofi+kian*.5",3,"curly","#17100c",0]),Fe("cleo","Cleo","Captain","M","s","boss",[6,7,8,5],"Everybody plays better with Cleo. Two captains will argue.","zola",["zuri+ruby*.5",3,"tail","#120c09",1]),Fe("hana","Hana","Tick Tock","M","r","radar",[3,6,9,5],"Pass, move, pass, move. Never shoots.","tomo",["mika+ruby*.3",1,"side","#121015",1]),Fe("otis","Otis","Thunder","M","r","rocket",[9,5,4,5],"Shoots from anywhere. Really, anywhere.","dov",["kofi+max*.5",5,"flat","#0d0a08",0,"#4a2c17","#ff5a1f"]),Fe("lola","Lola","Dancer","M","r","glue",[6,3,7,8],"Dances through the middle. Tackles are not for her.","sol",["lina",2,"puffs","#2a1a10",1,"#4a2c17","#ff2e88"]),Fe("nico","Nico","Lightning","W","r","turbo",[6,3,5,10],"Too fast for everybody. Sometimes too fast for the ball.","ike"),Fe("sana","Sana","Glue","W","r","glue",[6,4,6,7],"The ball sticks to her feet. She keeps it a bit too long.","ravi"),Fe("maya","Maya","Hurricane","W","s","turbo",[8,3,6,9],"Goals from the wing. Never comes back to defend.","juno2"),Fe("aria","Aria","Comet","W","l","turbo",[9,4,8,10],"The fastest player there is. Wants to be the only legend.",""),Fe("dash","Dash","Two Lungs","W","r","lock",[4,8,5,8],"Defends like a defender. Shoots like one too.","bo",["kian+mika*.3",1,"mop","#7a4522",0]),Fe("pax","Pax","Post Box","W","r","cross",[4,4,8,7],"Delivers perfect crosses. Needs somebody tall to find.","gigi",["kofi+mika*.4",4,"puffs","#0d0a08",0]),Fe("inez","Inez","Cut Inside","W","r","banana",[8,3,5,7],"Bends it into the far corner. Forgets she has friends.","suri",["lina+ruby*.2",2,"tail","#3a2215",1]),Fe("suri","Suri","Tricks","W","s","glue",[7,3,7,8],"Four step-overs, then a goal. Or five, and no goal.","inez",["zuri+mika*.4",3,"tail","#17100c",1,"#6b4423","#7b4dff"]),Fe("zed","Zed","Zig Zag","W","r","turbo",[5,5,4,9],"Nobody knows where he\u2019s going. Zed doesn\u2019t either.","kip",["max+kofi*.3",4,"short","#ff4a1f",0]),Fe("noor","Noor","Delivery","W","s","cross",[5,6,9,6],"Corners, crosses, free kicks. Not the fastest.","dami",["lina+kian*.2",2,"curly","#120c09",1]),Fe("ziggy","Ziggy","Helper","W","r","lock",[5,7,7,6],"Helps everywhere. The star of nothing.","cleo",["mika+max*.4",0,"curly","#e8c56a",0,"#3a86c8"]),Fe("kaya","Kaya","Rocket Skates","W","r","turbo",[7,2,5,9],"One idea: run and shoot. It\u2019s a good idea.","nova",["ruby+mika*.4",2,"puffs","#0d0a08",1]),Fe("teo","Teo","Left Foot","W","r","cross",[6,4,8,6],"A magic left foot. The right one is for standing.","petra",["kian+max*.2",1,"side","#2a1a10",0]),Fe("fia","Fia","Firefly","W","s","glue",[7,6,6,8],"Small, quick, brave. Loses every header.","luca",["ruby",0,"curly","#b0461c",1,"#3f7d4a","#b6ff2e",1]),Fe("amir2","Arlo","Slalom","W","r","glue",[6,5,5,8],"Runs around players like cones. Runs around friends too.","lola",["kian+kofi*.3",2,"short","#17100c",0]),Fe("ivy","Ivy","Rocket","S","r","rocket",[9,3,4,6],"One touch, one rocket. No second idea.","tess"),Fe("zola","Zola","Cannon","S","s","rocket",[10,3,5,6],"Breaks nets. Doesn\u2019t break into a run very often.","cleo"),Fe("dami","Dami","Skyhook","S","s","sky",[8,4,5,7],"Jumps higher than the bar. Needs good crosses.","noor"),Fe("leon","Leon","The King","S","l","rocket",[10,4,7,9],"A king in front of goal. Wants to be the only legend.",""),Fe("kip","Kip","Fox","S","r","turbo",[8,2,4,9],"Waits, waits, runs, scores. Doesn\u2019t help.","zed",["mika+kian*.6",1,"mop","#b0461c",0,"#3f7d4a","#ffe600",1]),Fe("mags","Mags","Target","S","r","sky",[8,5,6,3],"Strong, tall, hard to move. Hard to move forward too.","teo",["ruby+max*.5",1,"side","#3a2215",1]),Fe("ezra","Ezra","Press","S","r","lock",[6,8,5,8],"Defends from the front. Would rather tackle than score.","fia",["kofi+lina*.2",3,"curly","#17100c",0]),Fe("pilar","Pilar","Second Pass","S","r","radar",[7,4,9,5],"Makes goals for others. Too kind in front of goal.","kaya",["lina+max*.2",2,"tail","#2a1a10",1]),Fe("rocco","Rocco","Overhead","S","s","sky",[9,3,4,6],"Only likes beautiful goals. Misses the easy ones.","pax",["max+kian*.3",2,"short","#1b120c",0,"#3f7d4a"]),Fe("nia","Nia","Magnet","S","r","glue",[7,4,7,7],"Two defenders follow her everywhere. A friend is free!","suri",["zuri",4,"puffs","#120c09",1]),Fe("thor","Torben","Hammer","S","r","rocket",[9,4,3,5],"Hits it hard. Very hard. Where? Good question.","otis",["max+mika*.2",0,"flat","#f0dca0",0,"#5aa7d6"])],Ru=n=>Pp.find(e=>e.id===n),Lp={mateo:"theo2",leon:"leo9"},Yb=new Set(["omar","freya","blaze","tara","jabari","rex","atlas","emi","luca","kenji","mateo","nova","nico","sana","maya","aria","ivy","zola","dami","leon"]);var Cu=null;function XM(n){if(Cu)return Cu;let e=new Es,t=(s,r,a,o,c,l,h)=>{let d=new He(new gt(s,r),new Et({color:new ke(l).multiplyScalar(h),side:Rt}));d.position.set(a,o,c),d.lookAt(0,1,0),e.add(d)};e.add(new He(new $n(12,16,12),new Et({color:"#5a4630",side:Kt}))),t(9,1.2,0,4.6,-3,"#ffd9a0",7),t(9,1.2,0,4.6,4,"#ffe6c4",9),t(1.2,5,-7,3,2,"#ffcf90",4),t(1.2,5,7,3,2,"#ffcf90",4),t(14,14,0,-2.5,0,"#a8682e",.8);let i=new Is(n);return Cu=i.fromScene(e,.03).texture,i.dispose(),Cu}function Jb(n,{r:e,q:t=0}){let i=new Xt,s={time:{value:0},hype:{value:0}};n.add(i),n.environment=XM(e),n.fog=new As("#241a14",30,90);let r=new us("#ffe9cc",2.3);r.position.set(2.2,5.5,4.5),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-3,near:1,far:14}),r.shadow.bias=-4e-4,r.shadow.normalBias=.02;let a=new us("#ffc27a",1.5);a.position.set(-3,4,-4),i.add(r,r.target,a,new Qs("#fff0dc","#b0763a",.9));let o=new He(new gt(12,9).rotateX(-Math.PI/2),new hl({color:"#2a1204",opacity:.34}));o.position.y=.008,o.receiveShadow=!0,o.renderOrder=1,i.add(o);let c=!1,l=null,h=()=>{l.G.traverse(u=>u.geometry&&u.geometry.dispose());for(let u of l.own)u.dispose()},d=vu("dd_room",{leaf:"leaf"},s,t).then(u=>{if(l=u,c)return h();i.add(u.G)}).catch(u=>console.warn("room",u));return{u:s,key:r,near:[],nets:[],ready:d,hitNet(){},update(u){s.time.value+=u},dispose(){c=!0,n.remove(i),o.geometry.dispose(),r.shadow.map&&r.shadow.map.dispose(),l&&h()}}}var $b={a:["The gap",["space","shoot"]],b:["Traffic jam",["crowd","shoot"]],c:["The giant",["giant","shoot"]],d:["Long shot",["far","shoot"]],e:["Down the wing",["wing","cross"]],f:["Corner kick",["corner"]],g:["Win it back",["steal","crowd","shoot"]],h:["Counter attack",["d-cross","space","rush"]],i:["Stop him!",["d-run","save"]],j:["Here comes Tank",["d-tank","save"]],k:["Chip the keeper",["steal","chip"]],l:["Free kick",["free"]],m:["Two shadows",["decoy","shoot"]],n:["Last 20 seconds",["crowd","giant","shoot"],"clock"],o:["One on one",["space","rush"]],p:["Hold the lead",["d-run","d-cross","save"]],q:["Read the pass",["d-pass","space","shoot"]],r:["The dancer",["d-dance","save"]],s:["It\u2019s a trap!",["trap","shoot"]],t:["Side to side",["crowd","wing","cross"]],u:["Three saves",["save","save","save"]],v:["Team goal",["space","crowd","giant","shoot"]],w:["Turn it around",["d-tank","far","shoot"]],x:["The beautiful one",["steal","corner"]],y:["Storm at the back",["d-pass","d-tank","save"]],z:["Everything",["d-dance","space","decoy","shoot"]]};var cr=[{id:"pals",name:"Park Pals",place:0,kit:{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},path:"abicfdogeB",boss:{name:"Sleepy Sid",tip:"He wakes up late. Shoot at the corners!",q:{r:.34,v:2.4,reach:.8,nap:1}}},{id:"bees",name:"Busy Bees",place:1,kit:{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"hoops",ink:"#151515",outline:"#ffffff"},path:"kgbjlqmhnB",boss:{name:"Buzz",tip:"He never stands still. Wait until he is on one side.",q:{r:.16,v:2.4,reach:.8,sway:2.1}}},{id:"wall",name:"The Wall",place:0,kit:{a:"#7a8496",b:"#ffffff",shorts:"#39424f",socks:"#7a8496",style:"plain"},path:"tmucxdrlvB",boss:{name:"Octo",tip:"His arms are very long. Shoot low!",q:{r:.16,v:3,reach:1.45,low:.42}}},{id:"bears",name:"Snow Bears",place:2,kit:{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},rule:"snow",path:"hjfwapkbnB",boss:{name:"Big Berg",tip:"He fills the goal. Can he get down?",q:{r:.2,v:2.8,reach:1.35,low:.36,size:1.62}}},{id:"foxes",name:"Sly Foxes",place:3,kit:{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},path:"sqmitoylgB",boss:{name:"Copy Cat",tip:"He follows your finger. Trick him!",q:{r:.1,v:3.1,reach:.95,follow:1}}},{id:"cats",name:"Night Cats",place:1,kit:{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},rule:"memo",path:"brseuchdvB",boss:{name:"The Flea",tip:"Small and quick. Can he jump?",q:{r:.08,v:4.2,reach:.85,high:.34,size:.72}}},{id:"giants",name:"Thunder Giants",place:0,kit:{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"bolt"},rule:"big",path:"cjwfymnktB",boss:{name:"Rumble",tip:"He runs out at you. Shoot high over him!",q:{r:.14,v:3.3,reach:1.25,high:.4,size:1.4,out:3.2}}},{id:"crabs",name:"Beach Crabs",place:3,kit:{a:"#ff5d73",b:"#ffe9c9",shorts:"#ffe9c9",socks:"#ff5d73",style:"sash"},rule:"ball",path:"exilqgposB",boss:{name:"Captain Claw",tip:"He walks sideways, fast. Wait for it!",q:{r:.12,v:3.4,reach:1,sway:3}}},{id:"robots",name:"The Robots",place:4,kit:{a:"#19c2d8",b:"#10163a",shorts:"#10163a",socks:"#19c2d8",style:"bolt"},rule:"clock",path:"nqumtydhvB",boss:{name:"KX-9",tip:"He copies you, and he is fast. Change your mind late!",q:{r:.06,v:3.8,reach:1.05,follow:1.7}}},{id:"moon",name:"Moon United",place:5,kit:{a:"#f4f7fb",b:"#7b4dff",shorts:"#7b4dff",socks:"#f4f7fb",style:"sash",ink:"#2b1160",outline:"#ffffff"},rule:"moon",path:"kxcwfplszB",boss:{name:"The Comet",tip:"Low, high, wait. You know it all now.",q:{r:.08,v:3.7,reach:1.15,mix:1}}}],Mo=cr.length*10;function Fr(n){let e=Math.floor((n-1)/10),t=(n-1)%10,i=cr[e],s=i.path[t],r=Math.min(1,(n-1)/85),a=new Set(i.rule&&t!==0||i.rule==="snow"||i.rule==="moon"?[i.rule]:[]);if(s==="B")return{n,w:e,i:t,k:r,boss:i.boss,title:i.boss.name,steps:[["space","crowd","giant","decoy","trap"][e%5],"shoot","shoot","shoot"],tw:a,gk:i.boss.q,mir:e%2};let o=$b[s];return o[2]&&a.add(o[2]),{n,w:e,i:t,k:r,title:o[0],steps:o[1],tw:a,gk:ku(r),mir:n*7%3===0}}var ku=n=>({r:.3-.18*n,v:1.7+2*n,reach:.72+.36*n,sway:1+.7*n});function Ip(n){let e=0;for(let c of n)e=e*31+c.charCodeAt(0)>>>0;let t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=t()*cr.length|0,s="bcdefghjkmnopqrstvwxz",r=$b[s[t()*s.length|0]],a=["memo","big","ball","clock","moon"],o=new Set([a[t()*a.length|0]]);return cr[i].rule==="snow"&&o.add("snow"),r[2]&&o.add(r[2]),{n:0,day:n,w:i,i:0,k:.45,title:r[0],steps:r[1],tw:o,gk:ku(.5),mir:t()<.5}}var Zb={snow:"Snow!",memo:"Remember the cards!",big:"Everybody is huge!",ball:"Giant ball!",clock:"Be quick!",moon:"No gravity!"};var Dp={space:"So much space!",crowd:"So many players!",giant:"He is HUGE!",far:"The goal is open!",wing:"Get past him!",cross:"Who gets the cross?",corner:"Corner! Who jumps?",steal:"They have the ball!",decoy:"I have two shadows!",trap:"Look behind them!","d-run":"Stop the runner!","d-tank":"Here comes Tank!","d-cross":"High ball!","d-pass":"He wants to pass!","d-dance":"He is dancing!"},zp={shoot:"Swipe to shoot!",chip:"Over the keeper! Swipe!",free:"Swipe around the wall!",rush:"Swipe past the keeper!",save:"Swipe to the ring!",meet:"Tap when the rings meet!"};Ib("derbyday");var Ce=Xb,{ss:xs,sat:Nr,mix:Pt,angle:jl}=Wd,{sin:vn,cos:Gp,abs:Hn,min:Dt,max:fn,PI:un,hypot:Gi,atan2:di,exp:Os}=Math,[Ne,Ur]=Hg("dreamgoal",{v:1,sound:!0,music:!0,goals:0,best:0,lv:{},own:{},packs:0,open:0,gift:{d:"",n:0},day:{d:"",st:0},seen:{}}),Vp="",zu=Vg(n=>{Vp=n;let e=We("#board");e&&(e.textContent=n)}),ha=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},ct=Yg({key:"dream",blobs:40}),{scene:Ri,ball:ux,trail:Vu,sparks:Hp,C:It,cam:Us}=ct,ns=n=>n[Math.random()*n.length|0],Fu=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}return n},jM={fast:'<path d="M28 3 9 27h12l-4 18 20-25H25z"/>',pass:'<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="8"/><path d="M24 1v10M24 37v10M1 24h10M37 24h10" stroke="currentColor" stroke-width="5"/>',strong:'<path d="M8 40c-3-8-2-19 2-27l3-7c1-3 7-3 8 0l1 5c0 3-3 4-6 4l-1 8c4-5 11-6 16-3 7 3 10 9 9 16-9 8-22 9-32 4z"/>',trick:'<path d="M9 41c0-9 6-10 13-13s12-5 12-11-5-8-10-8-9 3-10 8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="37" r="7"/>',head:'<circle cx="24" cy="31" r="12"/><circle cx="33" cy="10" r="7"/><path d="M8 16V5M3 10l5-6 5 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',flip:'<path d="M40 27a16 16 0 1 1-6-14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="m27 15 14 2-1-15z"/><circle cx="24" cy="26" r="6"/>',fake:'<path d="M5 20h9l14-11v30L14 28H5z"/><path d="M34 17c4 4 4 10 0 14M39 11c8 7 8 19 0 26" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',shot:'<path d="M30 3c9 1 14 6 15 15L31 32l-15-15zM13 20l-9 3 8 6M28 35l-3 9-6-8" /><path d="m13 31-8 12 12-8z"/>'},Ao=n=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">${jM[n]}</svg>`,Wn={fast:{n:"Fast",c:"#ffd21f",i:"#3b2500"},pass:{n:"Pass",c:"#35c9ff",i:"#062a4a"},strong:{n:"Strong",c:"#ff7a3d",i:"#3d0f00"},shot:{n:"Shot",c:"#ff4f9a",i:"#40001f"},trick:{n:"Trick",c:"#b6ff2e",i:"#173800"},head:{n:"Header",c:"#a98bff",i:"#1d0a4d"},flip:{n:"Flip",c:"#4ff0c0",i:"#00382a"},fake:{n:"Fake",c:"#ffffff",i:"#1b2250"}},KM={turbo:"fast",radar:"pass",cross:"pass",lock:"strong",sky:"head",rocket:"shot",glue:"trick",banana:"flip",boss:"fake"},YM={rocco:"flip",fia:"flip",nia:"fake",kenji:"fake",gus:"strong",mags:"strong",ziggy:"fake"},Hu=n=>YM[n.id]||KM[n.power],fx=n=>window.__pk&&window.__pk[n.replace(/^\.\.?\//,"").split("?")[0]]||n,Wu=n=>fx(Yb.has(n)?`../stadium-league/cards/${Lp[n]||n}.webp?v=2`:`cards/${n}.webp?v=2`),JM=n=>n.look||Ab(Lp[n.id]||n.id).look,ko=Pp.filter(n=>n.role!=="K"),Qb=n=>ko.filter(e=>Hu(e)===n),Hl=null,is=n=>{if(!(!Ne.sound||!Gb()||kr))try{Hl&&Hl.pause(),Hl=new Audio(fx("v/"+n+".mp3")),Hl.volume=1,Hl.play().catch(()=>{})}catch{}},qn=[],j,Ye,ii=[],fe=[],hn,st="load",$t=0,pi=1,dn=1,ua=null,Ql=0,da=[],$e=null,ss=[],Fp=0,ts=null,fr=null,zn=null,pt=null,Nu=Eb[0],cn,Oe=null,Br=3,Gs=!1,ws=1,Jl=1,Bi=null;function Eo(n,e,t,i,s=1){let r={pl:new mu({...n,...e,band:n.hair==="tail"?e.b:null,number:t,name:i,scale:s}),pose:ms(),b:ms(),x:0,z:0,yaw:0,sp:0,v:0,tx:null,ph:Math.random(),act:null,at:0,ry:0,roll:0,on:!0,sc:s,seed:Math.random()*9,smile:.2};return Ri.add(r.pl.group),qn.push(r),r}var Ei=(n,e,t,i=6)=>{n.jk=!0,n.act=null,n.lock=!1,n.look=null,n.spin=0,n.tx=e,n.tz=t,n.sp=i},ve=(n,e,t,i=5)=>(n.jk=!1,n.tx=e,n.tz=t,n.sp=i,()=>n.tx===null),$M=n=>{n.tx=null},he=(n,e,t={})=>{n.jk=!1,n.act={k:e,...t},n.at=0},An=(n,e,t,i)=>{n.x=e,n.z=t,n.tx=null,n.v=0,n.act=null,n.ry=n.roll=0,n.jk=!1,n.on=!0,n.look=null,i!==void 0&&(n.yaw=i)},J={own:null,x:0,y:bt,z:0,f:null,fx:0},yt=(n,e,t,i=0,s={})=>(J.own=null,J.v=null,J.f={x0:J.x,y0:J.y,z0:J.z,to:e,T:t*(i>1?1+(ws-1)*.4:1),h:i*ws,t:0,...s},()=>!J.f),Uu=n=>{let e=.52+(n.v>1?.12*vn(n.ph*un*4):0);return[n.x+vn(n.yaw)*e-Gp(n.yaw)*.13,bt,n.z+Gp(n.yaw)*e+vn(n.yaw)*.13]};function ZM(n,e){if(!n.on){n.pl.group.visible=!1;return}n.pl.group.visible=!0;let t=0,i=1;if(n.jk&&!n.act){let l=0,h=0,d=0;n.tx!==null&&(l=n.tx-n.x,h=n.tz-n.z,d=Gi(l,h));let u=d<.07?0:Dt(n.sp,.9+d*2.6),f=Dt(d,u*e),m=u>5.2;d>.001&&(n.x+=l/d*f,n.z+=h/d*f),n.v+=(u-n.v)*(1-Os(-e*9));let b=m?di(l,h):di(J.x-n.x,J.z-n.z);if(n.yaw+=jl(n.yaw,b)*(1-Os(-e*9)),d>.001){let g=di(l,h)-n.yaw;t=vn(g),i=Gp(g)}}else if(n.tx!==null){let l=n.tx-n.x,h=n.tz-n.z,d=Gi(l,h),u=n.sp*e;d<=fn(.06,u)?(n.x=n.tx,n.z=n.tz,n.tx=null):(n.x+=l/d*u,n.z+=h/d*u,n.yaw+=jl(n.yaw,di(l,h))*(1-Os(-e*11))),n.v+=(n.sp-n.v)*(1-Os(-e*9))}else{n.v+=(0-n.v)*(1-Os(-e*10));let l=n.look||(n.act?null:J);l&&!n.lock&&(n.yaw+=jl(n.yaw,di(l.x-n.x,l.z-n.z))*(1-Os(-e*7)))}n.ph=(n.ph+Fd(fn(n.v,.01))*e*(n.v>.3?1:0))%1;let s=n.b;n.v>.5?(zd(s,Dt(n.v,9.6),t,i,n.ph,{}),n.jk&&n.v<5.2&&(s[C.py]-=.07,s[C.cpitch]+=.14,s[C.AL+1]=fn(s[C.AL+1],.55),s[C.AR+1]=fn(s[C.AR+1],.55))):Ds(s,$t+n.seed,n.seed,n.gk?.8:n.jk?.75:.12);let r=0,a=0,o=n.act;if(o){n.at+=e;let l=n.at;if(o.k==="strike"){let h=ms();h.set(s),Ud(h,{style:o.style||"laces",foot:-1,pow:o.pow??1,dir:o.dir||0,bx:-.14,bz:.46,h:o.h||.2},l),kl(s,s,h,Nr(l*9)*(1-xs(.62,.85,l))),l>.9&&(n.act=null)}else if(o.k==="cheer")Hd(s,o.how||"jump",l,n.seed);else if(o.k==="dive")Od(s,{dir:o.dir,high:o.high},l);else if(o.k==="fall"){let h=xs(.02,.3,l);a=(o.back?-1.42:1.42)*h,r=.13*h+(o.up||0)*4*Nr(l/.6)*(1-Nr(l/.6)),s[C.AL]=Pt(s[C.AL],2.3,h),s[C.AR]=Pt(s[C.AR],2,h),s[C.AL+1]=.8,s[C.AR+1]=.8,l<.6&&(s[C.L+2]+=.3*vn(l*22),s[C.R+2]-=.3*vn(l*22))}else if(o.k==="fly"){let h=Nr(l/o.T);n.x=Pt(o.x0,o.x1,h),n.z=Pt(o.z0,o.z1,h),r=.13+o.h*4*h*(1-h),a=-1.45-(1-h)*h*2,n.spin=o.spin*un*2*h,s[C.AL]=2.6,s[C.AR]=2.4,s[C.AL+1]=1.2,s[C.AR+1]=1.2,s[C.L+2]+=.35*vn(l*20)*(1-h),s[C.R+2]-=.35*vn(l*20)*(1-h)}else if(o.k==="charge")s[C.cpitch]+=.5,s[C.AL]=.9,s[C.AR]=.4,s[C.AL+3]=s[C.AR+3]=1.9,s[C.cyaw]+=.5;else if(o.k==="arms")s[C.AL+1]=1.25+.12*vn($t*4+n.seed),s[C.AR+1]=1.25-.12*vn($t*4+n.seed),s[C.py]-=.08;else if(o.k==="proud")s[C.AL]=s[C.AR]=.15,s[C.AL+1]=s[C.AR+1]=.75,s[C.AL+3]=s[C.AR+3]=1.7,s[C.L]=.24,s[C.R]=-.24,s[C.py]-=.03,s[C.hpitch]-=.1;else if(o.k==="slide")Bd(s,{foot:1},Dt(l,.5));else if(o.k==="step")Vd(s,l%.42,(l/.42|0)%2?1:-1);else if(o.k==="header"){let h=Nr(l/o.T);r=4*o.h*h*(1-h),s[C.cpitch]+=Pt(-.5,.75,xs(.42,.62,h))*(1-xs(.8,1,h)),s[C.hpitch]+=Pt(-.2,.4,xs(.42,.6,h)),s[C.AL+1]=s[C.AR+1]=1.1,s[C.L+2]-=.22,s[C.R+2]-=.3,h>=1&&(n.act=null)}else if(o.k==="bike"){let h=Nr(l/o.T);r=Pt(0,.95,xs(0,.45,h))*(1-xs(.62,1,h))+.13*xs(.7,1,h),a=-1.62*xs(.05,.5,h),s[C.AL+1]=s[C.AR+1]=1.35;let d=xs(.3,.52,h)*(1-xs(.7,.95,h));s[C.R+1]+=.55*d,s[C.R+2]+=.5*d,s[C.L+1]+=.28,s[C.L+2]+=.25-.3*d}else o.k==="tired"?(s[C.cpitch]+=.45+.08*vn($t*9),s[C.hpitch]+=.25,s[C.AL+1]=.5+.2*vn($t*9),s[C.AR+1]=.5-.2*vn($t*9)):o.k==="call"?(s[C.AR]=2.75+.25*vn($t*9+n.seed),s[C.AR+1]=.25):o.k==="stumble"?(Gd(s,l),l>.75&&(n.act=null)):o.k==="oops"&&(s[C.AL]=s[C.AR]=2.2,s[C.AL+1]=s[C.AR+1]=.55,s[C.AL+3]=s[C.AR+3]=2,s[C.hpitch]+=.25)}(!o||o.k!=="fly")&&(n.spin=0),s[C.ry]=r,s[C.rpitch]=a,kl(n.pose,n.pose,s,1-Os(-e*(o&&(o.k==="strike"||o.k==="dive"||o.k==="fly")?45:24))),QM(n,n.pose,n.x,n.z,n.yaw+(n.spin||0)),n.pl.face(0,e);let c=n.pl.mat.userData.u;c.smile.value+=(n.smile-c.smile.value)*Dt(1,e*6)}var QM=(n,e,t,i,s)=>{n.pl.set(e,t,i,s)};function eS(n){if(J.own){let[t,i,s]=Uu(J.own),r=1-Os(-n*28);J.x=Pt(J.x,t,r),J.y=Pt(J.y,i,r),J.z=Pt(J.z,s,r)}else if(J.f){let t=J.f;t.t+=n;let i=Nr(t.t/t.T),s=t.to,r=typeof s=="function"?s():s;J.x=Pt(t.x0,r[0],i)+(t.bend||0)*4*i*(1-i),J.z=Pt(t.z0,r[2],i),J.y=Pt(t.y0,r[1],i)+t.h*4*i*(1-i),i>=1&&(J.f=null,t.then&&t.then())}else J.v&&(J.x+=J.v[0]*n,J.y+=J.v[1]*n,J.z+=J.v[2]*n,J.v[1]-=9.8/ws*n,J.y<bt&&(J.y=bt,J.v[1]=Hn(J.v[1])*.5,J.v[0]*=.7,J.v[2]*=.7));ct.roll(J.x,J.y+bt*(Jl-1),J.z);let e=J.f&&J.f.hot;Vu.push(J.x,J.y,J.z,e?1:J.f?.35:0)}var Xn=null;function tS(){let n=lr(128,256,o=>{o.fillStyle="#fff";for(let c=0;c<2;c++){o.beginPath();let l=20+c*128;o.moveTo(64,l),o.lineTo(118,l+62),o.lineTo(118,l+96),o.lineTo(64,l+38),o.lineTo(10,l+96),o.lineTo(10,l+62),o.fill()}});n.wrapS=n.wrapT=_n;let e=(o,c,l)=>{let h=new He(new gt(o,c).rotateX(-un/2),l);return h.rotation.y=un,h.position.y=.022,h.renderOrder=2,h.visible=!1,Ri.add(h),h},t=(o,c={})=>new Et({color:o,transparent:!0,depthWrite:!1,fog:!1,...c}),i=e(2.6,8,t("#b6ff2e",{map:n,opacity:.85}));n.repeat.set(1,3);let s=e(2.9,8.4,t("#b6ff2e",{opacity:.22}));s.position.y=.016;let r=new He(new ja(2.1,2.45,48).rotateX(-un/2),t("#ff4a3d",{opacity:.9}));r.position.y=.02,r.visible=!1,r.renderOrder=2,Ri.add(r);let a=Object.keys(Wn).reduce((o,c)=>{let l=new He(new ja(.52,.72,36).rotateX(-un/2),t(Wn[c].c));l.position.y=.024,l.renderOrder=3,l.visible=!1,Ri.add(l);let h=new He(new Dn(.62,.62,2.5,28,1,!0),t(Wn[c].c,{opacity:.2,side:Rt,blending:$i}));return h.position.y=1.25,l.add(h),o[c]=l,o},{});Xn={lane:i,base:s,ring:r,spots:a,arrow:n}}var ec=()=>{for(let n of[Xn.lane,Xn.base,Xn.ring,...Object.values(Xn.spots)])n.visible=!1},nS={head:"max+kofi*.3",skin:"#a36a40",hair:"flat",hairColor:"#17100c",girl:0},Kl={space:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.7],[5.3,.4],[8.4,1.6],[-3.1,2.3],[1,4.7],[4.3,4.5],[7.9,4.2]],trap:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.5],[5.3,-1.4],[8.4,.6],[-3.1,2.3],[-2.2,8.4],[1.2,5],[-5.4,6.4]],crowd:[[3.4,-5],[-3.6,-6],[-1.5,2.5],[.6,2],[2.1,3.4],[-.3,4.5],[-4.4,11],[-1.7,11.7],[2.7,11.5],[6.8,10.9]],giant:[[4.6,-6.5],[-3.4,-7],[-3.8,-3.6],[6,-3],[5.4,1.6],[8,.4],[-2.9,8.3],[-.4,3.6],[2.8,6.7],[6.2,5.7]],far:[[5,-6.5],[-3.6,-7.5],[-3.9,-3.4],[3.6,.9],[6.6,2.1],[8.6,0],[-4.9,5.5],[-2.6,5.2],[2.5,5.3],[5.3,5.3]],wing:[[-4,-5],[-8,-6],[1.6,-3.6],[-2.9,1.2],[-6.4,2.4],[-9.5,.8],[.5,3.1],[-6.6,7.2],[-3.4,6.2],[-10,6.8]],decoy:[[4.4,-5],[-3.4,-6],[-.9,4.2],[.9,5],[4.6,1.8],[-4,-2.4],[-3.6,8],[.1,9.2],[3.7,8.2],[7.4,7.6]],steal:[[3.2,-1.5],[-3.4,-2],[-.2,3.6],[2.9,5.4],[-3.3,6],[6.2,4.4],[-4.1,10.6],[-1,11.4],[3,11],[7,10.4]],cross:[[2,-20],[-4,-22],[3.6,-8.1],[.2,-9.6],[-3.8,-9.4],[7.2,-8.2],[8.6,-4.6],[-1.9,-3.4],[1.7,-3.9],[-4.2,-5.4]],shut:[[3,-15],[-3,-16],[-3.4,-14],[4,-13.6],[6.4,-12],[8,-13],[-4.6,-6.6],[5.6,-9.4],[4,-6],[6.6,-7]]},Ot={cx:0,m:1,z:0,d:1,step:"space"},le=n=>Ot.cx+Ot.m*n,Ro=n=>fn(-7.2,Dt(15,n)),Wp=(n,e,t=8.6)=>Kl[n].forEach(([i,s],r)=>Ei(fe[r],n==="cross"||n==="shut"?i:Ro(le(i)),Dt($-3.2,e+s),t)),iS=(n,e,t=0)=>fe.filter(i=>i.on).sort((i,s)=>Gi(i.x-n,i.z-e)-Gi(s.x-n,s.z-e))[t],dx=(...n)=>{Xn.keep=n},Yl=(n,e,t=0)=>{for(let i of[Xn.lane,Xn.base])i.position.x=n,i.position.z=e,i.rotation.y=un+t;dx(Xn.lane,Xn.base)},ur=(n,e)=>{Xn.ring.position.set(n,.02,e),dx(Xn.ring)},Do=(n=70)=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},px=(n,e)=>{ct.dust(n,e,26,"#fff1b8"),Hp.emit(0,0,0,26,()=>({x:n,y:1.1,z:e,vx:(Math.random()-.5)*7,vy:Math.random()*5,vz:(Math.random()-.5)*7,g:5,d:1.5,l:.7,s:.16,c:ns(["#ffd23f","#ff7a3d","#fff"])}))};function*Ou(n,e,t){n.jk=!1,n.act={k:"charge"},n.at=0,n.lock=!1,n.tx=e.x,n.tz=e.z-t*.85,n.sp=6.6,yield()=>n.tx===null,pi=.16,dn=1,It.shake=.55,Ce.tackle(),Ce.kick(1),Do(),he(e,"fly",{x0:e.x,z0:e.z,x1:e.x+(Ot.m>0?5.4:-4.6),z1:e.z+t*4.2,h:2.8*ws,T:1.05*(1+(ws-1)*.5),spin:2}),px(e.x,e.z),Ct("BAM!"),yield .1,n.act=null}var Or={space:{win:{fast:3,pass:2},help:[-2.2,1,6.4],sign(n){Yl(le(-2.2),n+6.9)},play:{*fast(n,e){yield*vs(n,le(-2.3),e+.9),$e={k:"run",a:n},Ce.skill(),Gn("skill"),n.smile=1,ve(n,le(-2.2),e+8.2,n.gold?11.6:10.4),n.hot=!0,ve(fe[6],le(-2.9),e+5.5,5.6),ve(fe[8],le(1.4),e+8,6.4);let t=$t;yield()=>n.z>e+2.6||$t-t>1.5,ve(fe[7],le(-.7),e+5.9,8.2),yield()=>n.z>e+4.6||$t-t>2,he(fe[7],"slide"),Ce.tackle(),ct.dust(fe[7].x,fe[7].z,14),he(fe[6],"stumble"),yield()=>n.tx===null,n.hot=!1,he(fe[6],"fall"),Ce.win()},*pass(n,e){yield*vs(n,le(-.8),e-.2),ve(j,le(-2.3),e+8,9.6),j.hot=!0,$e={k:"run",a:j},yield*Oi(n,"pass"),yield yt(null,()=>[j.x,bt,j.z+.7],1.05,0,{hot:!0}),j.hot=!1,En(j),he(fe[6],"fall"),Ce.win()}}},crowd:{win:{trick:3,pass:2},help:[.1,1.4,6.1],sign(n){ur(le(.2),n+3.2)},play:{*pass(n,e){yield*vs(n,le(-1.5),e-.2),ve(j,le(.4),e+7.8,9),$e={k:"high",z:e+4.6},Ei(fe[2],le(-1.8),e+1.3,4),Ei(fe[3],le(-.2),e+1,4),yield .3,yield*Oi(n,"curl",.2),Gn("cross");let t=yt(null,()=>[j.x-.1,bt,j.z+.7],1.15,3,{hot:!0,bend:-.5});yield .5;for(let i=2;i<6;i++)he(fe[i],"oops");n.lock=!1,Ei(fe[7],le(-.6),e+10.4,4),yield t,En(j),Ce.win(),n.smile=1,he(n,"cheer",{how:"pump"})},*trick(n,e){yield*vs(n,le(-1.2),e+.4),$e={k:"high",z:e+3.8,low:1},Ce.skill(),Gn("skill"),n.smile=1;let t=[[-.4,1.5,2],[1.5,2.7,3],[.9,4.1,4],[-1.1,5,5],[-.2,7.4,0]];for(let[i,s,r]of t)ve(n,le(i),e+s,n.gold?8.6:7.4),yield()=>n.tx===null,r&&(he(fe[r],r%2?"fall":"stumble",{back:r===3}),Ce.pass(),ct.dust(fe[r].x,fe[r].z,9));he(fe[4],"fall"),Ce.win(),Ct("OL\xC9!")}}},giant:{win:{trick:3,strong:2},help:[-.4,1.6,5.6],sign(n){ur(le(-.4),n+3.6)},play:{*strong(n,e){let t=fe[7];yield*vs(n,le(-.7),e+.6),$e={k:"low",z:e},Ei(fe[8],le(3.4),e+6.4,4),yield*Ou(n,t,1),he(fe[8],"oops"),ve(n,le(-.4),e+6.4,6),yield 1,ct.dust(t.x,t.z,20),It.shake=.25,Ce.tackle(),yield()=>n.tx===null,n.smile=1},*trick(n,e){let t=fe[7];yield*vs(n,le(-.6),e+.9),$e={k:"low",z:e},he(n,"step"),yield .8,n.act=null,pi=.3,Ce.skill();let i=yt(null,[t.x,bt,e+6],.62,0,{hot:!0});he(t,"oops"),ve(n,le(1.2),e+3.8,9),yield()=>n.tx===null,Ct("NUTMEG!"),ve(n,le(-.4),e+5.6,9),yield i,he(t,"fall",{back:!0,up:.3}),It.shake=.3,Ce.tackle(),ct.dust(t.x,t.z,24),yield()=>n.tx===null,En(n),ve(n,le(-.4),e+6.6,6),yield()=>n.tx===null,n.smile=1}}},far:{win:{shot:3},help:[-.1,1,6.4],sign(n){Yl(le(-.1),n+5.6)},play:{*shot(n,e){yield*vs(n,le(-.3),e+1),$e={k:"behind",a:n},Ei(fe[7],le(-1.5),e+5,5),Ei(fe[8],le(1.6),e+5,5),yield .42,n.yaw=0,yield*Oi(n,"laces",0),Gn("shot"),It.shake=.3,he(fe[7],"slide");let t=yt(null,[1.3,1.5,$-.9],.62,.4,{hot:!0});yield .3,he(Ye,"dive",{dir:Ye.x<1.3?-.9:.9,high:.7}),Ye.tx=1.1,Ye.tz=$-.6,Ye.sp=4,yield t,Po(),It.shake=.3,Gn("save"),n.lock=!1,ve(j,-.2,$-9.5,8.5),yield yt(null,()=>[j.x,bt,j.z+.7],.95,1.9),En(j),yield .2,Ye.act=null}}},wing:{win:{trick:3,fast:2},help:[2.6,1,5],cx:6.6,flat:1,sign(n){Yl(le(2.6),n+6.2)},play:{*fast(n,e){yield*vs(n,le(1.4),e+.6),$e={k:"run",a:n},Ce.skill(),n.hot=!0,n.smile=1,ve(fe[6],le(2),e+3.4,7),ve(n,le(3.4),$-4.8,10.8),yield()=>n.z>e+2.6,he(fe[6],"slide"),ct.dust(fe[6].x,fe[6].z,12),Ce.tackle(),Wp("cross",$),he(fe[6],"fall"),yield()=>n.tx===null,n.hot=!1},*trick(n,e){yield*vs(n,le(.6),e+1),$e={k:"low",z:e},he(n,"step"),yield 1.05,n.act=null,ve(n,le(-.7),e+2.2,7),he(fe[6],"stumble"),yield()=>n.tx===null,Ce.skill(),Ct("BYE BYE!"),ve(n,le(2.4),e+4.4,8.6),he(fe[6],"fall"),yield()=>n.tx===null,$e={k:"run",a:n},Wp("cross",$),he(fe[6],"fall"),ve(n,le(3.4),$-4.8,9.6),yield()=>n.tx===null}}},decoy:{win:{fake:3,strong:2},help:[.1,2.4,4.6],sign(n){ur(le(0),n+4.6)},play:{*fake(n,e){n.jk=!1,n.lock=!1,$e={k:"high",z:e+4},he(n,"call"),Gn("skill"),yield .2,n.act=null,ve(n,le(6.4),e+4.4,9),yield .25;for(let[t,i]of[[fe[2],.8],[fe[3],1.7]])ve(t,le(6.4)-Ot.m*i,e+4.6-i*.5,7.6);Ct("LOOK HERE!"),yield .7,yield*ex(e+6),he(fe[2],"oops"),he(fe[3],"oops"),n.smile=1,he(n,"cheer",{how:"jump"})},*strong(n,e){n.lock=!1,$e={k:"low",z:e+1},ve(n,le(-.2),e+3.5,8),yield()=>n.tx===null,It.shake=.45,Ce.tackle(),Do(),px(n.x,n.z+.4),Ct("BUMP!"),he(fe[2],"fly",{x0:fe[2].x,z0:fe[2].z,x1:le(-4),z1:e+6,h:1.5*ws,T:.8,spin:1}),he(fe[3],"fly",{x0:fe[3].x,z0:fe[3].z,x1:le(4.4),z1:e+6.6,h:1.5*ws,T:.8,spin:-1}),he(n,"proud"),yield .3,yield*ex(e+6.2)}}},trap:{win:{fake:3,pass:2},help:[4.6,1,6],sign(n){ur(le(-2.2),n+8.2)},play:{*fake(n,e){n.lock=!1,$e={k:"high",z:e+4},he(n,"call"),yield .2,n.act=null,ve(n,le(-6),e+6.4,9),yield .3,ve(fe[7],le(-5.4),e+7.6,7),ve(fe[9],le(-6.4),e+7.2,6),Ct("LOOK HERE!"),yield .55,j.hot=!0,ve(j,le(-1.6),e+8,10),yield*Oi(pt,"pass"),yield yt(null,()=>[j.x,bt,j.z+.7],.95,0,{hot:!0}),j.hot=!1,En(j),he(fe[7],"oops"),Ce.win()},*pass(n,e){yield*vs(n,le(-.8),e-.3),ve(j,le(5.2),e+6.6,9),$e={k:"high",z:e+3.6},yield .3,yield*Oi(n,"curl",-.4),Gn("cross"),yield yt(null,()=>[j.x-.1,bt,j.z+.7],1.15,2.6,{hot:!0}),En(j),he(fe[7],"oops"),he(fe[8],"stumble"),Ce.win()}}},steal:{win:{fast:3,strong:2},help:[-.2,2.4,3.6],theirs:2,sign(n){ur(le(-.2),n+3.6)},play:{*fast(n,e){n.lock=!1,$e={k:"low",z:e+.4};let t=fe[2];n.hot=!0,ve(n,t.x-.2,t.z-1.9,11),yield()=>n.tx===null,n.hot=!1,he(n,"slide"),Ce.tackle(),It.shake=.3,ct.dust(t.x,t.z,18),yield .16,yt(null,[le(.8),bt,e+1.2],.4),he(t,"fall"),Ct("MINE!"),yield .55,n.act=null,ve(n,le(.8),e+1.1,6),yield()=>n.tx===null,En(n),Ce.win()},*strong(n,e){n.lock=!1,$e={k:"low",z:e+.4};let t=fe[2];J.own=null,yield*Ou(n,t,1),J.own=n,pt=n,yield .5,n.smile=1,Ce.win()}}}},sS={head:[[.7,1.62,-4.7],"header"],flip:[[-.2,1.42,-5.6],"bike"],shot:[[-1.2,.62,-8.4],"volley"]};for(let n of["cross","corner"])Or[n]={win:{flip:3,head:2,shot:2},abs:1,help:[.4,2.6,-5],sign(){ur(.2,$-5)},play:{head:Np,flip:Np,shot:Np}};function*Np(n,e,t){let[[i,s,r],a]=sS[t],o=pt,c=1.55,l=$+r;n.lock=!1,ve(n,i-.1,l-(t==="flip"?-.3:.35),6.5),$e={k:"meet"},o.lock=!0,o.yaw=di(i-o.x,l-o.z),yield*Oi(o,"curl",.3),Gn("cross");let h=yt(null,[i,s,l],c,2.3,{hot:!0}),d=J.f,u=!1;is("meet"),Wl=null;let f=a==="header"?.34:a==="bike"?.46:.24;for(_s={x:i,y:s,z:l,u:0},We("#tap").hidden=!1,We("#tell").textContent=zp.meet,We("#tell").hidden=!1;J.f===d;){let v=d.T-d.t;_s.u=d.t/d.T,dn=v<.75?Pt(.24,.42,Oe.k):1,!u&&v<=f&&(u=!0,n.lock=!0,n.yaw=a==="bike"?un:0,he(n,a==="volley"?"strike":a,a==="header"?{T:.7,h:.5*Dt(ws,1.6)}:a==="bike"?{T:.95}:{style:"volley"})),Wl===null&&$l&&(Wl=v),yield .001}$l=!1,_s=null,We("#tap").hidden=We("#tell").hidden=!0,dn=1,It.shake=.25,Ce.kick(1);let m=Wl===null?9:Wl,b=m<.13?2:m<.34?1:0,g=Math.random()<.5?-1:1;if(Bi=n,!b)return yt(null,[g*2.6,4.2,$+3],.6,.4,{hot:!0}),Ct(m>8?"TAP!":"TOO EARLY!","bad"),yield .5,he(n,"oops"),Po(),yield .5,!1;b===2&&(Gs=!0,Ct("PERFECT!"));let p=[g*(b===2?2.1:1.35),t==="head"?.5:1.5];return yield*Xp(p,{T:.42,sure:b===2})}function*Oi(n,e,t){n.lock=!0,t!==void 0&&e!=="laces"&&(n.yaw=t),he(n,"strike",{style:e,pow:e==="pass"?.5:.9,h:.2}),yield e==="pass"?.16:.24,Ce.kick(e==="pass"?.4:.9),n.lock=!1}var En=n=>{J.own=n,J.f=J.v=null,pt=n,n.lock=!1},Po=()=>{Ce.save?Ce.save():Ce.ooh()};function*ex(n){let e=pt;ve(j,le(.3),n,7),e.lock=!0,e.yaw=di(j.x-e.x,j.z-e.z),yield*Oi(e,"pass"),yield yt(null,()=>[j.x,bt,j.z+.7],.7,0,{hot:!0}),En(j),Ce.win(),yield()=>j.tx===null}function*vs(n,e,t){ec();let i=pt;if(i===n){ve(n,e,t,7),yield()=>n.tx===null;return}i.lock=!0,i.yaw=di(e-i.x,t-i.z),ve(n,e,t,7),he(i,"strike",{style:"pass",pow:.5}),yield .16,Ce.pass(),yield yt(null,()=>{let s=Uu(n);return[s[0],bt,s[2]]},.42),i.lock=!1,J.own=n,pt=n,yield()=>n.tx===null}var Lo={"d-run":{win:{fast:3,strong:2},who:0,sign(n){Yl(le(0),n-5.6,un)},play:{*fast(n,e){let t=fe[0];n.lock=!1,$e={k:"run",a:n,back:1},n.hot=!0,ve(t,le(0),e-6,6.2),ve(n,le(.7),e-5,11.5),yield()=>n.tx===null,he(n,"slide"),Ce.tackle(),It.shake=.35,ct.dust(t.x,t.z,20),n.hot=!1,yield .12,he(t,"fall"),Ct("GOT IT!"),yield*So(n)},*strong(n,e){let t=fe[0];$e={k:"low",z:e-3.4},ve(t,le(0),e-2.6,5),n.lock=!1,ve(n,le(0),e-5,7),yield()=>t.tx===null,yield*Ou(n,t,1),yield .4,yield*So(n)}}},"d-tank":{win:{trick:3,strong:2},who:7,sign(n){ur(le(0),n)},play:{*strong(n,e){let t=fe[7];$e={k:"low",z:e-3.4},ve(t,le(0),e-1.6,4),yield*Ou(n,t,1),yield .5,yield*So(n)},*trick(n,e){let t=fe[7];n.lock=!1,$e={k:"low",z:e-3},ve(n,le(.4),e-1.7,8),yield()=>n.tx===null,pi=.35,Ce.skill(),yt(null,[le(1.4),bt,e-1.9],.28),ve(n,le(1.5),e-2.2,7),Ct("THANK YOU!"),yield .3,he(t,"oops"),yield .35,he(t,"fall"),It.shake=.3,Ce.tackle(),ct.dust(t.x,t.z,20),yield*So(n)}}},"d-cross":{win:{head:3,fast:2},who:1,box:1,sign(n){ur(.2,-$+5.2)},play:{*head(n){let e=fe[1],t=[.2,1.9,-$+5.2];$e={k:"box"},n.lock=!1,ve(n,.2,-$+4.9,7),ve(fe[0],.5,-$+6.2,5),e.lock=!0,e.yaw=-1.6,yield*Oi(e,"curl");let i=yt(null,t,1.35,2.2,{hot:!0});yield .9,n.lock=!0,n.yaw=0,he(n,"header",{T:.8,h:.75*Dt(ws,1.6)}),dn=.5,yield i,dn=1,Ce.kick(1),It.shake=.3,Ct("BOING!"),he(fe[0],"stumble"),ve(j,-.5,-6,9),yield yt(null,()=>[j.x,bt,j.z+.7],1.3,3,{hot:!0}),En(j),Ce.win()},*fast(n){let e=fe[1];$e={k:"box"},n.lock=!1,n.hot=!0,e.lock=!0,e.yaw=-1.6,ve(n,3.4,-$+5.4,10.5),yield*Oi(e,"curl"),yt(null,[3.4,.7,-$+5.4],.75,.8),yield .75,n.hot=!1,Ce.kick(.9),he(n,"strike",{style:"laces"}),ve(j,-.5,-6,9),yield yt(null,()=>[j.x,bt,j.z+.7],1.2,2.6,{hot:!0}),En(j),Ce.win()}}},"d-pass":{win:{pass:3,fast:2},who:2,sign(n){Yl(le(1.6),n-3.6,un-.5*Ot.m)},play:{*pass(n,e){yield*tx(n,e,8)},*fast(n,e){n.hot=!0,yield*tx(n,e,11),n.hot=!1}}},"d-dance":{win:{trick:3,fast:2},who:0,sign(n){ur(le(0),n)},play:{*trick(n,e){let t=fe[0];n.lock=!1,$e={k:"low",z:e-3.2},ve(n,le(-.2),e-1.7,7),yield()=>n.tx===null,he(t,"step"),he(n,"step"),yield .95,t.act=null,n.act=null,pi=.35,Ce.skill(),yt(null,[le(-1.3),bt,e-2],.25),ve(n,le(-1.3),e-2.3,7),yield .3,he(t,"fall"),Ct("MY DANCE!"),yield*So(n)},*fast(n,e){let t=fe[0];n.lock=!1,n.hot=!0,$e={k:"low",z:e-3.2},ve(n,le(.2),e-1,11),he(t,"step"),yield()=>n.tx===null,n.hot=!1,he(n,"poke"),he(n,"slide"),Ce.tackle(),It.shake=.3,yield .12,he(t,"fall"),Ct("GOT IT!"),yield*So(n)}}}};function*tx(n,e,t){let i=fe[2],s=fe[0];n.lock=!1,$e={k:"low",z:e-4},ve(n,le(1.9),e-3.6,t),i.lock=!0,i.yaw=di(s.x-i.x,s.z-i.z),yield .15,yield*Oi(i,"pass"),yield yt(null,()=>[n.x,bt,n.z-.3],.55),Ce.pass(),Ct("I KNEW IT!"),he(s,"oops"),he(i,"oops"),En(n),yield .5,Ce.win()}function*So(n){yield .25,n.act=null,J.own=null,yt(null,()=>[n.x+.2,bt,n.z+.6],.35),yield .35,En(n),n.smile=1,Ce.win(),yield .3}function*rS(n,e,t){let i=Ot.d,s=!fe.includes(pt),r=i>0?iS(le(0),t+3):pt;if(n.lock=!1,i>0&&s&&!Or[Ot.step].abs&&(yield*vs(n,le(-.9),t+.4)),$e={k:"oops",a:n},e==="fast"?(n.smile=1,ve(n,i>0?r.x:le(5),i>0?r.z-1:t-6,10.5),yield()=>n.tx===null,i>0?(It.shake=.35,Ce.tackle(),ct.dust(n.x,n.z,16),he(n,"fall",{back:!0,up:.5}),J.own=null,J.v=[-2,3.5,-1.5]):he(n,"stumble")):e==="pass"?(n.yaw=i>0?0:un,i>0&&(yield*Oi(n,"pass"),yield yt(null,()=>[r.x,bt,r.z-.6],.45),J.own=r),he(n,"oops")):e==="strong"?(n.act={k:"tired"},n.at=0,n.tx=i>0?le(-1.4):le(1.6),n.tz=t+(i>0?2.6:-2),n.sp=2.4,yield .8,i>0?(ve(r,n.x+.3,n.z+.9,7),yield()=>r.tx===null,Ce.tackle(),J.own=r):he(n,"fall")):e==="shot"?(n.lock=!0,n.yaw=0,he(n,"strike",{style:"laces"}),yield .24,Ce.kick(1),i>0&&J.own===n?yt(null,[5,17,$+22],1.5,2,{hot:!0}):n.spin=0,yield .35,he(n,"oops")):e==="trick"?(he(n,"step"),yield .9,he(n,"fall"),Ce.tackle(),ct.dust(n.x,n.z,12),J.own===n&&(J.own=null,J.v=[1.5,1,2])):e==="head"?(ve(n,n.x,n.z+i*1.6,7),yield .22,he(n,"header",{T:.6,h:.5}),yield .55,he(n,"fall"),ct.dust(n.x,n.z,16),Ce.tackle(),J.own===n&&(J.own=null,J.v=[-1,1.5,1])):e==="flip"?(n.lock=!0,he(n,"bike",{T:.95}),yield .7,It.shake=.35,Ce.tackle(),ct.dust(n.x,n.z,20),J.own===n&&(J.own=null,J.v=[0,2,-2])):(he(n,"call"),yield .5,n.act=null,ve(n,le(6),t+i*3,8),yield .5,he(n,"oops")),i<0&&pt.on&&fe.includes(pt)){let a=pt;J.own=a,ve(a,le(-1.6),t-5,8),yield .7,he(a,"cheer",{how:"pump"})}else r&&r.on&&J.own===r&&he(r,"cheer",{how:"pump"});yield .75}var fa=null,Fn=!1,si=[],$l=!1,Wl=null,_s=null,Bs=0,Kp=!1;var Vs=n=>Or[n]||Lo[n],Up={space:["fast","nico"],crowd:["pass","emi"],giant:["strong","tara"],far:["shot","ivy"]},dr=n=>Ne.own[n]||0;function aS(){let n=new Set,e=t=>{let i=Qb(t).filter(a=>!n.has(a.id)),s=i.filter(a=>dr(a.id)),r=s.length&&Math.random()<.7?ns(s):ns(i.length?i:Qb(t));return n.add(r.id),r.id};si=Oe.steps.map(t=>{let i=Vs(t);if(!i)return{step:t};if(Fn)return{step:t,need:Up[t][0],c:[{k:Up[t][0],id:Up[t][1]}]};let s=Object.keys(i.win).find(h=>i.win[h]===3),r=Object.keys(i.win).filter(h=>h!==s),a=Fu(Object.keys(Wn).filter(h=>!i.win[h]&&(Oe.n>9||!Oe.n||"fast pass strong shot trick".includes(h)))),o=Oe.n&&Oe.n<8,c=o&&t==="crowd"?"pass":o&&t==="giant"?"strong":s,l=[c];for(!o&&Math.random()<.6&&r.length&&l.push(ns(r));l.length<3;)l.push(a.pop());return{step:t,need:c,c:Fu(l).map(h=>({k:h,id:e(h)}))}})}function mx(){for(let e of ii)Ri.remove(e.pl.group),e.pl.mat.dispose(),qn.splice(qn.indexOf(e),1);aS(),ii=[],si.forEach(e=>(e.c||[]).forEach(t=>ii.push(t.m=nx(t.id,t.k,ii.length))));let n=new Set(ii.map(e=>e.id));for(let e of Fu(ko)){if(ii.length>=9)break;n.has(e.id)||(n.add(e.id),ii.push(nx(e.id,Hu(e),ii.length)))}ct.players=qn}var oS=[2,3,4,5,6,7,8,9,11,12];function nx(n,e,t){let i=Ru(n),s=JM(i),r=Eo(s,{...Nu,boots:s.boots},oS[t],i.name,e==="strong"?1.1:1);return r.k=e,r.id=n,r.on=!1,r.gold=dr(n)>1,r}var ix=-1,Bu=-1;function lS(){Bu!=="room"&&(Bu="room",hn&&hn.dispose(),To??(To=Ri.environment),hn=Jb(Ri,{r:ct.r,q:ct.lv}),ct.key=hn.key,Ri.environmentIntensity=.75,ct.r.toneMappingExposure=1.25,document.body.classList.remove("wait"),ct.size())}var To=null;function cS(){let n=cr[Oe.w],e=Oe.tw.has("big"),t=Oe.tw.has("moon")&&Oe.w!==9?5:n.place;if(Bu!==t){Bu=t,hn&&hn.dispose();let a=yu[t];To??(To=Ri.environment),Ri.environment=To,hn=vb(Ri,t,{colors:[Nu.a,Nu.b],glow:hS,r:ct.r,q:ct.lv,env:To,cam:Us}),ct.key=hn.key;let o=hn,c=()=>{hn===o&&document.body.classList.remove("wait")};document.body.classList.add("wait"),hn.ready.then(c,c),Ri.environmentIntensity=a.env,ct.r.toneMappingExposure=(a.ex||1)*1.03,ct.size()}let i=Oe.w+(e?.5:0)+(Oe.boss?.25:0);if(ix===i)return;ix=i;for(let a of[...fe,Ye].filter(Boolean))Ri.remove(a.pl.group),a.pl.mat.dispose(),qn.splice(qn.indexOf(a),1);fe=Array.from({length:10},(a,o)=>{let c=gp(Oe.w+1,o);return o===7?Eo(nS,{...n.kit,boots:"#111"},5,"Tank",e?1.72:1.5):Eo(c.look,{...n.kit,boots:"#f4f7fb"},o+2,c.name,e?1.3:1)});let s=gp(Oe.w+3,7),r=Oe.gk;Ye=Eo(s.look,{a:"#b6ff2e",b:"#1b2250",shorts:"#1b2250",socks:"#b6ff2e",style:"plain",boots:"#fff",...Oe.boss?{a:"#e0246f",socks:"#e0246f"}:{}},1,Oe.boss?Oe.boss.name.split(" ").pop():s.name,r.size||(e?1.25:1)),Ye.gk=!0,ct.players=qn}var hS=lr(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),sx=[[-4.6,-5],[3.6,-6.4],[.4,-8.5],[6.8,-3],[8.4,1.4],[-3.8,-9.5],[9.5,-6],[-1.6,-12],[5,-11]],rx={space:[[-3.3,-1.5],[2.1,-.7],[4.3,-2.2]],wing:[[-2.6,-1.6],[-4.4,1.2],[-1,-3]],decoy:[[-3.2,-1.4],[2.4,1.2],[4.6,-1.4]],steal:[[-3.4,.4],[2.4,-.3],[4.4,1.2]],cross:[[-2.7,-9.4],[.9,-10.6],[4.6,-10]]};function Op(n,e){let t=Vs(n.step),i=Ot.d,s=0,r=(n.c||[]).map(c=>c.m),a=i<0?(t.box?[[-2.6,-$+4.6],[1.9,-$+3.6],[4.6,-$+7]]:n.step==="d-run"?[[-3.1,e+2.4],[2.6,e-4.6],[4.6,e-.6]]:[[-3,e-3.4],[2.2,e-4.6],[4.8,e-2.6]]).map(([c,l])=>t.box?[c,l]:[le(c),l]):(rx[n.step==="corner"?"cross":n.step]||rx.space).map(([c,l])=>t.abs?[c,$+l]:[Ro(le(c)),e+l]),o=Fn?[0]:[0,1,2];r.forEach((c,l)=>{let[h,d]=a[o[l]];(c!==pt||t.theirs!==void 0||i<0)&&(Ei(c,h,d,i<0?8.4:7),c.spot=[h,d])});for(let c of[...ii,j])if(!r.includes(c)&&c!==pt){if(c===j&&i>0&&!t.abs){let d=n.step==="decoy"?[le(0),e+4.6]:[le(.9),e-2.8];ve(j,d[0],d[1],8);continue}let[l,h]=sx[s++%sx.length];i>0?ve(c,t.abs?l*.8:Ro(le(l)),(t.abs?$-14:e)+h*.9,7):Ei(c,Ro(l),fn(-$+4,(t.box?-$+10:e)-h*.2-8+s*1.6),7)}}function uS(){let n=si.filter(s=>Or[s.step]&&!Or[s.step].abs),e=si.filter(s=>Lo[s.step]),t=Fn?[-12.4,-3.8,4.9,13.8]:[[],[5],[-3,8.4],[-9,1.4,11.6]][n.length],i=[[],[-9.5],[-3,-12]][e.length];n.forEach((s,r)=>{s.z=t[r],s.step==="wing"&&(s.z=8.5),s.step==="far"&&(s.z=13.8),s.step==="steal"&&(s.z=si[1]&&si[1].step==="chip"?-4:Dt(t[r],1))}),e.forEach((s,r)=>{s.z=Lo[s.step].box?-$+9:i[r]})}function ax(n){let e=Vs(n.step);Ot={cx:e.cx||0,m:e.flat||e.abs||Fn?1:Oe.mir?-1:1,z:n.z,d:Lo[n.step]?-1:1,step:n.step},e.abs&&(Ot.cx=0,n.z=Ot.z=$-10)}function Bp(n){let e=Lo[n.step],t=n.z,i=a=>fe[a],s=(a,o,c,l=8)=>Ei(i(a),o,c,l),r=i(e.who);return[[4.4,-3],[4.4,-3],[-3.8,4],[1.2,7],[5.2,5.4],[8.4,7],[-4,16],[-1,17],[3,16.6],[7,16]].forEach(([a,o],c)=>s(c,Ro(le(a)),t+o)),e.box?(s(1,10.4,-$+6),s(0,1.1,-$+8.4),s(2,-3.6,-$+9.4),s(3,3.2,-$+11)):e.who===7?(s(7,le(0),t,7.5),s(0,le(-4),t-1.4)):n.step==="d-pass"?(s(2,le(0),t),s(0,le(3.2),t-7.4),s(1,le(-4.2),t-3)):s(0,le(0),t),pt=r,r}function*fS(){Ql=0,Br=3,Gs=!1,da=[],ss=[],Bi=null,ec(),ws=Oe.tw.has("moon")?1.9:1,Jl=Oe.tw.has("ball")?2.7:1,ux.scale.setScalar(Jl),Bs=0,es=Oe.boss?{n:0,of:3}:null,qu();for(let t of qn)t.on=!0;cn.on=!1,uS(),An(Ye,0,$-.7,un);let n=si[0],e=Vs(n.step);if(e){ax(n);let t=Ot.d<0?6:-6;Ot.d<0?(Bp(n),fe.forEach((i,s)=>{i.x=i.tx,i.z=i.tz+(Lo[n.step].box?3:6),i.yaw=un,i.act=null})):Kl[n.step==="corner"?"cross":n.step].forEach(([i,s],r)=>{An(fe[r],Or[n.step].abs?i:Ro(le(i)),Dt($-3,n.z+(Or[n.step].abs?10:0)+s+(Or[n.step].abs?-1:3.4)),un)});for(let i of ii)An(i,0,n.z+t,Ot.d<0?un:0);An(j,le(-.6),n.z+t,0),Ot.d>0&&(pt=j,n.step==="corner"?An(j,ox-.4,$-.4,-1.9):e.theirs!==void 0&&(pt=fe[e.theirs])),Op(n,n.z);for(let i of ii)i.tx!==null&&(i.x=i.tx,i.z=i.tz-(Ot.d>0?5:-4));J.own=pt}else{for(let t of ii)An(t,ns([-1,1])*(4+Math.random()*5),$-19-Math.random()*6,0);fe.forEach((t,i)=>An(t,Kl.shut[i][0],$+Kl.shut[i][1],un)),An(j,0,$-12,0),pt=j,J.own=j,Ot={cx:0,m:1,z:$-12,d:1,step:"space"}}J.f=J.v=null,[J.x,J.y,J.z]=Uu(J.own),$e={k:"tv"},It.snap=!0,aa("hot"),Gn("kick"),Ce.whistle&&Ce.whistle(),qp();for(let t=0;t<si.length;t++){let i=si[t],s=Vs(i.step);if(fr=i,s){ax(i);let r=i.z;if(Ot.d<0){if(!fe.includes(J.own)){Bp(i);let c=pt;J.own&&(c.x=c.x),yt(null,()=>[c.x,bt,c.z],.5,.6),yield()=>!J.f}let o=Bp(i);J.own=o}else Wp(i.step==="corner"?"cross":i.step,s.abs?$:r),s.theirs!==void 0&&(pt=fe[s.theirs],J.own!==pt&&(t&&yt(null,()=>[pt.x,bt,pt.z],.6,.8),yield()=>!J.f,J.own=pt));if(s.sign(r),Op(i,r),$e={k:s.abs?"cross":s.box?"box":"way",z:r},Ot.d>0&&!s.abs&&s.theirs===void 0){let o=pt;ve(o,le(-.4),r-.2,Gi(o.x-le(-.4),o.z-r)>11?9.4:6.4),yield()=>o.tx===null}if(i.step==="corner"&&pt!==j||i.step==="corner"&&t){let o=pt;J.own=null,yield yt(null,[13,.4,$+1],.8,1),Ct("CORNER!"),yield .3,An(j,ox-.4,$-.4,-1.9),En(j),[J.x,J.y,J.z]=Uu(j),Op(i,r),It.snap=!0}let a=$t;yield()=>$t-a>1.9||$t-a>.4&&[...fe.slice(2),...i.c.map(o=>o.m)].every(o=>o.tx===null||Gi(o.tx-o.x,o.tz-o.z)<.4),yield .1;for(let o of i.c)he(o.m,"call");yield*dS(i,r,t)}else if(i.step==="save")yield*yS(t);else{let r=!si.slice(t+1).some(a=>a.step!=="save");if(yield*vS[i.step](t,r),st==="lost")return}if(st==="lost")return}yield*_S()}var ox=17,es=null;function*oa(){return Br--,Ql++,qu(!0),Do(120),Br<0?(st="lost",Rx(),!0):!1}function*dS(n,e,t){let i=Vs(n.step),s=[...n.c],r=pS(),a=ss.length;for(;;){gS(n,s,e),yield()=>fa;let o=fa;fa=null,Yp(s);for(let l of n.c)l!==o&&(l.m.act=null);o.m.act=null;let c=i.win[o.k];if(c){if(da.push(o),(c===3||o.m.gold)&&(Gs=!0),Ne.seen[n.step]=(Ne.seen[n.step]||0)+1,qp(),o.m.smile=1,Ce.skill(),(yield*i.play[o.k](o.m,e,o.k))===!1){if(yield*oa())return;yield .4,da.pop(),qp(),yield*lx(a,r);continue}yield .15;return}if(yield*oa())return;yield*rS(o.m,o.k,e),Ce.ooh(),Ct("OOPS!","bad"),is("oops"),yield .6,yield*lx(a,r),s=s.filter(l=>l!==o)}}var gx=["jk","x","z","yaw","v","tx","tz","sp","act","at","on","lock","look","smile"],pS=()=>({a:qn.map(n=>[n,gx.map(e=>e==="act"&&n.act?{...n.act}:n[e])]),b:{...J},c:pt});function*lx(n,e){document.body.classList.add("rew"),Ce.skill();let t=ss.length;st="rewind";for(let i=t-1;i>n;i-=4)bx(ss[i]),yield .001;for(let[i,s]of e.a)gx.forEach((r,a)=>i[r]=r==="act"&&s[a]?{...s[a]}:s[a]);Object.assign(J,{f:null,v:null},e.b),pt=e.c,ss.length=n,st="play",document.body.classList.remove("rew"),$e={k:Vs(fr.step)&&Vs(fr.step).abs?"cross":"way",z:fr.z}}function mS(n){Fp+=n,!(Fp<1/45)&&(Fp=0,ss.push({b:[J.x,J.y,J.z],a:qn.map(e=>e.on?{x:e.x,z:e.z,y:e.yaw+(e.spin||0),p:e.pose.slice(),s:e.smile}:null)}))}function bx(n,e,t=0){qn.forEach((r,a)=>{let o=n.a[a];if(r.pl.group.visible=!!o,!o)return;let c=e&&e.a[a];if(c){let l=r.b;kl(l,o.p,c.p,t),r.pl.set(l,Pt(o.x,c.x,t),Pt(o.z,c.z,t),o.y+jl(o.y,c.y)*t)}else r.pl.set(o.p,o.x,o.z,o.y)});let i=n.b,s=e?e.b:i;if([J.x,J.y,J.z]=[0,1,2].map(r=>Pt(i[r],s[r],t)),zn&&zn.sh===1&&st==="replay")for(let r of fe)r.pl.group.visible=!1;ct.roll(J.x,J.y+bt*(Jl-1),J.z),Vu.push(J.x,J.y,J.z,e?.5:0)}function gS(n,e,t){let i=Vs(n.step);dn=0,pi=Dt(pi,.35),ts={t:0,z:t,left:e},$e={k:i.abs?"cross":i.box?"box":"way",z:t,near:!0},fa=null,We("#pop").className=We("#intro").className="";for(let c of Xn.keep||[])c.visible=!0;Ce.freeze?Ce.freeze():Kb(3),aa("menu"),document.body.classList.add("still"),is(Fn?"t_"+n.need:n.step),Oe.tw.has("clock")&&!Bs&&(Bs=20);let s=We("#tray"),r=Fn||(Ne.seen[n.step]||0)<2||e.length<3,a=Oe.tw.has("memo")&&!r;We("#ask").innerHTML=Fn?`${Dp[n.step]}<small style="--c:${Wn[n.need].c}">${Ao(n.need)}Give it to the ${Wn[n.need].n.toUpperCase()} one!</small>`:Dp[n.step],s.innerHTML=`<div class="${a?"memo":""}">${n.c.map((c,l)=>{let h=Ru(c.id),d=Wn[c.k],u=!e.includes(c);return`<button data-pick="${l}" ${u?"disabled":""} class="${r&&c.k===n.need?"tip":""} ${dr(c.id)?"mine":""}" style="--c:${d.c};--i:${d.i};--d:${l*70}ms"><img src="${Wu(c.id)}" alt=""><span>${Ao(c.k)}<b>${d.n}</b></span>${a?"<u>?</u>":""}<small>${h.name}${dr(c.id)>1?" \u2605":""}</small></button>`}).join("")}${Fn?bS:""}</div>`,s.hidden=!1;let o=We("#need");o.innerHTML=Ao(n.need),o.style.setProperty("--c",Wn[n.need].c),o.style.setProperty("--i",Wn[n.need].i),o.hidden=!r||!i.help,i.help&&(o.dataset.x=i.abs?i.help[0]:le(i.help[0]),o.dataset.y=i.help[1],o.dataset.z=(i.abs?$:t)+i.help[2])}function Yp(){ts=null,dn=1,We("#tray").hidden=We("#need").hidden=!0,document.body.classList.remove("still"),ec(),aa("hot")}var bS='<svg class="tap" viewBox="0 0 64 76" width="70" height="83" aria-hidden="true"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4"/></svg>',qp=()=>{let n=si.filter(e=>e.c).length;We("#chain").innerHTML=Array.from({length:n},(e,t)=>da[t]?`<i class="in" style="background-image:url(${Wu(da[t].id)})"></i>`:"<i></i>").join("")},xS='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.500 1 3 3.500 1 6.500 1 9 1 11 2.500 12 4.500 13 2.500 15 1 17.500 1 20.500 1 23 3 23 6.500 23 11 19 15 12 21z"/></svg>';function qu(n){We("#hearts").innerHTML=Fn?"":[0,1,2].map(e=>`<i class="${e<Br?"":"no"} ${n&&e===Br?"pop":""}">${xS}</i>`).join("")+(es?`<span class="boss">${Oe.boss.name}${[0,1,2].map(e=>`<b class="${e<es.n?"no":""}"></b>`).join("")}</span>`:"")}var Rn=null,Co=null,Ti="shoot",la=0,ys=null,Gu=(n,e=!0)=>{We("#tell").textContent=zp[n],We("#tell").hidden=!e,We("#swipe").hidden=!e||n==="meet",e&&(We("#swipe").dataset.k=n)};function xx([n,e],t,i){let s=Ye,r=i.mix?[["low",.4],["high",.4],["low",1]][(es?es.n:0)%3]:null,a=i.reach+i.v*fn(0,t-i.r-(i.nap?.12:0)),o=i.low??(r&&r[0]==="low"?r[1]:1),c=i.high??(r&&r[0]==="high"?r[1]:.86);return e<.62?a*=o:e>1.42&&(a*=c),Hn(n-s.x)<a}var Zl=([n,e])=>Hn(n)<ti-.05&&e<bn-.05;function*Xp(n,e={}){let t=e.T||.52,i=Oe.gk,s=!e.sure&&Zl(n)&&xx(n,t,i),r=n[0]-Ye.x,a=yt(null,[n[0],n[1],s?$-.95:$+.35],t,e.h??.25,{hot:!0,bend:e.bend||0});yield Dt(.16,i.r);let o=r>0?-1:1;he(Ye,"dive",{dir:s?o*fn(.35,Nr(Hn(r)/1.3)):o,high:n[1]>1.35?.85:n[1]>.7?.45:.1});let c=s?n[0]-Math.sign(r)*Dt(Hn(r),.75):Ye.x+Math.sign(r)*Dt(Hn(r)*.55,1.2);if(Ye.tx=fn(-2.3,Dt(2.3,c)),Ye.tz=$-.65,Ye.sp=s?fn(2.5,Hn(c-Ye.x)/fn(.12,t-.12)):2.6,Ye.jk=!1,dn=.5,yield a,dn=1,s)return Po(),Gn("save"),It.shake=.25,Ct("SAVED!","bad"),J.v=[Math.sign(r)*2.5+(Math.random()-.5),2.4,-4.5],yield .75,!1;if(!Zl(n)){let l=Hn(Hn(n[0])-ti)<.22&&n[1]<bn||Hn(n[1]-bn)<.2&&Hn(n[0])<ti;return Ct(l?"THE POST!":"WIDE!","bad"),Ce.ooh(),l&&(J.f=null,J.v=[-Math.sign(n[0])*2,1,-5],Ce.kick(.8),It.shake=.3),yield .7,!1}return yield*jp(n),!0}function*jp(n){hn.hitNet(1,n[0],n[1],1),hn.u.hype.value=1,J.f=null,J.v=[0,-1,.2],Ce.goal?Ce.goal():Ce.win(),Gn("goal"),wi&&wi("roar",.9),It.shake=.45,Ct(ns(["GOAL!","GOAL!","GOLAZO!"]),"goal"),la=ss.length,Do(40)}var vx=()=>{Ye.act=null,Ye.lock=!1,Ye.tx=Ye.x,ve(Ye,0,$-.7,4),Ye.look=null};function*Pu(n,e){Rn=Co=null,Ti=e,st="shoot",dn=.35,Gu(e),Ye.act=null,Ye.sway=e!=="chip";let t=$t;yield()=>Co,Ye.sway=!1,st="play",Gu(e,!1),dn=1,pi=1;let i=Co;return Rn=null,i}function*Lu(n,e){$M(j),j.act=null,ve(j,n,e,9),yield yt(null,()=>[j.x-.1,bt,j.z+.65],.8,1.4),En(j),j.lock=!0,yield()=>j.tx===null,j.yaw=0,vx()}function Iu(){Kl.shut.forEach(([n,e],t)=>{fe[t].act&&fe[t].act.k==="fly"||Ei(fe[t],n,$+e,7)}),ii.forEach((n,e)=>{n!==pt&&ve(n,[-5.6,6,-4.4,7.4,-6.4,4.6,8,-5,5.4][e],$-[9.5,10.5,13,12,14,15,16,17,18][e],6)})}var vS={*shoot(n,e){let t=si.slice(0,n).filter(o=>o.step==="shoot").length,i=Oe.k,s=es?[0,-3.6,3.4][t]:[0,0,-2.6,2.6][Oe.n%4]*(i>.1?1:0),r=es?[9,10.4,8.6][t]:8.6+1.6*i;Bi=j;let a=pt;for(Iu(),a!==j&&(ve(j,s,$-r-1.2,8.5),ve(a,s>0?-4.2:4.2,Dt(fn(a.z+1.2,$-12),$-8),6.5),yield()=>j.tx===null&&a.tx===null,a.lock=!0,a.yaw=di(j.x-a.x,j.z-a.z),yield*Oi(a,"pass"),yield yt(null,()=>[j.x-.1,bt,j.z+.65],.5),ve(a,a.x>0?6:-5.6,$-6,4)),En(j),j.lock=!0,j.yaw=0,ve(j,s,$-r,6),$e={k:"shoot"},yield()=>j.tx===null,j.yaw=0,(!t||!es)&&is(es?"boss":"shoot");;){let o=yield*Pu(j,"shoot");if(j.lock=!0,he(j,"strike",{style:"laces",dir:di(o[0]-j.x,$-j.z)}),yield .24,Ce.kick(1),It.shake=.2,yield*Xp(o,{bend:o[2]||0}))break;if(yield*oa())return;yield*Lu(s,$-r)}j.lock=!1,es&&(es.n++,Gs=!0,qu(),e||(he(Ye,"oops"),he(j,"cheer",{how:"pump"}),yield 1.1,Ct(es.n===1?"2 MORE!":"1 MORE!"),vx(),yield .3,yield*Lu(0,$-13)))},*chip(){Bi=j;let n=pt,e=$-23;Iu(),n!==j&&(ve(j,0,e-1,9),yield()=>j.tx===null,yield*cx(n)),En(j),ve(j,0,e,6),ve(Ye,.3,$-9.5,7),$e={k:"chip"},yield()=>j.tx===null,j.lock=!0,j.yaw=0,is("chip");let t=Oe.gk;for(;;){Ei(Ye,.3,$-9.5,5);let i=yield*Pu(j,"chip");he(j,"strike",{style:"chip",dir:0}),yield .2,Ce.kick(.9),$e={k:"fly"};let s=i[1]<.75,r=i[0],a=yt(null,[r,Dt(i[1],2.6),$+.35],1.9,7.4,{hot:!0});if(ve(Ye,r*.6,$-1.2,4.6+2*Oe.k),yield a,Zl(i)&&!(s&&Hn(r)<1.1)){Gs=!0,yield*jp(i),he(Ye,"fall");break}if(Zl(i)?(Po(),Ct("SAVED!","bad")):(Ct("WIDE!","bad"),Ce.ooh()),yield .8,yield*oa())return;$e={k:"chip"},yield*Lu(0,e),ve(Ye,.3,$-9.5,8),yield .4}j.lock=!1},*free(){Bi=j;let n=Oe.mir?-1:1,e=n*3.2,t=$-11.5;Iu(),An(j,e+.1,t-.5,0),En(j),[J.x,J.y,J.z]=[e,bt,t],$e={k:"free",x:e},It.snap=!0;let i=Pt(e,n*1.25,.45),s=Pt(t,$,.45);for(fe.slice(2,6).forEach((r,a)=>{An(r,i+(a-1.5)*.62,s,un),r.act={k:"proud"},r.lock=!0,r.yaw=di(e-r.x,t-r.z)}),An(Ye,-n*1,$-.7,un),yield .5,is("free"),j.lock=!0,J.own=null;;){[J.x,J.y,J.z]=[e,bt,t],J.f=J.v=null,An(j,e+.75,t-1.5,-.35),j.lock=!0,Ye.act=null,Ye.x=-n*1,Ye.z=$-.7;let r=yield*Pu(j,"free");ve(j,e+.14,t-.46,5),yield()=>j.tx===null,j.lock=!0,j.yaw=0,he(j,"strike",{style:"curl"}),yield .24,Ce.kick(1);let a=r[2]||0,o=.45,c=Pt(e,r[0],o)+a*4*o*(1-o),l=Pt(bt,r[1],o)+1.05*4*o*(1-o);if(fe.slice(2,6).forEach(h=>he(h,"header",{T:.7,h:.28})),Hn(c-i)<1.22&&l<1.72)yt(null,[c,l,s-.3],.28,0,{hot:!0}),yield .28,Ce.tackle(),Ct("THE WALL!","bad"),J.v=[-n*1.5,3,-5],It.shake=.25,yield .8,fe.slice(2,6).forEach(h=>{h.act={k:"proud"}});else if(yield*Xp(r,{T:.72,h:1.05,bend:a})){Gs=!0;break}if(yield*oa())return;fe.slice(2,6).forEach(h=>{h.act={k:"proud"}})}j.lock=!1},*rush(){Bi=j;let n=pt;for(Iu(),n!==j&&(ve(j,0,$-15,9),ve(n,4.4,$-13,6),yield()=>j.tx===null,yield*cx(n)),En(j);;){j.lock=!0,j.yaw=0,ve(j,0,$-11,6.5),$e={k:"rush"},ve(Ye,0,$-7.4,6),yield()=>j.tx===null;let e=ns([-1,1]);Ei(Ye,e*.55,$-8.6,3),is("rush");let i=(yield*Pu(j,"rush"))[0]>0?1:-1;if(he(Ye,"dive",{dir:-e,high:.05}),ve(Ye,e*1.7,$-9.3,5),j.lock=!1,ve(j,i*1.9,$-8.2,8.4),yield .3,i===e){if(J.own=null,J.v=[e,1,-2],Po(),he(j,"fall"),Ct("SAVED!","bad"),It.shake=.3,yield .9,yield*oa())return;yield*Lu(0,$-13);continue}Ce.skill(),Ct("BYE!"),yield()=>j.tx===null,ve(j,i*.8,$-5.4,7),yield()=>j.tx===null,j.lock=!0,j.yaw=0,he(j,"strike",{style:"pass",pow:.6}),yield .16,Ce.kick(.7),yield yt(null,[i*.3,.3,$+.35],.45,0,{hot:!0}),Gs=!0,yield*jp([i*.3,.3]);break}j.lock=!1}};function*cx(n){n.lock=!0,n.yaw=di(j.x-n.x,j.z-n.z),yield*Oi(n,"pass"),yield yt(null,()=>[j.x-.1,bt,j.z+.65],.7,Gi(j.x-n.x,j.z-n.z)>9?1.5:0),En(j)}var Ai=null;function*yS(n){let e=si.slice(0,n).filter(s=>s.step==="save").length,t=fe[0],i=[0,2.6,-2.6][e%3]*(Oe.mir?-1:1);Ot.d=-1,An(cn,0,-$+.75,0),cn.lock=!0;for(let s of ii)ve(s,s.x>0?6:-6,fn(-$+9,Dt(-$+16,s.z)),5);if(fe.slice(1).forEach((s,r)=>Ei(s,[5.4,-5.8,7,-7.2,4,-4.4,9,-3,6][r],-$+13+r,6)),J.own!==t){let s=-$+10.6;Gi(t.x-i,t.z-s)>9&&An(t,i+4,s+5,un),ve(t,i,s,8),J.own=null,yt(null,()=>[t.x,bt,t.z-.6],.7,1),!e&&n&&Ct("SECOND BALL!"),yield()=>!J.f&&t.tx===null}else ve(t,i,-$+10.6,7),yield()=>t.tx===null;for(J.own=t,pt=t,t.lock=!0,t.yaw=un,$e={k:"save"},j.on=!0,ve(j,-7,-$+12,6),e||is("save"),yield .55;;){let s=ns([-1,1]),r=Oe.k,a=[s*(1.25+.75*Math.random()),ns([.35,1,1.65])];st="save",We("#pop").className="",ys=null,Gu("save"),he(t,"strike",{style:"laces"}),pi=dn=.3,yield .2,$e={k:"save2"},Ce.kick(1),Ai={at:a,u:0};let o=Pt(.95,.58,r)*(e?.92:1);yt(null,()=>[a[0],a[1],-$+.95],o,.3,{hot:!0});let c=J.f;dn=Pt(.42,.7,r);let l=r>.35&&Math.random()<.5;for(;J.f===c&&!ys;)Ai.u=c.t/c.T,l&&!Ai.f&&Ai.u>.22&&(Ai.f=1,a=[-a[0],ns([.35,1.65])],Ai.at=a),yield .001;st="play",Gu("save",!1);let h=J.f===c?c.T-c.t:0,d=!1;if(ys){let f=di(ys[1],ys[0]),m=di((a[1]-1)*.9,a[0]);d=Hn(jl(f,m))<(e>1?.85:.95)}dn=.7;let u=d?a:[ys?Math.sign(ys[0])*1.6:0,1];if(he(cn,"dive",{dir:u[0]>0?.95:-.95,high:u[1]>1.35?.85:u[1]>.7?.45:.1}),ys||(cn.act=null),cn.tx=d?a[0]*.55:u[0]*.5,cn.tz=-$+.75,cn.sp=4.6,yield()=>J.f!==c,Ai=null,dn=1,d){Po(),Gn("save"),wi&&wi("roar",.7),It.shake=.35,Do(60),Ct(ns(["WHAT A SAVE!","SAVED!","NO WAY!"]),"goal"),J.v=[Math.sign(a[0])*3,2.6,4],he(t,"oops"),h>.18&&(Gs=!0),yield 1.1,cn.act=null,cn.x=0,$e={k:"save"};break}if(J.f=null,hn.hitNet(-1,a[0],a[1],1),J.v=[0,-1,-.3],Ce.ooh(),Ct("OH NO!","bad"),he(t,"cheer",{how:"jump"}),yield 1.1,yield*oa())return;t.act=null,An(t,i,-$+10.6,un),t.lock=!0,J.own=t,cn.act=null,An(cn,0,-$+.75,0),cn.lock=!0,$e={k:"save"},yield .6}pt=cn}function*_S(){let n=da.map(i=>i.m),e=si.at(-1).step==="save",t=e?cn:Bi||j;if(Fn||(Ne.goals++,Ur()),e?ct.confetti(0,-$+7,160):ct.confetti(0,$-6,160),Kp=!1,e)$e={k:"joyback"},cn.lock=!1,he(cn,"cheer",{how:"jump"}),[j,...n].forEach((i,s)=>{i.lock=!1,i.on=!0,ve(i,[-1.3,1.3,-2.2,2.2][s%4],-$+[2.6,2.8,4,4][s%4],9)}),yield 1.6,[j,...n].forEach(i=>{i.tx=null,he(i,"cheer",{how:"jump"})}),yield 1.4;else{$e={k:"joy",h:t},t.smile=1,t.lock=!1,t.act=null,ve(t,-3.2,$-7,7),yield .6;let i=[j,...n].filter(r=>r!==t);i.forEach((r,a)=>{r.lock=!1,r.act=null,r.on=!0,r.z<$-16&&(r.z=$-16),ve(r,-3.2+[-1.1,1.1,.2,-2][a%4],$-7+[.5,.6,-1.1,-.3][a%4],9)});let s=$t;yield()=>t.tx===null||$t-s>2;for(let r of[t,...i])r.look={x:t.x+.4,z:t.z-6};he(t,"cheer",{how:"slide"}),he(Ye,"cheer",{how:"sad"}),yield .7,i.forEach((r,a)=>{r.tx=null,he(r,"cheer",{how:a%2?"pump":"jump"})}),Gn("emmagoal"),yield 1.2,yield*wS()}st="end",PS()}function*wS(){st="replay",We("#pop").className="",document.body.classList.add("tv"),We("#names").innerHTML=[...da.map(t=>Ru(t.id).name),...Bi&&Bi.id?[]:[mp().name]].map((t,i)=>`<b style="--d:${i*.35}s">${t}</b>`).join("");let n=fn(0,la-95),e=Dt(ss.length-1,la+34);for(zn={i:n},$e={k:"replay"},It.snap=!0,Vu.clear();zn.i<e&&!Kp;){let t=zn.i>la-50,i=zn.i|0;bx(ss[i],ss[Dt(i+1,ss.length-1)],zn.i-i),zn.i+=(t?17:40)*yx,!zn.hit&&zn.i>=la&&(zn.hit=!0,hn.hitNet(1,J.x,J.y,1),Ce.kick(.6),wi&&wi("roar",.5)),yield 0}document.body.classList.remove("tv"),$e={k:"joy",h:Bi||j},It.snap=!0}var yx=0;function MS(n){let e=[{g:n,w:0}];return t=>{let i=e[0];if(typeof i.w=="function"){if(!i.w())return}else if((i.w-=t)>0)return;for(let s=0;s<40;s++){let r=i.g.next();if(r.done){ua=null;return}if(i.w=r.value??0,typeof i.w!="function"||!i.w())return}}}function Ct(n,e=""){let t=We("#pop");t.textContent=n,t.className=e,t.offsetWidth,t.classList.add("go")}var Si=null,SS={shoot:9,chip:9,free:9,rush:9};function TS(){let n=We("#swipe"),e=i=>{let s=Dt(innerWidth,innerHeight*1.6),r=(i.clientX-Si.x)/s,a=(Si.y-i.clientY)/innerHeight;Si.pts.push([r,a]);let o=0;if(Ti==="free"||Ti==="shoot"){let c=Gi(r,a)||1;for(let[l,h]of Si.pts){let d=(l*a-h*r)/c;Hn(d)>Hn(o)&&(o=d)}o=Hn(o)<.02?0:fn(-3.2,Dt(3.2,-o*15))*(Ti==="free"?1:.45)}Rn=[fn(-ti-.55,Dt(ti+.55,-r*SS[Ti])),fn(.25,Dt(bn+.5,.3+a*4.4)),o]};document.addEventListener("pointerdown",i=>{if(st==="replay"){Kp=!0;return}if(!i.target.closest("button")){if(_s){$l=!0;return}st!=="shoot"&&st!=="save"||(Si={x:i.clientX,y:i.clientY,pts:[]},st==="shoot"&&(Rn=[0,.4,0]),n.classList.add("on"))}}),document.addEventListener("pointermove",i=>{if(Si){if(st==="shoot")e(i);else if(st==="save"){let s=i.clientX-Si.x,r=Si.y-i.clientY;Gi(s,r)>34&&(ys=[s,r],Si=null,n.classList.remove("on"))}}});let t=i=>{Si&&(st==="shoot"&&(e(i),Gi(i.clientX-Si.x,i.clientY-Si.y)>26?Co=Rn:Rn=null),Si=null,n.classList.remove("on"))};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{Si=null,Rn=null})}var Yt=new N,Jt=new N,ql=new N,_x=null;function AS(n){let e=Gg(),t=$e||{k:"tv"},i=J.x,s=J.z,r=Ot.cx*.75,a=Ot.d,o=40,c=3.4;if(t.k==="tv")Yt.set(-10+r,4.6,s+1.6*a),Jt.set(r,.6,s+2.8*a),o=e?66:42;else if(t.k==="way"){let l=t.z??s;if(t.near)Yt.set(-11.4+r,6.4,l+2.2*a),Jt.set(.4+r,e?-1.5:Fn?-.1:-.95,l+(e?2.9:2.8)*a),o=e?68:42,c=5;else{let h=Pt(s,l,.45);Yt.set(-10.4+r,5.2,h+1.6*a),Jt.set(r,.3,h+2.8*a),o=e?66:42}}else if(t.k==="cross")Yt.set(-9.4,t.near?6.2:5.2,$-13.4),Jt.set(e?1.5:2.6,e?-1:-.4,$-5.6),o=e?72:46,c=t.near?5:3;else if(t.k==="box")Yt.set(-9.6,t.near?6.2:4.6,-$+12.6),Jt.set(e?1:2,e?-1:-.5,-$+6),o=e?72:46,c=t.near?5:3.4;else if(t.k==="meet")Yt.set(-4.4,1.75,$-9.4),Jt.set(.3,1.35,$-5.2),o=e?58:36,c=4;else if(t.k==="run"){let l=t.a,h=t.back?-1:1;Yt.set(l.x-4,1.05,l.z+2.9*h),Jt.set(l.x+.5,1.05,l.z+.5*h),o=e?66:46,c=9}else if(t.k==="low")Yt.set(-5.6+Ot.cx,1.25,t.z+3.2),Jt.set(.2+Ot.cx,1.4,t.z+3.8),o=e?76:52,c=6;else if(t.k==="high")Yt.set(-8.6+r,t.low?2.6:3.4,t.z-1.6),Jt.set(r,1.4,t.z+.3),o=e?74:50,c=4;else if(t.k==="behind")Yt.set(-3.6,2.6,fr.z-3.8),Jt.set(.2,1,$-6),o=e?64:46,c=5;else if(t.k==="oops"){let l=t.a;Yt.set(l.x-5.2,1.8,l.z+1.4*a),Jt.set(l.x+.4,1,l.z+1.3*a),o=e?70:48,c=4}else if(t.k==="shoot"||t.k==="rush"){let l=j.x*.8;Yt.set(l+(e?-.6:-1.5),e?2.3:1.75,j.z-(e?4.6:3.9)),Jt.set(e?l*.25:l*.25-.35,e?.9:1.1,$-1),o=e?46:t.k==="rush"?36:32,c=4}else if(t.k==="chip")Yt.set(-1.7,2.7,j.z-5.2),Jt.set(-.2,1.5,$-3),o=e?44:30,c=3.4;else if(t.k==="fly")Yt.set(-4.6,3.4,s-7),Jt.set(i,Pt(J.y,1,.35),s+2),o=e?62:46,c=5;else if(t.k==="free")Yt.set(t.x+(e?0:-.9),2,$-16.4),Jt.set(t.x*.35,1.15,$-1),o=e?46:33,c=5;else if(t.k==="save")Yt.set(e?.4:1.4,e?2.4:1.9,-$+(e?15.4:14.2)),Jt.set(e?0:.3,e?.9:1.1,-$+1),o=e?46:31,c=5;else if(t.k==="save2")Yt.set(e?0:.3,1.55,-$+8.6),Jt.set(0,1.1,-$+1),o=e?56:33,c=6;else if(t.k==="joy"){let l=t.h||j,h=vn($t*.4)*.5,d=st==="end";Yt.set(l.x+.4+h,1.25,l.z-(d?5.4:4.7)),Jt.set(l.x-(d&&!e?1.7:0),d&&e?-1:e?.55:.85,l.z),o=e?58:42,c=3}else if(t.k==="joyback"){let l=st==="end";Yt.set(vn($t*.4)*.5,1.35,-$+7.4),Jt.set(l&&!e?1.7:0,l&&e?-1:.9,-$+1.5),o=e?60:44,c=4}else if(t.k==="replay"){let l=zn&&zn.i>la-50,h=zn&&zn.i>la-21,d=Bi||j;if(h)Yt.set(e?-4.6:-4.2,1,$-4.4),Jt.set(Pt(i,0,.6),1.15,Pt(s,$,.72)),o=e?64:46;else if(l&&d.pl.group.position.z>$-14){let f=d.pl.group.position;Yt.set(f.x+2,.75,f.z+3.4),Jt.set(f.x-.1,.95,f.z),o=e?60:42}else Yt.set(i-5.6,1.7,s+1.4),Jt.set(i,1+J.y*.3,s+.5),o=e?64:46;let u=h?2:l?1:0;zn&&zn.sh!==u&&(zn.sh=u,It.snap=!0),c=9}else if(t.k==="menu"){let l=$t*.12;Yt.set((e?.3:-.75)+vn(l)*.3,1.5,e?6.4:5.1),Jt.set(e?.3:-.75,e?.35:1.42,0),o=e?50:42}ct.camera(n,{p:Yt,t:Jt,f:o,k:c})}var Du=(n,e,t,i)=>(ql.set(e,t,i).project(Us),n.style.transform=`translate(${n.id==="need"?fn(42,Dt(innerWidth-42,(ql.x+1)/2*innerWidth)):(ql.x+1)/2*innerWidth}px,${(1-ql.y)/2*innerHeight}px)`,ql.z<1),ES={shoot:.25,rush:.1,free:1.05,chip:7.4};function RS(){let n=st==="shoot"&&Rn&&Ti!=="rush"&&(Oe.k<.55||Ti!=="shoot"),e=ES[Ti]*1;_x.forEach((t,i)=>{if(t.visible=!!n,!n)return;let s=(i+1)/11,r=Ti==="free"?[J.x,bt,J.z]:[j.x-.1,bt,j.z+.6];t.position.set(Pt(r[0],Rn[0],s)+(Rn[2]||0)*4*s*(1-s),Pt(r[1],Rn[1],s)+e*4*s*(1-s),Pt(r[2],$,s)),t.scale.setScalar(Ti==="chip"?1.6:1)})}function wx(n){$t+=n,pi+=(dn-pi)*(1-Os(-n*(dn<pi?16:7)));let e=n*(dn===0&&pi<.02?0:pi);yx=n;let t=st==="replay"||st==="rewind";ua&&!document.body.classList.contains("wait")&&ua(dn===0&&!fa?0:t?n:e);let i=st==="play"||st==="shoot"||st==="save";if(!t){for(let a of qn)ZM(a,st==="menu"?n:e);if(eS(e),i&&e>0&&mS(e),Ye&&Ye.sway&&st==="shoot"&&Ti!=="rush"){let a=Oe.gk,o=a.follow&&Rn?fn(-1.7,Dt(1.7,Rn[0])):vn($t*(a.sway||1.1)*1.25)*(a.nap?.35:1.2);Ye.x+=fn(-n*(a.follow?2.1*a.follow:5),Dt(n*(a.follow?2.1*a.follow:5),o-Ye.x)),Ye.tx=null,Ye.z=$-.7-(a.out||0)}}for(let a of qn)a.hot&&a.on&&e>0&&Hp.emit(0,0,0,4,()=>({x:a.x+(Math.random()-.5)*.5,y:.12+Math.random()*1.2,z:a.z-.35*Ot.d-Math.random()*.4,vx:0,vy:.4,vz:1.5*Ot.d,g:-.5,d:3,l:.35+Math.random()*.3,s:.3,grow:.6,c:ns(["#ffd21f","#fff3a0","#ff9a2e"])}));hn.u.hype.value+=((st==="end"||st==="replay"?.7:ts?.1:.3)-hn.u.hype.value)*(1-Os(-n*.8)),qb(hn.u.hype.value*.7),hn.update(n,{x:0,z:Us.position.z*.3+It.t.z*.7}),Hp.update(e||n*.05),Xn.arrow.offset.y=-($t*.9)%1;for(let a of hn.near)a.visible=Us.position.z>-$+3;if(ts){ts.t+=n,fr.c.forEach(c=>{let l=Xn.spots[c.k];l.visible=ts.left.includes(c),l.position.set(c.m.x,.024,c.m.z),l.scale.setScalar(1+.09*vn($t*5))}),Xn.ring.scale.setScalar(1+.05*vn($t*6));let o=We("#need");if(!o.hidden){Du(o,+o.dataset.x,+o.dataset.y,+o.dataset.z);let c=o.style.transform.match(/, ?([-\d.]+)px/),l=innerHeight*(Fn?.4:.3);c&&+c[1]<l&&(o.style.transform=o.style.transform.replace(c[0],", "+l+"px"))}Bs>0&&ts.t>.5&&(Bs-=n,We("#clock").textContent=Math.ceil(Bs),Bs<=0&&(Bs=10,Br--,Ql++,qu(!0),Ct("TIME!","bad"),Do(120),Br<0&&(Yp(),ua=null,st="lost",Rx())))}We("#clock").hidden=!(ts&&Bs>0);let s=We("#aim");if(st==="shoot"&&Rn?(s.hidden=!1,s.className=Zl(Rn)?"":"out",Du(s,Rn[0],Rn[1],$)):s.hidden=!0,RS(),_s){let a=We("#tap");Du(a,_s.x,_s.y,_s.z),a.style.setProperty("--r",1+(1-_s.u)*3.4)}let r=We("#in");r.hidden=!Ai,Ai&&(Du(r,Ai.at[0],Ai.at[1],-$+.6),r.style.setProperty("--r",2.6-1.6*Ai.u)),AS(n);for(let a of qn){let o=a.pl.group;o.visible&&a!==j&&a!==Bi&&a!==cn&&st!=="menu"&&Gi(o.position.x-Us.position.x,o.position.z-Us.position.z)<(st==="shoot"?4:2.7)&&(o.visible=!1)}for(let a of qn){let o=a.pl.group;if(!o.visible)continue;let c=Gi(o.position.x-Us.position.x,o.position.y-Us.position.y,o.position.z-Us.position.z)*Us.fov,l=c<250&&ct.lv<2?1:0;a.dw!==l&&(a.dw=l,a.pl.detail(l))}ct.shadows()}var Jp=()=>Object.values(Ne.lv).reduce((n,e)=>n+e,0),Io=()=>{for(let n=1;n<=Mo;n++)if(!Ne.lv[n])return n;return Mo},pa=(n,e)=>{let t=We("#sheet");t.innerHTML=e,t.className=n,t.hidden=!1},Mx=()=>Object.keys(Ne.own).length,zo='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 3 2.5 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="currentColor"/></svg>',CS='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 2.500v7h-7z" fill="currentColor"/></svg>',Sx='<svg class="cr" viewBox="0 0 24 20" aria-hidden="true"><path d="m2 4 5.5 5L12 1.5 16.5 9 22 4l-2 14H4z" fill="#ffd23f" stroke="#7a3d00" stroke-width="1.5" stroke-linejoin="round"/></svg>',ca=n=>`<svg class="st ${n?"on":""}" viewBox="0 0 24 23" aria-hidden="true"><path d="m12 1 3.300 7 7.700 1-5.600 5.300 1.400 7.600L12 18.200 5.200 21.900l1.400-7.600L1 9l7.700-1z"/></svg>`.replace(/(\d\.\d)00/g,"$1");function kS(){let n=Math.floor(Jp()/10);n>Ne.open&&(Ne.packs+=n-Ne.open,Ne.open=n)}function Tx(){ua=null,ts=_s=Ai=null,$l=!1,ys=Co=Rn=null,dn=pi=1,Bs=0,Xn&&ec(),We("#sheet").hidden=!0;for(let n of["tray","need","tap","tell","swipe","aim","in"])We("#"+n).hidden=!0;document.body.classList.remove("still","tv","rew","tr"),We("#pop").className="",We("#intro").className=""}function $p(){ua=null,Tx(),st="menu",Oe=Fr(Io()),lS(),ws=Jl=1,ux.scale.setScalar(1),ii.length||mx();for(let i of qn)i.on=!1;ec(),An(j,0,0,0),j.lock=!0,J.f=J.v=null,J.own=j,$e={k:"menu"},It.snap=!0,Bi=null,ii.slice(0,3).forEach((i,s)=>{An(i,[-1.05,1.05,-2.05][s],-.55-(s>1?.5:0),0),i.lock=!0,i.smile=.9,he(i,"proud")}),document.body.dataset.m="menu",We("#how").hidden=!Ne.trained;let n=Io(),e=Ne.gift.d===ha(),t=Ne.day.d===ha();We("#go").innerHTML=`<b>Play</b><small>${Ne.trained?"Level "+n:"Learn to play"}</small>`,We("#menu .row").innerHTML=`<button class="tile" data-a="map"><b>${Jp()}</b>${ca(1)}<span>The road</span></button><button class="tile" data-a="album"><b>${Mx()}/${ko.length}</b><span>My cards</span></button><button class="tile ${e?"":"new"}" data-a="gift"><b>${Ne.packs?Ne.packs:e?"\u2713":"1"}</b><span>${Ne.packs||!e?"Gift!":"Tomorrow"}</span></button>${Ne.trained?`<button class="tile ${t?"":"new"}" data-a="daily"><b>${t?Ne.day.st:"?"}</b>${t?ca(1):""}<span>Today\u2019s match</span></button>`:""}`,zu.where("Menu"),aa("menu")}function hr(n){Tx(),Oe=n,Fn=!!n.tr,zu.where(Fn?"Training":n.day?"Today\u2019s match":"Level "+n.n),yo(),We("#sheet").hidden=!0,document.body.dataset.m="play",document.body.classList.toggle("tr",Fn),cS(),mx(),st="play",pi=dn=1,Vu.clear();let e=cr[n.w],t=[...n.tw].map(s=>Zb[s]).filter(Boolean)[0],i=We("#intro");i.innerHTML=Fn?"<b>Training</b>":`<small>${n.day?"Today\u2019s match":"Level "+n.n+", "+e.name}</small><b>${n.title}</b>${n.boss?`<em>${n.boss.tip}</em>`:t?`<em>${t}</em>`:""}`,i.className="",i.offsetWidth,i.className="go",ua=MS(fS())}var Ax=()=>({n:1,w:0,i:0,k:0,title:"Training",steps:["space","crowd","giant","far","shoot"],tw:new Set,gk:ku(0),mir:!1,tr:1}),Ex=()=>Ne.trained?hr(Fr(Io())):hr(Ax());function PS(){if(document.body.classList.remove("tr"),aa("end"),Fn){Ne.trained=!0,Ur(),is("ready"),pa("end",`<div class="card"><h2>You\u2019re ready!</h2><ul class="know">${[["fast","Space"],["pass","Crowd"],["strong","Giant"],["shot","Open goal"]].map(([o,c])=>`<li><b>${c}</b><em style="--c:${Wn[o].c};--i:${Wn[o].i}">${Ao(o)}${Wn[o].n}</em></li>`).join("")}</ul><button class="big" data-a="play">Level 1</button></div>`);return}let n=Ql===0,e=1+n+Gs,t=0;Oe.day?(Ne.day.d!==ha()||Ne.day.st<e)&&(Ne.day={d:ha(),st:e}):(!Ne.lv[Oe.n]&&(Oe.i===4||Oe.i===9)&&(Ne.packs++,t=1),Ne.lv[Oe.n]=fn(Ne.lv[Oe.n]||0,e));let i=Ne.packs;kS(),Ne.packs>i&&(t=1),Ur(),Vp="",zu.where("Level won"),zu.award(ha()),is(e===3?"wow":"great");let s=si.at(-1).step==="save",r=Oe.boss,a=!Oe.day&&Oe.n===Mo;pa("end",`<div class="card"><div class="stars">${[1,2,3].map(o=>`<i style="--d:${o*.18}s">${ca(o<=e)}</i>`).join("")}</div><h2>${r?Oe.boss.name+" is beaten!":s?"Nobody gets past!":e===3?"What a goal!":"Goal!"}</h2><ul class="why"><li class="on">${s?"Goal saved":"Goal"}</li><li class="${n?"on":""}">No mistakes</li><li class="${Gs?"on":""}">Star move</li></ul><p id="board" role="status">${Vp}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${zo}</button><button class="sq" data-a="again" aria-label="Play again">${CS}</button>${t?'<button class="big gift" data-a="gift">Open your gift!</button>':a||Oe.day?'<button class="big" data-a="map">The road</button>':'<button class="big" data-a="play1">Next level</button>'}</div></div>`)}function Rx(){document.body.classList.remove("tr"),aa("end"),We("#tell").hidden=We("#swipe").hidden=!0,setTimeout(()=>{st==="lost"&&pa("end",`<div class="card"><h2>So close!</h2><p class="tip">${Oe.boss?Oe.boss.tip:"Look at the pitch first. Then choose."}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${zo}</button><button class="big" data-a="again">Try again</button></div></div>`)},kr?0:900)}function Cx(){st="menu";let n=Io();pa("road",`<header><button class="sq" data-a="home" aria-label="Home">${zo}</button><h2>The road to the Moon Cup</h2><span>${Jp()} ${ca(1)}</span></header><div class="worlds">${cr.map((t,i)=>{let s=n>i*10,r=Ne.lv[i*10+10];return`<section class="${s?"":"shut"}" style="--k:${t.kit.a};--b:${t.kit.b}"><h3><i></i>${s?t.name:"?"}</h3><div>${Array.from({length:10},(a,o)=>{let c=i*10+o+1,l=Ne.lv[c]||0,h=Fr(c);return`<button data-lv="${c}" ${c<=n?"":"disabled"} class="${c===n?"now":""} ${h.boss?"boss":""}" aria-label="Level ${c}"><b>${h.boss?Sx:c}</b><span>${l?ca(l>0)+ca(l>1)+ca(l>2):""}</span></button>`}).join("")}</div>${r?`<p>${t.boss.name} is beaten!</p>`:s?`<p>At the end: ${t.boss.name}</p>`:""}</section>`}).join("")}</div>`);let e=We("#sheet .now");e&&e.scrollIntoView({block:"center"})}function kx(){st="menu",pa("album",`<header><button class="sq" data-a="home" aria-label="Home">${zo}</button><h2>My cards</h2><span>${Mx()}/${ko.length}</span></header><div class="grid">${[...ko].sort((n,e)=>dr(e.id)-dr(n.id)).map(n=>{let e=Hu(n),t=dr(n.id);return`<figure class="${t?"":"no"} t${n.tier}" style="--c:${Wn[e].c};--i:${Wn[e].i}"><img src="${Wu(n.id)}" alt="" loading="lazy"><em>${Ao(e)}</em><figcaption>${t?n.name:"?"}</figcaption>${t>1?`<b>${"\u2605".repeat(Dt(3,t-1))}</b>`:""}</figure>`}).join("")}</div>`)}var Xl=null;function Px(){st="menu";let n=ha(),e=Ne.gift.d!==n;e&&(Ne.gift={d:n,n:Ne.gift.n+1},Ne.packs++,Ur());let t=(Ne.gift.n-1)%7;if(!Ne.packs){pa("gift",`<div class="card"><h2>All open!</h2><p class="tip">Come back tomorrow for another gift.</p>${hx(t)}<div class="btns"><button class="sq" data-a="home" aria-label="Home">${zo}</button><button class="big" data-a="play1">Play</button></div></div>`),is("back");return}let i=e&&t===6,s=Fu(ko.filter(o=>i?o.tier!=="r":o.tier!=="l"||Math.random()<.2)),r=s.filter(o=>!dr(o.id)),a=[];for(;a.length<3;)a.push((Math.random()<.75&&r.length?r:s).find(o=>!a.includes(o))||s.find(o=>!a.includes(o)));Xl=a,pa("gift",`<div class="card ${i?"gold":""}"><h2>Pick one!</h2><div class="backs">${a.map((o,c)=>`<button data-open="${c}" aria-label="Card ${c+1}"><span>?</span></button>`).join("")}</div>${hx(t)}</div>`),is("gift")}var hx=n=>`<ol class="week">${[0,1,2,3,4,5,6].map(e=>`<li class="${e<=n?"on":""}">${e===6?Sx:e+1}</li>`).join("")}</ol>`;function LS(n){if(!Xl)return;let e=Xl[n],t=dr(e.id);Ne.own[e.id]=t+1,Ne.packs--,Ur(),Ce.win(),ct.confetti(0,2,90);let i=Xl;Xl=null,document.querySelectorAll(".backs button").forEach((s,r)=>{let a=i[r],o=Hu(a);s.disabled=!0,s.className=(r===n?"got":"other")+" t"+a.tier,s.style.setProperty("--c",Wn[o].c),s.style.setProperty("--i",Wn[o].i),s.innerHTML=`<img src="${Wu(a.id)}" alt=""><em>${Ao(o)}${Wn[o].n}</em><small>${a.name}</small>`}),We("#sheet h2").textContent=t?e.name+" is stronger now!":e.name+" joins your team!",We("#sheet .card").insertAdjacentHTML("beforeend",`<div class="btns"><button class="sq" data-a="home" aria-label="Home">${zo}</button>${Ne.packs?'<button class="big gift" data-a="gift">One more!</button>':'<button class="big" data-a="play1">Play</button>'}</div>`)}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;if(Rp(),e.dataset.pick!==void 0){if(!ts||ts.t<.25)return;Ce.ui(),fa=fr.c[+e.dataset.pick];return}if(Ce.ui(),e.dataset.open!==void 0)return LS(+e.dataset.open);if(e.dataset.lv)return hr(Fr(+e.dataset.lv));let t=e.dataset.a;t==="play"&&Ex(),t==="play1"&&hr(Fr(Oe&&Oe.n&&Ne.lv[Oe.n]&&Oe.n<Mo&&st==="end"&&!Oe.day?Oe.n+1:Io())),t==="again"&&hr(Oe),t==="home"&&$p(),t==="map"&&Cx(),t==="album"&&kx(),t==="gift"&&Px(),t==="daily"&&hr(Ip(ha())),t==="train"&&hr(Ax()),t==="skip"&&(Ne.trained=!0,Ur(),Yp(),We("#swipe").hidden=We("#tell").hidden=!0,document.body.classList.remove("tv","rew"),hr(Fr(Io()))),t==="mus"&&(Ne.music=!Ne.music,Ur(),kp(Ne.music),e.classList.toggle("off",!Ne.music)),t==="snd"&&(Ne.sound=!Ne.sound,Ur(),Cp(Ne.sound),e.classList.toggle("off",!Ne.sound))});async function IS(){let[n]=await Promise.all([fetch("../street-3v3/people.bin?v=1").then(t=>t.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await Pg(n),tS();let e=mp();j=Eo({...e.look,boots:"#ffe600"},Nu,10,e.name),cn=Eo(e.look,{a:"#ff8a1f",b:"#1b2250",shorts:"#1b2250",socks:"#ff8a1f",style:"plain",boots:"#fff"},1,e.name),cn.gk=!0,cn.on=!1,_x=Array.from({length:10},()=>{let t=new He(new $n(.065,10,8),new Et({color:"#ffffff",transparent:!0,opacity:.9,fog:!1}));return t.visible=!1,Ri.add(t),t}),We("#ics").innerHTML=`<button data-a="mus" class="${Ne.music?"":"off"}" aria-label="Music">${Jd.music}</button><button data-a="snd" class="${Ne.sound?"":"off"}" aria-label="Sound">${Jd.sound}</button>`,Cp(Ne.sound),kp(Ne.music);for(let t of["pointerdown","pointerup","touchend"])addEventListener(t,()=>Rp(),{passive:!0});TS(),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("visibilitychange",()=>Wb(document.hidden)),ct.size(),$p(),await hn.ready,We("#load").remove(),Bb(["goal","shot","skill","save","kick","emmagoal","cross"]),kr||ct.run(wx,()=>st==="play")}IS().catch(n=>{console.error(n),We("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again.</span>"});kr&&(window.__g={get mode(){return st},get tr(){return Fn},get foes(){return fe},get gk(){return Ye},get me(){return j},get frozen(){return ts},get station(){return fr},get plan(){return si},get err(){return Ql},get hearts(){return Br},get LV(){return Oe},get aimMode(){return Ti},get meeting(){return _s},get ringIn(){return Ai},tick:wx,G:ct,S:Ne,start:hr,win:n=>Vs(n).win,level:Fr,daily:Ip,play:Ex,home:$p,road:Cx,album:kx,gift:Px,B:J,reaches:xx,WORLDS:cr,COUNT:Mo,all:qn,pick:n=>{fa=fr.c.find(e=>e.k===n)},shoot:n=>{Co=n},aim:n=>{Rn=n},tapIt:()=>{$l=!0},swipe:n=>{ys=n},get rec(){return ss.length},get B1(){return J.f&&{t:J.f.t,T:J.f.T}}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
