(()=>{var zx=Object.defineProperty;var yf=(i,t)=>{for(var e in t)zx(i,e,{get:t[e],enumerable:!0})};var tl={};yf(tl,{CONTACT:()=>hs,DIVE_AT:()=>Jd,KICKLEN:()=>Oo,angle:()=>fn,cheer:()=>ip,dive:()=>Zd,holdBall:()=>jd,idle:()=>xn,key:()=>Se,lerpPose:()=>Ys,mix:()=>rt,poke:()=>du,run:()=>qd,sat:()=>On,slide:()=>tp,ss:()=>kt,stepover:()=>np,strideRate:()=>Kd,strike:()=>RM,stumble:()=>ep,throwBall:()=>$d});var r0=0,$f=1,o0=2;var Lo=1,a0=2,Wa=3,Yr=0,vn=1,Nn=2,ur=0,Xa=1,fr=2,td=3,ed=4,l0=5;var Fo=100,c0=101,A0=102,h0=103,u0=104,f0=200,d0=201,p0=202,m0=203,nd=204,id=205,g0=206,v0=207,x0=208,y0=209,w0=210,_0=211,b0=212,M0=213,S0=214,zA=0,UA=1,kA=2,Da=3,NA=4,OA=5,GA=6,HA=7,hh=0,T0=1,E0=2,Vs=0,lc=1,cc=2,Ac=3,hc=4,uc=5,fc=6,zo=7,Qf="attached",C0="detached",sd=300,Uo=301,Ya=302,uh=303,fh=304,kr=1e3,ks=1001,VA=1002,kn=1003,P0=1004;var dc=1005;var gi=1006,dh=1007;var Ts=1008;var ki=1009,rd=1010,od=1011,qa=1012,ph=1013,Es=1014,ji=1015,En=1016,mh=1017,gh=1018,ko=1020,ad=35902,ld=35899,cd=1021,Ad=1022,cs=1023,cr=1026,dr=1027,vh=1028,xh=1029,qr=1030,yh=1031;var wh=1033,pc=33776,mc=33777,gc=33778,vc=33779,_h=35840,bh=35841,Mh=35842,Sh=35843,Th=36196,Eh=37492,Ch=37496,Ph=37488,Bh=37489,xc=37490,Rh=37491,Ih=37808,Dh=37809,Lh=37810,Fh=37811,zh=37812,Uh=37813,kh=37814,Nh=37815,Oh=37816,Gh=37817,Hh=37818,Vh=37819,Qh=37820,Wh=37821,Xh=36492,Yh=36494,qh=36495,Kh=36283,Jh=36284,yc=36285,Zh=36286;var Gl=2300,QA=2301,LA=2302,Wf=2303,Xf=2400,Yf=2401,qf=2402;var B0=3200;var wc=0,R0=1,pr="",qn="srgb",Hl="srgb-linear",Vl="linear",Me="srgb";var FA=7680;var I0=519,D0=512,L0=513,F0=514,hd=515,z0=516,U0=517,ud=518,fd=519,dd=35044;var pd="300 es",ls=2e3,La=2001;function Ux(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ql(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=Ql("canvas");return i.style.display="block",i}var bm={},Fa=null;function Wl(...i){let t="THREE."+i.shift();Fa?Fa("log",t,...i):console.log(t,...i)}function N0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=N0(i);let t="THREE."+i.shift();if(Fa)Fa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=N0(i);let t="THREE."+i.shift();if(Fa)Fa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kl(...i){let t=i.join(" ");t in bm||(bm[t]=!0,Qt(...i))}function O0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var G0={[zA]:zA,[kA]:GA,[NA]:NA,[Da]:OA,[UA]:UA,[GA]:kA,[HA]:HA,[OA]:Da},Ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mm=1234567,Nl=Math.PI/180,za=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function md(i,t){return(i%t+t)%t}function Nx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ox(i,t,e){return i!==t?(e-i)/(t-i):0}function Ol(i,t,e){return(1-e)*i+e*t}function Gx(i,t,e,n){return Ol(i,t,1-Math.exp(-e*n))}function Hx(i,t=1){return t-Math.abs(md(i,t*2)-t)}function Vx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xx(i,t){return i+Math.random()*(t-i)}function Yx(i){return i*(.5-Math.random())}function qx(i){i!==void 0&&(Mm=i);let t=Mm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kx(i){return i*Nl}function Jx(i){return i*za}function Zx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $x(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*A,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*A,a*l);break;case"XZX":i.set(a*A,c*d,c*f,a*l);break;case"YXY":i.set(c*f,a*A,c*d,a*l);break;case"ZYZ":i.set(c*d,c*f,a*A,a*l);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xd(i,t){if(t.constructor===Float32Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c={DEG2RAD:Nl,RAD2DEG:za,generateUUID:mr,clamp:ve,euclideanModulo:md,mapLinear:Nx,inverseLerp:Ox,lerp:Ol,damp:Gx,pingpong:Hx,smoothstep:Vx,smootherstep:Qx,randInt:Wx,randFloat:Xx,randFloatSpread:Yx,seededRandom:qx,degToRad:Kx,radToDeg:Jx,isPowerOfTwo:Zx,ceilPowerOfTwo:jx,floorPowerOfTwo:gd,setQuaternionFromProperEuler:$x,normalize:xd,denormalize:vd},Md=class Md{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Md.prototype.isVector2=!0;var Lt=Md,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],d=r[o+2],g=r[o+3];if(u!==g||c!==h||l!==f||A!==d){let m=c*h+l*f+A*d+u*g;m<0&&(h=-h,f=-f,d=-d,g=-g,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),x=Math.sin(y);p=Math.sin(p*y)/x,a=Math.sin(a*y)/x,c=c*p+h*a,l=l*p+f*a,A=A*p+d*a,u=u*p+g*a}else{c=c*p+h*a,l=l*p+f*a,A=A*p+d*a,u=u*p+g*a;let y=1/Math.sqrt(c*c+l*l+A*A+u*u);c*=y,l*=y,A*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],u=r[o],h=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+A*u+c*f-l*h,t[e+1]=c*d+A*h+l*u-a*f,t[e+2]=l*d+A*f+a*h-c*u,t[e+3]=A*d-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),u=a(r/2),h=c(n/2),f=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=h*A*u+l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u-h*f*d;break;case"YXZ":this._x=h*A*u+l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u+h*f*d;break;case"ZXY":this._x=h*A*u-l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u-h*f*d;break;case"ZYX":this._x=h*A*u-l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u+h*f*d;break;case"YZX":this._x=h*A*u+l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u-h*f*d;break;case"XZY":this._x=h*A*u-l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u+h*f*d;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],u=e[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sd=class Sd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*A,this.y=n+c*A+a*l-r*u,this.z=s+c*u+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wf.copy(this).projectOnVector(t),this.sub(wf)}reflect(t){return this.sub(wf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;var k=Sd,wf=new k,Sm=new ln,Td=class Td{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],u=n[7],h=n[2],f=n[5],d=n[8],g=s[0],m=s[3],p=s[6],y=s[1],x=s[4],w=s[7],E=s[2],S=s[5],v=s[8];return r[0]=o*g+a*y+c*E,r[3]=o*m+a*x+c*S,r[6]=o*p+a*w+c*v,r[1]=l*g+A*y+u*E,r[4]=l*m+A*x+u*S,r[7]=l*p+A*w+u*v,r[2]=h*g+f*y+d*E,r[5]=h*m+f*x+d*S,r[8]=h*p+f*w+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],u=A*o-a*l,h=a*c-A*r,f=l*r-o*c,d=e*u+n*h+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*l-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(A*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return kl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_f.makeScale(t,e)),this}rotate(t){return kl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_f.makeRotation(-t)),this}translate(t,e){return kl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_f.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Td.prototype.isMatrix3=!0;var Zt=Td,_f=new Zt,Tm=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t1(){let i={enabled:!0,workingColorSpace:Hl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Ia(s.r),s.g=Ia(s.g),s.b=Ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pr?Vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hl]:{primaries:t,whitePoint:n,transfer:Vl,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var pe=t1();function lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var da,WA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{da===void 0&&(da=Ql("canvas")),da.width=t.width,da.height=t.height;let s=da.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=da}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ql("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(lr(e[n]/255)*255):e[n]=lr(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e1=0,Ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bf(s[o].image)):r.push(bf(s[o]))}else r=bf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?WA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var n1=0,Mf=new k,Jn=class i extends Ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ks,s=ks,r=gi,o=Ts,a=cs,c=ki,l=i.DEFAULT_ANISOTROPY,A=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=mr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case ks:t.x=t.x<0?0:1;break;case VA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case ks:t.y=t.y<0?0:1;break;case VA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=sd;Jn.DEFAULT_ANISOTROPY=1;var Ed=class Ed{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],u=c[8],h=c[1],f=c[5],d=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(A-h)<.01&&Math.abs(u-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(A+h)<.1&&Math.abs(u+g)<.1&&Math.abs(d+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,w=(f+1)/2,E=(p+1)/2,S=(A+h)/4,v=(u+g)/4,M=(d+m)/4;return x>w&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=v/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-g)*(u-g)+(h-A)*(h-A));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-g)/y,this.z=(h-A)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;var Ie=Ed,XA=class extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends XA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xl=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var YA=class extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ah=class Ah{constructor(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,m)}set(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=A,p[10]=u,p[14]=h,p[3]=f,p[7]=d,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ah().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pa.setFromMatrixColumn(t,0).length(),r=1/pa.setFromMatrixColumn(t,1).length(),o=1/pa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*A,f=o*u,d=a*A,g=a*u;e[0]=c*A,e[4]=-c*u,e[8]=l,e[1]=f+d*l,e[5]=h-g*l,e[9]=-a*c,e[2]=g-h*l,e[6]=d+f*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*A,f=c*u,d=l*A,g=l*u;e[0]=h+g*a,e[4]=d*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*A,e[9]=-a,e[2]=f*a-d,e[6]=g+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*A,f=c*u,d=l*A,g=l*u;e[0]=h-g*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*A,e[9]=g-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*A,f=o*u,d=a*A,g=a*u;e[0]=c*A,e[4]=d*l-f,e[8]=h*l+g,e[1]=c*u,e[5]=g*l+h,e[9]=f*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,f=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=g-h*u,e[8]=d*u+f,e[1]=u,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*u+d,e[10]=h-g*u}else if(t.order==="XZY"){let h=o*c,f=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=-u,e[8]=l*A,e[1]=h*u+g,e[5]=o*A,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*A,e[10]=g*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i1,t,s1)}lookAt(t,e,n){let s=this.elements;return qi.subVectors(t,e),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),Dr.crossVectors(n,qi),Dr.lengthSq()===0&&(Math.abs(n.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),Dr.crossVectors(n,qi)),Dr.normalize(),aA.crossVectors(qi,Dr),s[0]=Dr.x,s[4]=aA.x,s[8]=qi.x,s[1]=Dr.y,s[5]=aA.y,s[9]=qi.y,s[2]=Dr.z,s[6]=aA.z,s[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],u=n[5],h=n[9],f=n[13],d=n[2],g=n[6],m=n[10],p=n[14],y=n[3],x=n[7],w=n[11],E=n[15],S=s[0],v=s[4],M=s[8],L=s[12],R=s[1],I=s[5],N=s[9],O=s[13],C=s[2],V=s[6],W=s[10],G=s[14],tt=s[3],B=s[7],H=s[11],Y=s[15];return r[0]=o*S+a*R+c*C+l*tt,r[4]=o*v+a*I+c*V+l*B,r[8]=o*M+a*N+c*W+l*H,r[12]=o*L+a*O+c*G+l*Y,r[1]=A*S+u*R+h*C+f*tt,r[5]=A*v+u*I+h*V+f*B,r[9]=A*M+u*N+h*W+f*H,r[13]=A*L+u*O+h*G+f*Y,r[2]=d*S+g*R+m*C+p*tt,r[6]=d*v+g*I+m*V+p*B,r[10]=d*M+g*N+m*W+p*H,r[14]=d*L+g*O+m*G+p*Y,r[3]=y*S+x*R+w*C+E*tt,r[7]=y*v+x*I+w*V+E*B,r[11]=y*M+x*N+w*W+E*H,r[15]=y*L+x*O+w*G+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],u=t[6],h=t[10],f=t[14],d=t[3],g=t[7],m=t[11],p=t[15],y=c*f-l*h,x=a*f-l*u,w=a*h-c*u,E=o*f-l*A,S=o*h-c*A,v=o*u-a*A;return e*(g*y-m*x+p*w)-n*(d*y-m*E+p*S)+s*(d*x-g*E+p*v)-r*(d*w-g*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],u=t[9],h=t[10],f=t[11],d=t[12],g=t[13],m=t[14],p=t[15],y=e*a-n*o,x=e*c-s*o,w=e*l-r*o,E=n*c-s*a,S=n*l-r*a,v=s*l-r*c,M=A*g-u*d,L=A*m-h*d,R=A*p-f*d,I=u*m-h*g,N=u*p-f*g,O=h*p-f*m,C=y*O-x*N+w*I+E*R-S*L+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/C;return t[0]=(a*O-c*N+l*I)*V,t[1]=(s*N-n*O-r*I)*V,t[2]=(g*v-m*S+p*E)*V,t[3]=(h*S-u*v-f*E)*V,t[4]=(c*R-o*O-l*L)*V,t[5]=(e*O-s*R+r*L)*V,t[6]=(m*w-d*v-p*x)*V,t[7]=(A*v-h*w+f*x)*V,t[8]=(o*N-a*R+l*M)*V,t[9]=(n*R-e*N-r*M)*V,t[10]=(d*S-g*w+p*y)*V,t[11]=(u*w-A*S-f*y)*V,t[12]=(a*L-o*I-c*M)*V,t[13]=(e*I-n*L+s*M)*V,t[14]=(g*x-d*E-m*y)*V,t[15]=(A*E-u*x+h*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,u=a+a,h=r*l,f=r*A,d=r*u,g=o*A,m=o*u,p=a*u,y=c*l,x=c*A,w=c*u,E=n.x,S=n.y,v=n.z;return s[0]=(1-(g+p))*E,s[1]=(f+w)*E,s[2]=(d-x)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(d+x)*v,s[9]=(m-y)*v,s[10]=(1-(h+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pa.set(s[0],s[1],s[2]).length(),a=pa.set(s[4],s[5],s[6]).length(),c=pa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ys.copy(this);let l=1/o,A=1/a,u=1/c;return ys.elements[0]*=l,ys.elements[1]*=l,ys.elements[2]*=l,ys.elements[4]*=A,ys.elements[5]*=A,ys.elements[6]*=A,ys.elements[8]*=u,ys.elements[9]*=u,ys.elements[10]*=u,e.setFromRotationMatrix(ys),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ls,c=!1){let l=this.elements,A=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(c)d=r/(o-r),g=o*r/(o-r);else if(a===ls)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===La)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ls,c=!1){let l=this.elements,A=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),d,g;if(c)d=1/(o-r),g=o/(o-r);else if(a===ls)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===La)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ah.prototype.isMatrix4=!0;var Wt=Ah,pa=new k,ys=new Wt,i1=new k(0,0,0),s1=new k(1,1,1),Dr=new k,aA=new k,qi=new k,Cm=new Wt,Pm=new ln,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Yl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r1=0,Bm=new k,ma=new ln,nr=new Wt,lA=new k,Cl=new k,o1=new k,a1=new ln,Rm=new k(1,0,0),Im=new k(0,1,0),Dm=new k(0,0,1),Lm={type:"added"},l1={type:"removed"},ga={type:"childadded",child:null},Sf={type:"childremoved",child:null},un=class i extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Fi,n=new ln,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(Rm,t)}rotateY(t){return this.rotateOnAxis(Im,t)}rotateZ(t){return this.rotateOnAxis(Dm,t)}translateOnAxis(t,e){return Bm.copy(t).applyQuaternion(this.quaternion),this.position.add(Bm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rm,t)}translateY(t){return this.translateOnAxis(Im,t)}translateZ(t){return this.translateOnAxis(Dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lA.copy(t):lA.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Cl,lA,this.up):nr.lookAt(lA,Cl,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),ma.setFromRotationMatrix(nr),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lm),ga.child=t,this.dispatchEvent(ga),ga.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l1),Sf.child=t,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lm),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,t,o1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cl,a1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new k(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let A=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=A.position.distanceTo(u.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},H0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},cA={h:0,s:0,l:0};function Tf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=md(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=H0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return pe.workingToColorSpace(ci.copy(this),t),Math.round(ve(ci.r*255,0,255))*65536+Math.round(ve(ci.g*255,0,255))*256+Math.round(ve(ci.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(ci.copy(this),e);let n=ci.r,s=ci.g,r=ci.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=A<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=qn){pe.workingToColorSpace(ci.copy(this),t);let e=ci.r,n=ci.g,s=ci.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Lr),this.setHSL(Lr.h+t,Lr.s+e,Lr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Lr),t.getHSL(cA);let n=Ol(Lr.h,cA.h,e),s=Ol(Lr.s,cA.s,e),r=Ol(Lr.l,cA.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new bt;bt.NAMES=H0;var Eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ws=new k,ir=new k,Ef=new k,sr=new k,va=new k,xa=new k,Fm=new k,Cf=new k,Pf=new k,Bf=new k,Rf=new Ie,If=new Ie,Df=new Ie,ar=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ws.subVectors(t,e),s.cross(ws);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ws.subVectors(s,e),ir.subVectors(n,e),Ef.subVectors(t,e);let o=ws.dot(ws),a=ws.dot(ir),c=ws.dot(Ef),l=ir.dot(ir),A=ir.dot(Ef),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-a*A)*h,d=(o*A-a*c)*h;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,sr.x),c.addScaledVector(o,sr.y),c.addScaledVector(a,sr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rf.setScalar(0),If.setScalar(0),Df.setScalar(0),Rf.fromBufferAttribute(t,e),If.fromBufferAttribute(t,n),Df.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rf,r.x),o.addScaledVector(If,r.y),o.addScaledVector(Df,r.z),o}static isFrontFacing(t,e,n,s){return ws.subVectors(n,e),ir.subVectors(t,e),ws.cross(ir).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ws.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),ws.cross(ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;va.subVectors(s,n),xa.subVectors(r,n),Cf.subVectors(t,n);let c=va.dot(Cf),l=xa.dot(Cf);if(c<=0&&l<=0)return e.copy(n);Pf.subVectors(t,s);let A=va.dot(Pf),u=xa.dot(Pf);if(A>=0&&u<=A)return e.copy(s);let h=c*u-A*l;if(h<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(va,o);Bf.subVectors(t,r);let f=va.dot(Bf),d=xa.dot(Bf);if(d>=0&&f<=d)return e.copy(r);let g=f*l-c*d;if(g<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(xa,a);let m=A*d-f*u;if(m<=0&&u-A>=0&&f-d>=0)return Fm.subVectors(r,s),a=(u-A)/(u-A+(f-d)),e.copy(s).addScaledVector(Fm,a);let p=1/(m+g+h);return o=g*p,a=h*p,e.copy(n).addScaledVector(va,o).addScaledVector(xa,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_s.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_s.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_s.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_s):_s.fromBufferAttribute(r,o),_s.applyMatrix4(t.matrixWorld),this.expandByPoint(_s);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),AA.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),AA.copy(n.boundingBox)),AA.applyMatrix4(t.matrixWorld),this.union(AA)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_s),_s.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pl),hA.subVectors(this.max,Pl),ya.subVectors(t.a,Pl),wa.subVectors(t.b,Pl),_a.subVectors(t.c,Pl),Fr.subVectors(wa,ya),zr.subVectors(_a,wa),bo.subVectors(ya,_a);let e=[0,-Fr.z,Fr.y,0,-zr.z,zr.y,0,-bo.z,bo.y,Fr.z,0,-Fr.x,zr.z,0,-zr.x,bo.z,0,-bo.x,-Fr.y,Fr.x,0,-zr.y,zr.x,0,-bo.y,bo.x,0];return!Lf(e,ya,wa,_a,hA)||(e=[1,0,0,0,1,0,0,0,1],!Lf(e,ya,wa,_a,hA))?!1:(uA.crossVectors(Fr,zr),e=[uA.x,uA.y,uA.z],Lf(e,ya,wa,_a,hA))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_s).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_s).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rr=[new k,new k,new k,new k,new k,new k,new k,new k],_s=new k,AA=new Ms,ya=new k,wa=new k,_a=new k,Fr=new k,zr=new k,bo=new k,Pl=new k,hA=new k,uA=new k,Mo=new k;function Lf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mo.fromArray(i,r);let a=s.x*Math.abs(Mo.x)+s.y*Math.abs(Mo.y)+s.z*Math.abs(Mo.z),c=t.dot(Mo),l=e.dot(Mo),A=n.dot(Mo);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var gn=new k,fA=new Lt,A1=0,he=class extends Ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=t!==void 0?jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fA.fromBufferAttribute(this,e),fA.applyMatrix3(t),this.setXY(e,fA.x,fA.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xd(t,this.array)}};var ql=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kl=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},h1=new Ms,Bl=new k,Ff=new k,zi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):h1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bl.subVectors(t,this.center);let e=Bl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ff.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bl.copy(t.center).add(Ff)),this.expandByPoint(Bl.copy(t.center).sub(Ff))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u1=0,as=new Wt,zf=new un,ba=new k,Ki=new Ms,Rl=new Ms,Un=new k,De=class i extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ux(t)?Kl:ql)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return as.makeRotationFromQuaternion(t),this.applyMatrix4(as),this}rotateX(t){return as.makeRotationX(t),this.applyMatrix4(as),this}rotateY(t){return as.makeRotationY(t),this.applyMatrix4(as),this}rotateZ(t){return as.makeRotationZ(t),this.applyMatrix4(as),this}translate(t,e,n){return as.makeTranslation(t,e,n),this.applyMatrix4(as),this}scale(t,e,n){return as.makeScale(t,e,n),this.applyMatrix4(as),this}lookAt(t){return zf.lookAt(t),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ki.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ki.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rl.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(Ki.min,Rl.min),Ki.expandByPoint(Un),Un.addVectors(Ki.max,Rl.max),Ki.expandByPoint(Un)):(Ki.expandByPoint(Rl.min),Ki.expandByPoint(Rl.max))}Ki.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)Un.fromBufferAttribute(a,l),c&&(ba.fromBufferAttribute(t,l),Un.add(ba)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new k,c[L]=new k;let A=new k,u=new k,h=new k,f=new Lt,d=new Lt,g=new Lt,m=new k,p=new k;function y(L,R,I){l[L]=l[R]=l[I]=1,A.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,I),u.sub(A),h.sub(A),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[L].add(m),a[R].add(m),a[I].add(m),c[L].add(p),c[R].add(p),c[I].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,R=x.length;L<R;++L){let I=x[L],N=I.start,O=I.count;for(let C=N,V=N+O;C<V;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new k,E=new k,S=new k,v=new k;function M(L){S.fromBufferAttribute(s,L),v.copy(S);let R=a[L];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),E.crossVectors(v,R);let N=E.dot(c[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,N)}for(let L=0,R=n.count;L<R;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,A=new k,u=new k;if(t)for(let h=0,f=t.count;h<f;h+=3){let d=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(A),c.add(A),l.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),n.setXYZ(h+0,A.x,A.y,A.z),n.setXYZ(h+1,A.x,A.y,A.z),n.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,u=a.normalized,h=new l.constructor(c.length*A),f=0,d=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*A;for(let p=0;p<A;p++)h[d++]=l[f++]}return new he(h,A,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,u=l.length;A<u;A++){let h=l[A],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],u=r[l];for(let h=0,f=u.length;h<f;h++)A.push(u[h].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dd,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mi=new k,Or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix4(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.applyNormalMatrix(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.transformDirection(t),this.setXYZ(e,mi.x,mi.y,mi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xd(t,this.data.array)}},Uf=new k,f1=new k,d1=new Zt,bs=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uf.subVectors(n,e).cross(f1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d1.getNormalMatrix(t),s=this.coplanarPoint(Uf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p1=0,Ss=class extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Xa,this.side=Yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=I0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=FA,this.stencilZFail=FA,this.stencilZPass=FA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Po=class extends Ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ma,Il=new k,Sa=new k,Ta=new k,Ea=new Lt,Dl=new Lt,V0=new Wt,dA=new k,Ll=new k,pA=new k,Um=new Lt,kf=new Lt,km=new Lt,Na=class extends un{constructor(t=new Po){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Co(e,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new Or(n,3,0,!1)),Ma.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Ma,this.material=t,this.center=new Lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),V0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-Ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mA(dA.set(-.5,-.5,0),Ta,o,Sa,s,r),mA(Ll.set(.5,-.5,0),Ta,o,Sa,s,r),mA(pA.set(.5,.5,0),Ta,o,Sa,s,r),Um.set(0,0),kf.set(1,0),km.set(1,1);let a=t.ray.intersectTriangle(dA,Ll,pA,!1,Il);if(a===null&&(mA(Ll.set(-.5,.5,0),Ta,o,Sa,s,r),kf.set(0,1),a=t.ray.intersectTriangle(dA,pA,Ll,!1,Il),a===null))return;let c=t.ray.origin.distanceTo(Il);c<t.near||c>t.far||e.push({distance:c,point:Il.clone(),uv:ar.getInterpolation(Il,dA,Ll,pA,Um,kf,km,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function mA(i,t,e,n,s,r){Ea.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dl.x=r*Ea.x-s*Ea.y,Dl.y=s*Ea.x+r*Ea.y):Dl.copy(Ea),i.copy(t),i.x+=Dl.x,i.y+=Dl.y,i.applyMatrix4(V0)}var or=new k,Nf=new k,gA=new k,vA=new k,Oa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(or.copy(this.origin).addScaledVector(this.direction,e),or.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nf.copy(t).add(e).multiplyScalar(.5),gA.copy(e).sub(t).normalize(),vA.copy(this.origin).sub(Nf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gA),a=vA.dot(this.direction),c=-vA.dot(gA),l=vA.lengthSq(),A=Math.abs(1-o*o),u,h,f,d;if(A>0)if(u=o*c-a,h=o*a-c,d=r*A,u>=0)if(h>=-d)if(h<=d){let g=1/A;u*=g,h*=g,f=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-d?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=d?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nf).addScaledVector(gA,h),f}intersectSphere(t,e){if(t.radius<0)return null;or.subVectors(t.center,this.origin);let n=or.dot(this.direction),s=or.dot(or)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),A>=0?(r=(t.min.y-h.y)*A,o=(t.max.y-h.y)*A):(r=(t.max.y-h.y)*A,o=(t.min.y-h.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,or)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,u=t.x-o.x,h=t.y-o.y,f=t.z-o.z,d=e.x-o.x,g=e.y-o.y,m=e.z-o.z,p=n.x-o.x,y=n.y-o.y,x=n.z-o.z,w=Math.abs(c),E=Math.abs(l),S=Math.abs(A),v,M,L,R,I,N,O,C,V,W,G,tt;if(w>=E&&w>=S?(L=c,N=u,V=d,tt=p,c>=0?(v=l,M=A,R=h,I=f,O=g,C=m,W=y,G=x):(v=A,M=l,R=f,I=h,O=m,C=g,W=x,G=y)):E>=S?(L=l,N=h,V=g,tt=y,l>=0?(v=A,M=c,R=f,I=u,O=m,C=d,W=x,G=p):(v=c,M=A,R=u,I=f,O=d,C=m,W=p,G=x)):(L=A,N=f,V=m,tt=x,A>=0?(v=c,M=l,R=u,I=h,O=d,C=g,W=p,G=y):(v=l,M=c,R=h,I=u,O=g,C=d,W=y,G=p)),L===0)return null;let B=v/L,H=M/L,Y=1/L,ot=R-B*N,Et=I-H*N,Z=O-B*V,at=C-H*V,ut=W-B*tt,Bt=G-H*tt,_t=ut*at-Bt*Z,Kt=ot*Bt-Et*ut,He=Z*Et-at*ot;if(s){if(_t<0||Kt<0||He<0)return null}else if((_t<0||Kt<0||He<0)&&(_t>0||Kt>0||He>0))return null;let zt=_t+Kt+He;if(zt===0)return null;let ce=Y*(_t*N+Kt*V+He*tt);return(zt>0?ce<0:ce>0)?null:this.at(ce/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nm=new Wt,So=new Oa,xA=new zi,Om=new k,yA=new k,wA=new k,_A=new k,Of=new k,bA=new k,Gm=new k,MA=new k,Ee=class extends un{constructor(t=new De,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bA.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=a[c],u=r[c];A!==0&&(Of.fromBufferAttribute(u,t),o?bA.addScaledVector(Of,A):bA.addScaledVector(Of.sub(e),A))}e.add(bA)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xA.copy(n.boundingSphere),xA.applyMatrix4(r),So.copy(t.ray).recast(t.near),!(xA.containsPoint(So.origin)===!1&&(So.intersectSphere(xA,Om)===null||So.origin.distanceToSquared(Om)>(t.far-t.near)**2))&&(Nm.copy(r).invert(),So.copy(t.ray).applyMatrix4(Nm),!(n.boundingBox!==null&&So.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,So)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,E=x;w<E;w+=3){let S=a.getX(w),v=a.getX(w+1),M=a.getX(w+2);s=SA(this,p,t,n,l,A,u,S,v,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=d,p=g;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),w=a.getX(m+2);s=SA(this,o,t,n,l,A,u,y,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,E=x;w<E;w+=3){let S=w,v=w+1,M=w+2;s=SA(this,p,t,n,l,A,u,S,v,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=d,p=g;m<p;m+=3){let y=m,x=m+1,w=m+2;s=SA(this,o,t,n,l,A,u,y,x,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function m1(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yr,a),c===null)return null;MA.copy(a),MA.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(MA);return l<e.near||l>e.far?null:{distance:l,point:MA.clone(),object:i}}function SA(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,yA),i.getVertexPosition(c,wA),i.getVertexPosition(l,_A);let A=m1(i,t,e,n,yA,wA,_A,Gm);if(A){let u=new k;ar.getBarycoord(Gm,yA,wA,_A,u),s&&(A.uv=ar.getInterpolatedAttribute(s,a,c,l,u,new Lt)),r&&(A.uv1=ar.getInterpolatedAttribute(r,a,c,l,u,new Lt)),o&&(A.normal=ar.getInterpolatedAttribute(o,a,c,l,u,new k),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new k,materialIndex:0};ar.getNormal(yA,wA,_A,h.normal),A.face=h,A.barycoord=u}return A}var Fl=new Ie,Hm=new Ie,Vm=new Ie,g1=new Ie,Qm=new Wt,TA=new k,Gf=new zi,Wm=new Wt,Hf=new Oa,Jl=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qf,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ms),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,TA),this.boundingBox.expandByPoint(TA)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,TA),this.boundingSphere.expandByPoint(TA)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gf.copy(this.boundingSphere),Gf.applyMatrix4(s),t.ray.intersectsSphere(Gf)!==!1&&(Wm.copy(s).invert(),Hf.copy(t.ray).applyMatrix4(Wm),!(this.boundingBox!==null&&Hf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Hm.fromBufferAttribute(s.attributes.skinIndex,t),Vm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Fl.copy(e),e.set(0,0,0,0)):(Fl.set(e.x,e.y,e.z,1),e.set(0,0,0)),Fl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Vm.getComponent(r);if(o!==0){let a=Hm.getComponent(r);Qm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(g1.copy(Fl).applyMatrix4(Qm),o)}}return e.isVector4&&(e.w=Fl.w),e.applyMatrix4(this.bindMatrixInverse)}},Bo=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ga=class extends Jn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=kn,A=kn,u,h){super(null,o,a,c,l,A,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xm=new Wt,v1=new Wt,Zl=class i{constructor(t=[],e=[]){this.uuid=mr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:v1;Xm.multiplyMatrices(a,e[r]),Xm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ga(e,t,t,cs,ji);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Qt("Skeleton: No bone found with UUID:",r),o=new Bo),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ui=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ca=new Wt,Ym=new Wt,EA=[],qm=new Ms,x1=new Wt,zl=new Ee,Ul=new zi,Ro=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ca),qm.copy(t.boundingBox).applyMatrix4(Ca),this.boundingBox.union(qm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ca),Ul.copy(t.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Ul)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zl.geometry=this.geometry,zl.material=this.material,zl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(n),t.ray.intersectsSphere(Ul)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),Ym.multiplyMatrices(n,Ca),zl.matrixWorld=Ym,zl.raycast(t,EA);for(let o=0,a=EA.length;o<a;o++){let c=EA[o];c.instanceId=r,c.object=this,e.push(c)}EA.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,vh,ji));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},To=new zi,y1=new Lt(.5,.5),CA=new k,Gr=class{constructor(t=new bs,e=new bs,n=new bs,s=new bs,r=new bs,o=new bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ls,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],m=r[10],p=r[11],y=r[12],x=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-o,f-A,p-d,E-y).normalize(),s[1].setComponents(l+o,f+A,p+d,E+y).normalize(),s[2].setComponents(l+a,f+u,p+g,E+x).normalize(),s[3].setComponents(l-a,f-u,p-g,E-x).normalize(),n)s[4].setComponents(c,h,m,w).normalize(),s[5].setComponents(l-c,f-h,p-m,E-w).normalize();else if(s[4].setComponents(l-c,f-h,p-m,E-w).normalize(),e===ls)s[5].setComponents(l+c,f+h,p+m,E+w).normalize();else if(e===La)s[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),To.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),To.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(To)}intersectsSprite(t){To.center.set(0,0,0);let e=y1.distanceTo(t.center);return To.radius=.7071067811865476+e,To.applyMatrix4(t.matrixWorld),this.intersectsSphere(To)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(CA.x=s.normal.x>0?t.max.x:t.min.x,CA.y=s.normal.y>0?t.max.y:t.min.y,CA.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(CA)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Km=new Wt,qA=class i{constructor(){this.coordinateSystem=ls,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gr),n[s].setFromProjectionMatrix(Km,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var KA=class extends Ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jm=new Wt,Kf=new Oa,PA=new zi,BA=new k,jl=class extends un{constructor(t=new De,e=new KA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),PA.copy(n.boundingSphere),PA.applyMatrix4(s),PA.radius+=r,t.ray.intersectsSphere(PA)===!1)return;Jm.copy(s).invert(),Kf.copy(t.ray).applyMatrix4(Jm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let d=h,g=f;d<g;d++){let m=l.getX(d);BA.fromBufferAttribute(u,m),Zm(BA,m,c,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=h,g=f;d<g;d++)BA.fromBufferAttribute(u,d),Zm(BA,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zm(i,t,e,n,s,r,o){let a=Kf.distanceSqToPoint(i);if(a<e){let c=new k;Kf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $l=class extends Jn{constructor(t=[],e=Uo,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ar=class extends Jn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hr=class extends Jn{constructor(t,e,n=Es,s,r,o,a=kn,c=kn,l,A=cr,u=1){if(A!==cr&&A!==dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tc=class extends hr{constructor(t,e=Es,n=Uo,s,r,o=kn,a=kn,c,l=cr){let A={width:t,height:t,depth:1},u=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ec=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],u=[],h=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(A,3)),this.setAttribute("uv",new ke(u,2));function d(g,m,p,y,x,w,E,S,v,M,L){let R=w/v,I=E/M,N=w/2,O=E/2,C=S/2,V=v+1,W=M+1,G=0,tt=0,B=new k;for(let H=0;H<W;H++){let Y=H*I-O;for(let ot=0;ot<V;ot++){let Et=ot*R-N;B[g]=Et*y,B[m]=Y*x,B[p]=C,l.push(B.x,B.y,B.z),B[g]=0,B[m]=0,B[p]=S>0?1:-1,A.push(B.x,B.y,B.z),u.push(ot/v),u.push(1-H/M),G+=1}}for(let H=0;H<M;H++)for(let Y=0;Y<v;Y++){let ot=h+Y+V*H,Et=h+Y+V*(H+1),Z=h+(Y+1)+V*(H+1),at=h+(Y+1)+V*H;c.push(ot,Et,at),c.push(Et,Z,at),tt+=6}a.addGroup(f,tt,L),f+=tt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,A=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[h]/t+1)/2,A.y=(o[h+1]/t+1)/2,c.push(A.x,A.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],u=[],h=[],f=[],d=0,g=[],m=n/2,p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(A),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function y(){let w=new k,E=new k,S=0,v=(e-t)/n;for(let M=0;M<=r;M++){let L=[],R=M/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,C=O*c+a,V=Math.sin(C),W=Math.cos(C);E.x=I*V,E.y=-R*n+m,E.z=I*W,u.push(E.x,E.y,E.z),w.set(V,v,W).normalize(),h.push(w.x,w.y,w.z),f.push(O,1-R),L.push(d++)}g.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let R=g[L][M],I=g[L+1][M],N=g[L+1][M+1],O=g[L][M+1];(t>0||L!==0)&&(A.push(R,I,O),S+=3),(e>0||L!==r-1)&&(A.push(I,N,O),S+=3)}l.addGroup(p,S,0),p+=S}function x(w){let E=d,S=new Lt,v=new k,M=0,L=w===!0?t:e,R=w===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),d++;let I=d;for(let N=0;N<=s;N++){let C=N/s*c+a,V=Math.cos(C),W=Math.sin(C);v.x=L*W,v.y=m*R,v.z=L*V,u.push(v.x,v.y,v.z),h.push(0,R,0),S.x=V*.5+.5,S.y=W*.5*R+.5,f.push(S.x,S.y),d++}for(let N=0;N<s;N++){let O=E+N,C=I+N;w===!0?A.push(C,C+1,O):A.push(C+1,C,O),M+=3}l.addGroup(p,M,w===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nc=class i extends Ji{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Zn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,u=t/a,h=e/c,f=[],d=[],g=[],m=[];for(let p=0;p<A;p++){let y=p*h-o;for(let x=0;x<l;x++){let w=x*u-r;d.push(w,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,w=y+l*(p+1),E=y+1+l*(p+1),S=y+1+l*p;f.push(x,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ha=class i extends De{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],A=[],u=t,h=(e-t)/s,f=new k,d=new Lt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,A.push(d.x,d.y)}u+=h}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let y=p+m,x=y,w=y+n+1,E=y+n+2,S=y+1;a.push(x,w,S),a.push(w,E,S)}}this.setIndex(a),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Os=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],u=new k,h=new k,f=[],d=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,w=o+x*a,E=t*Math.cos(w),S=Math.sqrt(t*t-E*E),v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let L=M/e,R=s+L*r;u.x=-S*Math.cos(R),u.y=E,u.z=S*Math.sin(R),d.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),m.push(L+v,1-x),y.push(l++)}A.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=A[p][y+1],w=A[p][y],E=A[p+1][y],S=A[p+1][y+1];(p!==0||o>0)&&f.push(x,w,S),(p!==n-1||c<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function No(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jm(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hi(i){let t={};for(let e=0;e<i.length;e++){let n=No(i[e]);for(let s in n)t[s]=n[s]}return t}function jm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function w1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var gr={clone:No,merge:hi},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=No(t.uniforms),this.uniformsGroups=w1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gs=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Io=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},JA=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ZA=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function RA(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jA=class extends Vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xf,endingEnd:Xf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yf:r=t,a=2*e-n;break;case qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yf:o=t,c=2*n-e;break;case qf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),g=d*d,m=g*d,p=-h*m+2*h*g-h*d,y=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*d+1,x=(-1-f)*m+(1.5+f)*g+.5*d,w=f*m-f*g;for(let E=0;E!==a;++E)r[E]=p*o[A+E]+y*o[l+E]+x*o[c+E]+w*o[u+E];return r}},$A=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),u=1-A;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*A;return r}},th=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends Vr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,u=this.outTangents;if(!A||!u){let d=(n-e)/(s-e),g=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*g+o[c+m]*d;return r}let h=a*2,f=t-1;for(let d=0;d!==a;++d){let g=o[l+d],m=o[c+d],p=f*h+d*2,y=u[p],x=u[p+1],w=t*h+d*2,E=A[w],S=A[w+1],v=S1(n,e,y,E,s);r[d]=Q0(v,g,x,S,m)}return r}};function Q0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function M1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function S1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Q0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=M1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),RA(t.settings)&&(n.settings={inTangents:Pa(t.settings.inTangents,Array),outTangents:Pa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $A(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gl:e=this.InterpolantFactoryMethodDiscrete;break;case QA:e=this.InterpolantFactoryMethodLinear;break;case LA:e=this.InterpolantFactoryMethodSmooth;break;case Wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return QA;case this.InterpolantFactoryMethodSmooth:return LA;case this.InterpolantFactoryMethodBezier:return Wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;RA(this.settings)&&($m(this.settings.inTangents,t),$m(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;RA(this.settings)&&(t0(this.settings.inTangents,t),t0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===LA,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[h+d]||g!==e[f+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,RA(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $m(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function t0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=QA;var Qr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=Gl;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},ic=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Gl;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var oh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,u){return l.push(A,u),this},this.removeHandler=function(A){let u=l.indexOf(A);return u!==-1&&l.splice(u,2),this},this.getHandler=function(A){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],d=l[u+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W0=new oh,ah=class{constructor(t){this.manager=t!==void 0?t:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var sc=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vf=new Wt,e0=new k,n0=new k,lh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;e0.setFromMatrixPosition(t.matrixWorld),e.position.copy(e0),n0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(n0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Vf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},IA=new k,DA=new ln,Us=new k,rc=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ls,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(IA,DA,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(IA,DA,Us.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(IA,DA,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(IA,DA,Us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ur=new k,i0=new Lt,s0=new Lt,Kn=class extends rc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-t/Ur.z)}getViewSize(t,e){return this.getViewBounds(t,i0,s0),e.subVectors(s0,i0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Do=class extends rc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jf=class extends lh{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Jf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var oc=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ba=-90,Ra=1,Qa=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Ba,Ra,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Ba,Ra,t,e);r.layers=this.layers,this.add(r);let o=new Kn(Ba,Ra,t,e);o.layers=this.layers,this.add(o);let a=new Kn(Ba,Ra,t,e);a.layers=this.layers,this.add(a);let c=new Kn(Ba,Ra,t,e);c.layers=this.layers,this.add(c);let l=new Kn(Ba,Ra,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ls)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(u,h,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ch=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ac=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=T1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function T1(){this._document.hidden===!1&&this.reset()}var wd="\\[\\]\\.:\\/",E1=new RegExp("["+wd+"]","g"),_d="[^"+wd+"]",C1="[^"+wd.replace("\\.","")+"]",P1=/((?:WC+[\/:])*)/.source.replace("WC",_d),B1=/(WCOD+)?/.source.replace("WCOD",C1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),D1=new RegExp("^"+P1+B1+R1+I1+"$"),L1=["material","materials","bones","map"],Zf=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=D1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Zf;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m2=new Float32Array(1);var Cd=class Cd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var jf=Cd;function bd(i,t,e,n){let s=F1(n);switch(e){case cd:return i*t;case vh:return i*t/s.components*s.byteLength;case xh:return i*t/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case Ad:return i*t*3/s.components*s.byteLength;case cs:return i*t*4/s.components*s.byteLength;case wh:return i*t*4/s.components*s.byteLength;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case _h:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case Eh:case Ph:case Bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ch:case xc:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xh:case Yh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yc:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F1(i){switch(i){case ki:case rd:return{byteLength:1,components:1};case qa:case od:case En:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Es:case ph:case ji:return{byteLength:4,components:1};case ad:case ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fg(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H1(i){let t=new WeakMap;function e(a,c){let l=a.array,A=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,A),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let A=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,A);else{u.sort((f,d)=>f.start-d.start);let h=0;for(let f=1;f<u.length;f++){let d=u[h],g=u[f];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,d=u.length;f<d;f++){let g=u[f];i.bufferSubData(l,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z1=`#ifdef USE_BATCHING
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
#endif`,j1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ey=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ny=`#ifdef USE_IRIDESCENCE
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
#endif`,iy=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,my=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yy=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Py=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ny=`PhysicalMaterial material;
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
#endif`,Oy=`uniform sampler2D dfgLUT;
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
}`,Gy=`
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jy=`#if defined( USE_POINTS_UV )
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
#endif`,tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ew=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nw=`#if defined( USE_MORPHCOLORS )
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
#endif`,iw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sw=`#ifdef USE_MORPHTARGETS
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
#endif`,rw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ow=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Aw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hw=`#ifdef USE_NORMALMAP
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
#endif`,uw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ww=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_w=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ew=`float getShadowMask() {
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
}`,Cw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pw=`#ifdef USE_SKINNING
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
#endif`,Bw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rw=`#ifdef USE_SKINNING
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
#endif`,Iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Uw=`#ifdef USE_TRANSMISSION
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vw=`uniform sampler2D t2D;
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
}`,Qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ww=`uniform float backgroundBlurriness;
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
}`,Xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qw=`#include <common>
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
}`,Kw=`#if DEPTH_PACKING == 3200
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
}`,Jw=`#define DISTANCE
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
}`,Zw=`#define DISTANCE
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,y_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:V1,alphahash_pars_fragment:Q1,alphamap_fragment:W1,alphamap_pars_fragment:X1,alphatest_fragment:Y1,alphatest_pars_fragment:q1,aomap_fragment:K1,aomap_pars_fragment:J1,batching_pars_vertex:Z1,batching_vertex:j1,begin_vertex:$1,beginnormal_vertex:ty,bsdfs:ey,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:oy,clipping_planes_vertex:ay,color_fragment:ly,color_pars_fragment:cy,color_pars_vertex:Ay,color_vertex:hy,common:uy,defaultnormal_vertex:fy,displacementmap_pars_vertex:dy,displacementmap_vertex:py,emissivemap_fragment:my,emissivemap_pars_fragment:gy,colorspace_fragment:vy,colorspace_pars_fragment:xy,envmap_fragment:yy,envmap_common_pars_fragment:wy,envmap_pars_fragment:_y,envmap_pars_vertex:by,envmap_physical_pars_fragment:Ly,envmap_vertex:My,fog_vertex:Sy,fog_pars_vertex:Ty,fog_fragment:Ey,fog_pars_fragment:Cy,gradientmap_pars_fragment:Py,lightmap_pars_fragment:By,lights_lambert_fragment:Ry,lights_lambert_pars_fragment:Iy,lights_pars_begin:Dy,lights_toon_fragment:Fy,lights_toon_pars_fragment:zy,lights_phong_fragment:Uy,lights_phong_pars_fragment:ky,lights_physical_fragment:Ny,lights_physical_pars_fragment:Oy,lights_fragment_begin:Gy,lights_fragment_maps:Hy,lights_fragment_end:Vy,lightprobes_pars_fragment:Qy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:Yy,logdepthbuf_vertex:qy,map_fragment:Ky,map_pars_fragment:Jy,map_particle_fragment:Zy,map_particle_pars_fragment:jy,metalnessmap_fragment:$y,metalnessmap_pars_fragment:tw,morphinstance_vertex:ew,morphcolor_vertex:nw,morphnormal_vertex:iw,morphtarget_pars_vertex:sw,morphtarget_vertex:rw,normal_fragment_begin:ow,normal_fragment_maps:aw,normal_pars_fragment:lw,normal_pars_vertex:cw,normal_vertex:Aw,normalmap_pars_fragment:hw,clearcoat_normal_fragment_begin:uw,clearcoat_normal_fragment_maps:fw,clearcoat_pars_fragment:dw,iridescence_pars_fragment:pw,opaque_fragment:mw,packing:gw,premultiplied_alpha_fragment:vw,project_vertex:xw,dithering_fragment:yw,dithering_pars_fragment:ww,roughnessmap_fragment:_w,roughnessmap_pars_fragment:bw,shadowmap_pars_fragment:Mw,shadowmap_pars_vertex:Sw,shadowmap_vertex:Tw,shadowmask_pars_fragment:Ew,skinbase_vertex:Cw,skinning_pars_vertex:Pw,skinning_vertex:Bw,skinnormal_vertex:Rw,specularmap_fragment:Iw,specularmap_pars_fragment:Dw,tonemapping_fragment:Lw,tonemapping_pars_fragment:Fw,transmission_fragment:zw,transmission_pars_fragment:Uw,uv_pars_fragment:kw,uv_pars_vertex:Nw,uv_vertex:Ow,worldpos_vertex:Gw,background_vert:Hw,background_frag:Vw,backgroundCube_vert:Qw,backgroundCube_frag:Ww,cube_vert:Xw,cube_frag:Yw,depth_vert:qw,depth_frag:Kw,distance_vert:Jw,distance_frag:Zw,equirect_vert:jw,equirect_frag:$w,linedashed_vert:t_,linedashed_frag:e_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:o_,meshmatcap_frag:a_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:A_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:f_,meshtoon_vert:d_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:v_,shadow_frag:x_,sprite_vert:y_,sprite_frag:w_},St={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ws={basic:{uniforms:hi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:hi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:hi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:hi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:hi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new bt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:hi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:hi([St.points,St.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:hi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:hi([St.common,St.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:hi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:hi([St.sprite,St.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:hi([St.common,St.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:hi([St.lights,St.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ws.physical={uniforms:hi([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var $h={r:0,b:0,g:0},__=new Wt,dg=new Zt;dg.set(-1,0,0,0,1,0,0,0,1);function b_(i,t,e,n,s,r){let o=new bt(0),a=s===!0?0:1,c,l,A=null,u=0,h=null;function f(y){let x=y.isScene===!0?y.background:null;if(x&&x.isTexture){let w=y.backgroundBlurriness>0;x=t.get(x,w)}return x}function d(y){let x=!1,w=f(y);w===null?m(o,a):w&&w.isColor&&(m(w,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let w=f(x);w&&w.isCubeTexture?(l===void 0&&(l=new Ee(new Ai(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:No(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(x.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dg),l.material.toneMapped=pe.getTransfer(w.colorSpace)!==Me,(A!==w||u!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,A=w,u=w.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ee(new Zn(2,2),new qe({name:"BackgroundMaterial",uniforms:No(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:Yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=pe.getTransfer(w.colorSpace)!==Me,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(A!==w||u!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,A=w,u=w.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB($h,yd(i)),e.buffers.color.setClear($h.r,$h.g,$h.b,x,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),a=x,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:d,addToRenderList:g,dispose:p}}function M_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(I,N,O,C,V){let W=!1,G=u(I,C,O,N);r!==G&&(r=G,l(r.object)),W=f(I,C,O,V),W&&d(I,C,O,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,w(I,N,O,C),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function A(I){return i.deleteVertexArray(I)}function u(I,N,O,C){let V=C.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let G=I.isInstancedMesh===!0?I.id:0,tt=W[G];tt===void 0&&(tt={},W[G]=tt);let B=tt[O.id];B===void 0&&(B={},tt[O.id]=B);let H=B[V];return H===void 0&&(H=h(c()),B[V]=H),H}function h(I){let N=[],O=[],C=[];for(let V=0;V<e;V++)N[V]=0,O[V]=0,C[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,N,O,C){let V=r.attributes,W=N.attributes,G=0,tt=O.getAttributes();for(let B in tt)if(tt[B].location>=0){let Y=V[B],ot=W[B];if(ot===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),Y===void 0||Y.attribute!==ot||ot&&Y.data!==ot.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function d(I,N,O,C){let V={},W=N.attributes,G=0,tt=O.getAttributes();for(let B in tt)if(tt[B].location>=0){let Y=W[B];Y===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let ot={};ot.attribute=Y,Y&&Y.data&&(ot.data=Y.data),V[B]=ot,G++}r.attributes=V,r.attributesNum=G,r.index=C}function g(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function m(I){p(I,0)}function p(I,N){let O=r.newAttributes,C=r.enabledAttributes,V=r.attributeDivisors;O[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),V[I]!==N&&(i.vertexAttribDivisor(I,N),V[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,C=N.length;O<C;O++)N[O]!==I[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function x(I,N,O,C,V,W,G){G===!0?i.vertexAttribIPointer(I,N,O,V,W):i.vertexAttribPointer(I,N,O,C,V,W)}function w(I,N,O,C){g();let V=C.attributes,W=O.getAttributes(),G=N.defaultAttributeValues;for(let tt in W){let B=W[tt];if(B.location>=0){let H=V[tt];if(H===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let Y=H.normalized,ot=H.itemSize,Et=t.get(H);if(Et===void 0)continue;let Z=Et.buffer,at=Et.type,ut=Et.bytesPerElement,Bt=at===i.INT||at===i.UNSIGNED_INT||H.gpuType===ph;if(H.isInterleavedBufferAttribute){let _t=H.data,Kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,He=H.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let zt=0;zt<B.locationSize;zt++)p(B.location+zt,_t.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<B.locationSize;zt++)m(B.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let zt=0;zt<B.locationSize;zt++)x(B.location+zt,ot/B.locationSize,at,Y,Kt*ut,(He+ot/B.locationSize*zt)*ut,Bt)}else{if(H.isInstancedBufferAttribute){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,H.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _t=0;_t<B.locationSize;_t++)x(B.location+_t,ot/B.locationSize,at,Y,ot*ut,ot/B.locationSize*_t*ut,Bt)}}else if(G!==void 0){let Y=G[tt];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(B.location,Y);break;case 3:i.vertexAttrib3fv(B.location,Y);break;case 4:i.vertexAttrib4fv(B.location,Y);break;default:i.vertexAttrib1fv(B.location,Y)}}}}y()}function E(){L();for(let I in n){let N=n[I];for(let O in N){let C=N[O];for(let V in C){let W=C[V];for(let G in W)A(W[G].object),delete W[G];delete C[V]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let C=N[O];for(let V in C){let W=C[V];for(let G in W)A(W[G].object),delete W[G];delete C[V]}}delete n[I.id]}function v(I){for(let N in n){let O=n[N];for(let C in O){let V=O[C];if(V[I.id]===void 0)continue;let W=V[I.id];for(let G in W)A(W[G].object),delete W[G];delete V[I.id]}}}function M(I){for(let N in n){let O=n[N],C=I.isInstancedMesh===!0?I.id:0,V=O[C];if(V!==void 0){for(let W in V){let G=V[W];for(let tt in G)A(G[tt].object),delete G[tt];delete V[W]}delete O[C],Object.keys(O).length===0&&delete n[N]}}}function L(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function S_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let h=0;for(let f=0;f<A;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==cs&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ki&&v!==ji&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(Qt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:w,maxSamples:E,samples:S}}function E_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bs,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=A(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?A(null):l();else{let y=r?0:n,x=y*4,w=p.clippingState||null;c.value=w,w=A(d,h,x,f);for(let E=0;E!==x;++E)w[E]=e[E];p.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(u,h,f,d){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,d!==!0||m===null){let p=f+g*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,w=f;x!==g;++x,w+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,w),m[w+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var Sc=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $l(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ur});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Ts&&(e.minFilter=gi),new Qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},X0=256,C_=3,P_=20,pg=256,mg=16,B_=3,R_=new k,I_=new bt,Ja=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new Ee(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=R_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(I_));let m=new Qa(n,s,A);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(X0,gd(t))}_fromTexture(t,e){t.mapping===Uo||t.mapping===Ya?this._setSize(t.image.length===0?X0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Y0(t,!1,!1),n=Math.log2(t)-C_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Y0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Uo||t.mapping===Ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D_(),this._integrationMaterial=L_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(pg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Y0(i,t,e){return new Sc(i,{minFilter:Ts,generateMipmaps:t,type:En,colorSpace:Hl,depthBuffer:e})}function Tc(i,t,e){return new qe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:vn,blending:ur,depthTest:!1,depthWrite:!1})}function D_(){return Tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function L_(){return Tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function F_(){return Tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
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
	`)}function q0(){return Tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function K0(){return Tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===uh||f===fh)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let g=new Sc(d.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",l),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===uh||f===fh,g=f===Uo||f===Ya;if(d||g){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ja(i)),m=d?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return d&&y&&y.height>0||g&&y&&c(y)?(n===null&&(n=new Ja(i)),m=d?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",A),m.texture):null}}}return h}function a(h,f){return f===uh?h.mapping=Uo:f===fh&&(h.mapping=Ya),h}function c(h){let f=0,d=6;for(let g=0;g<d;g++)h[g]!==void 0&&f++;return f===d}function l(h){let f=h.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(h){let f=h.target;f.removeEventListener("dispose",A);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function U_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kl("WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function u(d){let g=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,x=m.count>=65535?Kl:ql,w=new x(Math.ceil(y/3)*6,1),E=w.array;if(g!==null){let v=g.array;p=g.version;for(let M=0,L=0;M<y;M+=3){let R=v[M+0],I=v[M+1],N=v[M+2];E[L++]=R,E[L++]=I,E[L++]=I,E[L++]=N,E[L++]=N,E[L++]=R}}else{p=m.version;for(let v=0,M=0;v<y;v+=3){let L=v+0,R=v+1,I=v+2;E[M++]=L,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=L}}w.version=p;let S=r.get(d);S&&t.remove(S),r.set(d,w)}function h(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:l,update:A,getWireframeAttribute:h,dispose:f}}function N_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*o,f),e.update(h,n,f))}function A(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=h[m];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function O_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function G_(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=A!==void 0?A.length:0,h=n.get(a);if(h===void 0||h.count!==u){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),g===!0&&(x=3);let w=a.attributes.position.count*x,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*E*4*u),v=new Xl(S,w,E,u);v.type=ji,v.needsUpdate=!0;let M=x*4;for(let R=0;R<u;R++){let I=m[R],N=p[R],O=y[R],C=w*E*4*R;for(let V=0;V<I.count;V++){let W=V*M;f===!0&&(s.fromBufferAttribute(I,V),S[C+W+0]=s.x,S[C+W+1]=s.y,S[C+W+2]=s.z,S[C+W+3]=0),d===!0&&(s.fromBufferAttribute(N,V),S[C+W+4]=s.x,S[C+W+5]=s.y,S[C+W+6]=s.z,S[C+W+7]=0),g===!0&&(s.fromBufferAttribute(O,V),S[C+W+8]=s.x,S[C+W+9]=s.y,S[C+W+10]=s.z,S[C+W+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new Lt(w,E)},n.set(a,h),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function H_(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==A&&(t.update(h),r.set(h,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return h}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var V_={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function Q_(i,t,e,n,s,r){let o=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new De;A.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ee(A,u),f=new Do(-1,1,1,-1,0,1),d=null,g=null,m=!1,p,y=null,x=[],w=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),c!==null&&c.setSize(E,S);for(let v=0;v<x.length;v++){let M=x[v];M.setSize&&M.setSize(E,S)}},this.setEffects=function(E){x=E,w=x.length>0&&x[0].isRenderPass===!0;let S=o.width,v=o.height;x.length>0&&a===null&&(a=new hn(S,v,{type:En,depthBuffer:!1,stencilBuffer:!1}),c=new hn(S,v,{type:En,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&x.some(L=>L.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new hr(S,v),r===!0&&(l.format=dr,l.type=ko)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let L=0;L<x.length;L++){let R=x[L];R.setSize&&R.setSize(S,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,S){if(m||E.toneMapping===Vs&&x.length===0)return!1;if(y=S,S!==null){let v=S.width,M=S.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return w===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Vs,!0},this.hasRenderPass=function(){return w},this.end=function(E,S){E.toneMapping=p,m=!0;let v=o,M=a;for(let L=0;L<x.length;L++){let R=x[L];R.enabled!==!1&&(R.render(E,M,v,S),R.needsSwap!==!1&&(v=M,M=M===a?c:a))}if(d!==E.outputColorSpace||g!==E.toneMapping){d=E.outputColorSpace,g=E.toneMapping,u.defines={},pe.getTransfer(d)===Me&&(u.defines.SRGB_TRANSFER="");let L=V_[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A.dispose(),u.dispose()}}var gg=new Jn,vg=new hr(1,1),xg=new tc(1),yg=new Xl,wg=new YA,_g=new $l,J0=[],Z0=[],j0=new Float32Array(16),$0=new Float32Array(9),tg=new Float32Array(4);function Za(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=J0[s];if(r===void 0&&(r=new Float32Array(s),J0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nu(i,t){let e=Z0[t];e===void 0&&(e=new Int32Array(t),Z0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;tg.set(n),i.uniformMatrix2fv(this.addr,!1,tg),Pn(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;$0.set(n),i.uniformMatrix3fv(this.addr,!1,$0),Pn(e,n)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(Cn(e,n))return;j0.set(n),i.uniformMatrix4fv(this.addr,!1,j0),Pn(e,n)}}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function nb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function iu(i){return i.version===0&&(i.compareFunction=fd,i.needsUpdate=!0),i}function ob(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=iu(vg):r=gg,e.setTexture2D(t||r,s)}function ab(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wg,s)}function lb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=iu(xg):r=_g,e.setTextureCube(t||r,s)}function cb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yg,s)}function Ab(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return Y_;case 35666:return q_;case 35674:return K_;case 35675:return J_;case 35676:return Z_;case 5124:case 35670:return j_;case 35667:case 35671:return $_;case 35668:case 35672:return tb;case 35669:case 35673:return eb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(i,t){i.uniform1fv(this.addr,t)}function ub(i,t){let e=Za(t,this.size,2);i.uniform2fv(this.addr,e)}function fb(i,t){let e=Za(t,this.size,3);i.uniform3fv(this.addr,e)}function db(i,t){let e=Za(t,this.size,4);i.uniform4fv(this.addr,e)}function pb(i,t){let e=Za(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mb(i,t){let e=Za(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gb(i,t){let e=Za(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vb(i,t){i.uniform1iv(this.addr,t)}function xb(i,t){i.uniform2iv(this.addr,t)}function yb(i,t){i.uniform3iv(this.addr,t)}function wb(i,t){i.uniform4iv(this.addr,t)}function _b(i,t){i.uniform1uiv(this.addr,t)}function bb(i,t){i.uniform2uiv(this.addr,t)}function Mb(i,t){i.uniform3uiv(this.addr,t)}function Sb(i,t){i.uniform4uiv(this.addr,t)}function Tb(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=iu(vg):o=gg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Eb(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wg,r[o])}function Cb(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=iu(xg):o=_g;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Pb(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yg,r[o])}function Bb(i){switch(i){case 5126:return hb;case 35664:return ub;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return vb;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return wb;case 5125:return _b;case 36294:return bb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}var Rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ab(e.type)}},Id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bb(e.type)}},Dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function eg(i,t){i.seq.push(t),i.map[t.id]=t}function Rb(i,t,e){let n=i.name,s=n.length;for(Pd.lastIndex=0;;){let r=Pd.exec(n),o=Pd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){eg(e,l===void 0?new Rd(a,i,t):new Id(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Dd(a),eg(e,u)),e=u}}}var Ka=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Rb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ng(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ib=37297,Db=0;function Lb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ig=new Zt;function Fb(i){pe._getMatrix(ig,pe.workingColorSpace,i);let t=`mat3( ${ig.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Vl:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Lb(i.getShaderSource(t),a)}else return r}function zb(i,t){let e=Fb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ub={[lc]:"Linear",[cc]:"Reinhard",[Ac]:"Cineon",[hc]:"ACESFilmic",[fc]:"AgX",[zo]:"Neutral",[uc]:"Custom"};function kb(i,t){let e=Ub[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tu=new k;function Nb(){pe.getLuminanceCoefficients(tu);let i=tu.x.toFixed(4),t=tu.y.toFixed(4),e=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function Gb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mc(i){return i!==""}function rg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function og(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(i){return i.replace(Vb,Qb)}function Qb(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ld(e)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(i){return i.replace(Wb,Xb)}function Xb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lg(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yb={[Lo]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function qb(i){return Yb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kb={[Ya]:"ENVMAP_MODE_REFRACTION"};function Jb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zb={[hh]:"ENVMAP_BLENDING_MULTIPLY",[T0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function jb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[i.combine]||"ENVMAP_BLENDING_NONE"}function $b(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=qb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Jb(e),u=jb(e),h=Ob(e),f=Gb(r),d=s.createProgram(),g,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Mc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Mc).join(`
`),m.length>0&&(m+=`
`)):(g=[lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),m=[lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vs?"#define TONE_MAPPING":"",e.toneMapping!==Vs?ue.tonemapping_pars_fragment:"",e.toneMapping!==Vs?kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,zb("linearToOutputTexel",e.outputColorSpace),Nb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mc).join(`
`)),o=Ld(o),o=rg(o,e),o=og(o,e),a=Ld(a),a=rg(a,e),a=og(a,e),o=ag(o),a=ag(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+g+o,x=p+m+a,w=ng(s,s.VERTEX_SHADER,y),E=ng(s,s.FRAGMENT_SHADER,x);s.attachShader(d,w),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",C=I.trim(),V=N.trim(),W=O.trim(),G=!0,tt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,w,E);else{let B=sg(s,w,"vertex"),H=sg(s,E,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+B+`
`+H)}else C!==""?Qt("WebGLProgram: Program Info Log:",C):(V===""||W==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:V,prefix:g},fragmentShader:{log:W,prefix:m}})}s.deleteShader(w),s.deleteShader(E),v=new Ka(s,d),M=Hb(s,d)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,Ib)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Db++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=E,this}var tM=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zd(t),e.set(t,n)),n}},zd=class{constructor(t){this.id=tM++,this.code=t,this.usedTimes=0}};function eM(i){return i===qr||i===xc||i===yc}function nM(i,t,e,n,s,r){let o=new Yl,a=new Fd,c=new Set,l=[],A=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,M,L,R,I,N){let O=R.fog,C=I.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,W),tt=h[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=H!==void 0?H.length:0,ot=0;C.morphAttributes.position!==void 0&&(ot=1),C.morphAttributes.normal!==void 0&&(ot=2),C.morphAttributes.color!==void 0&&(ot=3);let Et,Z,at,ut;if(tt){let Mt=Ws[tt];Et=Mt.vertexShader,Z=Mt.fragmentShader}else{Et=v.vertexShader,Z=v.fragmentShader;let Mt=a.getVertexShaderStage(v),Re=a.getFragmentShaderStage(v);a.update(v,Mt,Re),at=Mt.id,ut=Re.id}let Bt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Kt=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,zt=!!v.map,ce=!!v.matcap,we=!!G,re=we&&G.isPMREMTexture===!0,rn=!!v.aoMap,ze=!!v.lightMap,si=!!v.bumpMap&&v.wireframe===!1,Xe=!!v.normalMap,Yi=!!v.displacementMap,An=!!v.emissiveMap,ri=!!v.metalnessMap,Di=!!v.roughnessMap,Mn=v.anisotropy>0,U=v.clearcoat>0,di=v.diffuseRoughness>0,Ue=v.dispersion>0,Ce=v.retroreflectivity>0,gt=v.iridescence>0,Sn=v.sheen>0,qt=v.transmission>0,jt=Mn&&!!v.anisotropyMap,P=U&&!!v.clearcoatMap,_=U&&!!v.clearcoatNormalMap,q=U&&!!v.clearcoatRoughnessMap,ct=di&&!!v.diffuseRoughnessMap,st=gt&&!!v.iridescenceMap,ft=gt&&!!v.iridescenceThicknessMap,xt=Sn&&!!v.sheenColorMap,et=Sn&&!!v.sheenRoughnessMap,nt=!!v.specularMap,pt=!!v.specularColorMap,D=!!v.specularIntensityMap,it=qt&&!!v.transmissionMap,$=qt&&!!v.thicknessMap,mt=!!v.gradientMap,ht=!!v.alphaMap,dt=v.alphaTest>0,Ot=!!v.alphaHash,Ae=!!v.extensions,At=Vs;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(At=i.toneMapping);let Vt=re?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ae={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:Et,fragmentShader:Z,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&I.instanceColor!==null,instancingMorph:Kt&&I.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:ce,envMap:we,envMapMode:we&&G.mapping,envMapPMREM:re,envMapMaxLod:re?Vt.length-1:null,envMapSize:re?Vt[0].width:null,aoMap:rn,lightMap:ze,bumpMap:si,normalMap:Xe,displacementMap:Yi,emissiveMap:An,normalMapObjectSpace:Xe&&v.normalMapType===R0,normalMapTangentSpace:Xe&&v.normalMapType===wc,packedNormalMap:Xe&&v.normalMapType===wc&&eM(v.normalMap.format),metalnessMap:ri,roughnessMap:Di,anisotropy:Mn,anisotropyMap:jt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:di,diffuseRoughnessMap:ct,dispersion:Ue,retroreflection:Ce,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:Sn,sheenColorMap:xt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:pt,specularIntensityMap:D,transmission:qt,transmissionMap:it,thicknessMap:$,gradientMap:mt,opaque:v.transparent===!1&&v.blending===Xa&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Ot,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:rn&&f(v.aoMap.channel),lightMapUv:ze&&f(v.lightMap.channel),bumpMapUv:si&&f(v.bumpMap.channel),normalMapUv:Xe&&f(v.normalMap.channel),displacementMapUv:Yi&&f(v.displacementMap.channel),emissiveMapUv:An&&f(v.emissiveMap.channel),metalnessMapUv:ri&&f(v.metalnessMap.channel),roughnessMapUv:Di&&f(v.roughnessMap.channel),anisotropyMapUv:jt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(v.sheenRoughnessMap.channel),specularMapUv:nt&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:it&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Xe||Mn),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(zt||ht),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:An&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function g(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=h[v.type],L;if(M){let R=Ws[M];L=gr.clone(R.uniforms)}else L=v.uniforms;return L}function x(v,M){let L=A.get(M);return L!==void 0?++L.usedTimes:(L=new $b(i,M,v,s),l.push(L),A.set(M,L)),L}function w(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),A.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:y,acquireProgram:x,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function iM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ag(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,g,m,p){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:m,group:p},i[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=d,y.materialVariant=o(h),y.groupOrder=g,y.renderOrder=h.renderOrder,y.z=m,y.group=p),t++,y}function c(h,f,d,g,m,p,y){y.reversedDepth===!0&&(m=-m);let x=a(h,f,d,g,m,p);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(h,f,d,g,m,p){let y=a(h,f,d,g,m,p);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function A(h,f){e.length>1&&e.sort(h||sM),n.length>1&&n.sort(f||cg),s.length>1&&s.sort(f||cg)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:A}}function rM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ag,i.set(n,[o])):s>=r.length?(o=new Ag,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function oM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new bt};break;case"SpotLight":e={position:new k,direction:new k,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function aM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lM=0;function cM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function AM(i){let t=new oM,e=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Wt,o=new Wt;function a(l){let A=0,u=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,d=0,g=0,m=0,p=0,y=0,x=0,w=0,E=0,S=0,v=0,M=0,L=0,R=0;l.sort(cM);for(let N=0,O=l.length;N<O;N++){let C=l[N],V=C.color,W=C.intensity,G=C.distance,tt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===qr?tt=C.shadow.map.texture:tt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)A+=V.r*W,u+=V.g*W,h+=V.b*W;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],W);R++}else if(C.isSunLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[d]=Y,n.sunShadowMap[d]=tt;let ot=H.getViewportCount();for(let Et=0;Et<ot;Et++)n.sunShadowMatrix[g+Et]=H.getMatrix(Et),n.sunShadowCascade[g+Et]=H._cascadeData[Et];g+=ot,d++}n.sun[f]=B,f++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(V).multiplyScalar(W),B.distance=G,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[y]=B;let H=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,H.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[y]=H.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=tt,v++}y++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(V).multiplyScalar(W),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=B,x++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let H=C.shadow,Y=e.get(C);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=C.shadow.matrix,S++}n.point[p]=B,p++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(W),B.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[w]=B,w++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=u,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==x||I.hemiLength!==w||I.numSunShadows!==d||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==M||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=x,n.point.length=p,n.hemi.length=w,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=y,I.rectAreaLength=x,I.hemiLength=w,I.numSunShadows=d,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=M,I.numLightProbes=R,n.version=lM++)}function c(l,A){let u=0,h=0,f=0,d=0,g=0,m=0,p=A.matrixWorldInverse;for(let y=0,x=l.length;y<x;y++){let w=l[y];if(w.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(w.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function hg(i){let t=new AM(i),e=[],n=[],s=[];function r(u){A.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hg(i),t.set(s,[a])):r>=o.length?(a=new hg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,dM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],pM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ug=new Wt,bc=new k,Bd=new k;function mM(i,t,e){let n=new Gr,s=new Lt,r=new Lt,o=new Ie,a=new JA,c=new ZA,l={},A=e.maxTextureSize,u={[Yr]:vn,[vn]:Yr,[Nn]:Nn},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:uM,fragmentShader:fM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new De;d.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ee(d,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let p=this.type;this.render=function(S,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===a0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ur),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==this.type;O&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(V=>V.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,V=S.length;C<V;C++){let W=S[C],G=W.shadow;if(G===void 0){Qt("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=B,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Wa){if(W.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hn(s.x,s.y,{format:qr,type:En,minFilter:gi,magFilter:gi,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new hr(s.x,s.y,ji),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=cr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kn,G.map.depthTexture.magFilter=kn}else W.isPointLight?(G.map=new Sc(s.x),G.map.depthTexture=new tc(s.x,Es)):(G.map=new hn(s.x,s.y),G.map.depthTexture=new hr(s.x,s.y,Es)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=cr,this.type===Lo?(G.map.depthTexture.compareFunction=B?ud:hd,G.map.depthTexture.minFilter=gi,G.map.depthTexture.magFilter=gi):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kn,G.map.depthTexture.magFilter=kn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let H=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,M);let Y=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let ot=0;ot<H;ot++){let Et=G.getCamera(ot);if(W.isPointLight){let Z=G.camera,at=G.matrix,ut=W.distance||Z.far;ut!==Z.far&&(Z.far=ut,Z.updateProjectionMatrix()),bc.setFromMatrixPosition(W.matrixWorld),Z.position.copy(bc),Bd.copy(Z.position),Bd.add(dM[ot]),Z.up.copy(pM[ot]),Z.lookAt(Bd),Z.updateMatrixWorld(),at.makeTranslation(-bc.x,-bc.y,-bc.z),ug.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ug,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(ot);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}n=G.getFrustum(ot),w(v,M,Et,W,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Wa&&y(G,M),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,I)};function y(S,v){let M=t.update(g);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:qr,type:En}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,M,h,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,M,f,g,null)}function x(S,v,M,L){let R=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,O=v.uuid,C=l[N];C===void 0&&(C={},l[N]=C);let V=C[O];V===void 0&&(V=R.clone(),C[O]=V,v.addEventListener("dispose",E)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Wa?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=M}return R}function w(S,v,M,L,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Wa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let C=t.update(S),V=S.material;if(Array.isArray(V)){let W=C.groups;for(let G=0,tt=W.length;G<tt;G++){let B=W[G],H=V[B.materialIndex];if(H&&H.visible){let Y=x(S,H,L,I);S.onBeforeShadow(i,S,v,M,C,Y,B),i.renderBufferDirect(M,null,C,Y,S,B),S.onAfterShadow(i,S,v,M,C,Y,B)}}}else if(V.visible){let W=x(S,V,L,I);S.onBeforeShadow(i,S,v,M,C,W,null),i.renderBufferDirect(M,null,C,W,S,null),S.onAfterShadow(i,S,v,M,C,W,null)}}let O=S.children;for(let C=0,V=O.length;C<V;C++)w(O[C],v,M,L,R,I)}function E(S){S.target.removeEventListener("dispose",E);for(let M in l){let L=l[M],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function gM(i,t){function e(){let D=!1,it=new Ie,$=null,mt=new Ie(0,0,0,0);return{setMask:function(ht){$!==ht&&!D&&(i.colorMask(ht,ht,ht,ht),$=ht)},setLocked:function(ht){D=ht},setClear:function(ht,dt,Ot,Ae,At){At===!0&&(ht*=Ae,dt*=Ae,Ot*=Ae),it.set(ht,dt,Ot,Ae),mt.equals(it)===!1&&(i.clearColor(ht,dt,Ot,Ae),mt.copy(it))},reset:function(){D=!1,$=null,mt.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,$=null,mt=null,ht=null;return{setReversed:function(dt){if(it!==dt){let Ot=t.get("EXT_clip_control");dt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),it=dt;let Ae=ht;ht=null,this.setClear(Ae)}},getReversed:function(){return it},setTest:function(dt){dt?_t(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!D&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(it&&(dt=G0[dt]),mt!==dt){switch(dt){case zA:i.depthFunc(i.NEVER);break;case UA:i.depthFunc(i.ALWAYS);break;case kA:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case NA:i.depthFunc(i.EQUAL);break;case OA:i.depthFunc(i.GEQUAL);break;case GA:i.depthFunc(i.GREATER);break;case HA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ht!==dt&&(ht=dt,it&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,$=null,mt=null,ht=null,it=!1}}}function s(){let D=!1,it=null,$=null,mt=null,ht=null,dt=null,Ot=null,Ae=null,At=null;return{setTest:function(Vt){D||(Vt?_t(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Vt){it!==Vt&&!D&&(i.stencilMask(Vt),it=Vt)},setFunc:function(Vt,ae,Mt){($!==Vt||mt!==ae||ht!==Mt)&&(i.stencilFunc(Vt,ae,Mt),$=Vt,mt=ae,ht=Mt)},setOp:function(Vt,ae,Mt){(dt!==Vt||Ot!==ae||Ae!==Mt)&&(i.stencilOp(Vt,ae,Mt),dt=Vt,Ot=ae,Ae=Mt)},setLocked:function(Vt){D=Vt},setClear:function(Vt){At!==Vt&&(i.clearStencil(Vt),At=Vt)},reset:function(){D=!1,it=null,$=null,mt=null,ht=null,dt=null,Ot=null,Ae=null,At=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},u={},h={},f=new WeakMap,d=[],g=null,m=!1,p=null,y=null,x=null,w=null,E=null,S=null,v=null,M=new bt(0,0,0),L=0,R=!1,I=null,N=null,O=null,C=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=tt>=1):B.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=tt>=2);let H=null,Y={},ot=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Z=new Ie().fromArray(ot),at=new Ie().fromArray(Et);function ut(D,it,$,mt){let ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<$;Ot++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(it+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}let Bt={};Bt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(Da),si(!1),Xe($f),_t(i.CULL_FACE),rn(ur);function _t(D){A[D]!==!0&&(i.enable(D),A[D]=!0)}function Kt(D){A[D]!==!1&&(i.disable(D),A[D]=!1)}function He(D,it){return h[D]!==it?(i.bindFramebuffer(D,it),h[D]=it,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(D,it){let $=d,mt=!1;if(D){$=f.get(it),$===void 0&&($=[],f.set(it,$));let ht=D.textures;if($.length!==ht.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ot=ht.length;dt<Ot;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=ht.length,mt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,mt=!0);mt&&i.drawBuffers($)}function ce(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let we={[Fo]:i.FUNC_ADD,[c0]:i.FUNC_SUBTRACT,[A0]:i.FUNC_REVERSE_SUBTRACT};we[h0]=i.MIN,we[u0]=i.MAX;let re={[f0]:i.ZERO,[d0]:i.ONE,[p0]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[v0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[b0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function rn(D,it,$,mt,ht,dt,Ot,Ae,At,Vt){if(D===ur){m===!0&&(Kt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),D!==l0){if(D!==p||Vt!==R){if((y!==Fo||E!==Fo)&&(i.blendEquation(i.FUNC_ADD),y=Fo,E=Fo),Vt)switch(D){case Xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case Xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case td:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}x=null,w=null,S=null,v=null,M.set(0,0,0),L=0,p=D,R=Vt}return}ht=ht||it,dt=dt||$,Ot=Ot||mt,(it!==y||ht!==E)&&(i.blendEquationSeparate(we[it],we[ht]),y=it,E=ht),($!==x||mt!==w||dt!==S||Ot!==v)&&(i.blendFuncSeparate(re[$],re[mt],re[dt],re[Ot]),x=$,w=mt,S=dt,v=Ot),(Ae.equals(M)===!1||At!==L)&&(i.blendColor(Ae.r,Ae.g,Ae.b,At),M.copy(Ae),L=At),p=D,R=!1}function ze(D,it){D.side===Nn?Kt(i.CULL_FACE):_t(i.CULL_FACE);let $=D.side===vn;it&&($=!$),si($),D.blending===Xa&&D.transparent===!1?rn(ur):rn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let mt=D.stencilWrite;a.setTest(mt),mt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),An(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function si(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Xe(D){D!==r0?(_t(i.CULL_FACE),D!==N&&(D===$f?i.cullFace(i.BACK):D===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),N=D}function Yi(D){D!==O&&(G&&i.lineWidth(D),O=D)}function An(D,it,$){D?(_t(i.POLYGON_OFFSET_FILL),(C!==it||V!==$)&&(C=it,V=$,o.getReversed()&&(it=-it,$=-$),i.polygonOffset(it,$))):Kt(i.POLYGON_OFFSET_FILL)}function ri(D){D?_t(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function Di(D){D===void 0&&(D=i.TEXTURE0+W-1),H!==D&&(i.activeTexture(D),H=D)}function Mn(D,it,$){$===void 0&&(H===null?$=i.TEXTURE0+W-1:$=H);let mt=Y[$];mt===void 0&&(mt={type:void 0,texture:void 0},Y[$]=mt),(mt.type!==D||mt.texture!==it)&&(H!==$&&(i.activeTexture($),H=$),i.bindTexture(D,it||Bt[D]),mt.type=D,mt.texture=it)}function U(){let D=Y[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function di(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function gt(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Sn(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function jt(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function P(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function _(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function q(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ct(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function st(D,it){u[D]!==it&&(i.pixelStorei(D,it),u[D]=it)}function ft(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function xt(D){at.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function et(D,it){let $=l.get(it);$===void 0&&($=new WeakMap,l.set(it,$));let mt=$.get(D);mt===void 0&&(mt=i.getUniformBlockIndex(it,D.name),i.uniformBlockBinding(it,mt,mt),$.set(D,mt))}function nt(D,it,$){let ht=l.get(it).get(D);c[ht]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,$),c[ht]=$)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},u={},H=null,Y={},h={},c={},f=new WeakMap,d=[],g=null,m=!1,p=null,y=null,x=null,w=null,E=null,S=null,v=null,M=new bt(0,0,0),L=0,R=!1,I=null,N=null,O=null,C=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Kt,bindFramebuffer:He,drawBuffers:zt,useProgram:ce,setBlending:rn,setMaterial:ze,setFlipSided:si,setCullFace:Xe,setLineWidth:Yi,setPolygonOffset:An,setScissorTest:ri,activeTexture:Di,bindTexture:Mn,unbindTexture:U,compressedTexImage2D:di,compressedTexImage3D:Ue,texImage2D:_,texImage3D:q,pixelStorei:st,getParameter:ct,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:jt,texStorage3D:P,texSubImage2D:Ce,texSubImage3D:gt,compressedTexSubImage2D:Sn,compressedTexSubImage3D:qt,scissor:ft,viewport:xt,reset:pt}}function vM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,A=new WeakMap,u=new Set,h,f=new WeakMap,d=new Set,g=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,_){return m?new OffscreenCanvas(P,_):Ql("canvas")}function y(P,_,q){let ct=1,st=jt(P);if((st.width>q||st.height>q)&&(ct=q/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ft=Math.floor(ct*st.width),xt=Math.floor(ct*st.height);h===void 0&&(h=p(ft,xt));let et=_?p(ft,xt):h;return et.width=ft,et.height=xt,et.getContext("2d").drawImage(P,0,0,ft,xt),Qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ft+"x"+xt+")."),et}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function x(P){return P.generateMipmaps}function w(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,_,q,ct,st,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;ct&&(xt=t.get("EXT_texture_norm16"),xt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=_;if(_===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&xt&&(et=xt.R16_EXT),q===i.SHORT&&xt&&(et=xt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),_===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&xt&&(et=xt.RG16_EXT),q===i.SHORT&&xt&&(et=xt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),_===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),_===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),_===i.RGB&&(q===i.UNSIGNED_SHORT&&xt&&(et=xt.RGB16_EXT),q===i.SHORT&&xt&&(et=xt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),_===i.RGBA){let nt=ft?Vl:pe.getTransfer(st);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=nt===Me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&xt&&(et=xt.RGBA16_EXT),q===i.SHORT&&xt&&(et=xt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(P,_){let q;return P?_===null||_===Es||_===ko?q=i.DEPTH24_STENCIL8:_===ji?q=i.DEPTH32F_STENCIL8:_===qa&&(q=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Es||_===ko?q=i.DEPTH_COMPONENT24:_===ji?q=i.DEPTH_COMPONENT32F:_===qa&&(q=i.DEPTH_COMPONENT16),q}function M(P,_){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==kn&&P.minFilter!==gi?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function L(P){let _=new WeakRef(P);n.get(P).__ref=_,d.add(_),g.register(P,_,_)}function R(P){let _=n.get(P).__ref;_!==void 0&&(d.delete(_),g.unregister(_))}function I(P){O(P.target)}function N(P){C(P.target)}function O(P){P.removeEventListener("dispose",I),R(P),W(P),P.isVideoTexture&&A.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",N),R(P),tt(P)}function V(){for(let P of d){let _=P.deref();_!==void 0&&(_.isRenderTarget===!0?C(_):O(_))}d.clear(),u.clear()}function W(P){let _=n.get(P);if(_.__webglInit===void 0)return;let q=P.source,ct=f.get(q);if(ct){let st=ct[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&G(P),Object.keys(ct).length===0&&f.delete(q)}n.remove(P)}function G(P){let _=n.get(P);i.deleteTexture(_.__webglTexture);let q=P.source,ct=f.get(q);delete ct[_.__cacheKey],o.memory.textures--}function tt(P){let _=n.get(P);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&O(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(_.__webglFramebuffer[st]))for(let ft=0;ft<_.__webglFramebuffer[st].length;ft++)i.deleteFramebuffer(_.__webglFramebuffer[st][ft]);else i.deleteFramebuffer(_.__webglFramebuffer[st]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[st])}else{if(Array.isArray(_.__webglFramebuffer))for(let st=0;st<_.__webglFramebuffer.length;st++)i.deleteFramebuffer(_.__webglFramebuffer[st]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let st=0;st<_.__webglColorRenderbuffer.length;st++)_.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[st]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ct=P.textures;for(let st=0,ft=ct.length;st<ft;st++){let xt=n.get(ct[st]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ct[st])}n.remove(P)}let B=0;function H(){B=0}function Y(){return B}function ot(P){B=P}function Et(){let P=B;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function Z(P){let _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.mipmapsAutoUpdate),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function at(P,_){let q=n.get(P);if(P.isVideoTexture&&Sn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ct=P.image;if(ct===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(q,P,_);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+_)}function ut(P,_){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ze(q,P,_);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+_)}function Bt(P,_){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ze(q,P,_);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+_)}function _t(P,_){let q=n.get(P);if(P.version>0&&q.__version!==P.version){si(q,P,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+_)}let Kt={[kr]:i.REPEAT,[ks]:i.CLAMP_TO_EDGE,[VA]:i.MIRRORED_REPEAT},He={[kn]:i.NEAREST,[P0]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},zt={[D0]:i.NEVER,[fd]:i.ALWAYS,[L0]:i.LESS,[hd]:i.LEQUAL,[F0]:i.EQUAL,[ud]:i.GEQUAL,[z0]:i.GREATER,[U0]:i.NOTEQUAL};function ce(P,_){if(_.type===ji&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===gi||_.magFilter===dh||_.magFilter===dc||_.magFilter===Ts||_.minFilter===gi||_.minFilter===dh||_.minFilter===dc||_.minFilter===Ts)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Kt[_.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Kt[_.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Kt[_.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,He[_.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,He[_.minFilter]),_.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,zt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===kn||_.minFilter!==dc&&_.minFilter!==Ts||_.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function we(P,_){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",I),L(_));let ct=_.source,st=f.get(ct);st===void 0&&(st={},f.set(ct,st));let ft=Z(_);if(ft!==P.__cacheKey){st[ft]===void 0&&(st[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[ft].usedTimes++;let xt=st[P.__cacheKey];xt!==void 0&&(st[P.__cacheKey].usedTimes--,xt.usedTimes===0&&G(_)),P.__cacheKey=ft,P.__webglTexture=st[ft].texture}return q}function re(P,_,q){return Math.floor(Math.floor(P/q)/_)}function rn(P,_,q,ct){let ft=P.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,q,ct,_.data);else{ft.sort((D,it)=>D.start-it.start);let xt=0;for(let D=1;D<ft.length;D++){let it=ft[xt],$=ft[D],mt=it.start+it.count,ht=re($.start,_.width,4),dt=re(it.start,_.width,4);$.start<=mt+1&&ht===dt&&re($.start+$.count-1,_.width,4)===ht?it.count=Math.max(it.count,$.start+$.count-it.start):(++xt,ft[xt]=$)}ft.length=xt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let D=0,it=ft.length;D<it;D++){let $=ft[D],mt=Math.floor($.start/4),ht=Math.ceil($.count/4),dt=mt%_.width,Ot=Math.floor(mt/_.width),Ae=ht,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ot,Ae,At,q,ct,_.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ze(P,_,q){let ct=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ct=i.TEXTURE_3D);let st=we(P,_),ft=_.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+q);let xt=n.get(ft);if(ft.version!==xt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let At=pe.getPrimaries(pe.workingColorSpace),Vt=_.colorSpace===pr?null:pe.getPrimaries(_.colorSpace),ae=_.colorSpace===pr||At===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let nt=y(_.image,!1,s.maxTextureSize);nt=qt(_,nt);let pt=r.convert(_.format,_.colorSpace),D=r.convert(_.type),it=S(_.internalFormat,pt,D,_.normalized,_.colorSpace,_.isVideoTexture);ce(ct,_);let $,mt=_.mipmaps,ht=_.isVideoTexture!==!0,dt=xt.__version===void 0||st===!0,Ot=ft.dataReady,Ae=M(_,nt);if(_.isDepthTexture)it=v(_.format===dr,_.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,pt,D,null));else if(_.isDataTexture)if(mt.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,mt[0].width,mt[0].height);for(let At=0,Vt=mt.length;At<Vt;At++)$=mt[At],ht?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,D,$.data):e.texImage2D(i.TEXTURE_2D,At,it,$.width,$.height,0,pt,D,$.data);_.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,nt.width,nt.height),Ot&&rn(_,nt,pt,D)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,pt,D,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,mt[0].width,mt[0].height,nt.depth);for(let At=0,Vt=mt.length;At<Vt;At++)if($=mt[At],_.format!==cs)if(pt!==null)if(ht){if(Ot)if(_.layerUpdates.size>0){let ae=bd($.width,$.height,_.format,_.type);for(let Mt of _.layerUpdates){let Re=$.data.subarray(Mt*ae/$.data.BYTES_PER_ELEMENT,(Mt+1)*ae/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Mt,$.width,$.height,1,pt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,$.width,$.height,nt.depth,pt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,it,$.width,$.height,nt.depth,0,$.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,$.width,$.height,nt.depth,pt,D,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,it,$.width,$.height,nt.depth,0,pt,D,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Ae,it,mt[0].width,mt[0].height);for(let At=0,Vt=mt.length;At<Vt;At++)$=mt[At],_.format!==cs?pt!==null?ht?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,At,it,$.width,$.height,0,$.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,D,$.data):e.texImage2D(i.TEXTURE_2D,At,it,$.width,$.height,0,pt,D,$.data)}else if(_.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,it,nt.width,nt.height,nt.depth),Ot)if(_.layerUpdates.size>0){let At=bd(nt.width,nt.height,_.format,_.type);for(let Vt of _.layerUpdates){let ae=nt.data.subarray(Vt*At/nt.data.BYTES_PER_ELEMENT,(Vt+1)*At/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,nt.width,nt.height,1,pt,D,ae)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,D,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,pt,D,nt.data);else if(_.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,Ae,it,nt.width,nt.height,nt.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,D,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,pt,D,nt.data);else if(_.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ae,it,nt.width,nt.height);else{let At=nt.width,Vt=nt.height;for(let ae=0;ae<Ae;ae++)e.texImage2D(i.TEXTURE_2D,ae,it,At,Vt,0,pt,D,null),At>>=1,Vt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),nt.parentNode!==At){At.appendChild(nt),u.add(_),At.onpaint=Vt=>{let ae=Vt.changedElements;for(let Mt of u)ae.includes(Mt.image)&&(Mt.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let ae=i.RGBA,Mt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Mt,Re,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ht&&dt){let At=jt(mt[0]);e.texStorage2D(i.TEXTURE_2D,Ae,it,At.width,At.height)}for(let At=0,Vt=mt.length;At<Vt;At++)$=mt[At],ht?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,pt,D,$):e.texImage2D(i.TEXTURE_2D,At,it,pt,D,$);_.generateMipmaps=!1}else if(ht){if(dt){let At=jt(nt);e.texStorage2D(i.TEXTURE_2D,Ae,it,At.width,At.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,D,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,pt,D,nt);x(_)&&_.mipmapsAutoUpdate===!0&&w(ct),xt.__version=ft.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function si(P,_,q){if(_.image.length!==6)return;let ct=we(P,_),st=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let ft=n.get(st);if(st.version!==ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let xt=pe.getPrimaries(pe.workingColorSpace),et=_.colorSpace===pr?null:pe.getPrimaries(_.colorSpace),nt=_.colorSpace===pr||xt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,it=[];for(let Mt=0;Mt<6;Mt++)!pt&&!D?it[Mt]=y(_.image[Mt],!0,s.maxCubemapSize):it[Mt]=D?_.image[Mt].image:_.image[Mt],it[Mt]=qt(_,it[Mt]);let $=it[0],mt=r.convert(_.format,_.colorSpace),ht=r.convert(_.type),dt=S(_.internalFormat,mt,ht,_.normalized,_.colorSpace),Ot=_.isVideoTexture!==!0,Ae=ft.__version===void 0||ct===!0,At=st.dataReady,Vt=M(_,$);ce(i.TEXTURE_CUBE_MAP,_);let ae;if(_.isDepthTexture){if(dt=v(_.format===dr,_.type),Ae)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,dt,$.width,$.height,0,mt,ht,null)}else if(pt){Ot&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,$.width,$.height);for(let Mt=0;Mt<6;Mt++){ae=it[Mt].mipmaps;for(let Re=0;Re<ae.length;Re++){let Fn=ae[Re];_.format!==cs?mt!==null?Ot?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re,0,0,Fn.width,Fn.height,mt,Fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re,dt,Fn.width,Fn.height,0,Fn.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re,0,0,Fn.width,Fn.height,mt,ht,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re,dt,Fn.width,Fn.height,0,mt,ht,Fn.data)}}}else{if(ae=_.mipmaps,Ot&&Ae){ae.length>0&&Vt++;let Mt=jt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it[Mt].width,it[Mt].height,mt,ht,it[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,dt,it[Mt].width,it[Mt].height,0,mt,ht,it[Mt].data);for(let Re=0;Re<ae.length;Re++){let Rr=ae[Re].image[Mt].image;Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re+1,0,0,Rr.width,Rr.height,mt,ht,Rr.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re+1,dt,Rr.width,Rr.height,0,mt,ht,Rr.data)}}else{Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,mt,ht,it[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,dt,mt,ht,it[Mt]);for(let Re=0;Re<ae.length;Re++){let Fn=ae[Re];Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re+1,0,0,mt,ht,Fn.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Re+1,dt,mt,ht,Fn.image[Mt])}}}x(_)&&_.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ft.__version=st.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function Xe(P,_,q,ct,st,ft){let xt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),nt=S(q.internalFormat,xt,et,q.normalized,q.colorSpace),pt=n.get(_),D=n.get(q);if(D.__renderTarget=_,!pt.__hasExternalTextures){let it=Math.max(1,_.width>>ft),$=Math.max(1,_.height>>ft);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ft,nt,it,$,_.depth,0,xt,et,null):e.texImage2D(st,ft,nt,it,$,0,xt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,st,D.__webglTexture,0,Ce(_)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,st,D.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yi(P,_,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),_.depthBuffer){let ct=_.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,ft=v(_.stencilBuffer,st),xt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(_),ft,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(_),ft,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ft,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,P)}else{let ct=_.textures;for(let st=0;st<ct.length;st++){let ft=ct[st],xt=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),nt=S(ft.internalFormat,xt,et,ft.normalized,ft.colorSpace);gt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(_),nt,_.width,_.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(_),nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,nt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function An(P,_,q){let ct=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(_.depthTexture);st.__renderTarget=_;let ft=ct?_.depthTexture.image[0]:_.depthTexture.image;(!st.__webglTexture||ft.width!==_.width||ft.height!==_.height)&&(ft.width=_.width,ft.height=_.height,_.depthTexture.needsUpdate=!0),ct?_t(_.depthTexture,0):at(_.depthTexture,0);let xt=st.__webglTexture,et=Ce(_),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,pt=_.depthTexture.format===dr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===cr)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,xt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,xt,0);else if(_.depthTexture.format===dr)gt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,xt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ri(P){let _=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ct){let st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=ct}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)An(_.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?An(_.__webglFramebuffer[0],P,0):An(_.__webglFramebuffer,P,0);else if(q){_.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ct]),_.__webglDepthbuffer[ct]===void 0)_.__webglDepthbuffer[ct]=i.createRenderbuffer(),Yi(_.__webglDepthbuffer[ct],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=_.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Yi(_.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Di(P,_,q){let ct=n.get(P);_!==void 0&&Xe(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ri(P)}function Mn(P){let _=P.texture,q=n.get(P),ct=n.get(_);P.addEventListener("dispose",N),L(P);let st=P.textures,ft=P.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=_.version,o.memory.textures++),ft){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(_.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let nt=0;nt<_.mipmaps.length;nt++)q.__webglFramebuffer[et][nt]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<_.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(xt)for(let et=0,nt=st.length;et<nt;et++){let pt=n.get(st[et]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let pt=r.convert(nt.format,nt.colorSpace),D=r.convert(nt.type),it=S(nt.internalFormat,pt,D,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),$=Ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,it,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Yi(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),ce(i.TEXTURE_CUBE_MAP,_);for(let et=0;et<6;et++)if(_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)Xe(q.__webglFramebuffer[et][nt],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Xe(q.__webglFramebuffer[et],P,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);x(_)?w(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let et=0,nt=st.length;et<nt;et++){let pt=st[et],D=n.get(pt),it=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,D.__webglTexture),ce(it,pt),Xe(q.__webglFramebuffer,P,pt,i.COLOR_ATTACHMENT0+et,it,0),x(pt)&&w(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),ce(et,_),_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)Xe(q.__webglFramebuffer[nt],P,_,i.COLOR_ATTACHMENT0,et,nt);else Xe(q.__webglFramebuffer,P,_,i.COLOR_ATTACHMENT0,et,0);x(_)?w(et):_.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ri(P)}function U(P){let _=P.textures;for(let q=0,ct=_.length;q<ct;q++){let st=_[q];if(x(st)&&st.mipmapsAutoUpdate===!0){let ft=E(P),xt=n.get(st).__webglTexture;e.bindTexture(ft,xt),w(ft),e.unbindTexture()}}}let di=[];function Ue(P){if(P.samples>0){if(gt(P)===!1){let _=P.textures,q=P.width,ct=P.height,st=i.COLOR_BUFFER_BIT,ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(P),et=_.length>1;if(et)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let D=n.get(_[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,st,i.NEAREST),c===!0&&(di.length=0,di.push(i.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&di.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let D=n.get(_[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let _=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ce(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let _=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Sn(P){let _=o.render.frame;A.get(P)!==_&&(A.set(P,_),P.update())}function qt(P,_){let q=P.colorSpace,ct=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Hl&&q!==pr&&(pe.getTransfer(q)===Me?(ct!==cs||st!==ki)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",q)),_}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=ot,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=Bt,this.setTextureCube=_t,this.rebindTextures=Di,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ri,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=gt,this.dispose=V}function xM(i,t){function e(n,s=pr){let r,o=pe.getTransfer(s);if(n===ki)return i.UNSIGNED_BYTE;if(n===mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return i.BYTE;if(n===od)return i.SHORT;if(n===qa)return i.UNSIGNED_SHORT;if(n===ph)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===ji)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===cd)return i.ALPHA;if(n===Ad)return i.RGB;if(n===cs)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===qr)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===wh)return i.RGBA_INTEGER;if(n===pc||n===mc||n===gc||n===vc)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===bh||n===Mh||n===Sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Eh||n===Ch||n===Ph||n===Bh||n===xc||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Eh)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ch)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ph)return r.COMPRESSED_R11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xc)return r.COMPRESSED_RG11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Dh||n===Lh||n===Fh||n===zh||n===Uh||n===kh||n===Nh||n===Oh||n===Gh||n===Hh||n===Vh||n===Qh||n===Wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xh||n===Yh||n===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xh)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Jh||n===yc||n===Zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ko?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,Ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ec(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:yM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends Ns{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,u=null,h=null,f=null,d=null,g=typeof XRWebGLBinding<"u",m=new Ud,p={},y=e.getContextAttributes(),x=null,w=null,E=[],S=[],v=new Lt,M=null,L=null,R=new Kn;R.viewport=new Ie;let I=new Kn;I.viewport=new Ie;let N=[R,I],O=new ch,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=E[Z];return at===void 0&&(at=new ka,E[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=E[Z];return at===void 0&&(at=new ka,E[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=E[Z];return at===void 0&&(at=new ka,E[Z]=at),at.getHandSpace()};function W(Z){let at=S.indexOf(Z.inputSource);if(at===-1)return;let ut=E[at];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<E.length;Z++){let at=S[Z];at!==null&&(S[Z]=null,E[Z].disconnect(at))}C=null,V=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(x),f=null,h=null,u=null,s=null,w=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Bt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?dr:cr,Bt=y.stencil?ko:Es);let Kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new hn(h.textureWidth,h.textureHeight,{format:cs,type:ki,depthTexture:new hr(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new hn(f.framebufferWidth,f.framebufferHeight,{format:cs,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Z){for(let at=0;at<Z.removed.length;at++){let ut=Z.removed[at],Bt=S.indexOf(ut);Bt>=0&&(S[Bt]=null,E[Bt].disconnect(ut))}for(let at=0;at<Z.added.length;at++){let ut=Z.added[at],Bt=S.indexOf(ut);if(Bt===-1){for(let Kt=0;Kt<E.length;Kt++)if(Kt>=S.length){S.push(ut),Bt=Kt;break}else if(S[Kt]===null){S[Kt]=ut,Bt=Kt;break}if(Bt===-1)break}let _t=E[Bt];_t&&_t.connect(ut)}}function B(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ut=Z.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),O.near=I.near=R.near=at,O.far=I.far=R.far=ut,(C!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,V=O.far),O.layers.mask=Z.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Bt=Z.parent,_t=O.cameras;B(O,Bt);for(let Kt=0;Kt<_t.length;Kt++)B(_t[Kt],Bt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,O,Bt)};function H(Z,at,ut){ut===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Y=null;function ot(Z,at){if(A=at.getViewerPose(l||o),d=at,A!==null){let ut=A.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Bt=!1;ut.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let zt=0;zt<ut.length;zt++){let ce=ut[zt],we=null;if(f!==null)we=f.getViewport(ce);else{let rn=u.getViewSubImage(h,ce);we=rn.viewport,zt===0&&(t.setRenderTargetTextures(w,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(w))}let re=N[zt];re===void 0&&(re=new Kn,re.layers.enable(zt),re.viewport=new Ie,N[zt]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(we.x,we.y,we.width,we.height),zt===0&&(O.matrix.copy(re.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(re)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let zt=u.getDepthInformation(ut[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<ut.length;zt++){let ce=ut[zt].camera;if(ce){let we=p[ce];we||(we=new ec,p[ce]=we);let re=u.getCameraImage(ce);we.sourceTexture=re}}}}for(let ut=0;ut<E.length;ut++){let Bt=S[ut],_t=E[ut];Bt!==null&&_t!==void 0&&_t.update(Bt,at,l||o)}Y&&Y(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),d=null}let Et=new fg;Et.setAnimationLoop(ot),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}},_M=new Wt,bg=new Zt;bg.set(-1,0,0,0,1,0,0,0,1);function bM(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),A(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),d(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,w=y.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(w)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function A(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function MM(i,t,e,n){let s={},r={};function o(y,x){let w=x.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,x){let w=s[y.id];w===void 0&&(d(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let x=i.createBuffer(),w=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(y){let x=s[y.id],w=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,v=w.length;S<v;S++){let M=w[S];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)A(M[L],S,L,E);else A(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(y,x,w,E){if(h(y,x,w,E)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){let R=v[L],I=g(R,!0);u(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,x,w){typeof y=="number"||typeof y=="boolean"?x[w]=y:y.isMatrix3?(x[w]=y.elements[0],x[w+1]=y.elements[1],x[w+2]=y.elements[2],x[w+3]=0,x[w+4]=y.elements[3],x[w+5]=y.elements[4],x[w+6]=y.elements[5],x[w+7]=0,x[w+8]=y.elements[6],x[w+9]=y.elements[7],x[w+10]=y.elements[8],x[w+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-w),w):y.toArray(x,w)}function h(y,x,w,E){let S=y.value,v=x+"_"+w;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let M=E[v],L=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(L=!0);return L}return f(S,E,v)}function f(y,x,w){if(x[w]===void 0)return typeof y=="number"||typeof y=="boolean"?x[w]=y:ArrayBuffer.isView(y)?x[w]=y.slice():x[w]=y.clone(),!0;{let E=x[w];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return x[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function d(y){let x=y.uniforms,w=0,E=16;for(let v=0,M=x.length;v<M;v++){let L=Array.isArray(x[v])?x[v]:[x[v]];for(let R=0,I=L.length;R<I;R++){let N=L[R],O=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(x[v])||Array.isArray(N.value),V=w;for(let G=0,tt=O.length;G<tt;G++){let B=O[G],H=g(B,C),Y=w%E,ot=Y%H.boundary,Et=Y+ot;w+=ot,Et!==0&&E-Et<H.storage&&(w+=E-Et),G===0&&(V=w),w+=H.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((w-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let S=w%E;return S>0&&(w+=E-S),y.__size=w,y.__cache={},this}function g(y,x){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let x=y.target;x.removeEventListener("dispose",m),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var SM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qs=null;function TM(){return Qs===null&&(Qs=new Ga(SM,16,16,qr,En),Qs.name="DFG_LUT",Qs.minFilter=gi,Qs.magFilter=gi,Qs.wrapS=ks,Qs.wrapT=ks,Qs.generateMipmaps=!1,Qs.needsUpdate=!0),Qs}var eu=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ki}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=f,m=new Set([wh,yh,xh]),p=new Set([ki,Es,qa,ko,mh,gh]),y=new Uint32Array(4),x=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},E=null,S=null,v=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,O=null,C=null,V=null;this._outputColorSpace=qn;let W=0,G=0,tt=null,B=-1,H=null,Y=new Ie,ot=new Ie,Et=null,Z=new bt(0),at=0,ut=e.width,Bt=e.height,_t=1,Kt=null,He=null,zt=new Ie(0,0,ut,Bt),ce=new Ie(0,0,ut,Bt),we=!1,re=new Gr,rn=new qA,ze=!1,si=!1,Xe=new Wt,Yi=new k,An=new Ie,ri={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Di=!1;function Mn(){return tt===null?_t:1}let U=n;function di(b,z){return e.getContext(b,z)}let Ue,Ce,gt,Sn,qt,jt,P,_,q,ct,st,ft,xt,et,nt,pt,D,it,$,mt,ht,dt,Ot;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let z="webgl2";if(U=di(z,b),U===null)throw di(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(b){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Jt("WebGLRenderer: "+b.message),b}function Ae(){Ue=new U_(U),Ue.init(),ht=new xM(U,Ue),Ce=new T_(U,Ue,t,ht),gt=new gM(U,Ue),Ce.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),O=U.createFramebuffer(),C=U.createFramebuffer(),V=U.createFramebuffer(),Sn=new O_(U),qt=new iM,jt=new vM(U,Ue,gt,qt,Ce,ht,Sn),P=new z_(R),_=new H1(U),dt=new M_(U,_),q=new k_(U,_,Sn,dt),ct=new H_(U,q,_,dt,Sn),it=new G_(U,Ce,jt),nt=new E_(qt),st=new nM(R,P,Ue,Ce,dt,nt),ft=new bM(R,qt),xt=new rM,et=new hM(Ue),D=new b_(R,P,gt,ct,d,c),pt=new mM(R,ct,Ce),Ot=new MM(U,Sn,Ce,gt),$=new S_(U,Ue,Sn),mt=new N_(U,Ue,Sn),Sn.programs=st.programs,R.capabilities=Ce,R.extensions=Ue,R.properties=qt,R.renderLists=xt,R.shadowMap=pt,R.state=gt,R.info=Sn}g!==ki&&(L=new Q_(g,e.width,e.height,a,s,r));let At=new kd(R,U);this.xr=At,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Ue.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ue.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(b){b!==void 0&&(_t=b,this.setSize(ut,Bt,!1))},this.getSize=function(b){return b.set(ut,Bt)},this.setSize=function(b,z,j=!0){if(At.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=b,Bt=z,e.width=Math.floor(b*_t),e.height=Math.floor(z*_t),j===!0&&(e.style.width=b+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(ut*_t,Bt*_t).floor()},this.setDrawingBufferSize=function(b,z,j){ut=b,Bt=z,_t=j,e.width=Math.floor(b*j),e.height=Math.floor(z*j),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(g===ki){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(zt)},this.setViewport=function(b,z,j,X){b.isVector4?zt.set(b.x,b.y,b.z,b.w):zt.set(b,z,j,X),gt.viewport(Y.copy(zt).multiplyScalar(Mn()).round())},this.getScissor=function(b){return b.copy(ce)},this.setScissor=function(b,z,j,X){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,z,j,X),gt.scissor(ot.copy(ce).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){gt.setScissorTest(we=b)},this.setOpaqueSort=function(b){Kt=b},this.setTransparentSort=function(b){He=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,j=!0){let X=0;if(b){let K=!1;if(tt!==null){let yt=tt.texture.format;K=m.has(yt)}if(K){let yt=tt.texture.type,Rt=p.has(yt),vt=D.getClearColor(),Ct=D.getClearAlpha(),Ut=vt.r,ee=vt.g,me=vt.b;Rt?(y[0]=Ut,y[1]=ee,y[2]=me,y[3]=Ct,U.clearBufferuiv(U.COLOR,0,y)):(x[0]=Ut,x[1]=ee,x[2]=me,x[3]=Ct,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}z&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D.dispose(),xt.dispose(),et.dispose(),jt.dispose(),qt.dispose(),P.dispose(),ct.dispose(),q.dispose(),dt.dispose(),Ot.dispose(),st.dispose(),At.dispose(),At.removeEventListener("sessionstart",fm),At.removeEventListener("sessionend",dm),yo.stop()};function Vt(b){b.preventDefault(),Wl("WebGLRenderer: Context Lost."),I=!0}function ae(){Wl("WebGLRenderer: Context Restored."),I=!1;let b=Sn.autoReset,z=pt.enabled,j=pt.autoUpdate,X=pt.needsUpdate,K=pt.type;Ae(),Sn.autoReset=b,pt.enabled=z,pt.autoUpdate=j,pt.needsUpdate=X,pt.type=K}function Mt(b){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Re(b){let z=b.target;z.removeEventListener("dispose",Re),Fn(z)}function Fn(b){Rr(b),qt.remove(b)}function Rr(b){let z=qt.get(b).programs;z!==void 0&&(z.forEach(function(j){st.releaseProgram(j)}),b.isShaderMaterial&&st.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,j,X,K,yt){z===null&&(z=ri);let Rt=K.isMesh&&K.matrixWorld.determinantAffine()<0,vt=Dx(b,z,j,X,K);gt.setMaterial(X,Rt);let Ct=j.index,Ut=1;if(X.wireframe===!0){if(Ct=q.getWireframeAttribute(j),Ct===void 0)return;Ut=2}let ee=j.drawRange,me=j.attributes.position,It=ee.start*Ut,ge=(ee.start+ee.count)*Ut;yt!==null&&(It=Math.max(It,yt.start*Ut),ge=Math.min(ge,(yt.start+yt.count)*Ut)),Ct!==null?(It=Math.max(It,0),ge=Math.min(ge,Ct.count)):me!=null&&(It=Math.max(It,0),ge=Math.min(ge,me.count));let mn=ge-It;if(mn<0||mn===1/0)return;dt.setup(K,X,vt,j,Ct);let Ye,Ve=$;if(Ct!==null&&(Ye=_.get(Ct),Ve=mt,Ve.setIndex(Ye)),K.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*Mn()),Ve.setMode(U.LINES)):Ve.setMode(U.TRIANGLES);else if(K.isLine){let oi=X.linewidth;oi===void 0&&(oi=1),gt.setLineWidth(oi*Mn()),K.isLineSegments?Ve.setMode(U.LINES):K.isLineLoop?Ve.setMode(U.LINE_LOOP):Ve.setMode(U.LINE_STRIP)}else K.isPoints?Ve.setMode(U.POINTS):K.isSprite&&Ve.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Ve.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let oi=K._multiDrawStarts,Dt=K._multiDrawCounts,pi=K._multiDrawCount,Te=Ct?_.get(Ct).bytesPerElement:1,wo=qt.get(X).currentProgram.getUniforms();for(let ai=0;ai<pi;ai++)wo.setValue(U,"_gl_DrawID",ai),Ve.render(oi[ai]/Te,Dt[ai])}else if(K.isInstancedMesh)Ve.renderInstances(It,mn,K.count);else if(j.isInstancedBufferGeometry){let oi=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,oi);Ve.renderInstances(It,mn,Dt)}else Ve.render(It,mn)};function um(b,z,j,X){N!==null&&b.isNodeMaterial&&N.setObject(X,b),ze===!0&&nt.setState(b,j,!1),b.transparent===!0&&b.side===Nn&&b.forceSinglePass===!1?(b.side=vn,b.needsUpdate=!0,El(b,z,X),b.side=Yr,b.needsUpdate=!0,El(b,z,X),b.side=Nn):El(b,z,X)}this.compile=function(b,z,j=null){j===null&&(j=b),N!==null&&N.renderStart(b,z,j),S=et.get(j),S.init(z),M.push(S),j.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),b!==j&&b.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),si=this.localClippingEnabled,ze=nt.init(this.clippingPlanes,si),ze===!0&&nt.setGlobalState(this.clippingPlanes,z),N!==null&&pt.render(S.state.shadowsArray,j,z);let X=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let yt=K.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let vt=yt[Rt];um(vt,j,z,K),X.add(vt)}else um(yt,j,z,K),X.add(yt)}),S=M.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(b,z,j=null){let X=this.compile(b,z,j);return new Promise(K=>{function yt(){if(X.forEach(function(Rt){let Ct=qt.get(Rt).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Rt)}),X.size===0){K(b);return}setTimeout(yt,10)}Ue.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let vf=null;function Rx(b){vf&&vf(b)}function fm(){yo.stop()}function dm(){yo.start()}let yo=new fg;yo.setAnimationLoop(Rx),typeof self<"u"&&yo.setContext(self),this.setAnimationLoop=function(b){vf=b,At.setAnimationLoop(b),b===null?yo.stop():yo.start()},At.addEventListener("sessionstart",fm),At.addEventListener("sessionend",dm),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(b,z);let j=At.enabled===!0&&At.isPresenting===!0,X=L!==null&&(tt===null||j)&&L.begin(R,tt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(z),z=At.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,z,tt),S=et.get(b,M.length),S.init(z),S.state.textureUnits=jt.getTextureUnits(),M.push(S),Xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?rn.setFromArrayCamera(z):re.setFromProjectionMatrix(Xe,ls,z.reversedDepth),si=this.localClippingEnabled,ze=nt.init(this.clippingPlanes,si),E=xt.get(b,v.length),E.init(),v.push(E),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&xf(Rt,z,-1/0,R.sortObjects)}xf(b,z,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Kt,He),Di=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Di&&D.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ze===!0&&nt.beginShadows();let K=S.state.shadowsArray;if(pt.render(K,b,z),ze===!0&&nt.endShadows(),(X&&L.hasRenderPass())===!1){let Rt=E.opaque,vt=E.transmissive;if(S.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(vt.length>0)for(let Ut=0,ee=Ct.length;Ut<ee;Ut++){let me=Ct[Ut];mm(Rt,vt,b,me)}Di&&D.render(b);for(let Ut=0,ee=Ct.length;Ut<ee;Ut++){let me=Ct[Ut];pm(E,b,me,me.viewport)}}else vt.length>0&&mm(Rt,vt,b,z),Di&&D.render(b),pm(E,b,z)}tt!==null&&G===0&&(jt.updateMultisampleRenderTarget(tt),jt.updateRenderTargetMipmap(tt)),X&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,z),dt.resetDefaultState(),B=-1,H=null,M.pop(),M.length>0?(S=M[M.length-1],jt.setTextureUnits(S.state.textureUnits),ze===!0&&nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function xf(b,z,j,X){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Rt=z.isArrayCamera?rn:re;if(!b.frustumCulled||b.intersectsFrustum(Rt)){X&&An.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xe);let vt=ct.update(b),Ct=b.material;Ct.visible&&E.push(b,vt,Ct,j,An.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Rt=z.isArrayCamera?rn:re;if(!b.frustumCulled||b.intersectsFrustum(Rt)){let vt=ct.update(b),Ct=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),An.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),An.copy(vt.boundingSphere.center)),An.applyMatrix4(b.matrixWorld).applyMatrix4(Xe)),Array.isArray(Ct)){let Ut=vt.groups;for(let ee=0,me=Ut.length;ee<me;ee++){let It=Ut[ee],ge=Ct[It.materialIndex];ge&&ge.visible&&E.push(b,vt,ge,j,An.z,It,z)}}else Ct.visible&&E.push(b,vt,Ct,j,An.z,null,z)}}}let yt=b.children;for(let Rt=0,vt=yt.length;Rt<vt;Rt++)xf(yt[Rt],z,j,X)}function pm(b,z,j,X){let{opaque:K,transmissive:yt,transparent:Rt}=b;S.setupLightsView(j),ze===!0&&nt.setGlobalState(R.clippingPlanes,j),X&&gt.viewport(Y.copy(X)),K.length>0&&rA(K,z,j),yt.length>0&&rA(yt,z,j),Rt.length>0&&rA(Rt,z,j),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function mm(b,z,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let It=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new hn(1,1,{generateMipmaps:!0,type:It?En:ki,minFilter:Ts,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let yt=S.state.transmissionRenderTarget[X.id],Rt=X.viewport||Y;yt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(yt),R.getClearColor(Z),at=R.getClearAlpha(),at<1&&R.setClearColor(16777215,.5),R.clear(),Di&&D.render(j);let ee=R.toneMapping;R.toneMapping=Vs;let me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),ze===!0&&nt.setGlobalState(R.clippingPlanes,X),rA(b,j,X),jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ge=0,mn=z.length;ge<mn;ge++){let Ye=z[ge],{object:Ve,geometry:oi,material:Dt,group:pi}=Ye;if(Dt.side===Nn&&Ve.layers.test(X.layers)){let Te=Dt.side;Dt.side=vn,Dt.needsUpdate=!0,gm(Ve,j,X,oi,Dt,pi),Dt.side=Te,Dt.needsUpdate=!0,It=!0}}It===!0&&(jt.updateMultisampleRenderTarget(yt),jt.updateRenderTargetMipmap(yt))}R.setRenderTarget(vt,Ct,Ut),R.setClearColor(Z,at),me!==void 0&&(X.viewport=me),R.toneMapping=ee}function rA(b,z,j){let X=z.isScene===!0?z.overrideMaterial:null;for(let K=0,yt=b.length;K<yt;K++){let Rt=b[K],{object:vt,geometry:Ct,group:Ut}=Rt,ee=Rt.material;ee.allowOverride===!0&&X!==null&&(ee=X),vt.layers.test(j.layers)&&gm(vt,z,j,Ct,ee,Ut)}}function gm(b,z,j,X,K,yt){N!==null&&K.isNodeMaterial&&N.setObject(b,K),b.onBeforeRender(R,z,j,X,K,yt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(R,z,j,X,b,yt),K.transparent===!0&&K.side===Nn&&K.forceSinglePass===!1?(K.side=vn,K.needsUpdate=!0,R.renderBufferDirect(j,z,X,K,b,yt),K.side=Yr,K.needsUpdate=!0,R.renderBufferDirect(j,z,X,K,b,yt),K.side=Nn):R.renderBufferDirect(j,z,X,K,b,yt),b.onAfterRender(R,z,j,X,K,yt)}function vm(b){let z=0;for(let j of b)j.texture!==null&&z++;return z}function El(b,z,j){z.isScene!==!0&&(z=ri);let X=qt.get(b),K=S.state.lights,yt=S.state.shadowsArray,Rt=K.state.version,vt=st.getParameters(b,K.state,yt,z,j,S.state.lightProbeGridArray),Ct=st.getProgramCacheKey(vt),Ut=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=P.get(b.envMap||X.environment,ee),X.envMapRotation=X.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Re),Ut=new Map,X.programs=Ut,X.programVariants=new Map);let me=Ut.get(Ct);if(me!==void 0){if(X.currentProgram===me&&X.lightsStateVersion===Rt)return ym(b,vt),me}else vt.uniforms=st.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,j,vt),b.onBeforeCompile(vt,R),me=st.acquireProgram(vt,Ct),Ut.set(Ct,me),X.uniforms=vt.uniforms;let It=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=nt.uniform),ym(b,vt),X.needsLights=Fx(b),X.lightsStateVersion=Rt,X.needsLights&&(It.ambientLightColor.value=K.state.ambient,It.lightProbe.value=K.state.probe,It.sunLights.value=K.state.sun,It.sunLightShadows.value=K.state.sunShadow,It.directionalLights.value=K.state.directional,It.directionalLightShadows.value=K.state.directionalShadow,It.spotLights.value=K.state.spot,It.spotLightShadows.value=K.state.spotShadow,It.rectAreaLights.value=K.state.rectArea,It.ltc_1.value=K.state.rectAreaLTC1,It.ltc_2.value=K.state.rectAreaLTC2,It.pointLights.value=K.state.point,It.pointLightShadows.value=K.state.pointShadow,It.hemisphereLights.value=K.state.hemi,It.sunShadowMatrix.value=K.state.sunShadowMatrix,It.sunShadowCascade.value=K.state.sunShadowCascade,It.directionalShadowMatrix.value=K.state.directionalShadowMatrix,It.spotLightMatrix.value=K.state.spotLightMatrix,It.spotLightMap.value=K.state.spotLightMap,It.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=vm(S.state.lightProbeGridArray),X.currentProgram=me,X.uniformsList=null,me}function Ix(b,z,j,X,K){let yt=qt.get(b),Rt=yt.currentProgram.id+","+X+","+K,vt=yt.programVariants.get(Rt);return vt===void 0?(vt=El(b,z,j),yt.programVariants.set(Rt,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=X,yt.toneMapping=K),vt}function xm(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Ka.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function ym(b,z){let j=qt.get(b);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Dx(b,z,j,X,K){z.isScene!==!0&&(z=ri),jt.resetTextureUnits();let yt=z.fog,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,vt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:pe.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ut=P.get(X.envMap||Rt,Ct),ee=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,mn=!!j.morphAttributes.color,Ye=Vs;X.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ye=R.toneMapping);let Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,oi=Ve!==void 0?Ve.length:0,Dt=qt.get(X),pi=S.state.lights;if(ze===!0&&(si===!0||b!==H)){let an=b===H&&X.id===B;nt.setState(X,b,an)}let Te=!1,wo=!1;X.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==pi.state.version||K.isBatchedMesh&&Dt.batching===!1||!K.isBatchedMesh&&Dt.batching===!0||K.isBatchedMesh&&Dt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Dt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Dt.instancing===!1||!K.isInstancedMesh&&Dt.instancing===!0||K.isSkinnedMesh&&Dt.skinning===!1||!K.isSkinnedMesh&&Dt.skinning===!0||K.isInstancedMesh&&Dt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Dt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Dt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Dt.instancingMorph===!1&&K.morphTexture!==null||Dt.envMap!==Ut||X.fog===!0&&Dt.fog!==yt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==nt.numPlanes||Dt.numIntersection!==nt.numIntersection)||Dt.vertexAlphas!==ee||Dt.vertexTangents!==me||Dt.morphTargets!==It||Dt.morphNormals!==ge||Dt.morphColors!==mn||Dt.morphTargetsCount!==oi||Dt.numLightProbeGrids!==vm(S.state.lightProbeGridArray)?Te=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Ye)&&(wo=!0):(Te=!0,Dt.__version=X.version);let ai=Dt.currentProgram;(Te===!0||wo===!0)&&(ai=wo===!0?Ix(X,z,K,vt,Ye):El(X,z,K),N&&X.isNodeMaterial&&N.onUpdateProgram(X,ai,Dt));let oA=!1,Ir=!1,_o=!1,be=ai.getUniforms(),Yn=Dt.uniforms;if(gt.useProgram(ai.program)&&(oA=!0,Ir=!0,_o=!0),X.id!==B&&(B=X.id,Ir=!0),oA||H!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),be.setValue(U,"projectionMatrix",b.projectionMatrix),be.setValue(U,"viewMatrix",b.matrixWorldInverse);let zn=be.map.cameraPosition;zn!==void 0&&zn.setValue(U,Yi.setFromMatrixPosition(b.matrixWorld)),Ce.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),H!==b&&(H=b,Ir=!0,_o=!0)}if(Dt.needsLights&&(pi.state.sunShadowMap.length>0&&be.setValue(U,"sunShadowMap",pi.state.sunShadowMap,jt),pi.state.directionalShadowMap.length>0&&be.setValue(U,"directionalShadowMap",pi.state.directionalShadowMap,jt),pi.state.spotShadowMap.length>0&&be.setValue(U,"spotShadowMap",pi.state.spotShadowMap,jt),pi.state.pointShadowMap.length>0&&be.setValue(U,"pointShadowMap",pi.state.pointShadowMap,jt)),K.isSkinnedMesh){be.setOptional(U,K,"bindMatrix"),be.setOptional(U,K,"bindMatrixInverse");let an=K.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),be.setValue(U,"boneTexture",an.boneTexture,jt))}K.isBatchedMesh&&(be.setOptional(U,K,"batchingTexture"),be.setValue(U,"batchingTexture",K._matricesTexture,jt),be.setOptional(U,K,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",K._indirectTexture,jt),be.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",K._colorsTexture,jt));let xs=j.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&it.update(K,j,ai),(Ir||Dt.receiveShadow!==K.receiveShadow)&&(Dt.receiveShadow=K.receiveShadow,be.setValue(U,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Yn.envMapIntensity.value=z.environmentIntensity),Yn.dfgLUT!==void 0&&(Yn.dfgLUT.value=TM()),Ir){if(be.setValue(U,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Lx(Yn,_o),yt&&X.fog===!0&&ft.refreshFogUniforms(Yn,yt),ft.refreshMaterialUniforms(Yn,X,_t,Bt,S.state.transmissionRenderTarget[b.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let an=w,zn=0;for(let er of S.state.lightProbeGridArray)er.texture!==null&&(an.textures[zn]=er.texture,an.min[zn]=er.boundingBox.min,an.max[zn]=er.boundingBox.max,an.resolution[zn]=er.resolution,zn++);for(let er in an)an[er].length=zn;Yn.probesSH.value=an.textures,Yn.probesMin.value=an.min,Yn.probesMax.value=an.max,Yn.probesResolution.value=an.resolution}Ka.upload(U,xm(Dt),Yn,jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ka.upload(U,xm(Dt),Yn,jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(U,"center",K.center),be.setValue(U,"modelViewMatrix",K.modelViewMatrix),be.setValue(U,"normalMatrix",K.normalMatrix),be.setValue(U,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let an=X.uniformsGroups;for(let zn=0,er=an.length;zn<er;zn++){let _m=an[zn];Ot.update(_m,ai),Ot.bind(_m,ai)}}return ai}function Lx(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Fx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(b,z,j){let X=qt.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(b.texture).__webglTexture=z,qt.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let j=qt.get(b);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,j=0){tt=b,W=z,G=j;let X=null,K=!1,yt=!1;if(b){let vt=qt.get(b);if(vt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),Y.copy(b.viewport),ot.copy(b.scissor),Et=b.scissorTest,gt.viewport(Y),gt.scissor(ot),gt.setScissorTest(Et),B=-1;return}else if(vt.__webglFramebuffer===void 0)jt.setupRenderTarget(b);else if(vt.__hasExternalTextures)jt.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ee=b.depthTexture;if(vt.__boundDepthTexture!==ee){if(ee!==null&&qt.has(ee)&&(b.width!==ee.image.width||b.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let Ut=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?X=Ut[z][j]:X=Ut[z],K=!0):b.samples>0&&jt.useMultisampledRTT(b)===!1?X=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?X=Ut[j]:X=Ut,Y.copy(b.viewport),ot.copy(b.scissor),Et=b.scissorTest}else Y.copy(zt).multiplyScalar(_t).floor(),ot.copy(ce).multiplyScalar(_t).floor(),Et=we;if(j!==0&&(X=O),gt.bindFramebuffer(U.FRAMEBUFFER,X)&&gt.drawBuffers(b,X),gt.viewport(Y),gt.scissor(ot),gt.setScissorTest(Et),K){let vt=qt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,j)}else if(yt){let vt=z;for(let Ct=0;Ct<b.textures.length;Ct++){let Ut=qt.get(b.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Ut.__webglTexture,j,vt)}}else if(b!==null&&j!==0){let vt=qt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,j)}B=-1};function wm(b){let z=qt.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Ce.textureFormatReadable(b.format),z.__typeReadable=Ce.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,j,X,K,yt,Rt,vt=0){if(!(b&&b.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ct=Ct[Rt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){gt.bindFramebuffer(U.FRAMEBUFFER,Ct);try{let Ut=b.textures[vt],ee=Ut.format,me=Ut.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let It=wm(Ut);if(It.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-X&&j>=0&&j<=b.height-K&&U.readPixels(z,j,X,K,ht.convert(ee),ht.convert(me),yt)}finally{let Ut=tt!==null?qt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,z,j,X,K,yt,Rt,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ct=Ct[Rt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(z>=0&&z<=b.width-X&&j>=0&&j<=b.height-K){gt.bindFramebuffer(U.FRAMEBUFFER,Ct);let Ut=b.textures[vt],ee=Ut.format,me=Ut.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let It=wm(Ut);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),U.readPixels(z,j,X,K,ht.convert(ee),ht.convert(me),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let mn=tt!==null?qt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,mn);let Ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await O0(U,Ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ge),U.deleteSync(Ye),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,j=0){let X=Math.pow(2,-j),K=Math.floor(b.image.width*X),yt=Math.floor(b.image.height*X),Rt=z!==null?z.x:0,vt=z!==null?z.y:0;jt.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Rt,vt,K,yt),gt.unbindTexture()},this.copyTextureToTexture=function(b,z,j=null,X=null,K=0,yt=0){let Rt,vt,Ct,Ut,ee,me,It,ge,mn,Ye=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(j!==null)Rt=j.max.x-j.min.x,vt=j.max.y-j.min.y,Ct=j.isBox3?j.max.z-j.min.z:1,Ut=j.min.x,ee=j.min.y,me=j.isBox3?j.min.z:0;else{let be=Math.pow(2,-K);Rt=Math.floor(Ye.width*be),vt=Math.floor(Ye.height*be),b.isDataArrayTexture?Ct=Ye.depth:b.isData3DTexture?Ct=Math.floor(Ye.depth*be):Ct=1,Ut=0,ee=0,me=0}X!==null?(It=X.x,ge=X.y,mn=X.z):(It=0,ge=0,mn=0);let Ve=ht.convert(z.format),oi=ht.convert(z.type),Dt;z.isData3DTexture?(jt.setTexture3D(z,0),Dt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(jt.setTexture2DArray(z,0),Dt=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(z,0),Dt=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let pi=gt.getParameter(U.UNPACK_ROW_LENGTH),Te=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),wo=gt.getParameter(U.UNPACK_SKIP_PIXELS),ai=gt.getParameter(U.UNPACK_SKIP_ROWS),oA=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ye.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),gt.pixelStorei(U.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,me);let Ir=b.isDataArrayTexture||b.isData3DTexture,_o=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let be=qt.get(b),Yn=qt.get(z),xs=qt.get(be.__renderTarget),an=qt.get(Yn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,xs.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let zn=0;zn<Ct;zn++)Ir&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,K,me+zn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.get(z).__webglTexture,yt,mn+zn)),U.blitFramebuffer(Ut,ee,Ut+Rt,ee+vt,It,ge,It+Rt,ge+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||qt.has(b)){let be=qt.get(b),Yn=qt.get(z);gt.bindFramebuffer(U.READ_FRAMEBUFFER,C),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let xs=0;xs<Ct;xs++)Ir?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,be.__webglTexture,K,me+xs):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,K),_o?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yn.__webglTexture,yt,mn+xs):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yn.__webglTexture,yt),K!==0?U.blitFramebuffer(Ut,ee,Ut+Rt,ee+vt,It,ge,It+Rt,ge+vt,U.COLOR_BUFFER_BIT,U.NEAREST):_o?U.copyTexSubImage3D(Dt,yt,It,ge,mn+xs,Ut,ee,Rt,vt):U.copyTexSubImage2D(Dt,yt,It,ge,Ut,ee,Rt,vt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _o?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Dt,yt,It,ge,mn,Rt,vt,Ct,Ve,oi,Ye.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,yt,It,ge,mn,Rt,vt,Ct,Ve,Ye.data):U.texSubImage3D(Dt,yt,It,ge,mn,Rt,vt,Ct,Ve,oi,Ye):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,It,ge,Rt,vt,Ve,oi,Ye.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,It,ge,Ye.width,Ye.height,Ve,Ye.data):U.texSubImage2D(U.TEXTURE_2D,yt,It,ge,Rt,vt,Ve,oi,Ye);gt.pixelStorei(U.UNPACK_ROW_LENGTH,pi),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,wo),gt.pixelStorei(U.UNPACK_SKIP_ROWS,ai),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,oA),yt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&jt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?jt.setTextureCube(b,0):b.isData3DTexture?jt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?jt.setTexture2DArray(b,0):jt.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){W=0,G=0,tt=null,gt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var xr={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var xi=k,Xs=ln,CM=Fi,T={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Bn=.085,Vd=xr.names,je=Vd.map(i=>new xi(...xr.bones[i])),vi=i=>Vd.indexOf(i),Nd=new xi(1,0,0),Mg=new xi(0,1,0),Ec=new xi(0,0,1),Kr=35*Math.PI/180,jn={th:je[vi("thighL")].distanceTo(je[vi("shinL")]),sh:je[vi("shinL")].distanceTo(je[vi("footL")]),ua:je[vi("armL")].distanceTo(je[vi("foreL")]),fa:je[vi("foreL")].distanceTo(je[vi("handL")])},yr=new xi,Cc=new xi,PM=new xi,su=new xi,Od=new xi,wr=new Xs,Pc=new Xs,ru=new Xs,ou=new CM,Sg=new Wt;function au(i,t,e){su.copy(t).negate(),Od.crossVectors(su,e).normalize();let n=PM.crossVectors(Od,su).normalize();return Sg.makeBasis(Od,su,n),i.setFromRotationMatrix(Sg)}var ui=()=>{let i=new Float32Array(T.N);return i[T.L]=.095,i[T.R]=-.095,i[T.L+1]=i[T.R+1]=Bn,i};function hu(){return Vd.map((i,t)=>{let e=new Bo;return e.name=i,e.position.copy(je[t]),e})}var Tg=()=>je.map(i=>new Wt().makeTranslation(-i.x,-i.y,-i.z)),Bc=new Xs,Jr=new Xs,Gd=new Xs,Hd=new Xs,ja=new xi,lu=new xi,Zr=new xi,cu=new Xs,As=new xi,_r=new xi;function uu(i,t){Bc.setFromEuler(ou.set(t[T.ppitch],t[T.pyaw],t[T.proll],"YXZ")),Jr.setFromEuler(ou.set(t[T.cpitch],t[T.cyaw],t[T.croll],"YXZ")),Gd.slerpQuaternions(Bc,Jr,.5);let e=i[0];e.position.copy(je[0]).add(yr.set(t[T.px],t[T.py],t[T.pz])),e.quaternion.copy(Bc);let n=i[1];n.position.copy(je[1]).sub(je[0]).applyQuaternion(Bc).add(e.position),n.quaternion.copy(Gd);let s=i[2];s.position.copy(je[2]).sub(je[1]).applyQuaternion(Gd).add(n.position),s.quaternion.copy(Jr),Hd.setFromEuler(ou.set(t[T.hpitch],t[T.hyaw],0,"YXZ"));let r=i[3];r.position.copy(je[3]).sub(je[2]).applyQuaternion(Jr).add(s.position),r.quaternion.slerpQuaternions(Jr,Hd,.45);let o=i[4];o.position.copy(je[4]).sub(je[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Hd);for(let a=0;a<2;a++){let c=a?-1:1,l=a?T.R:T.L,A=a?"R":"L",u=a?Au.R:Au.L;ja.copy(je[u]).sub(je[0]).applyQuaternion(Bc).add(e.position),Zr.set(t[l],t[l+1],t[l+2]),As.subVectors(Zr,ja);let h=As.length(),f=(jn.th+jn.sh)*.9995;h>f&&(As.multiplyScalar(f/h),Zr.copy(ja).add(As),h=f),As.divideScalar(h);let d=c*t[l+6];_r.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(wr.setFromAxisAngle(Mg,t[T.pyaw]*.6)),_r.addScaledVector(As,-_r.dot(As)),_r.lengthSq()<.02&&_r.set(0,As.z>0?1:-1,0).addScaledVector(As,-As.y*(As.z>0?1:-1)),_r.normalize();let g=(jn.th*jn.th+h*h-jn.sh*jn.sh)/(2*h),m=Math.sqrt(Math.max(0,jn.th*jn.th-g*g));lu.copy(ja).addScaledVector(As,g).addScaledVector(_r,m);let p=i[u],y=i[u+1],x=i[u+2],w=i[u+3];p.position.copy(ja),au(p.quaternion,yr.subVectors(lu,ja).normalize(),_r),y.position.copy(lu),au(y.quaternion,yr.subVectors(Zr,lu).normalize(),_r),cu.setFromEuler(ou.set(t[l+3],c*t[l+4],c*t[l+5],"YXZ")),x.position.copy(Zr),x.quaternion.copy(cu),w.position.copy(je[u+3]).sub(je[u+2]).applyQuaternion(cu).add(Zr);let E=Zr.y<.24&&t[l+3]>0?Math.min(t[l+3],.75)*_c.smoothstep(.26-Zr.y,0,.08):0;w.quaternion.copy(cu).multiply(wr.setFromAxisAngle(Nd,-E));let S=a?T.AR:T.AL,v=a?Au.AR:Au.AL,M=i[v],L=i[v+1],R=i[v+2];M.position.copy(je[v]).sub(je[2]).applyQuaternion(Jr).add(s.position),Pc.setFromAxisAngle(Ec,c*t[S+1]).multiply(wr.setFromAxisAngle(Nd,-t[S])).multiply(wr.setFromAxisAngle(Mg,-c*t[S+2])),ru.copy(Jr).multiply(Pc);let I=wr.setFromAxisAngle(Ec,-c*Kr);if(M.quaternion.copy(ru).multiply(I),yr.set(0,-jn.ua,0).applyQuaternion(ru).add(M.position),L.position.copy(yr),Pc.copy(ru).multiply(wr.setFromAxisAngle(Nd,-t[S+3])),L.quaternion.copy(Pc).multiply(wr.setFromAxisAngle(Ec,-c*Kr)),R.position.set(0,-jn.fa,0).applyQuaternion(Pc).add(L.position),R.quaternion.copy(L.quaternion),t[T.hold]>.001){let N=t[T.hold];Cc.set(t[T.hx]+c*t[T.spread],t[T.hy],t[T.hz]).sub(M.position);let O=Cc.length(),C=(jn.ua+jn.fa)*.995;O>C&&(Cc.multiplyScalar(C/O),O=C);let V=Cc.clone().divideScalar(O),W=new xi(c*.75,-.55,-.35).applyQuaternion(Jr);W.addScaledVector(V,-W.dot(V)).normalize();let G=(jn.ua**2+O*O-jn.fa**2)/(2*O),tt=Math.sqrt(Math.max(0,jn.ua**2-G*G)),B=M.position.clone().addScaledVector(V,G).addScaledVector(W,tt),H=M.position.clone().add(Cc),Y=W.clone().negate(),ot=au(new Xs,B.clone().sub(M.position).normalize(),Y).multiply(wr.setFromAxisAngle(Ec,-c*Kr)),Et=au(new Xs,H.clone().sub(B).normalize(),Y).multiply(wr.setFromAxisAngle(Ec,-c*Kr));M.quaternion.slerp(ot,N),yr.set(c*Math.sin(Kr),-Math.cos(Kr),0).applyQuaternion(M.quaternion),L.position.copy(M.position).addScaledVector(yr,jn.ua),L.quaternion.slerp(Et,N),yr.set(c*Math.sin(Kr),-Math.cos(Kr),0).applyQuaternion(L.quaternion),R.position.copy(L.position).addScaledVector(yr,jn.fa),R.quaternion.copy(L.quaternion)}}}var Au={L:vi("thighL"),R:vi("thighR"),AL:vi("armL"),AR:vi("armR")},C3=vi("head"),P3=vi("handL"),B3=vi("handR");var{sin:Ni,cos:Wd,abs:Xd,min:Yd,max:fu,PI:$i,exp:D3,sign:L3,hypot:F3,atan2:z3}=Math,$a=$i*2,On=i=>Yd(1,fu(0,i)),kt=(i,t,e)=>(e=On((e-i)/(t-i)),e*e*(3-2*e)),rt=(i,t,e)=>i+(t-i)*e,Qd=$i/180,fn=(i,t)=>{let e=(t-i)%$a;return e>$i&&(e-=$a),e<-$i&&(e+=$a),e},Ys=(i,t,e,n)=>{for(let s=0;s<T.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function Se(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],c=o-s,l=(t-s)/c,A=n?(a-i[n-1][1])/(o-i[n-1][0])*c:0,u=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(A+l*(-3*r+3*a-2*A-u+l*(2*r-2*a+A+u)))}function xn(i,t,e=0,n=0){let s=Ni(t*2.1+e*3);i.set(ui());let r=.03+n*.05;i[T.py]=-.035-n*.13+s*.004,i[T.px]=Ni(t*.9+e)*.012,i[T.cpitch]=.05+n*.42+s*.012,i[T.ppitch]=n*.22,i[T.hpitch]=-n*.05,i[T.pz]=-n*.05;for(let[o,a]of[[T.L,1],[T.R,-1]])i[o]=a*(.105+r),i[o+1]=Bn,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[T.AL,T.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var Eg=[0,0],Cs={y:0,d:0,t:0};function BM(i,t,e,n,s){if(i<t){let r=i/t;Cs.d=rt(e,-e,r);let o=kt(.62,1,r);Cs.y=Bn+o*(.055+.045*s),Cs.t=o*(.75+.25*s)-kt(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;Cs.d=rt(-e,e*(1+.12*s*(1-r)),o);let a=Ni($i*Yd(1,r*1.18))*(1-r*.35);Cs.y=Bn+.1*(1-kt(0,.25,r))*1+n*a,Cs.t=rt(1,-.28,kt(.1,.75,r))+s*.55*a*(1-r)}}function qd(i,t,e,n,s,r={}){let o=kt(1.2,5.2,t),a=.42+.17*t,c=rt(.6,.36,kt(.5,5,t)),l=a*c,A=rt(.07,.36,o);i.set(ui());let u=Wd($a*2*s),h=r.low||0,f=0;for(let[g,m]of[[T.L,1],[T.R,-1]]){let p=(s+f++*.5)%1;BM(p,c,l,A,o);let y=rt(.095,.052,o)+Xd(e)*.05;i[g]=m*y+e*Cs.d,i[g+2]=n*Cs.d+.02*o,i[g+1]=Cs.y,i[g+3]=Cs.t*n,i[g+4]=.1,i[g+6]=.06,Eg[f-1]=Cs.d/l}let d=Eg[0];i[T.py]=-.04-.035*o+.024*o*-u*-1+.008*u-h*.08,i[T.pz]=-.02*o,i[T.pyaw]=-d*.17*o*n,i[T.ppitch]=.1*o,i[T.proll]=.05*o*Ni($a*s+.6),i[T.cpitch]=rt(.05,.27,o)*fu(.25,n)+h*.25,i[T.cyaw]=d*.24*(.3+.7*o)*n,i[T.croll]=-i[T.proll]*.7,i[T.hpitch]=.02,i[T.hyaw]=0;for(let[g,m]of[[T.AL,-1],[T.AR,1]]){let p=m*d;i[g]=.12*o+p*rt(.28,.92,o),i[g+1]=rt(.14,.2,o)+(p<0?.1*o:0),i[g+3]=rt(.35,1.55,o)+(p>0?.25*o:-.15*o),i[g+2]=.35*o+(p>0?.35*o:0)}return i}var Kd=i=>i/(2*(.42+.17*i)),hs={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},Oo={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function RM(i,t,e){let n=hs[t.style],s=t.foot,r=s>0?T.L:T.R,o=s>0?T.R:T.L,a=s>0?T.AR:T.AL,c=s>0?T.AL:T.AR,l=e/n,A=t.pow??.8,u=Ni(t.dir),h=Wd(t.dir),f=h,d=-u,g=(V,W)=>[t.bx+u*V+f*W,t.bz+h*V+d*W],m=t.style,p=m==="curl"?1:m==="pass"?1.25:0,y=g(-.03,-s*.21);i[o]=y[0],i[o+2]=y[1]-(t.slip||0),i[o+1]=Bn+.05*(1-kt(.1,.5,l))+(l>1.5?.05*kt(1.5,2,l)*A:0),i[o+3]=-.18*(1-kt(.2,.55,l))+.5*kt(1.35,2,l)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let x,w,E,S,v,M=0;m==="pass"?(x=Se([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),w=Se([[0,s*.06],[1,0],[2.9,s*.1]],l),E=Se([[0,Bn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Bn]],l),S=-.12,v=kt(.2,.8,l)*(1-kt(1.8,2.8,l))*78*Qd):m==="curl"?(x=Se([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),w=Se([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),E=Se([[0,Bn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Bn]],l),S=Se([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),v=kt(.3,.9,l)*(1-kt(1.3,2.4,l))*52*Qd,M=-.18*kt(.6,1,l)*(1-kt(1.3,2,l))):m==="chip"?(x=Se([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),w=0,E=Se([[0,Bn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Bn]],l),S=Se([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),v=.12):(x=Se([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),w=Se([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),E=Se([[0,Bn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,Bn]],l),S=Se([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),v=kt(.4,.9,l)*(1-kt(1.2,2,l))*.24);let L=g(x,w);i[r]=L[0],i[r+2]=L[1],i[r+1]=fu(Bn*.8,E),i[r+3]=S,i[r+4]=v+s*t.dir,i[r+5]=M,i[r+6]=v*.62+.12*kt(.2,.6,l)*(1-kt(.9,1.2,l));let R=m==="pass"?.45:m==="chip"?.6:1,I=Se([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*R;i[T.pyaw]=t.dir*.8-s*-1*I*-1,i[T.cyaw]=t.dir*.7+s*Se([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*R*1;let N=y[0]*.62,O=y[1]*.55;i[T.px]=rt(i[T.px],N,kt(0,.6,l)*(1-kt(2,3,l))),i[T.pz]=rt(i[T.pz],O-.13*kt(.1,.6,l)*R+.12*kt(1,1.7,l)*R,kt(0,.6,l)*(1-kt(2.2,3,l))),i[T.py]=-.075-.03*kt(0,.7,l)*(1-kt(1,1.6,l))+.03*kt(1.1,1.8,l)*(1-kt(2,2.8,l))*A,i[T.ppitch]=Se([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*R],[3,.03]],l),i[T.proll]=s*Se([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*R*(m==="curl"?1.35:1),i[T.cpitch]=Se([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(t.h>.5?.4:1)-(t.h>.5?.1*kt(.6,1.2,l):0),i[T.croll]=s*Se([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*R*(m==="curl"?1.5:1),i[T.hyaw]=t.dir*.5*kt(1.2,1.9,l),i[T.hpitch]=.42*kt(.1,.5,l)*(1-kt(1.25,1.7,l));let C=R;return i[a]=Se([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[a+1]=Se([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*C+(1-C)*.4,i[a+3]=Se([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[a+2]=0,i[c]=Se([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*C,i[c+1]=Se([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*C,i[c+3]=.55,i[c+2]=0,i}var Jd=.34;function Zd(i,t,e){let n=t.dir<0?-1:1,s=Xd(t.dir),r=kt(0,.16,e),o=kt(.12,.36,e),a=kt(.42,.66,e),c=kt(1.25,1.8,e),l=s*(72+14*a)*Qd*o*(1-c);xn(i,e,0,.9*(1-c));let A=t.high*.62*Ni($i*On((e-.12)/.62))*s+(1-s)*t.high*.35*Ni($i*On((e-.1)/.6)),u=s*(1-c);i[T.rroll]=-n*l,i[T.ry]=A+u*rt(0,.115,o)*1;let h=n>0?T.L:T.R,f=n>0?T.R:T.L;return i[T.py]=rt(i[T.py],-.05,o*u)-.08*r*(1-o),i[h+1]=rt(i[h+1],.16,o*u),i[h+2]=rt(i[h+2],-.18,o*u),i[h+3]=rt(0,.7,o*u),i[f+1]=rt(i[f+1],.34,o*u),i[f]=rt(i[f],n*-.12,o*u),i[f+2]=rt(i[f+2],.1,o*u),i[f+3]=rt(0,.5,o*u),i[T.cpitch]=rt(i[T.cpitch],.12,o),i[T.croll]=-n*.22*o*u,i[T.hpitch]=0,i[T.hold]=kt(.06,.28,e)*(1-c),i[T.hx]=rt(0,n*.05,s*o),i[T.hy]=rt(.95+t.high*.75,1.72,s*o),i[T.hz]=rt(.36,.2,o),i[T.spread]=.1,i}function jd(i,t=1){return i[T.hold]=t,i[T.hx]=0,i[T.hy]=1.02,i[T.hz]=.27,i[T.spread]=.105,i[T.cpitch]=fu(i[T.cpitch],.1),i}function $d(i,t){let e=t/.5;return xn(i,t),i[T.AR]=Se([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[T.AR]=Se([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[T.AR+3]=Se([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[T.AR+1]=.25,i[T.AL]=Se([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[T.cyaw]=Se([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[T.cpitch]=Se([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[T.L+2]=.18,i[T.R+2]=-.16,i}function tp(i,t,e){let n=kt(0,.16,e),s=kt(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?T.L:T.R,c=o>0?T.R:T.L;return xn(i,e),i[T.py]=rt(i[T.py],-.6,r),i[T.pz]=-.28*r,i[T.ppitch]=-.85*r,i[T.cpitch]=rt(.05,-.52,r),i[T.hpitch]=.1,i[T.proll]=o*.25*r,i[a]=rt(i[a],o*.04,r),i[a+1]=rt(Bn,.13,r),i[a+2]=rt(0,.52,r),i[a+3]=rt(0,-.5,r),i[c]=rt(i[c],-o*.12,r),i[c+1]=rt(Bn,.1,r),i[c+2]=rt(0,.1,r),i[c+3]=rt(0,.5,r),i[c+6]=.9*r,i[T.AL]=rt(.1,-.7,r),i[T.AR]=rt(.1,-.7,r),i[T.AL+1]=i[T.AR+1]=rt(.2,.85,r),i[T.AL+3]=i[T.AR+3]=.35,i}function du(i,t,e){let n=kt(0,.1,e)*(1-kt(.22,.42,e)),s=t.foot>0?T.L:T.R;return i[s]=rt(i[s],t.bx,n),i[s+2]=rt(i[s+2],Yd(.55,t.bz),n),i[s+1]=rt(i[s+1],.12,n),i[s+3]=rt(i[s+3],-.1,n),i[T.py]-=.1*n,i[T.pz]+=.1*n,i[T.cpitch]+=.2*n,i[T.AL+1]+=.5*n,i[T.AR+1]+=.5*n,i}function ep(i,t){let e=Ni($i*On(t/.75));return i[T.cpitch]+=.7*e,i[T.py]-=.1*e,i[T.AL]+=1.1*e,i[T.AR]+=.9*e,i[T.AL+1]+=.7*e,i[T.AR+1]+=.8*e,i[T.hpitch]+=.2*e,i}function np(i,t,e){let n=On(t/.42),s=Ni($i*n),r=e>0?T.L:T.R,o=-$i*.75+n*$a*.8;return i[r]=rt(i[r],e*(.02+.22*Wd(o+$i*.5)),s),i[r+2]=rt(i[r+2],.36+.17*Ni(o+$i*.5),s),i[r+1]=rt(i[r+1],.27,s),i[r+3]=rt(i[r+3],.3,s),i[T.pyaw]+=-e*.35*s,i[T.cyaw]+=e*.45*s,i[T.croll]+=-e*.2*s,i[T.px]+=e*.06*s,i[T.py]-=.04*s,i[T.AL+1]+=.6*s,i[T.AR+1]+=.6*s,i}function ip(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=Ni($i*On((r-.22)/.6));xn(i,e);let a=kt(0,.18,r)*(1-kt(.2,.3,r))+kt(.82,.9,r)*(1-kt(.92,1,r));i[T.ry]=.34*o,i[T.py]-=.13*a;for(let l of[T.L,T.R])i[l+3]=.8*o,i[l+1]=Bn+.05*o,i[l+2]=-.14*o;let c=kt(.12,.3,r)*(1-kt(.85,1,r));i[T.AL]=rt(1.2,2.9,c),i[T.AR]=rt(1.2,2.9,c),i[T.AL+1]=i[T.AR+1]=.32,i[T.AL+3]=i[T.AR+3]=rt(1.3,.35,c),i[T.hpitch]=-.25*o,i[T.cpitch]=-.1*o}else if(t==="slide"){let r=kt(0,.3,e);xn(i,e),i[T.py]=rt(-.035,-.4,r),i[T.ppitch]=-.22*r,i[T.cpitch]=-.42*r,i[T.hpitch]=-.35*r;for(let[a,c]of[[T.L,1],[T.R,-1]])i[a]=c*rt(.1,.16,r),i[a+2]=rt(0,-.38,r),i[a+1]=rt(Bn,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=Ni(e*9)*.08;i[T.AL]=i[T.AR]=rt(.2,.55+o,r),i[T.AL+1]=i[T.AR+1]=rt(.2,1.75+o,r),i[T.AL+3]=i[T.AR+3]=rt(.4,.35,r)}else if(t==="pump"){xn(i,e);let r=Xd(Ni(s*5));i[T.py]-=.03*r,i[T.AR]=rt(1.9,2.6,r),i[T.AR+1]=.2,i[T.AR+3]=rt(1.7,1,r),i[T.AL]=.5,i[T.AL+3]=1.4,i[T.AL+1]=.3,i[T.cyaw]=-.25,i[T.hpitch]=-.15,i[T.croll]=.08*Ni(s*5)}else t==="sad"&&(xn(i,e),i[T.cpitch]=.22,i[T.hpitch]=.55,i[T.AL]=i[T.AR]=.5,i[T.AL+1]=i[T.AR+1]=.62,i[T.AL+3]=i[T.AR+3]=1.75,i[T.AL+2]=i[T.AR+2]=.9);return i}var{sin:yi,cos:us,abs:xe,min:$e,max:ne,hypot:Ht,atan2:Ps,PI:pu,sign:dn,sqrt:IM,exp:Go}=Math,wt=8,Q=14,Bg=(i,t)=>{wt=i,Q=t},$t=2.05,le=2,oe=4,Rg=(i,t)=>{$t=i,le=t},lt=.115,Gn=9.8,Ho=1.05,Cg=.05,wi=1.15,Ig=(i,t)=>{let e=Math.abs(t);return e<14?i:-Math.sign(t)*(e<112?Math.min(1.81,.45+(e-14)/33):Math.min(2.7,1.81+(e-112)/30))};var Rc=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],Pg={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},Dg=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],Lg=(i,t)=>{oe=i,Dg=t},DM={shot:0,dribble:0,pass:0,speed:0},mu=class{constructor(t,e=Math.random,n=1,s=null){this.rand=e;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},o=ne(0,(r.shot+r.dribble+r.pass+r.speed)/4),a=Rc[n]||Rc[1],c={...t};this.level=n,c.sp*=a.sp*(1+.05*o),c.think*=a.think*(1-.12*o);for(let l of["tackle","aim","gk","press"])c[l]=$e(.97,c[l]*a[l]);c.cut=a.cut,this.ai=[{...Pg,sp:Pg.sp*a.mate,cut:.6},c],this.score=[0,0],this.clock=this.mins||120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let l=0;l<2;l++)for(let A=0;A<oe;A++)this.p.push({id:l*oe+A,team:l,i:A,gk:A===oe-1,x:0,z:0,vx:0,vz:0,yaw:l?pu:0,ph:Math.random(),act:null,at:0,cool:0,think:e(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:lt,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(t,e={}){this.events.push({type:t,...e})}kickoff(t){let e=t?-1:1;this.phase="ready",this.pt=0,this.kick=t;for(let r of this.p){let o=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-o*(Q-.8)):(r.x=o*Dg[r.i][0]*(r.team===t?1:.55),r.z=r.i?-o*(r.team===t?.9:3.4):-o*(r.team===t?5:7)),r.yaw=r.team?pu:0}let n=this.p[t*oe+1];n.x=0,n.z=-e*.5;let s=this.ball;Object.assign(s,{x:0,y:lt,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=t?this.nearest(0,0,0).id:1}nearest(t,e,n,s){let r=null,o=1e9;for(let a of this.p)if(a.team===t&&!a.gk&&a!==s){let c=Ht(a.x-e,a.z-n);c<o&&(o=c,r=a)}return r}fwd(t){return[yi(t.yaw),us(t.yaw)]}might(t){return t.team?DM:t.pw||this.pw}mine(t){return t.team===0&&t.id===this.ctl}busy(t){return t.act&&["strike","slide","dive","stumble","throw","hold"].includes(t.act.type)}aimAt(t,e,n,s){let r=t.team?-Q:Q,o=e-t.x,a=r-t.z,c=Ht(o,a);return{style:n>1.15&&s<.55&&c>3.5?"chip":xe(e)>.75&&s<.86?"curl":"laces",d:c}}shoot(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;let{style:r,d:o}=this.aimAt(t,e,n,s),a=t.team?-Q:Q,c=Ps(e-t.x,a-t.z),l=dn(e-t.x)*(t.team?-1:1)||1,A=r==="curl"?-l:(xe(fn(t.yaw,c))>.5?-dn(fn(t.yaw,c)):-1)||-1,u=c-A*(r==="curl"?.3:.16);return t.act={type:"strike",style:r,foot:A,pow:s,t:0,shot:{tx:e,ty:n,yaw:c,style:r,pow:s},face:u,hit:!1,h:On(n/2),goal:a},this.stats.shots+=t.team?0:1,this.say("windup",{p:t.id}),!0}path(t,e,n,s,r=22){let{style:o}=this.aimAt(t,e,n,s),a=this.ball,c=t.team?-Q:Q,l=c-a.z,A=e-a.x,u=Ht(A,l),h=dn(e-t.x)||1,f=this.might(t).shot,d=(1+.18*f)*(o==="chip"?rt(8.5,11,s):o==="curl"?rt(12,16.5,s):rt(14,22,s)),g=u/d,m=o==="curl"?h*rt(5,8.5,s)*(1+.35*f)*$e(1,u/7):0,p=[];for(let y=0;y<=r;y++){let x=g*y/r;p.push([a.x+(A/g-m*g/2)*x+m*x*x/2,ne(lt*.7,lt+((n-lt)/g+Gn*g/2)*x-Gn*x*x/2),a.z+l/g*x])}return{style:o,pts:p,foot:o==="curl"?-h:0}}pick(t,e,n){let s=null,r=-1e9,o=Ht(e,n)>.25,a=o?Ps(e,n):t.yaw;for(let c of this.p)if(c.team===t.team&&c!==t&&!c.gk){let l=c.x-t.x,A=c.z-t.z,u=Ht(l,A),f=-xe(fn(a,Ps(l,A)))*(o?3:1.8)-xe(u-6)*.05;for(let d of this.p)d.team!==t.team&&!d.gk&&this.lane(t,c,d)<.7&&(f-=.35);f>r&&(r=f,s=c)}return s}pass(t,e,n){if(this.ball.owner!==t||this.busy(t))return!1;let s=this.pick(t,e,n);return s?this.passTo(t,s):!1}meet(t,e,n,s){let r=n.x,o=n.z,a=9,c=.5;for(let l=0;l<4;l++){let A=Ht(r-t,o-e);if(s)c=ne(.55,A/10.5),a=A/c;else{let h=rt(5.2,7,On(A/12));a=IM(h*h+4*A),c=(a-h)/2+.02}let u=$e(.7,c)*.75;r=ne(-wt+.7,$e(wt-.7,n.x+n.vx*u)),o=ne(-Q+.9,$e(Q-.9,n.z+n.vz*u))}return{x:r,z:o,v:a,T:c}}lane(t,e,n){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r||1,a=On(((n.x-t.x)*s+(n.z-t.z)*r)/o);return Ht(n.x-t.x-s*a,n.z-t.z-r*a)}passTo(t,e){let{x:n,z:s}=this.meet(t.x,t.z,e),r=Ht(n-t.x,s-t.z),o=Ps(n-t.x,s-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=$e(a,this.lane(t,{x:n,z:s},A)));let c=fn(t.yaw,o),l=c>0?-1:1;return t.act={type:"strike",style:"pass",foot:l,pow:.4,t:0,pass:{q:e,x:n,z:s,loft:a<.95&&r>3},face:o-l*.35,hit:!1,h:0},t.team||this.stats.passes++,!0}skill(t){if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=null,n=1e9;for(let l of this.p)if(l.team!==t.team){let A=Ht(l.x-t.x,l.z-t.z);A<n&&(n=A,e=l)}let[s,r]=this.fwd(t),o=e&&dn((e.x-t.x)*r-(e.z-t.z)*s)||1,a=Ht(t.vx,t.vz)>2.2&&this.rand()<.55;t.act={type:a?"spin":"step",t:0,side:-o,yaw0:t.yaw,len:a?.52:.42};let c=this.mine(t)?this.might(t).dribble:0;return t.safe=.85+.45*c,t.skillCool=1.5-.75*c,t.burst=.95+.35*c,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:t.act.type}),!0}tackle(t,e){if(this.ball.owner===t||this.busy(t)||t.cool>0)return!1;let n=this.ball,s=Ht(n.x-t.x,n.z-t.z),r=Ps(n.x-t.x,n.z-t.z);if(t.yaw+=fn(t.yaw,r)*.8,s>1.25||e){t.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let o=7.2;t.vx=yi(r)*o,t.vz=us(r)*o,t.cool=1.15,this.say("slide",{p:t.id})}else t.act={type:"poke",t:0,foot:-1,len:.42,done:!1},t.cool=.55;return!0}switchTo(){let t=this.ball,e=this.p[this.ctl],n=this.nearest(0,t.x+t.vx*.25,t.z+t.vz*.25,e);n&&(this.ctl=n.id)}step(t,e){this.t+=t;let n=this.ball;if(this.phase==="ready")this.pt+=t,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=ne(0,this.clock-t),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=t;let s=this.phase==="play";for(let r of this.p)r.cool=ne(0,r.cool-t),r.safe=ne(0,(r.safe||0)-t),r.skillCool=ne(0,(r.skillCool||0)-t),r.burst=ne(0,(r.burst||0)-t),r.act&&(r.act.t+=t,this.action(r,t));if(s){this.user(e,t);for(let r of this.p)r.gk?this.keeper(r,t):(r.id!==this.ctl||e.auto)&&this.think(r,t)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,t);this.apart(),this.moveBall(t),s&&this.contest(t)}finish(){this.phase="end",this.pt=0;let t=this.score[0]>this.score[1];this.say("end",{win:t});for(let e of this.p)e.act={type:"cheer",kind:e.team===0===t?e.i===1?"pump":"jump":"sad",t:0},e.vx=e.vz=0}user(t,e){let n=this.p[this.ctl],s=this.ball;if(!t.auto){let r=s.owner===n;if(n.mx=t.mx,n.mz=t.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(t.aim?.55:1),s.target===n&&!s.owner){let o=Ht(s.vx,s.vz)||1,a=s.vx/o,c=s.vz/o,l=ne(.2,(n.x-s.x)*a+(n.z-s.z)*c),A=s.x+a*l-n.x,u=s.z+c*l-n.z,h=Ht(A,u),f=$e(1,h/.5),d=A/(h||1)*f,g=u/(h||1)*f;(l<2.2||h<.35)&&(d+=t.mx*.35,g+=t.mz*.35),n.mx=d,n.mz=g;return}if(!r&&Ht(t.mx,t.mz)<.15&&!s.owner&&Ht(s.x-n.x,s.z-n.z)<5){let a=s.x+s.vx*.35,c=s.z+s.vz*.35,l=Ht(a-n.x,c-n.z);l>.25&&(n.mx=(a-n.x)/l,n.mz=(c-n.z)/l)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),o=this.p[this.ctl];this.swap=(this.swap||0)-e,r&&r!==o&&this.swap<0&&Ht(o.x-s.x,o.z-s.z)>Ht(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(t,e){let n=this.ai[t.team],s=this.ball,r=t.team?-1:1,o=s.owner,a=o&&o.team===t.team;t.think-=e,t.top=5.2*n.sp*(t.burst>0?1.2:1);let c=(m,p,y=1,x=.25)=>{let w=m-t.x,E=p-t.z,S=Ht(w,E);if(S<x){t.mx=t.mz=0;return}let v=$e(1,S/.9)*y;t.mx=w/S*v,t.mz=E/S*v};if(o===t){let m=r*Q,p=Ht(t.x,m-t.z),y=null,x=9;for(let M of this.p)if(M.team!==t.team&&!M.gk){let L=Ht(M.x-t.x,M.z-t.z);(M.z-t.z)*r>-.6&&L<x&&(x=L,y=M)}let w=(t.x>0?1:-1)*$e(1.6,xe(t.x)*.6)-t.x*.4,E=-t.x*.35+(t.i===1?.8:-.8)*r*.6,S=r*3;if(y&&x<2.6){let M=dn(t.x-y.x)||(this.rand()<.5?1:-1),L=M>0?wt-t.x:wt+t.x;E+=(L<1.2?-M:M)*3.4*(2.8-x)/2}let v=Ht(E,S);if(t.mx=E/v,t.mz=S/v,t.top*=.9,t.think<0){t.think=n.think*(.6+this.rand()*.8);let M=y&&x<1.3,L=this.rand();if(p<8.6&&(L<.35+.4*(1-p/8.6)||p<4.2)){let R=this.p[(1-t.team)*oe+oe-1],I=dn(-R.x||this.rand()-.5)||1,N=this.rand()<n.aim,O=N?I*rt(.9,1.72,this.rand()):(this.rand()-.5)*4.9,C=N?rt(.25,1.55,this.rand()):rt(.2,2.7,this.rand());this.shoot(t,O,C,rt(.5,.95,this.rand()));return}if(M&&L<.3+.3*n.press){if(this.rand()<.45&&this.skill(t)||this.pass(t,t.mx,t.mz))return}else if((L<.14||t.z*r>Q-3&&xe(t.x)>4)&&this.pass(t,-t.x*.3,r))return}return}if(a||!o&&s.target&&s.target.team===t.team&&s.target!==t){let m=o||s.target,p=t.i,x=(t.i===0||t.i===3?0:(t.i===1?1:-1)*r)*3.9*wt/8+yi(this.t*.7+t.id)*.8,w=m.z+r*(t.i===0?-3.6*Q/14:t.i===3?-.6:2.9*Q/14+yi(this.t*.5+t.id*2)*1.1);w=ne(-Q+2,$e(Q-2.6,w)),t.i===0&&m.i!==0&&m.z*r<-4&&(x=-dn(m.x)*3),Ht(x-m.x,w-m.z)<2.6&&(x+=dn(x-m.x||1)*2.4);for(let E of this.p)E.team!==t.team&&this.lane(m,{x,z:w},E)<.7&&(x+=(x>E.x?1:-1)*1.1);c(ne(-wt+1,$e(wt-1,x)),w,.9);return}if(!o){let m=this.nearest(t.team,s.x,s.z),p=$e(.8,Ht(s.x-t.x,s.z-t.z)/7);if(s.target===t){let y=Ht(s.vx,s.vz)||1,x=ne(.2,((t.x-s.x)*s.vx+(t.z-s.z)*s.vz)/y);c(s.x+s.vx/y*x,s.z+s.vz/y*x,1,.12);return}if(m===t||t.team===0&&m.id===this.ctl&&this.nearest(0,s.x,s.z,m)===t&&!1){c(s.x+s.vx*p,s.z+s.vz*p,1,.1);return}}let l=o||s,A=this.nearest(t.team,l.x,l.z),u=t.team===1?A===t:A===t&&A.id!==this.ctl,h=-r*Q;if(u){let m=Ht(l.x-t.x,l.z-t.z),p=.45+$e(.8,m*.12);c(l.x+(o?o.vx*.22:0),l.z+(o?o.vz*.22:0)-r*(m>1.6?p:0),rt(.72,1,n.press),.3),o&&m<1.35&&t.think<0&&(t.think=n.think*(1+this.rand()),this.rand()<n.tackle*(o&&this.mine(o)?1-.4*this.might(o).dribble:1)&&this.tackle(t,m>1.05&&this.rand()<.35));return}let f=this.p.filter(m=>m.team!==t.team&&!m.gk&&m!==o),d=f[t.i%ne(1,f.length)]||l,g=t.i===0?.42:.3;c(rt(d.x,0,g),rt(d.z,h,g*.8),.88,.35)}keeper(t,e){let n=this.ball,s=t.team?-1:1,r=-s*Q,o=this.ai[t.team];if(t.top=3.4,t.act){t.act.type==="hold"&&(t.mx=t.mz=0);return}let a=(n.z-r)*s,c=Ht(n.x,n.z-r),l=rt(.55,1.7,On(1-c/12));n.owner&&n.owner.team!==t.team&&c<4.4&&(l=2);let A=ne(-$t+.35,$e($t-.35,n.x*l/ne(1.2,a)*1.05)),u=r+s*l,h=A-t.x,f=u-t.z,d=Ht(h,f);if(t.mx=d>.06?h/ne(d,.35):0,t.mz=d>.06?f/ne(d,.35):0,t.face=Ps(n.x-t.x,n.z-t.z),!n.owner&&!n.shot&&Ht(n.x-t.x,n.z-t.z)<2.4&&xe(n.x)<$t+1.2&&a<2.6){let g=Ht(n.x-t.x,n.z-t.z)||1;t.top=4.6,t.mx=(n.x-t.x)/g,t.mz=(n.z-t.z)/g,g<.7&&n.y<1.3&&this.catchBall(t)}n.owner&&n.owner.team!==t.team&&!this.busy(n.owner)&&Ht(n.x-t.x,n.z-t.z)<.75&&t.cool<=0&&(t.cool=1,this.rand()<o.gk*.55&&!(n.owner.safe>0)&&this.catchBall(t))}catchBall(t){let e=this.ball;e.owner=t,e.shot=null,e.target=null,e.vx=e.vy=e.vz=0,t.act={type:"hold",t:0,len:.9},this.say("catch",{p:t.id})}action(t,e){let n=t.act,s=this.ball;if(n.type==="strike"){let r=hs[n.style],o=Oo[n.style];if(t.yaw+=fn(t.yaw,n.face)*(1-Go(-e*(n.t<r?17:2))),!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(t,n)),n.t>=o&&(t.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&Ht(s.x-t.x-yi(t.yaw)*.25,s.z-t.z-us(t.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let o=s.owner;if(!o||o.team!==t.team&&!(o.safe>0)){n.done=!0,o&&(o.cool=.7,o.act=o.act&&o.act.type==="strike"&&o.act.hit?o.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=t,s.target=null,s.shot=null;let a=n.type==="slide"?5.2:2.6;s.vx=yi(t.yaw)*a+t.vx*.25,s.vz=us(t.yaw)*a+t.vz*.25,s.vy=.5,!t.team&&o&&this.stats.steals++,this.say("tackle",{p:t.id,won:!!o})}}n.t>=n.len&&(t.act=null)}else if(n.type==="spin"||n.type==="step")(n.t>=n.len||s.owner!==t)&&(t.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=t.team?-1:1,o=null,a=-9;for(let c of this.p)if(c.team===t.team&&!c.gk){let l=9;for(let A of this.p)A.team!==t.team&&(l=$e(l,Ht(A.x-c.x,A.z-c.z)));l-=xe(Ht(c.x-t.x,c.z-t.z)-7)*.2,l>a&&(a=l,o=c)}t.act={type:"throw",t:0,len:.5,q:o},t.face=Ps(o.x-t.x,o.z-t.z)}}else if(n.type==="throw"){if(t.yaw+=fn(t.yaw,t.face)*(1-Go(-e*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,o=Ht(r.x-t.x,r.z-t.z),a=ne(.45,o/11.5);s.owner=null,s.free=.05,s.last=t,t.cool=.8,s.target=r,s.passT=0;for(let c of this.p)c.reads=this.rand()<this.ai[c.team].cut;s.x=t.x+yi(t.yaw)*.4,s.z=t.z+us(t.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*a*.7-s.x)/a,s.vz=(r.z+r.vz*a*.7-s.z)/a,s.vy=(.2-s.y)/a+Gn*a/2,s.curl=0,this.say("throw")}n.t>=n.len&&(t.act=null)}else n.type==="dive"?n.t>=1.75?t.act=null:n.move&&n.t>.1&&n.t<.62&&(t.x+=n.mx*e):n.type==="stumble"&&n.t>=n.len&&(t.act=null)}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=ne(0,hs[e.style]-e.t),o=(e.style==="pass"?.4:.38)+$e(.5,r*rt(e.style==="pass"?2.6:1.9,$e(4,t.v||0),.35)),a=us(t.yaw),c=yi(t.yaw);return[t.x+s*a+o*c,t.z-s*c+o*a]}strikeBall(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,e.pass){let f=e.pass,d=this.meet(n.x,n.z,f.q,f.loft),g=d.x-n.x,m=d.z-n.z,p=Ht(g,m)||1;n.target=f.q,n.passT=0;let y=1-.6*this.might(t).pass;for(let x of this.p)x.reads=this.rand()<this.ai[x.team].cut*(x.team?y:1);f.q.cool=0,n.vx=g/p*d.v,n.vz=m/p*d.v,n.vy=f.loft?Gn*d.T/2:0,n.y=lt,this.say("pass",{p:t.id});return}let s=e.shot,r=e.goal,o=r-n.z,a=s.tx-n.x,c=Ht(a,o),l=s.style==="chip"?rt(8.5,11,s.pow):s.style==="curl"?rt(12,16.5,s.pow):rt(14,22,s.pow),A=this.might(t).shot,u=c/(l*(1+.18*A));n.y=lt,n.vz=o/u;let h=s.style==="curl"?-e.foot*(t.team?-1:1)*rt(5,8.5,s.pow)*(1+.35*A)*$e(1,c/7):0;n.curl=h,n.vx=a/u-h*u/2,n.vy=(s.ty-n.y)/u+Gn*u/2,n.shot={by:t.id,team:t.team,tx:s.tx,ty:s.ty,T:u,t:0,goal:r,style:s.style},this.say("shot",{p:t.id,style:s.style,pow:s.pow,kmh:Math.round(l*(1+.18*A)*4.2)}),this.plan(n.shot,c)}plan(t,e){let n=this.p[(1-t.team)*oe+oe-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=xe(t.tx)<$t&&t.ty<le,o=t.T*(1-xe(n.z-t.goal)/ne(1,e)*1),c=t.tx*.9-n.x,l=ne(0,xe(c)-.35),A=rt(.2,.09,s.gk),u=A+.06+l/rt(4.4,7.4,s.gk)+(t.ty>1.45?.08:0),h=r?kt(-.17,.09,o-u)*rt(.62,.98,s.gk):0;t.team===0&&this.score[0]<this.score[1]&&(h*=.85);let f=this.might(this.p[t.by]).shot;h*=1-.3*f,r&&(h=ne(h,(1-kt(.15,1,l))*rt(.6,.92,s.gk)*(1-.18*f))),t.saved=this.rand()<h;let d=ne(-1,$e(1,c/1.5))*(n.team?-1:1),g=ne(.02,o-Jd);t.keeper=n,t.when=o,t.dive={at:t.saved?g:ne(g,A*.8),dir:xe(d)<.28?0:d,high:On((t.ty-.35)/1.4),mx:ne(0,xe(c)-1.15)*dn(c)/.5*(t.saved?1:.55)}}reach(t,e){let n=this.ball,s=e.goal>0?-1:1,r=Ht(n.vx,n.vz)||1,o=ne(.14,e.when-e.t-.28/r),a=n.x+n.vx*o+.5*n.curl*o*o,c=ne(lt,n.y+n.vy*o-Gn/2*o*o),l=a-t.x,A=a,u=$e(le-.1,c);return e.saved||(xe(l)>.85?A=t.x+dn(l)*ne(.75,xe(l)*.8-.12):u=u>1?u-.45:u+.4),{D:ne(.24,o),G:[A,u,t.z+s*.28],x0:t.x,z0:t.z,saved:e.saved}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=t.top||5,a=Ht(s,r);a>1&&(s/=a,r/=a);let c=13;if(n){if(n.type==="strike"){let x=hs[n.style],w=n.style==="pass"?2.6:n.t<x?1.9:.9,E=[yi(n.face),us(n.face)];s=E[0],r=E[1],o=w,c=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))o=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))o=0,c=16;else if(n.type==="slide"){let x=Go(-e*2.6);t.vx*=x,t.vz*=x,c=0}else if(n.type==="poke")o*=.8;else if(n.type==="spin"||n.type==="step"){o=n.type==="spin"?4.4:4;let x=us(t.yaw0||n.yaw0),w=yi(n.yaw0);a<.2&&(s=w,r=x),s+=x*n.side*.55,r-=w*n.side*.55;let E=Ht(s,r);s/=E,r/=E}}let l=s*o,A=r*o,u=l-t.vx,h=A-t.vz,f=Ht(u,h),d=c*e,g=t.vx,m=t.vz;f>d&&f>0?(t.vx+=u/f*d,t.vz+=h/f*d):c&&(t.vx=l,t.vz=A),t.x+=t.vx*e,t.z+=t.vz*e;let p=.32;if(t.gk&&(t.x=ne(-3.2,$e(3.2,t.x))),xe(t.x)>wt-p&&(t.x=dn(t.x)*(wt-p),t.vx*=.2),xe(t.z)>Q-p&&(t.z=dn(t.z)*(Q-p),t.vz*=.2),t.v=Ht(t.vx,t.vz),!n||n.type==="poke"||n.type==="stumble"){let x=t.yaw;t.gk?x=t.face??t.yaw:t.v>.5?x=Ps(t.vx,t.vz):this.ball.owner!==t&&(x=Ps(this.ball.x-t.x,this.ball.z-t.z));let w=fn(t.yaw,x);t.yaw+=w*(1-Go(-e*11))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*pu*kt(0,1,n.t/n.len));let y=((t.vx-g)*us(t.yaw)-(t.vz-m)*yi(t.yaw))/ne(e,.001);t.lean=rt(t.lean,ne(-1,$e(1,y/13)),1-Go(-e*8))}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,c=Ht(o,a)||.01,l=.58-c;if(l>0){let A=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=o/c*l*A,s.z-=a/c*l*A,r.x+=o/c*l*(1-A),r.z+=a/c*l*(1-A)}}}moveBall(t){let e=this.ball,n=e.owner;if(e.free=ne(0,e.free-t),e.px=e.x,e.py=e.y,e.pz=e.z,n){let a,c,l=lt,A=n.act,[u,h]=this.fwd(n);if(A&&(A.type==="hold"||A.type==="throw")){if(a=n.x+u*.33,c=n.z+h*.33,l=1.02,A.type==="throw"){let y=A.t/.3;a=n.x+u*rt(.3,-.05,y)+-us(n.yaw)*.25*y,c=n.z+h*rt(.3,-.05,y)+yi(n.yaw)*.25*y,l=rt(1.02,1.75,y)}}else if(A&&A.type==="strike")[a,c]=this.spot(n,A);else{let y=On(n.v/5),x=(n.ph*2+.15)%1,w=.4+.1*y+.3*y*yi(pu*x),E=-.09;a=n.x+u*w+us(n.yaw)*E,c=n.z+h*w-yi(n.yaw)*E,A&&A.type==="spin"&&(a=n.x+u*.36,c=n.z+h*.36),A&&A.type==="step"&&(a=n.x+u*.38,c=n.z+h*.38)}let f=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(A&&A.type==="strike")&&c*f>Q-lt*.5&&xe(e.x)<$t-.2&&e.z*f>Q-.6){e.owner=null,e.last=n,e.free=.5,e.shot=null,e.target=null,e.curl=0,e.y=lt,e.vx=(a-e.x)*2,e.vy=0,e.vz=f*5.5,this.say("pass",{p:n.id});return}let d=1-Go(-t*(A&&A.type==="strike"?34:19)),g=rt(e.x,a,d),m=rt(e.z,c,d),p=rt(e.y,l,d);e.vx=(g-e.x)/t,e.vz=(m-e.z)/t,e.vy=0,e.x=ne(-wt+lt,$e(wt-lt,g)),e.z=ne(-Q+lt,$e(Q-lt,m)),e.y=p;return}if(e.target){e.passT=(e.passT||0)+t;let a=this.home??2.6,c=e.target,l=Ht(e.vx,e.vz),A=c.x+c.vx*.12-e.x,u=c.z+c.vz*.12-e.z,h=Ht(A,u);if(e.passT>2.2||l<.6)e.target=null;else if(l>1&&h>.3){let f=Ps(e.vx,e.vz),d=ne(-a*t,$e(a*t,fn(f,Ps(A,u))));e.vx=yi(f+d)*l,e.vz=us(f+d)*l}}let s=ne(1,Math.ceil(Ht(e.vx,e.vy,e.vz)*t/.07)),r=t/s;for(let a=0;a<s;a++)this.sub(r);let o=e.shot;if(o){o.t+=t;let a=o.keeper;if(a&&!o.dove&&o.t>=o.dive.at&&(o.dove=!0,a.act={type:"dive",t:0,dir:o.dive.dir,high:o.dive.high,mx:o.dive.mx,move:!0,...this.reach(a,o)},a.vx=a.vz=0,this.say("dive")),a&&o.saved&&!o.met&&o.t>=o.when-.01){o.met=!0;let c=Ht(e.vx,e.vz)<13.5&&this.rand()<.6;this.say("save",{p:a.id,soft:c});let l=o.goal;c&&xe(o.dive.dir)<.5?this.catchBall(a):(e.last=a,e.vx=(dn(e.x-a.x||o.tx)||1)*rt(2,4.5,this.rand()),e.vz=-dn(l)*rt(3,6,this.rand()),e.vy=rt(1.5,3.4,this.rand()),e.curl=0),e.shot=null,e.free=.12}else o.t>o.T+1.2&&(e.shot=null)}}sub(t){let e=this.ball;e.vy-=Gn*t,e.curl&&(e.vx+=e.curl*t);let n=e.z;if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<lt&&(e.y=lt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=lt+.01){let s=Ht(e.vx,e.vz),r=ne(0,s-2*t)/(s||1);e.vx*=r,e.vz*=r}if(this.inNet){let s=this.inNet*Q;xe(e.z)>Q+wi-lt&&(e.z=dn(e.z)*(Q+wi-lt),e.vz*=-.12,e.vx*=.5,e.vy*=.6),xe(e.x)>$t-lt&&(e.x=dn(e.x)*($t-lt),e.vx*=-.15),e.y>le-.1&&(e.y=le-.1,e.vy*=-.1),xe(e.z)<Q+lt*1.5&&(e.z=this.inNet*(Q+lt*1.5),e.vz*=-.2);let r=Go(-t*2.2);e.vx*=r,e.vz*=r;return}if(xe(e.x)>wt-lt){e.x=dn(e.x)*(wt-lt);let s=e.y<Ho;e.vx*=-(s?.72:.35),e.vz*=s?.94:.7,e.curl=0,this.say(s?"wall":"fence",{v:Ht(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(e.shot=null)}if(e.mouth){let s=dn(e.z);if(xe(e.z)<Q-lt){e.mouth=!1;return}xe(e.x)>$t-lt&&(e.x=dn(e.x)*($t-lt),e.vx*=-.4),e.y>le-lt&&(e.y=le-lt,e.vy*=-.3),xe(e.z)>Q+lt&&(e.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(e.z=s*(Q-lt),e.vz*=-.5));return}if(xe(e.z)>Q-lt){let s=dn(e.z),r=xe(xe(e.x)-$t)<lt+Cg&&e.y<le+lt,o=xe(e.y-le)<lt+Cg&&xe(e.x)<$t;if(r||o){let c=Ht(e.vx,e.vy,e.vz);r?(e.vx=(xe(e.x)>$t?1:-1)*dn(e.x)*ne(1.5,c*.4),e.vz=-s*xe(e.vz)*.6):(e.vy=(e.y>le?1:-1)*ne(1.5,c*.35),e.vz=-s*xe(e.vz)*.55),e.z=s*(Q-lt),e.curl=0,e.shot=null,this.say("post",{v:c});return}if(xe(e.x)<$t&&e.y<le){e.mouth=!0;return}e.z=s*(Q-lt);let a=e.y<Ho;e.vz*=-(a?.7:.35),e.vx*=a?.94:.7,e.curl=0,this.say(a?"wall":"fence",{v:Ht(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(this.say("miss",{team:e.shot.team}),e.shot=null)}}goal(t){let e=this.ball;this.score[t]++,this.inNet=t?-1:1,this.phase="goal",this.pt=0;let n=e.last;(!n||n.team!==t)&&(n=e.shot?this.p[e.shot.by]:this.nearest(t,e.x,e.z)),this.scorer=n;let s=e.shot;e.shot=null,this.say("goal",{team:t,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-t}celebrate(){for(let t of this.p)t.team===this.scorer.team?t.act={type:"cheer",kind:t===this.scorer?["slide","jump","pump"][this.score[t.team]%3]:"jump",t:0}:t.gk||(t.act={type:"cheer",kind:"sad",t:0}),t.vx=t.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(t){let e=this.ball;if(e.owner){let c=e.owner;if(!c.gk&&!(c.safe>0)&&!(c.act&&c.act.type==="strike")){for(let l of this.p)if(l.team!==c.team&&!l.gk&&!this.busy(l)&&l.cool<=0){let A=Ht(e.x-l.x,e.z-l.z),u=l.id===this.ctl;if(A<.55){if(l.near+=t*(u?2:this.ai[l.team].tackle*1.1),l.near>.42){l.near=0,c.cool=.55,c.act={type:"stumble",t:0,len:.6},e.owner=l,e.last=l,u&&this.stats.steals++,this.say("steal",{p:l.id});return}}else l.near=ne(0,l.near-t)}}return}if(e.free>0||e.y>1.35)return;let n=Ht(e.vx,e.vz),s=null,r=.62;for(let c of this.p){if(c.gk||c.cool>0||this.busy(c)||e.shot&&e.shot.team===c.team||e.target&&e.target.team!==c.team&&!c.reads)continue;let l=Ht(e.x-c.x,e.z-c.z)-(e.target===c?.45:0);l<r&&(r=l,s=c)}if(!s)return;let o=s,a=Ht(e.vx-o.vx,e.vz-o.vz);if(e.shot||a>12.5&&e.target!==o){(o.blocked!==e.shot||!e.shot)&&(o.blocked=e.shot,o.cool=.25,this.rand()<.55&&(e.vx=e.vx*-.25+(this.rand()-.5)*3,e.vz*=-.3,e.vy=1.4,e.curl=0,e.shot=null,e.target=null,e.free=.1,this.say("block")));return}e.owner=o,e.last=o,e.target=null,e.curl=0,e.shot=null,this.say("trap",{p:o.id}),o.team===0?this.ctl=o.id:o.think=this.ai[1].think*(.5+this.rand())}};Bg(17,26);Rg(2.6,2.15);Lg(11,Array.from({length:10},()=>[0,0]));var{sin:_i,cos:Bs,abs:se,min:Hn,max:fe,hypot:Nt,atan2:Rn,PI:Fg,sign:Pe,sqrt:LM,exp:jr}=Math,_e=(i,t,e)=>fe(t,Hn(e,i)),FM=.3,gu=.32,vu=5.3,yu=1.5,wu=2.1,zM=1.28,UM=2.12,kM=1.02,xu=(i,t)=>{let e=kt(0,t*.6,i)*(1-kt(t*.62,t,i)),n=kt(t*.62,t,i),s=kt(t,t+.2,i);return[1.7-.05*e+.02*n-.62*s,.04-.2*e+.26*n+.1*s]},NM=1.15,Qo=[7.4,5.8],zg=[4.2,2.1],rp=3.6,sp=3.3,Vo=[{line:0,x:.3},{line:2,x:0,run:0},{line:2,x:.86,run:1},{line:1,x:0},{line:2,x:-.86,run:1},{line:0,x:-.3},{line:0,x:.84},{line:0,x:-.84},{line:1,x:.48,run:2},{line:1,x:-.48,run:3}],Ic=class extends mu{get cage(){return!1}constructor(...t){if(super(...t),!this.cage){let e=this.ai[1];e.sp*=1.025,e.think*=.88,e.aim=Hn(.97,e.aim*1.08)}this.home=.5,this.want=null,this.fid=0,this.aerial={headers:0,crosses:0,volleys:0,claims:0}}busy(t){return super.busy(t)||t.act&&(t.act.type==="header"||t.act.type==="claim"||t.act.type==="throwin"||t.act.type==="fall")}kickoff(t){if(super.kickoff(t),this.want=null,this.set=null,this.next=null,this.wall=null,!this.cage){for(let e of this.p)if(!e.gk&&!(e.team===t&&e.i===1)){let n=e.team?-1:1,s=Vo[e.i],r=e.team===t;e.x=n*s.x*wt*(s.line===2?r?.72:.5:.7)+(e.i===1?n*1.2:0),e.z=-n*[Q*.62,Q*.32,r?1.2:4.2][s.line]-(e.i===3?n*1.6:0),r&&e.i===8&&(e.x=-n*2.6,e.z=-n*2.2)}}this.ball.air=!1;for(let e of this.p)e.go=null,e.run=0}might(t){return t.team&&t.pw?t.pw:super.might(t)}has(t,e){return!!t.pw&&t.pw.power===e}dir(t){return t.team?-1:1}toGoal(t){return Nt(t.x,this.dir(t)*Q-t.z)}wide(t,e=0){let n=this.dir(t),s=this.cage;return se(t.x)>wt*(s?.58:.46)&&t.z*n>Q*(s?.4:.42)&&e*n>-.45}pick(t,e,n){let s=null,r=-1e9,o=Nt(e,n)>.25,a=o?Rn(e,n):t.yaw,c=this.dir(t);for(let l of this.p)if(l.team===t.team&&l!==t&&!l.gk){let A=l.x-t.x,u=l.z-t.z,h=Nt(A,u),d=-se(fn(a,Rn(A,u)))*(o?3.2:1.6)-se(h-7)*.04+(l.run>0?.35:0)+(o?0:u*c*.03);for(let g of this.p)g.team!==t.team&&!g.gk&&this.lane(t,l,g)<.7&&(d-=.3);d>r&&(r=d,s=l)}return s}meet(t,e,n,s){let r=Nt(n.vx,n.vz),o=r>1.2?n.vx/r:0,a=r>1.2?n.vz/r:0,c=this.dir(n),l=a*c>.35,A=null,u=-1e9;for(let h=0;h<=(r>1.2?7:0);h+=.5){let f=n.x+o*h,d=n.z+a*h;if(h&&(se(f)>wt-.7||se(d)>Q-1.6))break;let g=Nt(f-t,d-e),m,p;if(s)p=fe(1.02,g/11.5),m=g/p;else{let w=rt(7.2,10.2,On(g/13));m=LM(w*w+4*g),p=(m-w)/2+.01}let y=h/(vu*.96),x=-se(y-p-(l?.12:0))*2.2+(l?h*.05:0);for(let w of this.p)if(w.team!==n.team){let E=fe(0,Nt(w.x-f,w.z-d)-.5)/(w.gk?3.6:5)+.18;E<p+.05&&(x-=(p+.05-E)*1.5)}x>u&&(u=x,A={x:f,z:d,v:m,T:p})}return A}passTo(t,e,n="auto"){let s=this.meet(t.x,t.z,e,n==="high"),r=Nt(s.x-t.x,s.z-t.z),o=Rn(s.x-t.x,s.z-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Hn(a,this.lane(t,s,A)));let c=fn(t.yaw,o)>0?-1:1,l=n==="high"||n==="auto"&&a<.62&&r>4.5;return t.act={type:"strike",style:l?"chip":"pass",foot:c,pow:.4,t:0,pass:{q:e,x:s.x,z:s.z,loft:l},face:o-c*(l?.16:.35),hit:!1,h:0},t.team||this.stats.passes++,!0}pass(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;if(this.wide(t,n))return this.cross(t,s==="high");let r=this.pick(t,e,n);return r?this.passTo(t,r,s==="low"&&this.level===0?"auto":s):!1}spots(t,e){return[[t*1.3,e*(Q-2.7)],[-t*1.7,e*(Q-3.1)],[-t*.2,e*(Q-6.2)],[t*.5,e*(Q-4.4)]]}cross(t,e=!1){if(this.ball.owner!==t||this.busy(t))return!1;let n=this.dir(t),s=Pe(t.x),r=.28,o=null,a=-1e9;for(let A of this.p)if(A.team===t.team&&A!==t&&!A.gk&&A.z*n>1)for(let[u,h]of this.cage?this.spots(s,n).slice(0,3):A.i<8&&Vo[A.i].run===void 0?[]:this.spots(s,n)){let f=Nt(u-t.x,h-t.z),d=e?f/13:fe(.62,f/10.8),g=Nt(u-A.x,h-A.z)/vu,m=fe(0,g-d-r),p=9;for(let x of this.p)x.team!==t.team&&!x.gk&&(p=Hn(p,Nt(x.x-u,x.z-h)));let y=-m*5+Hn(p,2.5)*.22-se(h*n-(Q-3))*.06+this.rand()*.25;y>a&&(a=y,o={q:A,x:u,z:h,T:d})}if(!o){let A=this.pick(t,-t.x,n);return A?this.passTo(t,A):!1}let c=Rn(o.x-t.x,o.z-t.z),l=fn(t.yaw,c)>0?-1:1;return t.act={type:"strike",style:e?"pass":"curl",foot:l,pow:.7,t:0,pass:{q:o.q,cross:!0,low:e,...o},face:c-l*(e?.35:.3),hit:!1,h:.5},t.team||(this.stats.passes++,this.aerial.crosses++,t.safe=fe(t.safe||0,[.5,.35,.15][this.level])),!0}fly(t,e){let n=this.ball;n.air=!e,n.fid=++this.fid,n.target=t,n.passT=0;for(let s of this.p)s.go=null,s.mind=null}wobble(t,e,n){let s=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(s=Hn(s,Nt(a.x-t.x,a.z-t.z)));let r=Nt(e-t.x,this.dir(t)*Q-t.z),o=se(fn(t.yaw,Rn(e-t.x,this.dir(t)*Q-t.z)))/Fg;return(.05+.02*fe(0,r-5)+.3*On((1.7-s)/1.2)+.28*o+.55*fe(0,n-.9))*(1-.6*fe(0,this.might(t).shot))*(t.team?.8:[.55,.85,1.05][this.level])*(this.set&&this.set.direct?.6:1)}shoot(t,e,n,s){let r=this.wobble(t,e,s),o=()=>this.rand()+this.rand()-1;return super.shoot(t,e+o()*r*1.5,fe(.12,n+o()*r*.9),s)}path1(){let t=this.ball,e=[],n=t.x,s=t.y,r=t.z,o=t.vx,a=t.vy,c=t.vz,l=1/45;for(let A=1;A<=62;A++){if(a-=Gn*l,o+=(t.curl||0)*l,n+=o*l,s+=a*l,r+=c*l,s<lt&&(s=lt,a<-1.1?(a*=-.6,o*=.88,c*=.88):a=0),s<=lt+.01){let u=Nt(o,c),h=fe(0,u-2*l)/(u||1);o*=h,c*=h}if(se(n)>(this.cage?wt-lt:wt+.2)||se(r)>Q-(this.cage?lt:0))break;e.push([A*l,n,s,r])}return e}when(t,e,n){let s=this.ball;for(let[r,o,a,c]of e){let l=n.head&&a>=zM&&a<=UM?"header":n.foot&&a<=kM?"foot":null;if(!l)continue;let A=l==="header"?FM:hs.volley;if(r<A*.45)continue;let u=l==="header"?.2:.36,h=this.look(t,o,c,n),f=o-_i(h)*u,d=c-Bs(h)*u;if(Nt(f-t.x,d-t.z)<=.22+fe(0,r-.05)*vu*(t.team?this.ai[1].sp:1))return{type:l,t:r,x:o,y:a,z:c,bx:f,bz:d,yaw:h,C:A}}return null}look(t,e,n,s){let r=this.dir(t);return s.kind==="clear"?Rn(Pe(e)*.5||.3,r):Rn(-e,r*Q-n)}kindFor(t){let e=this.dir(t);return this.toGoal(t)<11.5?"shot":"clear"}hint(){let t=this.p[this.ctl],e=this.ball;if(this.phase!=="play"||e.owner||e.shot||this.busy(t)||!this.F||!(e.target===t||e.air||e.last&&e.last.team===0))return null;let s=this.when(t,this.F,{head:!0,foot:!0,kind:this.kindFor(t)});return!s||s.t>1.15?null:s.type==="header"?"HEADER":s.y>.38?"VOLLEY":"SHOOT"}first(t,e,n,s=1){let r={first:!0,kind:n,q:s,t:fe(0,e.C-e.t),C:e.C,hit:!1,bx:e.x,by:e.y,bz:e.z,px:e.bx,pz:e.bz,face:e.yaw,fid:this.ball.fid};if(e.type==="header")t.act={...r,type:"header",len:e.C+.5,lift:_e(e.y-1.47,-.05,.62)};else{let o=(e.x-t.x)*Bs(e.yaw)-(e.z-t.z)*_i(e.yaw),a=o>0?1:-1;t.act={...r,type:"strike",style:"volley",foot:a,pow:.8,rise:fe(0,e.y-lt),h:.4,shot:{yaw:e.yaw,pow:.8}}}t.go=null,this.say("windup",{p:t.id})}air(t){let e=this.ball;this.F=null;for(let r of this.p)r.go=null;if(e.owner||e.shot){e.owner&&(e.air=!1,this.want=null);return}this.want&&(this.want.t-=t)<0&&(this.want=null),e.air&&e.y<=lt+.02&&e.landed&&(e.air=!1);let n=this.F=this.path1(),s=this.p[this.ctl];for(let r of this.p){if(r.gk||this.busy(r)||r.cool>0&&e.last===r)continue;let o=this.dir(r),a=this.toGoal(r),c=Nt(r.x,r.z+o*Q),l=null,A=1;if(r===s&&!this.auto)this.want?l={head:!0,foot:!0,kind:this.want.kind==="shot"?this.kindFor(r):this.want.kind}:e.air&&e.target===r&&a<8.5&&(l={head:!0,kind:"shot",late:!0},A=.45);else if(e.air){if(r.mind===null||r.mind===void 0){let h=this.ai[r.team];r.mind=this.rand()<(r.team?(.1+.62*h.tackle)*[.6,.85,1.1][this.level]:.62)}r.mind&&(a<9&&(e.target===r||!e.target||e.target.team!==r.team)?l={head:!0,foot:r.team===1,kind:"shot"}:c<11&&e.last&&e.last.team!==r.team&&(l={head:!0,kind:"clear"}))}if(!l)continue;let u=this.when(r,n,l);u&&(r.go=u,u.t<=u.C+t&&this.first(r,u,l.kind,A))}}step(t,e){if(this.auto=!!e.auto,this.phase==="dead"?this.dead(t):this.set&&(this.waiting(t),this.clock+=t),this.drill&&this.phase==="play"&&(this.clock+=t),this.wall&&(this.wall.t-=this.set?0:t)<0&&(this.wall=null),this.phase==="play")this.air(t);else{this.F=null,this.want=null;for(let n of this.p)n.go=null}super.step(t,e)}ask(t){return this.phase!=="play"||this.ball.owner||(t==="shot"?!this.hint():this.ball.target!==this.p[this.ctl])?!1:(this.want={kind:t,t:1.3},!0)}user(t,e){super.user(t,e);let n=this.p[this.ctl];if(this.stick=[t.mx||0,t.mz||0],this.set&&this.set.direct){n.mx=n.mz=0;return}t.auto||this.chase(n,.2,t)}chase(t,e=0,n){let s=t.go;if(!s||this.busy(t))return;let r=s.bx-t.x,o=s.bz-t.z,a=Nt(r,o),c=a/fe(.05,s.t-.06);t.top=_e(c*1.15,1.5,6.2),t.mx=a>.08?r/a:0,t.mz=a>.08?o/a:0,e&&a<.6&&(t.mx+=n.mx*e,t.mz+=n.mz*e)}think(t,e){let n=this.ball,s=n.owner,r=this.dir(t);if(this.set&&this.set.p===t)return;if(this.drill&&!this.drill.has(t.id)){t.mx=t.mz=0;return}if(t.run=fe(0,(t.run||0)-e),t.rest=fe(0,(t.rest||0)-e),s===t&&t.team&&!this.busy(t)&&this.wide(t,r)&&(t.hope=(t.hope||0)-e)<0&&(t.hope=.5,this.rand()<.34&&this.cross(t,this.rand()<.3)))return;if(this.set&&this.set.direct){let l=t.hold;if(t.mx=t.mz=0,l){let A=l[0]-t.x,u=l[1]-t.z,h=Nt(A,u);h>.15&&(t.mx=A/h*Hn(1,h),t.mz=u/h*Hn(1,h),t.top=3)}return}if(this.set&&this.set.team!==t.team){this.shape(t,!0);return}if(super.think(t,e),s===t||this.busy(t))return;if(t.go)return this.chase(t);if(n.target===t||this.cage&&!(s&&s.team===t.team))return;let o=s?s.team===t.team:n.target?n.target.team===t.team:!1;if(!o&&this.nearest(t.team,(s||n).x,(s||n).z)===t||(this.cage||this.shape(t,!o),!o))return;let a=s||(n.target&&n.target.team===t.team?n.target:null);if(!a||a.team!==t.team||a===t)return;let c=(l,A,u)=>{let h=l-t.x,f=A-t.z,d=Nt(h,f),g=d<.25?0:Hn(1,d/.9);t.mx=h/(d||1)*g,t.mz=f/(d||1)*g,t.top=u};if(a.act&&a.act.pass&&a.act.pass.cross&&a.act.pass.q===t)return c(a.act.pass.x,a.act.pass.z,vu*1.06);if(n.target!==t){if(se(a.x)>wt*.42&&a.z*r>Q*(this.cage?.36:.4)&&(this.cage||Vo[t.i].run!==void 0)&&(this.cage||se(Vo[t.i].x)<.6||t.x*a.x<0)){let l=this.spots(Pe(a.x),r),A=this.cage?(t.i+a.i)%3:Vo[t.i].run,u=l[A],h=s&&!s.act?1.3:0;return c(u[0]+_i(this.t*1.1+t.id)*.4,u[1]-r*h,5.2*this.ai[t.team].sp)}s&&!s.gk&&(this.cage?t.i:Vo[t.i].line&&t.i!==3)&&!t.run&&!t.rest&&t.z*r<Q-6&&(t.z-a.z)*r>-3&&this.rand()<e*(this.cage?.9:.45)&&(t.run=1.7,t.rest=3+this.rand()*2.5,t.lane=_e(t.x+(this.rand()-.5)*3,-wt+1.5,wt-1.5)),t.run>0&&(t.z*r>Q-3.4?t.run=0:c(t.lane,t.z+r*4,5.2*this.ai[t.team].sp*1.09))}}tackle(t,e){if(!this.cage&&(t.team||this.auto||t.id!==this.ctl)&&this.inBox(t.x,t.z,t.team)){let n=this.ball;if(Nt(n.x-t.x,n.z-t.z)>1.25&&this.rand()<.85)return!1;e=!1}return super.tackle(t,e)}post(t,e){let n=this.ball,s=n.owner,r=this.dir(t),o=this.ai[t.team],a=_e(n.z*r,-Q,Q),c=_e(n.x*r,-wt,wt),l=Vo[t.i],A=s||n.target,u,h;if(e){let f=-Q+_e((a+Q)*.52,5.2,Q*.92),d=_e(f+7,f+3.2,fe(f+3.2,a-1.5));if(u=l.x*wt*(l.line?.66:.62)+c*(l.line===2?.3:.42),h=l.line===0?f+(se(l.x)>.6&&c*l.x<0?.5:0):l.line===1?d+(l.x?.6:-1.2):fe(d+4,Hn(a-(t.i===1?-1.5:1.5),Q*.45)),l.line<2){let g=null,m=l.line?3.6:4.8;for(let p of this.p)if(p.team!==t.team&&!p.gk&&p!==s){let y=p.x*r,x=p.z*r,w=Nt(y-u,x-h);if(w<m&&x<a+9){let E=Nt(t.x-p.x,t.z-p.z),S=!0;for(let v of this.p)if(v!==t&&v.team===t.team&&!v.gk&&Nt(v.x-p.x,v.z-p.z)+.6<E){S=!1;break}S&&(m=w,g=p)}}if(g){let p=.5+.4*o.press;u=rt(u,g.x*r*.9,p),h=rt(h,(g.z*r+Q)*.92-Q,p)}}if(this.set){let g=u-n.x*r,m=h-a||-1,p=Nt(g,m)||1;p<2.9&&(u=n.x*r+g/p*3,h=a+m/p*3)}}else{let f=se(l.x)>.6,d=c*l.x>0,g=se(c)>wt*.3;if(l.line===0?(u=f?l.x*wt*.92:l.x*wt*.9+c*.28,h=f?_e(a+(d||!g?-2.5:-6.5),-Q+6,Q-7):_e(a-11,-Q+5.5,3)):l.line===1?(u=t.i===3?c*.45:l.x*wt*.8+c*.35,h=_e(a+(t.i===3?-5:d?1.5:-1),-Q+8,Q-6)):t.i===1?(u=c*.35+1.4*_i(this.t*.35),h=_e(a+8,-4,Q-4.6)):(u=l.x*wt*(d||!g?1:.62),h=_e(a+(d?5.5:7),-6,Q-(d?5.5:4))),A&&A!==t){let m=A.x*r,p=A.z*r,y=Nt(u-m,h-p);if(y<4.2){let x=(4.2-y)/(y||1);u+=(u-m)*x,h+=(h-p)*x}for(let x of this.p)if(x.team!==t.team&&!x.gk&&this.lane(A,{x:u*r,z:h*r},x)<.8){u+=(u>x.x*r?1:-1)*1.3;break}}u+=_i(this.t*.8+t.id*2)*.5}return[_e(u,-wt+.8,wt-.8)*r,_e(h,-Q+1.5,Q-2.4)*r]}shape(t,e){let[n,s]=this.post(t,e),r=n-t.x,o=s-t.z,a=Nt(r,o),c=a<.3?0:Hn(1,a/2.2),l=this.ball,A=a>7?1.04:1;t.mx=r/(a||1)*c,t.mz=o/(a||1)*c,t.top=5.2*this.ai[t.team].sp*(e?1.02:.98)*A}leave(t){if(this.cage||this.phase!=="play"||this.set)return;if(this.drill){this.lost||(this.lost=!0,this.say("lost"));return}let e=this.ball,n=e.last?e.last.team:0,s;if(!t)s={kind:"throw",team:1-n,x:Pe(e.x)*wt,z:_e(e.z,-Q+1.2,Q-1.2)};else{let r=e.z>0?1:0,o=Pe(e.z),a=Pe(e.x)||1;s=n===r?{kind:"corner",team:1-r,x:a*wt,z:o*Q}:{kind:"goalkick",team:r,x:a*1.7,z:o*(Q-1.8)}}e.shot&&this.say("miss",{team:e.shot.team}),e.shot=null,e.target=null,e.air=!1,e.curl=0,this.want=null,this.phase="dead",this.pt=0,this.next=s,this.count=this.count||{throw:0,corner:0,goalkick:0},this.count[s.kind]++;for(let r of this.p)r.go=null,r.run=0;this.say("out",{kind:s.kind,team:s.team})}inBox(t,e,n){let s=n?-1:1;return se(t)<Qo[0]&&e*-s>Q-Qo[1]}judge(t,e){let n=this.ball,s=n.owner;if(this.cage||this.drill||e.judged||e.done||this.set||this.phase!=="play"||!s||s.gk||s.team===t.team)return!1;let r=e.type==="slide",o=Nt(n.x-t.x-_i(t.yaw)*.25,n.z-t.z-Bs(t.yaw)*.25);if(e.t<.05||e.t>(r?.5:.24)||o>(r?.95:.85))return!1;e.judged=!0;let a=Bs(fn(t.yaw,s.yaw))>.35,c=s.safe>0&&Nt(s.x-t.x,s.z-t.z)<.8,l=(c?r?.45:.05:r?a?.36:.04:a?.055:0)*(t.team?1.1:[.55,.8,1][this.level]);return this.rand()<l*(this.has(t,"lock")?.3:1)}foul(t,e){let n=this.ball,s=e.team,r=s?-1:1,o=this.inBox(e.x,e.z,t.team),a=o?0:_e(n.x,-wt+.6,wt-.6),c=o?r*(Q-rp):_e(n.z,-Q+2.4,Q-2.4),l=Nt(a,r*Q-c),A=o||l<14.5&&c*r>2;n.owner=null,n.shot=null,n.target=null,n.air=!1,n.curl=0,n.vx*=.4,n.vz*=.4,this.want=null,e.act={type:"fall",t:0,len:1.45,side:this.rand()<.5?1:-1},e.near=0,this.phase="dead",this.pt=0,this.next={kind:o?"penalty":"freekick",team:s,x:a,z:c,direct:A,wait:1.55},this.count=this.count||{throw:0,corner:0,goalkick:0};let u=this.next.kind+(A&&!o?"!":"");this.count[u]=(this.count[u]||0)+1;for(let h of this.p)h.go=null,h.run=0;this.say("foul",{by:t.id,on:e.id,team:s,kind:this.next.kind,direct:A})}stage(t){let e=t.team?-1:1,n=e,s=this.ball,r=d=>g=>this.p[d*oe+g],o=r(t.team),a=r(1-t.team),c=a(oe-1),l=o(oe-1),A=new Set([t.p,c,l]);s.x=t.x,s.z=t.z,s.y=lt,s.vx=s.vy=s.vz=0;let u=(d,g,m)=>{d.x=_e(g,-wt+.5,wt-.5),d.z=_e(m,-Q+.4,Q-.2),d.hold=[d.x,d.z],A.add(d)};l.x=0,l.z=-e*(Q-3),l.hold=[l.x,l.z];let h=[2,4,8,9,3].map(o).filter(d=>d!==t.p),f=[0,5,3,6,7,8,9].map(a);if(t.kind==="penalty"){let d=Q-Qo[1]-.7;h.forEach((g,m)=>u(g,[-4.4,4.6,-1.5,1.9,.2][m],n*(d-(m>2?.9:0)))),f.slice(0,5).forEach((g,m)=>u(g,[-2.9,3.2,.4,5.9,-5.8][m],n*(d-m%2*.5))),u(c,0,n*(Q-.28)),this.wall=null}else{let d=Pe(t.x)||1,g=n*Q,m=d*$t*.62,p=Rn(m-t.x,g-t.z),y=Nt(t.x,g-t.z)<9.5?3:2,x=t.x+_i(p)*sp,w=t.z+Bs(p)*sp,E=[2,3,4].slice(0,y).map(v=>f[v]);E.forEach((v,M)=>{let L=(M-(y-1)/2)*.56;u(v,x+Bs(p)*L,w-_i(p)*L)}),this.wall={men:E,t:.9,x,z:w};let S=[[-d*4.2,Q-3],[d*4.6,Q-4.4],[-d*6.4,Q-6],[d*6.8,Q-6.6]];h.slice(0,4).forEach((v,M)=>u(v,S[M][0],n*S[M][1])),f.filter(v=>!E.includes(v)).forEach((v,M)=>{let L=h[M];L&&M<4&&u(v,L.x+d*.6,L.z+n*.6)}),u(c,-d*.55,n*(Q-.65))}for(let d of this.p)if(!A.has(d)){let[g,m]=this.post(d,d.team!==t.team),p=g-t.x,y=m-t.z,x=Nt(p,y)||1,w=t.kind==="penalty"&&this.inBox(g,m,1-t.team);u(d,x<3.2?t.x+p/x*3.4:g,w?n*(Q-Qo[1]-1.6):x<3.2?t.z+y/x*3.4:m)}for(let d of this.p)d.vx=d.vz=0,d.v=0,d.act=null,d.yaw=Rn(t.x-d.x,t.z-d.z)}line(t,e,n,s){let r=this.ball,o=this.dir(t)*Q,a=this.wall,{style:c}=this.aimAt(t,e,n,s),l=Nt(e-r.x,o-r.z),A=this.might(t).shot,u=(c==="chip"?rt(8.5,11,s):c==="curl"?rt(12,16.5,s):rt(14,22,s))*(1+.18*A),h=l/u;if(!a||c==="chip"||n<1)return null;let f=!1;for(let p of a.men)this.lane({x:r.x,z:r.z},{x:e,z:o},p)<.55&&(f=!0);if(!f)return null;let d=sp/l,g=d*h,m=_e(2*(2.12-lt-(n-lt)*d)/(g*(h-g)),Gn,46);return{T:h,g:m,style:"laces"}}path(t,e,n,s,r=22){let o=this.set&&this.set.direct&&this.line(t,e,n,s);if(!o)return super.path(t,e,n,s,r);let a=this.ball,c=this.dir(t)*Q,l=[];for(let A=0;A<=r;A++){let u=o.T*A/r;l.push([a.x+(e-a.x)*A/r,fe(lt*.7,lt+((n-lt)/o.T+o.g*o.T/2)*u-o.g*u*u/2),a.z+(c-a.z)*A/r])}return{style:"dip",pts:l,foot:0}}reach(t,e){let n=super.reach(t,e),s=this.ball;if(s.dip&&e.saved){let r=Nt(s.vx,s.vz)||1,o=fe(.14,e.when-e.t-.28/r);n.G[1]=_e(s.y+s.vy*o-(Gn+s.dip)/2*o*o,lt,le-.1)}return n}free(t,e,n){let s=this.ball,r=e.shot,o=n.kind==="freekick"?this.line(t,r.tx,r.ty,r.pow):null;super.strikeBall(t,e);let a=s.shot;if(a){if(s.last=t,o){let c=a.goal,l=o.T;s.curl=0,s.vx=(r.tx-s.x)/l,s.vz=(c-s.z)/l,s.dip=o.g-Gn,s.vy=(r.ty-s.y)/l+o.g*l/2,a.T=l}if(this.wall)for(let c of this.wall.men)c.cool=.7,c.act={type:"hop",t:-.06-this.rand()*.05,len:.62};if(n.kind==="freekick"&&a.saved&&this.rand()<.42*On((se(r.tx)-1.1)/.8)*(1+.3*fe(0,this.might(t).shot))*(t.team?.8:[1.3,1,.8][this.level])&&(a.saved=!1,a.dive.mx*=.55,a.dive.at+=.08),n.kind==="penalty"&&se(r.tx)<$t&&r.ty<le){let c=a.keeper,l=this.ai[c.team].gk,A=se(r.tx)<.5?0:Pe(r.tx),u=this.guess,h;c.team===0&&!this.auto?h=u?u===A||!A?.72:.06:.25+.15*l:h=(this.rand()<.5||!A?.25+.55*l:.03)*(1-.25*fe(0,this.might(t).shot))*[.7,1,1.1][this.level],r.ty>1.45&&(h*=.55),se(r.tx)>$t-.55&&(h*=.7);let f=a.saved;if(a.saved=this.rand()<h,a.saved&&!f)a.dive.at=fe(.02,a.when-.34),a.dive.mx/=.55;else if(!a.saved){let d=c.team===0&&u?u:this.rand()<.5?A||1:-(A||1);d!==A&&(a.dive.dir=d*(c.team?-1:1),a.dive.mx=d*2.2),a.dive.at=.05}}}}pickTaker(t){if(t.direct)return this.p[t.team*oe+1];if(t.kind==="goalkick")return this.p[t.team*oe+oe-1];let e=null,n=1e9;for(let s of this.p)if(s.team===t.team&&!s.gk&&!(t.kind==="corner"&&s.i===0)){let r=Nt(s.x-t.x,s.z-t.z);r<n&&(n=r,e=s)}return e}dead(t){let e=this.next,n=this.ball,s=e.team?-1:1,r=e.wait||.95;if(this.pt<r-.35)return;if(!e.p){let a=e.p=this.pickTaker(e),c=e.kind==="throw"?-Pe(e.x):e.kind==="corner"?-Pe(e.x)*.8:0,l=e.kind==="throw"?0:e.kind==="corner"?-Pe(e.z)*.35:s;e.face=e.direct?Rn(-e.x,s*Q-e.z):Rn(c,l);let A=e.kind==="throw"?-.12:.38;e.px=e.x-_i(e.face)*(e.kind==="throw"?.12:A),e.pz=e.z-Bs(e.face)*(e.kind==="throw"?0:A);for(let u of this.p)u.act&&u.act.type!=="stumble"&&u.act.type!=="fall"&&(u.act=null),u.cool=0}let o=e.p;if(e.kind==="corner"&&this.pt>.95&&!e.cut){e.cut=!0,this.say("cut"),n.x=e.x,n.z=e.z,n.y=lt,n.vx=n.vz=n.vy=0;let a=Pe(e.z),c=Pe(e.x),l=[[c*1.7,Q-4.6],[-c*2.4,Q-5],[-c*.3,Q-8.8],[c*.9,Q-6.6],[-c*3.6,Q-7.6]],A=[],u=new Set([o]);for(let f of[1,2,4,9,8,5]){let d=this.p[e.team*oe+f];if(d!==o&&A.length<5){let g=l[A.length];d.x=g[0],d.z=a*g[1],A.push(d),u.add(d)}}let h=0;for(let f of[0,5,3,6,7,8,9]){let d=this.p[(1-e.team)*oe+f];if(u.add(d),h<5){let g=A[h++];d.x=g.x*.85+.3,d.z=g.z+a*.9}else h++===5?(d.x=c*wt*.42,d.z=a*(Q-3.4)):(d.x=c*2.3,d.z=a*(Q-1.2))}for(let f of this.p)if(f.gk)f.x=f.team===e.team?0:c*.4,f.z=f.team===e.team?-a*(Q-3):a*(Q-.9);else if(!u.has(f)){let[d,g]=this.post(f,f.team!==e.team);f.x=d,f.z=g}for(let f of this.p)f.vx=f.vz=0,f.yaw=Rn(e.x-f.x,e.z-f.z);o.x=e.px,o.z=e.pz}e.direct&&this.pt>r&&!e.cut&&(e.cut=!0,this.say("cut"),this.stage(e),o.x=e.px,o.z=e.pz),this.pt>r&&!e.down&&(e.down=!0,Object.assign(n,{x:e.x,y:lt,z:e.z,vx:0,vy:0,vz:0})),this.pt>r&&(Nt(o.x-e.px,o.z-e.pz)<.2||this.pt>r+2.5)&&(o.x=e.px,o.z=e.pz,o.vx=o.vz=0,o.yaw=e.face,o.act=e.kind==="throw"?{type:"throwin",wait:!0,t:0,h:xu(0,.3)}:null,n.owner=o,n.last=o,n.free=0,n.y=lt,this.set={...e,t:0,due:o.team||this.auto?.7+this.rand()*.8:e.kind==="goalkick"?3.5:e.direct?9:6},this.guess=0,e.direct&&(o.team||this.auto)&&(this.set.due=e.kind==="penalty"?2.2:1.3),e.direct||(this.wall=null),this.next=null,this.phase="play",this.pt=0,!o.team&&!o.gk&&(this.ctl=o.id),this.say("set",{kind:e.kind,team:e.team}))}waiting(t){let e=this.set,n=e.p;if(e.t+=t,n.safe=.5,this.ball.owner!==n){this.set=null;return}e.kind==="penalty"&&n.team&&!this.auto&&this.stick&&se(this.stick[0])>.35&&(this.guess=Pe(this.stick[0])),!e.gone&&e.t>e.due&&this.take(e.kind==="freekick"?this.rand()<.5?"short":"main":e.kind==="goalkick"?this.rand()<.6?"short":"main":e.kind==="corner"&&this.rand()<.15?"short":"main")}take(t,e=0,n=0){let s=this.set;if(!s||s.gone||s.t<.12)return!1;let r=s.p,o=this.dir(r),a;if(s.direct&&t==="main"||s.direct&&s.t>s.due){let c=this.ai[r.team],l=this.p[(1-r.team)*oe+oe-1],A=this.rand()<.35+.6*c.aim,u=s.kind==="penalty"?this.rand()<.5?1:-1:l.x>0?-1:1;return a=s.kind==="freekick"&&this.rand()<.5?this.shoot(r,-u*(A?rt(1.2,$t-.4,this.rand()):this.rand()*$t*1.2),A?rt(1.2,1.7,this.rand()):rt(1.1,2.8,this.rand()),rt(.55,.8,this.rand())):this.shoot(r,u*(A?rt(s.kind==="freekick"?1.6:1.1,$t-.4,this.rand()):this.rand()*$t*1.15),A?rt(.35,1.5,this.rand()):rt(.3,2.6,this.rand()),rt(.5,.85,this.rand())),a&&(s.gone=!0),a}if(s.kind==="corner"&&t==="main")a=this.cross(r,!1);else{let c=Nt(e,n)>.25,l=c||t==="short"?null:this.freest(r,o);if(l||(l=c?this.pick(r,e,n):this.freest(r,0)),!l)return!1;s.kind==="throw"?(r.act={type:"throwin",t:0,C:.3,len:.72,q:l,long:t==="main",h:xu(0,.3)},r.team||this.stats.passes++,a=!0):a=this.passTo(r,l,t==="main"?"high":"low")}return a&&(s.gone=!0),a}freest(t,e){let n=null,s=-1e9;for(let r of this.p)if(r.team===t.team&&r!==t&&!r.gk){let o=9;for(let l of this.p)l.team!==t.team&&(o=Hn(o,Nt(l.x-r.x,l.z-r.z),this.lane(t,r,l)*1.6));let a=Nt(r.x-t.x,r.z-t.z),c=Hn(o,4)+(e?_e((r.z-t.z)*e,-6,9)*.3:0)-(e?0:a*.12)-(a<2?2:0);c>s&&(s=c,n=r)}return n}letGo(t,e){let n=this.ball,s=e.q,r=e.h,[o,a]=this.fwd(t);n.owner=null,n.last=t,t.cool=.8,n.free=.12,n.x=t.x+o*r[1],n.z=t.z+a*r[1],n.y=r[0]+.05,n.curl=0,n.shot=null,n.landed=!1;let c=Nt(s.x-n.x,s.z-n.z),l=_e(c/(e.long?9.5:8.2),.4,1.15),A=s.x+s.vx*l*.8,u=s.z+s.vz*l*.8,h=Nt(A-n.x,u-n.z),f=Hn(1,10.5/h);A=n.x+(A-n.x)*f,u=n.z+(u-n.z)*f,n.vx=(_e(A,-wt+.6,wt-.6)-n.x)/l,n.vz=(_e(u,-Q+1,Q-1)-n.z)/l,n.vy=(.35-n.y)/l+Gn*l/2,n.target=s,n.passT=0,this.reads();for(let d of this.p)d.go=null,d.mind=null;n.air=!0,n.fid=++this.fid,this.set=null,this.say("throw")}keeper(t,e){if(this.set&&(this.set.p===t||this.set.direct)){let o=t.hold;if(t.mx=t.mz=0,t.face=Rn(this.ball.x-t.x,this.ball.z-t.z),o&&this.set.p!==t){let a=o[0]+_i(this.t*2.6)*.18-t.x;t.mx=_e(a*3,-1,1),t.top=1.6}return}let n=this.ball,s=this.dir(t),r=this.ai[t.team];if(n.air&&!n.owner&&!n.shot&&!t.act&&n.last&&n.last.team!==t.team&&this.F&&(t.come!==n.fid&&(t.come=n.fid,t.claim=this.rand()<.1+.52*r.gk),t.claim))for(let[o,a,c,l]of this.F){if(c<1.15||c>2.4||o<.2||se(a)>3.1||se(-s*Q-l)>3.6)continue;let A=Nt(a-t.x,l-t.z);if(A<=.3+fe(0,o-.12)*4.6){o<=gu+e?t.act={type:"claim",t:fe(0,gu-o),C:gu,len:gu+.55,bx:a,by:c,bz:l,px:a-_i(Rn(n.x-a,n.z-l))*.18,pz:l-Bs(Rn(n.x-a,n.z-l))*.18,face:Rn(n.x-a,n.z-l),lift:_e(c-1.75,0,.5),hit:!1}:(t.top=4.6,t.mx=(a-t.x)/(A||1),t.mz=(l-t.z)/(A||1),t.face=Rn(n.x-t.x,n.z-t.z));return}}super.keeper(t,e)}spot(t,e){return e.first?[e.bx,e.bz]:super.spot(t,e)}action(t,e){let n=t.act,s=this.ball;if(n.type==="fall"||n.type==="hop"){n.type==="hop"&&(t.hop=n.t>0?.3*fe(0,_i(Fg*Hn(1,n.t/n.len))):0),n.t>=n.len&&(t.act=null,t.hop=0);return}if((n.type==="poke"||n.type==="slide")&&this.judge(t,n)){n.done=!0,this.foul(t,s.owner);return}if(n.type==="throwin"){if(n.wait){n.h=xu(0,.3);return}n.h=xu(n.t,n.C),t.yaw+=fn(t.yaw,Rn(n.q.x-t.x,n.q.z-t.z))*(1-jr(-e*12)),!n.hit&&n.t>=n.C&&(n.hit=!0,s.owner===t&&this.letGo(t,n)),n.t>=n.len&&(t.act=null);return}if(!n.first&&n.type!=="claim")return(n.type==="poke"||n.type==="slide")&&!s.owner&&s.free>0&&s.last&&s.last.team!==t.team&&n.t<n.len?void 0:super.action(t,e);if(n.face!==void 0&&(t.yaw+=fn(t.yaw,n.face)*(1-jr(-e*(n.t<n.C?16:2)))),!n.hit&&n.t>=n.C){n.hit=!0;let r=Nt(s.x-n.bx,s.y-n.by,s.z-n.bz);!s.owner&&!s.shot&&r<.55?n.type==="claim"?this.gather(t,n):this.duel(t,n):n.lost=!0}n.t>=(n.type==="strike"?Oo.volley:n.len)&&(t.act=null)}duel(t,e){let n=this.ball,s=a=>{let c=a.act&&a.act.q||1;return(.55+this.rand())*(a.team?.62+.62*this.ai[1].tackle:[1.5,1.25,1.05][this.level]*(1+.25*fe(0,this.might(a).shot))*(this.has(a,"sky")?1.6:1))*(c<1?.75:1)},r=t,o=s(t);for(let a of this.p){let c=a.act;if(a.team!==t.team&&c&&c.first&&!c.hit&&c.C-c.t<.13&&Nt(c.bx-e.bx,c.bz-e.bz)<1){let l=s(a);l>o&&(o=l,r=a)}}if(r!==t){e.lost=!0;return}for(let a of this.p)a!==t&&a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);this.play(t,e)}play(t,e){let n=this.ball,s=this.dir(t),r=e.type==="header",o=this.ai[t.team],a=fe(0,this.might(t).shot);n.owner=null,n.last=t,n.curl=0,n.shot=null,n.target=null,n.air=!1,n.landed=!1,n.free=.1,t.cool=.4,this.want=null;let[c]=t===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];if(!t.team&&r&&this.aerial.headers++,!t.team&&!r&&e.rise>.27&&this.aerial.volleys++,e.kind==="shot"){let l=this.p[(1-t.team)*oe+oe-1],A=s*Q,u=Nt(n.x,A-n.z),h=se(c)>.35?Pe(c):Pe(n.x-l.x)*-1||1,f=t.team?.35+.6*o.aim:(e.q<1?.45:[.92,.82,.74][this.level]+.12*a)+(this.has(t,"sky")&&r?.12:0),d=()=>this.rand()+this.rand()-1,g=(r?.62+.075*u:.46+.06*u)*(1.35-f),m=h*rt(.75,$t-.42,f*(.6+.4*this.rand()))+d()*g*1.9,p=fe(.14,(r?this.rand()<.6?.45:1.35:.65)+d()*g*1.15),y=(r?rt(11,14.5,f):rt(16,22,f))*(1+.12*a),x=fe(.16,u/y);n.vx=(m-n.x)/x,n.vz=(A-n.z)/x,n.vy=(p-n.y)/x+Gn*x/2,n.shot={by:t.id,team:t.team,tx:m,ty:p,T:x,t:0,goal:A,style:r?"header":e.rise>.27?"volley":"laces"},t.team||this.stats.shots++,this.say("shot",{p:t.id,style:n.shot.style,pow:r?.45:.8,kmh:Math.round(y*4.2)}),this.plan(n.shot,u);let w=n.shot;se(m)<$t&&p<le&&w.dive&&!w.saved&&this.rand()<(.1+.46*this.ai[1-t.team].gk)*(1-.35*(e.q<1?0:f))*(1-.25*a)*(t.team?1:[.6,1,1.1][this.level])&&(w.saved=!0,w.dive.at=fe(.02,w.when-.34),w.dive.mx/=.55)}else if(e.kind==="pass"){let[l,A]=this.stick||[0,0],u=this.pick(t,l,A)||this.nearest(t.team,t.x,t.z,t),h=Nt(u.x-n.x,u.z-n.z),f=_e(h/9.5,.3,1.1);n.vx=(u.x+u.vx*f*.8-n.x)/f,n.vz=(u.z+u.vz*f*.8-n.z)/f,n.vy=(lt-n.y)/f+Gn*f/2,n.target=u,n.passT=0,t.team||this.stats.passes++,this.reads(),this.say("pass",{p:t.id,head:r})}else{let l=e.face+(this.rand()-.5)*.7,A=rt(7,10,this.rand());n.vx=_i(l)*A,n.vz=Bs(l)*A,n.vy=rt(2.6,4.4,this.rand()),n.air=!0,n.fid=++this.fid;for(let u of this.p)u.mind=null;this.reads(),this.say("pass",{p:t.id,head:r,clear:!0})}}reads(){for(let t of this.p)t.reads=this.rand()<this.ai[t.team].cut}gather(t,e){let n=this.ball,s=this.ai[t.team],r=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(r=Hn(r,Nt(a.x-t.x,a.z-t.z)));for(let a of this.p)a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);if(this.aerial.claims++,n.air=!1,this.rand()<.35+.5*s.gk-(r<.8?.35:0)){this.catchBall(t),t.act.from=e.by;return}n.last=t,n.target=null;let o=t.yaw+(this.rand()-.5)*1.1;n.vx=_i(o)*8,n.vz=Bs(o)*8,n.vy=4.2,n.curl=0,n.free=.15,n.fid=++this.fid,this.say("save",{p:t.id,punch:!0})}strikeBall(t,e){let n=e.pass,s=this.ball,r=this.set;if(r&&r.p===t){this.set=null;for(let u of this.p)u.hold=null;if(r.direct&&e.shot)return this.free(t,e,r);this.wall=null}if(!n)return super.strikeBall(t,e);if(!n.cross){super.strikeBall(t,e),s.free=.12,n.loft&&this.fly(n.q,!1),s.landed=!1;return}s.owner=null,s.last=t,t.cool=.35,s.free=.2,s.shot=null,s.y=lt,s.landed=!1;let o=(1-.7*fe(0,this.might(t).pass))*(t.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),a=n.x+(this.rand()-.5)*o*1.6,c=n.z+(this.rand()-.5)*o*1.6,l=Nt(a-s.x,c-s.z),A=n.low?l/13:fe(.62,l/10.8);s.curl=n.low?0:-Pe(s.x)*2.2*(l/9),s.vx=(a-s.x)/A-s.curl*A/2,s.vz=(c-s.z)/A,s.vy=n.low?.6:(1.66-lt)/A+Gn*A/2,this.fly(n.q,n.low),this.reads(),this.say("cross",{p:t.id,low:n.low})}move(t,e){let n=t.act,s=this.set,r=t.x,o=t.z;if(n&&n.type==="fall"){let f=jr(-e*3.2);t.vx*=f,t.vz*=f,t.x=_e(t.x+t.vx*e,-wt+.32,wt-.32),t.z=_e(t.z+t.vz*e,-Q+.32,Q-.32),t.v=0,t.lean*=.9;return}if(n&&n.type==="hop"){t.vx=t.vz=t.v=0;return}if(s&&s.p===t&&!(n&&n.type==="strike")){t.vx=t.vz=0,t.v=0,t.x=s.px,t.z=s.pz,(!n||n.wait)&&(t.yaw+=fn(t.yaw,s.face)*(1-jr(-e*10))),t.lean*=.9;return}if(this.phase==="dead"&&this.next&&this.next.p&&this.next.direct&&!n)t.mx=t.mz=0;else if(this.phase==="dead"&&this.next&&this.next.p&&!n){let f=this.next;if(f.p===t){let d=f.px-t.x,g=f.pz-t.z,m=Nt(d,g),p=Hn(6.6,m*4+.4),y=1-jr(-e*9);t.vx+=(d/(m||1)*p-t.vx)*y,t.vz+=(g/(m||1)*p-t.vz)*y,t.x+=t.vx*e,t.z+=t.vz*e,t.v=Nt(t.vx,t.vz),t.yaw+=fn(t.yaw,t.v>.8?Rn(t.vx,t.vz):f.face)*(1-jr(-e*11));return}if(!t.gk&&f.kind!=="corner")this.shape(t,t.team!==f.team);else if(t.gk){let d=this.dir(t),g=-t.x,m=-d*(Q-1.2)-t.z,p=Nt(g,m);t.top=3,t.mx=p>.2?g/p:0,t.mz=p>.2?m/p:0}}if(!n||!(n.first||n.type==="claim")){if(super.move(t,e),se(r)>wt-.32&&(t.x=Pe(r)*fe(wt-.32,se(r)-3*e)),se(o)>Q-.32&&(t.z=Pe(o)*fe(Q-.32,se(o)-3*e)),s&&t.team!==s.team){let f=t.x-s.x,d=t.z-s.z,g=Nt(f,d)||1,m=2.4-g;if(m>0){let p=Hn(m,4*e);t.x=_e(t.x+f/g*p,-wt+.32,wt-.32),t.z=_e(t.z+d/g*p,-Q+.32,Q-.32)}}return}let a=n.t<n.C&&!n.hit,c=t.vx,l=t.vz,A,u;if(a){let f=fe(.035,n.C-n.t);A=(n.px-t.x)/f,u=(n.pz-t.z)/f;let d=Nt(A,u),g=6.4;d>g&&(A*=g/d,u*=g/d)}else{let f=n.type==="claim"?.2:1.1;A=_i(n.face)*f,u=Bs(n.face)*f}let h=1-jr(-e*(a?26:6));t.vx+=(A-t.vx)*h,t.vz+=(u-t.vz)*h,t.x=_e(t.x+t.vx*e,-wt+.32,wt-.32),t.z=_e(t.z+t.vz*e,-Q+.32,Q-.32),t.v=Nt(t.vx,t.vz),t.lean*=jr(-e*6)}contest(t){if(this.set)return;{let a=this.ball.owner;if(a&&!a.gk&&!(a.safe>0))for(let c of this.p)c.team!==a.team&&this.has(c,"lock")&&Nt(c.x-a.x,c.z-a.z)<.8&&!this.busy(c)&&(c.near+=t*.9)}let e=this.ball,n=e.owner,s=e.y,r=e.shot;if(super.contest(t),r&&!e.shot&&!e.owner)for(let a of this.p)a.blocked===r&&(e.last=a);let o=e.owner;if(!(!o||o===n)&&(s>.45&&!o.gk&&(e.drop={y:s,v:0}),e.air=!1,o===this.p[this.ctl]&&!this.auto&&this.want)){let a=this.want.kind;this.want=null;let[c,l]=this.stick||[0,0];if(a==="pass")this.pass(o,c,l,"low");else{let A=this.p[oe+oe-1],u=se(c)>.35?Pe(c):-Pe(A.x-o.x*.25)||1;this.shoot(o,u*1.75,.35+this.rand()*.7,.8)}}}moveBall(t){let e=this.ball,n=this.set,s=e.shot,r=s&&s.met;if(n&&e.owner===n.p&&!(n.p.act&&n.p.act.type==="strike")){let a=n.p.act;if(e.px=e.x,e.py=e.y,e.pz=e.z,a&&a.type==="throwin"){let[c,l]=this.fwd(n.p);e.x=n.p.x+c*a.h[1],e.z=n.p.z+l*a.h[1],e.y=a.h[0]+.05}else e.x=n.x,e.z=n.z,e.y=lt;e.vx=e.vy=e.vz=0;return}if(e.owner||(e.drop=null),super.moveBall(t),s&&!r&&s.met&&!e.owner&&se(e.x)>1.1&&this.rand()<.5){let a=Pe(s.goal),c=Pe(e.x);e.vx=c*rt(6,8.5,this.rand()),e.vz=a*rt(1.2,2.4,this.rand()),e.vy=rt(1.2,2.6,this.rand())}let o=e.drop;o&&(o.v-=Gn*t,o.y+=o.v*t,o.y<=lt?e.drop=null:e.y=o.y)}sub(t){let e=this.ball;{let o=Nt(e.vx,e.vy,e.vz);if(!(o<48)){let a=o>0&&o<1e9?48/o:0;e.vx=e.vx*a||0,e.vy=e.vy*a||0,e.vz=e.vz*a||0}}if(this.inNet||this.cage)return super.sub(t);e.dip&&e.shot?e.vy-=e.dip*t:e.dip=0,e.vy-=Gn*t,e.curl&&(e.vx+=e.curl*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let n=se(e.z),s=se(e.x),r=Pe(e.z);if(this.wall&&e.shot)for(let o of this.wall.men){let a=o.hop||0;if(Nt(e.x-o.x,e.z-o.z)<.34&&e.y<1.58+a&&e.y>a-.06){e.vx=e.vx*-.2+(this.rand()-.5)*4,e.vz*=-.28,e.vy=rt(1,3,this.rand()),e.curl=0,e.dip=0,e.shot=null,e.last=o,e.free=.1,this.wall=null,this.say("block",{wall:!0});break}}if(e.y<lt&&(e.y=lt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=lt+.01){let o=Nt(e.vx,e.vz),a=fe(0,o-(this.phase==="dead"?3.2:2)*t)/(o||1);e.vx*=a,e.vz*=a}if(e.mouth){if(n<Q-lt){e.mouth=!1;return}s>$t-lt&&(e.x=Pe(e.x)*($t-lt),e.vx*=-.4),e.y>le-lt&&(e.y=le-lt,e.vy*=-.3),n>Q+lt&&(e.mouth=!1,this.phase==="play"?this.goal(r>0?0:1):(e.z=r*(Q-lt),e.vz*=-.5));return}if(n>Q-lt&&n<Q+lt&&e.vz*r>0){let o=se(s-$t)<lt+.05&&e.y<le+lt,a=se(e.y-le)<lt+.05&&s<$t;if(o||a){let c=Nt(e.vx,e.vy,e.vz);o?(e.vx=(s>$t?1:-1)*Pe(e.x)*fe(1.5,c*.4),e.vz=-r*se(e.vz)*.6):(e.vy=(e.y>le?1:-1)*fe(1.5,c*.35),e.vz=-r*se(e.vz)*.55),e.z=r*(Q-lt),e.curl=0,e.shot=null,this.say("post",{v:c});return}if(s<$t&&e.y<le){e.mouth=!0;return}}n>Q&&n<Q+NM+lt&&s<$t+lt&&e.y<le+lt&&(e.y>le-.35?(e.y=le+lt,e.vy=se(e.vy)*.2,e.vz+=r*.6*t*20):s>$t-.25&&(e.x=Pe(e.x)*($t+lt),e.vx=Pe(e.x)*se(e.vx)*.3)),n>Q+lt?this.leave(!0):s>wt+lt&&this.leave(!1),se(e.x)>wt+yu-lt&&(e.x=Pe(e.x)*(wt+yu-lt),se(e.vx)>2&&this.say(e.y<1.05?"wall":"fence",{v:Nt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vx*=-.4,e.vz*=.7),se(e.z)>Q+wu-lt&&(e.z=Pe(e.z)*(Q+wu-lt),se(e.vz)>2&&this.say(e.y<1.05?"wall":"fence",{v:Nt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vz*=-.4,e.vx*=.7)}};var el={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ts=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OM=new Do(-1,1,1,-1,0,1),op=class extends De{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}},GM=new op,$r=class{constructor(t){this._mesh=new Ee(GM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,OM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _u=class extends ts{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gr.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $r(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Dc=class extends ts{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bu=class extends ts{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Mu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Lt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _u(el),this.copyPass.material.blending=ur,this.timer=new ac}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?n=!0:o instanceof bu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Su=class extends ts{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ug={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nl=class i extends ts{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Lt(t.x,t.y):new Lt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,o,{type:En,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let u=new hn(r,o,{type:En,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+A,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new hn(r,o,{type:En,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Ug;this.highPassUniforms=gr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new Lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gr.clone(el.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,premultipliedAlpha:!0,blending:fr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new Tn,this._fsQuad=new $r(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Lt(.5,.5)},direction:{value:new Lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};nl.BlurDirectionX=new Lt(1,0);nl.BlurDirectionY=new Lt(0,1);var Lc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tu=class extends ts{constructor(){super(),this.isOutputPass=!0,this.uniforms=gr.clone(Lc.uniforms),this.material=new Va({name:Lc.name,uniforms:this.uniforms,vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader}),this._fsQuad=new $r(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kg={mid:[0,7800],low:[15600,2994],head:[21588,4497],headS:[30584,780],hair_short:[32144,5100],hair_side:[42344,5100],hair_mop:[52544,5100],hair_tail:[62744,5100],hair_curly:[72944,5100],hair_flat:[83144,5100],hair_puffs:[93344,5100]};var Vn={},br=null,Qe=xr.heads,Ng=Object.keys(Qe.pos);function Og(i){for(let[o,a]of Object.entries(xr.meshes)){let c=new De,l=new Int16Array(i,a.pos,a.n*3),A=new Float32Array(a.n*3);for(let u=0;u<A.length;u++)A[u]=l[u]/2e4;if(c.setAttribute("position",new he(A,3)),c.setAttribute("normal",new Or(new Co(new Int8Array(i,a.nrm,a.n*4),4),3,0,!0)),c.setAttribute("za",new he(new Uint8Array(i,a.za,a.n*2),2)),a.one||(c.setAttribute("skinIndex",new he(new Uint8Array(i,a.si,a.n*4),4)),c.setAttribute("skinWeight",new he(new Uint8Array(i,a.sw,a.n*4),4,!0))),a.one){let u=new Uint8Array(a.n*4),h=new Uint8Array(a.n*4);for(let m=0;m<a.n;m++)u[m*4]=a.one,h[m*4]=255;c.setAttribute("skinIndex",new he(u,4)),c.setAttribute("skinWeight",new he(h,4,!0)),c.setAttribute("can",new he(new Int16Array(i,a.can,a.n*3),3));let f=new Uint16Array(i,a.idx,a.t*3),d=f.length-a.dbl,g=new Uint16Array(f.length+d);g.set(f);for(let m=0;m<d;m+=3)g[f.length+m]=f[a.dbl+m],g[f.length+m+1]=f[a.dbl+m+2],g[f.length+m+2]=f[a.dbl+m+1];c.setIndex(new he(g,1))}else c.setIndex(new he(new Uint16Array(i,a.idx,a.t*3),1));c.boundingSphere=new zi(new k(0,.8,0),2.2),Vn[o]=c}let t=Qe.n,e=(o,a,c,l)=>new he(new o(i,a,t*c),c,l),n={za:e(Uint8Array,Qe.za,2),skinIndex:e(Uint8Array,Qe.si,4),skinWeight:e(Uint8Array,Qe.sw,4,!0),can:e(Int16Array,Qe.can,3),dS:e(Int16Array,Qe.dS,3),dB:e(Int16Array,Qe.dB,3),nS:e(Int8Array,Qe.nS,4,!0)},s=[new he(new Uint16Array(i,Qe.idx,Qe.t*3),1),new he(new Uint16Array(i,Qe.lo,Qe.tl*3),1)];for(let o of Ng){let a=new Int16Array(i,Qe.pos[o],t*3),c=new Float32Array(t*3);for(let u=0;u<c.length;u++)c[u]=a[u]/2e4;let l=new he(c,3),A=e(Int8Array,Qe.nrm[o],4,!0);s.forEach((u,h)=>{let f=new De;f.setAttribute("position",l),f.setAttribute("normal",A);for(let d in n)f.setAttribute(d,n[d]);f.setIndex(u),f.boundingSphere=new zi(new k(0,.8,0),2.2),Vn["head_"+o+(h?"_lo":"")]=f})}br=new Jn,br.flipY=!1,br.generateMipmaps=!0,br.minFilter=Ts,br.anisotropy=4;let r=new Image;r.onload=()=>{br.image=r,br.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(i,Qe.mask[0],Qe.mask[1])],{type:"image/webp"})),br.userData.ready=r.decode().catch(()=>{})}var Oi=null;function Gg(i,t){Oi={};let e=s=>new he(new Uint16Array(i,t[s][0],t[s][1]),1),n=(s,r)=>{let o=new De;for(let a in s.attributes)o.setAttribute(a,s.attributes[a]);return o.setIndex(e(r)),o.boundingSphere=s.boundingSphere,o};Oi.body=n(Vn.mid,"mid"),Oi.low=n(Vn.low,"low");for(let s of Ng)Oi["head_"+s]=n(Vn["head_"+s],"head"),Oi["head_"+s+"_lo"]=n(Vn["head_"+s],"headS");for(let s in t)s.startsWith("hair_")&&(Oi[s]=n(Vn[s],s))}var Hg=i=>Vn[i];var VM={};function QM(i){if(Vn["head_"+i])return i;let[t,e]=i.split("+"),[n,s]=e.split("*"),r=+s||.5;if(!Qe.pos[t]||!Qe.pos[n])return t;let o=(h,f,d,g)=>{let m=new g(h.length);for(let p=0;p<m.length;p++)m[p]=h[p]+(f[p]-h[p])*d;return m},a=Vn["head_"+t].attributes,c=Vn["head_"+n].attributes,l=new he(o(a.position.array,c.position.array,r,Float32Array),3),A=new he(o(a.normal.array,c.normal.array,r,Int8Array),4,!0),u=(h,f,d)=>{if(!h||!h[d])return;let g=new De;for(let m in h[d].attributes)g.setAttribute(m,h[d].attributes[m]);g.setAttribute("position",l),g.setAttribute("normal",A),g.setIndex(h[d].index),g.boundingSphere=h[d].boundingSphere,h[f]=g};for(let h of["","_lo"])u(Vn,"head_"+i+h,"head_"+t+h),u(Oi,"head_"+i+h,"head_"+t+h);return VM[i]=1,Qe.fit[i]={s:o(Qe.fit[t].s,Qe.fit[n].s,r,Array),o:o(Qe.fit[t].o,Qe.fit[n].o,r,Array)},i}var ap=i=>i.head&&i.head.includes("+")?QM(i.head):i.head&&Qe.pos[i.head]?i.head:(()=>{let t=new bt(i.skin),e=t.r*.3+t.g*.6+t.b*.1;return i.girl?e<.2?"zuri":e<.48?"lina":"ruby":(e<.2?"kofi":e<.4?"lian":"kian").replace("lian","kian")})(),WM="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",XM=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;function YM(i){let t={cSkin:{value:new bt(i.skin)},cA:{value:new bt(i.a)},cB:{value:new bt(i.b)},cShorts:{value:new bt(i.shorts)},cSock:{value:new bt(i.socks)},cBoot:{value:new bt(i.boots)},cSole:{value:new bt(i.sole||"#f4f7fb")},cHair:{value:new bt(i.hairColor)},cIris:{value:new bt(i.iris||"#5b3a1e")},mask:{value:br},freck:{value:i.freckles?1:0},curl:{value:/curly|flat|puffs/.test(i.hair)?1:0},hairS:{value:new k(...Qe.fit[ap(i)].s)},hairO:{value:new k(...Qe.fit[ap(i)].o)},cBand:{value:new bt(i.band||"#ffffff")},kit:{value:i.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Lt},girl:{value:i.girl?1:0},cGlove:{value:new bt(i.gloves||"#ffffff")},gloved:{value:i.gloves?1:0},sleeves:{value:i.sleeves?1:0},rimC:{value:new bt("#9cc8ff")},rimP:{value:.55},glow:{value:0}},e=new Gs({roughness:.6,metalness:0,envMapIntensity:.9});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+WM).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+XM).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"player4",e}function qM(i){let e=i.tex||1,n=document.createElement("canvas");n.width=512*2*e,n.height=512*e;let s=n.getContext("2d");s.scale(e,e);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(i.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,u]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-A:A,u);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,i.a),A.addColorStop(1,i.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let a=String(i.number),c=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(a,512/2,262),s.fillStyle=c,s.fillText(a,512/2,262),i.name&&(s.font="400 48px Lilita One, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(a,512/2,235),s.fillStyle=c,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Ar(n);return r.colorSpace=qn,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var il=class{constructor(t){this.look=t;let e=this.mat=YM({...t,kit:qM(t)});this.bones=hu(),this.group=new Li,this.tilt=new Li,this.group.add(this.tilt),this.skel=new Zl(this.bones,Tg());for(let r of this.bones)this.tilt.add(r);let n=(r,o,a)=>{let c=new Jl(Vn[r],o);return c.bind(this.skel,new Wt),c.frustumCulled=!1,c.castShadow=a,c.receiveShadow=!a,this.tilt.add(c),c};this.body=n("body",e,!1),this.hn="head_"+ap(t),this.head=n(this.hn,e,!1),t.hair&&t.hair!=="none"&&(this.hair=n("hair_"+t.hair,e,!1)),t.band&&n("band",e,!1);let s=new Tn({colorWrite:!1,depthWrite:!1});if(this.shadow=n("low",s,!0),this.headS=n(this.hn+"_lo",s,!0),this.headS.receiveShadow=!1,this.shadow.receiveShadow=!1,t.hair&&t.hair!=="none"){let r=this.hairS=n("hair_"+t.hair,s,!0);r.receiveShadow=!1}this.pose=ui(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3}detail(t){if(Oi&&t===0){this.body.geometry=Oi.body,this.head.geometry=Oi[this.hn],this.shadow.geometry=Oi.low,this.headS.geometry=Oi[this.hn+"_lo"],this.hair&&(this.hair.geometry=Oi["hair_"+this.look.hair],this.hairS.visible=!1);return}Oi&&(this.shadow.geometry=Vn.low,this.headS.geometry=Vn[this.hn+"_lo"],this.hair&&(this.hair.geometry=Vn["hair_"+this.look.hair],this.hairS.visible=!0)),this.body.geometry=Vn[t?"body":"mid"],this.head.geometry=Vn[this.hn+(t?"":"_lo")]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[T.ry],this.tilt.rotation.set(t[T.rpitch],0,t[T.rroll]),uu(this.bones,t)}face(t,e){this.nextBlink-=e;let n=this.mat.userData.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};function bi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new De;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let u=i[A],h=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,A),l+=d}}if(e){let A=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+A);A+=i[h].attributes.position.count}c.setIndex(u)}for(let A in r){let u=Vg(r[A]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,u)}for(let A in o){let u=o[A][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let h=0;h<u;++h){let f=[];for(let g=0;g<o[A].length;++g)f.push(o[A][g][h]);let d=Vg(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(d)}}}return c}function Vg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new he(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let u=c/e;for(let h=0,f=A.count;h<f;h++)for(let d=0;d<e;d++){let g=A.getComponent(h,d);a.setComponent(h+u,d,g)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var Wo=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ar(s);return n&&(r.colorSpace=qn),r.anisotropy=8,r};function Fc(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var KM="Lilita One, Arial Black, sans-serif";var JM=()=>Wo(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function Qg(i,t){return Wo(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let c=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,c+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+KM,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+c/2,s/2+4,c-30),r+=c}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var Wg="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function ZM(i){let t=Hg("crowd"),e=t.attributes.position.count,n=hu();uu(n,i);for(let d of n)d.updateMatrix();let s=xr.names.map(d=>new k(...xr.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),c=new k,l=new k,A=new k,u=new k,h=new k;for(let d=0;d<e;d++){c.fromBufferAttribute(t.attributes.position,d),u.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),h.set(0,0,0);for(let g=0;g<4;g++){let m=t.attributes.skinWeight.getComponent(d,g);if(!m)continue;let p=t.attributes.skinIndex.getComponent(d,g);l.copy(c).sub(s[p]).applyMatrix4(n[p].matrix),A.addScaledVector(l,m),l.copy(u).applyQuaternion(n[p].quaternion),h.addScaledVector(l,m)}A.toArray(r,d*3),h.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let f=new De;return f.setAttribute("position",new he(r,3)),f.setAttribute("normal",new he(o,3)),f.setAttribute("zone",new he(a,1)),f.setIndex(t.index),f}function Xg(i,t,e){let n=Fc(3),s=new Li,r=e?e.slice():[];if(!e){let h=(f,d)=>{for(let g=0;g<f;g++)n()<.9&&r.push(d(g))};for(let f=0;f<3;f++)for(let d of[-1,1])h(26,g=>[d*(wt+1.5+f*.95),.35+f*.5,-Q+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let f=0;f<3;f++)h(18,d=>[-wt+.5+d*.93+(n()-.5)*.3,.35+f*.5,Q+2.6+f*.95,Math.PI])}for(let h=r.length-1;h>0;h--){let f=n()*(h+1)|0;[r[h],r[f]]=[r[f],r[h]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(h=>{let f=ui();return f[T.py]=-.02,h===0&&(f[T.AL]=f[T.AR]=2.7,f[T.AL+1]=f[T.AR+1]=.35,f[T.AL+3]=f[T.AR+3]=.4),h===1&&(f[T.AL]=f[T.AR]=1,f[T.AL+3]=f[T.AR+3]=1.2,f[T.AL+2]=f[T.AR+2]=.7),h===2&&(f[T.AL]=.2,f[T.AR]=2.6,f[T.AR+1]=.3,f[T.AR+3]=.5,f[T.AL+3]=1),ZM(f)}),a=new Io;a.onBeforeCompile=h=>{h.uniforms.uT=i.time,h.uniforms.uH=i.hype,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],u=new bt;for(let h=0;h<3;h++){let f=r.filter((y,x)=>x%3===h),d=new Ro(o[h],a,f.length),g=[new Float32Array(f.length*3),new Float32Array(f.length*3),new Float32Array(f.length*3)],m=new Float32Array(f.length),p=new un;f.forEach((y,x)=>{p.position.set(y[0],y[1],y[2]),p.rotation.y=y[3]+(n()-.5)*.6,p.scale.setScalar(.92+n()*.2),p.updateMatrix(),d.setMatrixAt(x,p.matrix),u.set(c[n()*c.length|0]).toArray(g[0],x*3),u.set(l[n()*l.length|0]).toArray(g[1],x*3),u.set(A[n()*A.length|0]).toArray(g[2],x*3),m[x]=n()}),d.geometry.setAttribute("iA",new Ui(g[0],3)),d.geometry.setAttribute("iB",new Ui(g[1],3)),d.geometry.setAttribute("iC",new Ui(g[2],3)),d.geometry.setAttribute("iP",new Ui(m,1)),d.frustumCulled=!1,s.add(d)}return s}function Yg(i,t){let e=r=>new Gs(r),n=[],s=JM();s.wrapS=s.wrapT=kr;for(let r of[1,-1]){let o=[];for(let d of[-$t,$t]){let g=new Ji(.06,.06,le,14);g.translate(d,le/2,0),o.push(g);let m=new Ji(.03,.03,wi,8);m.rotateX(Math.PI/2),m.translate(d,.03,r*wi/2),o.push(m);let p=new Ji(.03,.03,le,8);p.translate(d,le/2,r*wi),o.push(p)}let a=new Ji(.06,.06,$t*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,le,0),o.push(a);let c=t(bi(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*Q;let l={hit:{value:new k(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,m,p)=>{let y=new Zn(d,g,Math.ceil(d*6),Math.ceil(g*6)),x=y.attributes.uv;for(let w=0;w<x.count;w++)x.setXY(w,x.getX(w)*d/.13,x.getY(w)*g/.13);return y},u=bi([A($t*2,le).translate(0,le/2,r*wi),A(wi,le).rotateY(Math.PI/2).translate($t,le/2,r*wi/2),A(wi,le).rotateY(Math.PI/2).translate(-$t,le/2,r*wi/2),A($t*2,wi).rotateX(Math.PI/2).translate(0,le,r*wi/2)]),h=new Tn({map:s,transparent:!0,side:Nn,opacity:.72,depthWrite:!1});h.onBeforeCompile=d=>{Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let f=new Ee(u,h);f.position.z=r*Q,f.renderOrder=4,i.add(f),n.push({k:r,u:l})}return n}function qg(i){let t=(1+Math.sqrt(5))/2,e=new Gs({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new Ee(new Os(i,32,22),e);return n.castShadow=!0,n}function Kg(){let t=new De,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let u=0;u<25;u++)s.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);t.setIndex(s),t.setAttribute("position",new he(e,3)),t.setAttribute("al",new he(n,1)),t.setAttribute("sd",new he(new Float32Array(52).map((u,h)=>h%2?1:-1),1));let r=new qe({transparent:!0,depthWrite:!1,side:Nn,blending:fr,uniforms:{c:{value:new bt("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new Ee(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],c=new k,l=new k,A=new k;return o.push=(u,h,f,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-u,a[0][1]-h,a[0][2]-f)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([u,h,f,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=u=>{for(let h=0;h<26;h++){let f=a[Math.min(h,a.length-1)]||[0,-9,0,0],d=a[Math.min(h+1,a.length-1)]||f;c.set(f[0]-d[0],f[1]-d[1],f[2]-d[2]),A.set(f[0],f[1],f[2]).sub(u.position),A.cross(c),A.lengthSq()>1e-7&&c.lengthSq()>1e-5?(A.normalize(),h&&A.dot(l)<0&&A.negate(),l.copy(A)):h||l.set(1,0,0);let g=1-h/25,m=.115*Math.pow(g,.7);e.set([f[0]+l.x*m,f[1]+l.y*m,f[2]+l.z*m,f[0]-l.x*m,f[1]-l.y*m,f[2]-l.z*m],h*6),n[h*2]=n[h*2+1]=h<a.length?f[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function Jg(i=420){let t=new oc,e=new Zn(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new Ui(n,3)),t.setAttribute("iC",new Ui(s,4)),t.setAttribute("iS",new Ui(r,3));let c=new qe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new Ee(t,c);l.frustumCulled=!1,l.renderOrder=6;let A=new bt;return l.emit=(u,h,f,d,g)=>{for(let m=0;m<d;m++){let p=o[a];Object.assign(p,{x:u,y:h,z:f,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(m)),p.L=p.l,A.set(p.c),p.cr=A.r,p.cg=A.g,p.cb=A.b,a=(a+1)%i}},l.update=u=>{for(let h=0;h<i;h++){let f=o[h];if(f.l<=0){s[h*4+3]=0;continue}f.l-=u;let d=Math.exp(-u*f.d);f.vx*=d,f.vz*=d,f.vy=f.vy*d-f.g*u,f.x+=f.vx*u,f.y=Math.max(.02,f.y+f.vy*u),f.z+=f.vz*u,f.r+=f.w*u,n[h*3]=f.x,n[h*3+1]=f.y,n[h*3+2]=f.z,s[h*4]=f.cr,s[h*4+1]=f.cg,s[h*4+2]=f.cb,s[h*4+3]=Math.min(1,f.l/f.L*2)*(f.a||1),r[h*3]=f.s*(f.grow?1+f.grow*(1-f.l/f.L):1),r[h*3+1]=f.r,r[h*3+2]=f.q}for(let h of["iP","iC","iS"])t.attributes[h].needsUpdate=!0},t.instanceCount=i,l}var Xo={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Gi=k,eo=ln,$M=Fi,ye={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},sl=.085,Zg=Xo.names,to=Zg.map(i=>new Gi(...Xo.bones[i])),Mi=i=>Zg.indexOf(i),LC=new Gi(1,0,0),FC=new Gi(0,1,0),zC=new Gi(0,0,1),UC=35*Math.PI/180,kC={th:to[Mi("thighL")].distanceTo(to[Mi("shinL")]),sh:to[Mi("shinL")].distanceTo(to[Mi("footL")]),ua:to[Mi("armL")].distanceTo(to[Mi("foreL")]),fa:to[Mi("foreL")].distanceTo(to[Mi("handL")])},NC=new Gi,OC=new Gi,GC=new Gi,HC=new Gi,VC=new Gi,QC=new eo,WC=new eo,XC=new eo,YC=new $M,qC=new Wt;var Yo=()=>{let i=new Float32Array(ye.N);return i[ye.L]=.095,i[ye.R]=-.095,i[ye.L+1]=i[ye.R+1]=sl,i};var KC=new eo,JC=new eo,ZC=new eo,jC=new eo,$C=new Gi,tP=new Gi,eP=new Gi,nP=new eo,iP=new Gi,sP=new Gi;var rP={L:Mi("thighL"),R:Mi("thighR"),AL:Mi("armL"),AR:Mi("armR")},oP=Mi("head"),aP=Mi("handL"),lP=Mi("handR");var{sin:hP,cos:uP,abs:fP,min:tS,max:eS,PI:jg,exp:dP,sign:pP,hypot:mP,atan2:gP}=Math,vP=jg*2,fi=i=>tS(1,eS(0,i)),Gt=(i,t,e)=>(e=fi((e-i)/(t-i)),e*e*(3-2*e)),Be=(i,t,e)=>i+(t-i)*e,xP=jg/180;var $g=(i,t,e,n)=>{for(let s=0;s<ye.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var tv={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}};var{sin:sv,cos:iS,max:cp,min:sS,PI:rv}=Math,lp=rv/180,Ap={};for(let[i,t]of Object.entries(tv)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);Ap[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var ev=44,rS={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function Eu(i,t,e,n){let s=cp(0,sS(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*ev,c=a+ev,l=t.d,A=h=>(l[a+h]+(l[c+h]-l[a+h])*o)/4e3,u=n>0;for(let h=0;h<41;h++)i[h]=0;for(let h=0;h<11;h++)i[h]=A(h);for(let h=0;h<7;h++)i[(u?ye.L:ye.R)+h]=A(11+h),i[(u?ye.R:ye.L)+h]=A(18+h);for(let h=0;h<4;h++)i[(u?ye.AL:ye.AR)+h]=A(25+h),i[(u?ye.AR:ye.AL)+h]=A(29+h);if(!u)for(let h of[ye.px,ye.pyaw,ye.proll,ye.cyaw,ye.croll,ye.hyaw,ye.L,ye.R])i[h]=-i[h];return[A(41)*n,A(42),A(43)*n]}function nv(i,t){let e=Yo(),n=Eu(e,i,0,t),s=t>0?ye.R:ye.L,r=iS(n[2]),o=sv(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var iv=Yo();function ov(i,t,e){let n=Eu(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Gt(-.4,-.12,t),r=Eu(iv,i.run,t,i.s);$g(e,e,iv,s),n[0]=Be(n[0],r[0]+i.ro[0],s),n[1]=Be(n[1],r[1]+i.ro[1],s),n[2]=Be(n[2],r[2],s)}return n}function av(i,t){let e=rS[i],n=Ap[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&Ap[e.run]},r=Yo(),o=Eu(r,n,0,t),a=t>0?ye.R:ye.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*lp-r[a+3],yaw:e.yaw*lp-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*lp-r[a+5]*.6,knee:e.knee},s.o=nv(n,t),s.run&&(s.ro=nv(s.run,t)),s}function lv(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?ye.R:ye.L,a=s>0?ye.L:ye.R,c=Gt(-.13,-.015,e)*(1-Gt(.05+(n.hold||0),.34+(n.hold||0),e)),l=Gt(-.075,-.005,e)*(1-Gt(0,.09,e)),A=Gt(-.13,-.015,e)*(1-Gt(.1,.46,e)),u=Gt(.01,.2,e)*(1-Gt(.34,.62,e));t[o+1]+=r.y*l+n.rise*u,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*c,t[o+5]=Be(t[o+5],n.roll*rv/180,c),t[o+6]+=r.knee*Gt(-.16,-.02,e)*(1-Gt(.1,.36,e)),t[o]+=s*n.across*u,t[o+1]=cp(t[o+1],sl*.95+cp(0,sv(t[o+3]))*.105),i.type==="outside"&&(t[ye.cyaw]+=s*.16*u,t[ye.proll]+=0),i.type==="chip"&&(t[ye.cpitch]-=.14*Gt(-.1,.02,e)*(1-Gt(.2,.5,e)),t[o+3]-=.5*Gt(0,.1,e)*(1-Gt(.3,.5,e)))}var{sin:$n,cos:Pu,abs:hp,min:Vi,max:ti,PI:qs,atan2:oS,hypot:PP,sign:fp}=Math,Mr=k,Nc=ln,aS=new Mr(1,0,0),Av=new Mr(0,1,0),lS=new Mr(0,0,1),cS=35*qs/180,kc=1.17,Hi=Xo.names.map(i=>new Mr(...Xo.bones[i])),zc=Object.fromEntries(Xo.names.map((i,t)=>[i,t])),rl=sl*kc,Bu=new Wt,ei=i=>new Nc().setFromAxisAngle(aS,i),qo=i=>new Nc().setFromAxisAngle(Av,i),Ks=i=>new Nc().setFromAxisAngle(lS,i),de=(i,t,e)=>new Mr(i,t,e);function Cu(i,t){let e=i.clone().negate().normalize(),n=new Mr().crossVectors(e,t).normalize(),s=new Mr().crossVectors(n,e);return Bu.makeBasis(n,e,s),new Nc().setFromRotationMatrix(Bu)}function Uc(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),m=s(d);return g*m<=0?0:2*g*m/(g+m)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,c=i[n][1],l=i[n+1][1],A=r(n)*o,u=r(n+1)*o,h=a*a,f=h*a;return c*(2*f-3*h+1)+A*(f-2*h+a)+l*(3*h-2*f)+u*(f-h)}function cv(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),c=(n+s)*.998,l=1;a>c&&(r&&(l=Vi(r,a/c)),a=Vi(a,c*l)),n*=l,s*=l,o.normalize();let A=(a*a+n*n-s*s)/(2*a),u=Math.sqrt(ti(0,n*n-A*A)),h=e.clone().addScaledVector(o,-e.dot(o));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(h,u),end:i.clone().addScaledVector(o,a),p:h}}function AS(i,t){let e=i.P,n=e.bones;i.keeperSet||(e.set(Yo(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,m,p,y)=>{n[g].position.copy(Hi[g]).sub(Hi[m]).applyQuaternion(p).add(n[m].position),n[g].quaternion.copy(y)};n[0].position.copy(t.hip).divideScalar(kc),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let c=n[2].position.clone().add(de(0,.36,0).applyQuaternion(r)),l=t.look.clone().divideScalar(kc).sub(c).normalize(),A=de(0,1,0).applyQuaternion(r).lerp(Av,.35).normalize(),u=new Mr().crossVectors(A,l).normalize(),h=new Mr().crossVectors(l,u);Bu.makeBasis(u,h,l);let f=new Nc().setFromRotationMatrix(Bu),d=r.angleTo(f);d>1.05&&(f=r.clone().slerp(f,1.05/d)),t.nod&&f.multiply(ei(t.nod)),a(3,2,r,r.clone().slerp(f,.45)),a(4,3,n[3].quaternion,f);for(let g of["L","R"]){let m=g==="L"?1:-1,p=zc["arm"+g],y=t.hands[g],x=Hi[p].clone().sub(Hi[2]).applyQuaternion(r).add(n[2].position),w=y.p.clone().divideScalar(kc),E=w.clone().sub(x).normalize(),S=Gt(.4,.52,w.distanceTo(x));x.addScaledVector(E,.045*S),w.addScaledVector(E,-.055);let v=cv(x,w,y.pole,Hi[zc["fore"+g]].distanceTo(Hi[p]),Hi[zc["hand"+g]].distanceTo(Hi[zc["fore"+g]]),1.07),M=v.p.clone().negate(),L=Ks(-m*cS);n[p].position.copy(x),n[p].quaternion.copy(Cu(v.mid.clone().sub(x),M)).multiply(L),n[p+1].position.copy(v.mid),n[p+1].quaternion.copy(Cu(v.end.clone().sub(v.mid),M)).multiply(L),n[p+2].position.copy(v.end),n[p+2].quaternion.copy(n[p+1].quaternion),n[p+2].scale.setScalar(1.26);let R=t.feet[g],I=zc["thigh"+g],N=Hi[I].clone().sub(Hi[0]).applyQuaternion(s).add(n[0].position),O=cv(N,R.p.clone().divideScalar(kc),R.pole,Hi[I].distanceTo(Hi[I+1]),Hi[I+1].distanceTo(Hi[I+2]));O.mid.y<.075&&(O.mid.y=.075),O.end.y<.06&&(O.end.y=.06),n[I].position.copy(N),n[I].quaternion.copy(Cu(O.mid.clone().sub(N),O.p)),n[I+1].position.copy(O.mid);let C=Cu(O.end.clone().sub(O.mid),O.p);n[I+1].quaternion.copy(C);let V=R.q.clone().slerp(C.clone().multiply(ei(R.toe??.55)),R.free||0);n[I+2].position.copy(O.end),n[I+2].quaternion.copy(V),a(I+3,I+2,V,V),!R.free&&R.heel>0&&n[I+3].quaternion.multiply(ei(-Vi(R.heel,.7)))}}function Iu(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=$n(qs*fi(o/.8)),c=Gt(.72,1,o),l=(1-Gt(0,.3,o))*(i.calm??1),A=n*4.4,u=$n(A)*l,h={feet:{},hands:{}},f=.24+.07*c+.05*r,d=.8-.075*c-.1*r+.012*Pu(A*2)*l;h.hip=de(t+.045*u,d+.075*a,e-.1-.03*c);let g=.42+.1*c+.12*r;h.pq=Ks(-.035*u).multiply(ei(.34+.08*c+.1*r)),h.cq=Ks(.03*u).multiply(ei(g)),h.look=s||de(t,1,e+9);for(let[m,p]of[["L",1],["R",-1]]){let y=ti(0,-p*u-.25)*.05*l,x=.16+.18*c+y*5;h.feet[m]={p:de(t+p*(f+0),rl+$n(x)*.115+y+.06*a,e),q:qo(p*.26).multiply(ei(x)),heel:x,pole:de(p*.32,0,1),free:0},h.hands[m]={p:de(t+.03*u+p*(.33+.05*c),.8+.02*$n(A+p)*l-.03*c+.05*a,e+.42),pole:de(p*.75,-.65,-.25)}}return h}var up=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:Be(i.free||0,t.free||0,e),heel:Be(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function hS(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,c=fp(o.x-t)||1,l=s/r,A=ti(0,s-r),u=hp(o.x-t),h=ti(.16,Vi(2.35,o.y)),f=c>0?"L":"R",d=c>0?"R":"L",g={feet:{},hands:{}},m=Iu({...i,hop:1,crouch:.25}),p=ti(.32,Vi(1.62,oS(u-.12,h-.52))),y=.99,x=de(o.x-c*y*$n(p),ti(.24,h-y*Pu(p)),o.z-.16),w=x.y,E=Vi(.42,.1+.17*u),S=.72,v=hp(x.x-m.hip.x)*1.45/r,M=l<=0?0:l<S?1.0069*l*l:.522+1.707*(l-S),L=Vi(.6,v*.17),R=Be(m.hip.x,x.x,Vi(1,M))+c*L*(1-Math.exp(-A/.17)),I=m.hip.y,N=.185,O=l<1?Uc([[0,I],[.3,Vi(I,.66)-.03*(1-w)],[S,Be(.58,w,.6)],[1,w]],l):0,C=l<1?0:(w-Be(.58,w,.6))/(r*.28)*.16,V=w+C*A-4.9*A*A,W=(C+Math.sqrt(ti(0,C*C+19.6*ti(0,w-N))))/9.8;l>=1&&(O=A<W?ti(N,V):N+.035*$n(qs*fi((A-W)/.22))*fi(w-.2)),g.hip=de(R,O,Be(m.hip.z,x.z,Gt(.05,1,l))+.05*Gt(0,.4,A));let G=Gt(0,W+.05,A),tt=Gt(W+.05,W+.55,A),B=1.5,H=p+(B-p)*G,Y=Uc([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],l),ot=Uc([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],l),Et=c*(.42*Gt(.05,.5,l)*(1-.45*Gt(.6,1,l))+.3*G),Z=$n(qs*fi(l))*0;g.pq=Ks(-c*(l<1?p*Y:Be(p,B+.03,G))).multiply(qo(Et*.8)).multiply(ei(Be(.42,.1,Gt(.25,.9,l))+.1*G+.1*tt)),g.cq=Ks(-c*(l<1?p*ot:Be(p*1.03,B-.1,G)-.16*tt)).multiply(qo(Et)).multiply(ei(Be(.52,-.04,Gt(.25,.95,l))+.12*G+.16*tt));let at=(Mn,...U)=>de(...U).applyQuaternion(Mn).add(g.hip),ut=(Mn,...U)=>de(...U).applyQuaternion(Mn),Bt=t+c*Be(.31,.31+E,Gt(0,.24,l)),_t=Uc([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Kt=$n(qs*fi(l/.24))*.05,He={p:de(Bt+c*$n(_t)*.03,rl+$n(Vi(_t,1.3))*.135+Kt,e+.04*Gt(0,.3,l)+(1-Pu(_t))*.1),q:qo(c*Be(.26,.72,Gt(0,.24,l))).multiply(ei(_t)),heel:_t,pole:de(c*.75,.1,1),free:0},zt={p:at(g.pq,c*.07,-.86+.05*fi(A/.3)+.1*tt,-.13-.1*tt),q:g.pq.clone(),pole:ut(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[f]=up(He,zt,Gt(.76,1.02,l));let ce=Uc([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),we={p:de(t-c*.31+c*.03*Gt(.3,.6,l),rl+$n(Vi(ce,1.3))*.135,e+(1-Pu(ce))*.1),q:qo(-c*.2+c*.35*Gt(.1,.5,l)).multiply(ei(ce)),heel:ce,pole:de(-c*.1+c*.35*Gt(.1,.5,l),.05,1),free:0},re=Gt(.62,1.05,l)*(1-.55*Gt(W*.4,W+.12,A)),rn={p:at(g.pq,-c*(.13+.1*re-.1*G),-.8+.4*re+.12*tt,-.1+.24*re+.16*G),q:g.pq.clone(),pole:ut(g.pq,-c*(.55-.35*G),.35,1),free:1,toe:.75};g.feet[d]=up(we,rn,Gt(.5,.86,l));let ze=Gt(.22,.97,l),si=Gt(.3,1,l),Xe=$n(qs*fi(l/.42))*.1,Yi=ut(g.pq,1,0,0),An=at(g.cq,0,y,.16),ri=l<1?o.clone().add(de(g.hip.x-x.x,g.hip.y-x.y,g.hip.z-x.z).multiplyScalar(1-Gt(.75,1,l))):An.clone(),Di=Gt(0,.12,A);l>=1&&ri.copy(o).add(de(g.hip.x-x.x,g.hip.y-x.y,0)).lerp(An,Di);for(let[Mn,U,di]of[[f,c,ze],[d,-c,si]]){let Ue=m.hands[Mn].p.clone().sub(m.hip).applyQuaternion(Ks(-c*p*ot*.7)).add(g.hip);Ue.y-=Xe,Ue.z-=Xe*.4;let Ce=ri.clone().addScaledVector(Yi,U*.095).addScaledVector(ut(g.cq,0,1,0),U===c?.02:-.02);if(i.held)Ce.copy(ri).addScaledVector(Yi,U*.12).lerp(at(g.cq,U*.12,.34,.36),Gt(.03,.4,A));else{let gt=at(g.cq,U*.1,U===c?.88:.8,U===c?.2:.3);gt.y=ti(U===c?.1:.13,gt.y),Ce.lerp(gt,tt)}Ce.y=ti(.105,Ce.y),g.hands[Mn]={p:Ue.lerp(Ce,di).addScaledVector(ut(g.cq,-U*.25*(U===c?0:1),.25,1),.24*$n(qs*di)),pole:de(U*.6,-.6,-.35).lerp(ut(g.cq,U*.55,-.2,-.75),ze)}}return g.look=l<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(de(g.hip.x,1,e+8),Gt(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*tt:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function uS(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,c=Iu({...i,hop:1,crouch:.1}),l=Gt(.15,1,a),A=ti(.14,Vi(2.6,r.y)),u=ti(-.9,Vi(.9,r.x-t)),h=fp(u)||1,f=1-Gt(.35,.95,A),d=Gt(1.45,2,A),g={feet:{},hands:{}},m=ti(0,r.z-e-.5)*.85*l,p=i.held?0:Gt(.35,.9,n-s),y=Gt(.05,.8,a)*u*.72,x=d*ti(0,A-1.86)*$n(qs*fi((n-s*.45)/(s*1.1+.12))),w=$n(qs*fi(a/.55))*.07*d;g.hip=de(c.hip.x+y,Be(Be(c.hip.y,.88,d*l),.47,f*l)-w+x,c.hip.z+.08*f*l+.06*d*l+m);let E=-u*.22*l;g.pq=Ks(E*.6).multiply(ei(Be(Be(.42,.12,d*l),.55,f*l))),g.cq=Ks(E).multiply(ei(Be(Be(.52,-.05,d*l),1.02,f*l)));for(let[S,v]of[["L",1],["R",-1]]){let M=v===h,L=M?Gt(.02,.34,a):Gt(.34,.72,a),R=$n(qs*fi(M?a/.34:(a-.34)/.38))*.05,I=f*l*(M?0:1),N=Be(.34,.15,l)+.9*I+.8*d*fi(x*6),O=d*fi(x*5)*(M?1:0);g.feet[S]={p:de(t+v*Be(.31,.23,l)+y*L,rl+$n(Vi(N,1.3))*.13+R+x+.22*O,e-.34*I+.08*O+m),q:qo(v*.24).multiply(ei(N)),heel:N,pole:de(v*Be(.32,.5,f*l),-.6*I,1),free:fi(x*6)*.8,toe:.6};let C=(...G)=>de(...G).applyQuaternion(g.cq).add(g.hip),V=g.hip.clone().add(de(v*.31,.02,.5)),W=de(r.x+v*(i.held?.12:.1),A,r.z-.02);W.y=ti(.11,W.y),i.held&&W.lerp(C(v*.12,.34,.36),Gt(.03,.35,n-s)),g.hands[S]={p:c.hands[S].p.clone().add(de(y,0,0)).lerp(W,l).lerp(V,p),pole:de(v*Be(.7,.45,d),-.65,-.25)}}return g.look=i.held?de(g.hip.x,1,e+8):i.ball?de(i.ball.x,i.ball.y,ti(i.ball.z,e+1.1)):r.clone(),g}function Ru(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:Be(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=up(i.feet[s],t.feet[s],e);return n}function fS(i,t,e){let n=fp(t.go?.G.x-t.x)||1,s=i.hip,r=Be(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:de(r-n*.12,.45,o),pq:Ks(-n*.42).multiply(ei(.62)),cq:Ks(-n*.34).multiply(ei(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let A=l===n;a.hands[c]={p:de(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:de(l*.6,.2,-.4)},a.feet[c]=A?{p:de(r-n*.1,rl+.1,o-.42),q:ei(1.2),heel:1.2,pole:de(n*.4,-.5,1),free:0}:{p:de(r-n*.42,rl,o+.02),q:qo(-n*.3).multiply(ei(.1)),heel:.1,pole:de(-n*.5,.2,1),free:0}}return Ru(Ru(i,a,Gt(0,.52,e)),Iu({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Gt(.44,1,e))}function hv(i,t){let e=t.q===void 0?0:t.q<0?fi((t.q+.3)/.3):1,n={...t,hop:e},s=Iu(n);if(t.go&&t.go.t>0){let a={...t,...t.go},c=hp(a.G.x-t.x),l=t.go.dive??c>(a.G.y<.6?.55:.72)?hS(a):uS(a);s=Ru(s,l,Gt(0,.07,a.t)),t.up>0&&(s=fS(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Gt(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=Ru(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,c]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(de(1,0,0).applyQuaternion(s.cq),c*.1),t.grab.w);AS(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(de(0,0,.05).applyQuaternion(s.cq))}var{ss:te,mix:es,angle:uv}=tl,{sin:Ko,cos:fv,max:fs,min:ns,PI:Sr,exp:dS,atan2:pS}=Math,Qi={scene:null},dv=new k(0,1,0),ol=class{constructor(t){this.pl=new il(t),Qi.scene.add(this.pl.group),this.pose=ui(),this.t=ui(),this.b=ui(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=fv(t.yaw),a=Ko(t.yaw),c=t.vx*a+t.vz*o,l=t.vx*o-t.vz*a,A=fs(r,.01);t.ph=(t.ph+Kd(r)*e*(r>.15?1:0))%1;let u=null,h=0,f=te(.25,1.1,r),d=t.gk?1:Qi.sim&&Qi.sim.ball.owner&&Qi.sim.ball.owner.team!==t.team?.35:.08;xn(n,this.time,t.id,d*(t.gk?.9:.8)),f>0&&(qd(this.b,r,l/A,c/A,t.ph,{low:t.gk?.8:0}),Ys(n,n,this.b,f)),n[T.croll]-=t.lean*.2*f,n[T.proll]-=t.lean*.13*f,n[T.px]+=t.lean*.05*f;let g=30;if(!s&&Qi.sim){let x=Qi.sim.ball,w=uv(t.yaw,pS(x.x-t.x,x.z-t.z));n[T.hyaw]+=fs(-1,ns(1,w))*.7,x.owner===t&&(n[T.hpitch]+=.16*f)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let x=hs[s.style],w=Oo[s.style],E=s.t<x?(s.t-x)*1.25:s.t-x,S=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=av({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=Qi.sim.spot(t,s));let v=this.K,M=ov(v,E,this.b),L=M[0]-v.s*v.W.side,R=M[1]+v.W.fwd-.02,I=fv(S),N=Ko(S);if(lv(v,this.b,E),s.rise>.06){let O=te(-.2,-.01,E)*(1-te(.05,.32,E)),C=v.s>0?T.R:T.L,V=this.b;V[C+1]+=ns(.8,s.rise)*O,V[T.croll]+=(v.s>0?1:-1)*.42*ns(1,s.rise/.6)*O,V[T.proll]+=(v.s>0?1:-1)*.3*ns(1,s.rise/.6)*O,V[T.cpitch]-=.16*O,V[C+6]+=.35*O}h=te(0,ns(.1,x*.55),s.t)*(1-te(w-.24,w,s.t)),Ys(n,n,this.b,h),u=[this.hit[0]+I*L+N*R,this.hit[1]-N*L+I*R,S+M[2]],g=90;break}case"header":{let x=s.C,w=s.t,E=te(x*.3,x,w)*(1-te(x+.04,x+.34,w)),S=te(x*.25,x*.8,w)*(1-te(x*.86,x*1.12,w)),v=te(x*.84,x*1.1,w)*(1-te(x+.12,x+.42,w)),M=te(0,x*.22,w)*(1-te(x*.28,x*.55,w))+te(x+.28,x+.36,w)*(1-te(x+.38,s.len,w)),L=fs(0,s.lift),R=ns(1,L/.25);h=te(0,.08,w)*(1-te(s.len-.14,s.len,w));let I=this.b;xn(I,this.time,t.id,.1),I[T.ry]=L*E,I[T.py]-=.13*M*(.4+.6*R)+fs(0,-s.lift)*E,I[T.cpitch]+=-.42*S+.62*v,I[T.ppitch]+=.16*S-.18*v,I[T.hpitch]+=-.34*S+.34*v,I[T.pz]+=-.05*S+.05*v;let N=E*R;I[T.L+2]+=-.3*N*(1-.5*v),I[T.R+2]+=-.14*N+.26*v*R,I[T.L+1]+=.2*N,I[T.R+1]+=.1*N,I[T.L+3]=1.05*N,I[T.R+3]=.75*N;for(let[O,C]of[[T.AL,1],[T.AR,-1]])I[O]=es(I[O],.95-1.5*v,fs(S,v)*.9),I[O+1]=es(I[O+1],.95,fs(E,S)*.9),I[O+3]=es(I[O+3],1.25,fs(E,S));Ys(n,n,I,h),g=70;break}case"hop":{let x=s.t>0?Ko(Sr*ns(1,s.t/s.len)):0;xn(n,this.time,t.id,.05),n[T.ry]=.3*x,n[T.L+3]=n[T.R+3]=.8*x,n[T.AL]=n[T.AR]=.75,n[T.AL+1]=n[T.AR+1]=-.12,n[T.AL+3]=n[T.AR+3]=1.1,n[T.hpitch]-=.12*x,g=45;break}case"fall":{let x=s.t,w=te(.04,.36,x),E=te(s.len-.52,s.len-.06,x),S=w*(1-E),v=te(.05,.24,x)*(1-te(.55,.9,x));xn(n,this.time,t.id,0),n[T.rpitch]=1.42*S,n[T.ry]=.14*S+.1*Ko(Sr*ns(1,x/.36)),n[T.rroll]=s.side*.55*te(.4,.75,x)*(1-E),n[T.AL]=es(n[T.AL],2.1,fs(v,S*.6)),n[T.AR]=es(n[T.AR],2.2,fs(v,S*.6)),n[T.AL+1]=es(n[T.AL+1],.55,S),n[T.AR+1]=es(n[T.AR+1],.45,S),n[T.AL+3]=n[T.AR+3]=es(.5,.9,S),n[T.L+2]-=.16*S,n[T.R+2]+=.1*S,n[T.L+1]+=.1*S,n[T.R+1]+=.05*S,n[T.L+3]=.9*S,n[T.R+3]=.7*S,n[T.hpitch]=-.45*S,n[T.py]-=.16*Ko(Sr*E),g=40;break}case"throwin":{let x=s.wait?0:s.t,w=s.C||.3,E=s.wait?0:te(0,w*.6,x)*(1-te(w*.66,w,x)),S=s.wait?0:te(w*.66,w+.06,x)*(1-te(w+.2,s.len||.72,x)),v=te(0,.2,this.hands=ns(1,(this.hands||0)+e))*(s.wait?1:1-te(w+.15,s.len,x));xn(n,this.time,t.id,.05),n[T.hold]=v,n[T.hx]=0,n[T.hy]=s.h[0],n[T.hz]=s.h[1],n[T.spread]=.105,n[T.cpitch]+=-.36*E+.5*S,n[T.ppitch]+=.14*E-.1*S,n[T.hpitch]+=.2*E-.25*S,n[T.L+2]+=.2,n[T.R+2]-=.2,n[T.R+3]+=.55*fs(E,S),n[T.R+1]+=.05*fs(E,S),g=60;break}case"claim":{let x=s.C,w=s.t,E=te(x*.25,x,w)*(1-te(x+.06,x+.36,w)),S=te(x*.15,x*.85,w)*(1-te(s.len-.2,s.len,w)),v=te(0,x*.2,w)*(1-te(x*.25,x*.5,w));xn(n,this.time,t.id,.35*(1-S)),n[T.ry]=s.lift*E,n[T.py]-=.12*v,n[T.hold]=S,n[T.hx]=0,n[T.hy]=es(1.25,s.by-s.lift*E,S),n[T.hz]=.24,n[T.spread]=.1,n[T.hpitch]=-.35*S,n[T.L+2]+=.2*E,n[T.L+1]+=.3*E,n[T.L+3]=.3*E,g=60;break}case"trap":du(n,{foot:-1,bx:-.05,bz:.34},.15),n[T.hpitch]+=.18,g=40;break;case"head":{let x=ns(1,s.t/s.len),w=Math.sin(Sr*x);n[T.py]+=.34*w,n[T.cpitch]+=(x<.42?-.34*te(0,.4,x):-.34+.95*te(.42,.58,x))*(1-te(.75,1,x)),n[T.AL]+=.9*w,n[T.AR]+=.9*w,g=50;break}case"poke":du(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":Ys(n,n,tp(this.b,s,s.t),1),g=40;break;case"stumble":ep(n,s.t);break;case"dive":Zd(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":jd(n,te(0,.12,s.t));break;case"throw":Ys(n,n,$d(this.b,s.t),te(0,.08,s.t)),g=45;break;case"step":np(n,s.t,s.side),g=50;break;case"spin":n[T.cpitch]+=.12,n[T.py]-=.05,n[T.AL+1]+=.6,n[T.AR+1]+=.6;break;case"look":n[T.hyaw]+=1.05*Ko(s.t/s.len*Sr*2),n[T.cyaw!==void 0?T.cyaw:T.hyaw]+=.12*Ko(s.t/s.len*Sr*2);break;case"call":{let x=te(0,.18,s.t)*(1-te(s.len-.2,s.len,s.t));n[T.AR]=es(n[T.AR],2.7,x),n[T.AR+3]=es(n[T.AR+3],.25,x),g=45;break}case"cheer":ip(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}Ys(this.pose,this.pose,n,1-dS(-e*g));let m=this.pl.mat.userData.u,p=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;m.smile.value+=(p-m.smile.value)*ns(1,e*8),m.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-m.brow.value)*ns(1,e*10),this.pl.face(0,e);let y=this.at;y[0]=t.x,y[1]=t.z,y[2]=t.yaw,u&&(y[0]=es(t.x,u[0],h),y[1]=es(t.z,u[1],h),y[2]=t.yaw+uv(t.yaw,u[2])*h),this.pl.set(this.pose,y[0],y[1],y[2]),t.gk&&this.save(t,e)}save(t,e){let n=Qi.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,c=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=fs(0,ns(1,this.kw+e*(o?13:-7))),o){let l=t.team?-1:1,A=-l*Q,u=(x,w,E)=>new k(x*l*c,w*c,(E-A)*l*c),h=Qi.sim.ball,f={x:(s?s.x0:t.x)*l*c,z:((s?s.z0:t.z)-A)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:u(h.x,h.y,h.z)};if(s){let x=u(...s.G);f.go={t:s.t,D:s.D,G:x},s.saved&&Qi.sim.ball.shot&&(f.grab={p:f.ball.clone().setZ(x.z),w:te(s.D-.1,s.D,s.t)*(1-te(s.D+.02,s.D+.12,s.t))}),f.up=te(1.02,1.72,s.t),f.upX=t.x*l*c,f.upZ=f.z}let d=a.map(x=>[x.position.clone(),x.quaternion.clone()]),g=this.pl.group,m=this.pl.tilt;g.updateMatrix(),m.updateMatrix();let p=new Wt().makeRotationY(t.team?Sr:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(m.matrix),y=new ln().setFromAxisAngle(dv,-(t.team?Sr:0)).multiply(g.quaternion).multiply(m.quaternion);hv(this.H,f),this.solved=a.map(x=>[x.position.clone(),x.quaternion.clone()]),this.frame=[0,A,t.team?Sr:0],this.mixBones(d,p,y)}else if(this.kw>0&&this.solved){let l=a.map(m=>[m.position.clone(),m.quaternion.clone()]),A=this.pl.group,u=this.pl.tilt;A.updateMatrix(),u.updateMatrix();let[h,f,d]=this.frame,g=new Wt().makeRotationY(d).setPosition(h,0,f).invert().multiply(A.matrix).multiply(u.matrix);this.mixBones(l,g,new ln().setFromAxisAngle(dv,-d).multiply(A.quaternion).multiply(u.quaternion))}}mixBones(t,e,n){let s=te(0,1,this.kw),[r,o,a]=this.frame,c=this.pl.group;c.position.set(r,0,o),c.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,A)=>{let u=t[A][1].premultiply(n);l.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/c.scale.x)).lerp(this.solved[A][0],s),l.quaternion.copy(u).slerp(this.solved[A][1],s)})}dispose(){Qi.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var wp={};yf(wp,{BARS:()=>gp,BPM:()=>vv,crowd:()=>zu,music:()=>ll,note:()=>gS,pause:()=>vp,renderTune:()=>xv,setMusic:()=>Uu,setSound:()=>Fu,sfx:()=>xp,unlock:()=>Lu});var Ne=null,no,al,Jo,pv=!0,Du,Oc,pp,mv,gv=!0,mp="menu";var Zo=()=>Ne.currentTime;function Lu(){if(!Ne){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Ne=new i}catch{return}no=Ne.createGain(),no.gain.value=pv?.8:0;let t=Ne.createDynamicsCompressor();no.connect(t),t.connect(Ne.destination),Du=Ne.createBuffer(1,Ne.sampleRate*3,Ne.sampleRate);let e=Du.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=Ne.createBufferSource();s.buffer=Du,s.loop=!0,Jo=Ne.createBiquadFilter(),Jo.type="bandpass",Jo.frequency.value=620,Jo.Q.value=.6,al=Ne.createGain(),al.gain.value=.05,s.connect(Jo),Jo.connect(al),al.connect(no),s.start(),Oc=Ne.createGain(),Oc.gain.value=0,Oc.connect(t),mS()}Ne.state==="suspended"&&Ne.resume().catch(()=>{})}function Fu(i){pv=i,no&&no.gain.setTargetAtTime(i?.8:0,Zo(),.03)}function vp(i){Ne&&(i?Ne.suspend():Ne.resume()).catch(()=>{})}function zu(i){al&&(al.gain.setTargetAtTime(.035+i*.26,Zo(),.25),Jo.frequency.setTargetAtTime(560+i*500,Zo(),.3))}function Qn(i,t,e,n=1,s="bandpass",r,o=0){if(!Ne)return;let a=Ne.createBufferSource(),c=Ne.createBiquadFilter(),l=Ne.createGain(),A=Zo()+o;a.buffer=Du,c.type=s,c.frequency.setValueAtTime(e,A),r&&c.frequency.exponentialRampToValueAtTime(r,A+i),c.Q.value=n,l.gain.setValueAtTime(0,A),l.gain.linearRampToValueAtTime(t,A+.004),l.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(c),c.connect(l),l.connect(no),a.start(A,Math.random()*2),a.stop(A+i+.02)}function yn(i,t,e,n="sine",s,r=0){if(!Ne)return;let o=Ne.createOscillator(),a=Ne.createGain(),c=Zo()+r;o.type=n,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(e,c+.005),a.gain.exponentialRampToValueAtTime(8e-4,c+t),o.connect(a),a.connect(no),o.start(c),o.stop(c+t+.02)}var xp={step(i){Qn(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)Qn(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){[[392,0],[392,.29],[523,.58],[440,.87],[392,1.16]].forEach(([i,t])=>{for(let e of[.99,1,1.012])yn(i*.5*e,.27,.05,"sawtooth",i*.5*e*.985,t);Qn(.24,.1,i*1.6,2,"bandpass",i*1.5,t)})},call(){yn(610,.09,.1,"triangle",760),yn(760,.12,.1,"triangle",700,.09)},kick(i=.7){yn(150,.13,.75*i+.2,"sine",48),Qn(.06,.5*i+.15,1900,.8)},pass(){yn(170,.08,.4,"sine",70),Qn(.04,.25,1500)},tap(){yn(190,.05,.13,"sine",110)},bounce(i=4){yn(125,.09,Math.min(.4,i*.06),"sine",60),Qn(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);yn(92,.16,t,"triangle",58),Qn(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);Qn(.5,t,3600,3),Qn(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){yn(830,.7,.4,"triangle"),yn(1370,.5,.22),Qn(.05,.5,2500)},net(){Qn(.42,.5,2600,.7,"bandpass",900)},save(){Qn(.1,.6,700,.8),yn(210,.1,.4,"sine",90)},tackle(){Qn(.22,.32,1200,.6,"bandpass",500)},skill(){Qn(.18,.2,1800,1.2,"bandpass",4200)},dive(){Qn(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)yn(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),yn(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){Qn(2.8,.75,760,.5,"bandpass",620),Qn(2.2,.35,1500,.7,"bandpass",1100,.1),[523,659,784,1047].forEach((i,t)=>yn(i,.3,.2,"triangle",i,.09*t))},ooh(){Qn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>yn(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>yn(i,.35,.16,"triangle",i,.18*t))},ui(){yn(620,.06,.16,"triangle",900)},tick(){yn(1100,.05,.14,"square")}},vv=104,gp=8;async function xv(i=32e3){let t=60/vv,e=t*4*gp,n=window.OfflineAudioContext||window.webkitOfflineAudioContext,s=[],r=o=>440*2**((o-69)/12);for(let o=0;o<2;o++){let c=new n(1,Math.ceil((e+1.2)*i),i),l=c.createGain();l.connect(c.destination);let A=c.createBuffer(1,i,i),u=A.getChannelData(0),h=9;for(let C=0;C<u.length;C++)h=h*16807%2147483647,u[C]=h/10737418235e-1-1;let f=(C,V,W,G)=>{let tt=c.createGain();return tt.gain.setValueAtTime(0,C),tt.gain.linearRampToValueAtTime(G,C+V),tt.gain.exponentialRampToValueAtTime(6e-4,C+V+W),tt.connect(l),tt},d=(C,V,W,G,tt,B=.7)=>{let H=c.createBufferSource();H.buffer=A,H.loop=!0;let Y=c.createBiquadFilter();Y.type=tt,Y.frequency.value=G,Y.Q.value=B,H.connect(Y),Y.connect(f(C,.002,V,W)),H.start(C,C*7.3%1),H.stop(C+V+.05)},g=(C,V,W,G,tt,B={})=>{let H=c.createOscillator();H.type=tt,H.frequency.setValueAtTime(B.from||V,C),B.from&&H.frequency.exponentialRampToValueAtTime(V,C+(B.glide||.04)),H.detune.value=B.det||0;let Y=H;if(B.lp){let ot=c.createBiquadFilter();ot.type="lowpass",ot.frequency.setValueAtTime(B.lp,C),ot.frequency.exponentialRampToValueAtTime(B.lp2||B.lp*.4,C+W),ot.Q.value=B.q||2,H.connect(ot),Y=ot}Y.connect(f(C,B.a||.006,W,G)),H.start(C),H.stop(C+W+.1)},m=t/4,p=C=>C*m+(C%2?m*.16:0),y=[45,41,48,43],x=[[60,64,67,69],[60,64,65,69],[60,64,67,72],[59,62,67,71]],w=[[0,76],[3,79],[6,81],[8,79],[11,76],[14,74]],E=[[0,72],[3,76],[6,77],[8,76],[10,72],[12,69]],S=[[0,79],[3,79],[6,76],[8,72],[11,74],[14,76]],v=[[0,74],[3,71],[6,74],[8,79],[10,78],[12,79]];for(let C=0;C<gp;C++){let V=C*t*4,W=C%4;if(o===0){for(let G of C%2?[0,3,7,10]:[0,6,10])g(V+p(G),46,.24,.95,"sine",{from:165,glide:.07}),d(V+p(G),.02,.22,3200,"highpass");for(let G of[4,12])d(V+p(G),.15,.5,1900,"bandpass",.6),d(V+p(G)+.012,.1,.34,1300,"bandpass",.9),g(V+p(G),185,.09,.32,"triangle",{from:290});if(C===7)for(let G of[13,14,15])d(V+p(G),.08,.22+.08*(G-13),1700,"bandpass",.7);for(let G=0;G<16;G++)(G%2===0||C%4===3&&G>10)&&d(V+p(G),G%8===6?.16:.035,G%4===2?.17:.1,8200,"highpass");for(let G=1;G<16;G+=2)d(V+p(G),.03,.055,5200,"bandpass",2);for(let[G,tt,B]of[[0,.26,0],[3,.13,0],[6,.2,12],[8,.16,0],[10,.16,7],[14,.14,W===3?-1:3]]){let H=r(y[W]-12+B);g(V+p(G),H,tt+.08,.5,"sine"),g(V+p(G),H*2,tt,.15,"sawtooth",{lp:900,lp2:220,q:5})}}else{for(let tt of[2,5,10,13])x[W].forEach((B,H)=>{g(V+p(tt),r(B),.15,.055,"sawtooth",{lp:2600,lp2:700,det:H%2?7:-7}),g(V+p(tt),r(B),.11,.045,"square",{lp:1800,lp2:600})});let G=[w,E,S,v][W];if(C<4||C%2===0||C===7)for(let[tt,B]of G)g(V+p(tt),r(B),.24,.15,"triangle"),g(V+p(tt),r(B),.16,.05,"square",{lp:3e3,lp2:900}),g(V+p(tt)+m*3,r(B),.16,.035,"triangle");if(C>=4)for(let tt of[0,4,8,12])g(V+p(tt),r(x[W][tt/4%4]+12),.3,.05,"sine")}}let M=await c.startRendering(),L=Math.round(e*i),R=M.getChannelData(0),I=new Float32Array(L);for(let C=0;C<R.length;C++)I[C%L]+=R[C];let N=0;for(let C of I)N=Math.max(N,Math.abs(C));let O=.89/N;for(let C=0;C<L;C++)I[C]=I[C]*O;s.push(I)}return{rate:i,parts:s}}var dp=!1;async function mS(){if(!dp){dp=!0;try{let i=await xv(),t=Zo()+.08,e=n=>{let s=Ne.createBuffer(1,n.length,i.rate);s.copyToChannel(n,0);let r=Ne.createBufferSource();r.buffer=s,r.loop=!0;let o=Ne.createGain();return o.gain.value=0,r.connect(o),o.connect(Oc),r.start(t),o};pp=e(i.parts[0]),mv=e(i.parts[1]),yp()}catch{dp=!1}}}function yp(){if(!pp)return;let i={menu:[.3,.3],play:[.21,.1],hot:[.3,.22],goal:[.3,.32],end:[.24,.26]}[mp]||[.2,.1],t=Zo();Oc.gain.setTargetAtTime(gv?1:0,t,.08),pp.gain.setTargetAtTime(i[0],t,.35),mv.gain.setTargetAtTime(i[1],t,.35)}function ll(i){i!==mp&&(mp=i,yp())}function Uu(i){gv=i,yp()}var gS=i=>{let t=[392,494,587,784][i];yn(t,.32,.22,"triangle",t,0),yn(t*2,.2,.06,"sine",t*2,0)};var We=wt+yu,Ke=Q+wu,jo=[{id:"park",name:"Lakeside Ground",top:"#3f6fd1",mid:"#f2a66b",low:"#ffd9a0",key:"#ffe2b8",kp:2.7,sun:[-9,9,-8],hemi:["#cfe0ff","#5b7a48",.95],env:.75,grass:["#4c9a3c","#5aab47"],tiers:1,roof:0,ex:1.02,fog:"#e8b68e",seat:"#31508f"},{id:"city",name:"City Stadium",top:"#060a22",mid:"#101a48",low:"#24336f",key:"#f3f6ff",kp:2.9,sun:[7,14,-8],hemi:["#9fb4ff","#2c4a34",.72],env:.55,grass:["#2f8a3e","#3b9b49"],tiers:2,roof:1,ex:1.08,fog:"#182350",seat:"#24306e",night:1},{id:"winter",name:"Northern Arena",top:"#7fa3c9",mid:"#c3d6e8",low:"#f0f5fa",key:"#fff8ee",kp:2.3,sun:[8,12,-6],hemi:["#eaf3ff","#8fa3b0",1.15],env:.85,grass:["#3f8f55","#4b9d61"],tiers:2,roof:1,ex:1,fog:"#d6e4f0",seat:"#7a2331",snow:1}];function vS(i){let t=Math.min(44,Math.floor(2040/(Ke*2+3))),e=(We*2+3)*t,n=(Ke*2+3)*t,s=Wo(e,n,r=>{r.save(),r.translate(e/2,n/2),r.scale(t,t);for(let a=0;a<18;a++)r.fillStyle=i.grass[a%2],r.fillRect(-We-2,-Ke+a*Ke/9,We*2+4,Ke/9+.02);r.fillStyle=i.grass[1],r.fillRect(-We-2,-Ke-2,We*2+4,2),r.fillRect(-We-2,Ke,We*2+4,2);let o=Fc(9);for(let a=0;a<5200;a++)r.fillStyle=o()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-We-1.5+o()*(We*2+3),-Ke-1.5+o()*(Ke*2+3),.03,.1+o()*.1);if(i.snow)for(let a=0;a<500;a++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((o()<.5?-1:1)*(We-.1+o()*1.4),-Ke+o()*Ke*2,.1+o()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-wt,-Q,wt*2,Q*2),r.beginPath(),r.moveTo(-wt,0),r.lineTo(wt,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let a of[-1,1]){let c=(A,u)=>r.strokeRect(-A,a>0?Q-u:-Q,A*2,u);c(...Qo),c(...zg),r.beginPath(),r.arc(0,a*(Q-rp),.12,0,7),r.fill(),r.beginPath();let l=a>0?-Math.PI/2:Math.PI/2;r.arc(0,a*(Q-Qo[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let A of[-1,1]){r.beginPath();let u=Math.atan2(-a,-A);r.arc(A*wt,a*Q,.7,u-Math.PI/4,u+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function xS(i,t){let e=Fc(21),n=Wo(1024,512,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);let a=8,c=26;for(let l=0;l<a;l++)for(let A=-1;A<r/c+1;A++){let u=A*c+l%2*13,h=l*o/a;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(u,h+54,c,10),e()<.1)continue;let f=e()<.42?i[e()*i.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][e()*8|0],d=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][e()*5|0],g=e()<.24;s.fillStyle=f,s.beginPath(),s.roundRect(u+4,h+27+(g?-3:0),18,36,7),s.fill(),s.strokeStyle=g?d:f,s.lineWidth=5,s.lineCap="round",s.beginPath(),g&&(s.moveTo(u+6,h+32),s.lineTo(u+2,h+12),s.moveTo(u+20,h+32),s.lineTo(u+24,h+12)),s.stroke(),s.fillStyle=d,s.beginPath(),s.arc(u+13,h+19+(g?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][e()*5|0],s.beginPath(),s.arc(u+13,h+16.5+(g?-3:0),7.6,Math.PI,0),s.fill()}});return n.wrapS=n.wrapT=kr,n.anisotropy=4,n}function yv(i,t,e){let n=jo[t]||jo[0],s={time:{value:0},hype:{value:.1}},r=B=>new Gs(B),o=[],a=B=>(i.add(B),o.push(B),B),c=(B,H,Y={})=>{let ot=new Ee(B,H);return ot.receiveShadow=Y.rs!==!1,ot.castShadow=!!Y.cs,a(ot)};i.fog=new Eo(n.fog,55,170),a(new Ee(new Os(150,32,20),new qe({side:vn,depthWrite:!1,fog:!1,uniforms:{a:{value:new bt(n.top)},b:{value:new bt(n.mid)},c:{value:new bt(n.low)},n:{value:n.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:vS(n),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new Zn(We*2+3,Ke*2+3).rotateX(-Math.PI/2),l),c(new Zn(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:n.snow?"#93a5b8":"#39424f",roughness:1}));let A=Yg({add:a},c),u=Qg(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),h=B=>r({map:B,roughness:.42,emissive:"#ffffff",emissiveMap:B,emissiveIntensity:n.night?.4:.16}),f=[],d=(B,H,Y,ot,Et)=>{let Z=u.clone();Z.repeat.set(Et,1),Z.needsUpdate=!0;let at=c(new Zn(B,Ho),h(Z));at.position.set(H,Ho/2,Y),at.rotation.y=ot;let ut=c(new Ai(B,.07,.14),r({color:"#f4f7fb",roughness:.4}));return ut.position.set(H,Ho+.02,Y),ut.rotation.y=ot,[at,ut]};d(Ke*2,We,0,-Math.PI/2,1.7),d(Ke*2,-We,0,Math.PI/2,1.7);for(let B of[1,-1]){let H=d(We*2,0,B*Ke,B>0?Math.PI:0,1.15);B<0&&f.push(...H)}{let B=[],H=[];for(let Y of[-1,1])for(let ot of[-1,1]){let Et=new Ji(.018,.018,1.05,6);Et.translate(Y*wt,.525,ot*Q),B.push(Et);let Z=new Zn(.34,.24);Z.translate(.17,.92,0),Z.rotateY(ot>0?.5:-.5),Z.translate(Y*wt,0,ot*Q),H.push(Z)}c(bi(B),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(bi(H),r({color:"#ffd23f",roughness:.8,side:Nn}),{cs:!0})}let g=xS(e.colors,n.seat),m=new Io({map:g,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:n.night?.1:.04});m.onBeforeCompile=B=>{B.uniforms.uT=s.time,B.uniforms.uH=s.hype,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],y=[],x=[],w=[],E=(B,H,Y,ot,Et,Z,at)=>{let ut=at*.92,Bt=at*.62,_t=[];for(let zt=0;zt<at;zt++){let ce=new Zn(B,1.12,Math.ceil(B/3),1),we=ce.attributes.uv,re=(at-1-zt)%8/8;for(let ze=0;ze<we.count;ze++)we.setXY(ze,we.getX(ze)*B/21+zt*.137,re+we.getY(ze)/8);ce.translate(0,Et+zt*.62+.4,-Z-zt*.92-.3),ce.rotateY(ot),ce.translate(H,0,Y),y.push(ce);let rn=new Ai(B,.12,.92);rn.translate(0,Et+zt*.62-.08,-Z-zt*.92-.4),rn.rotateY(ot),rn.translate(H,0,Y),p.push(rn)}let Kt=new Ai(B,1.15,.25);Kt.translate(0,Et-.45,-Z+.05),Kt.rotateY(ot),Kt.translate(H,0,Y),p.push(Kt);let He=new Ai(B,Bt+Et+1.4,.3);return He.translate(0,(Bt+Et+1.4)/2-.5,-Z-ut-.2),He.rotateY(ot),He.translate(H,0,Y),p.push(He),[Z+ut,Et+Bt]};for(let[B,H,Y,ot]of[[Ke*2+9,-We-1.2,0,Math.PI/2],[Ke*2+9,We+1.2,0,-Math.PI/2],[We*2+6,0,Ke+2.4,Math.PI]]){let[Et,Z]=E(B,H,Y,ot,1.75,2,8);if(n.tiers>1&&([Et,Z]=E(B,H,Y,ot,Z+1.7,Et-1.4,9)),n.roof){let at=new Ai(B+2,.35,8.5);at.rotateX(.1),at.translate(0,Z+3.6,-Et+3.2),at.rotateY(ot),at.translate(H,0,Y),x.push(at);for(let ut=-3;ut<=3;ut++){let Bt=new Ji(.12,.12,4,6);Bt.translate(ut*B/6.6,Z+1.7,-Et-.05),Bt.rotateY(ot),Bt.translate(H,0,Y),w.push(Bt)}}}c(bi(y),m,{rs:!1}),c(bi(p),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})),x.length&&(c(bi(x),r({color:n.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(bi(w),r({color:"#8a93b5",roughness:.5,metalness:.5})));{y.length=p.length=0;let[B,H]=E(We*2+6,0,-Ke-2.4,0,1.75,2,8);n.tiers>1&&E(We*2+6,0,-Ke-2.4,0,H+1.7,B-1.4,9),f.push(c(bi(y),m,{rs:!1}),c(bi(p),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let S=Fc(5),v=[];for(let B of[-1,1])for(let H=0;H<2;H++)for(let Y=0;Y<46;Y++)S()<.9&&v.push([B*(We+1.6+H*.8),.35+H*.42,-Ke+.8+Y*1.2+(S()-.5)*.4,-B*Math.PI/2]);for(let B=0;B<2;B++)for(let H=0;H<32;H++)S()<.92&&v.push([-We+.9+H*1.12,.35+B*.42,Ke+2.5+B*.8,Math.PI]);let M=[];for(let B=0;B<2;B++){for(let Y of[-1,1]){let ot=new Ai(.8,.35+B*.42,Ke*2+2);ot.translate(Y*(We+1.6+B*.8),(.35+B*.42)/2,0),M.push(ot)}let H=new Ai(We*2+2,.35+B*.42,.8);H.translate(0,(.35+B*.42)/2,Ke+2.5+B*.8),M.push(H)}c(bi(M),r({color:n.seat,roughness:.8}));let L=a(Xg(s,240,v)),R=[],I=[];for(let[B,H]of[[We+13,Ke+10],[-We-13,Ke+10],[We+15,-4],[-We-15,-4]]){let Y=n.tiers>1?21:15,ot=new Ji(.22,.34,Y,10);ot.translate(B,Y/2,H),R.push(ot);let Et=Math.atan2(-B,-H*.5),Z=new Ai(5,2.8,.4);Z.rotateX(.4),Z.rotateY(Et),Z.translate(B,Y+1,H),R.push(Z);for(let at=0;at<6;at++)for(let ut=0;ut<3;ut++){let Bt=new Hr(.33,12);Bt.translate((at-2.5)*.8,(ut-1)*.84,.22),Bt.rotateX(.4),Bt.rotateY(Et),Bt.translate(B,Y+1,H),I.push(Bt)}if(n.night){let at=new Na(new Po({map:e.glow,blending:fr,depthWrite:!1,fog:!1}));at.position.set(B*.98,Y+1,H*.98),at.scale.setScalar(15),a(at)}}c(bi(R),r({color:"#59628a",roughness:.5,metalness:.5})),c(bi(I),new Tn({color:n.night?new bt(4.5,4.4,4.1):new bt("#f2f4f8")}),{rs:!1});let N=null;if(n.snow){let H=new De,Y=new Float32Array(700*3);for(let ot=0;ot<700;ot++)Y[ot*3]=(S()-.5)*34,Y[ot*3+1]=S()*14,Y[ot*3+2]=(S()-.5)*46;H.setAttribute("position",new he(Y,3)),N=a(new jl(H,new qe({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),N.frustumCulled=!1}let O=new Hs(n.key,n.kp);O.castShadow=!0,O.shadow.mapSize.set(2048,2048),Object.assign(O.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),O.shadow.normalBias=.03,O.shadow.bias=-4e-4,O.shadow.radius=3,a(O),a(O.target),a(new Xr(...n.hemi));let C=new Hs(n.night?"#8fb0ff":n.mid,.9);C.position.set(-8,6,14),a(C);let V=[];L.traverse(B=>{B.isInstancedMesh&&V.push([B,B.count])});let[W,G,tt]=n.sun;return{u:s,nets:A,key:O,near:f,place:n,crowdShare(B){for(let[H,Y]of V)H.count=Math.round(Y*B)},hitNet(B,H,Y,ot){let Et=A.find(Z=>Z.k===B);Et.u.hit.value.set(H,Y,B*wi),Et.u.amp.value=ot,Et.u.ht.value=0},update(B,H){s.time.value+=B;for(let Y of A)Y.u.ht.value+=B;O.position.set(H.x*.5+W,G+4,H.z+tt),O.target.position.set(H.x*.5,0,H.z),O.target.updateMatrixWorld()},dispose(){for(let B of o)i.remove(B),B.traverse&&B.traverse(H=>{H.geometry&&H.geometry.dispose();let Y=H.material;if(Y){for(let ot of["map","emissiveMap"])Y[ot]&&Y[ot]!==e.glow&&Y[ot].dispose();Y.dispose()}}),B.shadow&&B.shadow.map&&B.shadow.map.dispose()}}}var In=208;function wv(i,t){let e=new Nr,n=new Kn(16,1,.1,20),s=new Map,r=[],o=document.createElement("canvas"),a=(o.width=o.height=In,o.getContext("2d")),c=new Hs("#fff3e0",3.3),l=new Hs("#9fdcff",2.2),A=ui();c.position.set(1.6,2.8,4),l.position.set(-2.5,2.5,-2.5),e.add(c,l,new Xr("#ffffff","#8fa0d8",1.1));let u=f=>{let d=a.createRadialGradient(In/2,In*.42,8,In/2,In*.5,In*.78);d.addColorStop(0,"#ffffff"),d.addColorStop(.28,f[0]),d.addColorStop(1,f[1]),a.fillStyle=d,a.fillRect(0,0,In,In)};function h({look:f,full:d,bg:g}){e.environment=t();let m=new il(f),p=i.getPixelRatio(),y=i.domElement;xn(A,.3,1,.1),d&&(A[T.AL+1]=A[T.AR+1]=.2),m.set(A,0,0,-.42),m.mat.userData.u.smile.value=.75,m.mat.userData.u.brow.value=.08,e.add(m.group),m.group.updateMatrixWorld(!0);let x=d?.93:1.36,w=d?1.16:.5;n.fov=2*Math.atan(w/2/5)*180/Math.PI,n.position.set(0,x+.12,5),n.lookAt(0,x,0),n.updateProjectionMatrix(),u(g||["#5b8cf0","#1b2f73"]);let E=i.getClearAlpha(),S=i.getClearColor(new bt),v=i.shadowMap.enabled;return i.setRenderTarget(null),i.setViewport(0,0,In/p,In/p),i.setScissor(0,0,In/p,In/p),i.setScissorTest(!0),i.setClearColor(0,0),i.clear(),i.render(e,n),a.drawImage(y,0,y.height-In,In,In,0,0,In,In),i.setScissorTest(!1),i.setViewport(0,0,y.width/p,y.height/p),i.setClearColor(S,E),m.group.removeFromParent(),m.mat.userData.u.kit.value?.dispose(),m.mat.dispose(),m.skel.dispose(),o.toDataURL("image/webp",.86)}return{img(f,d,g={}){f=String(f).replace(/[^\w]/g,"_");let m=s.get(f);return!m&&!r.some(p=>p.key===f)&&r.push({key:f,look:d,...g}),`<img class="pic ${g.cls||""}" data-face="${f}" alt="" ${m?`src="${m}"`:""}>`},step(){let f=r.shift();if(!f||i.domElement.height<In||i.domElement.width<In)return;let d="";try{d=h(f)}catch(g){console.error(g)}s.set(f.key,d);for(let g of document.querySelectorAll(`img[data-face="${f.key}"]`))g.src=d}}}var Up={};yf(Up,{DIVS:()=>ss,FIRST:()=>oo,JUNIORS:()=>Js,KITS:()=>_n,MATES:()=>Tr,POWERS:()=>Hc,SECOND:()=>ao,SLOTS:()=>hl,STARS:()=>lo,TIERS:()=>Hu,TOP:()=>ul,clubKit:()=>Wc,clubName:()=>Er,cupEleven:()=>ta,cupFoes:()=>dl,cupMights:()=>Bp,cupPaid:()=>Rp,cupRating:()=>Ju,cupRival:()=>Ku,eleven:()=>Is,finishRound:()=>Lp,fixtures:()=>Yu,fresh:()=>Wu,gifts:()=>$o,grown:()=>co,kitAgainst:()=>Xc,lvl:()=>fl,mate:()=>Si,mights:()=>Ip,newSeason:()=>Xu,nextSeason:()=>Fp,nextStar:()=>Qc,openGift:()=>Tp,ovr:()=>Rs,place:()=>ju,rating:()=>Zu,reach:()=>Qu,rival:()=>qu,rivalMan:()=>Pp,sign:()=>zp,sound:()=>Ep,starOwned:()=>Vc,table:()=>na,teamAI:()=>Dp,upCost:()=>Vu,upgrade:()=>Sp,worth:()=>ea,xi:()=>Cp});var io=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],_p=null,Gc=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Mv=()=>"kickademy.hero."+Gc(),_v={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},so=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+Gc())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function cl(i){let t=ro(i),e=so(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in _v.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:_v[t][s])+(o>0?Math.min(2,o):0))}return n}function ku(i){let t=cl(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var ro=(i="kian")=>{let t=_p;try{t=localStorage.getItem(Mv())||_p}catch{}return io.some(e=>e.id===t)?t:i},Sv=i=>{if(io.some(t=>t.id===i)){_p=i;try{localStorage.setItem(Mv(),i),localStorage.setItem("kickademy.heroNew."+Gc(),"1")}catch{}}},Nu=i=>{let t=ro(i);return io.find(e=>e.id===t)},Tv=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],bv=()=>"kickademy.spend."+Gc(),Ou=i=>{let t=so(),e=t&&t.heroes[ro(i)];return e&&e.free>0?+e.free:0};function yS(i,t){let e=so(),n=ro(t),s=e&&e.heroes[n];if(!s||!(s.free>0)||!Tv.some(r=>r[0]===i)||!(s.skills[i]<(e.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(bv())||"[]");r.push([n,i]),localStorage.setItem(bv(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Gc(),JSON.stringify(e))}catch{return!1}return!0}function Ev(i,t){let e=so();if(!e)return"";let n=ro(i),s=e.heroes[n];if(!s||!s.skills)return"";let r=e.max||8,o=cl(i),a=Ou(i),c=e.next?Math.max(4,Math.min(100,Math.round((e.xp-e.from)/(e.next-e.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${e.next?`${e.next-e.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${Tv.map(([l,A])=>{let u=+s.skills[l]||0,h=o[l]-u;return`<div class="hg-row ${t===l?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${o[l]} of ${r+2}">${Array.from({length:r+2},(f,d)=>`<i class="${d<u?"on":d<u+h?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${l}" ${u>=r?"disabled":""} aria-label="Add a point to ${A}">${u>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-grow]");if(!t)return;let e=t.closest(".hgrow");yS(t.dataset.grow,e.dataset.first||void 0)&&(e.innerHTML=Ev(e.dataset.first||void 0,t.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var wS='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function Cv(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=wS,document.head.append(n)}let e=ro(i);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${io.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${i||""}">${Ev(i)}</div></div>`}var Rv=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],is=(i,t,e,n,s,r,o,a,c,l,A={})=>({id:i,name:t,role:e,cost:n,look:{head:s,skin:Rv[r],hair:o,hairColor:a,iris:A.iris||"#4a2c17",girl:c,freckles:A.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),Tr=[is("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),is("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),is("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),is("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),is("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),is("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),is("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),is("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),is("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),is("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),is("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),is("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])],Hu={r:{name:"Rising",c:["#39b7ff","#0b3a86"],base:30},s:{name:"Star",c:["#ffb52e","#8a2be2"],base:50},l:{name:"Legend",c:["#ffe36b","#e0246f"],base:80}},Hc={rocket:["Rocket shot","Shots fly much faster"],banana:["Banana kick","Harder, curlier shots"],sky:["Sky high","King of the headers"],radar:["Radar pass","Finds every friend"],turbo:["Turbo","Faster than everyone"],glue:["Glue feet","Very hard to tackle"],lock:["The lock","Wins the ball back"],cat:["Cat hands","Amazing saves"]},wn=(i,t,e,n,s,r,o,a,c,l,A,u,h={})=>({id:i,name:t,nick:e,role:n,tier:s,power:r,cost:0,look:{head:o,skin:a,hair:c,hairColor:l,iris:h.iris||"#4a2c17",girl:A,freckles:h.freckles,band:h.band,boots:h.boots},sk:{shot:u[0],dribble:u[1],pass:u[2],speed:u[3],save:u[4]}}),lo=[wn("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),wn("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),wn("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),wn("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),wn("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),wn("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),wn("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),wn("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),wn("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),wn("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),wn("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),wn("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),wn("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),wn("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),wn("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),wn("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),wn("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),wn("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),wn("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),wn("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];Tr.push(...lo);var Al=(i,t,e,n,s,r,o,a,c={})=>is(i,t,e,0,n,s,r,o,a,e==="Defender"?[1,2,3,3,1]:e==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),Js=[Al("jo","Jo","Defender","max",1,"short","#3a2215",0),Al("bea","Bea","Defender","zuri",3,"tail","#17100c",1),Al("ali","Ali","Defender","kian",2,"side","#17100c",0),Al("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),Al("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),Al("ben","Ben","Winger","mika",1,"mop","#7a4522",0)],hl=[["Centre back","CB",38,76],["You","YOU",50,13],["Left wing","LW",15,22],["Holding midfield","CDM",50,58],["Right wing","RW",85,22],["Centre back","CB",62,76],["Left back","LB",13,67],["Right back","RB",87,67],["Midfield","CM",28,43],["Midfield","CM",72,43],["Keeper","GK",50,92]],ul=5,fl=(i,t)=>Math.max(1,Math.min(ul,(i.lv||{})[t]||1)),co=(i,t)=>{let e=fl(i,t.id)-1;if(!e)return t;let n={};for(let s in t.sk)n[s]=s==="save"!=(t.role==="Keeper")&&s!=="pass"?t.sk[s]:Math.min(10,t.sk[s]+e*.6);return{...t,sk:n,level:e+1}},Vu=(i,t)=>{let e=fl(i,t.id);return e>=ul?0:(t.tier?Hu[t.tier].base:20)*[1,2,3,5][e-1]};function Sp(i,t){let e=Si(t),n=e&&Vu(i,e);return!n||i.coins<n||!i.own.includes(t)&&!Js.includes(e)?!1:(i.coins-=n,i.lv={...i.lv,[t]:fl(i,t)+1},!0)}var _S={Striker:[3,1,0,2],Winger:[1,2,1,3],Midfielder:[1,1,3,1],Defender:[0,1,2,3]},Rs=i=>{let t=[i.sk.shot,i.sk.dribble,i.sk.pass,i.sk.speed],e=_S[i.role],n=e?t.reduce((s,r,o)=>s+r*e[o],0)/e.reduce((s,r)=>s+r):i.sk.save*.8+i.sk.pass*.2;return Math.min(99,Math.round(35+n*6.4))},Qu=i=>{let t=so();return Math.min(20,t&&t.level?t.level:1+Math.floor((i.won||0)/3))},Vc=i=>lo.filter(t=>i.own.includes(t.id)).length,$o=i=>Math.max(0,Qu(i)-Vc(i)),Qc=i=>lo.find(t=>!i.own.includes(t.id));function Tp(i){if(!$o(i))return null;let t=Qc(i);return t?(i.own.push(t.id),t):null}var Iv={rocket:["shot",.35],banana:["shot",.25],turbo:["speed",.4],glue:["dribble",.4],radar:["pass",.35]},bS=["sam","ines","theo","ben","jo","bea","ali","eve","ty","nora"],Si=i=>Tr.find(t=>t.id===i)||Js.find(t=>t.id===i),Ep=i=>Array.isArray(i)&&i.length===10&&new Set(i).size===10&&i.every((t,e)=>{let n=Si(t);return n&&n.role==="Keeper"==(e===9)});function Cp(i){if(Ep(i.xi)&&i.xi.every(c=>i.own.includes(c)||Js.some(l=>l.id===c)))return i.xi;let[t,e,n,s]=i.squad,r=[t,e,n],o=bS.filter(c=>!r.includes(c)&&c!=="nora"),a=[...o,...Js.map(c=>c.id)];for(let c=3;c<9;c++)r.push(a.find(l=>!r.includes(l)));return r.push(s),i.xi=r,r}var Pv=()=>{let i=io.find(t=>t.id===ro());return{id:i.id,name:i.name,you:!0,look:i.look}},Gu=(i,t)=>[i[0],t,...i.slice(1)],Is=(i,t)=>{if(t){let[e,n,s,r]=t.line,o=Js;return Gu([e,n,s,o[5],o[0],o[1],o[2],o[3],o[4],r],Pv())}return Gu(Cp(i).map(e=>co(i,Si(e))),Pv())},MS=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],Pp=(i,t)=>{let e=MS[(t*5+i*3)%16];return{name:e[0],look:{head:e[1],skin:Rv[e[2]],hair:e[3],hairColor:e[4],girl:e[5]}}},SS=i=>{let t={};if(i.lv&&typeof i.lv=="object")for(let[e,n]of Object.entries(i.lv))Si(e)&&n>=1&&n<=ul&&(t[e]=Math.floor(n));return{lv:t}},ta=i=>{let t=io.find(a=>a.id===i.hero)||io[0];if(Ep(i.xi)){let a=SS(i);return Gu(i.xi.map(c=>co(a,Si(c))),{...t,you:!0})}let[e,n,s,r]=i.squad.map(Si),o=Js;return Gu([e,n,s,o[5],o[0],o[1],o[2],o[3],o[4],r],{...t,you:!0})},_n=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}],oo=["Lake","North","Maple","Storm","River","Golden","Silver","Thunder"],ao=["Foxes","Falcons","Bears","Wolves","Comets","Tigers","Rockets","United"],ss=[{name:"Lakeside League",place:0,base:.4,coins:30},{name:"City League",place:1,base:2,coins:45},{name:"Northern Premier",place:2,base:3.3,coins:60}],TS=[["Harbour Hawks","Birch Bay","Parkdale Pumas","Union Rovers","Eastside Eels","High Park Hornets","Beaches Buccaneers"],["Metro Lions","Tower City","Danforth Dragons","King Street FC","Junction Giants","Queen West Queens","Capital Sharks"],["Northern Lights","Polar Kings","Icefield FC","Summit Stars","Glacier Town","Aurora Athletic","Frostbite FC"]],Wu=()=>({v:1,name:[2,0],kit:0,number:10,squad:["sam","ines","theo","nora"],xi:null,lv:{},own:["sam","ines","theo","nora"],coins:0,rev:0,cupWeek:"",div:0,cups:[0,0,0],played:0,won:0,season:null,sound:!0,music:!0,level:1,seen:!1});function Xu(i){return i.season={div:i.div,round:0,pts:Array(8).fill(0),gd:Array(8).fill(0),last:null},i.season}function Yu(i){let t=[1,2,3,4,5,6,7],e=i%7,n=t.slice(e).concat(t.slice(0,e));return[[0,n[0]],[n[1],n[6]],[n[2],n[5]],[n[3],n[4]]]}var Er=(i,t,e=i.div)=>t?TS[e][t-1]:oo[i.name[0]]+" "+ao[i.name[1]],bp=(i,t)=>ss[i].base+(t-1)/6*1.5,Wc=(i,t,e=i.div)=>{let n=_n.length,s=i.kit,r=(t*3+e*2)%n;return(r===s||Mp(_n[r].a,_n[s].a))&&(r=(r+1)%n),(r===s||Mp(_n[r].a,_n[s].a))&&(r=(r+1)%n),_n[r]},Mp=(i,t)=>{let e=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),n=e(i),s=e(t);return Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2])<120};function qu(i,t){let e=bp(i.season.div,t),n=(s,r)=>s+(r-s)*Math.min(1,e/5);return{id:"club"+t,i:t,name:Er(i,t,i.season.div),stars:Math.max(1,Math.min(5,Math.round(e+.6))),sp:n(.76,.985),think:n(.88,.39),tackle:n(.16,.55),aim:n(.2,.63),gk:n(.36,.86),press:n(.5,1)}}var ES=[[5,4,1,1.2],[6,3,7,1.9],[1,6,5,2.6],[7,2,2,3.3],[4,1,4,4]];function dl(i,t){let e=(i&&i.foes||[]).filter(n=>n&&n.squad&&n.squad.every(Si)).slice(0,5).map(n=>({...n,real:!0,name:oo[n.a]+" "+ao[n.b]}));for(let n=0;e.length<5;n++){let s=ES[n];e.push({id:"guest-"+(n+1),a:s[0],b:s[1],kit:s[2],s:s[3],name:oo[s[0]]+" "+ao[s[1]]})}return e}var ds=(i,t,e)=>i+(t-i)*Math.max(0,Math.min(1,e));function Ku(i,t){if(!i.real){let l=i.s/5;return{id:i.id,cup:i,name:i.name,stars:Math.max(1,Math.round(i.s)),sp:ds(.78,.98,l),think:ds(.85,.4,l),tackle:ds(.18,.54,l),aim:ds(.22,.62,l),gk:ds(.4,.86,l),press:ds(.5,1,l)}}let e=ta(i).filter(l=>!l.you),n=e[9],s=e.slice(0,9),r=i.skills||{},o=l=>(s.reduce((A,u)=>A+u.sk[l],0)+(+r[l]||3))/10,a=l=>(o(l)-2.2)/4.4,c=(a("shot")+a("dribble")+a("pass")+a("speed"))/4;return{id:i.id,cup:i,name:i.name,stars:Math.max(1,Math.min(5,Math.round(1+c*4))),sp:ds(.8,.985,a("speed")),think:ds(.8,.4,a("pass")),tackle:ds(.22,.52,a("dribble")),aim:ds(.26,.62,a("shot")),gk:Math.min(.92,ds(.4,.88,(n.sk.save-2)/7)+(n.power==="cat"?.04:0)),press:ds(.6,1,c)}}var Bp=i=>ta(i).map(t=>{let e={};if(t.you)for(let n of["shot","dribble","pass","speed"])e[n]=.7*Bv(+(i.skills||{})[n]||3);else{for(let s in t.sk)e[s]=.7*Bv(t.sk[s]);let n=Iv[t.power];n&&(e[n[0]]+=n[1]*.7),e.power=t.power}return e}),Ju=i=>{let t=i.skills||{};return Math.round(ta(i).reduce((e,n)=>e+(n.you?((+t.shot||3)+(+t.dribble||3)+(+t.pass||3)+(+t.speed||3))/4:ea(n)),0)/11*10)},Xc=(i,t)=>{let e=_n.length,n=0;for(;n++<e&&(t===i.kit||Mp(_n[t].a,_n[i.kit].a));)t=(t+1)%e;return _n[t]};function Rp(i,t,e,n){let s=(t?40:12)+e*5+(n&&t?20:0);return i.coins+=s,i.played++,t&&i.won++,s}var Dv=i=>Math.max(-.15,Math.min(1,(i-3)/7)),Bv=Dv,Ip=(i,t)=>Is(i,t).map(e=>{if(e.you)return ku();let n=Object.fromEntries(Object.entries(e.sk).map(([r,o])=>[r,Dv(o)])),s=Iv[e.power];return s&&(n[s[0]]+=s[1]),n.power=e.power,n});function Dp(i,t){let e=Is(i,t).filter(a=>!a.you),n=e[9],s=e.slice(0,9),r=a=>s.reduce((c,l)=>c+l.sk[a],0)/9,o=(a,c,l)=>a+(c-a)*Math.max(0,Math.min(1,(l-2)/6));return{sp:o(.88,.99,r("speed")),think:o(.5,.32,r("pass")),tackle:o(.4,.6,r("dribble")),aim:o(.55,.85,r("shot")),gk:Math.min(.98,o(.62,.94,n.sk.save)+(n.power==="cat"?.05:0)),press:.65}}var ea=i=>i.role==="Keeper"?i.sk.save:(i.sk.shot+i.sk.dribble+i.sk.pass+i.sk.speed)/4,Zu=i=>{let t=cl();return Math.round(Is(i).reduce((e,n)=>e+(n.you?(t.shot+t.dribble+t.pass+t.speed)/4:ea(n)),0)/11*10)};function Lp(i,t,e,n=Math.random){let s=i.season,r=[];for(let[l,A]of Yu(s.round)){let u,h;if(!l)u=t,h=e;else{let f=(bp(s.div,l)-bp(s.div,A))*.5,d=g=>{let m=0;for(let p=0;p<6;p++)n()<Math.max(.05,Math.min(.6,.27+g*.1))&&m++;return m};u=d(f),h=d(-f)}s.gd[l]+=u-h,s.gd[A]+=h-u,u>h?s.pts[l]+=3:h>u?s.pts[A]+=3:(s.pts[l]++,s.pts[A]++),r.push([l,A,u,h])}s.last=r,s.round++;let o=t>e,a=(o?ss[s.div].coins:Math.round(ss[s.div].coins/3))+t*5;i.coins+=a,i.played++,o&&i.won++;let c={pay:a,won:o,end:s.round>=7};return c.end&&(c.place=na(i).findIndex(l=>l.i===0)+1,c.up=c.place<=2&&s.div<2,c.place===1&&(i.cups[s.div]++,i.coins+=100,c.cup=!0)),c}var na=i=>i.season.pts.map((t,e)=>({i:e,p:t,gd:i.season.gd[e]})).sort((t,e)=>e.p-t.p||e.gd-t.gd||t.i-e.i);function Fp(i){return na(i).findIndex(e=>e.i===0)+1<=2&&i.div<2&&i.div++,Xu(i)}function zp(i,t){let e=Si(t);return!e||i.own.includes(t)||i.coins<e.cost?!1:(i.coins-=e.cost,i.own.push(t),!0)}function ju(i,t,e){let n=t<1?0:t-1,s=Si(e),r=Cp(i);if(t===1||!s||!(i.own.includes(e)||Js.includes(s))||s.role==="Keeper"!=(n===9))return!1;let o=r.indexOf(e);o>=0&&(r[o]=r[n]),r[n]=e;let a=l=>Tr.slice(0,12).some(A=>A.id===l),c=r.filter(l=>a(l)&&Si(l).role!=="Keeper").slice(0,3);for(let l of["sam","ines","theo"])c.length<3&&!c.includes(l)&&c.push(l);return i.squad=[...c,a(r[9])?r[9]:"nora"],!0}var{ss:CS,sat:mf,mix:Xn,angle:PS}=tl,{sin:Ci,cos:po,abs:Zc,min:Xi,max:Pi,PI:Ls,hypot:Ri,atan2:tm,exp:rf}=Math,Ft=i=>document.querySelector(i),zs=location.hash.includes("test"),Xt=xp,ix=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),sx="kickademy.league."+ix,rx="kickademy.crewMatch."+(window.name||"me"),ie=null;if(location.hash.includes("crew"))try{let i=JSON.parse(localStorage.getItem(rx)||"null");i&&i.v===1&&!i.back&&i.line.length===4&&i.line.every(t=>t&&t.look)&&(ie=i)}catch{}var J=Wu();if(ie){for(let i of ie.line)Tr.push(i);J.squad=ie.line.map(i=>i.id),J.number=ie.number,J.seen=!0,J.sound=ie.sound,J.music=ie.music,J.level=1}else try{J={...J,...JSON.parse(localStorage.getItem(sx)||"{}")}}catch{}var jc=0,pn=null,em=!1,xl=!1,nm=()=>{if(!ie)try{localStorage.setItem(sx,JSON.stringify(J))}catch{}},Ti=()=>{J.rev=(J.rev||0)+1,nm(),clearTimeout(jc),jc=setTimeout($c,700)},$c=()=>{if(clearTimeout(jc),jc=0,ni&&!em&&!ie)try{ni.postMessage({type:"save",state:J,rev:J.rev})}catch{}};J.season||Xu(J);J.rev||(J.rev=J.played||0);var ni=null,Ml="";window.addEventListener("message",i=>{i.source!==parent||i.data!==(ie?"rush-connect-v1":"kickademy-connect-v1")||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(ni=i.ports[0],ni.onmessage=t=>{let e=t.data;if(e&&e.type==="points"&&typeof e.text=="string"){Ml=e.text;let n=Ft("#board");n&&(n.textContent=e.text)}else e&&typeof e=="object"&&!ie&&ox(e)},iA(F?"Match":"Menu"))});var Lv=i=>i&&typeof i=="object"&&Array.isArray(i.squad)&&i.squad.length===4&&i.squad.every(Si)&&Array.isArray(i.name)&&i.season&&Array.isArray(i.season.pts);function Fv(i){J={...Wu(),...i},nm(),Yt==="menu"&&(sa(),Sl(ss[J.season.div].place),bn())}function ox(i){if(i.type==="club"){if(i.off){em=!0,Yt==="menu"&&bn();return}let t=i.club;t&&!Lv(t.state)?(J.rev=Pi(J.rev,t.rev)+1,nm(),$c()):t&&t.rev>J.rev&&!F?Fv(t.state):(!t||t.rev<J.rev)&&$c(),pn=i.cup,BS(),Yt==="menu"&&bn()}if(i.type==="saved"&&i.state&&Lv(i.state)&&!F&&Fv(i.state),i.type==="cup"){pn=i.cup,xl=!1;let t=Ft("#cupline");t&&(t.textContent=RS()),Yt==="menu"&&bn()}if(i.type==="clubError"){if(i.of==="cup"){xl=!1;let t=Ft("#cupline");t&&(t.textContent="The cup result didn\u2019t save. Check the connection and play it again.")}i.of==="club"&&Yt==="menu"&&(xl="error",bn())}}function BS(){let i=pn&&pn.last;i&&i.me&&J.cupWeek!==pn.week&&(J.cupWeek=pn.week,J.coins+=100,Ti(),setTimeout(()=>{Yt==="menu"&&Ii('<h2 class="win">Cup winners!</h2><p>Your club won last week\u2019s Academy Cup. Here are 100 coins.</p><button class="big" data-a="shut">Thanks!</button>')},600))}var RS=()=>{let i=pn&&pn.table.find(t=>t.me);return i?`You are ${eA(i.place)} in this week\u2019s Academy Cup.`:"Saved in the Academy Cup."},iA=i=>{try{ni&&ni.postMessage({type:"where",place:i})}catch{}},im=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e","#ff3b3b"],zv="#22c7b8",Uv="#ff9d2e",ax=i=>i.hair==="tail",go=()=>ie?ie.kit:_n[J.kit],Qp=()=>{if(!ie)return ku();let i=e=>Math.max(-.15,Math.min(1,(e-3)/7)),t=ie.me;return{shot:i(t.shot),dribble:i(t.dribble),pass:i(t.pass),speed:i(t.speed),level:t.level}},Oe=null,lx=oe-1,kv=[4,9,11,6,7,5,3,2,8,14],IS=[5,10,11,6,7,4,3,2,8,16];function cx(i){let t=Is(J,ie)[i],e=i===lx,n=e?{a:zv,b:"#10142e",shorts:"#10142e",socks:zv,style:"plain"}:go(),s=kv[i]===J.number?17:kv[i];return{...t.look,...n,band:ax(t.look)?e?"#ffffff":go().b:null,boots:t.look.boots||im[(i*3+J.kit)%8],gloves:e?"#ffffff":null,sleeves:e,number:t.you?J.number:e?1:s,name:ie&&t.you?ie.you:t.name,scale:t.you?1:.98+.006*i}}function Ax(i,t){if(!i)return cx(t);let e=Oe.cup&&Oe.cup.real,n=Oe.kit,s=t===lx,r={a:Uv,b:"#10142e",shorts:"#10142e",socks:Uv,style:"plain"},o=e?ta(Oe.cup)[t]:Pp(Oe.i,t),a=o.look;return{...a,...s?r:n,band:ax(a)?n.b:null,boots:im[(t*3+Oe.i)%8],gloves:s?"#ffffff":null,sleeves:s,number:o.you?Oe.cup.number:s?1:IS[t],name:o.name,scale:1+.005*(t%3)}}var sm=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Wp="kickademy.league.run",Aa="kickademy.league.quality",tr=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{return null}},Br=sm?[{pr:1.6,sh:1536},{pr:1.35,sh:1536},{pr:1.15,sh:1024},{pr:.95,sh:1024},{pr:.75,sh:512}]:[{pr:1.75,bloom:1,sh:2048},{pr:1.35,bloom:1,sh:2048},{pr:1.2,sh:2048},{pr:.95,sh:1024},{pr:.75,sh:1024}],Nv=(()=>{let i=tr(Wp);tr(Wp,null);try{if(parent!==window){let t=parent.__leagueSeen;if(parent.__leagueSeen=1,t)return null}}catch{}return i})(),sn=zs?0:Math.max(+tr(Aa)||0,+tr(Aa+".floor")||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?sm?1:2:0);Nv!==null&&!zs&&(sn=Math.min(4,Math.max(sn,+Nv||0)+2),tr(Aa,String(sn)),tr(Aa+".floor",String(sn)));var hx=Ft("#c"),vs=new eu({canvas:hx,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:zs});vs.toneMapping=zo;vs.toneMappingExposure=1;vs.shadowMap.enabled=!0;vs.shadowMap.type=Lo;var Wn=new Nr;Wn.fog=new Eo("#8a4f78",45,140);var nn=new Kn(50,1,.1,260),$s,Ov,en,on,ii,ha,Je=[],F=null,of=null,Yt="load",ua=!1,yl,Ds,gl,mo,os,ms,uo;function DS(){let i=new Nr,t=new Ee(new Os(10,24,16),new qe({side:vn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Wg+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(t);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let o=new Ee(new Zn(2.4,1.1),new Tn({color:new bt(14,13,11.5),side:Nn}));o.position.set(s,5.2,r),o.lookAt(0,0,0),i.add(o)}let e=new Ja(vs),n=e.fromScene(i,.02).texture;return e.dispose(),n}function tA(){let i=innerWidth,t=innerHeight,e=Br[sn];vs.setPixelRatio(Xi(devicePixelRatio||1,e.pr)),vs.setSize(i,t,!1),$s&&($s.setPixelRatio(Xi(devicePixelRatio||1,e.pr)),$s.setSize(i,t)),nn.aspect=i/t,nn.updateProjectionMatrix(),en&&en.crowdShare(sn<2?1:sn<4?.6:.4);for(let s of Je)s.pl.detail(ux(s));let n=e.sh;en&&en.key.shadow.mapSize.x!==n&&(en.key.shadow.mapSize.set(n,n),en.key.shadow.map&&(en.key.shadow.map.dispose(),en.key.shadow.map=null))}var ux=i=>Yt==="menu"||Yt==="load"||i.pl.group&&LS(i)?sn<2:0,LS=i=>{let t=i.pl.group.position;return Ri(t.x-nn.position.x,t.y-nn.position.y,t.z-nn.position.z)*nn.fov<430},Gv=0;function FS(i){if(!((Gv-=i)>0)){Gv=.2;for(let t of Je){let e=ux(t);t.dw!==e&&(t.dw=e,t.pl.detail(e))}}}function Xp(){sA.step(),Br[sn].bloom&&$s?$s.render():vs.render(Wn,nn)}var kp=null,Yp=-1;function Sl(i){Yp===i&&en||(en&&en.dispose(),Yp=i,kp=kp||Wo(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128)}),en=yv(Wn,i,{colors:[go().a,go().b],glow:kp}),en.key.shadow.mapSize.x!==Br[sn].sh&&en.key.shadow.mapSize.set(Br[sn].sh,Br[sn].sh),Wn.environmentIntensity=jo[i].env,vs.toneMappingExposure=jo[i].ex,$s&&tA())}var Hv;async function zS(){let[i]=await Promise.all([fetch("../street-3v3/player.bin?v=2").then(s=>s.arrayBuffer()),fetch("lod.bin?v=1").then(s=>s.arrayBuffer()).then(s=>{Hv=s}),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);Og(i),Gg(Hv,kg),Wn.environment=DS(),Wn.environmentIntensity=.62,Sl(ss[J.season.div].place),on=qg(lt),Wn.add(on),ii=Kg(),Wn.add(ii),ha=Jg(),Wn.add(ha);let t=(s,r,o,a=1)=>{let c=new Ee(new Ha(s,r,40).rotateX(-Ls/2),new Tn({color:o,transparent:!0,opacity:a,depthWrite:!1}));return c.renderOrder=2,c.visible=!1,Wn.add(c),c};yl=t(.36,.46,"#d6ff3a"),Ds=t(.3,.36,"#ffffff",.55),gl=t(.38,.5,"#ffd23f"),mo=new Ee(new nc(.12,.2,4).rotateX(Ls),new Tn({color:"#d6ff3a"})),mo.visible=!1,Wn.add(mo),os=new Ro(new Os(.05,10,8),new Tn({color:"#fff",transparent:!0,opacity:.95}),23),os.frustumCulled=!1,os.visible=!1,Wn.add(os),ms=new Li;let e=new Tn({color:"#ffd23f",side:Nn,transparent:!0,depthTest:!1});ms.add(new Ee(new Ha(.21,.27,32),e),new Ee(new Hr(.055,16),e)),ms.visible=!1,ms.renderOrder=8,ms.children.forEach(s=>s.renderOrder=8),Wn.add(ms);let n=new Ar(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let s=n.image.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"rgba(5,8,30,.75)"),r.addColorStop(1,"rgba(5,8,30,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),n.needsUpdate=!0}if(uo=Array.from({length:4*oe+1},()=>{let s=new Ee(new Zn(1,1).rotateX(-Ls/2),new Tn({map:n,transparent:!0,depthWrite:!1}));return s.renderOrder=1,s.visible=!1,Wn.add(s),s}),Br.some(s=>s.bloom)){let s=new hn(4,4,{type:En,samples:4});$s=new Mu(vs,s),$s.addPass(new Su(Wn,nn)),Ov=new nl(new Lt(256,256),.34,.55,.92),$s.addPass(Ov),$s.addPass(new Tu)}tA(),addEventListener("resize",tA),Fu(J.sound),Uu(J.music),ie?ca():Pr(),Ft("#load").remove(),zs||requestAnimationFrame(wx)}Qi.scene=Wn;Object.defineProperty(Qi,"sim",{get:()=>F});function rm(){for(let i of Je)i.dispose();Je=[],of&&(of.dispose(),of=null)}var tn={p:new k(0,6,-14),t:new k,f:50,shake:0},Ge=new k,cn=new k,cf=new k,gs=!0,$u=i=>isFinite(i.x+i.y+i.z);function ra(i,t){if(!$u(t.p)||!$u(t.t)||!isFinite(t.f))return;(!$u(tn.p)||!$u(tn.t)||!isFinite(tn.f))&&(tn.p.copy(t.p),tn.t.copy(t.t),tn.f=t.f,tn.shake=0);let e=gs?1:1-rf(-i*(t.k||4.5));tn.p.lerp(t.p,e),tn.t.lerp(t.t,gs?1:1-rf(-i*(t.kt||t.k||6))),tn.f+=(t.f-tn.f)*e,gs=!1,tn.shake*=rf(-i*7),nn.position.copy(tn.p),tn.shake>.002&&nn.position.add(cf.set((Math.random()-.5)*tn.shake,(Math.random()-.5)*tn.shake,0)),nn.lookAt(tn.t),Zc(nn.fov-tn.f)>.01&&(nn.fov=tn.f,nn.updateProjectionMatrix())}var Bi=()=>innerWidth/innerHeight<.8,ia=()=>F.set&&F.set.direct?F.set:null;function Vv(i){let t=i.team?-1:1,e=i.p,n=Tt.on?Tt.tx:0,s=tm(n*.4-i.x,t*Q-i.z),r=Ci(s),o=po(s),a=Bi(),c=Ri(i.x,t*Q-i.z),l=i.x>.5?-1:1;return Ge.set(i.x-r*(a?3.6:3.3)+o*l*t*.95,a?1.95:1.7,i.z-o*(a?3.6:3.3)-r*l*t*.95),cn.set(Xn(i.x+r*2,n*.3,.62),a?.55:.8,Xn(i.z,t*Q,.62)),{p:Ge,t:cn,f:(a?58:46)-Pi(0,c-8)*1.2,k:9}}var Yc=null,ho=0;function Qv(){let i=ia();if(i&&(!i.team||i.kind==="penalty"))return Yc=i,ho=1.1,Vv(i);if(Yc&&ho>0&&(F.ball.shot||ho<.75)&&F.phase!=="dead")return Vv({...Yc,p:Yc.p});let t=F.ball,e=F.p[F.ctl],n=Xn(t.x,e.x,.35),s=Xn(t.z,e.z,.35)+t.vz*.1;return Bi()?(Ge.set(n*.93,10.4,Pi(-Q-6,s-9.2)),cn.set(n*.92,.3,s+3.4),{p:Ge,t:cn,f:60,k:4.2}):US()}var om=()=>!Bi();function US(){let i=F.ball,t=F.p[F.ctl],e=Q-5,n=Pi(-e,Xi(e,Xn(i.z,t.z,.3)+i.vz*.18)),s=Xn(i.x,t.x,.3);Ge.set(-wt-8.6+(s+wt)*.7,9.4,n*.985),cn.set(s*.92+.9-CS(wt*.62,wt,-s)*1.3,.2,n);let r=F.set||F.next;if(r&&r.kind==="corner"&&(F.set||r.cut)){let o=Math.sign(r.z),a=r.x<0;return Ge.z=cn.z=o*(Q-1.2),a?(Ge.set(-wt-9.4,10.6,o*(Q-1.2)),cn.x=-wt*.42):(Ge.x=-3,cn.x=wt*.52),{p:Ge,t:cn,f:a?44:38,k:3.6}}return{p:Ge,t:cn,f:_x()?33:39,k:3.6}}function Wv(i,t){let e=tm(t*.5-i.x,Q-i.z),n=Ci(e),s=po(e),r=Ri(i.x,Q-i.z),o=Bi(),a=Tt.sideX;return Ge.set(i.x-n*(o?3.3:3)+s*a*.85,o?1.75:1.45,i.z-s*(o?3.3:3)-n*a*.85),cn.set(Xn(i.x+n*2,t*.35,.6),o?.5:.75,Xn(i.z,Q,.6)),{p:Ge,t:cn,f:o?56:44,k:9}}var Fe={mx:0,mz:0,aim:!1},Tt={on:!1,t:0,dx:0,dy:0,tx:0,ty:.5,pow:.35,sideX:1},Dn={},Kc=1,pl=null,fx=!1;function Xv(){let i=F.p[F.ctl];if(F.phase!=="play"||F.ball.owner!==i||F.busy(i))return!1;let t=F.p[2*oe-1];return Tt.on=!0,Tt.t=0,Tt.dx=Tt.dy=0,Tt.base=Zc(Fe.mx)>.35?Math.sign(Fe.mx)*1.25:(t.x>i.x*.25?-1:1)*1.05,Tt.sideX=i.x>0?1:-1,!0}function dx(){Tt.tx=Ig(Tt.base,Tt.dx),Tt.ty=Pi(.14,Xi(2.7,.55-Tt.dy/62)),Tt.pow=Xi(1,.3+Tt.t*(F.set?.42:.95)),Zc(Tt.tx)>$t-.22&&Zc(Tt.tx)<$t+.25&&(Tt.tx=Math.sign(Tt.tx)*($t-.24)),Tt.ty>le-.24&&Tt.ty<le+.22&&(Tt.ty=le-.26)}function Af(i=!0){if(!Tt.on)return;let t=Tt.t<.16;dx(),Tt.on=!1;let e=F.p[F.ctl];i&&(t&&(Tt.tx=Math.sign(Tt.base)*1.62,Tt.ty=.35+Math.random()*.7,Tt.pow=.78),F.shoot(e,Tt.tx,Tt.ty,Tt.pow)&&F.set&&(F.set.gone=!0))}var vo=()=>F&&F.ball.owner===F.p[F.ctl];function kS(){let i=Ft("#stick"),t=Ft("#knob");for(let l of["pointerdown","pointerup","touchend","keydown"])addEventListener(l,()=>Lu(),{passive:!0});Ft("#pad").addEventListener("pointerdown",l=>{pl===null&&(l.preventDefault(),pl=l.pointerId,Ft("#pad").setPointerCapture(pl),i.style.left=l.clientX+"px",i.style.top=l.clientY+"px",i.dataset.x=l.clientX,i.dataset.y=l.clientY,i.classList.add("on"))}),Ft("#pad").addEventListener("pointermove",l=>{if(l.pointerId!==pl)return;let A=l.clientX-i.dataset.x,u=l.clientY-i.dataset.y,h=Ri(A,u),f=52;h>f&&(A*=f/h,u*=f/h),t.style.transform=`translate(${A}px,${u}px)`;let d=h<8?0:1;Fe.jx=A/f*d,Fe.jy=u/f*d});let e=l=>{l.pointerId===pl&&(pl=null,Fe.jx=Fe.jy=0,t.style.transform="",i.classList.remove("on"))};Ft("#pad").addEventListener("pointerup",e),Ft("#pad").addEventListener("pointercancel",e);let n=Ft("#shoot"),s=null,r,o;n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),n.setPointerCapture(l.pointerId),s=l.pointerId,r=l.clientX,o=l.clientY,n.classList.add("dn"),qp()}),n.addEventListener("pointermove",l=>{l.pointerId===s&&Tt.on&&(Tt.dx=l.clientX-r,Tt.dy=l.clientY-o)});let a=l=>{l.pointerId===s&&(s=null,n.classList.remove("dn"),Af(l.type==="pointerup"))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),Ft("#skill").addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),Jp()});let c=Ft("#pass");c.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),c.setPointerCapture(l.pointerId),c.classList.add("dn"),Kp()});for(let l of["pointerup","pointercancel"])c.addEventListener(l,()=>{c.classList.remove("dn"),hf(l==="pointerup")});Ft("#skip").addEventListener("click",()=>{Yt==="replay"?vx():Yt==="goal"&&(Cr=99)}),addEventListener("keydown",l=>{l.repeat||(Dn[l.code]=1,Yt==="play"&&F?(["Space","KeyJ"].includes(l.code)&&(l.preventDefault(),qp()),l.code==="KeyK"&&Kp(),l.code==="KeyL"&&Jp(),(l.code==="Escape"||l.code==="KeyP")&&_l(!ua)):l.code==="Space"&&Ft("#skip").click())}),addEventListener("keyup",l=>{Dn[l.code]=0,l.code==="KeyK"&&hf(),["Space","KeyJ"].includes(l.code)&&Af()}),document.addEventListener("visibilitychange",()=>{document.hidden&&jc&&$c(),vp(document.hidden),document.hidden&&Yt==="play"&&F&&_l(!0)}),document.addEventListener("contextmenu",l=>l.preventDefault()),Ft("#pause").onclick=()=>_l(!ua)}var wl=()=>F&&F.phase==="play"&&F.set&&F.set.p.team===0?F.set:null;function qp(){if(!(!F||Yt!=="play"||F.phase!=="play")){if(F.set){let i=wl();i&&i.direct?i.t>.25&&!i.gone&&Xv():i&&F.take("main",Fe.mx,Fe.mz)&&uf();return}vo()?Xv():F.ask("shot")?(Xt.tap(),uf()):F.tackle(F.p[F.ctl],Ri(F.ball.x-F.p[F.ctl].x,F.ball.z-F.p[F.ctl].z)>1.4)}}function Kp(){if(!(!F||Yt!=="play"||F.phase!=="play")){if(Tt.on&&(Tt.on=!1),F.set){wl()&&F.take("short",Fe.mx,Fe.mz)&&uf();return}vo()?Fs={t:0}:F.ask("pass")?uf():F.switchTo()}}var Fs=null,NS=.22;function hf(i=!0){let t=Fs;Fs=null,!(!t||!i||!F||Yt!=="play"||!vo())&&F.pass(F.p[F.ctl],Fe.mx,Fe.mz,t.t>NS?"high":"low")}var uf=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch{}};function Jp(){if(!(!F||Yt!=="play"||F.phase!=="play"||F.set))if(vo())F.skill(F.p[F.ctl]);else{let i=F.p[F.ctl];i.skillCool>0||(i.burst=1.1,i.skillCool=2.6,Xt.skill())}}var px=()=>om()?.24:.12,mx=()=>Tt.on&&Tt.t>px();function OS(){let i=Fe.jx||0,t=Fe.jy||0;(Dn.ArrowLeft||Dn.KeyA)&&(i-=1),(Dn.ArrowRight||Dn.KeyD)&&(i+=1),(Dn.ArrowUp||Dn.KeyW)&&(t-=1),(Dn.ArrowDown||Dn.KeyS)&&(t+=1),Tt.on&&(Dn.ArrowLeft||Dn.ArrowRight||Dn.ArrowUp||Dn.ArrowDown||Dn.KeyA||Dn.KeyD||Dn.KeyW||Dn.KeyS)&&(Tt.dx+=i*3,Tt.dy+=t*3);let e=Ri(i,t);e>1&&(i/=e,t/=e);let n=Yt==="play"&&ia();n&&n.team&&n.kind==="penalty"?(Fe.mx=i,Fe.mz=t):om()&&!mx()&&!(n&&!n.team)?(Fe.mx=-t,Fe.mz=i):(Fe.mx=-i,Fe.mz=-t),Fe.aim=Tt.on,Fe.auto=fx}var ff=0,qc=null,Ln=[],GS=230,Le=null,HS=19,am=HS*7+4,oa=2*oe*(T.N+3)+7+2*am,Yv=new ln,tf=new ln,Np=new k;function VS(i){let t=Ln.length>=GS?Ln.shift():new Float32Array(oa+1),e=0;for(let n=0;n<2*oe;n++)t.set(Je[n].pose,e),e+=T.N,t.set(Je[n].at,e),e+=3;t[e++]=on.position.x,t[e++]=on.position.y,t[e++]=on.position.z,t[e++]=on.quaternion.x,t[e++]=on.quaternion.y,t[e++]=on.quaternion.z,t[e++]=on.quaternion.w;for(let n of[oe-1,2*oe-1]){let s=Je[n].pl;t[e]=Je[n].kw>0?1:0,t[e]&&(t[e+1]=s.group.position.x,t[e+2]=s.group.position.z,t[e+3]=s.group.rotation.y,s.bones.forEach((r,o)=>{r.position.toArray(t,e+4+o*7),r.quaternion.toArray(t,e+7+o*7)})),e+=am}t[oa]=i,Ln.push(t),ff++}function gx(){let i=0,t=Ln.length-1,e=qc&&qc.by===F.scorer.id&&ff-qc.n<Ln.length-8?qc:null;e&&(t=Ln.length-1-(ff-e.n));let n=e?e.high?.75:1:2.35;for(;t>0&&i<n;)i+=Ln[t][oa],t--;let s=F.scorer.id,r=Ln[Math.min(Ln.length-1,t+Math.max(1,(Ln.length-t)*.35|0))],o=s*(T.N+3)+T.N,a=e?e.x:r[o],c=e?e.z:r[o+1],l=F.scorer.team?-1:1;Le={i:t,u:0,hi:e&&e.high?.45:0,x:a,z:c,g:l,side:a>0?-1:1,t:0,by:s},Yt="replay",gs=!0;for(let A of Je)A.pl.mat.userData.u.blink.value=0,A.pl.mat.userData.u.smile.value=.2;ii.clear(),xo("replay"),en.u.hype.value=.8}var qv=ui();function QS(i){Le.t+=i;let t=1,e=on.position,n=Ri(e.x-Le.x,e.z-Le.z),s=Le.t<2.6?.38:.5;for(Le.u+=i*s;Le.i<Ln.length-1&&Le.u>=Ln[Le.i+1][oa];)Le.u-=Ln[Le.i+1][oa],Le.i++;if(Le.i>=Ln.length-1||Le.t>6.4)return vx();let r=Ln[Le.i],o=Ln[Le.i+1],a=mf(Le.u/(o[oa]||.016)),c=0;for(let d=0;d<2*oe;d++){for(let g=0;g<T.N;g++)qv[g]=r[c+g]+(o[c+g]-r[c+g])*a;c+=T.N,Je[d].pose.set(qv),Je[d].pl.set(Je[d].pose,Xn(r[c],o[c],a),Xn(r[c+1],o[c+1],a),r[c+2]+PS(r[c+2],o[c+2])*a),c+=3}e.set(Xn(r[c],o[c],a),Xn(r[c+1],o[c+1],a),Xn(r[c+2],o[c+2],a)),on.quaternion.set(r[c+3],r[c+4],r[c+5],r[c+6]).slerp(Yv.set(o[c+3],o[c+4],o[c+5],o[c+6]),a);{let d=c+7;for(let g of[oe-1,2*oe-1]){if(r[d]&&o[d]){let m=Je[g].pl;m.group.position.set(r[d+1],0,r[d+2]),m.group.rotation.set(0,r[d+3],0),m.tilt.position.set(0,0,0),m.tilt.rotation.set(0,0,0),m.bones.forEach((p,y)=>{let x=d+4+y*7;p.position.fromArray(r,x).lerp(cf.fromArray(o,x),a),p.quaternion.fromArray(r,x+3).slerp(Yv.fromArray(o,x+3),a)})}d+=am}}let l=Le.x,A=Le.z,u=Le.g;(e.z-A)*u>2.2&&!Le.cut&&(Q*u-e.z)*u<5.5&&(Le.cut=!0,gs=!0),Le.cut?(Ge.set(Le.side*3,1.5,u*(Q-3.9)),cn.set(Xn(0,e.x,.7),Xn(.8,e.y,.6),u*Q),ra(i,{p:Ge,t:cn,f:Bi()?62:44,k:7})):(Ge.set(l+Le.side*(Bi()?2.5:3.1),(Bi()?.62:.75)+Le.hi*1.3,A+u*1.5),cn.set(Xn(l,e.x,.55),(Bi()?.62:.8)+Le.hi+(Le.hi?0:e.y*.2),Xn(A,e.z,.55)),ra(i,{p:Ge,t:cn,f:Bi()?52:39,k:6}));let f=Ri(o[c]-r[c],o[c+1]-r[c+1],o[c+2]-r[c+2])/(o[oa]||.016);ii.push(e.x,e.y,e.z,f>10?1:0)}function vx(){Yt==="replay"&&(Le=null,ii.clear(),Ln.length=0,WS())}function WS(){let i=F.restart();Yt="play",gs=!0,xo(i?"play":"");for(let t of Je)t.kw=0,t.on=null,t.H.fade=null,t.H.last=null}var Cr=0,Wi=.12,af=0,xx=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];function df(i){ha.emit(0,0,0,130,()=>({x:(Math.random()-.5)*11,y:3.4+Math.random()*3,z:i+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:xx[Math.random()*6|0]}))}var ef=(i,t,e,n="#cfd6ff")=>ha.emit(0,0,0,e,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:t+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n}));function XS(){for(let i of F.events){let t=F.ball;if(Pt){if(u2(i),i.type==="goal"){Xt.net(),Xt.goal(),en.hitNet(i.team?-1:1,t.x,t.y,.55);continue}if(["ten","golden","end","whistle"].includes(i.type))continue}switch(i.type){case"whistle":Xt.whistle();break;case"shot":{let e=F.p[i.p];qc={by:i.p,x:e.x,z:e.z,n:ff,high:i.style==="header"||i.style==="volley"}}Xt.kick(i.pow),tn.shake=.05+.12*i.pow,Wi=Pi(Wi,.55),ef(t.x,t.z,8),ii.clear(),ii.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),F.p[i.p].team===0&&ps({curl:"CURLER",chip:"CHIP",dip:"DIPPER",header:"HEADER!",volley:"VOLLEY!"}[i.style]||"POWER SHOT",i.kmh+" km/h");break;case"pass":Xt.pass(),F.ball.target&&F.ball.target.team===0&&Xt.call();break;case"throw":Xt.pass();break;case"out":Xt.whistle(),Tt.on=!1,Fs=null,ps({throw:"THROW-IN",corner:"CORNER",goalkick:"GOAL KICK"}[i.kind],i.team?F.rv.name:ie?"Your crew":Er(J,0)),i.kind==="corner"&&(Wi=Pi(Wi,.5));break;case"foul":Xt.whistle(),Tt.on=!1,Fs=null,ps(i.kind==="penalty"?"PENALTY!":"FOUL!",i.team?F.rv.name:ie?"Your crew":Er(J,0)),i.direct&&(Wi=Pi(Wi,.7));break;case"set":i.kind==="penalty"?ps(i.team?"PICK A SIDE":"YOUR PENALTY",i.team?"Lean the stick for your keeper":"Hold Shoot, slide to a corner, let go"):F.set&&F.set.direct&&ps(i.team?"FREE KICK":"YOUR FREE KICK",i.team?F.rv.name:"Over the wall, or round it");break;case"cut":gs=!0,ii.clear();break;case"cross":Xt.kick(.5),Wi=Pi(Wi,.5),ii.clear(),ii.material.uniforms.c.value.set("#ffffff"),ef(t.x,t.z,6),F.p[i.p].team===0&&ps(i.low?"LOW CROSS":"CROSS","");break;case"trap":Xt.tap();break;case"bounce":Xt.bounce(i.v);break;case"wall":Xt.wall(i.v);break;case"fence":Xt.fence(i.v);break;case"post":Xt.post(),Xt.ooh(),tn.shake=.12,ps("POST!","");break;case"dive":Xt.dive();break;case"save":case"catch":Xt.save(),i.type==="save"&&(Xt.ooh(),ef(t.x,t.z,6),ps(i.punch?"PUNCHED!":"SAVED!",""));break;case"miss":Xt.ooh();break;case"block":Xt.bounce(6),i.wall&&(Xt.ooh(),ps("OFF THE WALL",""));break;case"slide":Xt.tackle();{let e=F.p[i.p];ef(e.x,e.z,12)}break;case"tackle":case"steal":i.won!==!1&&(Xt.tackle(),F.p[i.p].team===0&&i.won!==!1&&ps("STOLEN!",""));break;case"skill":Xt.skill();{let e=F.p[i.p];ha.emit(0,0,0,14,()=>({x:e.x,y:.2+Math.random()*.5,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:xx[Math.random()*6|0]}))}break;case"ten":Xt.tick();break;case"golden":Xt.whistle(2),Xt.chant(),ps("GOLDEN GOAL","next goal wins");break;case"goal":{Xt.net(),Xt.goal(),Wi=1,tn.shake=.2,en.hitNet(i.team?-1:1,t.x,t.y,.55),df(i.team?-Q+3:Q-3),Cr=0,Yt="goal",ll("goal"),i.team||setTimeout(()=>Xt.chant(),1500),Tt.on=!1,Ft("#pop").classList.remove("go"),Ft("#gt").textContent=i.team?F.rv.name.toUpperCase()+" SCORE":i.by===1?"YOU SCORED!":Is(J,ie)[i.by].name.toUpperCase()+" SCORES",xo("goal"),cm();break}case"end":Xt.whistle(3),ll("end"),af=0,Yt="end",xo(""),gs=!1,iA("Menu"),i.win?(setTimeout(()=>Xt.win(),700),Wi=1,df(0)):setTimeout(()=>Xt.lose(),700);break}}F.events.length=0}function ps(i,t){let e=Ft("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}var Op=new k,YS=new Wt,qS=new k,KS=new ln;function JS(i){let t=F.ball;Op.copy(on.position),on.position.set(t.x,t.y,t.z);let e=t.x-Op.x,n=t.z-Op.z,s=Ri(e,n);s>1e-5&&s<2&&(Np.set(n/s,0,-e/s),tf.setFromAxisAngle(Np,s/lt),on.quaternion.premultiply(tf)),t.curl&&(tf.setFromAxisAngle(Np.set(0,1,0),Math.sign(t.curl)*i*26),on.quaternion.premultiply(tf));let r=Ri(t.vx,t.vy,t.vz);ii.push(t.x,t.y,t.z,!t.owner&&r>9.5?mf((r-9)/5):0)}function ZS(i){Pt&&Pt.spot?(cf.set(0,0,0),gl.visible=!0,gl.position.set(Pt.spot[0],.02,Pt.spot[1]),gl.scale.setScalar(2.2+.25*Ci(performance.now()/160))):gl.visible=!1;let t=F.p[F.ctl],e=Yt==="play";yl.visible=mo.visible=e,e&&(yl.position.set(t.x,.015,t.z),yl.scale.setScalar(1+.06*Ci(performance.now()/160)),mo.position.set(t.x,1.98+.05*Ci(performance.now()/200),t.z),mo.visible=!Tt.on&&!(t.act&&t.act.type==="strike")),Ds.visible=!1;let n=F.ball.target;if(e&&n&&n.team===0&&!F.ball.owner?(Ds.visible=!0,Ds.position.set(n.x,.014,n.z),Ds.scale.setScalar(1.25+.15*Ci(performance.now()/70)),n.go&&F.ball.air&&Ds.position.set(n.go.bx,.014,n.go.bz)):Ds.scale.setScalar(1),e&&(vo()||wl())&&!Tt.on){let s=F.pick(wl()?wl().p:t,Fe.mx,Fe.mz);s&&(Ds.visible=!0,Ds.position.set(s.x,.014,s.z))}if(os.visible=ms.visible=Tt.on&&Tt.t>.1,os.visible){let s=F.path(t,Tt.tx,Tt.ty,Tt.pow),r=s.style==="curl"?"#19e0ff":s.style==="chip"?"#b6ff2e":"#ffc02e";os.material.color.set(r),ms.children[0].material.color.set(r),s.pts.forEach((c,l)=>{let A=.55+.75*(1-l/22)+.18*Ci(performance.now()/90-l*.7);os.setMatrixAt(l,YS.compose(cf.set(c[0],c[1],c[2]),KS,qS.setScalar(l?A:.001)))}),os.instanceMatrix.needsUpdate=!0,ms.position.set(Tt.tx,Tt.ty,Q-.02),ms.children[0].scale.setScalar(1+F.wobble(t,Tt.tx,Tt.pow)*2.6);let o=Math.round(Zc(tm(Tt.tx-t.x,Q-t.z))*180/Ls),a=Math.round(Ri(Tt.tx-t.x,Q-t.z));Ft("#how").innerHTML=`<b style="color:${r}">${s.style==="curl"?"INSIDE OF THE FOOT":s.style==="chip"?"UNDER THE BALL":s.style==="dip"?"OVER THE WALL":"LACES"}</b><span>Shot angle ${o}\xB0 \xB7 ${a} m</span>`,Ft("#pw i").style.width=Tt.pow*100+"%"}Ft("#aim").hidden=!os.visible,Ft("#btns").classList.toggle("aiming",os.visible)}function jS(){let i=0,t=(e,n,s,r)=>{let o=uo[i++];o.visible=!0,o.position.set(e,.009,n);let a=Pi(0,1-s*1.6);o.scale.set(r,1,r),o.material.opacity=a};for(let e of Je){let n=e.pl.group.position,s=e.pl.group.rotation.y,r=e.pose;for(let o of[T.L,T.R]){let a=r[o],c=r[o+2]+.03;t(n.x+a*po(s)+c*Ci(s),n.z-a*Ci(s)+c*po(s),r[o+1]-.085+r[T.ry],.42)}}for(F&&t(on.position.x,on.position.z,(on.position.y-lt)*.35,.42);i<uo.length;i++)uo[i].visible=!1}var Kv=0,nf=0,sf=0,Gp=1,yx=1;function wx(i){requestAnimationFrame(wx);let t=Xi(.5,(i-Kv)/1e3||.016),e=Xi(.05,t);if(Kv=i,!document.hidden&&(lm(e),Xp(),(Yt==="play"||Yt==="menu")&&(nf+=t,sf++),sf>=45||nf>1.3)){let n=nf/sf;nf=sf=0,yx=n,Gp>0?Gp--:n>.0265&&sn<Br.length-1&&(sn=Math.min(Br.length-1,sn+(n>.045?2:1)),Gp=1,tr(Aa,String(sn)),tA())}}var _x=()=>{let i=F.p[F.ctl];return i.act&&i.act.first&&!i.act.hit&&i.act.kind==="shot"||F.ball.air&&F.ball.last&&F.ball.last.team===0&&Q-i.z<10&&!!F.hint()},vl=0,Hp=!1;function lm(i){if(FS(i),Yt==="menu")return e2(i);if(!F||ua)return;OS(),ho>0&&!ia()&&(ho-=i,!F.ball.shot&&ho>.75&&(ho=.75),ho<=0&&(Yc=null)),Fs&&(Fs.t+=i,vo()?Fs.t>.55&&hf():Fs=null),ia()&&!ia().team&&Tt.on?Hp=!0:Tt.on&&(Hp=mx()),Tt.on&&(Tt.t+=i,dx(),vo()?Tt.t>(F.set?7:2.6)&&Af():Tt.on=!1);let t=F.p[F.ctl],e=F.p.find(o=>o.team===0&&o.act&&o.act.type==="strike"&&o.act.shot),n=Yt==="goal"?Cr<.7?.45:1:Tt.on&&Tt.t>.12?.16:e&&e.act.t<hs[e.act.style]+.05&&e.act.pow>.5?.55:Yt==="play"&&_x()?.62:1;Kc+=(n-Kc)*Xi(1,i*16);let s=i*Kc;if(Yt!=="replay"){vl+=s;let o=1/90,a=0;for(;vl>=o&&a++<8;)F.step(o,Fe),vl-=o;a>8&&(vl=0);for(let c of F.p)Je[c.id].update(c,s);if(JS(s),(Yt==="play"||Yt==="goal"&&Cr<.75)&&VS(s),F.events.length&&XS(),Pt&&(f2(s),!Pt))return}if(Yt==="play")ra(i,Tt.on&&Tt.t>px()&&!ia()?Wv(t,Tt.tx):e&&e.act&&e.act.shot&&!e.act.first&&e.act.t<.62&&(!om()||Hp)&&!ia()?Wv(e,e.act.shot.tx):Qv());else if(Yt==="goal"){if(Cr+=i,Cr<.8)ra(i,{...Qv(),k:3});else{F.cele||(F.cele=!0,F.celebrate());let o=F.scorer,a=.6+Cr*.35,c=[Ci(o.yaw),po(o.yaw)];Ge.set(o.x+Ci(o.yaw+a)*3.4,1.5,o.z+po(o.yaw+a)*3.4),Ge.x=Pi(-wt+.4,Xi(wt-.4,Ge.x)),Ge.z=Pi(-Q+.5,Xi(Q-.5,Ge.z)),cn.set(o.x,.95,o.z),ra(i,{p:Ge,t:cn,f:Bi()?56:40,k:Cr<.86?60:5})}Cr>2.9&&(F.cele=!1,gx())}else if(Yt==="replay")QS(i);else if(Yt==="end"){af+=i;let o=F.p[1],a=o.yaw+.4+af*.18;Ge.set(o.x+Ci(a)*3.6,1.45,o.z+po(a)*3.6),Ge.x=Pi(-wt+.4,Xi(wt-.4,Ge.x)),cn.set(o.x,Bi()?.75:.95,o.z),ra(i,{p:Ge,t:cn,f:Bi()?58:40,k:4}),af>1.5&&!gf&&d2()}for(let o of Je){let a=o.pl.group;a.visible=Yt==="end"||Ri(a.position.x-nn.position.x,a.position.z-nn.position.z)>1.7||nn.position.y>4}Yt!=="replay"?ZS(i):yl.visible=Ds.visible=mo.visible=os.visible=ms.visible=!1,Yt==="play"&&t2(i),jS(),ii.draw(nn),ha.update(Yt==="replay"?i*.4:s),Wi=Pi(.12+(F.ball.z>5?.12:0),Wi-i*.22),en.u.hype.value+=(Wi-en.u.hype.value)*Xi(1,i*6),zu(Wi),Yt==="play"&&(ll(F.golden||F.clock<=15?"hot":"play"),$S(s)),en.update(s,tn.t.lengthSq()?{x:F.ball.x,z:Pi(-Q,Xi(Q,Xn(tn.t.z,F.ball.z,.5)))}:F.ball);let r=nn.position.z>-Q+.1;for(let o of en.near)o.visible=r;cm()}var Jv=0,Vp=9;function $S(i){let t=F.p[F.ctl],e=Math.floor(t.ph*2);e!==Jv&&(Jv=e,t.v>1.5&&Xt.step(mf(t.v/5.5))),Vp-=i,Vp<0&&(Vp=9+Math.random()*9,(Math.random()<.65?Xt.clap:Xt.chant)())}var Zv=0;function t2(i){if((Zv-=i)>0)return;Zv=.1;let t=Ft("#radar"),e=Bi(),n=e?144:264,s=e?220:172;(t.width!==n||t.height!==s)&&(t.width=n,t.height=s);let r=t.getContext("2d"),o=8,a=(l,A)=>e?[n/2-l/wt*(n/2-o),s/2-A/Q*(s/2-o)]:[n/2+A/Q*(n/2-o),s/2-l/wt*(s/2-o)];r.clearRect(0,0,n,s),r.strokeStyle="#ffffff55",r.lineWidth=2,r.strokeRect(o,o,n-2*o,s-2*o),r.beginPath(),e?(r.moveTo(o,s/2),r.lineTo(n-o,s/2)):(r.moveTo(n/2,o),r.lineTo(n/2,s-o)),r.stroke();let c=(l,A,u,h)=>{let[f,d]=a(l.x,l.z);r.beginPath(),r.arc(f,d,A,0,7),r.fillStyle=u,r.fill(),h&&(r.lineWidth=3,r.strokeStyle=h,r.stroke())};for(let l of F.p)l.team&&c(l,6,Oe.kit.a,"#0b102e");for(let l of F.p)l.team||c(l,l.id===F.ctl?8:6,go().a,l.id===F.ctl?"#d6ff3a":"#ffffff");c(F.ball,5,"#ffffff","#0b102e")}var pf="",jv=null;function cm(){let i=wl(),t=vo()||!!i,e=Math.ceil(F.clock),n=F.p[F.ctl],s=Yt==="play"&&!t?jv=F.hint()||(F.want&&F.want.kind==="shot"||n.act&&n.act.first?jv:null):null,r=t&&!i&&F.wide(n,Fe.mz),o=!t&&F.ball.target===n,a=[F.score,e,t,s,r,o,i&&i.kind,!!F.set,F.golden,Math.ceil((F.p[F.ctl].skillCool||0)*4)].join();if(a===pf)return;pf=a,Ft("#s0").textContent=F.score[0],Ft("#s1").textContent=F.score[1],Ft("#clk").textContent=F.golden?"GOLD":(e/60|0)+":"+String(e%60).padStart(2,"0"),Ft("#clk").classList.toggle("hot",e<=10);let c=Ft("#btns");c.classList.toggle("def",!t&&!s),c.classList.toggle("hit",!!s),c.classList.toggle("wide",r),c.classList.toggle("setp",!!i),c.classList.toggle("dir",!!i&&!!i.direct),c.classList.toggle("off",!!(F.set&&F.set.direct&&F.set.team)),Ft("#shoot b").textContent=i?i.direct?"SHOOT":{throw:"THROW",corner:"CROSS",goalkick:"KICK",freekick:"KICK"}[i.kind]:t?"SHOOT":s||"TACKLE",Ft("#pass b").textContent=r?"CROSS":t||o?"PASS":"SWITCH",Ft("#skill b").textContent=t?"SKILL":"SPRINT",Ft("#skill").style.setProperty("--cd",mf((F.p[F.ctl].skillCool||0)/(t?1.5:2.6)))}function xo(i){document.body.dataset.ui=i,Ft("#hud").hidden=!i,Ft("#goal").hidden=i!=="goal",Ft("#skip").hidden=!(i==="goal"||i==="replay"),Ft("#rep").hidden=i!=="replay"}function _l(i){Yt!=="play"&&i||(ua=i,Fs=null,i?(Tt.on=!1,Ii(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><button data-a="how">How to play</button><div class="row"><button data-a="mus">${J.music?"Music: on":"Music: off"}</button><button data-a="snd">${J.sound?"Sound: on":"Sound: off"}</button></div><button data-a="quit">Leave match</button>`)):Ii(""))}var Ii=i=>{let t=Ft("#sheet");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.hidden=!i},aa=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),la=(i,t,e=44)=>`<svg class="crest" width="${e}" height="${e}" viewBox="0 0 44 44" aria-hidden="true"><path d="M4 5h36v18c0 9-8 14-18 18C12 37 4 32 4 23z" fill="${i.a}" stroke="#fff" stroke-width="2.5"/><path d="M22 6.5h16.700V23c0 8-7 12.500-16.700 16.400z" fill="${i.b}"/><text x="22" y="28" text-anchor="middle" font-family="Lilita One" font-size="18" fill="#fff" stroke="#10142e" stroke-width="4" paint-order="stroke">${t}</text></svg>`,fo=i=>i.split(" ").map(t=>t[0]).join("").slice(0,2),Ei="home",js=0;var $v=0,Ao={x:0,z:2},Tl=i=>{zs||tr(Wp,i?String(sn):null)};addEventListener("pagehide",()=>Tl(!1));document.addEventListener("visibilitychange",()=>Tl(!document.hidden&&!!F));hx.addEventListener("webglcontextlost",i=>{i.preventDefault(),ua=!0,sn=Math.min(Br.length-1,sn+2),tr(Aa,String(sn)),Tl(!1),Ii('<h2>The picture stopped</h2><p>Your phone needed a rest. The game will start again, a little lighter.</p><button class="big" data-a="reload">Start again</button>')});function Pr(i="home"){Tl(!1),ll("menu"),rm(),F=null,Yt="menu",xo(""),ua=!1,gs=!0,Ii(""),ii.clear(),yl.visible=Ds.visible=gl.visible=mo.visible=os.visible=ms.visible=!1,Ft("#aim").hidden=!0,Ft("#coach").hidden=!0,document.body.classList.remove("drill"),Pt=null,Ft("#pop").classList.remove("go"),Ei=i,Sl(ss[J.season.div].place),sa(),bn(),iA("Menu")}function sa(){for(let e of Je)e.dispose();Je=[],of=null;let i=[1,2,4,3,9],t=[oe-1,0,5,6,7,8];Je=[...i,...t].map((e,n)=>{let s=new ol({...cx(e),tex:n<5&&!sm?1:.5}),r=n<5,o=r?n:n-5;return s.sx=r?[0,-1.5,1.5,-.75,.75][o]:(o-2.5)*.78,s.sz=r?0:-.95,s.pl.detail(sn<2&&r),s})}function e2(i){$v+=i,Je.forEach((s,r)=>{s.time+=i;let o=s.time;s.t.set(ui()),xn(s.t,o,1,.05*r),s.t[T.AL+1]=s.t[T.AR+1]=.22,s.t[T.AL+3]=s.t[T.AR+3]=.5,s.t[T.hyaw]=.12*Ci(o*.5+r),Ys(s.pose,s.pose,s.t,1-rf(-i*10)),s.pl.mat.userData.u.smile.value=.6,s.pl.face(0,i),s.pl.set(s.pose,Ao.x+s.sx,Ao.z+s.sz,Ls+(s.sx?-.1*s.sx:0))}),on.position.set(Ao.x+.62,lt,Ao.z-.35);let t=Ao,e=Bi(),n=Ei==="home"||Ei==="table";Ge.set(t.x+(e?0:1.7)+.25*Ci($v*.25),1.55,t.z-(e?7.6:5.7)),cn.set(t.x+(e?0:1.7),e?n?.1:-.55:.95,t.z),ra(i,{p:Ge,t:cn,f:e?54:36,k:4});{let s=0;for(let o of Je){let a=uo[s++];a.visible=!0,a.position.set(Ao.x+o.sx,.009,Ao.z+o.sz),a.scale.set(.8,1,.6),a.material.opacity=.6}let r=uo[s++];for(r.visible=!0,r.position.set(on.position.x,.009,on.position.z),r.scale.set(.42,1,.42),r.material.opacity=.7;s<uo.length;s++)uo[s].visible=!1}ii.push(0,-9,0,0),ii.draw(nn),ha.update(i),en.u.hype.value=.14,en.update(i,t);for(let s of en.near)s.visible=!1;zu(.09)}var n2=[["home","Match"],["team","Team"],["cards","Cards"],["cup","Cup"],["table","Table"],["club","Club"]],Zs=(i,t)=>`<span class="sk"><em>${i}</em><i style="--v:${Math.min(1,t/10)}"></i></span>`,Zp=i=>i.you?(t=>Zs("SHO",t.shot)+Zs("DRI",t.dribble)+Zs("PAS",t.pass)+Zs("SPD",t.speed))(cl()):i.role==="Keeper"?Zs("SAVE",i.sk.save)+Zs("PAS",i.sk.pass):Zs("SHO",i.sk.shot)+Zs("DRI",i.sk.dribble)+Zs("PAS",i.sk.pass)+Zs("SPD",i.sk.speed),i2={Striker:"ST",Winger:"WNG",Midfielder:"MID",Defender:"DEF",Keeper:"GK"},jp=()=>!!so();function lf(i,t={}){let e=i.tier||"c",n=i.role==="Keeper",s=i.sk,r=n?[["SAV",s.save],["PAS",s.pass],["SPD",s.speed]]:[["SHO",s.shot],["DRI",s.dribble],["PAS",s.pass],["SPD",s.speed]],o=i.level||1,a=t.b?"button":"div";return`<${a} class="card3 t-${e} ${t.lock?"locked":""} ${t.price?"forsale":""} ${t.b?"":"full"}" ${t.b?`data-card="${i.id}" aria-label="${i.name}, ${i.role}, rating ${Rs(i)}${t.lock?", locked":""}"`:""}><span class="top"><b>${t.lock?"?":Rs(i)}</b><small>${i2[i.role]}</small></span><img src="cards/${i.id}.webp?v=1" alt="" width="320" height="373" loading="lazy"><span class="nm">${t.lock?"Level "+t.lock:i.name}</span>${t.b?t.price?`<em class="pr">${t.price}</em>`:t.lock?"":`<span class="pips">${tx(o)}</span>`:`<span class="nick">${i.nick||i.role}</span><span class="st">${r.map(([c,l])=>`<i><u>${c}</u><b>${Math.round(l*10)}</b></i>`).join("")}</span>${i.power?`<span class="pow"><b>${Hc[i.power][0]}</b>${Hc[i.power][1]}</span>`:""}<span class="pips">${tx(o)}</span>`}</${a}>`}var $p=i=>i.you?s2(i):`<img class="pic t-${i.tier||"c"}" src="cards/${i.id}.webp?v=1" alt="" width="64" height="75" loading="lazy">`,tx=i=>Array.from({length:ul},(t,e)=>`<s class="${e<i?"on":""}"></s>`).join("");function Jc(i,t={}){let e=Si(i),n=co(J,e),s=J.own.includes(i),r=lo.indexOf(e),o=s?Vu(J,e):0,a=Is(J).some(l=>l.id===i),c=o?co({...J,lv:{...J.lv,[i]:fl(J,i)+1}},e):null;Ii(`<div class="cardbox ${t.fx||""}">${lf(n)}<div class="acts">${t.fx==="reveal"?`<h2 class="win">${e.tier==="l"?"A legend!":"New player!"}</h2>`:""}${s?`${o?`<button class="big" data-up="${i}" ${J.coins<o?"disabled":""}>Upgrade \xB7 ${o} coins</button><p class="tip">${J.coins<o?`You have ${J.coins}. Win matches for more.`:`Rating ${Rs(n)} \u2192 ${Rs(c)}`}</p>`:'<p class="tip"><b>Top level!</b> This card can\u2019t get any better.</p>'}${a?'<p class="tip">In your eleven.</p>':`<button data-into="${i}">Put in the team</button>`}`:e.cost?`<button class="big" data-sign="${i}" ${J.coins<e.cost?"disabled":""}>Sign \xB7 ${e.cost} coins</button><p class="tip">You have ${J.coins} coins.</p>`:`<p class="tip">${jp()?`A gift when you reach level ${r+1} in the app.`:`A gift after ${r*3} wins.`}</p>`}<button data-a="shut">Close</button></div></div>`)}function bx(){let i=Qc(J);!i||!$o(J)||(Ii(`<div class="pack t-${i.tier}"><button data-a="open" aria-label="Open the pack"><b>KICKADEMY</b><i></i><span>${Hu[i.tier].name.toUpperCase()}</span></button><p class="tip">Tap the pack</p></div>`),Xt.skill())}function Mx(){let i=Ft(".pack");if(!i||i.classList.contains("tear"))return;i.classList.add("tear"),Xt.whistle&&Xt.tackle();let t=Tp(J);Ti(),setTimeout(()=>{!t||Yt!=="menu"||(Xt.win(),Xt.goal(),df(Ao.z-3),bn(),Jc(t.id,{fx:"reveal"}))},zs?0:650)}var sA=wv(vs,()=>Wn.environment),Am=(i,t,e)=>({...i,...t,number:e||10,name:"",boots:i.boots||im[(e||0)%8]}),s2=i=>{let t=i.role==="Keeper",e=go();return sA.img("p"+i.id+(i.you?Nu().id:"")+(t?"":J.kit),Am(i.look,t?{a:"#22c7b8",b:"#10142e",shorts:"#10142e",socks:"#22c7b8",style:"plain",gloves:"#ffffff",sleeves:!0}:e,i.you?J.number:7),{bg:t?["#22c7b8","#0a4a52"]:[e.a,"#10142e"]})};function Sx(){if(J.season.round>=7)return null;let i=Yu(J.season.round)[0][1];return qu(J,i)}function bn(){let i=Ft("#menu"),t=ss[J.season.div],e=Er(J,0),n=go(),s=Sx(),r=na(J).findIndex(l=>l.i===0)+1;i.hidden=!1;let o="";if(Ei==="home"&&(o=s?`<p class="rd">${t.name} \xB7 Round ${J.season.round+1} of 7 \xB7 ${jo[t.place].name}</p><div class="vs"><div>${la(n,fo(e),58)}<b>${aa(e)}</b><small>Rating ${Zu(J)}</small></div><i>VS</i><div>${la(Wc(J,s.i,J.season.div),fo(s.name),58)}<b>${aa(s.name)}</b><small class="stars">${"\u2605".repeat(s.stars)}<u>${"\u2605".repeat(5-s.stars)}</u></small></div></div><div class="lv" role="group" aria-label="Level">${Rc.map((l,A)=>`<button data-l="${A}" class="${J.level===A?"on":""}" aria-pressed="${J.level===A}">${l.name}</button>`).join("")}</div><div class="playrow"><button data-a="play" class="big">PLAY MATCH</button><button data-a="drill" class="alt">Practice</button></div>`:`<p class="rd">${t.name} \xB7 Season over</p><h2>${r===1?"Champions!":"You finished "+eA(r)}</h2><p>${r<=2&&J.season.div<2?"Up you go: the "+ss[J.season.div+1].name+" and a new stadium are waiting.":J.season.div===2&&r===1?"The best club in the land. Can you do it again?":"Finish in the top two to go up. Train your player, sign someone new and try again."}</p><button data-a="season" class="big">${r<=2&&J.season.div<2?"GO UP":"NEW SEASON"}</button>`),Ei==="team"){let l=Is(J),A=l[js];o=`<div class="field">${l.map((u,h)=>{let f=hl[h];return`<button data-slot="${h}" style="left:${f[2]}%;top:${f[3]}%" class="${js===h?"on":""} ${u.you?"you":""}" aria-pressed="${js===h}" aria-label="${f[0]}: ${u.name}">${$p(u)}<b>${u.name}</b></button>`}).join("")}</div><div class="side"><div class="who"><div><b>${A.name}</b><small>${hl[js][0]}</small></div><div class="sks">${Zp(A)}</div></div>${js===1?`${Cv()}<p class="tip">Every board point is XP. Your coach\u2019s grades add more.</p>`:`<div class="bench">${[...Tr.filter(u=>J.own.includes(u.id)),...Js].map(u=>co(J,u)).filter(u=>u.role==="Keeper"==(js===10)&&u.id!==A.id).sort((u,h)=>ea(h)-ea(u)).map(u=>{let h=l.findIndex(f=>f.id===u.id);return`<button data-put="${u.id}">${$p(u)}<span><b>${u.name}</b><small>${u.role}${h>=0?" \xB7 on the pitch, swap":""}</small></span><span class="sks">${Zp(u)}</span></button>`}).join("")||'<p class="tip">No other keeper yet. Win coins and sign one.</p>'}</div>`}</div>`}if(Ei==="cards"){let l=$o(J),A=Qc(J),u=Tr.filter(d=>J.own.includes(d.id)).map(d=>co(J,d)).sort((d,g)=>Rs(g)-Rs(d)),h=Tr.filter(d=>d.cost&&!J.own.includes(d.id)),f=lo.filter(d=>!J.own.includes(d.id));o=`${l?`<button class="gift" data-a="gift"><i></i><span><b>${l>1?l+" new players":"A new player"} for you!</b><small>Tap to open the pack</small></span></button>`:A?`<p class="tip">Next gift: <b>${jp()?"level "+(Vc(J)+1)+" in the app":"win "+Vc(J)*3+" matches"}</b>. ${jp()?`You are level ${Qu(J)}. Every board point counts.`:`You have won ${J.won}.`}</p>`:'<p class="tip">You have every star. Now make them level 5!</p>'}<div class="cards">${u.map(d=>lf(d,{b:1})).join("")}${h.map(d=>lf(d,{b:1,price:d.cost})).join("")}${f.map(d=>lf(d,{b:1,lock:lo.indexOf(d)+1})).join("")}</div>`}Ei==="cup"&&(o=r2()),Ei==="table"&&(o=`<p class="rd">${t.name} \xB7 top two go up</p><table><thead><tr><th></th><th>Club</th><th>GD</th><th>Pts</th></tr></thead><tbody>${na(J).map((l,A)=>`<tr class="${l.i?"":"me"} ${A===1&&J.season.div<2?"cut":""}"><td>${A+1}</td><td>${la(l.i?Wc(J,l.i,J.season.div):n,fo(Er(J,l.i,J.season.div)),24)} ${aa(Er(J,l.i,J.season.div))}</td><td>${l.gd>0?"+":""}${l.gd}</td><td><b>${l.p}</b></td></tr>`).join("")}</tbody></table>`),Ei==="club"&&(o=`<div class="cl">${la(n,fo(e),70)}<div><b>${aa(e)}</b><small>${J.won} wins in ${J.played} \xB7 ${J.cups.reduce((l,A)=>l+A,0)} cups</small></div></div><div class="row"><button data-n="0" class="alt">${oo[J.name[0]]} \u203A</button><button data-n="1" class="alt">${ao[J.name[1]]} \u203A</button></div><div class="sw">${_n.map((l,A)=>`<button data-kit="${A}" class="${J.kit===A?"on":""}" aria-pressed="${J.kit===A}" aria-label="Kit ${A+1}">${sA.img("k"+A+Nu().id+J.number,Am(Nu().look,l,J.number),{full:!0,bg:["#8fa6e8","#2b3676"]})}</button>`).join("")}</div><div class="row"><button data-a="num" class="alt">Number ${J.number}</button><button data-a="mus" class="alt">${J.music?"Music on":"Music off"}</button><button data-a="snd" class="alt">${J.sound?"Sound on":"Sound off"}</button></div>`);let a=i.querySelector(".panel")?.dataset.t===Ei&&i.querySelector(".bench,.cards")?.scrollTop||0;i.innerHTML=`<header><h1><small>KICKADEMY</small>STADIUM <em>LEAGUE</em></h1><span class="coin" aria-label="${J.coins} coins">${J.coins}</span></header><div class="sp"></div><section class="panel" data-t="${Ei}">${o}</section><nav>${n2.map(([l,A])=>`<button data-t="${l}" class="${Ei===l?"on":""}" ${Ei===l?'aria-current="page"':""}>${A}${l==="team"&&Ou()?'<i class="dot" aria-label="a skill point is waiting"></i>':""}${l==="cards"&&$o(J)?'<i class="dot" aria-label="a gift is waiting"></i>':""}</button>`).join("")}</nav>`;let c=i.querySelector(".bench,.cards");c&&(c.scrollTop=a)}var eA=i=>i+(["","st","nd","rd"][i]||"th");function r2(){if(em)return'<h2>Academy Cup</h2><p class="tip">Here families meet each other\u2019s clubs every week. It opens in the family app, for approved players.</p>';if(!pn)return xl==="error"?'<h2>Academy Cup</h2><p class="tip">The cup didn\u2019t load. Check the connection.</p><button data-a="cuptry" class="big">Try again</button>':ni?'<p class="tip">Loading the cup\u2026</p>':'<h2>Academy Cup</h2><p class="tip">Open the game from the Kickademy app to play the cup.</p>';let i=dl(pn),t=pn.table.find(e=>e.me);return`<p class="rd">Academy Cup \xB7 this week \xB7 five matches${t?` \xB7 you are ${eA(t.place)}`:""}</p><div class="bench cupb">${i.map((e,n)=>{let s=pn.results[e.id],r=Ku(e,J);return`<button data-cup="${n}">${la(_n[e.kit],fo(e.name),34)}<span><b>${aa(e.name)}</b><small>${e.real?"A club from your academy \xB7 rating "+Ju(e):"Guest club"}</small></span><small class="stars">${"\u2605".repeat(r.stars)}<u>${"\u2605".repeat(5-r.stars)}</u></small><em class="pr ${s?s[0]>s[1]?"w":"l":""}">${s?s[0]+"\u2013"+s[1]:"Play"}</em></button>`}).join("")}</div>${pn.table.length?`<table><tbody>${pn.table.slice(0,5).map(e=>`<tr class="${e.me?"me":""}"><td>${e.place}</td><td>${la(_n[e.kit],oo[e.a][0]+ao[e.b][0],22)} ${oo[e.a]} ${ao[e.b]}</td><td>${e.played} played</td><td><b>${e.pts}</b></td></tr>`).join("")}</tbody></table>`:'<p class="tip">No results yet this week. Be the first!</p>'}`}function Tx(i){let t=dl(pn)[i],e=ta(t),n=pn.results[t.id],s=_n[t.kit];Ii(`<div class="meet"><div class="field">${e.map((r,o)=>`<span style="left:${hl[o][2]}%;top:${hl[o][3]}%" class="${r.you?"you":""}">${r.you?sA.img("m"+r.id+t.kit,Am(r.look,Xc(J,t.kit),t.number),{bg:[s.a,"#10142e"]}):$p(r)}<b>${r.name}</b>${r.you?"":`<em>${Rs(r)}</em>`}</span>`).join("")}</div><div class="acts"><div class="mh">${la(s,fo(t.name),46)}<div><b>${aa(t.name)}</b><small>Rating ${Ju(t)} \xB7 you ${Zu(J)}</small></div></div>${(r=>r?`<p class="tip">Watch out for <b>${r.name}</b>${r.power?": "+Hc[r.power][0].toLowerCase():""}.</p>`:"")(e.filter(r=>!r.you).sort((r,o)=>Rs(o)-Rs(r))[0])}<button class="big" data-meet="${i}">${n?"Play a friendly":"Play"}</button>${n?`<p class="tip">Your cup result: ${n[0]}\u2013${n[1]}</p>`:""}<button data-a="shut">Back</button></div></div>`)}var Ex=null;function ca(i=null){if(!zs&&!h2())return hm(()=>ca(i));if(Ex=i,Tl(!0),Oe=ie?c2():i?Ku(i,J):Sx(),!Oe)return Pr();Oe.i=Oe.i||(i?1+i.kit%7:1),Oe.kit=ie?l2():i?Xc(J,i.kit):Wc(J,Oe.i,J.season.div),Ft("#menu").hidden=!0,rm(),Ii(""),Ml="",Sl(ie?ie.foe.place:i?1:ss[J.season.div].place),F=new Ic(Oe,Math.random,i?1:J.level,Qp()),F.clock=150,F.rv=Oe,Object.assign(F.ai[0],Dp(J,ie)),i||(F.ai[0].sp*=Rc[J.level].mate),Ip(J,ie).forEach((e,n)=>F.p[n].pw=n===1?Qp():e),Oe.cup&&Oe.cup.real&&Bp(Oe.cup).forEach((e,n)=>F.p[oe+n].pw=e),Je=F.p.map(e=>new ol({...Ax(e.team,e.i),tex:.5}));for(let e of F.p)xn(Je[e.id].pose,0,e.id,.2);on.position.set(0,lt,0),Ln.length=0,gs=!0,Yt="play",gf=!1,vl=0,Kc=1,pf="",Ft("#n0").textContent=ie?"CREW":fo(Er(J,0)),Ft("#n1").textContent=fo(Oe.name);let t=Oe.kit;Ft("#hud").style.setProperty("--h",go().a),Ft("#hud").style.setProperty("--r",t.a),xo("play"),cm(),lm(1/60),iA("Match: "+Oe.name),J.seen=!0,ps(Oe.name.toUpperCase(),jo[Yp].name+" \xB7 Kick off!")}function o2(i){Ii(`<h2>How to play</h2><ul><li><b>Move</b> Put your thumb on the left side and slide it.</li><li><b>Pass</b> Tap: along the ground, into your friend\u2019s run. Hold: a high ball over the defenders.</li><li><b>Shoot</b> Hold, slide to aim, let go. The ring shows how far off it can go: get free first and don\u2019t hold too long.</li><li><b>Cross</b> Run down the side and Pass turns into Cross. Tap for a head, hold for a low one.</li><li><b>Header, volley</b> When the big button turns green, press it before the ball arrives. Lean the stick to pick a side.</li><li><b>Ball out?</b> Throw-in, corner or goal kick. The big button sends it far, Pass plays it short.</li><li><b>Fouls</b> Sliding in from behind gives a free kick away. Close to goal you shoot it: aim high to go over the wall. For their penalty, lean the stick to pick your keeper\u2019s side.</li><li><b>No ball?</b> The buttons turn into Tackle, Switch and Sprint.</li></ul><button class="big" data-a="go">${i?"Let\u2019s play":"Back to the match"}</button>`)}var a2=(i,t)=>{let e=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),n=e(i),s=e(t);return Ri(n[0]-s[0],n[1]-s[1],n[2]-s[2])<140};function l2(){let i=_n.length,t=(ie.i*3+1)%i,e=0;for(;a2(_n[t].a,ie.kit.a)&&e++<i;)t=(t+1)%i;return _n[t]}function c2(){let i=Xi(1,ie.foe.s/5),t=(e,n)=>e+(n-e)*i;return{id:"crew"+ie.i,i:ie.i+1,name:ie.foe.n,stars:Math.max(1,Math.round(ie.foe.s)),sp:t(.77,.985),think:t(.86,.4),tackle:t(.17,.54),aim:t(.22,.62),gk:t(.38,.85),press:t(.5,1)}}function Cx(i){try{localStorage.setItem(rx,JSON.stringify({v:1,i:ie.i,back:!0,score:i||null}))}catch{}}var ex=()=>{if(zs){window.__left=!0;return}location.replace("../pitch-crew/index.html?v=25")};function A2(){let[i,t]=F.score,e=i>t;if(Cx([i,t]),e&&ni){Ml="Saving board points\u2026";try{ni.postMessage({type:"win",ref:"stadium-"+(ie.i+1)})}catch{}}Ii(`<h2 class="${e?"win":""}">${e?ie.i===5?"City Cup winners!":"You win!":"So close!"}</h2><div class="fin"><b>${i}</b><i>\u2013</i><b>${t}</b></div><p>${e?`${aa(ie.foe.n)} are out. Your team goes through.`:"Train a skill in the city or change your five, and come back."}</p><div class="stat"><span><b>${F.stats.shots}</b>shots</span><span><b>${F.stats.passes}</b>passes</span><span><b>${F.stats.steals}</b>steals</span></div>${e&&ni?`<p id="board" role="status">${Ml}</p>`:""}${e?'<button class="big" data-a="city">Go on</button>':'<button class="big" data-a="again">Play again</button><button data-a="city">Back to the city</button>'}`)}var Px="kickademy.stadiumDrill."+ix,Pt=null,h2=()=>{try{return localStorage.getItem(Px)==="1"}catch{return!0}},rs=(i,t,e,n=0)=>{let s=F.p[i];return s.x=t,s.z=e,s.vx=s.vz=s.v=0,s.yaw=n,s.act=null,s.cool=0,s.go=null,s.run=0,s},ml=i=>{let t=F.ball,e=F.p[i];Object.assign(t,{x:e.x+Ci(e.yaw)*.4,z:e.z+po(e.yaw)*.4,y:lt,vx:0,vy:0,vz:0,curl:0,owner:e,last:e,target:null,shot:null,air:!1,free:0,mouth:!1}),e.team||(F.ctl=i)},fa=[{t:"Move",s:"Slide your thumb on the left. Run to the ring.",btn:null,set(){rs(1,0,-4),ml(1),Pt.spot=[Bi()?0:2.5,3.5]},check:()=>Ri(F.p[1].x-Pt.spot[0],F.p[1].z-Pt.spot[1])<1.1},{t:"Pass",s:"Tap PASS. The ball goes to your friend\u2019s feet.",btn:"pass",set(){rs(1,0,0),rs(3,3,8,Ls),ml(1)},on:i=>i.type==="trap"&&i.p===3},{t:"High pass",s:"Someone is in the way! Hold PASS, then let go.",btn:"pass",set(){rs(1,0,0),rs(3,0,11,Ls),rs(oe+3,0,4.6,Ls),ml(1)},on:i=>i.type==="trap"&&i.p===3&&Pt.high,watch(){F.ball.y>1&&(Pt.high=!0)}},{t:"Shoot",s:"Hold SHOOT, slide to a corner, then let go.",btn:"shoot",set(){rs(1,1.2,Q-9.5),ml(1)},on:i=>i.type==="goal",near:i=>["save","catch","miss","post"].includes(i.type)&&++Pt.tries>=2},{t:"Cross",s:"You are out wide, so PASS is now CROSS. Tap it!",btn:"pass",set(){rs(1,wt-4.4,Q-8.2),rs(2,-2.2,Q-8),ml(1)},on:i=>(i.type==="cross"&&(Pt.sent=!0,Pt.i++,nA()),!1)},{t:"Header",s:"Press the green button before the ball arrives.",btn:"shoot",keep:!0,back:4,on:i=>(i.type==="shot"&&(Pt.shot=!0),Pt.shot&&["goal","save","miss","catch","post"].includes(i.type))},{t:"Win the ball",s:"Run to him and press TACKLE.",btn:"shoot",set(){rs(1,0,.5),rs(oe+3,1.5,5.5,Ls),ml(oe+3),F.ctl=1,F.drill.add(oe+3)},on:i=>["tackle","steal"].includes(i.type)&&F.p[i.p].team===0&&i.won!==!1}];function hm(i){Tl(!0),Oe={...qu({...J,season:{...J.season,div:0}},1),sp:.45,think:2.5,tackle:0,aim:.1,gk:.12,press:.2,i:1},Oe.kit=Xc(J,(J.kit+1)%8),Ft("#menu").hidden=!0,rm(),Ii(""),Sl(ie?ie.foe.place:0),F=new Ic(Oe,Math.random,0,Qp()),F.rv=Oe,Je=F.p.map(t=>new ol({...Ax(t.team,t.i),tex:.5})),on.position.set(0,lt,0),Ln.length=0,gs=!0,Yt="play",gf=!1,ua=!1,vl=0,Kc=1,pf="",xo("play"),document.body.classList.add("drill"),Pt={i:0,then:i,tries:0,t:0},bl(),iA("Practice")}function bl(){let i=fa[Pt.i];if(i.keep)return Pt.i=i.back,bl();F.drill=new Set([1]),F.phase="play",F.pt=0,F.inNet=0,F.set=F.next=F.want=null,F.lost=!1,F.score=[0,0],Tt.on=!1,Fs=null,Fe.jx=Fe.jy=0;for(let t of F.p)t.gk?rs(t.id,0,(t.team?1:-1)*(Q-.8),t.team?Ls:0):rs(t.id,(t.team?-1:1)*(wt-1.5),(t.id%oe-5)*2.2-6,t.team?Ls:0);Pt.high=Pt.sent=Pt.shot=!1,Pt.spot=null,Pt.t=0,Pt.done=0,Pt.lost=0,i.set(),gs=!0,ii.clear(),nA()}function nA(i){let t=fa[Pt.i],e=Ft("#coach");e.hidden=!1,e.innerHTML=`<i>${fa.map((n,s)=>`<u class="${s<Pt.i?"ok":s===Pt.i?"on":""}"></u>`).join("")}</i><b>${i||t.t}</b><span>${i?"":t.s}</span><button data-a="skipdrill">Skip</button>`;for(let n of["shoot","pass","skill"])Ft("#"+n).classList.toggle("glow",!i&&t.btn===n)}function u2(i){if(!Pt||Pt.done)return;let t=fa[Pt.i];t.on&&t.on(i)||t.near&&t.near(i)?(Pt.done=1.3,Xt.win(),nA(["Great!","Nice one!","That\u2019s it!","Super!"][Pt.i%4]),df(F.p[F.ctl].z)):(i.type==="lost"||i.type==="catch"||i.type==="save"||i.type==="trap"&&F.p[i.p].team&&Pt.i<6)&&(Pt.lost=Pt.lost||1.1)}function f2(i){let t=fa[Pt.i];if(Pt.t+=i,t.watch&&t.watch(),!Pt.done&&t.check&&t.check()&&(Pt.done=1.1,Xt.win(),nA("Great!")),Pt.done){if((Pt.done-=i)<=0){if(Pt.i++,Pt.tries=0,Pt.i>=fa.length)return Bx(!0);bl()}return}if(Pt.lost){if((Pt.lost-=i)<=0){nA("Try again"),Pt.lost=0;let e=Pt.i;setTimeout(()=>{Pt&&Pt.i===e&&!Pt.done&&bl()},zs?0:500)}}else!t.keep&&Pt.i&&Pt.i<6&&!F.ball.owner&&Pt.t>3&&Ri(F.ball.vx,F.ball.vz)<.4&&!F.ball.target?Pt.lost=.6:t.keep&&Pt.t>7?Pt.lost=.1:!t.keep&&Pt.i>0&&Pt.i<6&&F.ball.owner===F.p[1]&&F.p[1].z>Q-3&&Pt.i!==3&&bl()}function Bx(){let i=Pt.then;Pt=null,document.body.classList.remove("drill"),Ft("#coach").hidden=!0;for(let t of["shoot","pass","skill"])Ft("#"+t).classList.remove("glow");try{localStorage.setItem(Px,"1")}catch{}i()}var gf=!1;function d2(){if(gf=!0,!zs&&yx<.0185&&sn>0&&tr(Aa,String(sn-1)),ie)return A2();let[i,t]=F.score,e=i>t,n=Oe.cup,s=n&&!(pn&&pn.results[n.id]),r=n?{pay:Rp(J,e,i,s)}:Lp(J,i,t);if(Ti(),$c(),s&&ni){xl=!0;try{ni.postMessage({type:"cup",foe:n.id,goals:i,against:t})}catch{}}if(e&&ni){Ml="Saving board points\u2026";try{ni.postMessage({type:"award"})}catch{}}let o=na(J).findIndex(a=>a.i===0)+1;Ii(`<h2 class="${e?"win":""}">${e?"You win!":"So close!"}</h2><div class="fin"><b>${i}</b><i>\u2013</i><b>${t}</b></div><p id="cupline">${n?s?"Saving your cup result\u2026":"A friendly: the first match of the week is the one that counts.":r.cup?"Champions! "+ss[J.season.div].name+" is yours.":r.end?`The season is over. You finished ${eA(o)}.`:`You are ${eA(o)} in the ${ss[J.season.div].name}.`}</p><div class="stat"><span><b>+${r.pay+(r.cup?100:0)}</b>coins</span><span><b>${F.stats.shots}</b>shots</span><span><b>${F.stats.passes}</b>passes</span><span><b>${F.stats.steals}</b>steals</span></div>${e&&ni?`<p id="board" role="status">${Ml}</p>`:""}${n?'<button class="big" data-a="cupgo">Back to the cup</button><button data-a="cupre">Play them again</button>':`<button class="big" data-a="${r.end?"quit":"again"}">${r.end?"Finish season":"Next match"}</button><button data-a="tbl">See the table</button>`}${$o(J)?'<button class="gift" data-a="gifts"><i></i><span><b>A new player is waiting!</b><small>Open your pack</small></span></button>':""}`)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.disabled)return;let e=t.dataset,n=e.a;if(Lu(),(t.closest("#menu")||t.closest("#sheet"))&&Xt.ui(),e.l&&(J.level=+e.l,Ti(),bn()),e.t&&(Ei=e.t,bn(),Ft("#menu nav .on").focus({preventScroll:!0})),e.slot!==void 0&&(js=+e.slot,bn()),e.put&&ju(J,js,e.put)&&(Ti(),sa(),bn()),e.sign&&zp(J,e.sign)&&(Ti(),Xt.win(),bn(),Jc(e.sign,{fx:"reveal"})),e.card&&Jc(e.card),e.up&&Sp(J,e.up)&&(Ti(),Xt.win(),Xt.skill(),bn(),Jc(e.up,{fx:"boost"})),e.into){let s=Si(e.into),r=Is(J),o=null;for(let a=0;a<11;a++){if(a===1||a===10!=(s.role==="Keeper"))continue;let c={Defender:[0,5,6,7],Midfielder:[3,8,9],Winger:[2,4],Striker:[2,4,9]}[s.role]||[10],l=ea(r[a])+(c.includes(a)?0:9);(!o||l<o[1])&&(o=[a,l])}o&&ju(J,o[0],e.into)&&(Ti(),Xt.win(),sa(),js=o[0],Ii(""),Ei="team",bn())}if(e.hero&&(Sv(e.hero),sa(),bn()),e.kit!==void 0&&(J.kit=+e.kit,Ti(),sa(),bn()),e.n&&(J.name[+e.n]=(J.name[+e.n]+1)%8,Ti(),bn()),n==="mus"&&(J.music=!J.music,Ti(),Uu(J.music),Yt==="menu"?bn():_l(!0)),n==="snd"&&(J.sound=!J.sound,Ti(),Fu(J.sound),Yt==="menu"?bn():_l(!0)),n==="num"&&(J.number=J.number%99+1,Ti(),t.textContent="Number "+J.number,clearTimeout(nx),nx=setTimeout(()=>{Yt==="menu"&&sa()},300)),n==="season"&&(Fp(J),Ti(),Pr()),(n==="play"||n==="again")&&ca(),n==="go"&&_l(!1),n==="how"&&o2(!1),n==="skipdrill"&&Pt)return Bx();if(n==="drill")return hm(()=>Pr());if(n==="city")return ex();if(n==="quit"){if(Pt){document.body.classList.remove("drill"),Ft("#coach").hidden=!0,Pt=null;for(let s of["shoot","pass","skill"])Ft("#"+s).classList.remove("glow")}if(ie)return Cx(),ex();Pr()}if(n==="tbl"&&Pr("table"),n==="gifts"&&Pr("cards"),n==="shut"&&Ii(""),n==="reload")return location.reload();if(n==="gift"&&bx(),n==="open"&&Mx(),n==="cupgo"&&Pr("cup"),n==="cupre"&&ca(Ex),n==="cuptry"&&ni&&(xl=!1,ni.postMessage({type:"club"}),bn()),e.cup!==void 0){let s=dl(pn)[+e.cup];s.real?Tx(+e.cup):ca(s)}e.meet!==void 0&&ca(dl(pn)[+e.meet])});var nx;addEventListener("kickademy:grow",()=>{if(Xt.win(),Yt==="menu"){let i=Ft(".who .sks");i&&js===1&&(i.innerHTML=Zp(Is(J)[1])),Ou()||Ft("nav [data-t=team] .dot")?.remove()}});kS();zS().catch(i=>{console.error(i),Ft("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});zs&&(window.__g={fromApp:ox,get cup(){return pn},setPlace:Sl,K:Up,store:Ti,scene:Wn,get trail(){return ii},get sim(){return F},get mode(){return Yt},au:wp,get aim(){return Tt},inp:Fe,keys:Dn,tick:lm,draw:Xp,play:ca,shootDown:qp,endAim:Af,passDown:Kp,passUp:hf,ballAt(i){on.position.set(...i)},camAt(i,t,e){Yt="look",nn.position.set(...i),nn.fov=e,nn.updateProjectionMatrix(),nn.lookAt(...t),Xp()},skillDown:Jp,setAuto(i){fx=i},setLv(i){sn=i,tA()},info:vs.info,S:J,cam:nn,world:en,get players(){return Je},toMenu:Pr,meet:Tx,cardSheet:Jc,openPack:Mx,giftSheet:bx,startReplay:gx,faces:sA,startDrill:hm,step0:bl,STEPS:fa,get drill(){return Pt},C:tn});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
