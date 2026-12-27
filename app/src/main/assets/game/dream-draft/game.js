(()=>{var Ex=Object.defineProperty;var Rx=(n,e)=>{for(var t in e)Ex(n,t,{get:e[t],enumerable:!0})};var Gd={};Rx(Gd,{CONTACT:()=>fu,DIVE_AT:()=>xg,KICKLEN:()=>zd,angle:()=>Pd,cheer:()=>Bd,dive:()=>Fd,holdBall:()=>Aw,idle:()=>Is,key:()=>Mt,lerpPose:()=>kl,mix:()=>ze,poke:()=>Rw,run:()=>Ld,sat:()=>ar,slide:()=>Nd,ss:()=>qe,stepover:()=>Od,strideRate:()=>Id,strike:()=>Dd,stumble:()=>Ud,throwBall:()=>Ew});var Wm=0,Ef=1,qm=2;var $r=1,Xm=2,Ja=3,Rs=0,Xt=1,Et=2,Zr=0,$a=1,$i=2,Rf=3,Cf=4,jm=5;var Qr=100,Km=101,Ym=102,Jm=103,$m=104,Zm=200,Qm=201,e0=202,t0=203,kf=204,Pf=205,n0=206,i0=207,s0=208,r0=209,a0=210,o0=211,l0=212,c0=213,h0=214,Lc=0,Ic=1,zc=2,Da=3,Dc=4,Fc=5,Nc=6,Uc=7,ch=0,u0=1,f0=2,Cs=0,Lf=1,If=2,zf=3,Df=4,Ff=5,Nf=6,ml=7,xf="attached",d0="detached",Uf=300,ea=301,Za=302,hh=303,uh=304,Ln=1e3,Xi=1001,Oc=1002,In=1003,p0=1004;var gl=1005;var Nn=1006,fh=1007;var ci=1008;var Zn=1009,Of=1010,Bf=1011,Qa=1012,dh=1013,us=1014,Ii=1015,fs=1016,ph=1017,mh=1018,ta=1020,Gf=35902,Vf=35899,Hf=1021,Wf=1022,xi=1023,Js=1026,Qs=1027,gh=1028,bh=1029,Er=1030,xh=1031;var vh=1033,bl=33776,xl=33777,vl=33778,yl=33779,yh=35840,_h=35841,wh=35842,Mh=35843,Sh=36196,Th=37492,Ah=37496,Eh=37488,Rh=37489,_l=37490,Ch=37491,kh=37808,Ph=37809,Lh=37810,Ih=37811,zh=37812,Dh=37813,Fh=37814,Nh=37815,Uh=37816,Oh=37817,Bh=37818,Gh=37819,Vh=37820,Hh=37821,Wh=36492,qh=36494,Xh=36495,jh=36283,Kh=36284,wl=36285,Yh=36286;var Jo=2300,Bc=2301,Cc=2302,vf=2303,yf=2400,_f=2401,wf=2402;var m0=3200;var Ml=0,g0=1,er="",qt="srgb",$o="srgb-linear",Zo="linear",At="srgb";var kc=7680;var b0=519,x0=512,v0=513,y0=514,qf=515,_0=516,w0=517,Xf=518,jf=519,Kf=35044;var Yf="300 es",ji=2e3,Fa=2001;function Cx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function M0(){let n=Na("canvas");return n.style.display="block",n}var rm={},Ua=null;function Qo(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function S0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=S0(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=S0(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jo(...n){let e=n.join(" ");e in rm||(rm[e]=!0,Ve(...n))}function T0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var A0={[Lc]:Lc,[zc]:Nc,[Dc]:Dc,[Da]:Fc,[Ic]:Ic,[Nc]:zc,[Uc]:Uc,[Fc]:Da},Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],am=1234567,Ko=Math.PI/180,Oa=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Jf(n,e){return(n%e+e)%e}function Px(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lx(n,e,t){return n!==e?(t-n)/(e-n):0}function Yo(n,e,t){return(1-t)*n+t*e}function Ix(n,e,t,i){return Yo(n,e,1-Math.exp(-t*i))}function zx(n,e=1){return e-Math.abs(Jf(n,e*2)-e)}function Dx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ux(n,e){return n+Math.random()*(e-n)}function Ox(n){return n*(.5-Math.random())}function Bx(n){n!==void 0&&(am=n);let e=am+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gx(n){return n*Ko}function Vx(n){return n*Oa}function Hx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $f(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*f,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*d,o*h,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(n,e){if(e.constructor===Float32Array)return n;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qf(n,e){if(e.constructor===Float32Array)return n;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var $h={DEG2RAD:Ko,RAD2DEG:Oa,generateUUID:tr,clamp:lt,euclideanModulo:Jf,mapLinear:Px,inverseLerp:Lx,lerp:Yo,damp:Ix,pingpong:zx,smoothstep:Dx,smootherstep:Fx,randInt:Nx,randFloat:Ux,randFloatSpread:Ox,seededRandom:Bx,degToRad:Gx,radToDeg:Vx,isPowerOfTwo:Hx,ceilPowerOfTwo:Wx,floorPowerOfTwo:$f,setQuaternionFromProperEuler:qx,normalize:Qf,denormalize:Zf},rd=class rd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rd.prototype.isVector2=!0;var We=rd,gi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||c!==u||l!==d||h!==m){let g=c*u+l*d+h*m+f*b;g<0&&(u=-u,d=-d,m=-m,b=-b,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+b*o}else{c=c*p+u*o,l=l*p+d*o,h=h*p+m*o,f=f*p+b*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ad=class ad{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(om.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(om.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ad.prototype.isVector3=!0;var U=ad,qu=new U,om=new gi,od=class od{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],b=s[0],g=s[3],p=s[6],v=s[1],S=s[4],y=s[7],A=s[2],E=s[5],x=s[8];return r[0]=a*b+o*v+c*A,r[3]=a*g+o*S+c*E,r[6]=a*p+o*y+c*x,r[1]=l*b+h*v+f*A,r[4]=l*g+h*S+f*E,r[7]=l*p+h*y+f*x,r[2]=u*b+d*v+m*A,r[5]=u*g+d*S+m*E,r[8]=u*p+d*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*l-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};od.prototype.isMatrix3=!0;var Ze=od,Xu=new Ze,lm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xx(){let n={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=za(s.r),s.g=za(s.g),s.b=za(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$o]:{primaries:e,whitePoint:i,transfer:Zo,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:At,toXYZ:lm,fromXYZ:cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var ft=Xx();function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ma,Gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ma===void 0&&(ma=Na("canvas")),ma.width=e.width,ma.height=e.height;let s=ma.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ma}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ys(t[i]/255)*255):t[i]=Ys(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jx=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ju(s[a].image)):r.push(ju(s[a]))}else r=ju(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Kx=0,Ku=new U,mn=class n extends Ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=Nn,a=ci,o=xi,c=Zn,l=n.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=tr(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Uf;mn.DEFAULT_ANISOTROPY=1;var ld=class ld{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(d+1)/2,A=(p+1)/2,E=(h+u)/4,x=(f+b)/4,w=(m+g)/4;return S>y&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=x/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ld.prototype.isVector4=!0;var dt=ld,Vc=class extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},jr=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lh=class lh{constructor(e,t,i,s,r,a,o,c,l,h,f,u,d,m,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,f,u,d,m,b,g)}set(e,t,i,s,r,a,o,c,l,h,f,u,d,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ga.setFromMatrixColumn(e,0).length(),r=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,b=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,b=l*f;t[0]=u+b*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,b=l*f;t[0]=u-b*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,b=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+b,t[1]=c*f,t[5]=b*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+b,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yx,e,Jx)}lookAt(e,t,i){let s=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),mr.crossVectors(i,Ri),mr.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),mr.crossVectors(i,Ri)),mr.normalize(),nc.crossVectors(Ri,mr),s[0]=mr.x,s[4]=nc.x,s[8]=Ri.x,s[1]=mr.y,s[5]=nc.y,s[9]=Ri.y,s[2]=mr.z,s[6]=nc.z,s[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],b=i[6],g=i[10],p=i[14],v=i[3],S=i[7],y=i[11],A=i[15],E=s[0],x=s[4],w=s[8],R=s[12],T=s[1],P=s[5],I=s[9],F=s[13],L=s[2],G=s[6],j=s[10],V=s[14],ie=s[3],z=s[7],B=s[11],q=s[15];return r[0]=a*E+o*T+c*L+l*ie,r[4]=a*x+o*P+c*G+l*z,r[8]=a*w+o*I+c*j+l*B,r[12]=a*R+o*F+c*V+l*q,r[1]=h*E+f*T+u*L+d*ie,r[5]=h*x+f*P+u*G+d*z,r[9]=h*w+f*I+u*j+d*B,r[13]=h*R+f*F+u*V+d*q,r[2]=m*E+b*T+g*L+p*ie,r[6]=m*x+b*P+g*G+p*z,r[10]=m*w+b*I+g*j+p*B,r[14]=m*R+b*F+g*V+p*q,r[3]=v*E+S*T+y*L+A*ie,r[7]=v*x+S*P+y*G+A*z,r[11]=v*w+S*I+y*j+A*B,r[15]=v*R+S*F+y*V+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],b=e[7],g=e[11],p=e[15],v=c*d-l*u,S=o*d-l*f,y=o*u-c*f,A=a*d-l*h,E=a*u-c*h,x=a*f-o*h;return t*(b*v-g*S+p*y)-i*(m*v-g*A+p*E)+s*(m*S-b*A+p*x)-r*(m*y-b*E+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=t*o-i*a,S=t*c-s*a,y=t*l-r*a,A=i*c-s*o,E=i*l-r*o,x=s*l-r*c,w=h*b-f*m,R=h*g-u*m,T=h*p-d*m,P=f*g-u*b,I=f*p-d*b,F=u*p-d*g,L=v*F-S*I+y*P+A*T-E*R+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*F-c*I+l*P)*G,e[1]=(s*I-i*F-r*P)*G,e[2]=(b*x-g*E+p*A)*G,e[3]=(u*E-f*x-d*A)*G,e[4]=(c*T-a*F-l*R)*G,e[5]=(t*F-s*T+r*R)*G,e[6]=(g*y-m*x-p*S)*G,e[7]=(h*x-u*y+d*S)*G,e[8]=(a*I-o*T+l*w)*G,e[9]=(i*T-t*I-r*w)*G,e[10]=(m*E-b*y+p*v)*G,e[11]=(f*y-h*E-d*v)*G,e[12]=(o*R-a*P-c*w)*G,e[13]=(t*P-i*R+s*w)*G,e[14]=(b*S-m*A-g*v)*G,e[15]=(h*A-f*S+u*v)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,b=a*h,g=a*f,p=o*f,v=c*l,S=c*h,y=c*f,A=i.x,E=i.y,x=i.z;return s[0]=(1-(b+p))*A,s[1]=(d+y)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+p))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+S)*x,s[9]=(g-v)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ga.set(s[0],s[1],s[2]).length(),o=ga.set(s[4],s[5],s[6]).length(),c=ga.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rs.copy(this);let l=1/a,h=1/o,f=1/c;return rs.elements[0]*=l,rs.elements[1]*=l,rs.elements[2]*=l,rs.elements[4]*=h,rs.elements[5]*=h,rs.elements[6]*=h,rs.elements[8]*=f,rs.elements[9]*=f,rs.elements[10]*=f,t.setFromRotationMatrix(rs),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ji,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===ji)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Fa)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ji,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===ji)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Fa)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};lh.prototype.isMatrix4=!0;var et=lh,ga=new U,rs=new et,Yx=new U(0,0,0),Jx=new U(1,1,1),mr=new U,nc=new U,Ri=new U,hm=new et,um=new gi,Ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return um.setFromEuler(this),this.setFromQuaternion(um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var el=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$x=0,fm=new U,ba=new gi,Hs=new et,ic=new U,No=new U,Zx=new U,Qx=new gi,dm=new U(1,0,0),pm=new U(0,1,0),mm=new U(0,0,1),gm={type:"added"},e1={type:"removed"},xa={type:"childadded",child:null},Yu={type:"childremoved",child:null},nn=class n extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Ki,i=new gi,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Ze}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(pm,e)}rotateZ(e){return this.rotateOnAxis(mm,e)}translateOnAxis(e,t){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(pm,e)}translateZ(e){return this.translateOnAxis(mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(No,ic,this.up):Hs.lookAt(ic,No,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(Hs),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gm),xa.child=e,this.dispatchEvent(xa),xa.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e1),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gm),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,Zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new U(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ju(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Jf(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ju(a,r,e+1/3),this.g=Ju(a,r,e),this.b=Ju(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=E0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return ft.workingToColorSpace(Yn.copy(this),e),Math.round(lt(Yn.r*255,0,255))*65536+Math.round(lt(Yn.g*255,0,255))*256+Math.round(lt(Yn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=qt){ft.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(sc);let i=Yo(gr.h,sc.h,t),s=Yo(gr.s,sc.s,t),r=Yo(gr.l,sc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ke;ke.NAMES=E0;var As=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},as=new U,Ws=new U,$u=new U,qs=new U,va=new U,ya=new U,bm=new U,Zu=new U,Qu=new U,ef=new U,tf=new dt,nf=new dt,sf=new dt,Ks=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),as.subVectors(e,t),s.cross(as);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){as.subVectors(s,t),Ws.subVectors(i,t),$u.subVectors(e,t);let a=as.dot(as),o=as.dot(Ws),c=as.dot($u),l=Ws.dot(Ws),h=Ws.dot($u),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,qs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qs.x),c.addScaledVector(a,qs.y),c.addScaledVector(o,qs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,i),sf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tf,r.x),a.addScaledVector(nf,r.y),a.addScaledVector(sf,r.z),a}static isFrontFacing(e,t,i,s){return as.subVectors(i,t),Ws.subVectors(e,t),as.cross(Ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),as.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;va.subVectors(s,i),ya.subVectors(r,i),Zu.subVectors(e,i);let c=va.dot(Zu),l=ya.dot(Zu);if(c<=0&&l<=0)return t.copy(i);Qu.subVectors(e,s);let h=va.dot(Qu),f=ya.dot(Qu);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(va,a);ef.subVectors(e,r);let d=va.dot(ef),m=ya.dot(ef);if(m>=0&&d<=m)return t.copy(r);let b=d*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ya,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return bm.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(bm,o);let p=1/(g+b+u);return a=b*p,o=u*p,t.copy(i).addScaledVector(va,a).addScaledVector(ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,os):os.fromBufferAttribute(r,a),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rc.copy(i.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),ac.subVectors(this.max,Uo),_a.subVectors(e.a,Uo),wa.subVectors(e.b,Uo),Ma.subVectors(e.c,Uo),br.subVectors(wa,_a),xr.subVectors(Ma,wa),Hr.subVectors(_a,Ma);let t=[0,-br.z,br.y,0,-xr.z,xr.y,0,-Hr.z,Hr.y,br.z,0,-br.x,xr.z,0,-xr.x,Hr.z,0,-Hr.x,-br.y,br.x,0,-xr.y,xr.x,0,-Hr.y,Hr.x,0];return!rf(t,_a,wa,Ma,ac)||(t=[1,0,0,0,1,0,0,0,1],!rf(t,_a,wa,Ma,ac))?!1:(oc.crossVectors(br,xr),t=[oc.x,oc.y,oc.z],rf(t,_a,wa,Ma,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new U,new U,new U,new U,new U,new U,new U,new U],os=new U,rc=new cs,_a=new U,wa=new U,Ma=new U,br=new U,xr=new U,Hr=new U,Uo=new U,ac=new U,oc=new U,Wr=new U;function rf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wr.fromArray(n,r);let o=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),c=e.dot(Wr),l=t.dot(Wr),h=i.dot(Wr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var pn=new U,lc=new We,n1=0,tt=class extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kf,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var tl=class extends tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nl=class extends tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},i1=new cs,Oo=new U,af=new U,li=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):i1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(af)),this.expandByPoint(Oo.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s1=0,qi=new et,of=new nn,Sa=new U,Ci=new cs,Bo=new cs,Pn=new U,bt=class n extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?nl:tl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(Ci.min,Bo.min),Ci.expandByPoint(Pn),Pn.addVectors(Ci.max,Bo.max),Ci.expandByPoint(Pn)):(Ci.expandByPoint(Bo.min),Ci.expandByPoint(Bo.max))}Ci.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Pn.fromBufferAttribute(o,l),c&&(Sa.fromBufferAttribute(e,l),Pn.add(Sa)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new U,c[R]=new U;let h=new U,f=new U,u=new U,d=new We,m=new We,b=new We,g=new U,p=new U;function v(R,T,P){l[R]=l[T]=l[P]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),b.fromBufferAttribute(r,P),f.sub(h),u.sub(h),m.sub(d),b.sub(d);let I=1/(m.x*b.y-b.x*m.y);isFinite(I)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(I),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(I),o[R].add(g),o[T].add(g),o[P].add(g),c[R].add(p),c[T].add(p),c[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,T=S.length;R<T;++R){let P=S[R],I=P.start,F=P.count;for(let L=I,G=I+F;L<G;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new U,A=new U,E=new U,x=new U;function w(R){E.fromBufferAttribute(s,R),x.copy(E);let T=o[R];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),A.crossVectors(x,T);let I=A.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,T=i.count;R<T;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,f=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)u[m++]=l[d++]}return new tt(u,h,f)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kf,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function xm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=tr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new U,bi=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.data.array)}},lf=new U,r1=new U,a1=new Ze,ls=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lf.subVectors(i,t).cross(r1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a1.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o1=0,Yi=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=$a,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kf,this.blendDst=Pf,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ls().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yr=class extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ta,Go=new U,Aa=new U,Ea=new U,Ra=new We,Vo=new We,R0=new et,cc=new U,Ho=new U,hc=new U,vm=new We,cf=new We,ym=new We,Kr=class extends nn{constructor(e=new yr){if(super(),this.isSprite=!0,this.type="Sprite",Ta===void 0){Ta=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pi(t,5);Ta.setIndex([0,1,2,0,2,3]),Ta.setAttribute("position",new bi(i,3,0,!1)),Ta.setAttribute("uv",new bi(i,2,3,!1))}this.geometry=Ta,this.material=e,this.center=new We(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Aa.setFromMatrixScale(this.matrixWorld),R0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Aa.multiplyScalar(-Ea.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;uc(cc.set(-.5,-.5,0),Ea,a,Aa,s,r),uc(Ho.set(.5,-.5,0),Ea,a,Aa,s,r),uc(hc.set(.5,.5,0),Ea,a,Aa,s,r),vm.set(0,0),cf.set(1,0),ym.set(1,1);let o=e.ray.intersectTriangle(cc,Ho,hc,!1,Go);if(o===null&&(uc(Ho.set(-.5,.5,0),Ea,a,Aa,s,r),cf.set(0,1),o=e.ray.intersectTriangle(cc,hc,Ho,!1,Go),o===null))return;let c=e.ray.origin.distanceTo(Go);c<e.near||c>e.far||t.push({distance:c,point:Go.clone(),uv:Ks.getInterpolation(Go,cc,Ho,hc,vm,cf,ym,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function uc(n,e,t,i,s,r){Ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Vo.x=r*Ra.x-s*Ra.y,Vo.y=s*Ra.x+r*Ra.y):Vo.copy(Ra),n.copy(e),n.x+=Vo.x,n.y+=Vo.y,n.applyMatrix4(R0)}var js=new U,hf=new U,fc=new U,dc=new U,Va=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,js)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=js.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(js.copy(this.origin).addScaledVector(this.direction,t),js.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hf.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(hf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fc),o=dc.dot(this.direction),c=-dc.dot(fc),l=dc.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hf).addScaledVector(fc,u),d}intersectSphere(e,t){if(e.radius<0)return null;js.subVectors(e.center,this.origin);let i=js.dot(this.direction),s=js.dot(js)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,js)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,y=Math.abs(c),A=Math.abs(l),E=Math.abs(h),x,w,R,T,P,I,F,L,G,j,V,ie;if(y>=A&&y>=E?(R=c,I=f,G=m,ie=p,c>=0?(x=l,w=h,T=u,P=d,F=b,L=g,j=v,V=S):(x=h,w=l,T=d,P=u,F=g,L=b,j=S,V=v)):A>=E?(R=l,I=u,G=b,ie=v,l>=0?(x=h,w=c,T=d,P=f,F=g,L=m,j=S,V=p):(x=c,w=h,T=f,P=d,F=m,L=g,j=p,V=S)):(R=h,I=d,G=g,ie=S,h>=0?(x=c,w=l,T=f,P=u,F=m,L=b,j=p,V=v):(x=l,w=c,T=u,P=f,F=b,L=m,j=v,V=p)),R===0)return null;let z=x/R,B=w/R,q=1/R,re=T-z*I,Se=P-B*I,Y=F-z*G,ae=L-B*G,de=j-z*ie,Ee=V-B*ie,Me=de*ae-Ee*Y,je=re*Ee-Se*de,Ot=Y*Se-ae*re;if(s){if(Me<0||je<0||Ot<0)return null}else if((Me<0||je<0||Ot<0)&&(Me>0||je>0||Ot>0))return null;let Ue=Me+je+Ot;if(Ue===0)return null;let mt=q*(Me*I+je*G+Ot*ie);return(Ue>0?mt<0:mt>0)?null:this.at(mt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_m=new et,qr=new Va,pc=new li,wm=new U,mc=new U,gc=new U,bc=new U,uf=new U,xc=new U,Mm=new U,vc=new U,Ke=class extends nn{constructor(e=new bt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(uf.fromBufferAttribute(f,e),a?xc.addScaledVector(uf,h):xc.addScaledVector(uf.sub(t),h))}t.add(xc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),qr.copy(e.ray).recast(e.near),!(pc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(pc,wm)===null||qr.origin.distanceToSquared(wm)>(e.far-e.near)**2))&&(_m.copy(r).invert(),qr.copy(e.ray).applyMatrix4(_m),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=S;y<A;y+=3){let E=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=yc(this,p,e,i,l,h,f,E,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=yc(this,a,e,i,l,h,f,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let g=u[m],p=a[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,A=S;y<A;y+=3){let E=y,x=y+1,w=y+2;s=yc(this,p,e,i,l,h,f,E,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let g=m,p=b;g<p;g+=3){let v=g,S=g+1,y=g+2;s=yc(this,a,e,i,l,h,f,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function l1(n,e,t,i,s,r,a,o){let c;if(e.side===Xt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Rs,o),c===null)return null;vc.copy(o),vc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(vc);return l<t.near||l>t.far?null:{distance:l,point:vc.clone(),object:n}}function yc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,mc),n.getVertexPosition(c,gc),n.getVertexPosition(l,bc);let h=l1(n,e,t,i,mc,gc,bc,Mm);if(h){let f=new U;Ks.getBarycoord(Mm,mc,gc,bc,f),s&&(h.uv=Ks.getInterpolatedAttribute(s,o,c,l,f,new We)),r&&(h.uv1=Ks.getInterpolatedAttribute(r,o,c,l,f,new We)),a&&(h.normal=Ks.getInterpolatedAttribute(a,o,c,l,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};Ks.getNormal(mc,gc,bc,u.normal),h.face=u,h.barycoord=f}return h}var Wo=new dt,Sm=new dt,Tm=new dt,c1=new dt,Am=new et,_c=new U,ff=new li,Em=new et,df=new Va,il=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xf,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cs),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ff.copy(this.boundingSphere),ff.applyMatrix4(s),e.ray.intersectsSphere(ff)!==!1&&(Em.copy(s).invert(),df.copy(e.ray).applyMatrix4(Em),!(this.boundingBox!==null&&df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===d0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Sm.fromBufferAttribute(s.attributes.skinIndex,e),Tm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wo.copy(t),t.set(0,0,0,0)):(Wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Tm.getComponent(r);if(a!==0){let o=Sm.getComponent(r);Am.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(c1.copy(Wo).applyMatrix4(Am),a)}}return t.isVector4&&(t.w=Wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wa=class extends mn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=In,h=In,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rm=new et,h1=new et,sl=class n{constructor(e=[],t=[]){this.uuid=tr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:h1;Rm.multiplyMatrices(o,t[r]),Rm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wa(t,e,e,xi,Ii);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Un=class extends tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new et,Cm=new et,wc=[],km=new cs,u1=new et,qo=new Ke,Xo=new li,rl=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),km.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(km)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Xo.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),Cm.multiplyMatrices(i,Ca),qo.matrixWorld=Cm,qo.raycast(e,wc);for(let a=0,o=wc.length;a<o;a++){let c=wc[a];c.instanceId=r,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,gh,Ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xr=new li,f1=new We(.5,.5),Mc=new U,_r=class{constructor(e=new ls,t=new ls,i=new ls,s=new ls,r=new ls,a=new ls){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],b=r[9],g=r[10],p=r[11],v=r[12],S=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,p-m,A-v).normalize(),s[1].setComponents(l+a,d+h,p+m,A+v).normalize(),s[2].setComponents(l+o,d+f,p+b,A+S).normalize(),s[3].setComponents(l-o,d-f,p-b,A-S).normalize(),i)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(l-c,d-u,p-g,A-y).normalize();else if(s[4].setComponents(l-c,d-u,p-g,A-y).normalize(),t===ji)s[5].setComponents(l+c,d+u,p+g,A+y).normalize();else if(t===Fa)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);let t=f1.distanceTo(e.center);return Xr.radius=.7071067811865476+t,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pm=new et,Wc=class n{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _r),i[s].setFromProjectionMatrix(Pm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _r),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qc=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lm=new et,Mf=new Va,Sc=new li,Tc=new U,qa=class extends nn{constructor(e=new bt,t=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;Lm.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(Lm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,b=d;m<b;m++){let g=l.getX(m);Tc.fromBufferAttribute(f,g),Im(Tc,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,b=d;m<b;m++)Tc.fromBufferAttribute(f,m),Im(Tc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Im(n,e,t,i,s,r,a){let o=Mf.distanceSqToPoint(n);if(o<t){let c=new U;Mf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var al=class extends mn{constructor(e=[],t=ea,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ji=class extends mn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends mn{constructor(e,t,i=us,s,r,a,o=In,c=In,l,h=Js,f=1){if(h!==Js&&h!==Qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ol=class extends $s{constructor(e,t=us,i=ea,s,r,a=In,o=In,c,l=Js){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class n extends bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function m(b,g,p,v,S,y,A,E,x,w,R){let T=y/x,P=A/w,I=y/2,F=A/2,L=E/2,G=x+1,j=w+1,V=0,ie=0,z=new U;for(let B=0;B<j;B++){let q=B*P-F;for(let re=0;re<G;re++){let Se=re*T-I;z[b]=Se*v,z[g]=q*S,z[p]=L,l.push(z.x,z.y,z.z),z[b]=0,z[g]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),f.push(re/x),f.push(1-B/w),V+=1}}for(let B=0;B<w;B++)for(let q=0;q<x;q++){let re=u+q+G*B,Se=u+q+G*(B+1),Y=u+(q+1)+G*(B+1),ae=u+(q+1)+G*B;c.push(re,Se,ae),c.push(Se,Y,ae),ie+=6}o.addGroup(d,ie,R),d+=ie,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cl=class n extends bt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,m=i*2+r,b=s+1,g=new U,p=new U;for(let v=0;v<=m;v++){let S=0,y=0,A=0,E=0;if(v<=i){let R=v/i,T=R*Math.PI/2;y=-h-e*Math.cos(T),A=e*Math.sin(T),E=-e*Math.cos(T),S=R*f}else if(v<=i+r){let R=(v-i)/r;y=-h+R*t,A=e,E=0,S=f+R*u}else{let R=(v-i-r)/i,T=R*Math.PI/2;y=h+e*Math.sin(T),A=e*Math.cos(T),E=e*Math.sin(T),S=f+u+R*f}let x=Math.max(0,Math.min(1,S/d)),w=0;v===0?w=.5/s:v===m&&(w=-.5/s);for(let R=0;R<=s;R++){let T=R/s,P=T*Math.PI*2,I=Math.sin(P),F=Math.cos(P);p.x=-A*F,p.y=y,p.z=A*I,o.push(p.x,p.y,p.z),g.set(-A*F,E,A*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(T+w,x)}if(v>0){let R=(v-1)*b;for(let T=0;T<s;T++){let P=R+T,I=R+T+1,F=v*b+T,L=v*b+T+1;a.push(P,I,F),a.push(I,L,F)}}}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wr=class n extends bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new We;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class n extends bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,b=[],g=i/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function v(){let y=new U,A=new U,E=0,x=(t-e)/i;for(let w=0;w<=r;w++){let R=[],T=w/r,P=T*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,L=F*c+o,G=Math.sin(L),j=Math.cos(L);A.x=P*G,A.y=-T*i+g,A.z=P*j,f.push(A.x,A.y,A.z),y.set(G,x,j).normalize(),u.push(y.x,y.y,y.z),d.push(F,1-T),R.push(m++)}b.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=b[R][w],P=b[R+1][w],I=b[R+1][w+1],F=b[R][w+1];(e>0||R!==0)&&(h.push(T,P,F),E+=3),(t>0||R!==r-1)&&(h.push(P,I,F),E+=3)}l.addGroup(p,E,0),p+=E}function S(y){let A=m,E=new We,x=new U,w=0,R=y===!0?e:t,T=y===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),m++;let P=m;for(let I=0;I<=s;I++){let L=I/s*c+o,G=Math.cos(L),j=Math.sin(L);x.x=R*j,x.y=g*T,x.z=R*G,f.push(x.x,x.y,x.z),u.push(0,T,0),E.x=G*.5+.5,E.y=j*.5*T+.5,d.push(E.x,E.y),m++}for(let I=0;I<s;I++){let F=A+I,L=P+I;y===!0?h.push(L,L+1,F):h.push(L+1,L,F),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new We:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],a=[],o=new U,c=new et;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function ed(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var zm=new U,Dm=new U,pf=new ed,mf=new ed,gf=new ed,Xa=class extends Xc{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Dm.subVectors(s[0],s[1]).add(s[0]),l=Dm);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),pf.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,m,b,g),mf.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,m,b,g),gf.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),mf.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),gf.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(pf.calc(c),mf.calc(c),gf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var _t=class n extends bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let v=p*u-a;for(let S=0;S<l;S++){let y=S*f-r;m.push(y,-v,0),b.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let S=v+l*p,y=v+l*(p+1),A=v+1+l*(p+1),E=v+1+l*p;d.push(S,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ja=class n extends bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new U,m=new We;for(let b=0;b<=s;b++){for(let g=0;g<=i;g++){let p=r+g/i*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let b=0;b<s;b++){let g=b*(i+1);for(let p=0;p<i;p++){let v=p+g,S=v,y=v+i+1,A=v+i+2,E=v+1;o.push(S,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $n=class n extends bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new U,u=new U,d=[],m=[],b=[],g=[];for(let p=0;p<=i;p++){let v=[],S=p/i,y=a+S*o,A=e*Math.cos(y),E=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let R=w/t,T=s+R*r;f.x=-E*Math.cos(T),f.y=A,f.z=E*Math.sin(T),m.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),g.push(R+x,1-S),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let S=h[p][v+1],y=h[p][v],A=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&d.push(S,y,E),(p!==i-1||c<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hl=class extends Yi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function na(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Fm(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=na(n[t]);for(let s in i)e[s]=i[s]}return e}function Fm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function d1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var C0={clone:na,merge:Qn},p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=m1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=d1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new We().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jc=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yr=class extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=ch,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kc=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ka(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ac(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends Mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yf,endingEnd:yf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _f:r=e,o=2*t-i;break;case wf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _f:a=e,c=2*i-t;break;case wf:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),b=m*m,g=b*m,p=-u*g+2*u*b-u*m,v=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,S=(-1-d)*g+(1.5+d)*b+.5*m,y=d*g-d*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[l+A]+S*a[c+A]+y*a[f+A];return r}},$c=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Zc=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Mr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-t)/(s-t),b=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let b=a[l+m],g=a[c+m],p=d*u+m*2,v=f[p],S=f[p+1],y=e*u+m*2,A=h[y],E=h[y+1],x=b1(i,t,v,A,s);r[m]=k0(x,b,S,E,g)}return r}};function k0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function g1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function b1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=k0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=g1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ac(e.settings)&&(i.settings={inTangents:ka(e.settings.inTangents,Array),outTangents:ka(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jo:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break;case vf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return vf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ac(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ac(this.settings)&&(Um(this.settings.inTangents,e),Um(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&kx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let b=t[f+m];if(b!==t[u+m]||b!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Um(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Bc;var Sr=class extends Li{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Jo;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};eh.prototype.ValueTypeName="color";var th=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};th.prototype.ValueTypeName="number";var nh=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)gi.slerpFlat(r,0,a,l-o,a,l,c);return r}},ul=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Li{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Jo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};ih.prototype.ValueTypeName="vector";var Pc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Om(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Om(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Om(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new sh,Ka=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new WeakMap,rh=class extends Ka{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Pa.get(a);f===void 0&&(f=[],Pa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Na("img");function c(){h(),t&&t(this);let f=Pa.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Pa.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Pc.remove(`image:${e}`);let u=Pa.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ar=class extends Ka{constructor(e){super(e)}load(e,t,i,s){let r=new mn,a=new rh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},fl=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zs=class extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bf=new et,Bm=new U,Gm=new U,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),Gm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=new U,Rc=new gi,Ss=new U,dl=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,Rc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Rc,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ec,Rc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Rc,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new U,Vm=new We,Hm=new We,oi=class extends dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Vm,Hm),t.subVectors(Hm,Vm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pl=class extends dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends ah{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jr=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var La=-90,Ia=1,Ya=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(La,Ia,e,t);s.layers=this.layers,this.add(s);let r=new oi(La,Ia,e,t);r.layers=this.layers,this.add(r);let a=new oi(La,Ia,e,t);a.layers=this.layers,this.add(a);let o=new oi(La,Ia,e,t);o.layers=this.layers,this.add(o);let c=new oi(La,Ia,e,t);c.layers=this.layers,this.add(c);let l=new oi(La,Ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oh=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",x1=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",v1="[^"+nd.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",id),_1=/(WCOD+)?/.source.replace("WCOD",v1),w1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),M1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),S1=new RegExp("^"+y1+_1+w1+M1+"$"),T1=["material","materials","bones","map"],Tf=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(e){let t=S1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Tf;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var cd=class cd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};cd.prototype.isMatrix2=!0;var Af=cd;function sd(n,e,t,i){let s=A1(i);switch(t){case Hf:return n*e;case gh:return n*e/s.components*s.byteLength;case bh:return n*e/s.components*s.byteLength;case Er:return n*e*2/s.components*s.byteLength;case xh:return n*e*2/s.components*s.byteLength;case Wf:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case vh:return n*e*4/s.components*s.byteLength;case bl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _h:case Mh:return Math.max(n,16)*Math.max(e,8)/4;case yh:case wh:return Math.max(n,8)*Math.max(e,8)/2;case Sh:case Th:case Eh:case Rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ah:case _l:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wh:case qh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jh:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wl:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A1(n){switch(n){case Zn:case Of:return{byteLength:1,components:1};case Qa:case Bf:case fs:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case us:case dh:case Ii:return{byteLength:4,components:1};case Gf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Q0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function D1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],b=f[d];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let b=f[d];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var F1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W1=`#ifdef USE_BATCHING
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
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rv=`#define PI 3.141592653589793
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
} // validated`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Mv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ev=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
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
#endif`,Iv=`uniform sampler2D dfgLUT;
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
}`,zv=`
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform float backgroundBlurriness;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Hy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:F1,alphahash_pars_fragment:N1,alphamap_fragment:U1,alphamap_pars_fragment:O1,alphatest_fragment:B1,alphatest_pars_fragment:G1,aomap_fragment:V1,aomap_pars_fragment:H1,batching_pars_vertex:W1,batching_vertex:q1,begin_vertex:X1,beginnormal_vertex:j1,bsdfs:K1,iridescence_fragment:Y1,bumpmap_pars_fragment:J1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:Q1,clipping_planes_vertex:ev,color_fragment:tv,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:sv,common:rv,defaultnormal_vertex:av,displacementmap_pars_vertex:ov,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:hv,colorspace_fragment:uv,colorspace_pars_fragment:fv,envmap_fragment:dv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Ev,envmap_vertex:bv,fog_vertex:xv,fog_pars_vertex:vv,fog_fragment:yv,fog_pars_fragment:_v,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Mv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:Tv,lights_pars_begin:Av,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:kv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Iv,lights_fragment_begin:zv,lights_fragment_maps:Dv,lights_fragment_end:Fv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:Uv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:Gv,map_fragment:Vv,map_pars_fragment:Hv,map_particle_fragment:Wv,map_particle_pars_fragment:qv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Kv,morphcolor_vertex:Yv,morphnormal_vertex:Jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Zv,normal_fragment_begin:Qv,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:fy,dithering_fragment:dy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:by,shadowmap_pars_vertex:xy,shadowmap_vertex:vy,shadowmask_pars_fragment:yy,skinbase_vertex:_y,skinning_pars_vertex:wy,skinning_vertex:My,skinnormal_vertex:Sy,specularmap_fragment:Ty,specularmap_pars_fragment:Ay,tonemapping_fragment:Ey,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:ky,uv_pars_fragment:Py,uv_pars_vertex:Ly,uv_vertex:Iy,worldpos_vertex:zy,background_vert:Dy,background_frag:Fy,backgroundCube_vert:Ny,backgroundCube_frag:Uy,cube_vert:Oy,cube_frag:By,depth_vert:Gy,depth_frag:Vy,distance_vert:Hy,distance_frag:Wy,equirect_vert:qy,equirect_frag:Xy,linedashed_vert:jy,linedashed_frag:Ky,meshbasic_vert:Yy,meshbasic_frag:Jy,meshlambert_vert:$y,meshlambert_frag:Zy,meshmatcap_vert:Qy,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:a_,meshtoon_vert:o_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:u_,shadow_frag:f_,sprite_vert:d_,sprite_frag:p_},Ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ps={basic:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Qn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Qn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Qn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Qn([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Qn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Qn([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Qn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Qn([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Qn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Qn([Ae.lights,Ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ps.physical={uniforms:Qn([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Zh={r:0,b:0,g:0},m_=new et,eg=new Ze;eg.set(-1,0,0,0,1,0,0,0,1);function g_(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function m(v){let S=!1,y=d(v);y===null?g(a,o):y&&y.isColor&&(g(y,1),S=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,S){let y=d(S);y&&y.isCubeTexture?(l===void 0&&(l=new Ke(new yn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:na(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m_.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eg),l.material.toneMapped=ft.getTransfer(y.colorSpace)!==At,(h!==y||f!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ke(new _t(2,2),new en({name:"BackgroundMaterial",uniforms:na(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ft.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,S){v.getRGB(Zh,td(n)),t.buffers.color.setClear(Zh.r,Zh.g,Zh.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:b,dispose:p}}function b_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,I,F,L,G){let j=!1,V=f(P,L,F,I);r!==V&&(r=V,l(r.object)),j=d(P,L,F,G),j&&m(P,L,F,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(P,I,F,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,I,F,L){let G=L.wireframe===!0,j=i[I.id];j===void 0&&(j={},i[I.id]=j);let V=P.isInstancedMesh===!0?P.id:0,ie=j[V];ie===void 0&&(ie={},j[V]=ie);let z=ie[F.id];z===void 0&&(z={},ie[F.id]=z);let B=z[G];return B===void 0&&(B=u(c()),z[G]=B),B}function u(P){let I=[],F=[],L=[];for(let G=0;G<t;G++)I[G]=0,F[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,I,F,L){let G=r.attributes,j=I.attributes,V=0,ie=F.getAttributes();for(let z in ie)if(ie[z].location>=0){let q=G[z],re=j[z];if(re===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function m(P,I,F,L){let G={},j=I.attributes,V=0,ie=F.getAttributes();for(let z in ie)if(ie[z].location>=0){let q=j[z];q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),G[z]=re,V++}r.attributes=G,r.attributesNum=V,r.index=L}function b(){let P=r.newAttributes;for(let I=0,F=P.length;I<F;I++)P[I]=0}function g(P){p(P,0)}function p(P,I){let F=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;F[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),G[P]!==I&&(n.vertexAttribDivisor(P,I),G[P]=I)}function v(){let P=r.newAttributes,I=r.enabledAttributes;for(let F=0,L=I.length;F<L;F++)I[F]!==P[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function S(P,I,F,L,G,j,V){V===!0?n.vertexAttribIPointer(P,I,F,G,j):n.vertexAttribPointer(P,I,F,L,G,j)}function y(P,I,F,L){b();let G=L.attributes,j=F.getAttributes(),V=I.defaultAttributeValues;for(let ie in j){let z=j[ie];if(z.location>=0){let B=G[ie];if(B===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){let q=B.normalized,re=B.itemSize,Se=e.get(B);if(Se===void 0)continue;let Y=Se.buffer,ae=Se.type,de=Se.bytesPerElement,Ee=ae===n.INT||ae===n.UNSIGNED_INT||B.gpuType===dh;if(B.isInterleavedBufferAttribute){let Me=B.data,je=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Ot=B.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ue=0;Ue<z.locationSize;Ue++)p(z.location+Ue,Me.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<z.locationSize;Ue++)g(z.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ue=0;Ue<z.locationSize;Ue++)S(z.location+Ue,re/z.locationSize,ae,q,je*de,(Ot+re/z.locationSize*Ue)*de,Ee)}else{if(B.isInstancedBufferAttribute){for(let Me=0;Me<z.locationSize;Me++)p(z.location+Me,B.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Me=0;Me<z.locationSize;Me++)g(z.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Me=0;Me<z.locationSize;Me++)S(z.location+Me,re/z.locationSize,ae,q,re*de,re/z.locationSize*Me*de,Ee)}}else if(V!==void 0){let q=V[ie];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(z.location,q);break;case 3:n.vertexAttrib3fv(z.location,q);break;case 4:n.vertexAttrib4fv(z.location,q);break;default:n.vertexAttrib1fv(z.location,q)}}}}v()}function A(){R();for(let P in i){let I=i[P];for(let F in I){let L=I[F];for(let G in L){let j=L[G];for(let V in j)h(j[V].object),delete j[V];delete L[G]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let I=i[P.id];for(let F in I){let L=I[F];for(let G in L){let j=L[G];for(let V in j)h(j[V].object),delete j[V];delete L[G]}}delete i[P.id]}function x(P){for(let I in i){let F=i[I];for(let L in F){let G=F[L];if(G[P.id]===void 0)continue;let j=G[P.id];for(let V in j)h(j[V].object),delete j[V];delete G[P.id]}}}function w(P){for(let I in i){let F=i[I],L=P.isInstancedMesh===!0?P.id:0,G=F[L];if(G!==void 0){for(let j in G){let V=G[j];for(let ie in V)h(V[ie].object),delete V[ie];delete G[j]}delete F[L],Object.keys(F).length===0&&delete i[I]}}}function R(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function x_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==xi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==Ii&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:E}}function y_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ls,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,S=v*4,y=p.clippingState||null;c.value=y,y=h(m,u,S,d);for(let A=0;A!==S;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=d;S!==b;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Al=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new al(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Zr});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Nn),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},L0=256,__=3,w_=20,tg=256,ng=16,M_=3,S_=new U,T_=new ke,Ls=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new Ke(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=S_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(T_));let g=new Ya(i,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(L0,$f(e))}_fromTexture(e,t){e.mapping===ea||e.mapping===Za?this._setSize(e.image.length===0?L0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=I0(e,!1,!1),i=Math.log2(e)-__;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=I0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ea||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=E_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ng);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-M_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(tg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function I0(n,e,t){return new Al(n,{minFilter:ci,generateMipmaps:e,type:fs,colorSpace:$o,depthBuffer:t})}function El(n,e,t){return new en({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Xt,blending:Zr,depthTest:!1,depthWrite:!1})}function A_(){return El("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tg}u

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
	`)}function E_(){return El("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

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
	`)}function R_(){return El("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function z0(){return El("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function D0(){return El("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===hh||d===uh)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new Al(m.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===hh||d===uh,b=d===ea||d===Za;if(m||b){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ls(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||b&&v&&c(v)?(i===null&&(i=new Ls(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===hh?u.mapping=ea:d===uh&&(u.mapping=Za),u}function c(u){let d=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function k_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jo("WebGLRenderer: "+i+" extension not supported."),s}}}function P_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function f(m){let b=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=b!==null?b.array.length:g.array.length/3-1,S=g.count>=65535?nl:tl,y=new S(Math.ceil(v/3)*6,1),A=y.array;if(b!==null){let x=b.array;p=b.version;for(let w=0,R=0;w<v;w+=3){let T=x[w+0],P=x[w+1],I=x[w+2];A[R++]=T,A[R++]=P,A[R++]=P,A[R++]=I,A[R++]=I,A[R++]=T}}else{p=g.version;for(let x=0,w=0;x<v;x+=3){let R=x+0,T=x+1,P=x+2;A[w++]=R,A[w++]=T,A[w++]=T,A[w++]=P,A[w++]=P,A[w++]=R}}y.version=p;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function u(m){let b=r.get(m);if(b){let g=m.index;g!==null&&b.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function L_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let b=0;for(let g=0;g<d;g++)b+=u[g];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function I_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function z_(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),b===!0&&(S=3);let y=o.attributes.position.count*S,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*f),x=new jr(E,y,A,f);x.type=Ii,x.needsUpdate=!0;let w=S*4;for(let T=0;T<f;T++){let P=g[T],I=p[T],F=v[T],L=y*A*4*T;for(let G=0;G<P.count;G++){let j=G*w;d===!0&&(s.fromBufferAttribute(P,G),E[L+j+0]=s.x,E[L+j+1]=s.y,E[L+j+2]=s.z,E[L+j+3]=0),m===!0&&(s.fromBufferAttribute(I,G),E[L+j+4]=s.x,E[L+j+5]=s.y,E[L+j+6]=s.z,E[L+j+7]=0),b===!0&&(s.fromBufferAttribute(F,G),E[L+j+8]=s.x,E[L+j+9]=s.y,E[L+j+10]=s.z,E[L+j+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new We(y,A)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var F_={[Lf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Nf]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function N_(n,e,t,i,s,r){let a=new ki(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(h,f),d=new pl(-1,1,1,-1,0,1),m=null,b=null,g=!1,p,v=null,S=[],y=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(A,E)}},this.setEffects=function(A){S=A,y=S.length>0&&S[0].isRenderPass===!0;let E=a.width,x=a.height;S.length>0&&o===null&&(o=new ki(E,x,{type:fs,depthBuffer:!1,stencilBuffer:!1}),c=new ki(E,x,{type:fs,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new $s(E,x),r===!0&&(l.format=Qs,l.type=ta)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<S.length;R++){let T=S[R];T.setSize&&T.setSize(E,x),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(A,E){if(g||A.toneMapping===Cs&&S.length===0)return!1;if(v=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=Cs,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=p,g=!0;let x=a,w=o;for(let R=0;R<S.length;R++){let T=S[R];T.enabled!==!1&&(T.render(A,w,x,E),T.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(m!==A.outputColorSpace||b!==A.toneMapping){m=A.outputColorSpace,b=A.toneMapping,f.defines={},ft.getTransfer(m)===At&&(f.defines.SRGB_TRANSFER="");let R=F_[b];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ig=new mn,sg=new $s(1,1),rg=new ol(1),ag=new jr,og=new Hc,lg=new al,F0=[],N0=[],U0=new Float32Array(16),O0=new Float32Array(9),B0=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=F0[s];if(r===void 0&&(r=new Float32Array(s),F0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function tu(n,e){let t=N0[e];t===void 0&&(t=new Int32Array(e),N0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function V_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(_n(t,i))return;B0.set(i),n.uniformMatrix2fv(this.addr,!1,B0),wn(t,i)}}function H_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(_n(t,i))return;O0.set(i),n.uniformMatrix3fv(this.addr,!1,O0),wn(t,i)}}function W_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(_n(t,i))return;U0.set(i),n.uniformMatrix4fv(this.addr,!1,U0),wn(t,i)}}function q_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function Y_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function nu(n){return n.version===0&&(n.compareFunction=jf,n.needsUpdate=!0),n}function Q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nu(sg):r=ig,t.setTexture2D(e||r,s)}function e2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||og,s)}function t2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nu(rg):r=lg,t.setTextureCube(e||r,s)}function n2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ag,s)}function i2(n){switch(n){case 5126:return U_;case 35664:return O_;case 35665:return B_;case 35666:return G_;case 35674:return V_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return q_;case 35667:case 35671:return X_;case 35668:case 35672:return j_;case 35669:case 35673:return K_;case 5125:return Y_;case 36294:return J_;case 36295:return $_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}function s2(n,e){n.uniform1fv(this.addr,e)}function r2(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function a2(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function o2(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function l2(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c2(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function h2(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u2(n,e){n.uniform1iv(this.addr,e)}function f2(n,e){n.uniform2iv(this.addr,e)}function d2(n,e){n.uniform3iv(this.addr,e)}function p2(n,e){n.uniform4iv(this.addr,e)}function m2(n,e){n.uniform1uiv(this.addr,e)}function g2(n,e){n.uniform2uiv(this.addr,e)}function b2(n,e){n.uniform3uiv(this.addr,e)}function x2(n,e){n.uniform4uiv(this.addr,e)}function v2(n,e,t){let i=this.cache,s=e.length,r=tu(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nu(sg):a=ig;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function y2(n,e,t){let i=this.cache,s=e.length,r=tu(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||og,r[a])}function _2(n,e,t){let i=this.cache,s=e.length,r=tu(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nu(rg):a=lg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function w2(n,e,t){let i=this.cache,s=e.length,r=tu(t,s);_n(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ag,r[a])}function M2(n){switch(n){case 5126:return s2;case 35664:return r2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return h2;case 5124:case 35670:return u2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return b2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return w2}}var fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i2(t.type)}},dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M2(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;function G0(n,e){n.seq.push(e),n.map[e.id]=e}function S2(n,e,t){let i=n.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),a=hd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){G0(t,l===void 0?new fd(o,n,e):new dd(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new pd(o),G0(t,f)),t=f}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);S2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function V0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var T2=37297,A2=0;function E2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var H0=new Ze;function R2(n){ft._getMatrix(H0,ft.workingColorSpace,n);let e=`mat3( ${H0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Zo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function W0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E2(n.getShaderSource(e),o)}else return r}function C2(n,e){let t=R2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k2={[Lf]:"Linear",[If]:"Reinhard",[zf]:"Cineon",[Df]:"ACESFilmic",[Nf]:"AgX",[ml]:"Neutral",[Ff]:"Custom"};function P2(n,e){let t=k2[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new U;function L2(){ft.getLuminanceCoefficients(Qh);let n=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function z2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Tl(n){return n!==""}function q0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function X0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F2=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(n){return n.replace(F2,N2)}function N2(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return md(t)}var U2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(n){return n.replace(U2,O2)}function O2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var B2={[$r]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function G2(n){return B2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V2={[Za]:"ENVMAP_MODE_REFRACTION"};function H2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W2={[ch]:"ENVMAP_BLENDING_MULTIPLY",[u0]:"ENVMAP_BLENDING_MIX",[f0]:"ENVMAP_BLENDING_ADD"};function q2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":W2[n.combine]||"ENVMAP_BLENDING_NONE"}function X2(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=G2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H2(t),f=q2(t),u=I2(t),d=z2(r),m=s.createProgram(),b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(b=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),g=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?it.tonemapping_pars_fragment:"",t.toneMapping!==Cs?P2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,C2("linearToOutputTexel",t.outputColorSpace),L2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tl).join(`
`)),a=md(a),a=q0(a,t),a=X0(a,t),o=md(o),o=q0(o,t),o=X0(o,t),a=j0(a),o=j0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+b+a,S=p+g+o,y=V0(s,s.VERTEX_SHADER,v),A=V0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(A)||"",L=P.trim(),G=I.trim(),j=F.trim(),V=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,A);else{let z=W0(s,y,"vertex"),B=W0(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+z+`
`+B)}else L!==""?Ve("WebGLProgram: Program Info Log:",L):(G===""||j==="")&&(ie=!1);ie&&(T.diagnostics={runnable:V,programLog:L,vertexShader:{log:G,prefix:b},fragmentShader:{log:j,prefix:g}})}s.deleteShader(y),s.deleteShader(A),x=new eo(s,m),w=D2(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,T2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}var j2=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bd(e),t.set(e,i)),i}},bd=class{constructor(e){this.id=j2++,this.code=e,this.usedTimes=0}};function K2(n){return n===Er||n===_l||n===wl}function Y2(n,e,t,i,s,r){let a=new el,o=new gd,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,R,T,P,I){let F=T.fog,L=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||G,j),ie=u[x.type],z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=B!==void 0?B.length:0,re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let Se,Y,ae,de;if(ie){let Te=Ps[ie];Se=Te.vertexShader,Y=Te.fragmentShader}else{Se=x.vertexShader,Y=x.fragmentShader;let Te=o.getVertexShaderStage(x),kt=o.getFragmentShaderStage(x);o.update(x,Te,kt),ae=Te.id,de=kt.id}let Ee=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),je=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,Ue=!!x.map,mt=!!x.matcap,wt=!!V,ot=wt&&V.isPMREMTexture===!0,Qt=!!x.aoMap,Bt=!!x.lightMap,mi=!!x.bumpMap&&x.wireframe===!1,Jt=!!x.normalMap,Ms=!!x.displacementMap,Rn=!!x.emissiveMap,Gi=!!x.metalnessMap,Vi=!!x.roughnessMap,Hi=x.anisotropy>0,O=x.clearcoat>0,Wi=x.diffuseRoughness>0,Ht=x.dispersion>0,Wt=x.retroreflectivity>0,we=x.iridescence>0,vn=x.sheen>0,Xe=x.transmission>0,Qe=Hi&&!!x.anisotropyMap,k=O&&!!x.clearcoatMap,_=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,oe=Wi&&!!x.diffuseRoughnessMap,se=we&&!!x.iridescenceMap,pe=we&&!!x.iridescenceThicknessMap,ye=vn&&!!x.sheenColorMap,ee=vn&&!!x.sheenRoughnessMap,te=!!x.specularMap,ge=!!x.specularColorMap,D=!!x.specularIntensityMap,ne=Xe&&!!x.transmissionMap,Q=Xe&&!!x.thicknessMap,be=!!x.gradientMap,ue=!!x.alphaMap,me=x.alphaTest>0,Be=!!x.alphaHash,at=!!x.extensions,ce=Cs;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ge=ot?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,rt={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:Y,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:je,instancingColor:je&&P.instanceColor!==null,instancingMorph:je&&P.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:mt,envMap:wt,envMapMode:wt&&V.mapping,envMapPMREM:ot,envMapMaxLod:ot?Ge.length-1:null,envMapSize:ot?Ge[0].width:null,aoMap:Qt,lightMap:Bt,bumpMap:mi,normalMap:Jt,displacementMap:Ms,emissiveMap:Rn,normalMapObjectSpace:Jt&&x.normalMapType===g0,normalMapTangentSpace:Jt&&x.normalMapType===Ml,packedNormalMap:Jt&&x.normalMapType===Ml&&K2(x.normalMap.format),metalnessMap:Gi,roughnessMap:Vi,anisotropy:Hi,anisotropyMap:Qe,clearcoat:O,clearcoatMap:k,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:Wi,diffuseRoughnessMap:oe,dispersion:Ht,retroreflection:Wt,iridescence:we,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:vn,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ge,specularIntensityMap:D,transmission:Xe,transmissionMap:ne,thicknessMap:Q,gradientMap:be,opaque:x.transparent===!1&&x.blending===$a&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:me,alphaHash:Be,combine:x.combine,mapUv:Ue&&d(x.map.channel),aoMapUv:Qt&&d(x.aoMap.channel),lightMapUv:Bt&&d(x.lightMap.channel),bumpMapUv:mi&&d(x.bumpMap.channel),normalMapUv:Jt&&d(x.normalMap.channel),displacementMapUv:Ms&&d(x.displacementMap.channel),emissiveMapUv:Rn&&d(x.emissiveMap.channel),metalnessMapUv:Gi&&d(x.metalnessMap.channel),roughnessMapUv:Vi&&d(x.roughnessMap.channel),anisotropyMapUv:Qe&&d(x.anisotropyMap.channel),clearcoatMapUv:k&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:ge&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:ne&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Jt||Hi),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ue||ue),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Rn&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Et,flipSided:x.side===Xt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=u[x.type],R;if(w){let T=Ps[w];R=C0.clone(T.uniforms)}else R=x.uniforms;return R}function S(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new X2(n,w,x,s),l.push(R),h.set(w,R)),R}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:E}}function J2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Y0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function J0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,b,g,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=g,v.group=p),e++,v}function c(u,d,m,b,g,p,v){v.reversedDepth===!0&&(g=-g);let S=o(u,d,m,b,g,p);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(u,d,m,b,g,p){let v=o(u,d,m,b,g,p);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||$2),i.length>1&&i.sort(d||Y0),s.length>1&&s.sort(d||Y0)}function f(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Z2(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new J0,n.set(i,[a])):s>=r.length?(a=new J0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Q2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function ew(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tw=0;function nw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iw(n){let e=new Q2,t=ew(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new et,a=new et;function o(l){let h=0,f=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,m=0,b=0,g=0,p=0,v=0,S=0,y=0,A=0,E=0,x=0,w=0,R=0,T=0;l.sort(nw);for(let I=0,F=l.length;I<F;I++){let L=l[I],G=L.color,j=L.intensity,V=L.distance,ie=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Er?ie=L.shadow.map.texture:ie=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*j,f+=G.g*j,u+=G.b*j;else if(L.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(L.sh.coefficients[z],j);T++}else if(L.isSunLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=ie;let re=B.getViewportCount();for(let Se=0;Se<re;Se++)i.sunShadowMatrix[b+Se]=B.getMatrix(Se),i.sunShadowCascade[b+Se]=B._cascadeData[Se];b+=re,m++}i.sun[d]=z,d++}else if(L.isDirectionalLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=ie,i.directionalShadowMatrix[g]=L.shadow.matrix,A++}i.directional[g]=z,g++}else if(L.isSpotLight){let z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(G).multiplyScalar(j),z.distance=V,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[v]=z;let B=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,B.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=B.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=ie,x++}v++}else if(L.isRectAreaLight){let z=e.get(L);z.color.copy(G).multiplyScalar(j),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=z,S++}else if(L.isPointLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let B=L.shadow,q=t.get(L);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=z,p++}else if(L.isHemisphereLight){let z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(j),z.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[y]=z,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==m||P.numDirectionalShadows!==A||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=m,P.numDirectionalShadows=A,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=T,i.version=tw++)}function c(l,h){let f=0,u=0,d=0,m=0,b=0,g=0,p=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let y=l[v];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function $0(n){let e=new iw(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sw(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $0(n),e.set(s,[o])):r>=a.length?(o=new $0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var rw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aw=`uniform sampler2D shadow_pass;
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
}`,ow=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],lw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Z0=new et,Sl=new U,ud=new U;function cw(n,e,t){let i=new _r,s=new We,r=new We,a=new dt,o=new Kc,c=new Yc,l={},h=t.maxTextureSize,f={[Rs]:Xt,[Xt]:Rs,[Et]:Et},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:rw,fragmentShader:aw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let p=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Xm&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let R=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Zr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==this.type;F&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=E.length;L<G;L++){let j=E[L],V=j.shadow;if(V===void 0){Ve("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=z,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ja){if(j.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ki(s.x,s.y,{format:Er,type:fs,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new $s(s.x,s.y,Ii),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=Js,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In}else j.isPointLight?(V.map=new Al(s.x),V.map.depthTexture=new ol(s.x,us)):(V.map=new ki(s.x,s.y),V.map.depthTexture=new $s(s.x,s.y,us)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=Js,this.type===$r?(V.map.depthTexture.compareFunction=z?Xf:qf,V.map.depthTexture.minFilter=Nn,V.map.depthTexture.magFilter=Nn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,w);let q=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let re=0;re<B;re++){let Se=V.getCamera(re);if(j.isPointLight){let Y=V.camera,ae=V.matrix,de=j.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),Sl.setFromMatrixPosition(j.matrixWorld),Y.position.copy(Sl),ud.copy(Y.position),ud.add(ow[re]),Y.up.copy(lw[re]),Y.lookAt(ud),Y.updateMatrixWorld(),ae.makeTranslation(-Sl.x,-Sl.y,-Sl.z),Z0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Z0,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,re),n.clear();else{re===0&&(n.setRenderTarget(V.map),n.clear());let Y=V.getViewport(re);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(a)}i=V.getFrustum(re),y(x,w,Se,j,q,this.type)}V.isPointLightShadow!==!0&&this.type===Ja&&v(V,w),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,T,P)};function v(E,x){let w=e.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ki(s.x,s.y,{format:Er,type:fs}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,d,b,null)}function S(E,x,w,R){let T=null,P=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)T=P;else if(T=w.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,F=x.uuid,L=l[I];L===void 0&&(L={},l[I]=L);let G=L[F];G===void 0&&(G=T.clone(),L[F]=G,x.addEventListener("dispose",A)),T=G}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Ja?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=w}return T}function y(E,x,w,R,T,P){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ja)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=e.update(E),G=E.material;if(Array.isArray(G)){let j=L.groups;for(let V=0,ie=j.length;V<ie;V++){let z=j[V],B=G[z.materialIndex];if(B&&B.visible){let q=S(E,B,R,P);E.onBeforeShadow(n,E,x,w,L,q,z),n.renderBufferDirect(w,null,L,q,E,z),E.onAfterShadow(n,E,x,w,L,q,z)}}}else if(G.visible){let j=S(E,G,R,P);E.onBeforeShadow(n,E,x,w,L,j,null),n.renderBufferDirect(w,null,L,j,E,null),E.onAfterShadow(n,E,x,w,L,j,null)}}let F=E.children;for(let L=0,G=F.length;L<G;L++)y(F[L],x,w,R,T,P)}function A(E){E.target.removeEventListener("dispose",A);for(let w in l){let R=l[w],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function hw(n,e){function t(){let D=!1,ne=new dt,Q=null,be=new dt(0,0,0,0);return{setMask:function(ue){Q!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){D=ue},setClear:function(ue,me,Be,at,ce){ce===!0&&(ue*=at,me*=at,Be*=at),ne.set(ue,me,Be,at),be.equals(ne)===!1&&(n.clearColor(ue,me,Be,at),be.copy(ne))},reset:function(){D=!1,Q=null,be.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,Q=null,be=null,ue=null;return{setReversed:function(me){if(ne!==me){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ne=me;let at=ue;ue=null,this.setClear(at)}},getReversed:function(){return ne},setTest:function(me){me?Me(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(me){Q!==me&&!D&&(n.depthMask(me),Q=me)},setFunc:function(me){if(ne&&(me=A0[me]),be!==me){switch(me){case Lc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Fc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=me}},setLocked:function(me){D=me},setClear:function(me){ue!==me&&(ue=me,ne&&(me=1-me),n.clearDepth(me))},reset:function(){D=!1,Q=null,be=null,ue=null,ne=!1}}}function s(){let D=!1,ne=null,Q=null,be=null,ue=null,me=null,Be=null,at=null,ce=null;return{setTest:function(Ge){D||(Ge?Me(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!D&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,rt,Te){(Q!==Ge||be!==rt||ue!==Te)&&(n.stencilFunc(Ge,rt,Te),Q=Ge,be=rt,ue=Te)},setOp:function(Ge,rt,Te){(me!==Ge||Be!==rt||at!==Te)&&(n.stencilOp(Ge,rt,Te),me=Ge,Be=rt,at=Te)},setLocked:function(Ge){D=Ge},setClear:function(Ge){ce!==Ge&&(n.clearStencil(Ge),ce=Ge)},reset:function(){D=!1,ne=null,Q=null,be=null,ue=null,me=null,Be=null,at=null,ce=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],b=null,g=!1,p=null,v=null,S=null,y=null,A=null,E=null,x=null,w=new ke(0,0,0),R=0,T=!1,P=null,I=null,F=null,L=null,G=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=ie>=1):z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=ie>=2);let B=null,q={},re=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Y=new dt().fromArray(re),ae=new dt().fromArray(Se);function de(D,ne,Q,be){let ue=new Uint8Array(4),me=n.createTexture();n.bindTexture(D,me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Q;Be++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ne+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return me}let Ee={};Ee[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(Da),mi(!1),Jt(Ef),Me(n.CULL_FACE),Qt(Zr);function Me(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function je(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ot(D,ne){return u[D]!==ne?(n.bindFramebuffer(D,ne),u[D]=ne,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(D,ne){let Q=m,be=!1;if(D){Q=d.get(ne),Q===void 0&&(Q=[],d.set(ne,Q));let ue=D.textures;if(Q.length!==ue.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Be=ue.length;me<Be;me++)Q[me]=n.COLOR_ATTACHMENT0+me;Q.length=ue.length,be=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,be=!0);be&&n.drawBuffers(Q)}function mt(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let wt={[Qr]:n.FUNC_ADD,[Km]:n.FUNC_SUBTRACT,[Ym]:n.FUNC_REVERSE_SUBTRACT};wt[Jm]=n.MIN,wt[$m]=n.MAX;let ot={[Zm]:n.ZERO,[Qm]:n.ONE,[e0]:n.SRC_COLOR,[kf]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[s0]:n.DST_COLOR,[n0]:n.DST_ALPHA,[t0]:n.ONE_MINUS_SRC_COLOR,[Pf]:n.ONE_MINUS_SRC_ALPHA,[r0]:n.ONE_MINUS_DST_COLOR,[i0]:n.ONE_MINUS_DST_ALPHA,[o0]:n.CONSTANT_COLOR,[l0]:n.ONE_MINUS_CONSTANT_COLOR,[c0]:n.CONSTANT_ALPHA,[h0]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(D,ne,Q,be,ue,me,Be,at,ce,Ge){if(D===Zr){g===!0&&(je(n.BLEND),g=!1);return}if(g===!1&&(Me(n.BLEND),g=!0),D!==jm){if(D!==p||Ge!==T){if((v!==Qr||A!==Qr)&&(n.blendEquation(n.FUNC_ADD),v=Qr,A=Qr),Ge)switch(D){case $a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rf:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cf:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}S=null,y=null,E=null,x=null,w.set(0,0,0),R=0,p=D,T=Ge}return}ue=ue||ne,me=me||Q,Be=Be||be,(ne!==v||ue!==A)&&(n.blendEquationSeparate(wt[ne],wt[ue]),v=ne,A=ue),(Q!==S||be!==y||me!==E||Be!==x)&&(n.blendFuncSeparate(ot[Q],ot[be],ot[me],ot[Be]),S=Q,y=be,E=me,x=Be),(at.equals(w)===!1||ce!==R)&&(n.blendColor(at.r,at.g,at.b,ce),w.copy(at),R=ce),p=D,T=!1}function Bt(D,ne){D.side===Et?je(n.CULL_FACE):Me(n.CULL_FACE);let Q=D.side===Xt;ne&&(Q=!Q),mi(Q),D.blending===$a&&D.transparent===!1?Qt(Zr):Qt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let be=D.stencilWrite;o.setTest(be),be&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function mi(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function Jt(D){D!==Wm?(Me(n.CULL_FACE),D!==I&&(D===Ef?n.cullFace(n.BACK):D===qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),I=D}function Ms(D){D!==F&&(V&&n.lineWidth(D),F=D)}function Rn(D,ne,Q){D?(Me(n.POLYGON_OFFSET_FILL),(L!==ne||G!==Q)&&(L=ne,G=Q,a.getReversed()&&(ne=-ne,Q=-Q),n.polygonOffset(ne,Q))):je(n.POLYGON_OFFSET_FILL)}function Gi(D){D?Me(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function Vi(D){D===void 0&&(D=n.TEXTURE0+j-1),B!==D&&(n.activeTexture(D),B=D)}function Hi(D,ne,Q){Q===void 0&&(B===null?Q=n.TEXTURE0+j-1:Q=B);let be=q[Q];be===void 0&&(be={type:void 0,texture:void 0},q[Q]=be),(be.type!==D||be.texture!==ne)&&(B!==Q&&(n.activeTexture(Q),B=Q),n.bindTexture(D,ne||Ee[D]),be.type=D,be.texture=ne)}function O(){let D=q[B];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Wi(){try{n.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Wt(){try{n.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function we(){try{n.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function vn(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Qe(){try{n.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function k(){try{n.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function _(){try{n.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function W(){try{n.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function oe(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function se(D,ne){f[D]!==ne&&(n.pixelStorei(D,ne),f[D]=ne)}function pe(D){Y.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function ye(D){ae.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function ee(D,ne){let Q=l.get(ne);Q===void 0&&(Q=new WeakMap,l.set(ne,Q));let be=Q.get(D);be===void 0&&(be=n.getUniformBlockIndex(ne,D.name),n.uniformBlockBinding(ne,be,be),Q.set(D,be))}function te(D,ne,Q){let ue=l.get(ne).get(D);c[ue]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,Q),c[ue]=Q)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,q={},u={},c={},d=new WeakMap,m=[],b=null,g=!1,p=null,v=null,S=null,y=null,A=null,E=null,x=null,w=new ke(0,0,0),R=0,T=!1,P=null,I=null,F=null,L=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:je,bindFramebuffer:Ot,drawBuffers:Ue,useProgram:mt,setBlending:Qt,setMaterial:Bt,setFlipSided:mi,setCullFace:Jt,setLineWidth:Ms,setPolygonOffset:Rn,setScissorTest:Gi,activeTexture:Vi,bindTexture:Hi,unbindTexture:O,compressedTexImage2D:Wi,compressedTexImage3D:Ht,texImage2D:_,texImage3D:W,pixelStorei:se,getParameter:oe,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:Qe,texStorage3D:k,texSubImage2D:Wt,texSubImage3D:we,compressedTexSubImage2D:vn,compressedTexSubImage3D:Xe,scissor:pe,viewport:ye,reset:ge}}function uw(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,b=new FinalizationRegistry(k=>m.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,_){return g?new OffscreenCanvas(k,_):Na("canvas")}function v(k,_,W){let oe=1,se=Qe(k);if((se.width>W||se.height>W)&&(oe=W/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let pe=Math.floor(oe*se.width),ye=Math.floor(oe*se.height);u===void 0&&(u=p(pe,ye));let ee=_?p(pe,ye):u;return ee.width=pe,ee.height=ye,ee.getContext("2d").drawImage(k,0,0,pe,ye),Ve("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+ye+")."),ee}else return"data"in k&&Ve("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),k;return k}function S(k){return k.generateMipmaps}function y(k){n.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(k,_,W,oe,se,pe=!1){if(k!==null){if(n[k]!==void 0)return n[k];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),W===n.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),_===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),W===n.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),W===n.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){let te=pe?Zo:ft.getTransfer(se);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=te===At?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),W===n.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(k,_){let W;return k?_===null||_===us||_===ta?W=n.DEPTH24_STENCIL8:_===Ii?W=n.DEPTH32F_STENCIL8:_===Qa&&(W=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===us||_===ta?W=n.DEPTH_COMPONENT24:_===Ii?W=n.DEPTH_COMPONENT32F:_===Qa&&(W=n.DEPTH_COMPONENT16),W}function w(k,_){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==In&&k.minFilter!==Nn?Math.log2(Math.max(_.width,_.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?_.mipmaps.length:1}function R(k){let _=new WeakRef(k);i.get(k).__ref=_,m.add(_),b.register(k,_,_)}function T(k){let _=i.get(k).__ref;_!==void 0&&(m.delete(_),b.unregister(_))}function P(k){F(k.target)}function I(k){L(k.target)}function F(k){k.removeEventListener("dispose",P),T(k),j(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function L(k){k.removeEventListener("dispose",I),T(k),ie(k)}function G(){for(let k of m){let _=k.deref();_!==void 0&&(_.isRenderTarget===!0?L(_):F(_))}m.clear(),f.clear()}function j(k){let _=i.get(k);if(_.__webglInit===void 0)return;let W=k.source,oe=d.get(W);if(oe){let se=oe[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&V(k),Object.keys(oe).length===0&&d.delete(W)}i.remove(k)}function V(k){let _=i.get(k);n.deleteTexture(_.__webglTexture);let W=k.source,oe=d.get(W);delete oe[_.__cacheKey],a.memory.textures--}function ie(k){let _=i.get(k);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=k.depthTexture;if(W&&W.renderTarget===k&&F(W),k.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let pe=0;pe<_.__webglFramebuffer[se].length;pe++)n.deleteFramebuffer(_.__webglFramebuffer[se][pe]);else n.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)n.deleteFramebuffer(_.__webglFramebuffer[se]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=k.textures;for(let se=0,pe=oe.length;se<pe;se++){let ye=i.get(oe[se]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(oe[se])}i.remove(k)}let z=0;function B(){z=0}function q(){return z}function re(k){z=k}function Se(){let k=z;return k>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,k}function Y(k){let _=[];return _.push(k.wrapS),_.push(k.wrapT),_.push(k.wrapR||0),_.push(k.magFilter),_.push(k.minFilter),_.push(k.anisotropy),_.push(k.internalFormat),_.push(k.format),_.push(k.type),_.push(k.generateMipmaps),_.push(k.mipmapsAutoUpdate),_.push(k.premultiplyAlpha),_.push(k.flipY),_.push(k.unpackAlignment),_.push(k.colorSpace),_.join()}function ae(k,_){let W=i.get(k);if(k.isVideoTexture&&vn(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&W.__version!==k.version){let oe=k.image;if(oe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(W,k,_);return}}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function de(k,_){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){Bt(W,k,_);return}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function Ee(k,_){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){Bt(W,k,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function Me(k,_){let W=i.get(k);if(k.version>0&&W.__version!==k.version){mi(W,k,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}let je={[Ln]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Oc]:n.MIRRORED_REPEAT},Ot={[In]:n.NEAREST,[p0]:n.NEAREST_MIPMAP_NEAREST,[gl]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[fh]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},Ue={[x0]:n.NEVER,[jf]:n.ALWAYS,[v0]:n.LESS,[qf]:n.LEQUAL,[y0]:n.EQUAL,[Xf]:n.GEQUAL,[_0]:n.GREATER,[w0]:n.NOTEQUAL};function mt(k,_){if(_.type===Ii&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Nn||_.magFilter===fh||_.magFilter===gl||_.magFilter===ci||_.minFilter===Nn||_.minFilter===fh||_.minFilter===gl||_.minFilter===ci)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,je[_.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,je[_.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,je[_.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Ot[_.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Ot[_.minFilter]),_.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===In||_.minFilter!==gl&&_.minFilter!==ci||_.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function wt(k,_){let W=!1;k.__webglInit===void 0&&(k.__webglInit=!0,_.addEventListener("dispose",P),R(_));let oe=_.source,se=d.get(oe);se===void 0&&(se={},d.set(oe,se));let pe=Y(_);if(pe!==k.__cacheKey){se[pe]===void 0&&(se[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),se[pe].usedTimes++;let ye=se[k.__cacheKey];ye!==void 0&&(se[k.__cacheKey].usedTimes--,ye.usedTimes===0&&V(_)),k.__cacheKey=pe,k.__webglTexture=se[pe].texture}return W}function ot(k,_,W){return Math.floor(Math.floor(k/W)/_)}function Qt(k,_,W,oe){let pe=k.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,oe,_.data);else{pe.sort((D,ne)=>D.start-ne.start);let ye=0;for(let D=1;D<pe.length;D++){let ne=pe[ye],Q=pe[D],be=ne.start+ne.count,ue=ot(Q.start,_.width,4),me=ot(ne.start,_.width,4);Q.start<=be+1&&ue===me&&ot(Q.start+Q.count-1,_.width,4)===ue?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++ye,pe[ye]=Q)}pe.length=ye+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let D=0,ne=pe.length;D<ne;D++){let Q=pe[D],be=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),me=be%_.width,Be=Math.floor(be/_.width),at=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,me,Be,at,ce,W,oe,_.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Bt(k,_,W){let oe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=n.TEXTURE_3D);let se=wt(k,_),pe=_.source;t.bindTexture(oe,k.__webglTexture,n.TEXTURE0+W);let ye=i.get(pe);if(pe.version!==ye.__version||se===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ce=ft.getPrimaries(ft.workingColorSpace),Ge=_.colorSpace===er?null:ft.getPrimaries(_.colorSpace),rt=_.colorSpace===er||ce===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let te=v(_.image,!1,s.maxTextureSize);te=Xe(_,te);let ge=r.convert(_.format,_.colorSpace),D=r.convert(_.type),ne=E(_.internalFormat,ge,D,_.normalized,_.colorSpace,_.isVideoTexture);mt(oe,_);let Q,be=_.mipmaps,ue=_.isVideoTexture!==!0,me=ye.__version===void 0||se===!0,Be=pe.dataReady,at=w(_,te);if(_.isDepthTexture)ne=x(_.format===Qs,_.type),me&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,D,null));else if(_.isDataTexture)if(be.length>0){ue&&me&&t.texStorage2D(n.TEXTURE_2D,at,ne,be[0].width,be[0].height);for(let ce=0,Ge=be.length;ce<Ge;ce++)Q=be[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,ge,D,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,ge,D,Q.data);_.generateMipmaps=!1}else ue?(me&&t.texStorage2D(n.TEXTURE_2D,at,ne,te.width,te.height),Be&&Qt(_,te,ge,D)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,ge,D,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ne,be[0].width,be[0].height,te.depth);for(let ce=0,Ge=be.length;ce<Ge;ce++)if(Q=be[ce],_.format!==xi)if(ge!==null)if(ue){if(Be)if(_.layerUpdates.size>0){let rt=sd(Q.width,Q.height,_.format,_.type);for(let Te of _.layerUpdates){let kt=Q.data.subarray(Te*rt/Q.data.BYTES_PER_ELEMENT,(Te+1)*rt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Te,Q.width,Q.height,1,ge,kt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,ge,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,te.depth,ge,D,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ne,Q.width,Q.height,te.depth,0,ge,D,Q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&me&&t.texStorage2D(n.TEXTURE_2D,at,ne,be[0].width,be[0].height);for(let ce=0,Ge=be.length;ce<Ge;ce++)Q=be[ce],_.format!==xi?ge!==null?ue?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,ge,D,Q.data):t.texImage2D(n.TEXTURE_2D,ce,ne,Q.width,Q.height,0,ge,D,Q.data)}else if(_.isDataArrayTexture)if(ue){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ne,te.width,te.height,te.depth),Be)if(_.layerUpdates.size>0){let ce=sd(te.width,te.height,_.format,_.type);for(let Ge of _.layerUpdates){let rt=te.data.subarray(Ge*ce/te.data.BYTES_PER_ELEMENT,(Ge+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,te.width,te.height,1,ge,D,rt)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ge,D,te.data);else if(_.isData3DTexture)ue?(me&&t.texStorage3D(n.TEXTURE_3D,at,ne,te.width,te.height,te.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ge,D,te.data);else if(_.isFramebufferTexture){if(me)if(ue)t.texStorage2D(n.TEXTURE_2D,at,ne,te.width,te.height);else{let ce=te.width,Ge=te.height;for(let rt=0;rt<at;rt++)t.texImage2D(n.TEXTURE_2D,rt,ne,ce,Ge,0,ge,D,null),ce>>=1,Ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),f.add(_),ce.onpaint=Ge=>{let rt=Ge.changedElements;for(let Te of f)rt.includes(Te.image)&&(Te.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let rt=n.RGBA,Te=n.RGBA,kt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,rt,Te,kt,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(ue&&me){let ce=Qe(be[0]);t.texStorage2D(n.TEXTURE_2D,at,ne,ce.width,ce.height)}for(let ce=0,Ge=be.length;ce<Ge;ce++)Q=be[ce],ue?Be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,D,Q):t.texImage2D(n.TEXTURE_2D,ce,ne,ge,D,Q);_.generateMipmaps=!1}else if(ue){if(me){let ce=Qe(te);t.texStorage2D(n.TEXTURE_2D,at,ne,ce.width,ce.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,D,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,ge,D,te);S(_)&&_.mipmapsAutoUpdate===!0&&y(oe),ye.__version=pe.version,_.onUpdate&&_.onUpdate(_)}k.__version=_.version}function mi(k,_,W){if(_.image.length!==6)return;let oe=wt(k,_),se=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+W);let pe=i.get(se);if(se.version!==pe.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);let ye=ft.getPrimaries(ft.workingColorSpace),ee=_.colorSpace===er?null:ft.getPrimaries(_.colorSpace),te=_.colorSpace===er||ye===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,ne=[];for(let Te=0;Te<6;Te++)!ge&&!D?ne[Te]=v(_.image[Te],!0,s.maxCubemapSize):ne[Te]=D?_.image[Te].image:_.image[Te],ne[Te]=Xe(_,ne[Te]);let Q=ne[0],be=r.convert(_.format,_.colorSpace),ue=r.convert(_.type),me=E(_.internalFormat,be,ue,_.normalized,_.colorSpace),Be=_.isVideoTexture!==!0,at=pe.__version===void 0||oe===!0,ce=se.dataReady,Ge=w(_,Q);mt(n.TEXTURE_CUBE_MAP,_);let rt;if(_.isDepthTexture){if(me=x(_.format===Qs,_.type),at)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,Q.width,Q.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,Q.width,Q.height,0,be,ue,null)}else if(ge){Be&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,me,Q.width,Q.height);for(let Te=0;Te<6;Te++){rt=ne[Te].mipmaps;for(let kt=0;kt<rt.length;kt++){let Cn=rt[kt];_.format!==xi?be!==null?Be?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt,0,0,Cn.width,Cn.height,be,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt,me,Cn.width,Cn.height,0,Cn.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt,0,0,Cn.width,Cn.height,be,ue,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt,me,Cn.width,Cn.height,0,be,ue,Cn.data)}}}else{if(rt=_.mipmaps,Be&&at){rt.length>0&&Ge++;let Te=Qe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(D){Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ne[Te].width,ne[Te].height,be,ue,ne[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,ne[Te].width,ne[Te].height,0,be,ue,ne[Te].data);for(let kt=0;kt<rt.length;kt++){let dr=rt[kt].image[Te].image;Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt+1,0,0,dr.width,dr.height,be,ue,dr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt+1,me,dr.width,dr.height,0,be,ue,dr.data)}}else{Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be,ue,ne[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,me,be,ue,ne[Te]);for(let kt=0;kt<rt.length;kt++){let Cn=rt[kt];Be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt+1,0,0,be,ue,Cn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,kt+1,me,be,ue,Cn.image[Te])}}}S(_)&&_.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),pe.__version=se.version,_.onUpdate&&_.onUpdate(_)}k.__version=_.version}function Jt(k,_,W,oe,se,pe){let ye=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=E(W.internalFormat,ye,ee,W.normalized,W.colorSpace),ge=i.get(_),D=i.get(W);if(D.__renderTarget=_,!ge.__hasExternalTextures){let ne=Math.max(1,_.width>>pe),Q=Math.max(1,_.height>>pe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,te,ne,Q,_.depth,0,ye,ee,null):t.texImage2D(se,pe,te,ne,Q,0,ye,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,D.__webglTexture,0,Wt(_)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,D.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ms(k,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,k),_.depthBuffer){let oe=_.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,pe=x(_.stencilBuffer,se),ye=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(_),pe,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(_),pe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,pe,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,k)}else{let oe=_.textures;for(let se=0;se<oe.length;se++){let pe=oe[se],ye=r.convert(pe.format,pe.colorSpace),ee=r.convert(pe.type),te=E(pe.internalFormat,ye,ee,pe.normalized,pe.colorSpace);we(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(_),te,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rn(k,_,W){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(_.depthTexture);se.__renderTarget=_;let pe=oe?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||pe.width!==_.width||pe.height!==_.height)&&(pe.width=_.width,pe.height=_.height,_.depthTexture.needsUpdate=!0),oe?Me(_.depthTexture,0):ae(_.depthTexture,0);let ye=se.__webglTexture,ee=Wt(_),te=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ge=_.depthTexture.format===Qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Js)we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ye,0);else if(_.depthTexture.format===Qs)we(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gi(k){let _=i.get(k),W=k.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==k.depthTexture){let oe=k.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=oe}if(k.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Rn(_.__webglFramebuffer[oe],k,oe);else k.texture.mipmaps.length>0?Rn(_.__webglFramebuffer[0],k,0):Rn(_.__webglFramebuffer,k,0);else if(W){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ms(_.__webglDepthbuffer[oe],k,!1);else{let se=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ms(_.__webglDepthbuffer,k,!1);else{let se=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vi(k,_,W){let oe=i.get(k);_!==void 0&&Jt(oe.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Gi(k)}function Hi(k){let _=k.texture,W=i.get(k),oe=i.get(_);k.addEventListener("dispose",I),R(k);let se=k.textures,pe=k.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=_.version,a.memory.textures++),pe){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<_.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ee=0,te=se.length;ee<te;ee++){let ge=i.get(se[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&we(k)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ge=r.convert(te.format,te.colorSpace),D=r.convert(te.type),ne=E(te.internalFormat,ge,D,te.normalized,te.colorSpace,k.isXRRenderTarget===!0),Q=Wt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,ne,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ms(W.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),mt(n.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Jt(W.__webglFramebuffer[ee][te],k,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Jt(W.__webglFramebuffer[ee],k,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(_)?y(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,te=se.length;ee<te;ee++){let ge=se[ee],D=i.get(ge),ne=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ne=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),mt(ne,ge),Jt(W.__webglFramebuffer,k,ge,n.COLOR_ATTACHMENT0+ee,ne,0),S(ge)&&y(ne)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ee=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),mt(ee,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)Jt(W.__webglFramebuffer[te],k,_,n.COLOR_ATTACHMENT0,ee,te);else Jt(W.__webglFramebuffer,k,_,n.COLOR_ATTACHMENT0,ee,0);S(_)?y(ee):_.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Gi(k)}function O(k){let _=k.textures;for(let W=0,oe=_.length;W<oe;W++){let se=_[W];if(S(se)&&se.mipmapsAutoUpdate===!0){let pe=A(k),ye=i.get(se).__webglTexture;t.bindTexture(pe,ye),y(pe),t.unbindTexture()}}}let Wi=[];function Ht(k){if(k.samples>0){if(we(k)===!1){let _=k.textures,W=k.width,oe=k.height,se=n.COLOR_BUFFER_BIT,pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(k),ee=_.length>1;if(ee)for(let ge=0;ge<_.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<_.length;ge++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let D=i.get(_[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,se,n.NEAREST),c===!0&&(Wi.length=0,Wi.push(n.COLOR_ATTACHMENT0+ge),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Wi.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<_.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let D=i.get(_[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let _=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Wt(k){return Math.min(s.maxSamples,k.samples)}function we(k){let _=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function vn(k){let _=a.render.frame;h.get(k)!==_&&(h.set(k,_),k.update())}function Xe(k,_){let W=k.colorSpace,oe=k.format,se=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||W!==$o&&W!==er&&(ft.getTransfer(W)===At?(oe!==xi||se!==Zn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",W)),_}function Qe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=de,this.setTexture3D=Ee,this.setTextureCube=Me,this.rebindTextures=Vi,this.setupRenderTarget=Hi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Gi,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=we,this.dispose=G}function fw(n,e){function t(i,s=er){let r,a=ft.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Of)return n.BYTE;if(i===Bf)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===fs)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Wf)return n.RGB;if(i===xi)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===Qs)return n.DEPTH_STENCIL;if(i===gh)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Er)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===vh)return n.RGBA_INTEGER;if(i===bl||i===xl||i===vl||i===yl)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yh||i===_h||i===wh||i===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sh||i===Th||i===Ah||i===Eh||i===Rh||i===_l||i===Ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sh||i===Th)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ah)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Eh)return r.COMPRESSED_R11_EAC;if(i===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_l)return r.COMPRESSED_RG11_EAC;if(i===Ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kh||i===Ph||i===Lh||i===Ih||i===zh||i===Dh||i===Fh||i===Nh||i===Uh||i===Oh||i===Bh||i===Gh||i===Vh||i===Hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wh||i===qh||i===Xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wh)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Kh||i===wl||i===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:dw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new _t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Ts{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,b=typeof XRWebGLBinding<"u",g=new xd,p={},v=t.getContextAttributes(),S=null,y=null,A=[],E=[],x=new We,w=null,R=null,T=new oi;T.viewport=new dt;let P=new oi;P.viewport=new dt;let I=[T,P],F=new oh,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=A[Y];return ae===void 0&&(ae=new Ga,A[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=A[Y];return ae===void 0&&(ae=new Ga,A[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=A[Y];return ae===void 0&&(ae=new Ga,A[Y]=ae),ae.getHandSpace()};function j(Y){let ae=E.indexOf(Y.inputSource);if(ae===-1)return;let de=A[ae];de!==void 0&&(de.update(Y.inputSource,Y.frame,l||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ie);for(let Y=0;Y<A.length;Y++){let ae=E[Y];ae!==null&&(E[Y]=null,A[Y].disconnect(ae))}L=null,G=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(S),d=null,u=null,f=null,s=null,y=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ee=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?Qs:Js,Ee=v.stencil?ta:us);let je={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new ki(u.textureWidth,u.textureHeight,{format:xi,type:Zn,depthTexture:new $s(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ki(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(Y){for(let ae=0;ae<Y.removed.length;ae++){let de=Y.removed[ae],Ee=E.indexOf(de);Ee>=0&&(E[Ee]=null,A[Ee].disconnect(de))}for(let ae=0;ae<Y.added.length;ae++){let de=Y.added[ae],Ee=E.indexOf(de);if(Ee===-1){for(let je=0;je<A.length;je++)if(je>=E.length){E.push(de),Ee=je;break}else if(E[je]===null){E[je]=de,Ee=je;break}if(Ee===-1)break}let Me=A[Ee];Me&&Me.connect(de)}}function z(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,de=Y.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(de=g.depthFar)),F.near=P.near=T.near=ae,F.far=P.far=T.far=de,(L!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,G=F.far),F.layers.mask=Y.layers.mask|6,T.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Ee=Y.parent,Me=F.cameras;z(F,Ee);for(let je=0;je<Me.length;je++)z(Me[je],Ee);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),B(Y,F,Ee)};function B(Y,ae,de){de===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Oa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let q=null;function re(Y,ae){if(h=ae.getViewerPose(l||a),m=ae,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ee=!1;de.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let Ue=0;Ue<de.length;Ue++){let mt=de[Ue],wt=null;if(d!==null)wt=d.getViewport(mt);else{let Qt=f.getViewSubImage(u,mt);wt=Qt.viewport,Ue===0&&(e.setRenderTargetTextures(y,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(y))}let ot=I[Ue];ot===void 0&&(ot=new oi,ot.layers.enable(Ue),ot.viewport=new dt,I[Ue]=ot),ot.matrix.fromArray(mt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(mt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(wt.x,wt.y,wt.width,wt.height),Ue===0&&(F.matrix.copy(ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(ot)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let Ue=f.getDepthInformation(de[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let Ue=0;Ue<de.length;Ue++){let mt=de[Ue].camera;if(mt){let wt=p[mt];wt||(wt=new ll,p[mt]=wt);let ot=f.getCameraImage(mt);wt.sourceTexture=ot}}}}for(let de=0;de<A.length;de++){let Ee=E[de],Me=A[de];Ee!==null&&Me!==void 0&&Me.update(Ee,ae,l||a)}q&&q(Y,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Se=new Q0;Se.setAnimationLoop(re),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},mw=new et,cg=new Ze;cg.set(-1,0,0,0,1,0,0,0,1);function gw(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,td(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bw(n,e,t,i){let s={},r={};function a(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(m(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let A=S.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){let S=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,x=y.length;E<x;E++){let w=y[E];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)h(w[R],E,R,A);else h(w,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,y,A){if(u(v,S,y,A)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let T=x[R],P=b(T,!0);f(T,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function u(v,S,y,A){let E=v.value,x=S+"_"+y;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let w=A[x],R=!1;for(let T=0;T<E.length;T++)d(E[T],w,T)===!0&&(R=!0);return R}return d(E,A,x)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let A=S[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let S=v.uniforms,y=0,A=16;for(let x=0,w=S.length;x<w;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,P=R.length;T<P;T++){let I=R[T],F=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[x])||Array.isArray(I.value),G=y;for(let V=0,ie=F.length;V<ie;V++){let z=F[V],B=b(z,L),q=y%A,re=q%B.boundary,Se=q+re;y+=re,Se!==0&&A-Se<B.storage&&(y+=A-Se),V===0&&(G=y),y+=B.storage}let j=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new j((y-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let E=y%A;return E>0&&(y+=A-E),v.__size=y,v.__cache={},this}function b(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ks=null;function vw(){return ks===null&&(ks=new Wa(xw,16,16,Er,fs),ks.name="DFG_LUT",ks.minFilter=Nn,ks.magFilter=Nn,ks.wrapS=Xi,ks.wrapT=Xi,ks.generateMipmaps=!1,ks.needsUpdate=!0),ks}var eu=class{constructor(e={}){let{canvas:t=M0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let b=d,g=new Set([vh,xh,bh]),p=new Set([Zn,us,Qa,ta,ph,mh]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,I=null,F=null,L=null,G=null;this._outputColorSpace=qt;let j=0,V=0,ie=null,z=-1,B=null,q=new dt,re=new dt,Se=null,Y=new ke(0),ae=0,de=t.width,Ee=t.height,Me=1,je=null,Ot=null,Ue=new dt(0,0,de,Ee),mt=new dt(0,0,de,Ee),wt=!1,ot=new _r,Qt=new Wc,Bt=!1,mi=!1,Jt=new et,Ms=new U,Rn=new dt,Gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vi=!1;function Hi(){return ie===null?Me:1}let O=i;function Wi(M,N){return t.getContext(M,N)}let Ht,Wt,we,vn,Xe,Qe,k,_,W,oe,se,pe,ye,ee,te,ge,D,ne,Q,be,ue,me,Be;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let N="webgl2";if(O=Wi(N,M),O===null)throw Wi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(M){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Je("WebGLRenderer: "+M.message),M}function at(){Ht=new k_(O),Ht.init(),ue=new fw(O,Ht),Wt=new v_(O,Ht,e,ue),we=new hw(O,Ht),Wt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),F=O.createFramebuffer(),L=O.createFramebuffer(),G=O.createFramebuffer(),vn=new I_(O),Xe=new J2,Qe=new uw(O,Ht,we,Xe,Wt,ue,vn),k=new C_(T),_=new D1(O),me=new b_(O,_),W=new P_(O,_,vn,me),oe=new D_(O,W,_,me,vn),ne=new z_(O,Wt,Qe),te=new y_(Xe),se=new Y2(T,k,Ht,Wt,me,te),pe=new gw(T,Xe),ye=new Z2,ee=new sw(Ht),D=new g_(T,k,we,oe,m,c),ge=new cw(T,oe,Wt),Be=new bw(O,vn,Wt,we),Q=new x_(O,Ht,vn),be=new L_(O,Ht,vn),vn.programs=se.programs,T.capabilities=Wt,T.extensions=Ht,T.properties=Xe,T.renderLists=ye,T.shadowMap=ge,T.state=we,T.info=vn}b!==Zn&&(R=new N_(b,t.width,t.height,o,s,r));let ce=new vd(T,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let M=Ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(M){M!==void 0&&(Me=M,this.setSize(de,Ee,!1))},this.getSize=function(M){return M.set(de,Ee)},this.setSize=function(M,N,Z=!0){if(ce.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}de=M,Ee=N,t.width=Math.floor(M*Me),t.height=Math.floor(N*Me),Z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(de*Me,Ee*Me).floor()},this.setDrawingBufferSize=function(M,N,Z){de=M,Ee=N,Me=Z,t.width=Math.floor(M*Z),t.height=Math.floor(N*Z),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(b===Zn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(Ue)},this.setViewport=function(M,N,Z,H){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,N,Z,H),we.viewport(q.copy(Ue).multiplyScalar(Hi()).round())},this.getScissor=function(M){return M.copy(mt)},this.setScissor=function(M,N,Z,H){M.isVector4?mt.set(M.x,M.y,M.z,M.w):mt.set(M,N,Z,H),we.scissor(re.copy(mt).multiplyScalar(Hi()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(M){we.setScissorTest(wt=M)},this.setOpaqueSort=function(M){je=M},this.setTransparentSort=function(M){Ot=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Z=!0){let H=0;if(M){let X=!1;if(ie!==null){let _e=ie.texture.format;X=g.has(_e)}if(X){let _e=ie.texture.type,Pe=p.has(_e),xe=D.getClearColor(),Re=D.getClearAlpha(),De=xe.r,nt=xe.g,ht=xe.b;Pe?(v[0]=De,v[1]=nt,v[2]=ht,v[3]=Re,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=De,S[1]=nt,S[2]=ht,S[3]=Re,O.clearBufferiv(O.COLOR,0,S))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),I=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),D.dispose(),ye.dispose(),ee.dispose(),Qe.dispose(),Xe.dispose(),k.dispose(),oe.dispose(),W.dispose(),me.dispose(),Be.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Yp),ce.removeEventListener("sessionend",Jp),Br.stop()};function Ge(M){M.preventDefault(),Qo("WebGLRenderer: Context Lost."),P=!0}function rt(){Qo("WebGLRenderer: Context Restored."),P=!1;let M=vn.autoReset,N=ge.enabled,Z=ge.autoUpdate,H=ge.needsUpdate,X=ge.type;at(),vn.autoReset=M,ge.enabled=N,ge.autoUpdate=Z,ge.needsUpdate=H,ge.type=X}function Te(M){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function kt(M){let N=M.target;N.removeEventListener("dispose",kt),Cn(N)}function Cn(M){dr(M),Xe.remove(M)}function dr(M){let N=Xe.get(M).programs;N!==void 0&&(N.forEach(function(Z){se.releaseProgram(Z)}),M.isShaderMaterial&&se.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Z,H,X,_e){N===null&&(N=Gi);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Sx(M,N,Z,H,X);we.setMaterial(H,Pe);let Re=Z.index,De=1;if(H.wireframe===!0){if(Re=W.getWireframeAttribute(Z),Re===void 0)return;De=2}let nt=Z.drawRange,ht=Z.attributes.position,Le=nt.start*De,ut=(nt.start+nt.count)*De;_e!==null&&(Le=Math.max(Le,_e.start*De),ut=Math.min(ut,(_e.start+_e.count)*De)),Re!==null?(Le=Math.max(Le,0),ut=Math.min(ut,Re.count)):ht!=null&&(Le=Math.max(Le,0),ut=Math.min(ut,ht.count));let dn=ut-Le;if(dn<0||dn===1/0)return;me.setup(X,H,xe,Z,Re);let Dt,zt=Q;if(Re!==null&&(Dt=_.get(Re),zt=be,zt.setIndex(Dt)),X.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*Hi()),zt.setMode(O.LINES)):zt.setMode(O.TRIANGLES);else if(X.isLine){let Xn=H.linewidth;Xn===void 0&&(Xn=1),we.setLineWidth(Xn*Hi()),X.isLineSegments?zt.setMode(O.LINES):X.isLineLoop?zt.setMode(O.LINE_LOOP):zt.setMode(O.LINE_STRIP)}else X.isPoints?zt.setMode(O.POINTS):X.isSprite&&zt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))zt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xn=X._multiDrawStarts,Ie=X._multiDrawCounts,ri=X._multiDrawCount,St=Re?_.get(Re).bytesPerElement:1,Gr=Xe.get(H).currentProgram.getUniforms();for(let jn=0;jn<ri;jn++)Gr.setValue(O,"_gl_DrawID",jn),zt.render(Xn[jn]/St,Ie[jn])}else if(X.isInstancedMesh)zt.renderInstances(Le,dn,X.count);else if(Z.isInstancedBufferGeometry){let Xn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Xn);zt.renderInstances(Le,dn,Ie)}else zt.render(Le,dn)};function Kp(M,N,Z,H){I!==null&&M.isNodeMaterial&&I.setObject(H,M),Bt===!0&&te.setState(M,Z,!1),M.transparent===!0&&M.side===Et&&M.forceSinglePass===!1?(M.side=Xt,M.needsUpdate=!0,Fo(M,N,H),M.side=Rs,M.needsUpdate=!0,Fo(M,N,H),M.side=Et):Fo(M,N,H)}this.compile=function(M,N,Z=null){Z===null&&(Z=M),I!==null&&I.renderStart(M,N,Z),E=ee.get(Z),E.init(N),w.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),M!==Z&&M.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),mi=this.localClippingEnabled,Bt=te.init(this.clippingPlanes,mi),Bt===!0&&te.setGlobalState(this.clippingPlanes,N),I!==null&&ge.render(E.state.shadowsArray,Z,N);let H=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let xe=_e[Pe];Kp(xe,Z,N,X),H.add(xe)}else Kp(_e,Z,N,X),H.add(_e)}),E=w.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(M,N,Z=null){let H=this.compile(M,N,Z);return new Promise(X=>{function _e(){if(H.forEach(function(Pe){let Re=Xe.get(Pe).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Pe)}),H.size===0){X(M);return}setTimeout(_e,10)}Ht.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Hu=null;function wx(M){Hu&&Hu(M)}function Yp(){Br.stop()}function Jp(){Br.start()}let Br=new Q0;Br.setAnimationLoop(wx),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(M){Hu=M,ce.setAnimationLoop(M),M===null?Br.stop():Br.start()},ce.addEventListener("sessionstart",Yp),ce.addEventListener("sessionend",Jp),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(M,N);let Z=ce.enabled===!0&&ce.isPresenting===!0,H=R!==null&&(ie===null||Z)&&R.begin(T,ie);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,N,ie),E=ee.get(M,w.length),E.init(N),E.state.textureUnits=Qe.getTextureUnits(),w.push(E),Jt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Qt.setFromArrayCamera(N):ot.setFromProjectionMatrix(Jt,ji,N.reversedDepth),mi=this.localClippingEnabled,Bt=te.init(this.clippingPlanes,mi),A=ye.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Wu(Pe,N,-1/0,T.sortObjects)}Wu(M,N,0,T.sortObjects),A.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&A.sort(je,Ot),Vi=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Vi&&D.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&te.beginShadows();let X=E.state.shadowsArray;if(ge.render(X,M,N),Bt===!0&&te.endShadows(),(H&&R.hasRenderPass())===!1){let Pe=A.opaque,xe=A.transmissive;if(E.setupLights(),N.isArrayCamera){let Re=N.cameras;if(xe.length>0)for(let De=0,nt=Re.length;De<nt;De++){let ht=Re[De];Zp(Pe,xe,M,ht)}Vi&&D.render(M);for(let De=0,nt=Re.length;De<nt;De++){let ht=Re[De];$p(A,M,ht,ht.viewport)}}else xe.length>0&&Zp(Pe,xe,M,N),Vi&&D.render(M),$p(A,M,N)}ie!==null&&V===0&&(Qe.updateMultisampleRenderTarget(ie),Qe.updateRenderTargetMipmap(ie)),H&&R.end(T),M.isScene===!0&&M.onAfterRender(T,M,N),me.resetDefaultState(),z=-1,B=null,w.pop(),w.length>0?(E=w[w.length-1],Qe.setTextureUnits(E.state.textureUnits),Bt===!0&&te.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function Wu(M,N,Z,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Pe=N.isArrayCamera?Qt:ot;if(!M.frustumCulled||M.intersectsFrustum(Pe)){H&&Rn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Jt);let xe=oe.update(M),Re=M.material;Re.visible&&A.push(M,xe,Re,Z,Rn.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Pe=N.isArrayCamera?Qt:ot;if(!M.frustumCulled||M.intersectsFrustum(Pe)){let xe=oe.update(M),Re=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Rn.copy(M.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Rn.copy(xe.boundingSphere.center)),Rn.applyMatrix4(M.matrixWorld).applyMatrix4(Jt)),Array.isArray(Re)){let De=xe.groups;for(let nt=0,ht=De.length;nt<ht;nt++){let Le=De[nt],ut=Re[Le.materialIndex];ut&&ut.visible&&A.push(M,xe,ut,Z,Rn.z,Le,N)}}else Re.visible&&A.push(M,xe,Re,Z,Rn.z,null,N)}}}let _e=M.children;for(let Pe=0,xe=_e.length;Pe<xe;Pe++)Wu(_e[Pe],N,Z,H)}function $p(M,N,Z,H){let{opaque:X,transmissive:_e,transparent:Pe}=M;E.setupLightsView(Z),Bt===!0&&te.setGlobalState(T.clippingPlanes,Z),H&&we.viewport(q.copy(H)),X.length>0&&ec(X,N,Z),_e.length>0&&ec(_e,N,Z),Pe.length>0&&ec(Pe,N,Z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Zp(M,N,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Le=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new ki(1,1,{generateMipmaps:!0,type:Le?fs:Zn,minFilter:ci,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let _e=E.state.transmissionRenderTarget[H.id],Pe=H.viewport||q;_e.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Re=T.getActiveCubeFace(),De=T.getActiveMipmapLevel();T.setRenderTarget(_e),T.getClearColor(Y),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Vi&&D.render(Z);let nt=T.toneMapping;T.toneMapping=Cs;let ht=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Bt===!0&&te.setGlobalState(T.clippingPlanes,H),ec(M,Z,H),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ut=0,dn=N.length;ut<dn;ut++){let Dt=N[ut],{object:zt,geometry:Xn,material:Ie,group:ri}=Dt;if(Ie.side===Et&&zt.layers.test(H.layers)){let St=Ie.side;Ie.side=Xt,Ie.needsUpdate=!0,Qp(zt,Z,H,Xn,Ie,ri),Ie.side=St,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e))}T.setRenderTarget(xe,Re,De),T.setClearColor(Y,ae),ht!==void 0&&(H.viewport=ht),T.toneMapping=nt}function ec(M,N,Z){let H=N.isScene===!0?N.overrideMaterial:null;for(let X=0,_e=M.length;X<_e;X++){let Pe=M[X],{object:xe,geometry:Re,group:De}=Pe,nt=Pe.material;nt.allowOverride===!0&&H!==null&&(nt=H),xe.layers.test(Z.layers)&&Qp(xe,N,Z,Re,nt,De)}}function Qp(M,N,Z,H,X,_e){I!==null&&X.isNodeMaterial&&I.setObject(M,X),M.onBeforeRender(T,N,Z,H,X,_e),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(T,N,Z,H,M,_e),X.transparent===!0&&X.side===Et&&X.forceSinglePass===!1?(X.side=Xt,X.needsUpdate=!0,T.renderBufferDirect(Z,N,H,X,M,_e),X.side=Rs,X.needsUpdate=!0,T.renderBufferDirect(Z,N,H,X,M,_e),X.side=Et):T.renderBufferDirect(Z,N,H,X,M,_e),M.onAfterRender(T,N,Z,H,X,_e)}function em(M){let N=0;for(let Z of M)Z.texture!==null&&N++;return N}function Fo(M,N,Z){N.isScene!==!0&&(N=Gi);let H=Xe.get(M),X=E.state.lights,_e=E.state.shadowsArray,Pe=X.state.version,xe=se.getParameters(M,X.state,_e,N,Z,E.state.lightProbeGridArray),Re=se.getProgramCacheKey(xe),De=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=k.get(M.envMap||H.environment,nt),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",kt),De=new Map,H.programs=De,H.programVariants=new Map);let ht=De.get(Re);if(ht!==void 0){if(H.currentProgram===ht&&H.lightsStateVersion===Pe)return nm(M,xe),ht}else xe.uniforms=se.getUniforms(M),I!==null&&M.isNodeMaterial&&I.build(M,Z,xe),M.onBeforeCompile(xe,T),ht=se.acquireProgram(xe,Re),De.set(Re,ht),H.uniforms=xe.uniforms;let Le=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=te.uniform),nm(M,xe),H.needsLights=Ax(M),H.lightsStateVersion=Pe,H.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=em(E.state.lightProbeGridArray),H.currentProgram=ht,H.uniformsList=null,ht}function Mx(M,N,Z,H,X){let _e=Xe.get(M),Pe=_e.currentProgram.id+","+H+","+X,xe=_e.programVariants.get(Pe);return xe===void 0?(xe=Fo(M,N,Z),_e.programVariants.set(Pe,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=X),xe}function tm(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=eo.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function nm(M,N){let Z=Xe.get(M);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Sx(M,N,Z,H,X){N.isScene!==!0&&(N=Gi),Qe.resetTextureUnits();let _e=N.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,xe=ie===null?T.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ft.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=k.get(H.envMap||Pe,Re),nt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!Z.morphAttributes.position,ut=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,Dt=Cs;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Dt=T.toneMapping);let zt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Xn=zt!==void 0?zt.length:0,Ie=Xe.get(H),ri=E.state.lights;if(Bt===!0&&(mi===!0||M!==B)){let $t=M===B&&H.id===z;te.setState(H,M,$t)}let St=!1,Gr=!1;H.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==ri.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==De||H.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==nt||Ie.vertexTangents!==ht||Ie.morphTargets!==Le||Ie.morphNormals!==ut||Ie.morphColors!==dn||Ie.morphTargetsCount!==Xn||Ie.numLightProbeGrids!==em(E.state.lightProbeGridArray)?St=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Dt)&&(Gr=!0):(St=!0,Ie.__version=H.version);let jn=Ie.currentProgram;(St===!0||Gr===!0)&&(jn=Gr===!0?Mx(H,N,X,xe,Dt):Fo(H,N,X),I&&H.isNodeMaterial&&I.onUpdateProgram(H,jn,Ie));let tc=!1,pr=!1,Vr=!1,vt=jn.getUniforms(),Fn=Ie.uniforms;if(we.useProgram(jn.program)&&(tc=!0,pr=!0,Vr=!0),H.id!==z&&(z=H.id,pr=!0),tc||B!==M){we.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",M.projectionMatrix),vt.setValue(O,"viewMatrix",M.matrixWorldInverse);let kn=vt.map.cameraPosition;kn!==void 0&&kn.setValue(O,Ms.setFromMatrixPosition(M.matrixWorld)),Wt.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&vt.setValue(O,"isOrthographic",M.isOrthographicCamera===!0),B!==M&&(B=M,pr=!0,Vr=!0)}if(Ie.needsLights&&(ri.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",ri.state.sunShadowMap,Qe),ri.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,Qe),ri.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",ri.state.spotShadowMap,Qe),ri.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",ri.state.pointShadowMap,Qe)),X.isSkinnedMesh){vt.setOptional(O,X,"bindMatrix"),vt.setOptional(O,X,"bindMatrixInverse");let $t=X.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),vt.setValue(O,"boneTexture",$t.boneTexture,Qe))}X.isBatchedMesh&&(vt.setOptional(O,X,"batchingTexture"),vt.setValue(O,"batchingTexture",X._matricesTexture,Qe),vt.setOptional(O,X,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",X._indirectTexture,Qe),vt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",X._colorsTexture,Qe));let ss=Z.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&ne.update(X,Z,jn),(pr||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,vt.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Fn.envMapIntensity.value=N.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=vw()),pr){if(vt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&Tx(Fn,Vr),_e&&H.fog===!0&&pe.refreshFogUniforms(Fn,_e),pe.refreshMaterialUniforms(Fn,H,Me,Ee,E.state.transmissionRenderTarget[M.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let $t=y,kn=0;for(let Vs of E.state.lightProbeGridArray)Vs.texture!==null&&($t.textures[kn]=Vs.texture,$t.min[kn]=Vs.boundingBox.min,$t.max[kn]=Vs.boundingBox.max,$t.resolution[kn]=Vs.resolution,kn++);for(let Vs in $t)$t[Vs].length=kn;Fn.probesSH.value=$t.textures,Fn.probesMin.value=$t.min,Fn.probesMax.value=$t.max,Fn.probesResolution.value=$t.resolution}eo.upload(O,tm(Ie),Fn,Qe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(eo.upload(O,tm(Ie),Fn,Qe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&vt.setValue(O,"center",X.center),vt.setValue(O,"modelViewMatrix",X.modelViewMatrix),vt.setValue(O,"normalMatrix",X.normalMatrix),vt.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let $t=H.uniformsGroups;for(let kn=0,Vs=$t.length;kn<Vs;kn++){let sm=$t[kn];Be.update(sm,jn),Be.bind(sm,jn)}}return jn}function Tx(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Ax(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(M,N,Z){let H=Xe.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xe.get(M.texture).__webglTexture=N,Xe.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let Z=Xe.get(M);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Z=0){ie=M,j=N,V=Z;let H=null,X=!1,_e=!1;if(M){let xe=Xe.get(M);if(xe.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),q.copy(M.viewport),re.copy(M.scissor),Se=M.scissorTest,we.viewport(q),we.scissor(re),we.setScissorTest(Se),z=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(M);else if(xe.__hasExternalTextures)Qe.rebindTextures(M,Xe.get(M.texture).__webglTexture,Xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(xe.__boundDepthTexture!==nt){if(nt!==null&&Xe.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(_e=!0);let De=Xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[N])?H=De[N][Z]:H=De[N],X=!0):M.samples>0&&Qe.useMultisampledRTT(M)===!1?H=Xe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[Z]:H=De,q.copy(M.viewport),re.copy(M.scissor),Se=M.scissorTest}else q.copy(Ue).multiplyScalar(Me).floor(),re.copy(mt).multiplyScalar(Me).floor(),Se=wt;if(Z!==0&&(H=F),we.bindFramebuffer(O.FRAMEBUFFER,H)&&we.drawBuffers(M,H),we.viewport(q),we.scissor(re),we.setScissorTest(Se),X){let xe=Xe.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,Z)}else if(_e){let xe=N;for(let Re=0;Re<M.textures.length;Re++){let De=Xe.get(M.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,De.__webglTexture,Z,xe)}}else if(M!==null&&Z!==0){let xe=Xe.get(M.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Z)}z=-1};function im(M){let N=Xe.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Wt.textureFormatReadable(M.format),N.__typeReadable=Wt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Z,H,X,_e,Pe,xe=0){if(!(M&&M.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re){we.bindFramebuffer(O.FRAMEBUFFER,Re);try{let De=M.textures[xe],nt=De.format,ht=De.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Le=im(De);if(Le.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&Z>=0&&Z<=M.height-X&&O.readPixels(N,Z,H,X,ue.convert(nt),ue.convert(ht),_e)}finally{let De=ie!==null?Xe.get(ie).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,N,Z,H,X,_e,Pe,xe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Re=Re[Pe],Array.isArray(Re)&&(Re=Re[0])),Re)if(N>=0&&N<=M.width-H&&Z>=0&&Z<=M.height-X){we.bindFramebuffer(O.FRAMEBUFFER,Re);let De=M.textures[xe],nt=De.format,ht=De.type;M.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Le=im(De);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(N,Z,H,X,ue.convert(nt),ue.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let dn=ie!==null?Xe.get(ie).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,dn);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await T0(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Z=0){let H=Math.pow(2,-Z),X=Math.floor(M.image.width*H),_e=Math.floor(M.image.height*H),Pe=N!==null?N.x:0,xe=N!==null?N.y:0;Qe.setTexture2D(M,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Pe,xe,X,_e),we.unbindTexture()},this.copyTextureToTexture=function(M,N,Z=null,H=null,X=0,_e=0){let Pe,xe,Re,De,nt,ht,Le,ut,dn,Dt=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(Z!==null)Pe=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,nt=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let vt=Math.pow(2,-X);Pe=Math.floor(Dt.width*vt),xe=Math.floor(Dt.height*vt),M.isDataArrayTexture?Re=Dt.depth:M.isData3DTexture?Re=Math.floor(Dt.depth*vt):Re=1,De=0,nt=0,ht=0}H!==null?(Le=H.x,ut=H.y,dn=H.z):(Le=0,ut=0,dn=0);let zt=ue.convert(N.format),Xn=ue.convert(N.type),Ie;N.isData3DTexture?(Qe.setTexture3D(N,0),Ie=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qe.setTexture2DArray(N,0),Ie=O.TEXTURE_2D_ARRAY):(Qe.setTexture2D(N,0),Ie=O.TEXTURE_2D),we.activeTexture(O.TEXTURE0),we.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),we.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),we.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ri=we.getParameter(O.UNPACK_ROW_LENGTH),St=we.getParameter(O.UNPACK_IMAGE_HEIGHT),Gr=we.getParameter(O.UNPACK_SKIP_PIXELS),jn=we.getParameter(O.UNPACK_SKIP_ROWS),tc=we.getParameter(O.UNPACK_SKIP_IMAGES);we.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),we.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),we.pixelStorei(O.UNPACK_SKIP_PIXELS,De),we.pixelStorei(O.UNPACK_SKIP_ROWS,nt),we.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let pr=M.isDataArrayTexture||M.isData3DTexture,Vr=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let vt=Xe.get(M),Fn=Xe.get(N),ss=Xe.get(vt.__renderTarget),$t=Xe.get(Fn.__renderTarget);we.bindFramebuffer(O.READ_FRAMEBUFFER,ss.__webglFramebuffer),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let kn=0;kn<Re;kn++)pr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(M).__webglTexture,X,ht+kn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.get(N).__webglTexture,_e,dn+kn)),O.blitFramebuffer(De,nt,De+Pe,nt+xe,Le,ut,Le+Pe,ut+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Xe.has(M)){let vt=Xe.get(M),Fn=Xe.get(N);we.bindFramebuffer(O.READ_FRAMEBUFFER,L),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let ss=0;ss<Re;ss++)pr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,X,ht+ss):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,X),Vr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fn.__webglTexture,_e,dn+ss):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fn.__webglTexture,_e),X!==0?O.blitFramebuffer(De,nt,De+Pe,nt+xe,Le,ut,Le+Pe,ut+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Vr?O.copyTexSubImage3D(Ie,_e,Le,ut,dn+ss,De,nt,Pe,xe):O.copyTexSubImage2D(Ie,_e,Le,ut,De,nt,Pe,xe);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vr?M.isDataTexture||M.isData3DTexture?O.texSubImage3D(Ie,_e,Le,ut,dn,Pe,xe,Re,zt,Xn,Dt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,_e,Le,ut,dn,Pe,xe,Re,zt,Dt.data):O.texSubImage3D(Ie,_e,Le,ut,dn,Pe,xe,Re,zt,Xn,Dt):M.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Le,ut,Pe,xe,zt,Xn,Dt.data):M.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Le,ut,Dt.width,Dt.height,zt,Dt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Le,ut,Pe,xe,zt,Xn,Dt);we.pixelStorei(O.UNPACK_ROW_LENGTH,ri),we.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),we.pixelStorei(O.UNPACK_SKIP_PIXELS,Gr),we.pixelStorei(O.UNPACK_SKIP_ROWS,jn),we.pixelStorei(O.UNPACK_SKIP_IMAGES,tc),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),we.unbindTexture()},this.initRenderTarget=function(M){Xe.get(M).__webglFramebuffer===void 0&&Qe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qe.setTextureCube(M,0):M.isData3DTexture?Qe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qe.setTexture2DArray(M,0):Qe.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){j=0,V=0,ie=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var hi={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Vt=U,zi=gi,_w=Ki,C={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Sn=.085,Td=hi.names,ww=["index","middle","ring","pinky"],Mn=n=>Td.indexOf(n),lu=new Vt(1,0,0),hg=new Vt(0,1,0),rr=new Vt(0,0,1),ps=35*Math.PI/180,ao={};for(let n in hi.kinds){let e=Td.map(t=>new Vt(...hi.kinds[n].bones[t]));ao[n]={rest:e,LEN:{th:e[Mn("thighL")].distanceTo(e[Mn("shinL")]),sh:e[Mn("shinL")].distanceTo(e[Mn("footL")]),ua:e[Mn("armL")].distanceTo(e[Mn("foreL")]),fa:e[Mn("foreL")].distanceTo(e[Mn("handL")])}}}var dg=n=>ao[n],nr=new Vt,Rl=new Vt,Mw=new Vt,iu=new Vt,yd=new Vt,rn=new zi,ei=new zi,so=new zi,su=new _w,ug=new et;function ru(n,e,t){iu.copy(e).negate(),yd.crossVectors(iu,t).normalize();let i=Mw.crossVectors(yd,iu).normalize();return ug.makeBasis(yd,iu,i),n.setFromRotationMatrix(ug)}var ms=()=>{let n=new Float32Array(C.N);return n[C.L]=.095,n[C.R]=-.095,n[C.L+1]=n[C.R+1]=Sn,n};function cu(n="M"){return Td.map((e,t)=>{let i=new Ha;return i.name=e,i.position.copy(ao[n].rest[t]),i})}var pg=(n="M")=>ao[n].rest.map(e=>new et().makeTranslation(-e.x,-e.y,-e.z)),Cl=new zi,ir=new zi,_d=new zi,wd=new zi,no=new Vt,au=new Vt,Rr=new Vt,ou=new zi,Zi=new Vt,sr=new Vt;function hu(n,e,t="M"){let{rest:i,LEN:s}=ao[t];Cl.setFromEuler(su.set(e[C.ppitch],e[C.pyaw],e[C.proll],"YXZ")),ir.setFromEuler(su.set(e[C.cpitch],e[C.cyaw],e[C.croll],"YXZ")),_d.slerpQuaternions(Cl,ir,.5);let r=n[0];r.position.copy(i[0]).add(nr.set(e[C.px],e[C.py],e[C.pz])),r.quaternion.copy(Cl);let a=n[1];a.position.copy(i[1]).sub(i[0]).applyQuaternion(Cl).add(r.position),a.quaternion.copy(_d);let o=n[2];o.position.copy(i[2]).sub(i[1]).applyQuaternion(_d).add(a.position),o.quaternion.copy(ir),wd.setFromEuler(su.set(e[C.hpitch],e[C.hyaw],0,"YXZ"));let c=n[3];c.position.copy(i[3]).sub(i[2]).applyQuaternion(ir).add(o.position),c.quaternion.slerpQuaternions(ir,wd,.45);let l=n[4];l.position.copy(i[4]).sub(i[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(wd);for(let h=0;h<2;h++){let f=h?-1:1,u=h?C.R:C.L,d=h?"R":"L",m=h?ro.R:ro.L;no.copy(i[m]).sub(i[0]).applyQuaternion(Cl).add(r.position),Rr.set(e[u],e[u+1],e[u+2]),Zi.subVectors(Rr,no);let b=Zi.length(),g=(s.th+s.sh)*.9995;b>g&&(Zi.multiplyScalar(g/b),Rr.copy(no).add(Zi),b=g),Zi.divideScalar(b);let p=f*e[u+6];sr.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(rn.setFromAxisAngle(hg,e[C.pyaw]*.6)),sr.addScaledVector(Zi,-sr.dot(Zi)),sr.lengthSq()<.02&&sr.set(0,Zi.z>0?1:-1,0).addScaledVector(Zi,-Zi.y*(Zi.z>0?1:-1)),sr.normalize();let v=(s.th*s.th+b*b-s.sh*s.sh)/(2*b),S=Math.sqrt(Math.max(0,s.th*s.th-v*v));au.copy(no).addScaledVector(Zi,v).addScaledVector(sr,S);let y=n[m],A=n[m+1],E=n[m+2],x=n[m+3];y.position.copy(no),ru(y.quaternion,nr.subVectors(au,no).normalize(),sr),A.position.copy(au),ru(A.quaternion,nr.subVectors(Rr,au).normalize(),sr),ou.setFromEuler(su.set(e[u+3],f*e[u+4],f*e[u+5],"YXZ")),E.position.copy(Rr),E.quaternion.copy(ou),x.position.copy(i[m+3]).sub(i[m+2]).applyQuaternion(ou).add(Rr);let w=Rr.y<.24&&e[u+3]>0?Math.min(e[u+3],.75)*$h.smoothstep(.26-Rr.y,0,.08):0;x.quaternion.copy(ou).multiply(rn.setFromAxisAngle(lu,-w));let R=h?C.AR:C.AL,T=h?ro.AR:ro.AL,P=n[T],I=n[T+1],F=n[T+2],L=Ad[d],G=n[L.clav],j=mg[d],V=Math.max(0,Math.max(e[R+1],Math.abs(e[R]))-1.1);if(G.position.copy(i[L.clav]).sub(i[2]).applyQuaternion(ir).add(o.position),G.quaternion.copy(ir).multiply(rn.setFromAxisAngle(rr,f*Math.min(.32,V*.24))),P.position.copy(i[T]).sub(i[L.clav]).applyQuaternion(G.quaternion).add(G.position),ei.setFromAxisAngle(rr,f*e[R+1]).multiply(rn.setFromAxisAngle(lu,-e[R])).multiply(rn.setFromAxisAngle(hg,-f*e[R+2])),so.copy(ir).multiply(ei),P.quaternion.copy(so).multiply(j),nr.set(0,-s.ua,0).applyQuaternion(so).add(P.position),I.position.copy(nr),ei.copy(so).multiply(rn.setFromAxisAngle(lu,-e[R+3])),I.quaternion.copy(ei).multiply(j),F.position.set(0,-s.fa,0).applyQuaternion(ei).add(I.position),F.quaternion.copy(I.quaternion),e[C.hold]>.001){let ie=e[C.hold];Rl.set(e[C.hx]+f*e[C.spread],e[C.hy],e[C.hz]).sub(P.position);let z=Rl.length(),B=(s.ua+s.fa)*.995;z>B&&(Rl.multiplyScalar(B/z),z=B);let q=Rl.clone().divideScalar(z),re=new Vt(f*.75,-.55,-.35).applyQuaternion(ir);re.addScaledVector(q,-re.dot(q)).normalize();let Se=(s.ua**2+z*z-s.fa**2)/(2*z),Y=Math.sqrt(Math.max(0,s.ua**2-Se*Se)),ae=P.position.clone().addScaledVector(q,Se).addScaledVector(re,Y),de=P.position.clone().add(Rl),Ee=re.clone().negate(),Me=ru(new zi,ae.clone().sub(P.position).normalize(),Ee).multiply(rn.setFromAxisAngle(rr,-f*ps)),je=ru(new zi,de.clone().sub(ae).normalize(),Ee).multiply(rn.setFromAxisAngle(rr,-f*ps));P.quaternion.slerp(Me,ie),nr.set(f*Math.sin(ps),-Math.cos(ps),0).applyQuaternion(P.quaternion),I.position.copy(P.position).addScaledVector(nr,s.ua),I.quaternion.slerp(je,ie),nr.set(f*Math.sin(ps),-Math.cos(ps),0).applyQuaternion(I.quaternion),F.position.copy(I.position).addScaledVector(nr,s.fa),F.quaternion.copy(I.quaternion)}}Sw(n,t,e[C.hold])}function Sw(n,e="M",t=0){let{rest:i}=ao[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?ro.AR:ro.AL,c=n[o+1],l=n[o+2],h=Ad[a];rn.copy(c.quaternion).invert().multiply(l.quaternion);let f=Md[a],u=rn.x*f.x+rn.y*f.y+rn.z*f.z;ei.set(f.x*u,f.y*u,f.z*u,rn.w),ei.lengthSq()<1e-6?ei.identity():ei.normalize(),ei.w<0&&ei.set(-ei.x,-ei.y,-ei.z,-ei.w),so.identity().slerp(ei,.62),n[h.fore2].position.copy(i[h.fore2]).sub(i[o+1]).applyQuaternion(c.quaternion).add(c.position),n[h.fore2].quaternion.copy(c.quaternion).multiply(so);let d=l.scale.x,m=fg.a*(1-t)+.12*t,b=fg.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(m+b-.5)/2.4)),v=(S,y,A,E)=>{S.position.copy(i[y]).sub(i[E]).applyQuaternion(A.quaternion).multiplyScalar(d).add(A.position),S.scale.setScalar(d)};for(let S=0;S<4;S++){let y=h.f[S],A=n[y],E=n[y+1],x=n[y+2];v(A,y,l,o+2),A.quaternion.copy(l.quaternion).multiply(rn.setFromAxisAngle(rr,-r*(m*(1+.05*S)))).multiply(rn.setFromAxisAngle(lu,(S-1.5)*.03*p)),v(E,y+1,A,y),E.quaternion.copy(A.quaternion).multiply(rn.setFromAxisAngle(rr,-r*b*1.08)),v(x,y+2,E,y+1),x.quaternion.copy(E.quaternion).multiply(rn.setFromAxisAngle(rr,-r*b*.78))}{let S=h.thumb,y=n[S],A=n[S+1],E=n[S+2],x=Math.max(0,g-.25);v(y,S,l,o+2),y.quaternion.copy(l.quaternion).multiply(rn.setFromAxisAngle(Md[a],r*io.a*x)).multiply(rn.setFromAxisAngle(rr,r*(io.b+(io.f-io.b)*p))),v(A,S+1,y,S),A.quaternion.copy(y.quaternion).multiply(rn.setFromAxisAngle(Sd[a],r*(io.c*x+.62*p))),v(E,S+2,A,S+1),E.quaternion.copy(A.quaternion).multiply(rn.setFromAxisAngle(Sd[a],r*(io.e*x*.5+.55*p)))}}}var CA=new Vt,kA=new Vt,PA=new Vt,LA=new Vt,IA=new Vt,zA=new Vt,DA=new Vt,FA=new Vt,NA=new zi,UA=new zi,Ad={},mg={},Md={},Sd={};for(let n of"LR"){let e=n==="L"?1:-1;Ad[n]={clav:Mn("clav"+n),fore2:Mn("fore2"+n),f:ww.map(t=>Mn(t+"1"+n)),thumb:Mn("thumb1"+n)},mg[n]=new zi().setFromAxisAngle(rr,-e*ps),Sd[n]=new Vt(e*Math.cos(ps),Math.sin(ps),0),Md[n]=new Vt(e*Math.sin(ps),-Math.cos(ps),0)}var fg={a:.62,b:.72},io={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},ro={L:Mn("thighL"),R:Mn("thighR"),AL:Mn("armL"),AR:Mn("armR")},gg=Mn("head"),OA=Mn("handL"),BA=Mn("handR");var{sin:vi,cos:Rd,abs:Cd,min:kd,max:uu,PI:Di,exp:HA,sign:WA,hypot:qA,atan2:XA}=Math,oo=Di*2,ar=n=>kd(1,uu(0,n)),qe=(n,e,t)=>(t=ar((t-n)/(e-n)),t*t*(3-2*t)),ze=(n,e,t)=>n+(e-n)*t,Ed=Di/180,Pd=(n,e)=>{let t=(e-n)%oo;return t>Di&&(t-=oo),t<-Di&&(t+=oo),t},kl=(n,e,t,i)=>{for(let s=0;s<C.N;s++)n[s]=e[s]+(t[s]-e[s])*i;return n};function Mt(n,e){if(e<=n[0][0])return n[0][1];let t=n.length;if(e>=n[t-1][0])return n[t-1][1];let i=0;for(;e>n[i+1][0];)i++;let[s,r]=n[i],[a,o]=n[i+1],c=a-s,l=(e-s)/c,h=i?(o-n[i-1][1])/(a-n[i-1][0])*c:0,f=i<t-2?(n[i+2][1]-r)/(n[i+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*o-2*h-f+l*(2*r-2*o+h+f)))}function Is(n,e,t=0,i=0){let s=vi(e*2.1+t*3);n.set(ms());let r=.03+i*.05;n[C.py]=-.035-i*.13+s*.004,n[C.px]=vi(e*.9+t)*.012,n[C.cpitch]=.05+i*.42+s*.012,n[C.ppitch]=i*.22,n[C.hpitch]=-i*.05,n[C.pz]=-i*.05;for(let[a,o]of[[C.L,1],[C.R,-1]])n[a]=o*(.105+r),n[a+1]=Sn,n[a+2]=o*.03,n[a+4]=.22,n[a+6]=.2;for(let a of[C.AL,C.AR])n[a]=.12+i*.55+s*.02,n[a+1]=.16+i*.42,n[a+3]=.35+i*.55,n[a+2]=.3;return n}var bg=[0,0],gs={y:0,d:0,t:0};function Tw(n,e,t,i,s){if(n<e){let r=n/e;gs.d=ze(t,-t,r);let a=qe(.62,1,r);gs.y=Sn+a*(.055+.045*s),gs.t=a*(.75+.25*s)-qe(.22,0,r)*(.28-.1*s)}else{let r=(n-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;gs.d=ze(-t,t*(1+.12*s*(1-r)),a);let o=vi(Di*kd(1,r*1.18))*(1-r*.35);gs.y=Sn+.1*(1-qe(0,.25,r))*1+i*o,gs.t=ze(1,-.28,qe(.1,.75,r))+s*.55*o*(1-r)}}function Ld(n,e,t,i,s,r={}){let a=qe(1.2,5.2,e),o=.42+.17*e,c=ze(.6,.36,qe(.5,5,e)),l=o*c,h=ze(.07,.36,a);n.set(ms());let f=Rd(oo*2*s),u=r.low||0,d=0;for(let[b,g]of[[C.L,1],[C.R,-1]]){let p=(s+d++*.5)%1;Tw(p,c,l,h,a);let v=ze(.095,.052,a)+Cd(t)*.05;n[b]=g*v+t*gs.d,n[b+2]=i*gs.d+.02*a,n[b+1]=gs.y,n[b+3]=gs.t*i,n[b+4]=.1,n[b+6]=.06,bg[d-1]=gs.d/l}let m=bg[0];n[C.py]=-.04-.035*a+.024*a*-f*-1+.008*f-u*.08,n[C.pz]=-.02*a,n[C.pyaw]=-m*.17*a*i,n[C.ppitch]=.1*a,n[C.proll]=.05*a*vi(oo*s+.6),n[C.cpitch]=ze(.05,.27,a)*uu(.25,i)+u*.25,n[C.cyaw]=m*.24*(.3+.7*a)*i,n[C.croll]=-n[C.proll]*.7,n[C.hpitch]=.02,n[C.hyaw]=0;for(let[b,g]of[[C.AL,-1],[C.AR,1]]){let p=g*m;n[b]=.12*a+p*ze(.28,.92,a),n[b+1]=ze(.14,.2,a)+(p<0?.1*a:0),n[b+3]=ze(.35,1.55,a)+(p>0?.25*a:-.15*a),n[b+2]=.35*a+(p>0?.35*a:0)}return n}var Id=n=>n/(2*(.42+.17*n)),fu={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},zd={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function Dd(n,e,t){let i=fu[e.style],s=e.foot,r=s>0?C.L:C.R,a=s>0?C.R:C.L,o=s>0?C.AR:C.AL,c=s>0?C.AL:C.AR,l=t/i,h=e.pow??.8,f=vi(e.dir),u=Rd(e.dir),d=u,m=-f,b=(G,j)=>[e.bx+f*G+d*j,e.bz+u*G+m*j],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,v=b(-.03,-s*.21);n[a]=v[0],n[a+2]=v[1]-(e.slip||0),n[a+1]=Sn+.05*(1-qe(.1,.5,l))+(l>1.5?.05*qe(1.5,2,l)*h:0),n[a+3]=-.18*(1-qe(.2,.55,l))+.5*qe(1.35,2,l)*h,n[a+4]=-s*-e.dir*1+0,n[a+6]=.1;let S,y,A,E,x,w=0;g==="pass"?(S=Mt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),y=Mt([[0,s*.06],[1,0],[2.9,s*.1]],l),A=Mt([[0,Sn],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Sn]],l),E=-.12,x=qe(.2,.8,l)*(1-qe(1.8,2.8,l))*78*Ed):g==="curl"?(S=Mt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),y=Mt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),A=Mt([[0,Sn],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Sn]],l),E=Mt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),x=qe(.3,.9,l)*(1-qe(1.3,2.4,l))*52*Ed,w=-.18*qe(.6,1,l)*(1-qe(1.3,2,l))):g==="chip"?(S=Mt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),y=0,A=Mt([[0,Sn],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Sn]],l),E=Mt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),x=.12):(S=Mt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),y=Mt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),A=Mt([[0,Sn],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Sn]],l),E=Mt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),x=qe(.4,.9,l)*(1-qe(1.2,2,l))*.24);let R=b(S,y);n[r]=R[0],n[r+2]=R[1],n[r+1]=uu(Sn*.8,A),n[r+3]=E,n[r+4]=x+s*e.dir,n[r+5]=w,n[r+6]=x*.62+.12*qe(.2,.6,l)*(1-qe(.9,1.2,l));let T=g==="pass"?.45:g==="chip"?.6:1,P=Mt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*T;n[C.pyaw]=e.dir*.8-s*-1*P*-1,n[C.cyaw]=e.dir*.7+s*Mt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*T*1;let I=v[0]*.62,F=v[1]*.55;n[C.px]=ze(n[C.px],I,qe(0,.6,l)*(1-qe(2,3,l))),n[C.pz]=ze(n[C.pz],F-.13*qe(.1,.6,l)*T+.12*qe(1,1.7,l)*T,qe(0,.6,l)*(1-qe(2.2,3,l))),n[C.py]=-.075-.03*qe(0,.7,l)*(1-qe(1,1.6,l))+.03*qe(1.1,1.8,l)*(1-qe(2,2.8,l))*h,n[C.ppitch]=Mt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*T],[3,.03]],l),n[C.proll]=s*Mt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*T*(g==="curl"?1.35:1),n[C.cpitch]=Mt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*qe(.6,1.2,l):0),n[C.croll]=s*Mt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*T*(g==="curl"?1.5:1),n[C.hyaw]=e.dir*.5*qe(1.2,1.9,l),n[C.hpitch]=.42*qe(.1,.5,l)*(1-qe(1.25,1.7,l));let L=T;return n[o]=Mt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),n[o+1]=Mt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*L+(1-L)*.4,n[o+3]=Mt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),n[o+2]=0,n[c]=Mt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*L,n[c+1]=Mt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*L,n[c+3]=.55,n[c+2]=0,n}var xg=.34;function Fd(n,e,t){let i=e.dir<0?-1:1,s=Cd(e.dir),r=qe(0,.16,t),a=qe(.12,.36,t),o=qe(.42,.66,t),c=qe(1.25,1.8,t),l=s*(72+14*o)*Ed*a*(1-c);Is(n,t,0,.9*(1-c));let h=e.high*.62*vi(Di*ar((t-.12)/.62))*s+(1-s)*e.high*.35*vi(Di*ar((t-.1)/.6)),f=s*(1-c);n[C.rroll]=-i*l,n[C.ry]=h+f*ze(0,.115,a)*1;let u=i>0?C.L:C.R,d=i>0?C.R:C.L;return n[C.py]=ze(n[C.py],-.05,a*f)-.08*r*(1-a),n[u+1]=ze(n[u+1],.16,a*f),n[u+2]=ze(n[u+2],-.18,a*f),n[u+3]=ze(0,.7,a*f),n[d+1]=ze(n[d+1],.34,a*f),n[d]=ze(n[d],i*-.12,a*f),n[d+2]=ze(n[d+2],.1,a*f),n[d+3]=ze(0,.5,a*f),n[C.cpitch]=ze(n[C.cpitch],.12,a),n[C.croll]=-i*.22*a*f,n[C.hpitch]=0,n[C.hold]=qe(.06,.28,t)*(1-c),n[C.hx]=ze(0,i*.05,s*a),n[C.hy]=ze(.95+e.high*.75,1.72,s*a),n[C.hz]=ze(.36,.2,a),n[C.spread]=.1,n}function Aw(n,e=1){return n[C.hold]=e,n[C.hx]=0,n[C.hy]=1.02,n[C.hz]=.27,n[C.spread]=.105,n[C.cpitch]=uu(n[C.cpitch],.1),n}function Ew(n,e){let t=e/.5;return Is(n,e),n[C.AR]=Mt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(i=>[i[0],i[1]]),t),n[C.AR]=Mt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),n[C.AR+3]=Mt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),n[C.AR+1]=.25,n[C.AL]=Mt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),n[C.cyaw]=Mt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),n[C.cpitch]=Mt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),n[C.L+2]=.18,n[C.R+2]=-.16,n}function Nd(n,e,t){let i=qe(0,.16,t),s=qe(.55,.95,t),r=i*(1-s),a=e.foot||1,o=a>0?C.L:C.R,c=a>0?C.R:C.L;return Is(n,t),n[C.py]=ze(n[C.py],-.6,r),n[C.pz]=-.28*r,n[C.ppitch]=-.85*r,n[C.cpitch]=ze(.05,-.52,r),n[C.hpitch]=.1,n[C.proll]=a*.25*r,n[o]=ze(n[o],a*.04,r),n[o+1]=ze(Sn,.13,r),n[o+2]=ze(0,.52,r),n[o+3]=ze(0,-.5,r),n[c]=ze(n[c],-a*.12,r),n[c+1]=ze(Sn,.1,r),n[c+2]=ze(0,.1,r),n[c+3]=ze(0,.5,r),n[c+6]=.9*r,n[C.AL]=ze(.1,-.7,r),n[C.AR]=ze(.1,-.7,r),n[C.AL+1]=n[C.AR+1]=ze(.2,.85,r),n[C.AL+3]=n[C.AR+3]=.35,n}function Rw(n,e,t){let i=qe(0,.1,t)*(1-qe(.22,.42,t)),s=e.foot>0?C.L:C.R;return n[s]=ze(n[s],e.bx,i),n[s+2]=ze(n[s+2],kd(.55,e.bz),i),n[s+1]=ze(n[s+1],.12,i),n[s+3]=ze(n[s+3],-.1,i),n[C.py]-=.1*i,n[C.pz]+=.1*i,n[C.cpitch]+=.2*i,n[C.AL+1]+=.5*i,n[C.AR+1]+=.5*i,n}function Ud(n,e){let t=vi(Di*ar(e/.75));return n[C.cpitch]+=.7*t,n[C.py]-=.1*t,n[C.AL]+=1.1*t,n[C.AR]+=.9*t,n[C.AL+1]+=.7*t,n[C.AR+1]+=.8*t,n[C.hpitch]+=.2*t,n}function Od(n,e,t){let i=ar(e/.42),s=vi(Di*i),r=t>0?C.L:C.R,a=-Di*.75+i*oo*.8;return n[r]=ze(n[r],t*(.02+.22*Rd(a+Di*.5)),s),n[r+2]=ze(n[r+2],.36+.17*vi(a+Di*.5),s),n[r+1]=ze(n[r+1],.27,s),n[r+3]=ze(n[r+3],.3,s),n[C.pyaw]+=-t*.35*s,n[C.cyaw]+=t*.45*s,n[C.croll]+=-t*.2*s,n[C.px]+=t*.06*s,n[C.py]-=.04*s,n[C.AL+1]+=.6*s,n[C.AR+1]+=.6*s,n}function Bd(n,e,t,i=0){let s=t+i*.17;if(e==="jump"){let r=s*1.25%1,a=vi(Di*ar((r-.22)/.6));Is(n,t);let o=qe(0,.18,r)*(1-qe(.2,.3,r))+qe(.82,.9,r)*(1-qe(.92,1,r));n[C.ry]=.34*a,n[C.py]-=.13*o;for(let l of[C.L,C.R])n[l+3]=.8*a,n[l+1]=Sn+.05*a,n[l+2]=-.14*a;let c=qe(.12,.3,r)*(1-qe(.85,1,r));n[C.AL]=ze(1.2,2.9,c),n[C.AR]=ze(1.2,2.9,c),n[C.AL+1]=n[C.AR+1]=.32,n[C.AL+3]=n[C.AR+3]=ze(1.3,.35,c),n[C.hpitch]=-.25*a,n[C.cpitch]=-.1*a}else if(e==="slide"){let r=qe(0,.3,t);Is(n,t),n[C.py]=ze(-.035,-.4,r),n[C.ppitch]=-.22*r,n[C.cpitch]=-.42*r,n[C.hpitch]=-.35*r;for(let[o,c]of[[C.L,1],[C.R,-1]])n[o]=c*ze(.1,.16,r),n[o+2]=ze(0,-.38,r),n[o+1]=ze(Sn,.07,r),n[o+3]=1.45*r,n[o+6]=.25;let a=vi(t*9)*.08;n[C.AL]=n[C.AR]=ze(.2,.55+a,r),n[C.AL+1]=n[C.AR+1]=ze(.2,1.75+a,r),n[C.AL+3]=n[C.AR+3]=ze(.4,.35,r)}else if(e==="pump"){Is(n,t);let r=Cd(vi(s*5));n[C.py]-=.03*r,n[C.AR]=ze(1.9,2.6,r),n[C.AR+1]=.2,n[C.AR+3]=ze(1.7,1,r),n[C.AL]=.5,n[C.AL+3]=1.4,n[C.AL+1]=.3,n[C.cyaw]=-.25,n[C.hpitch]=-.15,n[C.croll]=.08*vi(s*5)}else e==="sad"&&(Is(n,t),n[C.cpitch]=.22,n[C.hpitch]=.55,n[C.AL]=n[C.AR]=.5,n[C.AL+1]=n[C.AR+1]=.62,n[C.AL+3]=n[C.AR+3]=1.75,n[C.AL+2]=n[C.AR+2]=.9);return n}var{sin:KA,cos:YA,abs:JA,min:$A,max:ZA,hypot:QA,atan2:eE,PI:tE,sign:nE,sqrt:iE,exp:sE}=Math,an=8,$=14,vg=(n,e)=>{an=n,$=e},ti=2.05,gn=2,yg=4,_g=(n,e)=>{ti=n,gn=e},gt=.115;var Cr=1.05;var yi=1.15;var Cw=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],wg=(n,e)=>{yg=n,Cw=e};vg(17,26);_g(2.6,2.15);wg(11,Array.from({length:10},()=>[0,0]));var zs={},Ag={},ia={},Mg=Promise.resolve(),Vd=n=>hi.names.indexOf(n);function Eg(n){for(let[e,t]of Object.entries(hi.meshes)){let i=new bt,s=new Int16Array(n,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;i.setAttribute("position",new tt(r,3)),i.setAttribute("normal",new bi(new Pi(new Int8Array(n,t.nrm,t.n*4),4),3,0,!0)),i.setAttribute("za",new tt(new Uint8Array(n,t.za,t.n*2),2)),i.setAttribute("skinIndex",new tt(new Uint8Array(n,t.si,t.n*4),4)),i.setAttribute("skinWeight",new tt(new Uint8Array(n,t.sw,t.n*4),4,!0)),t.uv!==void 0&&i.setAttribute("uv",new tt(new Uint16Array(n,t.uv,t.n*2),2,!0)),i.setIndex(new tt(new Uint16Array(n,t.idx,t.t*3),1)),i.boundingSphere=new li(new U(0,.8,0),2.2),zs[e]=i;let a=hi.lod[e];if(a)for(let o in a)Ag[e+o]=new tt(new Uint16Array(n,a[o][0],a[o][1]*3),1)}return Mg=Promise.all(Object.entries(hi.tex).map(([e,[t,i]])=>{let s=ia[e]=new mn,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Ln,/^(nrm|hn)/.test(e)||(s.colorSpace=qt),s.minFilter=ci,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(n,t,i)],{type:"image/webp"}))})})),Mg}var kw=(n,e,t)=>{let i=Ag[e+t];if(!i)return n;let s="_"+t;if(n[s])return n[s];let r=new bt;for(let a in n.attributes)r.setAttribute(a,n.attributes[a]);return r.setIndex(i),r.boundingSphere=n.boundingSphere,n[s]=r};var Rg=n=>zs[n],{exp:Pw,abs:Wd,atan2:Lw,cos:Iw,sin:zw,max:Cg,min:Dw,hypot:Ll}=Math,ui=(n,e,t)=>(t=Dw(1,Cg(0,(t-n)/(e-n))),t*t*(3-2*t)),Fi=(n,e)=>Pw(-n*n/(e*e)),Hd={},kg={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function Fw(n,e,t,i){let s=hi.kinds[n],[r,a,o]=s.eye,c=kg[n],l=t[i],h=t[i+1],f=t[i+2],u=Wd(l),d=l<0?-1:1,m=ui(-.03,.03,f-o+.06),b=l,g=h,p=f,v=ui(a-.16,a-.1,h);if(e.jaw){let S=v*ui(a-.02,a-.075,h)*ui(a-.135,a-.1,h);b+=d*S*e.jaw*.01*ui(0,.03,u)}if(e.wide&&(b+=l*v*e.wide*.07),e.chin){let S=Fi(h-(a-.112),.026)*Fi(l,.034)*ui(o-.06,o-.01,f);g-=S*e.chin*.008,p+=S*e.chin*.004}if(e.nose){let S=Fi(h-(a+c.ny),.018)*Fi(l,.02)*ui(o+.004,o+.018,f);b+=l*S*e.nose*.38,p+=S*e.nose*.004}if(e.tip){let S=Fi(h-(a+c.ny+.004),.012)*Fi(l,.013)*ui(o+.01,o+.024,f);g+=S*e.tip*.005}if(e.lips){let S=h-(a+c.my),y=Fi(S,.012)*Fi(l,.026)*ui(o-.01,o+.005,f);p+=y*e.lips*.004,g+=S*y*e.lips*.35}if(e.cheek){let S=Fi(h-(a-.03),.026)*Fi(u-.045,.022)*ui(o-.05,o-.01,f);b+=d*S*e.cheek*.005,p+=S*e.cheek*.004}if(e.eye){let S=u-r,y=h-a,A=Ll(S,y),E=Fi(A,.026)*ui(o-.03,o,f);b+=d*S*E*e.eye*.26,g+=y*E*e.eye*.3}t[i]=b,t[i+1]=g,t[i+2]=p}function du(n,e,t){let i=n+JSON.stringify(t||0);if(Hd[i])return Hd[i];let s=zs[n].clone(),r=s.attributes.position=new tt(new Float32Array(zs[n].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)Fw(e,t,a,c*3);if(n.startsWith("skin")||n.startsWith("brows")){let c=hi.kinds[e],[l,h,f]=c.eye,u=c.r,d=kg[e],m=new Float32Array(o*3),b=new Float32Array(o*3),g=.5,p=-.42;for(let v=0;v<o;v++){let S=v*3,y=a[S],A=a[S+1],E=a[S+2];if(A<h-.13||n[0]==="b"&&A>h+(e==="M"?.011:.0175))continue;let x=y<0?-1:1,w=Wd(y),R=(w-l)/u,T=A-h,P=E-f,I=Ll(T,P),F=Ll(w-l,T,P)/u;if(F<1.7&&P>-.2*u&&Wd(R)<1.25){let j=Lw(T,P),V=Cg(0,1-R*R*.62),ie=g*V+.02,z=j>p*V-.02?1-ui(ie+.05,ie+.62,j):0,B=j>ie-.4?1:0,q=j-z*B*(ie-p*V)*ui(1.7,1.25,F);z*B>0&&(m[S+1]=I*zw(q)-T,m[S+2]=I*Iw(q)-P+z*.0012)}let L=Fi(Ll(w-d.mx-.003,(A-h-d.my)*1.1),.017)*ui(f-.035,f-.005,E);b[S]=x*L*.0062,b[S+1]=L*.0075,b[S+2]=-L*.0028;let G=Fi(Ll(w-.04,A-h+.04),.022)*ui(f-.05,f-.01,E);b[S+1]+=G*.003,b[S+2]+=G*.0022}s.setAttribute("dB",new tt(m,3)),s.setAttribute("dS",new tt(b,3))}return Hd[i]=s}var Sg="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",Nw="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function Pl(n,e,t,i,s,r){let a=new sn({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${Sg} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${i}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Sg} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Nw).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}var Uw=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,Ow=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,Bw="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",Gw="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",Vw="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function Hw(n){let t=n.tex||1,i=document.createElement("canvas");i.width=512*2*t,i.height=512*t;let s=i.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=n.a,s.fillRect(0,0,512,512),s.fillStyle=n.b,n.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(n.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(n.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),n.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),n.style==="chev"&&(s.lineWidth=40,s.strokeStyle=n.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),n.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,f]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-h:h,f);s.fill(),s.globalAlpha=1}if(n.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,n.a),h.addColorStop(1,n.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let o=String(n.number),c=n.ink||"#fff",l=n.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),n.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(n.name.toUpperCase().slice(0,9),512/2,112),s.fillText(n.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=n.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Ji(i);return r.colorSpace=qt,r.anisotropy=4,r.addEventListener("dispose",()=>{i.width=i.height=1}),r}var Tg={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},Ww=n=>{let e=7;for(let t of String(n))e=(e*31+t.charCodeAt(0))%9973;return e};function qw(n){if(n.kind)return n;let e=n.girl?"F":"M",t=Ww((n.name||"")+(n.head||"")+n.skin+n.hairColor+(n.name?"":n.number||"")),i={},[s,r]=(n.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=Tg[s]||{};if(r){let[h,f]=r.split("*"),u=Tg[h]||{},d=+f||.5;for(let m of new Set([...Object.keys(a),...Object.keys(u)]))i[m]=(a[m]||0)*(1-d)+(u[m]||0)*d}else i={...a};let o=n.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[n.hair]||"long":{short:n.head==="kian"&&/e3ae85/i.test(n.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[n.hair]||"parted",c=new ke(n.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...n,skin:c,kind:e,hair:o,face:Object.keys(i).length?i:null,beard:n.beard??(e==="M"&&!!n.name&&!n.hero&&t%7===3),headS:1.08}}var Xw={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},pu=class{constructor(e){this.look=e;let t=qw(e),i=this.kind=t.kind,s=dg(i),r=(p,v)=>({value:new ke(p||v)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[Vd("armL")].x},cuff:{value:i==="M"?.118:.103},arm0:{value:s.rest[Vd("armL")]},hand0:{value:s.rest[Vd("handL")]},eyeY:{value:hi.kinds[i].eye[1]-(i==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:Hw(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new We}};this.bones=cu(i),this.group=new tn,this.tilt=new tn,this.group.add(this.tilt),this.skel=new sl(this.bones,pg(i));for(let p of this.bones)this.tilt.add(p);let l=Pl(c,"skin",{map:ia["skin"+i],normalMap:ia["nrm"+i],normalScale:new We(.9,.9)},"transformed+=dB*blink+dS*smile;",Uw),h=Pl(c,"cloth",{},"",Ow),f=p=>Pl(c,"hair",{map:ia["hair"+p],normalMap:ia["hn"+p],side:p===2?Et:Rs},"",Bw),u=Pl(c,"brow",{map:ia.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",Gw),d=Pl(c,"eye",{map:ia.eye},"",Vw);this.mats=[l,h,u,d],this.parts=[];let m=(p,v,S,y)=>{let A=new il(v,S);return A.bind(this.skel,new et),A.frustumCulled=!1,A.castShadow=!!y,A.receiveShadow=!y,this.tilt.add(A),y||this.parts.push([A,v,p]),A};if(this.body=m("skin"+i,du("skin"+i,i,o),l),this.eyes=m("eyes"+i,du("eyes"+i,i,o),d),this.brows=m("brows"+i,du("brows"+i,i,o),u),m("kit"+i,zs["kit"+i],h),a!=="none"){let p=f(Xw[a]),v=`hair${i}_${a}`;this.mats.push(p),this.hair=m(v,zs[v],p)}if(t.beard){let p=f(1);this.mats.push(p),m("beardM",du("beardM",i,o),p)}t.band&&m("",zs[`band${i}_${a}`]||zs[`band${i}_buzz`],h);let b=new Ft({colorWrite:!1,depthWrite:!1});this.shadow=m("",zs["low"+i],b,!0),this.mats.push(b),this.mat=l;let g=l.dispose.bind(l);l.dispose=()=>{g();for(let p of this.mats)p!==l&&p.dispose()},this.headS=t.headS||1,this.pose=ms(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let i=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=i&&a?kw(r,a,i):r;this.brows.visible=t>0,this.shadow.geometry=zs[(t?"low":"tiny")+this.kind]}set(e,t,i,s){this.pose=e,this.group.position.set(t,0,i),this.group.rotation.y=s,this.tilt.position.y=e[C.ry],this.tilt.rotation.set(e[C.rpitch],0,e[C.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),hu(this.bones,e,this.kind),this.bones[gg].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let i=this.u;this.nextBlink<0&&(i.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,i.blink.value=0))}};function On(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new bt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Pg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][u]);let m=Pg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Pg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new tt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let b=h.getComponent(u,m);o.setComponent(u+f,m,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var or=(n,e,t,i=!0)=>{let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Ji(s);return i&&(r.colorSpace=qt),r.anisotropy=8,r};function Il(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var jw="Lilita One, Arial Black, sans-serif";var Kw=()=>or(64,64,n=>{n.clearRect(0,0,64,64),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(0,0,64,64)});function qd(n,e){return or(2048,128,(t,i,s)=>{let r=0;n.forEach((a,o)=>{let c=i/n.length;t.fillStyle=e[o%e.length][0],t.fillRect(r,0,c+1,s),t.fillStyle=e[o%e.length][1],t.font="400 84px "+jw,t.textAlign="center",t.textBaseline="middle",t.fillText(a,r+c/2,s/2+4,c-30),r+=c}),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,0,i,10)})}var Lg="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function Yw(n){let e=Rg("crowd"),t=e.attributes.position.count,i=cu("C");hu(i,n,"C");for(let m of i)m.updateMatrix();let s=hi.names.map(m=>new U(...hi.kinds.C.bones[m])),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),c=new U,l=new U,h=new U,f=new U,u=new U;for(let m=0;m<t;m++){c.fromBufferAttribute(e.attributes.position,m),f.fromBufferAttribute(e.attributes.normal,m),h.set(0,0,0),u.set(0,0,0);for(let b=0;b<4;b++){let g=e.attributes.skinWeight.getComponent(m,b);if(!g)continue;let p=e.attributes.skinIndex.getComponent(m,b);l.copy(c).sub(s[p]).applyMatrix4(i[p].matrix),h.addScaledVector(l,g),l.copy(f).applyQuaternion(i[p].quaternion),u.addScaledVector(l,g)}h.toArray(r,m*3),u.normalize().toArray(a,m*3),o[m]=e.attributes.za.getX(m)}let d=new bt;return d.setAttribute("position",new tt(r,3)),d.setAttribute("normal",new tt(a,3)),d.setAttribute("zone",new tt(o,1)),d.setIndex(e.index),d}function Ig(n,e,t){let i=Il(3),s=new tn,r=t?t.slice():[];if(!t){let u=(d,m)=>{for(let b=0;b<d;b++)i()<.9&&r.push(m(b))};for(let d=0;d<3;d++)for(let m of[-1,1])u(26,b=>[m*(an+1.5+d*.95),.35+d*.5,-$+1+b*1.07+(i()-.5)*.4,-m*Math.PI/2]);for(let d=0;d<3;d++)u(18,m=>[-an+.5+m*.93+(i()-.5)*.3,.35+d*.5,$+2.6+d*.95,Math.PI])}for(let u=r.length-1;u>0;u--){let d=i()*(u+1)|0;[r[u],r[d]]=[r[d],r[u]]}r.length=Math.min(r.length,e);let a=[0,1,2].map(u=>{let d=ms();return d[C.py]=-.02,u===0&&(d[C.AL]=d[C.AR]=2.7,d[C.AL+1]=d[C.AR+1]=.35,d[C.AL+3]=d[C.AR+3]=.4),u===1&&(d[C.AL]=d[C.AR]=1,d[C.AL+3]=d[C.AR+3]=1.2,d[C.AL+2]=d[C.AR+2]=.7),u===2&&(d[C.AL]=.2,d[C.AR]=2.6,d[C.AR+1]=.3,d[C.AR+3]=.5,d[C.AL+3]=1),Yw(d)}),o=new Yr;o.onBeforeCompile=u=>{u.uniforms.uT=n.time,u.uniforms.uH=n.hype,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],h=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new ke;for(let u=0;u<3;u++){let d=r.filter((v,S)=>S%3===u),m=new rl(a[u],o,d.length),b=[new Float32Array(d.length*3),new Float32Array(d.length*3),new Float32Array(d.length*3)],g=new Float32Array(d.length),p=new nn;d.forEach((v,S)=>{p.position.set(v[0],v[1],v[2]),p.rotation.y=v[3]+(i()-.5)*.6,p.scale.setScalar(.92+i()*.2),p.updateMatrix(),m.setMatrixAt(S,p.matrix),f.set(c[i()*c.length|0]).toArray(b[0],S*3),f.set(l[i()*l.length|0]).toArray(b[1],S*3),f.set(h[i()*h.length|0]).toArray(b[2],S*3),g[S]=i()}),m.geometry.setAttribute("iA",new Un(b[0],3)),m.geometry.setAttribute("iB",new Un(b[1],3)),m.geometry.setAttribute("iC",new Un(b[2],3)),m.geometry.setAttribute("iP",new Un(g,1)),m.frustumCulled=!1,s.add(m)}return s}function Xd(n,e){let t=r=>new sn(r),i=[],s=Kw();s.wrapS=s.wrapT=Ln;for(let r of[1,-1]){let a=[];for(let m of[-ti,ti]){let b=new Jn(.06,.06,gn,14);b.translate(m,gn/2,0),a.push(b);let g=new Jn(.03,.03,yi,8);g.rotateX(Math.PI/2),g.translate(m,.03,r*yi/2),a.push(g);let p=new Jn(.03,.03,gn,8);p.translate(m,gn/2,r*yi),a.push(p)}let o=new Jn(.06,.06,ti*2+.12,14);o.rotateZ(Math.PI/2),o.translate(0,gn,0),a.push(o);let c=e(On(a),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*$;let l={hit:{value:new U(0,1,0)},amp:{value:0},ht:{value:9}},h=(m,b,g,p)=>{let v=new _t(m,b,Math.ceil(m*6),Math.ceil(b*6)),S=v.attributes.uv;for(let y=0;y<S.count;y++)S.setXY(y,S.getX(y)*m/.13,S.getY(y)*b/.13);return v},f=On([h(ti*2,gn).translate(0,gn/2,r*yi),h(yi,gn).rotateY(Math.PI/2).translate(ti,gn/2,r*yi/2),h(yi,gn).rotateY(Math.PI/2).translate(-ti,gn/2,r*yi/2),h(ti*2,yi).rotateX(Math.PI/2).translate(0,gn,r*yi/2)]),u=new Ft({map:s,transparent:!0,side:Et,opacity:.72,depthWrite:!1});u.onBeforeCompile=m=>{Object.assign(m.uniforms,l),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let d=new Ke(f,u);d.position.z=r*$,d.renderOrder=4,n.add(d),i.push({k:r,u:l})}return i}function zg(n){let e=(1+Math.sqrt(5))/2,t=new sn({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let i=new Ke(new $n(n,32,22),t);return i.castShadow=!0,i}function Dg(){let e=new bt,t=new Float32Array(156),i=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);e.setIndex(s),e.setAttribute("position",new tt(t,3)),e.setAttribute("al",new tt(i,1)),e.setAttribute("sd",new tt(new Float32Array(52).map((f,u)=>u%2?1:-1),1));let r=new en({transparent:!0,depthWrite:!1,side:Et,blending:$i,uniforms:{c:{value:new ke("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),a=new Ke(e,r);a.frustumCulled=!1,a.renderOrder=5;let o=[],c=new U,l=new U,h=new U;return a.push=(f,u,d,m)=>{for(let b of o)b[3]*=.95;if(o.length&&Math.hypot(o[0][0]-f,o[0][1]-u,o[0][2]-d)<.06){o[0][3]=Math.max(o[0][3],m*.5);return}o.unshift([f,u,d,m]),o.length>26&&o.pop()},a.clear=()=>{o.length=0},a.draw=f=>{for(let u=0;u<26;u++){let d=o[Math.min(u,o.length-1)]||[0,-9,0,0],m=o[Math.min(u+1,o.length-1)]||d;c.set(d[0]-m[0],d[1]-m[1],d[2]-m[2]),h.set(d[0],d[1],d[2]).sub(f.position),h.cross(c),h.lengthSq()>1e-7&&c.lengthSq()>1e-5?(h.normalize(),u&&h.dot(l)<0&&h.negate(),l.copy(h)):u||l.set(1,0,0);let b=1-u/25,g=.115*Math.pow(b,.7);t.set([d[0]+l.x*g,d[1]+l.y*g,d[2]+l.z*g,d[0]-l.x*g,d[1]-l.y*g,d[2]-l.z*g],u*6),i[u*2]=i[u*2+1]=u<o.length?d[3]*b*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},a}function Fg(n=420){let e=new Jr,t=new _t(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let i=new Float32Array(n*3),s=new Float32Array(n*4),r=new Float32Array(n*3),a=Array.from({length:n},()=>({l:0})),o=0;e.setAttribute("iP",new Un(i,3)),e.setAttribute("iC",new Un(s,4)),e.setAttribute("iS",new Un(r,3));let c=new en({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new Ke(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=new ke;return l.emit=(f,u,d,m,b)=>{for(let g=0;g<m;g++){let p=a[o];Object.assign(p,{x:f,y:u,z:d,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},b(g)),p.L=p.l,h.set(p.c),p.cr=h.r,p.cg=h.g,p.cb=h.b,o=(o+1)%n}},l.update=f=>{for(let u=0;u<n;u++){let d=a[u];if(d.l<=0){s[u*4+3]=0;continue}d.l-=f;let m=Math.exp(-f*d.d);d.vx*=m,d.vz*=m,d.vy=d.vy*m-d.g*f,d.x+=d.vx*f,d.y=Math.max(.02,d.y+d.vy*f),d.z+=d.vz*f,d.r+=d.w*f,i[u*3]=d.x,i[u*3+1]=d.y,i[u*3+2]=d.z,s[u*4]=d.cr,s[u*4+1]=d.cg,s[u*4+2]=d.cb,s[u*4+3]=Math.min(1,d.l/d.L*2)*(d.a||1),r[u*3]=d.s*(d.grow?1+d.grow*(1-d.l/d.L):1),r[u*3+1]=d.r,r[u*3+2]=d.q}for(let u of["iP","iC","iS"])e.attributes[u].needsUpdate=!0},e.instanceCount=n,l}var He=n=>document.querySelector(n),kr=location.hash.includes("test"),Ng=()=>innerWidth/innerHeight<.8;function Ug(n){let e=null;window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(e=i.ports[0],e.onmessage=s=>{let r=s.data;r&&r.type==="points"&&typeof r.text=="string"&&n(r.text)})});let t=i=>{try{e&&e.postMessage(i)}catch{}};return{get on(){return!!e},award(i){return e?(t({type:"award",ref:i}),!0):!1},where(i){t({type:"where",place:i})}}}var Og=(n,e)=>{let t=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),i="kickademy."+n+"."+t,s=e;try{s={...e,...JSON.parse(localStorage.getItem(i)||"{}")}}catch{}return[s,()=>{try{localStorage.setItem(i,JSON.stringify(s))}catch{}}]},jd={music:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4zM17 9a4 4 0 0 1 0 6"/></svg>',lock:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10h1zm3 0h6V8a3 3 0 0 0-6 0v2z"/></svg>'};var{sin:Bg,cos:Gg,abs:Jw,min:Kd,max:Vg,PI:$w,exp:Hg}=Math,Zw=(n,e,t)=>n+(e-n)*t,Wg=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Yd=[{pr:Wg?1.6:1.75,sh:Wg?1536:2048,d:1},{pr:1.35,sh:1536,d:1},{pr:1.1,sh:1024,d:0},{pr:.85,sh:1024,d:0},{pr:.7,sh:512,d:0}];function qg({key:n="x",fog:e="#8a4f78",R:t=.115,blobs:i=60}={}){let s="kickademy."+n+".quality",r=0;try{r=kr?0:Math.min(4,Vg(+localStorage.getItem(s)||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?1:0))}catch{}let a=new eu({canvas:He("#c"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:kr});a.toneMapping=ml,a.shadowMap.enabled=!0,a.shadowMap.type=$r;let o=new Es;o.fog=new As(e,45,150);let c=new oi(46,1,.1,260),l=new Es,h=new Ke(new $n(10,24,16),new en({side:Xt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Lg+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));l.add(h);for(let[w,R]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let T=new Ke(new _t(2.4,1.1),new Ft({color:new ke(14,13,11.5),side:Et}));T.position.set(w,5.2,R),T.lookAt(0,0,0),l.add(T)}let f=new Ls(a);o.environment=f.fromScene(l,.02).texture,f.dispose();let u=zg(t),d=Dg(),m=Fg();o.add(u,d,m);let b=new Ji(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let w=b.image.getContext("2d"),R=w.createRadialGradient(32,32,2,32,32,32);R.addColorStop(0,"rgba(5,8,30,.75)"),R.addColorStop(1,"rgba(5,8,30,0)"),w.fillStyle=R,w.fillRect(0,0,64,64),b.needsUpdate=!0}let g=Array.from({length:i},()=>{let w=new Ke(new _t(1,1).rotateX(-$w/2),new Ft({map:b,transparent:!0,depthWrite:!1}));return w.renderOrder=1,w.visible=!1,o.add(w),w}),p={p:new U(0,8,-10),t:new U,f:46,shake:0,snap:!0},v=new U,S=new U,y=new gi,A=new U,E=w=>isFinite(w.x+w.y+w.z),x={r:a,scene:o,cam:c,ball:u,trail:d,sparks:m,C:p,players:[],key:null,get lv(){return r},size(){let w=innerWidth,R=innerHeight,T=Yd[r];a.setPixelRatio(Kd(devicePixelRatio||1,T.pr)),a.setSize(w,R,!1),c.aspect=w/R,c.updateProjectionMatrix();let P=x.key;P&&P.shadow.mapSize.x!==T.sh&&(P.shadow.mapSize.set(T.sh,T.sh),P.shadow.map&&(P.shadow.map.dispose(),P.shadow.map=null)),x.onsize&&x.onsize(r)},camera(w,R){if(!E(R.p)||!E(R.t)||!isFinite(R.f))return;(!E(p.p)||!E(p.t)||!isFinite(p.f))&&(p.snap=!0);let T=p.snap?1:1-Hg(-w*(R.k||4.5));p.p.lerp(R.p,T),p.t.lerp(R.t,T),p.f=p.snap?R.f:Zw(p.f,R.f,T),p.snap=!1,p.shake*=Hg(-w*7),c.position.copy(p.p),p.shake>.002&&c.position.add(v.set((Math.random()-.5)*p.shake,(Math.random()-.5)*p.shake,0)),c.lookAt(p.t),Jw(c.fov-p.f)>.01&&(c.fov=p.f,c.updateProjectionMatrix()),c.updateMatrixWorld()},roll(w,R,T){A.copy(u.position),u.position.set(w,R,T);let P=w-A.x,I=T-A.z,F=Math.hypot(P,I);F>1e-5&&F<2&&(S.set(I/F,0,-P/F),y.setFromAxisAngle(S,F/t),u.quaternion.premultiply(y))},shadows(){let w=0,R=(T,P,I,F)=>{let L=g[w];L&&(w++,L.visible=!0,L.position.set(T,.009,P),L.scale.set(F,1,F),L.material.opacity=Vg(0,1-I*1.6))};for(let T of x.players){if(!T.pl.group.visible)continue;let P=T.pl.group.position,I=T.pl.group.rotation.y,F=T.pose;for(let L of[C.L,C.R]){let G=F[L],j=F[L+2]+.03;R(P.x+G*Gg(I)+j*Bg(I),P.z-G*Bg(I)+j*Gg(I),F[L+1]-.085+F[C.ry],.42)}}for(u.visible&&R(u.position.x,u.position.z,(u.position.y-t)*.35,.42);w<g.length;w++)g[w].visible=!1},detail(w){for(let R of x.players){let T=R.pl.group.position,P=Math.hypot(T.x-c.position.x,T.y-c.position.y,T.z-c.position.z)*c.fov,I=P<520?Yd[r].d:0;R.dw!==I&&(R.dw=I,R.pl.detail(I))}},confetti(w,R,T=130){let P=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];m.emit(0,0,0,T,()=>({x:w+(Math.random()-.5)*11,y:3.4+Math.random()*3,z:R+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:P[Math.random()*6|0]}))},dust(w,R,T,P="#cfd6ff"){m.emit(0,0,0,T,()=>({x:w+(Math.random()-.5)*.25,y:.05,z:R+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:P}))},draw(){a.render(o,c)},run(w,R=()=>!0){let T=0,P=0,I=0,F=L=>{requestAnimationFrame(F);let G=Kd(.5,(L-T)/1e3||.016);if(T=L,!document.hidden&&(w(Kd(.05,G)),x.draw(),P+=G,I++,I>=70||P>1.6)){let j=P/I;if(P=I=0,j>.0265&&r<Yd.length-1&&R()){r++;try{localStorage.setItem(s,String(r))}catch{}x.size()}}};requestAnimationFrame(F)}};return addEventListener("resize",()=>x.size()),He("#c").addEventListener("webglcontextlost",w=>{w.preventDefault();let R=document.createElement("div");R.id="load",R.innerHTML="<b>One moment</b><span>The picture stopped. Tap to start again.</span>",R.onclick=()=>location.reload(),document.body.append(R)}),x}var{sin:CE,cos:kE,abs:PE,min:LE,max:IE,hypot:zE,atan2:DE,PI:FE,sign:NE,sqrt:UE,exp:OE}=Math;var Xg=1.5,jg=2.1;var zl=[7.4,5.8],Jd=[4.2,2.1],$d=3.6;var mu=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),S=0;S<p.length;++S){var y=p.charCodeAt(S);v[S]=y>96?y-97:y>64?y-39:y+4}for(var A=0,S=0;S<p.length;++S)v[A++]=v[S]<60?i[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,A)}function c(p,v,S,y,A,E,x){var w=p.exports.sbrk,R=y+3&-4,T=w(R*A),P=w(E.length),I=new Uint8Array(p.exports.memory.buffer);I.set(E,P);var F=v(T,y,A,P,E.length);if(F==0&&x&&x(T,R,A),S.set(I.subarray(T,T+y*A)),w(T-w(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(S){var y=S.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),S=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(S),A=f.length;A<p;++A)f[A]=d(y);for(var A=p;A<f.length;++A)f[A].object.postMessage({});f.length=p,URL.revokeObjectURL(y)}function b(p,v,S,y,A){for(var E=f[0],x=1;x<f.length;++x)f[x].pending<E.pending&&(E=f[x]);return new Promise(function(w,R){var T=new Uint8Array(S),P=++u;E.pending+=p,E.requests[P]={resolve:w,reject:R},E.object.postMessage({id:P,count:p,size:v,source:T,mode:y,filter:A},[T.buffer])})}function g(p){var v=p.data;self.ready.then(function(S){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],y,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(A){self.postMessage({id:v.id,count:v.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,S,y,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,S,y,r.exports[l[A]])},decodeIndexBuffer:function(p,v,S,y){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,S,y)},decodeIndexSequence:function(p,v,S,y){c(r,r.exports.meshopt_decodeIndexSequence,p,v,S,y)},decodeGltfBuffer:function(p,v,S,y,A,E){c(r,r.exports[h[A]],p,v,S,y,r.exports[l[E]])},decodeGltfBufferAsync:function(p,v,S,y,A){return f.length>0?b(p,v,S,h[y],l[A]):a.then(function(){var E=new Uint8Array(p*v);return c(r,r.exports[h[y]],E,p,v,S,r.exports[l[A]]),E})}}})();async function Kg(n,e){let t=await fetch(n),i=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],h=0;for(;;){let{done:u,value:d}=await c.read();if(u)break;l.push(d),h+=d.length,e(h,i)}s=new Uint8Array(h);let f=0;for(let u of l)s.set(u,f),f+=u.length}else s=new Uint8Array(await t.arrayBuffer());await mu.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function Yg(n,e){let i=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);mu.decodeVertexBuffer(i,e.n,24,n.data.subarray(n.base+e.o,n.base+e.o+e.vl)),mu.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,n.data.subarray(n.base+e.o+e.vl,n.base+e.o+e.vl+e.il));let r=new bt,a=new Float32Array(e.n*2),o=new DataView(i.buffer),c=new Int16Array(i.buffer);for(let p=0;p<e.n;p++)a[p*2]=o.getUint16(p*24+12,!0)*e.us,a[p*2+1]=o.getUint16(p*24+14,!0)*e.us;let l=new Pi(c,24/2),h=new Pi(new Int8Array(i.buffer),24),f=new Pi(i,24);r.setAttribute("position",new bi(l,3,0)),r.setAttribute("layer",new bi(l,1,3));let u=new Int8Array(e.n*4),d=new Uint8Array(e.n*4),m=new Uint8Array(e.n*4),b=new Int16Array(e.n*4);for(let p=0;p<e.n;p++)for(let v=0;v<4;v++)b[p*4+v]=c[p*12+v],u[p*4+v]=o.getInt8(p*24+8+v),d[p*4+v]=i[p*24+16+v],m[p*4+v]=i[p*24+20+v];let g=new Pi(b,4);return r.setAttribute("position",new bi(g,3,0)),r.setAttribute("layer",new bi(g,1,3)),r.setAttribute("normal",new bi(new Pi(u,4),3,0,!0)),r.setAttribute("uv",new tt(a,2)),r.setAttribute("tint",new tt(d,4,!0)),r.setAttribute("amb",new tt(m,4,!0)),r.setIndex(new tt(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new li(new U,e.r/e.sc),r}var Jg=n=>{n.data=null};var sa={value:0},ip=()=>window.BASE||"";{let n=it;n.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+n.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";n.lights_fragment_begin.includes(e)||console.error("light chunk"),n.lights_fragment_begin=n.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}var sp={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0},Qw={pave:"cobble"},eM={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45},tM={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},nM={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3},$g=n=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=ip()+"t/"+n+".webp?v="+(window.VER||1)});async function Zg(n,e,t,i,s){let r=n.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let u=0;u<o.length;u+=4)o[u]=128,o[u+1]=128,o[u+2]=255,o[u+3]=255;let h=(u,d,m,b)=>{c.width=c.height=m,l.setTransform(1,0,0,-1,0,m),l.imageSmoothingQuality="high",l.drawImage(u,0,0,m,m),d.set(l.getImageData(0,0,m,m).data,m*m*4*b)};await Promise.all(n.map(async(u,d)=>{if(!(u in sp))return;let m=Qw[u]||u,[b,g]=await Promise.all([$g(m),sp[u]?$g(m+"_n"):null]);b&&h(b,a,e,d),g&&h(g,o,t,d),s?.()}));let f=(u,d,m)=>{let b=new jr(u,d,d,r);return b.format=xi,b.type=Zn,m&&(b.colorSpace=qt),b.wrapS=b.wrapT=Ln,b.minFilter=ci,b.magFilter=Nn,b.generateMipmaps=!0,b.anisotropy=i,b.needsUpdate=!0,b};return c.width=1,{A:f(a,e,!0),N:f(o,t,!1)}}var Zd="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",Qd="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",ep=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,tp=n=>{n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_begin>",it.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",it.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},Dl=16,Qg=`uniform vec4 wR[${Dl}],wC[${Dl}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${Dl};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;function eb(n){let e=[],t=[];for(let i=0;i<Dl;i++)e.push(new dt(0,0,0,1)),t.push(new dt(0,0,0,9));return{y:n,wR:{value:e},wC:{value:t}}}function tb(n,e,t,i,s){for(let r of n){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,h=c[2]-t.z,f=Math.hypot(l,h)+.01,u=iM(.05,c[1]-r.y),d=a/(a+u),m=(l*s.x+h*s.z)/f;return{q:c,dx:l,dz:h,d:f,t:d,s:(c[3]+c[4]+c[5])/(6+f)*(m>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<Dl;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let h=Math.hypot(l.d,a+l.q[1]-r.y),f=t.x+l.dx*l.t,u=t.z+l.dz*l.t,d=Math.min(1,h/3),m=l.q.v??1;if(i&&r.k===c%8){let g=1;for(let p=1;p<9;p++){let v=p/9;if(i.solid(f+(l.q[0]-f)*v,r.y+(l.q[1]-r.y)*v,u+(l.q[2]-u)*v)){g=0;break}}l.q.v=m=m+(g-m)*.5}r.wR.value[c].set(f,u,l.dx/l.d,l.dz/l.d);let b=m*d*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*b,l.q[4]*b,l.q[5]*b,h)}}}var iM=Math.max;function nb(n,e,t,i,s){let r=n.length,a=(b,g)=>n.map(p=>(b[p]??g).toFixed(3)).join(","),o=b=>{let g=new sn({roughness:1,metalness:0});return g.onBeforeCompile=p=>{Object.assign(p.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new dt(i[0],i[1],1/i[2],1/i[3])}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+Zd).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Qd),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${ep}
const int FOR=${n.indexOf("forest")};const int CLI=${n.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(eM,.88)});const float ME[${r}]=float[${r}](${a(tM,0)});const float GL[${r}]=float[${r}](${a(nM,0)});const float NO[${r}]=float[${r}](${n.map(v=>sp[v]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${b?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),b&&s.wet&&(Object.assign(p.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),p.fragmentShader=p.fragmentShader.replace("void main() {",Qg+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),tp(p)},g.customProgramCacheKey=()=>"city"+b+s.nrm+(s.wet?"w":"")+(s.mk||""),g},c,l=new Promise(b=>c=b),h=new Ar().load(ip()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());h.colorSpace=qt,h.anisotropy=4;let f=new sn({map:h,alphaTest:.45,side:Et,roughness:.75});f.onBeforeCompile=b=>{b.uniforms.tm=sa,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+Zd).replace("#include <begin_vertex>",`#include <begin_vertex>
${Qd}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
`+ep+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),tp(b)},f.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let u=new sn({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Et}),d=new Ar().load(ip()+"t/mesh.webp?v="+(window.VER||1));d.wrapS=d.wrapT=Ln,d.colorSpace=qt,d.anisotropy=8;let m=new sn({map:d,transparent:!0,depthWrite:!1,roughness:.6});return m.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
`+Zd).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Qd),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
`+ep+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),tp(b)},m.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:f,glass:u,mesh:m,all:[h,d],ready:l}}var np=null;function rp(){if(np)return np;let n=256,e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createImageData(n,n),s=new Float32Array(n*n),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),h=a()*6.283;return[Math.round(Math.cos(h)*l),Math.round(Math.sin(h)*l),a()*6.283,1/(l+1)]});for(let l=0;l<n;l++)for(let h=0;h<n;h++){let f=0;for(let[u,d,m,b]of o)f+=b*Math.sin((u*h+d*l)/n*6.2832+m);s[l*n+h]=f}for(let l=0;l<n;l++)for(let h=0;h<n;h++){let f=(g,p)=>s[(p+n)%n*n+(g+n)%n],u=(f(h-1,l)-f(h+1,l))*2.2,d=(f(h,l-1)-f(h,l+1))*2.2,m=Math.hypot(u,d,1),b=(l*n+h)*4;i.data[b]=u/m*127+128,i.data[b+1]=d/m*127+128,i.data[b+2]=127/m+128,i.data[b+3]=255}t.putImageData(i,0,0);let c=new Ji(e);return c.wrapS=c.wrapT=Ln,c.anisotropy=8,np=c,c.keep=1,c}function ib(n,e,t){let i=rp(),s=new sn({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",Qg+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:sa,nm:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new Ke(new _t(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,n,-100),r}var{sin:KE,cos:YE,abs:JE,min:sb,max:rb,hypot:$E,atan2:ZE,PI:sM,random:QE,floor:e5}=Math,rM=(n,e,t)=>(t=sb(1,rb(0,(t-n)/(e-n))),t*t*(3-2*t));function aM(n){let e=new sn({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:n?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:sa,nm:{value:rp()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${n?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",n?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(n?1:0),e}function ab(n){let e=new tn,t=aM(0),i=n.w*n.h,s=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=[];for(let d=0;d<n.h;d++)for(let m=0;m<n.w;m++){let b=d*n.w+m;s[b*3]=n.x0+m*n.s,s[b*3+1]=n.y,s[b*3+2]=n.z0+d*n.s,a[b*3+1]=1;let g=sb(m,d,n.w-1-m,n.h-1-d)*n.s;if(r[b]=n.d[b]/20,r[b]>4&&(r[b]=r[b]+(9-r[b])*rM(14,0,g)),m&&d){let p=b-n.w-1,v=b-n.w,S=b-1;rb(n.d[p],n.d[v],n.d[S],n.d[b])>-8&&o.push(p,S,v,v,S,b)}}let c=new bt;c.setAttribute("position",new tt(s,3)),c.setAttribute("normal",new tt(a,3)),c.setAttribute("dep",new tt(r,1)),c.setIndex(o);let l=new Ke(c,t);l.renderOrder=3,e.add(l);let h=n.x0+(n.w-1)*n.s,f=n.z0+(n.h-1)*n.s,u=2600;for(let[d,m,b,g]of[[h,-u,u,u],[n.x0,-u,h,n.z0],[n.x0,f,h,u],[-u,-u,n.x0,u]]){let p=new _t(b-d,g-m).rotateX(-sM/2).translate((d+b)/2,n.y,(m+g)/2);p.setAttribute("dep",new tt(new Float32Array(4).fill(9),1));let v=new Ke(p,t);v.renderOrder=3,e.add(v)}return e}window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);var{PI:oM,sin:r5,cos:a5,min:o5,max:l5,abs:c5}=Math,ap=n=>window.BASE+n+"?v="+window.VER,lM=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),cM=new Ar,lo=(n,e=1)=>new Promise(t=>cM.load(ap("t/"+n+".webp"),i=>{e&&(i.colorSpace=qt),i.wrapS=i.wrapT=Ln,i.anisotropy=8,t(i)},void 0,()=>t(null)));function Fl(n,e){let t=new U(...n.sun).normalize(),i={m:{value:null},on:{value:0},s:{value:t},off:{value:n.off},hz:{value:new ke().setRGB(...n.hz)},mo:{value:new ke().setRGB(...n.mo||[1,.9,.7])},k:{value:n.k||1}},s=new en({side:Xt,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${n.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new Ke(new $n(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(i.m.value=e,i.on.value=1,r):n.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(lo(n.sky||"sky").then(a=>{a&&(Fl.last=a,i.m.value=a,i.on.value=1,r.userData.done?.())}),r)}function ob(n,e){let t=new Es,i=Fl(e,Fl.last);i.scale.setScalar(50),t.add(i);let s=new Ke(new wr(60,24).rotateX(-oM/2),new Ft({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new Ls(n),a=r.fromScene(t,.015,.1,120);return r.dispose(),i.geometry.dispose(),i.material.dispose(),a}function hM(n,e,t="#ffffff"){let i=n.length,s=new Jr,r=new _t(.867,1.04).translate(0,.52,0);s.index=r.index;for(let d of["position","uv","normal"])s.setAttribute(d,r.attributes[d]);let a=new Float32Array(i*3),o=new Float32Array(i*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,h=n.slice();for(let d=i-1;d>0;d--){let m=l()*(d+1)|0;[h[d],h[m]]=[h[m],h[d]]}h.forEach((d,m)=>{a.set([d[0],d[1],d[2]],m*3),o.set([l()*24|0,l(),.94+l()*.16,d[3]],m*4)}),s.setAttribute("iP",new Un(a,3)),s.setAttribute("iS",new Un(o,4)),s.instanceCount=i;let f=new Ft({color:t,alphaTest:.42,side:Et});f.onBeforeCompile=d=>{Object.assign(d.uniforms,{uT:e.time,uH:e.hype}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let u=new Ke(s,f);return u.frustumCulled=!1,lo("fans").then(d=>{d&&(d.wrapS=d.wrapT=Xi,d.anisotropy=4,f.map=d,f.needsUpdate=!0,u.visible=!0)}),u.visible=!1,u.userData.n=i,u}async function gu(n,e,t,i=0){let s=n,[r,a]=await Promise.all([Kg(ap(n+".bin")),new Promise((b,g)=>{let p=new Image;p.onload=()=>b(p),p.onerror=g,p.src=ap("t/sun-"+n+".webp")})]),o=!lM&&i<2,c=await Zg(r.lay,o?768:512,o?512:256,o?8:4),l=new mn(a);l.generateMipmaps=!0,l.minFilter=ci,l.needsUpdate=!0;let h=r.marks.lights?[eb(r.marks.wety??0)]:null,f=nb(r.lay,c,l,r.sun,{nrm:i<4,leaf:e.leaf,mk:e.mk,wet:h&&h[0]}),u=new tn,d=[];await f.ready;for(let b of r.m){let g=f[{detail:"solid",far:"solid"}[b.b]||b.b],p=new Ke(Yg(r,b),g);p.position.set(...b.ce),p.scale.setScalar(b.sc),p.updateMatrix(),p.matrixAutoUpdate=!1,p.receiveShadow=b.b==="ground",(b.b==="glass"||b.b==="mesh")&&(p.renderOrder=b.b==="mesh"?4:5),b.b==="detail"&&d.push(p),u.add(p)}if(Jg(r),r.marks.sea)u.add(ab(r.marks.sea));else if(r.marks.water!==void 0){let b=ib(r.marks.water,0);e.wcol&&b.material.color.set(e.wcol),e.wenv&&(b.material.envMapIntensity=e.wenv),u.add(b)}if(r.marks.beam?.length){let b=[],g=[];for(let[S,y,A,E,x,w,R,T,P]of r.marks.beam){let I=[E-S,x-y,w-A],F=Math.hypot(I[0],I[2])||1,L=-I[2]/F,G=I[0]/F;for(let[j,V,ie]of[[L,0,G],[I[0]/F*.8,0,I[2]/F*.8]]){let z=[S-j*R,y,A-ie*R],B=[S+j*R,y,A+ie*R],q=[E+j*T,x,w+ie*T],re=[E-j*T,x,w-ie*T],Se=[S,y,A],Y=[E,x,w];for(let[ae,de]of[[[z,Se,Y,re],[0,P,0,0]],[[Se,B,q,Y],[P,0,0,0]]])for(let Ee of[0,1,2,0,2,3])b.push(...ae[Ee]),g.push(de[Ee],de[Ee],de[Ee])}}let p=new bt;p.setAttribute("position",new yt(b,3)),p.setAttribute("color",new yt(g,3));let v=new Ke(p,new Ft({vertexColors:!0,color:e.beam||"#dfeaff",blending:$i,transparent:!0,depthWrite:!1,side:Et,fog:!1}));v.renderOrder=7,u.add(v)}let m=null;return r.marks.seats?.length&&t&&(m=hM(r.marks.seats,t,e.fan),u.add(m)),{G:u,J:r,sm:l,det:d,fan:m,wet:h&&((b,g)=>tb(h,r.marks.lights,b,null,g)),own:[c.A,c.N,l,...f.all]}}function lb(n,e,t,i,s,r={}){let a={gA:{value:null},gN:{value:null},ln:{value:s},sm:{value:null},rc:{value:new dt(0,0,1,1)},on:{value:0},a:{value:new ke(n.grass[0])},b:{value:new ke(n.grass[1])},sz:{value:new dt(t,i,r.n||9,r.along?1:0)},wet:{value:n.wet||0},fr:{value:n.frost||0},lg:{value:n.lglow||0},sc:{value:n.tex?.34:.52},mv:{value:new We(...r.at||[0,0])}},o=new sn({roughness:.94,envMapIntensity:.35});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D gA,gN,ln,sm;uniform vec4 rc,sz;uniform vec3 a,b;uniform float on,wet,fr,lg,sc;uniform vec2 mv;vec3 lnG=vec3(0.);float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float sunk=1.;
#define SUNK (sunk*${(e.tmk||1).toFixed(2)})`).replace("#include <map_fragment>",`{float dz=-vViewPosition.z;dz=length(vViewPosition);float q=(sz.w>.5?(vW.x-mv.x)/sz.x:(vW.z-mv.y)/sz.y)*sz.z,e=fwidth(q)*.7+.012,st=smoothstep(-e,e,sin(q*3.14159)*.3183);vec3 g=mix(a,b,st);vec3 t1=texture2D(gA,vW.xz*sc).rgb,t2=texture2D(gA,vW.zx*.17+.3).rgb;float lu=dot(t1,vec3(.35,.55,.1))*1.9+dot(t2,vec3(.35,.55,.1))*1.9;lu=mix(lu,1.,.0);float bl=nn(vW.xz*vec2(70.,24.))*.6+nn(vW.xz*vec2(150.,60.))*.4,fd=smoothstep(26.,3.,dz);g*=mix(1.,.42+lu*${n.tex?".353":"2.1"},on*${n.tex?".95":".55"});g*=1.+(bl-.5)*.75*fd+(nn(vW.xz*.55)-.5)*.16+(nn(vW.xz*3.1)-.5)*.10;float ed=fr*smoothstep(sz.x-3.4,sz.x+1.,abs(vW.x-mv.x)+nn(vW.xz*.9)*2.6)+fr*smoothstep(sz.y-3.4,sz.y+1.,abs(vW.z-mv.y)+nn(vW.xz*.8)*2.6);g=mix(g,vec3(.78,.84,.90),clamp(ed,0.,1.)*.75*(.45+.55*nn(vW.xz*7.)));vec4 L4=texture2D(ln,vec2((vW.x-mv.x)/(2.*(sz.x+3.))+.5,.5-(vW.z-mv.y)/(2.*(sz.y+3.))));g=mix(g,L4.rgb,L4.a*(.90-.22*bl*fd));lnG=L4.rgb*L4.a*lg;diffuseColor.rgb=g;sunk=on>.5&&${e.open?"false":"true"}?texture2D(sm,vec2((vW.x-rc.x)*rc.z,1.-(vW.z-rc.y)*rc.w)).r:1.;}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness;if(wet>0.){float w=smoothstep(.45,.75,nn(vW.xz*.6)*.7+nn(vW.xz*2.2)*.3)*wet;roughnessFactor=mix(roughnessFactor,.16,w);diffuseColor.rgb*=1.-.35*w;}").replace("#include <normal_fragment_maps>",`if(on>.5){float fd=smoothstep(30.,4.,length(vViewPosition));vec2 n2=(texture2D(gN,vW.xz*sc).xy-.5)*.9*fd;${n.bump?"{vec2 q=vW.xz*1.15;float e=.22,h0=nn(q)*.7+nn(q*2.1)*.3;n2+=vec2(h0-(nn(q+vec2(e,0.))*.7+nn((q+vec2(e,0.))*2.1)*.3),-(h0-(nn(q+vec2(0.,e))*.7+nn((q+vec2(0.,e))*2.1)*.3)))*"+n.bump.toFixed(2)+"*smoothstep(60.,8.,length(vViewPosition));}":""}normal=normalize((viewMatrix*vec4(n2.x,1.,-n2.y,0.)).xyz);}`)},uM(o),o.customProgramCacheKey=()=>"turf"+(e.open||0)+(n.bump||0),Promise.all([lo(n.tex||"grass"),lo((n.tex||"grass")+"_n",0)]).then(([c,l])=>{a.gA.value=c,a.gN.value=l,o.userData.g=1,a.sm.value&&(a.on.value=1)}),o.userData.sun=(c,l)=>{a.sm.value=c,a.rc.value.set(l[0],l[1],1/l[2],1/l[3]),o.userData.g&&(a.on.value=1)},o}var uM=n=>{let e=n.onBeforeCompile;n.onBeforeCompile=t=>{e(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lnG;")}};var Rt=an+Xg,Pt=$+jg,bu=[{id:"park",name:"Lakeside Ground",bl:.6,ex:1.02,env:.72,grass:["#4f8020","#6d9e2c"],hemi:["#ffe0bc","#54603a",.85],boards:0,pack:"pl_lake",l:{sky:"sky3",sun:[-.12,.42,-.9],off:.283,col:"#ffd49a",int:4.6,hz:[1,.72,.5],mo:[1,.72,.36],fog:"#e8c29a",near:90,far:900,leaf:"leaf",wcol:"#1d5674",wenv:.95}},{id:"city",name:"City Stadium",bl:.5,ex:1.06,env:2,grass:["#377a22","#4d962c"],hemi:["#c8d8ff","#4a7038",.95],night:1,pack:"pl_city",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#f4f7ff",int:3.4,mk:.01,open:1,hz:[.03,.055,.13],mo:[0,0,0],fog:"#20335a",near:90,far:700,leaf:"leaf",gnd:"#3a6a2c",fan:"#e4eaf8",k:1.2}},{id:"winter",name:"Northern Arena",bl:.12,ex:.94,env:.8,grass:["#437f2c","#5a9a38"],hemi:["#dfeaff","#8a9a86",1],snow:1,frost:1,pack:"pl_north",l:{sky:"sky",sun:[.36,.44,-.82],off:.197,col:"#fff0d8",int:3.7,hz:[.7,.83,.96],fog:"#d4e4f4",near:90,far:1300,leaf:"leaf-frost",gnd:"#8a9a90"}},{id:"beach",name:"Crab Beach",ex:.98,bl:.05,env:.55,grass:["#cfa766","#d3ac6c"],tex:"sand",bump:1.6,line:"#2f5fd0",lw:.14,hemi:["#eaf6ff","#c8a870",.62],boards:0,flag:"#e8402a",goal:{color:"#c08a4e",emissiveIntensity:.03},pack:"pl_beach",l:{sky:"sky",sun:[-.42,.78,-.46],off:.379,col:"#fff2d8",int:3,hz:[.62,.82,.95],fog:"#cfe6ee",near:120,far:1200,leaf:"leaf-bay",gnd:"#d8b884"}},{id:"neon",name:"Neon Dome",ex:1.08,bl:.7,env:1.7,grass:["#0d4a1e","#115624"],wet:.8,line:"#46f4ff",lglow:1.6,hemi:["#a8b4ff","#2a4a4a",.8],boards:0,flag:"#ff4ad0",goal:{color:"#ffffff",emissiveIntensity:1.5},night:1,pack:"pl_neon",l:{sky:"sky4",sun:[-.45,.85,.25],off:.606,col:"#e8e6ff",int:3,mk:.01,open:1,hz:[.06,.035,.15],mo:[0,0,0],fog:"#2a1c5a",near:80,far:620,leaf:"leaf",gnd:"#1a4a3a",fan:"#d8d4f4",k:1.25}},{id:"moon",name:"The Moon",ex:1.05,bl:.15,env:.6,grass:["#70727b","#74767f"],tex:"sand",bump:1.3,hemi:["#8a94b4","#6a6a70",.6],boards:0,flag:"#7b4dff",goal:{color:"#cfd6e0",metalness:.85,roughness:.22,emissiveIntensity:.02},night:1,pack:"pl_moon",l:{sky:"none",sun:[-.5,.52,-.62],off:.606,col:"#ffffff",int:3.4,hz:[.004,.005,.012],mo:[1,1,1],fog:"#05060c",near:300,far:2e3,leaf:"leaf",gnd:"#70727c",stars:1,earth:[.985,.165,.03,.075]}},{id:"academy",name:"Training Centre",ex:1.02,bl:.25,env:.7,grass:["#3a7420","#54922e"],hemi:["#e4f0ff","#54703a",.75],boards:0,pack:"pl_academy",l:{sky:"sky",sun:[-.4,.62,-.66],off:.349,col:"#fff0cc",int:3.5,hz:[.62,.78,.92],fog:"#cfe2ee",near:120,far:1200,leaf:"leaf",gnd:"#5a7a34"}}],op=18.5,lp=28.1;function fM(n="#ffffff",e=.1){let i=op+3,s=lp+3,r=or(i*2*40,s*2*40,(a,o,c)=>{a.clearRect(0,0,o,c),a.translate(o/2,c/2),a.scale(40,40),a.strokeStyle=a.fillStyle=n,a.lineWidth=e,a.strokeRect(-an,-$,an*2,$*2),a.beginPath(),a.moveTo(-an,0),a.lineTo(an,0),a.stroke(),a.beginPath(),a.arc(0,0,3.8,0,7),a.stroke(),a.beginPath(),a.arc(0,0,.15,0,7),a.fill();for(let l of[-1,1]){let h=(u,d)=>a.strokeRect(-u,l>0?$-d:-$,u*2,d);h(...zl),h(...Jd),a.beginPath(),a.arc(0,l*($-$d),.13,0,7),a.fill(),a.beginPath();let f=l>0?-Math.PI/2:Math.PI/2;a.arc(0,l*($-zl[1]),2,f-Math.PI/2,f+Math.PI/2),a.stroke();for(let u of[-1,1]){a.beginPath();let d=Math.atan2(-l,-u);a.arc(u*an,l*$,.7,d-Math.PI/4,d+Math.PI/4),a.stroke()}}});return r.anisotropy=8,r}function dM(n,e,t){let i=!1,s=e.l,r={time:{value:0},hype:{value:.1}},a=R=>new sn(R),o=[],c=R=>(n.add(R),o.push(R),R),l=(R,T,P={})=>{let I=new Ke(R,T);return I.receiveShadow=P.rs!==!1,I.castShadow=!!P.cs,c(I)};n.fog=new As(s.fog,s.near,s.far);let h=c(Fl(s));h.userData.done=()=>{if(i||!t.r)return;let R=ob(t.r,s);w.env=R,n.environment=R.texture};let f=fM(e.line,e.lw),u=lb(e,s,op,lp,f,{n:9});l(new _t(op*2+3,lp*2+3).rotateX(-Math.PI/2),u);let d=l(new _t(260,260).rotateX(-Math.PI/2).translate(0,-.35,0),a({color:e.grass[0],roughness:1,envMapIntensity:.3}),{rs:!1}),m=Xd({add:c},(R,T,P)=>(e.goal&&Object.assign(T,{...e.goal,color:new ke(e.goal.color)}),l(R,T,P)));if(e.boards!==0){let R=qd(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),T=I=>a({map:I,roughness:.42,emissive:"#ffffff",emissiveMap:I,emissiveIntensity:e.night?.45:.16}),P=(I,F,L,G,j)=>{let V=R.clone();V.repeat.set(j,1),V.needsUpdate=!0;let ie=l(new _t(I,Cr),T(V));ie.position.set(F,Cr/2,L),ie.rotation.y=G;let z=l(new yn(I,.07,.14),a({color:"#f4f7fb",roughness:.4}));z.position.set(F,Cr+.02,L),z.rotation.y=G};P(Pt*2,Rt,0,-Math.PI/2,1.7),P(Pt*2,-Rt,0,Math.PI/2,1.7);for(let I of[1,-1])P(Rt*2,0,I*Pt,I>0?Math.PI:0,1.15)}{let R=[],T=[];for(let P of[-1,1])for(let I of[-1,1]){let F=new Jn(.018,.018,1.05,6);F.translate(P*an,.525,I*$),R.push(F);let L=new _t(.34,.24);L.translate(.17,.92,0),L.rotateY(I>0?.5:-.5),L.translate(P*an,0,I*$),T.push(L)}l(On(R),a({color:"#ffffff",roughness:.5}),{cs:!0}),l(On(T),a({color:e.flag||"#ffd23f",roughness:.8,side:Et}),{cs:!0})}let b=new U,g=new U(...s.sun).normalize(),p=new hs(s.col,s.int);p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-19,right:19,top:17,bottom:-17,near:2,far:70}),p.shadow.normalBias=.03,p.shadow.bias=-4e-4,p.shadow.radius=3,c(p),c(p.target),c(new Zs(...e.hemi));let v=null,S=1,y=null;if(t.cam&&(t.cam.far=1400,t.cam.updateProjectionMatrix()),e.snow){let T=new bt,P=new Float32Array(700*3);for(let I=0;I<700;I++)P[I*3]=(Math.random()-.5)*44,P[I*3+1]=Math.random()*14,P[I*3+2]=(Math.random()-.5)*66;T.setAttribute("position",new tt(P,3)),v=c(new qa(T,new en({transparent:!0,depthWrite:!1,uniforms:{t:r.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),v.frustumCulled=!1}if(s.earth){let[R,T,P,I]=s.earth,F=c(new Ke(new _t(1,1),new Ft({color:"#ffffff",transparent:!0,fog:!1,depthWrite:!1})));F.visible=!1,F.renderOrder=-8,F.frustumCulled=!1,lo("earth").then(G=>{G&&(F.material.map=G,F.material.needsUpdate=!0,F.visible=!0)});let L=new U(R,T,P).normalize().multiplyScalar(900);F.scale.setScalar(900*I*2),F.onBeforeRender=(G,j,V)=>{F.position.copy(V.position).add(L),F.quaternion.copy(V.quaternion),F.updateMatrixWorld(),F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld)}}let A=gu(e.pack,s,r,t.q||0).then(R=>{if(i){R.G.traverse(T=>T.geometry?.dispose());for(let T of R.own)T.dispose();return}y=R,c(R.G),d.visible=!1,u.userData.sun(R.sm,R.J.sun),w.crowdShare(S),R.J.marks.rail&&x(R.J.marks.rail);for(let T of R.J.marks.glow||[]){let P=new Kr(new yr({map:t.glow,color:T[4]||"#ffffff",blending:$i,depthWrite:!1,fog:!1,opacity:T[5]||1}));P.position.set(T[0],T[1],T[2]),P.scale.setScalar(T[3]),c(P)}}).catch(R=>console.warn("ground",R)),E=null,x=R=>{let T=R.map(V=>new U(...V)),P=new Xa(T),I=P.getLength(),F=a({color:"#d8202c",roughness:.28,metalness:.2,envMapIntensity:1.4,emissive:"#5a0810"}),L=new Ft({color:new ke(1.5,1.15,.7)}),G=new cl(1.35,6.4,6,14).rotateX(Math.PI/2),j=new yn(2.76,.85,6.2);E=[];for(let V=0;V<3;V++){let ie=new tn,z=new Ke(G,F),B=new Ke(j,L);z.scale.y=1.12,B.position.y=.25,ie.add(z,B),c(ie),E.push(ie)}E.step=V=>E.forEach((ie,z)=>{let B=((V*9+z*-9.4)%I+I)%I/I;P.getPointAt(B,ie.position);let q=P.getTangentAt(B);ie.rotation.y=Math.atan2(q.x,q.z),ie.position.y+=1.75,ie.visible=B>.03&&B<.97}),E.step(0)},w={u:r,nets:m,key:p,near:[],place:e,far:1400,ready:Promise.race([A,new Promise(R=>setTimeout(R,2e4))]),crowdShare(R){if(S=R,y){y.fan&&(y.fan.geometry.instanceCount=Math.round(y.fan.userData.n*R));for(let T of y.det)T.visible=R>.5}},hitNet(R,T,P,I){let F=m.find(L=>L.k===R);F.u.hit.value.set(T,P,R*yi),F.u.amp.value=I,F.u.ht.value=0},update(R,T){r.time.value+=R,sa.value=r.time.value,E&&E.step(r.time.value+8);for(let P of m)P.u.ht.value+=R;p.target.position.set(T.x*.5,0,T.z),p.position.copy(p.target.position).addScaledVector(g,34),p.target.updateMatrixWorld(),y&&y.wet&&t.cam&&(t.cam.getWorldDirection(b),y.wet(t.cam.position,b))},dispose(){i=!0;for(let R of o)n.remove(R),R.traverse&&R.traverse(T=>{T.geometry&&T.geometry.dispose();let P=T.material;if(P){for(let I of["map","emissiveMap"])P[I]&&P[I]!==t.glow&&P[I].dispose();P.dispose()}}),R.shadow&&R.shadow.map&&R.shadow.map.dispose();if(f.dispose(),y)for(let R of y.own)R.dispose();w.env&&(n.environment===w.env.texture&&(n.environment=t.env||null),w.env.dispose())}};return w}function pM(n){let e=Math.min(44,Math.floor(2040/(Pt*2+3))),t=(Rt*2+3)*e,i=(Pt*2+3)*e,s=or(t,i,r=>{r.save(),r.translate(t/2,i/2),r.scale(e,e);for(let o=0;o<18;o++)r.fillStyle=n.grass[o%2],r.fillRect(-Rt-2,-Pt+o*Pt/9,Rt*2+4,Pt/9+.02);r.fillStyle=n.grass[1],r.fillRect(-Rt-2,-Pt-2,Rt*2+4,2),r.fillRect(-Rt-2,Pt,Rt*2+4,2);let a=Il(9);for(let o=0;o<5200;o++)r.fillStyle=a()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-Rt-1.5+a()*(Rt*2+3),-Pt-1.5+a()*(Pt*2+3),.03,.1+a()*.1);if(n.snow)for(let o=0;o<500;o++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((a()<.5?-1:1)*(Rt-.1+a()*1.4),-Pt+a()*Pt*2,.1+a()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-an,-$,an*2,$*2),r.beginPath(),r.moveTo(-an,0),r.lineTo(an,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let o of[-1,1]){let c=(h,f)=>r.strokeRect(-h,o>0?$-f:-$,h*2,f);c(...zl),c(...Jd),r.beginPath(),r.arc(0,o*($-$d),.12,0,7),r.fill(),r.beginPath();let l=o>0?-Math.PI/2:Math.PI/2;r.arc(0,o*($-zl[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let h of[-1,1]){r.beginPath();let f=Math.atan2(-o,-h);r.arc(h*an,o*$,.7,f-Math.PI/4,f+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function mM(n,e){let t=Il(21),i=or(1024,512,(s,r,a)=>{s.fillStyle=e,s.fillRect(0,0,r,a);let o=8,c=26;for(let l=0;l<o;l++)for(let h=-1;h<r/c+1;h++){let f=h*c+l%2*13,u=l*a/o;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(f,u+54,c,10),t()<.1)continue;let d=t()<.42?n[t()*n.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][t()*8|0],m=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][t()*5|0],b=t()<.24;s.fillStyle=d,s.beginPath(),s.roundRect(f+4,u+27+(b?-3:0),18,36,7),s.fill(),s.strokeStyle=b?m:d,s.lineWidth=5,s.lineCap="round",s.beginPath(),b&&(s.moveTo(f+6,u+32),s.lineTo(f+2,u+12),s.moveTo(f+20,u+32),s.lineTo(f+24,u+12)),s.stroke(),s.fillStyle=m,s.beginPath(),s.arc(f+13,u+19+(b?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][t()*5|0],s.beginPath(),s.arc(f+13,u+16.5+(b?-3:0),7.6,Math.PI,0),s.fill()}});return i.wrapS=i.wrapT=Ln,i.anisotropy=4,i}function cb(n,e,t){let i=bu[e]||bu[0];if(i.pack)return dM(n,i,t);t.cam&&(t.cam.far=260,t.cam.updateProjectionMatrix());let s={time:{value:0},hype:{value:.1}},r=z=>new sn(z),a=[],o=z=>(n.add(z),a.push(z),z),c=(z,B,q={})=>{let re=new Ke(z,B);return re.receiveShadow=q.rs!==!1,re.castShadow=!!q.cs,o(re)};n.fog=new As(i.fog,55,170),o(new Ke(new $n(150,32,20),new en({side:Xt,depthWrite:!1,fog:!1,uniforms:{a:{value:new ke(i.top)},b:{value:new ke(i.mid)},c:{value:new ke(i.low)},n:{value:i.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:pM(i),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new _t(Rt*2+3,Pt*2+3).rotateX(-Math.PI/2),l),c(new _t(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:i.snow?"#93a5b8":"#39424f",roughness:1}));let h=Xd({add:o},c),f=qd(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),u=z=>r({map:z,roughness:.42,emissive:"#ffffff",emissiveMap:z,emissiveIntensity:i.night?.4:.16}),d=[],m=(z,B,q,re,Se)=>{let Y=f.clone();Y.repeat.set(Se,1),Y.needsUpdate=!0;let ae=c(new _t(z,Cr),u(Y));ae.position.set(B,Cr/2,q),ae.rotation.y=re;let de=c(new yn(z,.07,.14),r({color:"#f4f7fb",roughness:.4}));return de.position.set(B,Cr+.02,q),de.rotation.y=re,[ae,de]};m(Pt*2,Rt,0,-Math.PI/2,1.7),m(Pt*2,-Rt,0,Math.PI/2,1.7);for(let z of[1,-1]){let B=m(Rt*2,0,z*Pt,z>0?Math.PI:0,1.15);z<0&&d.push(...B)}{let z=[],B=[];for(let q of[-1,1])for(let re of[-1,1]){let Se=new Jn(.018,.018,1.05,6);Se.translate(q*an,.525,re*$),z.push(Se);let Y=new _t(.34,.24);Y.translate(.17,.92,0),Y.rotateY(re>0?.5:-.5),Y.translate(q*an,0,re*$),B.push(Y)}c(On(z),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(On(B),r({color:"#ffd23f",roughness:.8,side:Et}),{cs:!0})}let b=mM(t.colors,i.seat),g=new Yr({map:b,emissive:"#ffffff",emissiveMap:b,emissiveIntensity:i.night?.1:.04});g.onBeforeCompile=z=>{z.uniforms.uT=s.time,z.uniforms.uH=s.hype,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let p=[],v=[],S=[],y=[],A=(z,B,q,re,Se,Y,ae)=>{let de=ae*.92,Ee=ae*.62,Me=[];for(let Ue=0;Ue<ae;Ue++){let mt=new _t(z,1.12,Math.ceil(z/3),1),wt=mt.attributes.uv,ot=(ae-1-Ue)%8/8;for(let Bt=0;Bt<wt.count;Bt++)wt.setXY(Bt,wt.getX(Bt)*z/21+Ue*.137,ot+wt.getY(Bt)/8);mt.translate(0,Se+Ue*.62+.4,-Y-Ue*.92-.3),mt.rotateY(re),mt.translate(B,0,q),v.push(mt);let Qt=new yn(z,.12,.92);Qt.translate(0,Se+Ue*.62-.08,-Y-Ue*.92-.4),Qt.rotateY(re),Qt.translate(B,0,q),p.push(Qt)}let je=new yn(z,1.15,.25);je.translate(0,Se-.45,-Y+.05),je.rotateY(re),je.translate(B,0,q),p.push(je);let Ot=new yn(z,Ee+Se+1.4,.3);return Ot.translate(0,(Ee+Se+1.4)/2-.5,-Y-de-.2),Ot.rotateY(re),Ot.translate(B,0,q),p.push(Ot),[Y+de,Se+Ee]};for(let[z,B,q,re]of[[Pt*2+9,-Rt-1.2,0,Math.PI/2],[Pt*2+9,Rt+1.2,0,-Math.PI/2],[Rt*2+6,0,Pt+2.4,Math.PI]]){let[Se,Y]=A(z,B,q,re,1.75,2,8);if(i.tiers>1&&([Se,Y]=A(z,B,q,re,Y+1.7,Se-1.4,9)),i.roof){let ae=new yn(z+2,.35,8.5);ae.rotateX(.1),ae.translate(0,Y+3.6,-Se+3.2),ae.rotateY(re),ae.translate(B,0,q),S.push(ae);for(let de=-3;de<=3;de++){let Ee=new Jn(.12,.12,4,6);Ee.translate(de*z/6.6,Y+1.7,-Se-.05),Ee.rotateY(re),Ee.translate(B,0,q),y.push(Ee)}}}c(On(v),g,{rs:!1}),c(On(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})),S.length&&(c(On(S),r({color:i.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(On(y),r({color:"#8a93b5",roughness:.5,metalness:.5})));{v.length=p.length=0;let[z,B]=A(Rt*2+6,0,-Pt-2.4,0,1.75,2,8);i.tiers>1&&A(Rt*2+6,0,-Pt-2.4,0,B+1.7,z-1.4,9),d.push(c(On(v),g,{rs:!1}),c(On(p),r({color:i.night?"#2b3566":i.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let E=Il(5),x=[];for(let z of[-1,1])for(let B=0;B<2;B++)for(let q=0;q<46;q++)E()<.9&&x.push([z*(Rt+1.6+B*.8),.35+B*.42,-Pt+.8+q*1.2+(E()-.5)*.4,-z*Math.PI/2]);for(let z=0;z<2;z++)for(let B=0;B<32;B++)E()<.92&&x.push([-Rt+.9+B*1.12,.35+z*.42,Pt+2.5+z*.8,Math.PI]);let w=[];for(let z=0;z<2;z++){for(let q of[-1,1]){let re=new yn(.8,.35+z*.42,Pt*2+2);re.translate(q*(Rt+1.6+z*.8),(.35+z*.42)/2,0),w.push(re)}let B=new yn(Rt*2+2,.35+z*.42,.8);B.translate(0,(.35+z*.42)/2,Pt+2.5+z*.8),w.push(B)}c(On(w),r({color:i.seat,roughness:.8}));let R=o(Ig(s,240,x)),T=[],P=[];for(let[z,B]of[[Rt+13,Pt+10],[-Rt-13,Pt+10],[Rt+15,-4],[-Rt-15,-4]]){let q=i.tiers>1?21:15,re=new Jn(.22,.34,q,10);re.translate(z,q/2,B),T.push(re);let Se=Math.atan2(-z,-B*.5),Y=new yn(5,2.8,.4);Y.rotateX(.4),Y.rotateY(Se),Y.translate(z,q+1,B),T.push(Y);for(let ae=0;ae<6;ae++)for(let de=0;de<3;de++){let Ee=new wr(.33,12);Ee.translate((ae-2.5)*.8,(de-1)*.84,.22),Ee.rotateX(.4),Ee.rotateY(Se),Ee.translate(z,q+1,B),P.push(Ee)}if(i.night){let ae=new Kr(new yr({map:t.glow,blending:$i,depthWrite:!1,fog:!1}));ae.position.set(z*.98,q+1,B*.98),ae.scale.setScalar(15),o(ae)}}c(On(T),r({color:"#59628a",roughness:.5,metalness:.5})),c(On(P),new Ft({color:i.night?new ke(4.5,4.4,4.1):new ke("#f2f4f8")}),{rs:!1});let I=null;if(i.snow){let B=new bt,q=new Float32Array(700*3);for(let re=0;re<700;re++)q[re*3]=(E()-.5)*34,q[re*3+1]=E()*14,q[re*3+2]=(E()-.5)*46;B.setAttribute("position",new tt(q,3)),I=o(new qa(B,new en({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),I.frustumCulled=!1}let F=new hs(i.key,i.kp);F.castShadow=!0,F.shadow.mapSize.set(2048,2048),Object.assign(F.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),F.shadow.normalBias=.03,F.shadow.bias=-4e-4,F.shadow.radius=3,o(F),o(F.target),o(new Zs(...i.hemi));let L=new hs(i.night?"#8fb0ff":i.mid,.9);L.position.set(-8,6,14),o(L);let G=[];R.traverse(z=>{z.isInstancedMesh&&G.push([z,z.count])});let[j,V,ie]=i.sun;return{u:s,nets:h,key:F,near:d,place:i,crowdShare(z){for(let[B,q]of G)B.count=Math.round(q*z)},hitNet(z,B,q,re){let Se=h.find(Y=>Y.k===z);Se.u.hit.value.set(B,q,z*yi),Se.u.amp.value=re,Se.u.ht.value=0},update(z,B){s.time.value+=z;for(let q of h)q.u.ht.value+=z;F.position.set(B.x*.5+j,V+4,B.z+ie),F.target.position.set(B.x*.5,0,B.z),F.target.updateMatrixWorld()},dispose(){for(let z of a)n.remove(z),z.traverse&&z.traverse(B=>{B.geometry&&B.geometry.dispose();let q=B.material;if(q){for(let re of["map","emissiveMap"])q[re]&&q[re]!==t.glow&&q[re].dispose();q.dispose()}}),z.shadow&&z.shadow.map&&z.shadow.map.dispose()}}}var cp=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],hb=null,xu=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},gM=()=>"kickademy.hero."+xu(),ub={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},co=()=>{try{let n=JSON.parse(localStorage.getItem("kickademy.growth."+xu())||"null");return n&&typeof n=="object"&&n.heroes?n:null}catch{return null}};function hp(n){let e=ho(n),t=co(),i={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in ub.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;i[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:ub[e][s])+(a>0?Math.min(2,a):0))}return i}var ho=(n="kian")=>{let e=hb;try{e=localStorage.getItem(gM())||hb}catch{}return cp.some(t=>t.id===e)?e:n};var up=n=>{let e=ho(n);return cp.find(t=>t.id===e)},db=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],fb=()=>"kickademy.spend."+xu(),bM=n=>{let e=co(),t=e&&e.heroes[ho(n)];return t&&t.free>0?+t.free:0};function xM(n,e){let t=co(),i=ho(e),s=t&&t.heroes[i];if(!s||!(s.free>0)||!db.some(r=>r[0]===n)||!(s.skills[n]<(t.max||8)))return!1;s.free--,s.skills[n]++;try{let r=JSON.parse(localStorage.getItem(fb())||"[]");r.push([i,n]),localStorage.setItem(fb(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+xu(),JSON.stringify(t))}catch{return!1}return!0}function vM(n,e){let t=co();if(!t)return"";let i=ho(n),s=t.heroes[i];if(!s||!s.skills)return"";let r=t.max||8,a=hp(n),o=bM(n),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${db.map(([l,h])=>{let f=+s.skills[l]||0,u=a[l]-f;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${a[l]} of ${r+2}">${Array.from({length:r+2},(d,m)=>`<i class="${m<f?"on":m<f+u?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${f>=r?"disabled":""} aria-label="Add a point to ${h}">${f>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");xM(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=vM(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var pb=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Ni=(n,e,t,i,s,r,a,o,c,l,h={})=>({id:n,name:e,role:t,cost:i,look:{head:s,skin:pb[r],hair:a,hairColor:o,iris:h.iris||"#4a2c17",girl:c,freckles:h.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),mb=[Ni("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),Ni("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),Ni("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),Ni("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),Ni("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),Ni("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),Ni("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),Ni("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),Ni("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),Ni("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),Ni("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),Ni("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])];var bn=(n,e,t,i,s,r,a,o,c,l,h,f,u={})=>({id:n,name:e,nick:t,role:i,tier:s,power:r,cost:0,look:{head:a,skin:o,hair:c,hairColor:l,iris:u.iris||"#4a2c17",girl:h,freckles:u.freckles,band:u.band,boots:u.boots},sk:{shot:f[0],dribble:f[1],pass:f[2],speed:f[3],save:f[4]}}),yM=[bn("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),bn("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),bn("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),bn("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),bn("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),bn("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),bn("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),bn("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),bn("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),bn("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),bn("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),bn("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),bn("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),bn("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),bn("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),bn("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),bn("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),bn("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),bn("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),bn("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];mb.push(...yM);var uo=(n,e,t,i,s,r,a,o,c={})=>Ni(n,e,t,0,i,s,r,a,o,t==="Defender"?[1,2,3,3,1]:t==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),_M=[uo("jo","Jo","Defender","max",1,"short","#3a2215",0),uo("bea","Bea","Defender","zuri",3,"tail","#17100c",1),uo("ali","Ali","Defender","kian",2,"side","#17100c",0),uo("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),uo("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),uo("ben","Ben","Winger","mika",1,"mop","#7a4522",0)];var gb=n=>mb.find(e=>e.id===n)||_M.find(e=>e.id===n);var wM=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],fp=(n,e)=>{let t=wM[(e*5+n*3)%16];return{name:t[0],look:{head:t[1],skin:pb[t[2]],hair:t[3],hairColor:t[4],girl:t[5]}}};var bb=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}];var mp="../sound/",on=null,yu=null,Pr=null,_u=null,bs=null,dp=null,fo=new Map,Bl=()=>on.currentTime,go=Math.random,SM=(n,e)=>{try{let t=localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}},TM=(n,e)=>{try{localStorage.setItem(n,e?"1":"0")}catch{}},Lr=SM("kickademy.voice",!0),gp=!0,bp=!0;function yb(n,e){if(on!==n){on=n,yu=e,Pr=on.createGain(),Pr.gain.value=0,Pr.connect(yu),_u=on.createGain(),_u.gain.value=1.05,_u.connect(yu),RM(),Gl(),Ir();for(let t of["pointerup","keydown"])addEventListener(t,xo,{passive:!0})}}var Gl=()=>dp=dp||fetch(mp+"voice.json?v=5").then(n=>n.ok?n.json():Promise.reject()).then(n=>bs=n).catch(()=>{dp=null,bs=null}),AM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],_b="floodlights",po=[],Zt=null,xb=null,Ds="",wu=!1,xp=.3,Ol=1,bo=0,wb=!1,fi="",Mb=(n,e)=>{_b=n,fi=e?n:"",e&&on&&Fs&&Fs!==n&&(clearTimeout(bo),Pr&&Pr.gain.setTargetAtTime(0,Bl(),.12),bo=setTimeout(Ir,wu?900:380))},EM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function RM(){Zt=new Audio,Zt.preload="auto",Zt.src=EM,xb=on.createMediaElementSource(Zt),xb.connect(Pr),Zt.addEventListener("ended",()=>{Ds&&(clearTimeout(bo),bo=setTimeout(Ir,fi?60:1800))}),Zt.play().catch(()=>{})}var pp=()=>gp&&!wb&&!document.hidden,xo=()=>{pp()&&Zt&&Ds&&Zt.paused&&!Zt.ended&&Zt.play().catch(()=>{})};async function Ir(){if(!on||wu||!pp())return;if(fi&&fi===Fs&&Ds){Zt.currentTime=0,zr(!0),xo();return}wu=!0;let n=fi;try{fi?po=[fi]:Fs||(po=[_b]),po.length||(po=AM.filter(s=>s!==Fs).sort(()=>go()-.5));let e=po[0],t=await fetch(mp+e+".mp3?v=5");if(!t.ok)throw 0;let i=await t.blob();po.shift(),Fs=e,Ds&&URL.revokeObjectURL(Ds),Ds=URL.createObjectURL(new Blob([i],{type:"audio/mpeg"})),Zt.src=Ds,zr(!0),xo()}catch{clearTimeout(bo),bo=setTimeout(Ir,2e4)}finally{wu=!1,fi&&fi!==n&&pp()&&Ir()}}var Fs="";function zr(n){Pr&&Pr.gain.setTargetAtTime(gp?xp*Ol:0,Bl(),n?.05:.4)}function vp(n){xp=n,zr()}function Sb(n){gp=n,zr(!0),on&&(n?Ds&&!Zt.ended&&!(fi&&fi!==Fs)?xo():Ir():Zt.pause())}function Tb(n){bp=n,zr(!0),n||yo()}function Ab(n){wb=n,on&&(n?Zt.pause():Ds&&!Zt.ended&&!(fi&&fi!==Fs)?xo():Ir())}document.addEventListener("visibilitychange",()=>{Zt&&(document.hidden?(Zt.pause(),yo()):Ds&&!Zt.ended&&!(fi&&fi!==Fs)?xo():Ir())});function yp(n){let e=bs&&bs[n];if(!e||!on)return null;let t=fo.get(e);return t||(t=fetch(mp+"v/"+e+".mp3").then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>new Promise((s,r)=>on.decodeAudioData(i,s,r))),fo.set(e,t),t.catch(()=>fo.delete(e)),fo.size>90&&fo.delete(fo.keys().next().value)),t}var vo=n=>!!(bs&&bs[n]);var Eb=[],Ul=null,mo=-1,Nl=0,Rb=0;function yo(){if(Nl++,Ul){try{Ul.stop()}catch{}Ul=null}mo=-1,Ol=1,zr()}async function Cb(n,e=2,t=1){if(!Lr||!bp||!on||document.hidden)return!1;await Gl(),n=[].concat(n);for(let s of n)vo(s)||Eb.push(s);if(n=n.filter(vo),!n.length||mo>=0&&e<=mo&&e<3)return!1;yo();let i=Nl;mo=e;try{for(let s of n){let r=await yp(s);if(i!==Nl)return!1;if(r&&(Ol=.42,zr(),await new Promise(a=>{let o=on.createBufferSource(),c=on.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(_u),o.onended=a,setTimeout(a,r.duration*1e3+400),Ul=o,o.start(),window.__snd&&window.__snd.said.push(s)}),i!==Nl))return!1}}catch{}return i===Nl&&(Ul=null,mo=-1,Ol=1,zr(),Rb=on?Bl():0),!0}var CM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},vu={};function vb(n){if(!bs)return null;let e=vu[n];if(!e||!e.length){e=[];for(let i=0;vo((n.includes(".")?n:"c."+n)+"."+i);i++)e.push(i);e.sort(()=>go()-.5),e.length>1&&e[0]===vu[n+"!"]&&e.push(e.shift()),vu[n]=e}if(!e.length)return null;let t=e.shift();return vu[n+"!"]=t,(n.includes(".")?n:"c."+n)+"."+t}function Bn(n,e=[]){let t=CM[n]||[2,1,0];if(!Lr||!on||!bs){on&&Gl();return}if(go()>t[1]||t[0]<3&&Bl()-Rb<t[2])return;let i=[vb(n),...[].concat(e).map(s=>s&&(vo(s)?s:vb(s)))].filter(Boolean);return Cb(i,t[0])}var kb=n=>Gl().then(()=>{if(!Lr)return;Object.keys(bs||{}).filter(t=>n.some(i=>t.startsWith("c."+i+".")||t.startsWith(i+"."))).slice(0,70).forEach((t,i)=>setTimeout(()=>yp(t),i*60))});function kM(n,e,t,i){if(!n)return Bn("them",i&&i[0]===i[1]?[]:[]);let[s,r]=i||[1,0],a=[];return e&&vo("n."+e+".0")&&go()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&go()<.6&&a.push("again"),go()<.45&&a.push("emmagoal"),Bn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}async function _i(n,e=1,t={}){if(!on||!bp)return null;await Gl();try{let i=await yp("x."+n);if(!i)return null;let s=on.createBufferSource(),r=on.createGain();return s.buffer=i,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||yu),s.start(Bl()+(t.at||0)),{n:s,g:r}}catch{return null}}var _p=n=>vo("x."+n);var Pb=()=>Lr;function PM(n){Lr=n,TM("kickademy.voice",n),n||yo()}document.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-a=vox]");e&&(PM(!Lr),e.textContent="Voices "+(Lr?"on":"off"),e.setAttribute("aria-pressed",Lr))});var LM=()=>({song:Fs,playing:!!Zt&&!Zt.paused,time:Zt?Zt.currentTime:0,prio:mo,lvl:xp,duck:Ol,map:bs?Object.keys(bs).length:0});location.hash.startsWith("#test")&&(window.__snd={state:LM,say:Cb,call:Bn,goalCall:kM,said:[],get missing(){return[...new Set(Eb)]}});var Nt=null,wi,_o,ra,Ib=!0,Mu,Su,wp=!1,Mp="menu",wo=()=>Nt.currentTime;function Sp(){if(!Nt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Nt=new n}catch{return}wi=Nt.createGain(),wi.gain.value=Ib?.8:0;let e=Nt.createDynamicsCompressor();wi.connect(e),e.connect(Nt.destination),Mu=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let t=Mu.getChannelData(0),i=0;for(let r=0;r<t.length;r++){let a=Math.random()*2-1;i=.97*i+.03*a,t[r]=a*.35+i*3}let s=Nt.createBufferSource();s.buffer=Mu,s.loop=!0,ra=Nt.createBiquadFilter(),ra.type="bandpass",ra.frequency.value=620,ra.Q.value=.6,_o=Nt.createGain(),_o.gain.value=.05,s.connect(ra),ra.connect(_o),_o.connect(wi),s.start(),vp(Nb[Mp]||.2),yb(Nt,e),_i("crowd",1,{loop:!0,out:Su=Nt.createGain()}).then(r=>{r&&(wp=!0,Su.connect(wi),Su.gain.value=.05)})}Nt.state==="suspended"&&Nt.resume().catch(()=>{})}function Tp(n){Ib=n,Tb(n),wi&&wi.gain.setTargetAtTime(n?.8:0,wo(),.03)}function zb(n){Ab(n),Nt&&(n?Nt.suspend():Nt.resume()).catch(()=>{})}function Db(n){_o&&(wp&&Su.gain.setTargetAtTime(.05+n*.55,wo(),.3),_o.gain.setTargetAtTime((.035+n*.26)*(wp?.35:1),wo(),.25),ra.frequency.setTargetAtTime(560+n*500,wo(),.3))}function Gn(n,e,t,i=1,s="bandpass",r,a=0){if(!Nt)return;let o=Nt.createBufferSource(),c=Nt.createBiquadFilter(),l=Nt.createGain(),h=wo()+a;o.buffer=Mu,c.type=s,c.frequency.setValueAtTime(t,h),r&&c.frequency.exponentialRampToValueAtTime(r,h+n),c.Q.value=i,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.004),l.gain.exponentialRampToValueAtTime(8e-4,h+n),o.connect(c),c.connect(l),l.connect(wi),o.start(h,Math.random()*2),o.stop(h+n+.02)}function ni(n,e,t,i="sine",s,r=0){if(!Nt)return;let a=Nt.createOscillator(),o=Nt.createGain(),c=wo()+r;a.type=i,a.frequency.setValueAtTime(n,c),s&&a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(t,c+.005),o.gain.exponentialRampToValueAtTime(8e-4,c+e),a.connect(o),o.connect(wi),a.start(c),a.stop(c+e+.02)}var Fb={step(n){Gn(.045,.035+.05*n,620,.9,"bandpass",300)},clap(){for(let n=0;n<3;n++)for(let e=0;e<5;e++)Gn(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][n]+e*.008)},chant(){for(let n=0;n<3;n++){for(let e of[0,.45,.9,1.125,1.35])_i("claps",.5,{at:n*1.8+e,out:wi});_i("hey",.55,{at:n*1.8+1.35,out:wi})}},call(){Math.random()<.22&&_i("pal"+(Math.random()*8|0),.5,{out:wi})},kick(n=.7){ni(150,.13,.75*n+.2,"sine",48),Gn(.06,.5*n+.15,1900,.8)},pass(){ni(170,.08,.4,"sine",70),Gn(.04,.25,1500)},tap(){ni(190,.05,.13,"sine",110)},bounce(n=4){ni(125,.09,Math.min(.4,n*.06),"sine",60),Gn(.03,Math.min(.2,n*.03),900)},wall(n=8){let e=Math.min(.6,n*.045);ni(92,.16,e,"triangle",58),Gn(.12,e*.7,380,.8)},fence(n=6){let e=Math.min(.35,n*.04);Gn(.5,e,3600,3),Gn(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){ni(830,.7,.4,"triangle"),ni(1370,.5,.22),Gn(.05,.5,2500)},net(){Gn(.42,.5,2600,.7,"bandpass",900)},save(){Gn(.1,.6,700,.8),ni(210,.1,.4,"sine",90)},tackle(){Gn(.22,.32,1200,.6,"bandpass",500)},skill(){Gn(.18,.2,1800,1.2,"bandpass",4200)},dive(){Gn(.25,.2,900,.7,"bandpass",300)},whistle(n=1){for(let e=0;e<n;e++)ni(2350,e===n-1&&n>1?.55:.22,.16,"square",2290,e*.3),ni(2480,e===n-1&&n>1?.55:.22,.12,"square",2410,e*.3)},goal(){let n=_p("roar");n&&_i("roar",1,{out:wi}),Gn(2.8,n?.2:.75,760,.5,"bandpass",620),Gn(2.2,n?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(_p("ooh")){_i("ooh",.6,{out:wi});return}Gn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((n,e)=>ni(n,.28,.22,"triangle",n,.12*e))},lose(){[440,392,330].forEach((n,e)=>ni(n,.35,.16,"triangle",n,.18*e))},ui(){ni(620,.06,.16,"triangle",900)},tick(){ni(1100,.05,.14,"square")}},Nb={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function aa(n){n!==Mp&&(Mp=n,vp(Nb[n]||.2))}function Ap(n){Sb(n)}var Ub=n=>{let e=[392,494,587,784][n];ni(e,.32,.22,"triangle",e,0),ni(e*2,.2,.06,"sine",e*2,0)};var zM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],Fe=(n,e,t,i,s,r,a,o,c,l)=>({id:n,name:e,nick:t,role:i,tier:s,power:r,st:{sh:a[0],df:a[1],ps:a[2],sp:a[3]},w:o,f:c,look:l&&{head:l[0],skin:zM[l[1]],hair:l[2],hairColor:l[3],girl:l[4],iris:l[5]||"#4a2c17",boots:l[6]||"#ffffff",freckles:l[7]}}),Ep=[Fe("omar","Omar","Cat Hands","K","r","cat",[8,5,5,4],"Flies to every shot. Kicks the ball away in panic.","tara"),Fe("freya","Freya","Snow Leopard","K","s","cat",[9,6,5,5],"Cold as ice in goal. Doesn\u2019t say much to her defenders.","rex"),Fe("blaze","Blaze","The Octopus","K","l","cat",[10,6,7,6],"Eight arms, or it feels like it. Wants to be the only legend.",""),Fe("gigi","Gigi","Long Throw","K","r","throw",[6,5,9,4],"Throws the ball to the halfway line. Shots can surprise her.","pax",["lina+max*.3",2,"tail","#17100c",1]),Fe("bruno","Bruno","Big Gloves","K","r","sky",[7,7,4,3],"Catches every high ball. Slow to get down.","gus",["max+kofi*.3",3,"short","#120c09",0]),Fe("wren","Wren","Quick Feet","K","r","sweep",[6,8,7,8],"Runs out and helps the defence. Leaves the goal empty.","bea2",["ruby+mika*.5",0,"side","#c98a3a",1,"#3a6ea5"]),Fe("tomo","Tomo","The Student","K","r","cat",[7,5,7,5],"Knows where you\u2019ll shoot. A little small for corners.","hana",["mika",1,"mop","#17130f",0]),Fe("sol","Sol","Sunny","K","s","throw",[8,5,8,5],"Starts attacks with one kick. Laughs, even after a mistake.","lola",["zuri+kian*.4",4,"curly","#5a2a12",0]),Fe("tara","Tara","The Lock","D","r","lock",[3,9,5,6],"Wins the ball back. Then doesn\u2019t know what to do with it.","omar"),Fe("jabari","Jabari","Skyscraper","D","r","sky",[5,8,5,4],"Wins every header. Fast wingers run past him.","dami"),Fe("rex","Rex","Iron","D","s","lock",[4,9,6,7],"Nobody gets past. He doesn\u2019t go forward either.","freya"),Fe("atlas","Atlas","The Wall","D","l","lock",[5,10,7,8],"The best defender anywhere. Wants to be the only legend.",""),Fe("gus","Gus","The Fridge","D","r","sky",[3,10,3,3],"Nobody can move him. He can\u2019t move much either.","bruno",["max",0,"flat","#c98a3a",0,"#3f7d4a"]),Fe("bea2","Birdie","Overlap","D","r","cross",[5,5,7,9],"Attacks like a winger. Forgets to run back.","wren",["ruby+lina*.3",0,"tail","#b0461c",1,"#3f7d4a","#19e0c5",1]),Fe("ike","Ike","Sprinter","D","r","turbo",[3,7,4,10],"Catches every fast winger. His passes go to the parents.","nico",["kofi",5,"short","#0d0a08",0]),Fe("mila","Mila","Calm","D","r","radar",[3,6,9,5],"Passes like a midfielder. Gets pushed around by big strikers.","emi",["lina+kian*.4",1,"side","#3a2215",1]),Fe("dov","Dov","Long Legs","D","r","lock",[4,8,6,5],"Always gets a foot in. Gives away corners.","otis",["kian+max*.6",1,"curly","#17100c",0]),Fe("safi","Safi","The Shadow","D","s","turbo",[4,8,5,9],"Follows one player all day. Hates high balls.","aria",["zuri+lina*.3",5,"puffs","#0d0a08",1]),Fe("kojo","Kojo","Captain","D","s","boss",[5,8,8,5],"Tells everybody where to stand. Two captains will argue.","kenji",["kofi+max*.2",4,"flat","#120c09",0]),Fe("petra","Petra","The Tower","D","r","sky",[6,8,5,4],"Scores from corners. Turns like a bus.","zola",["ruby+max*.35",0,"tail","#f0dca0",1,"#3a86c8"]),Fe("ravi","Ravi","Slide","D","r","lock",[3,8,4,7],"Loves a sliding tackle. Sometimes too much.","sana",["kian+lina*.3",3,"short","#0f0a08",0]),Fe("juno2","Juno","Wing Back","D","s","cross",[5,7,7,8],"Up and down the line all day. Not tall, not strong.","maya",["lina+zuri*.5",3,"curly","#2b150c",1]),Fe("olek","Olek","Ice","D","r","radar",[2,8,8,4],"Never in a hurry. Which is bad against fast teams.","mateo",["max+mika*.3",0,"short","#e8c56a",0,"#5aa7d6"]),Fe("tess","Tess","Bulldozer","D","r","lock",[6,9,3,5],"Tackles, runs, shoots. Never looks up to pass.","ivy",["ruby+zuri*.4",2,"side","#7a4522",1]),Fe("emi","Emi","Radar","M","r","radar",[4,4,9,6],"Finds everybody. Can\u2019t win the ball back.","mila"),Fe("luca","Luca","Banana","M","r","banana",[8,3,7,4],"Bends the ball around walls. Walks when you lose it.","ivy"),Fe("kenji","Kenji","Wizard","M","s","glue",[6,4,8,7],"Three defenders? No problem. Defending? No thanks.","kojo"),Fe("mateo","Mateo","Maestro","M","s","radar",[7,5,9,5],"The game goes at his speed. His speed is slow.","olek"),Fe("nova","Nova","The Brain","M","l","radar",[9,6,10,7],"Sees the pass before you do. Wants to be the only legend.",""),Fe("bo","Bo","Engine","M","r","lock",[4,9,5,7],"Runs for three people. Scores once a year.","dash",["kofi+kian*.5",3,"curly","#17100c",0]),Fe("cleo","Cleo","Captain","M","s","boss",[6,7,8,5],"Everybody plays better with Cleo. Two captains will argue.","zola",["zuri+ruby*.5",3,"tail","#120c09",1]),Fe("hana","Hana","Tick Tock","M","r","radar",[3,6,9,5],"Pass, move, pass, move. Never shoots.","tomo",["mika+ruby*.3",1,"side","#121015",1]),Fe("otis","Otis","Thunder","M","r","rocket",[9,5,4,5],"Shoots from anywhere. Really, anywhere.","dov",["kofi+max*.5",5,"flat","#0d0a08",0,"#4a2c17","#ff5a1f"]),Fe("lola","Lola","Dancer","M","r","glue",[6,3,7,8],"Dances through the middle. Tackles are not for her.","sol",["lina",2,"puffs","#2a1a10",1,"#4a2c17","#ff2e88"]),Fe("nico","Nico","Lightning","W","r","turbo",[6,3,5,10],"Too fast for everybody. Sometimes too fast for the ball.","ike"),Fe("sana","Sana","Glue","W","r","glue",[6,4,6,7],"The ball sticks to her feet. She keeps it a bit too long.","ravi"),Fe("maya","Maya","Hurricane","W","s","turbo",[8,3,6,9],"Goals from the wing. Never comes back to defend.","juno2"),Fe("aria","Aria","Comet","W","l","turbo",[9,4,8,10],"The fastest player there is. Wants to be the only legend.",""),Fe("dash","Dash","Two Lungs","W","r","lock",[4,8,5,8],"Defends like a defender. Shoots like one too.","bo",["kian+mika*.3",1,"mop","#7a4522",0]),Fe("pax","Pax","Post Box","W","r","cross",[4,4,8,7],"Delivers perfect crosses. Needs somebody tall to find.","gigi",["kofi+mika*.4",4,"puffs","#0d0a08",0]),Fe("inez","Inez","Cut Inside","W","r","banana",[8,3,5,7],"Bends it into the far corner. Forgets she has friends.","suri",["lina+ruby*.2",2,"tail","#3a2215",1]),Fe("suri","Suri","Tricks","W","s","glue",[7,3,7,8],"Four step-overs, then a goal. Or five, and no goal.","inez",["zuri+mika*.4",3,"tail","#17100c",1,"#6b4423","#7b4dff"]),Fe("zed","Zed","Zig Zag","W","r","turbo",[5,5,4,9],"Nobody knows where he\u2019s going. Zed doesn\u2019t either.","kip",["max+kofi*.3",4,"short","#ff4a1f",0]),Fe("noor","Noor","Delivery","W","s","cross",[5,6,9,6],"Corners, crosses, free kicks. Not the fastest.","dami",["lina+kian*.2",2,"curly","#120c09",1]),Fe("ziggy","Ziggy","Helper","W","r","lock",[5,7,7,6],"Helps everywhere. The star of nothing.","cleo",["mika+max*.4",0,"curly","#e8c56a",0,"#3a86c8"]),Fe("kaya","Kaya","Rocket Skates","W","r","turbo",[7,2,5,9],"One idea: run and shoot. It\u2019s a good idea.","nova",["ruby+mika*.4",2,"puffs","#0d0a08",1]),Fe("teo","Teo","Left Foot","W","r","cross",[6,4,8,6],"A magic left foot. The right one is for standing.","petra",["kian+max*.2",1,"side","#2a1a10",0]),Fe("fia","Fia","Firefly","W","s","glue",[7,6,6,8],"Small, quick, brave. Loses every header.","luca",["ruby",0,"curly","#b0461c",1,"#3f7d4a","#b6ff2e",1]),Fe("amir2","Arlo","Slalom","W","r","glue",[6,5,5,8],"Runs around players like cones. Runs around friends too.","lola",["kian+kofi*.3",2,"short","#17100c",0]),Fe("ivy","Ivy","Rocket","S","r","rocket",[9,3,4,6],"One touch, one rocket. No second idea.","tess"),Fe("zola","Zola","Cannon","S","s","rocket",[10,3,5,6],"Breaks nets. Doesn\u2019t break into a run very often.","cleo"),Fe("dami","Dami","Skyhook","S","s","sky",[8,4,5,7],"Jumps higher than the bar. Needs good crosses.","noor"),Fe("leon","Leon","The King","S","l","rocket",[10,4,7,9],"A king in front of goal. Wants to be the only legend.",""),Fe("kip","Kip","Fox","S","r","turbo",[8,2,4,9],"Waits, waits, runs, scores. Doesn\u2019t help.","zed",["mika+kian*.6",1,"mop","#b0461c",0,"#3f7d4a","#ffe600",1]),Fe("mags","Mags","Target","S","r","sky",[8,5,6,3],"Strong, tall, hard to move. Hard to move forward too.","teo",["ruby+max*.5",1,"side","#3a2215",1]),Fe("ezra","Ezra","Press","S","r","lock",[6,8,5,8],"Defends from the front. Would rather tackle than score.","fia",["kofi+lina*.2",3,"curly","#17100c",0]),Fe("pilar","Pilar","Second Pass","S","r","radar",[7,4,9,5],"Makes goals for others. Too kind in front of goal.","kaya",["lina+max*.2",2,"tail","#2a1a10",1]),Fe("rocco","Rocco","Overhead","S","s","sky",[9,3,4,6],"Only likes beautiful goals. Misses the easy ones.","pax",["max+kian*.3",2,"short","#1b120c",0,"#3f7d4a"]),Fe("nia","Nia","Magnet","S","r","glue",[7,4,7,7],"Two defenders follow her everywhere. A friend is free!","suri",["zuri",4,"puffs","#120c09",1]),Fe("thor","Torben","Hammer","S","r","rocket",[9,4,3,5],"Hits it hard. Very hard. Where? Good question.","otis",["max+mika*.2",0,"flat","#f0dca0",0,"#5aa7d6"])],Tu=n=>Ep.find(e=>e.id===n),Rp={mateo:"theo2",leon:"leo9"},Ob=new Set(["omar","freya","blaze","tara","jabari","rex","atlas","emi","luca","kenji","mateo","nova","nico","sana","maya","aria","ivy","zola","dami","leon"]);var Au=null;function DM(n){if(Au)return Au;let e=new Es,t=(s,r,a,o,c,l,h)=>{let f=new Ke(new _t(s,r),new Ft({color:new ke(l).multiplyScalar(h),side:Et}));f.position.set(a,o,c),f.lookAt(0,1,0),e.add(f)};e.add(new Ke(new $n(12,16,12),new Ft({color:"#5a4630",side:Xt}))),t(9,1.2,0,4.6,-3,"#ffd9a0",7),t(9,1.2,0,4.6,4,"#ffe6c4",9),t(1.2,5,-7,3,2,"#ffcf90",4),t(1.2,5,7,3,2,"#ffcf90",4),t(14,14,0,-2.5,0,"#a8682e",.8);let i=new Ls(n);return Au=i.fromScene(e,.03).texture,i.dispose(),Au}function Bb(n,{r:e,q:t=0}){let i=new tn,s={time:{value:0},hype:{value:0}};n.add(i),n.environment=DM(e),n.fog=new As("#241a14",30,90);let r=new hs("#ffe9cc",2.3);r.position.set(2.2,5.5,4.5),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-4,right:4,top:4,bottom:-3,near:1,far:14}),r.shadow.bias=-4e-4,r.shadow.normalBias=.02;let a=new hs("#ffc27a",1.5);a.position.set(-3,4,-4),i.add(r,r.target,a,new Zs("#fff0dc","#b0763a",.9));let o=new Ke(new _t(12,9).rotateX(-Math.PI/2),new hl({color:"#2a1204",opacity:.34}));o.position.y=.008,o.receiveShadow=!0,o.renderOrder=1,i.add(o);let c=!1,l=null,h=()=>{l.G.traverse(u=>u.geometry&&u.geometry.dispose());for(let u of l.own)u.dispose()},f=gu("dd_room",{leaf:"leaf"},s,t).then(u=>{if(l=u,c)return h();i.add(u.G)}).catch(u=>console.warn("room",u));return{u:s,key:r,near:[],nets:[],ready:f,hitNet(){},update(u){s.time.value+=u},dispose(){c=!0,n.remove(i),o.geometry.dispose(),r.shadow.map&&r.shadow.map.dispose(),l&&h()}}}var Gb={a:["The gap",["space","shoot"]],b:["Traffic jam",["crowd","shoot"]],c:["The giant",["giant","shoot"]],d:["Long shot",["far","shoot"]],e:["Down the wing",["wing","cross"]],f:["Corner kick",["corner"]],g:["Win it back",["steal","crowd","shoot"]],h:["Counter attack",["d-cross","space","rush"]],i:["Stop him!",["d-run","save"]],j:["Here comes Tank",["d-tank","save"]],k:["Chip the keeper",["steal","chip"]],l:["Free kick",["free"]],m:["Two shadows",["decoy","shoot"]],n:["Last 20 seconds",["crowd","giant","shoot"],"clock"],o:["One on one",["space","rush"]],p:["Hold the lead",["d-run","d-cross","save"]],q:["Read the pass",["d-pass","space","shoot"]],r:["The dancer",["d-dance","save"]],s:["It\u2019s a trap!",["trap","shoot"]],t:["Side to side",["crowd","wing","cross"]],u:["Three saves",["save","save","save"]],v:["Team goal",["space","crowd","giant","shoot"]],w:["Turn it around",["d-tank","far","shoot"]],x:["The beautiful one",["steal","corner"]],y:["Storm at the back",["d-pass","d-tank","save"]],z:["Everything",["d-dance","space","decoy","shoot"]]};var lr=[{id:"pals",name:"Park Pals",place:0,kit:{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},path:"abicfdogeB",boss:{name:"Sleepy Sid",tip:"He wakes up late. Shoot at the corners!",q:{r:.34,v:2.4,reach:.8,nap:1}}},{id:"bees",name:"Busy Bees",place:1,kit:{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"hoops",ink:"#151515",outline:"#ffffff"},path:"kgbjlqmhnB",boss:{name:"Buzz",tip:"He never stands still. Wait until he is on one side.",q:{r:.16,v:2.4,reach:.8,sway:2.1}}},{id:"wall",name:"The Wall",place:0,kit:{a:"#7a8496",b:"#ffffff",shorts:"#39424f",socks:"#7a8496",style:"plain"},path:"tmucxdrlvB",boss:{name:"Octo",tip:"His arms are very long. Shoot low!",q:{r:.16,v:3,reach:1.45,low:.42}}},{id:"bears",name:"Snow Bears",place:2,kit:{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},rule:"snow",path:"hjfwapkbnB",boss:{name:"Big Berg",tip:"He fills the goal. Can he get down?",q:{r:.2,v:2.8,reach:1.35,low:.36,size:1.62}}},{id:"foxes",name:"Sly Foxes",place:3,kit:{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},path:"sqmitoylgB",boss:{name:"Copy Cat",tip:"He follows your finger. Trick him!",q:{r:.1,v:3.1,reach:.95,follow:1}}},{id:"cats",name:"Night Cats",place:1,kit:{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},rule:"memo",path:"brseuchdvB",boss:{name:"The Flea",tip:"Small and quick. Can he jump?",q:{r:.08,v:4.2,reach:.85,high:.34,size:.72}}},{id:"giants",name:"Thunder Giants",place:0,kit:{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"bolt"},rule:"big",path:"cjwfymnktB",boss:{name:"Rumble",tip:"He runs out at you. Shoot high over him!",q:{r:.14,v:3.3,reach:1.25,high:.4,size:1.4,out:3.2}}},{id:"crabs",name:"Beach Crabs",place:3,kit:{a:"#ff5d73",b:"#ffe9c9",shorts:"#ffe9c9",socks:"#ff5d73",style:"sash"},rule:"ball",path:"exilqgposB",boss:{name:"Captain Claw",tip:"He walks sideways, fast. Wait for it!",q:{r:.12,v:3.4,reach:1,sway:3}}},{id:"robots",name:"The Robots",place:4,kit:{a:"#19c2d8",b:"#10163a",shorts:"#10163a",socks:"#19c2d8",style:"bolt"},rule:"clock",path:"nqumtydhvB",boss:{name:"KX-9",tip:"He copies you, and he is fast. Change your mind late!",q:{r:.06,v:3.8,reach:1.05,follow:1.7}}},{id:"moon",name:"Moon United",place:5,kit:{a:"#f4f7fb",b:"#7b4dff",shorts:"#7b4dff",socks:"#f4f7fb",style:"sash",ink:"#2b1160",outline:"#ffffff"},rule:"moon",path:"kxcwfplszB",boss:{name:"The Comet",tip:"Low, high, wait. You know it all now.",q:{r:.08,v:3.7,reach:1.15,mix:1}}}],Mo=lr.length*10;function Dr(n){let e=Math.floor((n-1)/10),t=(n-1)%10,i=lr[e],s=i.path[t],r=Math.min(1,(n-1)/85),a=new Set(i.rule&&t!==0||i.rule==="snow"||i.rule==="moon"?[i.rule]:[]);if(s==="B")return{n,w:e,i:t,k:r,boss:i.boss,title:i.boss.name,steps:[["space","crowd","giant","decoy","trap"][e%5],"shoot","shoot","shoot"],tw:a,gk:i.boss.q,mir:e%2};let o=Gb[s];return o[2]&&a.add(o[2]),{n,w:e,i:t,k:r,title:o[0],steps:o[1],tw:a,gk:Eu(r),mir:n*7%3===0}}var Eu=n=>({r:.3-.18*n,v:1.7+2*n,reach:.72+.36*n,sway:1+.7*n});function Cp(n){let e=0;for(let c of n)e=e*31+c.charCodeAt(0)>>>0;let t=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=t()*lr.length|0,s="bcdefghjkmnopqrstvwxz",r=Gb[s[t()*s.length|0]],a=["memo","big","ball","clock","moon"],o=new Set([a[t()*a.length|0]]);return lr[i].rule==="snow"&&o.add("snow"),r[2]&&o.add(r[2]),{n:0,day:n,w:i,i:0,k:.45,title:r[0],steps:r[1],tw:o,gk:Eu(.5),mir:t()<.5}}var Vb={snow:"Snow!",memo:"Remember the cards!",big:"Everybody is huge!",ball:"Giant ball!",clock:"Be quick!",moon:"No gravity!"};var kp={space:"So much space!",crowd:"So many players!",giant:"He is HUGE!",far:"The goal is open!",wing:"Get past him!",cross:"Who gets the cross?",corner:"Corner! Who jumps?",steal:"They have the ball!",decoy:"I have two shadows!",trap:"Look behind them!","d-run":"Stop the runner!","d-tank":"Here comes Tank!","d-cross":"High ball!","d-pass":"He wants to pass!","d-dance":"He is dancing!"},Pp={shoot:"Swipe to shoot!",chip:"Over the keeper! Swipe!",free:"Swipe around the wall!",rush:"Swipe past the keeper!",save:"Swipe to the ring!",meet:"Tap when the rings meet!"};Mb("derbyday");var Ce=Fb,{ss:xs,sat:Fr,mix:Ct,angle:Xl}=Gd,{sin:xn,cos:Np,abs:Vn,min:It,max:un,PI:hn,hypot:Bi,atan2:di,exp:Us}=Math,[Ne,Nr]=Og("dreamgoal",{v:1,sound:!0,music:!0,goals:0,best:0,lv:{},own:{},packs:0,open:0,gift:{d:"",n:0},day:{d:"",st:0},seen:{}}),Up="",Lu=Ug(n=>{Up=n;let e=He("#board");e&&(e.textContent=n)}),ha=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()},ct=qg({key:"dream",blobs:40}),{scene:Ei,ball:tx,trail:Ou,sparks:Op,C:Lt,cam:Ns}=ct,ts=n=>n[Math.random()*n.length|0],Iu=n=>{n=[...n];for(let e=n.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[n[e],n[t]]=[n[t],n[e]]}return n},FM={fast:'<path d="M28 3 9 27h12l-4 18 20-25H25z"/>',pass:'<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="8"/><path d="M24 1v10M24 37v10M1 24h10M37 24h10" stroke="currentColor" stroke-width="5"/>',strong:'<path d="M8 40c-3-8-2-19 2-27l3-7c1-3 7-3 8 0l1 5c0 3-3 4-6 4l-1 8c4-5 11-6 16-3 7 3 10 9 9 16-9 8-22 9-32 4z"/>',trick:'<path d="M9 41c0-9 6-10 13-13s12-5 12-11-5-8-10-8-9 3-10 8" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="37" r="7"/>',head:'<circle cx="24" cy="31" r="12"/><circle cx="33" cy="10" r="7"/><path d="M8 16V5M3 10l5-6 5 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',flip:'<path d="M40 27a16 16 0 1 1-6-14" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="m27 15 14 2-1-15z"/><circle cx="24" cy="26" r="6"/>',fake:'<path d="M5 20h9l14-11v30L14 28H5z"/><path d="M34 17c4 4 4 10 0 14M39 11c8 7 8 19 0 26" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',shot:'<path d="M30 3c9 1 14 6 15 15L31 32l-15-15zM13 20l-9 3 8 6M28 35l-3 9-6-8" /><path d="m13 31-8 12 12-8z"/>'},Ao=n=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">${FM[n]}</svg>`,Hn={fast:{n:"Fast",c:"#ffd21f",i:"#3b2500"},pass:{n:"Pass",c:"#35c9ff",i:"#062a4a"},strong:{n:"Strong",c:"#ff7a3d",i:"#3d0f00"},shot:{n:"Shot",c:"#ff4f9a",i:"#40001f"},trick:{n:"Trick",c:"#b6ff2e",i:"#173800"},head:{n:"Header",c:"#a98bff",i:"#1d0a4d"},flip:{n:"Flip",c:"#4ff0c0",i:"#00382a"},fake:{n:"Fake",c:"#ffffff",i:"#1b2250"}},NM={turbo:"fast",radar:"pass",cross:"pass",lock:"strong",sky:"head",rocket:"shot",glue:"trick",banana:"flip",boss:"fake"},UM={rocco:"flip",fia:"flip",nia:"fake",kenji:"fake",gus:"strong",mags:"strong",ziggy:"fake"},Bu=n=>UM[n.id]||NM[n.power],nx=n=>window.__pk&&window.__pk[n.replace(/^\.\.?\//,"").split("?")[0]]||n,Gu=n=>nx(Ob.has(n)?`../stadium-league/cards/${Rp[n]||n}.webp?v=2`:`cards/${n}.webp?v=2`),OM=n=>n.look||gb(Rp[n.id]||n.id).look,ko=Ep.filter(n=>n.role!=="K"),Hb=n=>ko.filter(e=>Bu(e)===n),Vl=null,ns=n=>{if(!(!Ne.sound||!Pb()||kr))try{Vl&&Vl.pause(),Vl=new Audio(nx("v/"+n+".mp3")),Vl.volume=1,Vl.play().catch(()=>{})}catch{}},Wn=[],K,Ye,ii=[],fe=[],cn,st="load",Yt=0,pi=1,fn=1,ua=null,Zl=0,da=[],$e=null,is=[],Lp=0,es=null,ur=null,zn=null,pt=null,zu=bb[0],ln,Oe=null,Or=3,Bs=!1,ws=1,Yl=1,Oi=null;function Eo(n,e,t,i,s=1){let r={pl:new pu({...n,...e,band:n.hair==="tail"?e.b:null,number:t,name:i,scale:s}),pose:ms(),b:ms(),x:0,z:0,yaw:0,sp:0,v:0,tx:null,ph:Math.random(),act:null,at:0,ry:0,roll:0,on:!0,sc:s,seed:Math.random()*9,smile:.2};return Ei.add(r.pl.group),Wn.push(r),r}var Ai=(n,e,t,i=6)=>{n.jk=!0,n.act=null,n.lock=!1,n.look=null,n.spin=0,n.tx=e,n.tz=t,n.sp=i},ve=(n,e,t,i=5)=>(n.jk=!1,n.tx=e,n.tz=t,n.sp=i,()=>n.tx===null),BM=n=>{n.tx=null},he=(n,e,t={})=>{n.jk=!1,n.act={k:e,...t},n.at=0},Tn=(n,e,t,i)=>{n.x=e,n.z=t,n.tx=null,n.v=0,n.act=null,n.ry=n.roll=0,n.jk=!1,n.on=!0,n.look=null,i!==void 0&&(n.yaw=i)},J={own:null,x:0,y:gt,z:0,f:null,fx:0},xt=(n,e,t,i=0,s={})=>(J.own=null,J.v=null,J.f={x0:J.x,y0:J.y,z0:J.z,to:e,T:t*(i>1?1+(ws-1)*.4:1),h:i*ws,t:0,...s},()=>!J.f),Du=n=>{let e=.52+(n.v>1?.12*xn(n.ph*hn*4):0);return[n.x+xn(n.yaw)*e-Np(n.yaw)*.13,gt,n.z+Np(n.yaw)*e+xn(n.yaw)*.13]};function GM(n,e){if(!n.on){n.pl.group.visible=!1;return}n.pl.group.visible=!0;let t=0,i=1;if(n.jk&&!n.act){let l=0,h=0,f=0;n.tx!==null&&(l=n.tx-n.x,h=n.tz-n.z,f=Bi(l,h));let u=f<.07?0:It(n.sp,.9+f*2.6),d=It(f,u*e),m=u>5.2;f>.001&&(n.x+=l/f*d,n.z+=h/f*d),n.v+=(u-n.v)*(1-Us(-e*9));let b=m?di(l,h):di(J.x-n.x,J.z-n.z);if(n.yaw+=Xl(n.yaw,b)*(1-Us(-e*9)),f>.001){let g=di(l,h)-n.yaw;t=xn(g),i=Np(g)}}else if(n.tx!==null){let l=n.tx-n.x,h=n.tz-n.z,f=Bi(l,h),u=n.sp*e;f<=un(.06,u)?(n.x=n.tx,n.z=n.tz,n.tx=null):(n.x+=l/f*u,n.z+=h/f*u,n.yaw+=Xl(n.yaw,di(l,h))*(1-Us(-e*11))),n.v+=(n.sp-n.v)*(1-Us(-e*9))}else{n.v+=(0-n.v)*(1-Us(-e*10));let l=n.look||(n.act?null:J);l&&!n.lock&&(n.yaw+=Xl(n.yaw,di(l.x-n.x,l.z-n.z))*(1-Us(-e*7)))}n.ph=(n.ph+Id(un(n.v,.01))*e*(n.v>.3?1:0))%1;let s=n.b;n.v>.5?(Ld(s,It(n.v,9.6),t,i,n.ph,{}),n.jk&&n.v<5.2&&(s[C.py]-=.07,s[C.cpitch]+=.14,s[C.AL+1]=un(s[C.AL+1],.55),s[C.AR+1]=un(s[C.AR+1],.55))):Is(s,Yt+n.seed,n.seed,n.gk?.8:n.jk?.75:.12);let r=0,a=0,o=n.act;if(o){n.at+=e;let l=n.at;if(o.k==="strike"){let h=ms();h.set(s),Dd(h,{style:o.style||"laces",foot:-1,pow:o.pow??1,dir:o.dir||0,bx:-.14,bz:.46,h:o.h||.2},l),kl(s,s,h,Fr(l*9)*(1-xs(.62,.85,l))),l>.9&&(n.act=null)}else if(o.k==="cheer")Bd(s,o.how||"jump",l,n.seed);else if(o.k==="dive")Fd(s,{dir:o.dir,high:o.high},l);else if(o.k==="fall"){let h=xs(.02,.3,l);a=(o.back?-1.42:1.42)*h,r=.13*h+(o.up||0)*4*Fr(l/.6)*(1-Fr(l/.6)),s[C.AL]=Ct(s[C.AL],2.3,h),s[C.AR]=Ct(s[C.AR],2,h),s[C.AL+1]=.8,s[C.AR+1]=.8,l<.6&&(s[C.L+2]+=.3*xn(l*22),s[C.R+2]-=.3*xn(l*22))}else if(o.k==="fly"){let h=Fr(l/o.T);n.x=Ct(o.x0,o.x1,h),n.z=Ct(o.z0,o.z1,h),r=.13+o.h*4*h*(1-h),a=-1.45-(1-h)*h*2,n.spin=o.spin*hn*2*h,s[C.AL]=2.6,s[C.AR]=2.4,s[C.AL+1]=1.2,s[C.AR+1]=1.2,s[C.L+2]+=.35*xn(l*20)*(1-h),s[C.R+2]-=.35*xn(l*20)*(1-h)}else if(o.k==="charge")s[C.cpitch]+=.5,s[C.AL]=.9,s[C.AR]=.4,s[C.AL+3]=s[C.AR+3]=1.9,s[C.cyaw]+=.5;else if(o.k==="arms")s[C.AL+1]=1.25+.12*xn(Yt*4+n.seed),s[C.AR+1]=1.25-.12*xn(Yt*4+n.seed),s[C.py]-=.08;else if(o.k==="proud")s[C.AL]=s[C.AR]=.15,s[C.AL+1]=s[C.AR+1]=.75,s[C.AL+3]=s[C.AR+3]=1.7,s[C.L]=.24,s[C.R]=-.24,s[C.py]-=.03,s[C.hpitch]-=.1;else if(o.k==="slide")Nd(s,{foot:1},It(l,.5));else if(o.k==="step")Od(s,l%.42,(l/.42|0)%2?1:-1);else if(o.k==="header"){let h=Fr(l/o.T);r=4*o.h*h*(1-h),s[C.cpitch]+=Ct(-.5,.75,xs(.42,.62,h))*(1-xs(.8,1,h)),s[C.hpitch]+=Ct(-.2,.4,xs(.42,.6,h)),s[C.AL+1]=s[C.AR+1]=1.1,s[C.L+2]-=.22,s[C.R+2]-=.3,h>=1&&(n.act=null)}else if(o.k==="bike"){let h=Fr(l/o.T);r=Ct(0,.95,xs(0,.45,h))*(1-xs(.62,1,h))+.13*xs(.7,1,h),a=-1.62*xs(.05,.5,h),s[C.AL+1]=s[C.AR+1]=1.35;let f=xs(.3,.52,h)*(1-xs(.7,.95,h));s[C.R+1]+=.55*f,s[C.R+2]+=.5*f,s[C.L+1]+=.28,s[C.L+2]+=.25-.3*f}else o.k==="tired"?(s[C.cpitch]+=.45+.08*xn(Yt*9),s[C.hpitch]+=.25,s[C.AL+1]=.5+.2*xn(Yt*9),s[C.AR+1]=.5-.2*xn(Yt*9)):o.k==="call"?(s[C.AR]=2.75+.25*xn(Yt*9+n.seed),s[C.AR+1]=.25):o.k==="stumble"?(Ud(s,l),l>.75&&(n.act=null)):o.k==="oops"&&(s[C.AL]=s[C.AR]=2.2,s[C.AL+1]=s[C.AR+1]=.55,s[C.AL+3]=s[C.AR+3]=2,s[C.hpitch]+=.25)}(!o||o.k!=="fly")&&(n.spin=0),s[C.ry]=r,s[C.rpitch]=a,kl(n.pose,n.pose,s,1-Us(-e*(o&&(o.k==="strike"||o.k==="dive"||o.k==="fly")?45:24))),VM(n,n.pose,n.x,n.z,n.yaw+(n.spin||0)),n.pl.face(0,e);let c=n.pl.mat.userData.u;c.smile.value+=(n.smile-c.smile.value)*It(1,e*6)}var VM=(n,e,t,i,s)=>{n.pl.set(e,t,i,s)};function HM(n){if(J.own){let[t,i,s]=Du(J.own),r=1-Us(-n*28);J.x=Ct(J.x,t,r),J.y=Ct(J.y,i,r),J.z=Ct(J.z,s,r)}else if(J.f){let t=J.f;t.t+=n;let i=Fr(t.t/t.T),s=t.to,r=typeof s=="function"?s():s;J.x=Ct(t.x0,r[0],i)+(t.bend||0)*4*i*(1-i),J.z=Ct(t.z0,r[2],i),J.y=Ct(t.y0,r[1],i)+t.h*4*i*(1-i),i>=1&&(J.f=null,t.then&&t.then())}else J.v&&(J.x+=J.v[0]*n,J.y+=J.v[1]*n,J.z+=J.v[2]*n,J.v[1]-=9.8/ws*n,J.y<gt&&(J.y=gt,J.v[1]=Vn(J.v[1])*.5,J.v[0]*=.7,J.v[2]*=.7));ct.roll(J.x,J.y+gt*(Yl-1),J.z);let e=J.f&&J.f.hot;Ou.push(J.x,J.y,J.z,e?1:J.f?.35:0)}var qn=null;function WM(){let n=or(128,256,o=>{o.fillStyle="#fff";for(let c=0;c<2;c++){o.beginPath();let l=20+c*128;o.moveTo(64,l),o.lineTo(118,l+62),o.lineTo(118,l+96),o.lineTo(64,l+38),o.lineTo(10,l+96),o.lineTo(10,l+62),o.fill()}});n.wrapS=n.wrapT=Ln;let e=(o,c,l)=>{let h=new Ke(new _t(o,c).rotateX(-hn/2),l);return h.rotation.y=hn,h.position.y=.022,h.renderOrder=2,h.visible=!1,Ei.add(h),h},t=(o,c={})=>new Ft({color:o,transparent:!0,depthWrite:!1,fog:!1,...c}),i=e(2.6,8,t("#b6ff2e",{map:n,opacity:.85}));n.repeat.set(1,3);let s=e(2.9,8.4,t("#b6ff2e",{opacity:.22}));s.position.y=.016;let r=new Ke(new ja(2.1,2.45,48).rotateX(-hn/2),t("#ff4a3d",{opacity:.9}));r.position.y=.02,r.visible=!1,r.renderOrder=2,Ei.add(r);let a=Object.keys(Hn).reduce((o,c)=>{let l=new Ke(new ja(.52,.72,36).rotateX(-hn/2),t(Hn[c].c));l.position.y=.024,l.renderOrder=3,l.visible=!1,Ei.add(l);let h=new Ke(new Jn(.62,.62,2.5,28,1,!0),t(Hn[c].c,{opacity:.2,side:Et,blending:$i}));return h.position.y=1.25,l.add(h),o[c]=l,o},{});qn={lane:i,base:s,ring:r,spots:a,arrow:n}}var Ql=()=>{for(let n of[qn.lane,qn.base,qn.ring,...Object.values(qn.spots)])n.visible=!1},qM={head:"max+kofi*.3",skin:"#a36a40",hair:"flat",hairColor:"#17100c",girl:0},jl={space:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.7],[5.3,.4],[8.4,1.6],[-3.1,2.3],[1,4.7],[4.3,4.5],[7.9,4.2]],trap:[[3.6,-5.5],[-3.2,-6.5],[-3.9,-3.2],[1.9,1.5],[5.3,-1.4],[8.4,.6],[-3.1,2.3],[-2.2,8.4],[1.2,5],[-5.4,6.4]],crowd:[[3.4,-5],[-3.6,-6],[-1.5,2.5],[.6,2],[2.1,3.4],[-.3,4.5],[-4.4,11],[-1.7,11.7],[2.7,11.5],[6.8,10.9]],giant:[[4.6,-6.5],[-3.4,-7],[-3.8,-3.6],[6,-3],[5.4,1.6],[8,.4],[-2.9,8.3],[-.4,3.6],[2.8,6.7],[6.2,5.7]],far:[[5,-6.5],[-3.6,-7.5],[-3.9,-3.4],[3.6,.9],[6.6,2.1],[8.6,0],[-4.9,5.5],[-2.6,5.2],[2.5,5.3],[5.3,5.3]],wing:[[-4,-5],[-8,-6],[1.6,-3.6],[-2.9,1.2],[-6.4,2.4],[-9.5,.8],[.5,3.1],[-6.6,7.2],[-3.4,6.2],[-10,6.8]],decoy:[[4.4,-5],[-3.4,-6],[-.9,4.2],[.9,5],[4.6,1.8],[-4,-2.4],[-3.6,8],[.1,9.2],[3.7,8.2],[7.4,7.6]],steal:[[3.2,-1.5],[-3.4,-2],[-.2,3.6],[2.9,5.4],[-3.3,6],[6.2,4.4],[-4.1,10.6],[-1,11.4],[3,11],[7,10.4]],cross:[[2,-20],[-4,-22],[3.6,-8.1],[.2,-9.6],[-3.8,-9.4],[7.2,-8.2],[8.6,-4.6],[-1.9,-3.4],[1.7,-3.9],[-4.2,-5.4]],shut:[[3,-15],[-3,-16],[-3.4,-14],[4,-13.6],[6.4,-12],[8,-13],[-4.6,-6.6],[5.6,-9.4],[4,-6],[6.6,-7]]},Ut={cx:0,m:1,z:0,d:1,step:"space"},le=n=>Ut.cx+Ut.m*n,Ro=n=>un(-7.2,It(15,n)),Bp=(n,e,t=8.6)=>jl[n].forEach(([i,s],r)=>Ai(fe[r],n==="cross"||n==="shut"?i:Ro(le(i)),It($-3.2,e+s),t)),XM=(n,e,t=0)=>fe.filter(i=>i.on).sort((i,s)=>Bi(i.x-n,i.z-e)-Bi(s.x-n,s.z-e))[t],ix=(...n)=>{qn.keep=n},Kl=(n,e,t=0)=>{for(let i of[qn.lane,qn.base])i.position.x=n,i.position.z=e,i.rotation.y=hn+t;ix(qn.lane,qn.base)},hr=(n,e)=>{qn.ring.position.set(n,.02,e),ix(qn.ring)},zo=(n=70)=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},sx=(n,e)=>{ct.dust(n,e,26,"#fff1b8"),Op.emit(0,0,0,26,()=>({x:n,y:1.1,z:e,vx:(Math.random()-.5)*7,vy:Math.random()*5,vz:(Math.random()-.5)*7,g:5,d:1.5,l:.7,s:.16,c:ts(["#ffd23f","#ff7a3d","#fff"])}))};function*Fu(n,e,t){n.jk=!1,n.act={k:"charge"},n.at=0,n.lock=!1,n.tx=e.x,n.tz=e.z-t*.85,n.sp=6.6,yield()=>n.tx===null,pi=.16,fn=1,Lt.shake=.55,Ce.tackle(),Ce.kick(1),zo(),he(e,"fly",{x0:e.x,z0:e.z,x1:e.x+(Ut.m>0?5.4:-4.6),z1:e.z+t*4.2,h:2.8*ws,T:1.05*(1+(ws-1)*.5),spin:2}),sx(e.x,e.z),Tt("BAM!"),yield .1,n.act=null}var Ur={space:{win:{fast:3,pass:2},help:[-2.2,1,6.4],sign(n){Kl(le(-2.2),n+6.9)},play:{*fast(n,e){yield*vs(n,le(-2.3),e+.9),$e={k:"run",a:n},Ce.skill(),Bn("skill"),n.smile=1,ve(n,le(-2.2),e+8.2,n.gold?11.6:10.4),n.hot=!0,ve(fe[6],le(-2.9),e+5.5,5.6),ve(fe[8],le(1.4),e+8,6.4);let t=Yt;yield()=>n.z>e+2.6||Yt-t>1.5,ve(fe[7],le(-.7),e+5.9,8.2),yield()=>n.z>e+4.6||Yt-t>2,he(fe[7],"slide"),Ce.tackle(),ct.dust(fe[7].x,fe[7].z,14),he(fe[6],"stumble"),yield()=>n.tx===null,n.hot=!1,he(fe[6],"fall"),Ce.win()},*pass(n,e){yield*vs(n,le(-.8),e-.2),ve(K,le(-2.3),e+8,9.6),K.hot=!0,$e={k:"run",a:K},yield*Ui(n,"pass"),yield xt(null,()=>[K.x,gt,K.z+.7],1.05,0,{hot:!0}),K.hot=!1,An(K),he(fe[6],"fall"),Ce.win()}}},crowd:{win:{trick:3,pass:2},help:[.1,1.4,6.1],sign(n){hr(le(.2),n+3.2)},play:{*pass(n,e){yield*vs(n,le(-1.5),e-.2),ve(K,le(.4),e+7.8,9),$e={k:"high",z:e+4.6},Ai(fe[2],le(-1.8),e+1.3,4),Ai(fe[3],le(-.2),e+1,4),yield .3,yield*Ui(n,"curl",.2),Bn("cross");let t=xt(null,()=>[K.x-.1,gt,K.z+.7],1.15,3,{hot:!0,bend:-.5});yield .5;for(let i=2;i<6;i++)he(fe[i],"oops");n.lock=!1,Ai(fe[7],le(-.6),e+10.4,4),yield t,An(K),Ce.win(),n.smile=1,he(n,"cheer",{how:"pump"})},*trick(n,e){yield*vs(n,le(-1.2),e+.4),$e={k:"high",z:e+3.8,low:1},Ce.skill(),Bn("skill"),n.smile=1;let t=[[-.4,1.5,2],[1.5,2.7,3],[.9,4.1,4],[-1.1,5,5],[-.2,7.4,0]];for(let[i,s,r]of t)ve(n,le(i),e+s,n.gold?8.6:7.4),yield()=>n.tx===null,r&&(he(fe[r],r%2?"fall":"stumble",{back:r===3}),Ce.pass(),ct.dust(fe[r].x,fe[r].z,9));he(fe[4],"fall"),Ce.win(),Tt("OL\xC9!")}}},giant:{win:{trick:3,strong:2},help:[-.4,1.6,5.6],sign(n){hr(le(-.4),n+3.6)},play:{*strong(n,e){let t=fe[7];yield*vs(n,le(-.7),e+.6),$e={k:"low",z:e},Ai(fe[8],le(3.4),e+6.4,4),yield*Fu(n,t,1),he(fe[8],"oops"),ve(n,le(-.4),e+6.4,6),yield 1,ct.dust(t.x,t.z,20),Lt.shake=.25,Ce.tackle(),yield()=>n.tx===null,n.smile=1},*trick(n,e){let t=fe[7];yield*vs(n,le(-.6),e+.9),$e={k:"low",z:e},he(n,"step"),yield .8,n.act=null,pi=.3,Ce.skill();let i=xt(null,[t.x,gt,e+6],.62,0,{hot:!0});he(t,"oops"),ve(n,le(1.2),e+3.8,9),yield()=>n.tx===null,Tt("NUTMEG!"),ve(n,le(-.4),e+5.6,9),yield i,he(t,"fall",{back:!0,up:.3}),Lt.shake=.3,Ce.tackle(),ct.dust(t.x,t.z,24),yield()=>n.tx===null,An(n),ve(n,le(-.4),e+6.6,6),yield()=>n.tx===null,n.smile=1}}},far:{win:{shot:3},help:[-.1,1,6.4],sign(n){Kl(le(-.1),n+5.6)},play:{*shot(n,e){yield*vs(n,le(-.3),e+1),$e={k:"behind",a:n},Ai(fe[7],le(-1.5),e+5,5),Ai(fe[8],le(1.6),e+5,5),yield .42,n.yaw=0,yield*Ui(n,"laces",0),Bn("shot"),Lt.shake=.3,he(fe[7],"slide");let t=xt(null,[1.3,1.5,$-.9],.62,.4,{hot:!0});yield .3,he(Ye,"dive",{dir:Ye.x<1.3?-.9:.9,high:.7}),Ye.tx=1.1,Ye.tz=$-.6,Ye.sp=4,yield t,Po(),Lt.shake=.3,Bn("save"),n.lock=!1,ve(K,-.2,$-9.5,8.5),yield xt(null,()=>[K.x,gt,K.z+.7],.95,1.9),An(K),yield .2,Ye.act=null}}},wing:{win:{trick:3,fast:2},help:[2.6,1,5],cx:6.6,flat:1,sign(n){Kl(le(2.6),n+6.2)},play:{*fast(n,e){yield*vs(n,le(1.4),e+.6),$e={k:"run",a:n},Ce.skill(),n.hot=!0,n.smile=1,ve(fe[6],le(2),e+3.4,7),ve(n,le(3.4),$-4.8,10.8),yield()=>n.z>e+2.6,he(fe[6],"slide"),ct.dust(fe[6].x,fe[6].z,12),Ce.tackle(),Bp("cross",$),he(fe[6],"fall"),yield()=>n.tx===null,n.hot=!1},*trick(n,e){yield*vs(n,le(.6),e+1),$e={k:"low",z:e},he(n,"step"),yield 1.05,n.act=null,ve(n,le(-.7),e+2.2,7),he(fe[6],"stumble"),yield()=>n.tx===null,Ce.skill(),Tt("BYE BYE!"),ve(n,le(2.4),e+4.4,8.6),he(fe[6],"fall"),yield()=>n.tx===null,$e={k:"run",a:n},Bp("cross",$),he(fe[6],"fall"),ve(n,le(3.4),$-4.8,9.6),yield()=>n.tx===null}}},decoy:{win:{fake:3,strong:2},help:[.1,2.4,4.6],sign(n){hr(le(0),n+4.6)},play:{*fake(n,e){n.jk=!1,n.lock=!1,$e={k:"high",z:e+4},he(n,"call"),Bn("skill"),yield .2,n.act=null,ve(n,le(6.4),e+4.4,9),yield .25;for(let[t,i]of[[fe[2],.8],[fe[3],1.7]])ve(t,le(6.4)-Ut.m*i,e+4.6-i*.5,7.6);Tt("LOOK HERE!"),yield .7,yield*Wb(e+6),he(fe[2],"oops"),he(fe[3],"oops"),n.smile=1,he(n,"cheer",{how:"jump"})},*strong(n,e){n.lock=!1,$e={k:"low",z:e+1},ve(n,le(-.2),e+3.5,8),yield()=>n.tx===null,Lt.shake=.45,Ce.tackle(),zo(),sx(n.x,n.z+.4),Tt("BUMP!"),he(fe[2],"fly",{x0:fe[2].x,z0:fe[2].z,x1:le(-4),z1:e+6,h:1.5*ws,T:.8,spin:1}),he(fe[3],"fly",{x0:fe[3].x,z0:fe[3].z,x1:le(4.4),z1:e+6.6,h:1.5*ws,T:.8,spin:-1}),he(n,"proud"),yield .3,yield*Wb(e+6.2)}}},trap:{win:{fake:3,pass:2},help:[4.6,1,6],sign(n){hr(le(-2.2),n+8.2)},play:{*fake(n,e){n.lock=!1,$e={k:"high",z:e+4},he(n,"call"),yield .2,n.act=null,ve(n,le(-6),e+6.4,9),yield .3,ve(fe[7],le(-5.4),e+7.6,7),ve(fe[9],le(-6.4),e+7.2,6),Tt("LOOK HERE!"),yield .55,K.hot=!0,ve(K,le(-1.6),e+8,10),yield*Ui(pt,"pass"),yield xt(null,()=>[K.x,gt,K.z+.7],.95,0,{hot:!0}),K.hot=!1,An(K),he(fe[7],"oops"),Ce.win()},*pass(n,e){yield*vs(n,le(-.8),e-.3),ve(K,le(5.2),e+6.6,9),$e={k:"high",z:e+3.6},yield .3,yield*Ui(n,"curl",-.4),Bn("cross"),yield xt(null,()=>[K.x-.1,gt,K.z+.7],1.15,2.6,{hot:!0}),An(K),he(fe[7],"oops"),he(fe[8],"stumble"),Ce.win()}}},steal:{win:{fast:3,strong:2},help:[-.2,2.4,3.6],theirs:2,sign(n){hr(le(-.2),n+3.6)},play:{*fast(n,e){n.lock=!1,$e={k:"low",z:e+.4};let t=fe[2];n.hot=!0,ve(n,t.x-.2,t.z-1.9,11),yield()=>n.tx===null,n.hot=!1,he(n,"slide"),Ce.tackle(),Lt.shake=.3,ct.dust(t.x,t.z,18),yield .16,xt(null,[le(.8),gt,e+1.2],.4),he(t,"fall"),Tt("MINE!"),yield .55,n.act=null,ve(n,le(.8),e+1.1,6),yield()=>n.tx===null,An(n),Ce.win()},*strong(n,e){n.lock=!1,$e={k:"low",z:e+.4};let t=fe[2];J.own=null,yield*Fu(n,t,1),J.own=n,pt=n,yield .5,n.smile=1,Ce.win()}}}},jM={head:[[.7,1.62,-4.7],"header"],flip:[[-.2,1.42,-5.6],"bike"],shot:[[-1.2,.62,-8.4],"volley"]};for(let n of["cross","corner"])Ur[n]={win:{flip:3,head:2,shot:2},abs:1,help:[.4,2.6,-5],sign(){hr(.2,$-5)},play:{head:Ip,flip:Ip,shot:Ip}};function*Ip(n,e,t){let[[i,s,r],a]=jM[t],o=pt,c=1.55,l=$+r;n.lock=!1,ve(n,i-.1,l-(t==="flip"?-.3:.35),6.5),$e={k:"meet"},o.lock=!0,o.yaw=di(i-o.x,l-o.z),yield*Ui(o,"curl",.3),Bn("cross");let h=xt(null,[i,s,l],c,2.3,{hot:!0}),f=J.f,u=!1;ns("meet"),Hl=null;let d=a==="header"?.34:a==="bike"?.46:.24;for(_s={x:i,y:s,z:l,u:0},He("#tap").hidden=!1,He("#tell").textContent=Pp.meet,He("#tell").hidden=!1;J.f===f;){let v=f.T-f.t;_s.u=f.t/f.T,fn=v<.75?Ct(.24,.42,Oe.k):1,!u&&v<=d&&(u=!0,n.lock=!0,n.yaw=a==="bike"?hn:0,he(n,a==="volley"?"strike":a,a==="header"?{T:.7,h:.5*It(ws,1.6)}:a==="bike"?{T:.95}:{style:"volley"})),Hl===null&&Jl&&(Hl=v),yield .001}Jl=!1,_s=null,He("#tap").hidden=He("#tell").hidden=!0,fn=1,Lt.shake=.25,Ce.kick(1);let m=Hl===null?9:Hl,b=m<.13?2:m<.34?1:0,g=Math.random()<.5?-1:1;if(Oi=n,!b)return xt(null,[g*2.6,4.2,$+3],.6,.4,{hot:!0}),Tt(m>8?"TAP!":"TOO EARLY!","bad"),yield .5,he(n,"oops"),Po(),yield .5,!1;b===2&&(Bs=!0,Tt("PERFECT!"));let p=[g*(b===2?2.1:1.35),t==="head"?.5:1.5];return yield*Vp(p,{T:.42,sure:b===2})}function*Ui(n,e,t){n.lock=!0,t!==void 0&&e!=="laces"&&(n.yaw=t),he(n,"strike",{style:e,pow:e==="pass"?.5:.9,h:.2}),yield e==="pass"?.16:.24,Ce.kick(e==="pass"?.4:.9),n.lock=!1}var An=n=>{J.own=n,J.f=J.v=null,pt=n,n.lock=!1},Po=()=>{Ce.save?Ce.save():Ce.ooh()};function*Wb(n){let e=pt;ve(K,le(.3),n,7),e.lock=!0,e.yaw=di(K.x-e.x,K.z-e.z),yield*Ui(e,"pass"),yield xt(null,()=>[K.x,gt,K.z+.7],.7,0,{hot:!0}),An(K),Ce.win(),yield()=>K.tx===null}function*vs(n,e,t){Ql();let i=pt;if(i===n){ve(n,e,t,7),yield()=>n.tx===null;return}i.lock=!0,i.yaw=di(e-i.x,t-i.z),ve(n,e,t,7),he(i,"strike",{style:"pass",pow:.5}),yield .16,Ce.pass(),yield xt(null,()=>{let s=Du(n);return[s[0],gt,s[2]]},.42),i.lock=!1,J.own=n,pt=n,yield()=>n.tx===null}var Lo={"d-run":{win:{fast:3,strong:2},who:0,sign(n){Kl(le(0),n-5.6,hn)},play:{*fast(n,e){let t=fe[0];n.lock=!1,$e={k:"run",a:n,back:1},n.hot=!0,ve(t,le(0),e-6,6.2),ve(n,le(.7),e-5,11.5),yield()=>n.tx===null,he(n,"slide"),Ce.tackle(),Lt.shake=.35,ct.dust(t.x,t.z,20),n.hot=!1,yield .12,he(t,"fall"),Tt("GOT IT!"),yield*So(n)},*strong(n,e){let t=fe[0];$e={k:"low",z:e-3.4},ve(t,le(0),e-2.6,5),n.lock=!1,ve(n,le(0),e-5,7),yield()=>t.tx===null,yield*Fu(n,t,1),yield .4,yield*So(n)}}},"d-tank":{win:{trick:3,strong:2},who:7,sign(n){hr(le(0),n)},play:{*strong(n,e){let t=fe[7];$e={k:"low",z:e-3.4},ve(t,le(0),e-1.6,4),yield*Fu(n,t,1),yield .5,yield*So(n)},*trick(n,e){let t=fe[7];n.lock=!1,$e={k:"low",z:e-3},ve(n,le(.4),e-1.7,8),yield()=>n.tx===null,pi=.35,Ce.skill(),xt(null,[le(1.4),gt,e-1.9],.28),ve(n,le(1.5),e-2.2,7),Tt("THANK YOU!"),yield .3,he(t,"oops"),yield .35,he(t,"fall"),Lt.shake=.3,Ce.tackle(),ct.dust(t.x,t.z,20),yield*So(n)}}},"d-cross":{win:{head:3,fast:2},who:1,box:1,sign(n){hr(.2,-$+5.2)},play:{*head(n){let e=fe[1],t=[.2,1.9,-$+5.2];$e={k:"box"},n.lock=!1,ve(n,.2,-$+4.9,7),ve(fe[0],.5,-$+6.2,5),e.lock=!0,e.yaw=-1.6,yield*Ui(e,"curl");let i=xt(null,t,1.35,2.2,{hot:!0});yield .9,n.lock=!0,n.yaw=0,he(n,"header",{T:.8,h:.75*It(ws,1.6)}),fn=.5,yield i,fn=1,Ce.kick(1),Lt.shake=.3,Tt("BOING!"),he(fe[0],"stumble"),ve(K,-.5,-6,9),yield xt(null,()=>[K.x,gt,K.z+.7],1.3,3,{hot:!0}),An(K),Ce.win()},*fast(n){let e=fe[1];$e={k:"box"},n.lock=!1,n.hot=!0,e.lock=!0,e.yaw=-1.6,ve(n,3.4,-$+5.4,10.5),yield*Ui(e,"curl"),xt(null,[3.4,.7,-$+5.4],.75,.8),yield .75,n.hot=!1,Ce.kick(.9),he(n,"strike",{style:"laces"}),ve(K,-.5,-6,9),yield xt(null,()=>[K.x,gt,K.z+.7],1.2,2.6,{hot:!0}),An(K),Ce.win()}}},"d-pass":{win:{pass:3,fast:2},who:2,sign(n){Kl(le(1.6),n-3.6,hn-.5*Ut.m)},play:{*pass(n,e){yield*qb(n,e,8)},*fast(n,e){n.hot=!0,yield*qb(n,e,11),n.hot=!1}}},"d-dance":{win:{trick:3,fast:2},who:0,sign(n){hr(le(0),n)},play:{*trick(n,e){let t=fe[0];n.lock=!1,$e={k:"low",z:e-3.2},ve(n,le(-.2),e-1.7,7),yield()=>n.tx===null,he(t,"step"),he(n,"step"),yield .95,t.act=null,n.act=null,pi=.35,Ce.skill(),xt(null,[le(-1.3),gt,e-2],.25),ve(n,le(-1.3),e-2.3,7),yield .3,he(t,"fall"),Tt("MY DANCE!"),yield*So(n)},*fast(n,e){let t=fe[0];n.lock=!1,n.hot=!0,$e={k:"low",z:e-3.2},ve(n,le(.2),e-1,11),he(t,"step"),yield()=>n.tx===null,n.hot=!1,he(n,"poke"),he(n,"slide"),Ce.tackle(),Lt.shake=.3,yield .12,he(t,"fall"),Tt("GOT IT!"),yield*So(n)}}}};function*qb(n,e,t){let i=fe[2],s=fe[0];n.lock=!1,$e={k:"low",z:e-4},ve(n,le(1.9),e-3.6,t),i.lock=!0,i.yaw=di(s.x-i.x,s.z-i.z),yield .15,yield*Ui(i,"pass"),yield xt(null,()=>[n.x,gt,n.z-.3],.55),Ce.pass(),Tt("I KNEW IT!"),he(s,"oops"),he(i,"oops"),An(n),yield .5,Ce.win()}function*So(n){yield .25,n.act=null,J.own=null,xt(null,()=>[n.x+.2,gt,n.z+.6],.35),yield .35,An(n),n.smile=1,Ce.win(),yield .3}function*KM(n,e,t){let i=Ut.d,s=!fe.includes(pt),r=i>0?XM(le(0),t+3):pt;if(n.lock=!1,i>0&&s&&!Ur[Ut.step].abs&&(yield*vs(n,le(-.9),t+.4)),$e={k:"oops",a:n},e==="fast"?(n.smile=1,ve(n,i>0?r.x:le(5),i>0?r.z-1:t-6,10.5),yield()=>n.tx===null,i>0?(Lt.shake=.35,Ce.tackle(),ct.dust(n.x,n.z,16),he(n,"fall",{back:!0,up:.5}),J.own=null,J.v=[-2,3.5,-1.5]):he(n,"stumble")):e==="pass"?(n.yaw=i>0?0:hn,i>0&&(yield*Ui(n,"pass"),yield xt(null,()=>[r.x,gt,r.z-.6],.45),J.own=r),he(n,"oops")):e==="strong"?(n.act={k:"tired"},n.at=0,n.tx=i>0?le(-1.4):le(1.6),n.tz=t+(i>0?2.6:-2),n.sp=2.4,yield .8,i>0?(ve(r,n.x+.3,n.z+.9,7),yield()=>r.tx===null,Ce.tackle(),J.own=r):he(n,"fall")):e==="shot"?(n.lock=!0,n.yaw=0,he(n,"strike",{style:"laces"}),yield .24,Ce.kick(1),i>0&&J.own===n?xt(null,[5,17,$+22],1.5,2,{hot:!0}):n.spin=0,yield .35,he(n,"oops")):e==="trick"?(he(n,"step"),yield .9,he(n,"fall"),Ce.tackle(),ct.dust(n.x,n.z,12),J.own===n&&(J.own=null,J.v=[1.5,1,2])):e==="head"?(ve(n,n.x,n.z+i*1.6,7),yield .22,he(n,"header",{T:.6,h:.5}),yield .55,he(n,"fall"),ct.dust(n.x,n.z,16),Ce.tackle(),J.own===n&&(J.own=null,J.v=[-1,1.5,1])):e==="flip"?(n.lock=!0,he(n,"bike",{T:.95}),yield .7,Lt.shake=.35,Ce.tackle(),ct.dust(n.x,n.z,20),J.own===n&&(J.own=null,J.v=[0,2,-2])):(he(n,"call"),yield .5,n.act=null,ve(n,le(6),t+i*3,8),yield .5,he(n,"oops")),i<0&&pt.on&&fe.includes(pt)){let a=pt;J.own=a,ve(a,le(-1.6),t-5,8),yield .7,he(a,"cheer",{how:"pump"})}else r&&r.on&&J.own===r&&he(r,"cheer",{how:"pump"});yield .75}var fa=null,Dn=!1,si=[],Jl=!1,Hl=null,_s=null,Os=0,Wp=!1;var Gs=n=>Ur[n]||Lo[n],zp={space:["fast","nico"],crowd:["pass","emi"],giant:["strong","tara"],far:["shot","ivy"]},fr=n=>Ne.own[n]||0;function YM(){let n=new Set,e=t=>{let i=Hb(t).filter(a=>!n.has(a.id)),s=i.filter(a=>fr(a.id)),r=s.length&&Math.random()<.7?ts(s):ts(i.length?i:Hb(t));return n.add(r.id),r.id};si=Oe.steps.map(t=>{let i=Gs(t);if(!i)return{step:t};if(Dn)return{step:t,need:zp[t][0],c:[{k:zp[t][0],id:zp[t][1]}]};let s=Object.keys(i.win).find(h=>i.win[h]===3),r=Object.keys(i.win).filter(h=>h!==s),a=Iu(Object.keys(Hn).filter(h=>!i.win[h]&&(Oe.n>9||!Oe.n||"fast pass strong shot trick".includes(h)))),o=Oe.n&&Oe.n<8,c=o&&t==="crowd"?"pass":o&&t==="giant"?"strong":s,l=[c];for(!o&&Math.random()<.6&&r.length&&l.push(ts(r));l.length<3;)l.push(a.pop());return{step:t,need:c,c:Iu(l).map(h=>({k:h,id:e(h)}))}})}function rx(){for(let e of ii)Ei.remove(e.pl.group),e.pl.mat.dispose(),Wn.splice(Wn.indexOf(e),1);YM(),ii=[],si.forEach(e=>(e.c||[]).forEach(t=>ii.push(t.m=Xb(t.id,t.k,ii.length))));let n=new Set(ii.map(e=>e.id));for(let e of Iu(ko)){if(ii.length>=9)break;n.has(e.id)||(n.add(e.id),ii.push(Xb(e.id,Bu(e),ii.length)))}ct.players=Wn}var JM=[2,3,4,5,6,7,8,9,11,12];function Xb(n,e,t){let i=Tu(n),s=OM(i),r=Eo(s,{...zu,boots:s.boots},JM[t],i.name,e==="strong"?1.1:1);return r.k=e,r.id=n,r.on=!1,r.gold=fr(n)>1,r}var jb=-1,Nu=-1;function $M(){Nu!=="room"&&(Nu="room",cn&&cn.dispose(),To??(To=Ei.environment),cn=Bb(Ei,{r:ct.r,q:ct.lv}),ct.key=cn.key,Ei.environmentIntensity=.75,ct.r.toneMappingExposure=1.25,document.body.classList.remove("wait"),ct.size())}var To=null;function ZM(){let n=lr[Oe.w],e=Oe.tw.has("big"),t=Oe.tw.has("moon")&&Oe.w!==9?5:n.place;if(Nu!==t){Nu=t,cn&&cn.dispose();let a=bu[t];To??(To=Ei.environment),Ei.environment=To,cn=cb(Ei,t,{colors:[zu.a,zu.b],glow:QM,r:ct.r,q:ct.lv,env:To,cam:Ns}),ct.key=cn.key;let o=cn,c=()=>{cn===o&&document.body.classList.remove("wait")};document.body.classList.add("wait"),cn.ready.then(c,c),Ei.environmentIntensity=a.env,ct.r.toneMappingExposure=(a.ex||1)*1.03,ct.size()}let i=Oe.w+(e?.5:0)+(Oe.boss?.25:0);if(jb===i)return;jb=i;for(let a of[...fe,Ye].filter(Boolean))Ei.remove(a.pl.group),a.pl.mat.dispose(),Wn.splice(Wn.indexOf(a),1);fe=Array.from({length:10},(a,o)=>{let c=fp(Oe.w+1,o);return o===7?Eo(qM,{...n.kit,boots:"#111"},5,"Tank",e?1.72:1.5):Eo(c.look,{...n.kit,boots:"#f4f7fb"},o+2,c.name,e?1.3:1)});let s=fp(Oe.w+3,7),r=Oe.gk;Ye=Eo(s.look,{a:"#b6ff2e",b:"#1b2250",shorts:"#1b2250",socks:"#b6ff2e",style:"plain",boots:"#fff",...Oe.boss?{a:"#e0246f",socks:"#e0246f"}:{}},1,Oe.boss?Oe.boss.name.split(" ").pop():s.name,r.size||(e?1.25:1)),Ye.gk=!0,ct.players=Wn}var QM=or(128,128,n=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}),Kb=[[-4.6,-5],[3.6,-6.4],[.4,-8.5],[6.8,-3],[8.4,1.4],[-3.8,-9.5],[9.5,-6],[-1.6,-12],[5,-11]],Yb={space:[[-3.3,-1.5],[2.1,-.7],[4.3,-2.2]],wing:[[-2.6,-1.6],[-4.4,1.2],[-1,-3]],decoy:[[-3.2,-1.4],[2.4,1.2],[4.6,-1.4]],steal:[[-3.4,.4],[2.4,-.3],[4.4,1.2]],cross:[[-2.7,-9.4],[.9,-10.6],[4.6,-10]]};function Dp(n,e){let t=Gs(n.step),i=Ut.d,s=0,r=(n.c||[]).map(c=>c.m),a=i<0?(t.box?[[-2.6,-$+4.6],[1.9,-$+3.6],[4.6,-$+7]]:n.step==="d-run"?[[-3.1,e+2.4],[2.6,e-4.6],[4.6,e-.6]]:[[-3,e-3.4],[2.2,e-4.6],[4.8,e-2.6]]).map(([c,l])=>t.box?[c,l]:[le(c),l]):(Yb[n.step==="corner"?"cross":n.step]||Yb.space).map(([c,l])=>t.abs?[c,$+l]:[Ro(le(c)),e+l]),o=Dn?[0]:[0,1,2];r.forEach((c,l)=>{let[h,f]=a[o[l]];(c!==pt||t.theirs!==void 0||i<0)&&(Ai(c,h,f,i<0?8.4:7),c.spot=[h,f])});for(let c of[...ii,K])if(!r.includes(c)&&c!==pt){if(c===K&&i>0&&!t.abs){let f=n.step==="decoy"?[le(0),e+4.6]:[le(.9),e-2.8];ve(K,f[0],f[1],8);continue}let[l,h]=Kb[s++%Kb.length];i>0?ve(c,t.abs?l*.8:Ro(le(l)),(t.abs?$-14:e)+h*.9,7):Ai(c,Ro(l),un(-$+4,(t.box?-$+10:e)-h*.2-8+s*1.6),7)}}function eS(){let n=si.filter(s=>Ur[s.step]&&!Ur[s.step].abs),e=si.filter(s=>Lo[s.step]),t=Dn?[-12.4,-3.8,4.9,13.8]:[[],[5],[-3,8.4],[-9,1.4,11.6]][n.length],i=[[],[-9.5],[-3,-12]][e.length];n.forEach((s,r)=>{s.z=t[r],s.step==="wing"&&(s.z=8.5),s.step==="far"&&(s.z=13.8),s.step==="steal"&&(s.z=si[1]&&si[1].step==="chip"?-4:It(t[r],1))}),e.forEach((s,r)=>{s.z=Lo[s.step].box?-$+9:i[r]})}function Jb(n){let e=Gs(n.step);Ut={cx:e.cx||0,m:e.flat||e.abs||Dn?1:Oe.mir?-1:1,z:n.z,d:Lo[n.step]?-1:1,step:n.step},e.abs&&(Ut.cx=0,n.z=Ut.z=$-10)}function Fp(n){let e=Lo[n.step],t=n.z,i=a=>fe[a],s=(a,o,c,l=8)=>Ai(i(a),o,c,l),r=i(e.who);return[[4.4,-3],[4.4,-3],[-3.8,4],[1.2,7],[5.2,5.4],[8.4,7],[-4,16],[-1,17],[3,16.6],[7,16]].forEach(([a,o],c)=>s(c,Ro(le(a)),t+o)),e.box?(s(1,10.4,-$+6),s(0,1.1,-$+8.4),s(2,-3.6,-$+9.4),s(3,3.2,-$+11)):e.who===7?(s(7,le(0),t,7.5),s(0,le(-4),t-1.4)):n.step==="d-pass"?(s(2,le(0),t),s(0,le(3.2),t-7.4),s(1,le(-4.2),t-3)):s(0,le(0),t),pt=r,r}function*tS(){Zl=0,Or=3,Bs=!1,da=[],is=[],Oi=null,Ql(),ws=Oe.tw.has("moon")?1.9:1,Yl=Oe.tw.has("ball")?2.7:1,tx.scale.setScalar(Yl),Os=0,Qi=Oe.boss?{n:0,of:3}:null,Vu();for(let t of Wn)t.on=!0;ln.on=!1,eS(),Tn(Ye,0,$-.7,hn);let n=si[0],e=Gs(n.step);if(e){Jb(n);let t=Ut.d<0?6:-6;Ut.d<0?(Fp(n),fe.forEach((i,s)=>{i.x=i.tx,i.z=i.tz+(Lo[n.step].box?3:6),i.yaw=hn,i.act=null})):jl[n.step==="corner"?"cross":n.step].forEach(([i,s],r)=>{Tn(fe[r],Ur[n.step].abs?i:Ro(le(i)),It($-3,n.z+(Ur[n.step].abs?10:0)+s+(Ur[n.step].abs?-1:3.4)),hn)});for(let i of ii)Tn(i,0,n.z+t,Ut.d<0?hn:0);Tn(K,le(-.6),n.z+t,0),Ut.d>0&&(pt=K,n.step==="corner"?Tn(K,$b-.4,$-.4,-1.9):e.theirs!==void 0&&(pt=fe[e.theirs])),Dp(n,n.z);for(let i of ii)i.tx!==null&&(i.x=i.tx,i.z=i.tz-(Ut.d>0?5:-4));J.own=pt}else{for(let t of ii)Tn(t,ts([-1,1])*(4+Math.random()*5),$-19-Math.random()*6,0);fe.forEach((t,i)=>Tn(t,jl.shut[i][0],$+jl.shut[i][1],hn)),Tn(K,0,$-12,0),pt=K,J.own=K,Ut={cx:0,m:1,z:$-12,d:1,step:"space"}}J.f=J.v=null,[J.x,J.y,J.z]=Du(J.own),$e={k:"tv"},Lt.snap=!0,aa("hot"),Bn("kick"),Ce.whistle&&Ce.whistle(),Gp();for(let t=0;t<si.length;t++){let i=si[t],s=Gs(i.step);if(ur=i,s){Jb(i);let r=i.z;if(Ut.d<0){if(!fe.includes(J.own)){Fp(i);let c=pt;J.own&&(c.x=c.x),xt(null,()=>[c.x,gt,c.z],.5,.6),yield()=>!J.f}let o=Fp(i);J.own=o}else Bp(i.step==="corner"?"cross":i.step,s.abs?$:r),s.theirs!==void 0&&(pt=fe[s.theirs],J.own!==pt&&(t&&xt(null,()=>[pt.x,gt,pt.z],.6,.8),yield()=>!J.f,J.own=pt));if(s.sign(r),Dp(i,r),$e={k:s.abs?"cross":s.box?"box":"way",z:r},Ut.d>0&&!s.abs&&s.theirs===void 0){let o=pt;ve(o,le(-.4),r-.2,Bi(o.x-le(-.4),o.z-r)>11?9.4:6.4),yield()=>o.tx===null}if(i.step==="corner"&&pt!==K||i.step==="corner"&&t){let o=pt;J.own=null,yield xt(null,[13,.4,$+1],.8,1),Tt("CORNER!"),yield .3,Tn(K,$b-.4,$-.4,-1.9),An(K),[J.x,J.y,J.z]=Du(K),Dp(i,r),Lt.snap=!0}let a=Yt;yield()=>Yt-a>1.9||Yt-a>.4&&[...fe.slice(2),...i.c.map(o=>o.m)].every(o=>o.tx===null||Bi(o.tx-o.x,o.tz-o.z)<.4),yield .1;for(let o of i.c)he(o.m,"call");yield*nS(i,r,t)}else if(i.step==="save")yield*cS(t);else{let r=!si.slice(t+1).some(a=>a.step!=="save");if(yield*lS[i.step](t,r),st==="lost")return}if(st==="lost")return}yield*hS()}var $b=17,Qi=null;function*oa(){return Or--,Zl++,Vu(!0),zo(120),Or<0?(st="lost",xx(),!0):!1}function*nS(n,e,t){let i=Gs(n.step),s=[...n.c],r=iS(),a=is.length;for(;;){rS(n,s,e),yield()=>fa;let o=fa;fa=null,qp(s);for(let l of n.c)l!==o&&(l.m.act=null);o.m.act=null;let c=i.win[o.k];if(c){if(da.push(o),(c===3||o.m.gold)&&(Bs=!0),Ne.seen[n.step]=(Ne.seen[n.step]||0)+1,Gp(),o.m.smile=1,Ce.skill(),(yield*i.play[o.k](o.m,e,o.k))===!1){if(yield*oa())return;yield .4,da.pop(),Gp(),yield*Zb(a,r);continue}yield .15;return}if(yield*oa())return;yield*KM(o.m,o.k,e),Ce.ooh(),Tt("OOPS!","bad"),ns("oops"),yield .6,yield*Zb(a,r),s=s.filter(l=>l!==o)}}var ax=["jk","x","z","yaw","v","tx","tz","sp","act","at","on","lock","look","smile"],iS=()=>({a:Wn.map(n=>[n,ax.map(e=>e==="act"&&n.act?{...n.act}:n[e])]),b:{...J},c:pt});function*Zb(n,e){document.body.classList.add("rew"),Ce.skill();let t=is.length;st="rewind";for(let i=t-1;i>n;i-=4)ox(is[i]),yield .001;for(let[i,s]of e.a)ax.forEach((r,a)=>i[r]=r==="act"&&s[a]?{...s[a]}:s[a]);Object.assign(J,{f:null,v:null},e.b),pt=e.c,is.length=n,st="play",document.body.classList.remove("rew"),$e={k:Gs(ur.step)&&Gs(ur.step).abs?"cross":"way",z:ur.z}}function sS(n){Lp+=n,!(Lp<1/45)&&(Lp=0,is.push({b:[J.x,J.y,J.z],a:Wn.map(e=>e.on?{x:e.x,z:e.z,y:e.yaw+(e.spin||0),p:e.pose.slice(),s:e.smile}:null)}))}function ox(n,e,t=0){Wn.forEach((r,a)=>{let o=n.a[a];if(r.pl.group.visible=!!o,!o)return;let c=e&&e.a[a];if(c){let l=r.b;kl(l,o.p,c.p,t),r.pl.set(l,Ct(o.x,c.x,t),Ct(o.z,c.z,t),o.y+Xl(o.y,c.y)*t)}else r.pl.set(o.p,o.x,o.z,o.y)});let i=n.b,s=e?e.b:i;if([J.x,J.y,J.z]=[0,1,2].map(r=>Ct(i[r],s[r],t)),zn&&zn.sh===1&&st==="replay")for(let r of fe)r.pl.group.visible=!1;ct.roll(J.x,J.y+gt*(Yl-1),J.z),Ou.push(J.x,J.y,J.z,e?.5:0)}function rS(n,e,t){let i=Gs(n.step);fn=0,pi=It(pi,.35),es={t:0,z:t,left:e},$e={k:i.abs?"cross":i.box?"box":"way",z:t,near:!0},fa=null,He("#pop").className=He("#intro").className="";for(let c of qn.keep||[])c.visible=!0;Ce.freeze?Ce.freeze():Ub(3),aa("menu"),document.body.classList.add("still"),ns(Dn?"t_"+n.need:n.step),Oe.tw.has("clock")&&!Os&&(Os=20);let s=He("#tray"),r=Dn||(Ne.seen[n.step]||0)<2||e.length<3,a=Oe.tw.has("memo")&&!r;He("#ask").innerHTML=Dn?`${kp[n.step]}<small style="--c:${Hn[n.need].c}">${Ao(n.need)}Give it to the ${Hn[n.need].n.toUpperCase()} one!</small>`:kp[n.step],s.innerHTML=`<div class="${a?"memo":""}">${n.c.map((c,l)=>{let h=Tu(c.id),f=Hn[c.k],u=!e.includes(c);return`<button data-pick="${l}" ${u?"disabled":""} class="${r&&c.k===n.need?"tip":""} ${fr(c.id)?"mine":""}" style="--c:${f.c};--i:${f.i};--d:${l*70}ms"><img src="${Gu(c.id)}" alt=""><span>${Ao(c.k)}<b>${f.n}</b></span>${a?"<u>?</u>":""}<small>${h.name}${fr(c.id)>1?" \u2605":""}</small></button>`}).join("")}${Dn?aS:""}</div>`,s.hidden=!1;let o=He("#need");o.innerHTML=Ao(n.need),o.style.setProperty("--c",Hn[n.need].c),o.style.setProperty("--i",Hn[n.need].i),o.hidden=!r||!i.help,i.help&&(o.dataset.x=i.abs?i.help[0]:le(i.help[0]),o.dataset.y=i.help[1],o.dataset.z=(i.abs?$:t)+i.help[2])}function qp(){es=null,fn=1,He("#tray").hidden=He("#need").hidden=!0,document.body.classList.remove("still"),Ql(),aa("hot")}var aS='<svg class="tap" viewBox="0 0 64 76" width="70" height="83" aria-hidden="true"><path d="M23 6c4 0 7 3 7 7v19l19 5c5 1 8 5 7 10l-3 15c-1 6-5 10-11 10H31c-4 0-7-1-10-5L6 49c-2-3-2-6 1-8s6-2 9 1V13c0-4 3-7 7-7z" fill="#fff" stroke="#17213f" stroke-width="4"/></svg>',Gp=()=>{let n=si.filter(e=>e.c).length;He("#chain").innerHTML=Array.from({length:n},(e,t)=>da[t]?`<i class="in" style="background-image:url(${Gu(da[t].id)})"></i>`:"<i></i>").join("")},oS='<svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11 1 6.500 1 3 3.500 1 6.500 1 9 1 11 2.500 12 4.500 13 2.500 15 1 17.500 1 20.500 1 23 3 23 6.500 23 11 19 15 12 21z"/></svg>';function Vu(n){He("#hearts").innerHTML=Dn?"":[0,1,2].map(e=>`<i class="${e<Or?"":"no"} ${n&&e===Or?"pop":""}">${oS}</i>`).join("")+(Qi?`<span class="boss">${Oe.boss.name}${[0,1,2].map(e=>`<b class="${e<Qi.n?"no":""}"></b>`).join("")}</span>`:"")}var En=null,Co=null,Si="shoot",la=0,ys=null,Uu=(n,e=!0)=>{He("#tell").textContent=Pp[n],He("#tell").hidden=!e,He("#swipe").hidden=!e||n==="meet",e&&(He("#swipe").dataset.k=n)};function lx([n,e],t,i){let s=Ye,r=i.mix?[["low",.4],["high",.4],["low",1]][(Qi?Qi.n:0)%3]:null,a=i.reach+i.v*un(0,t-i.r-(i.nap?.12:0)),o=i.low??(r&&r[0]==="low"?r[1]:1),c=i.high??(r&&r[0]==="high"?r[1]:.86);return e<.62?a*=o:e>1.42&&(a*=c),Vn(n-s.x)<a}var $l=([n,e])=>Vn(n)<ti-.05&&e<gn-.05;function*Vp(n,e={}){let t=e.T||.52,i=Oe.gk,s=!e.sure&&$l(n)&&lx(n,t,i),r=n[0]-Ye.x,a=xt(null,[n[0],n[1],s?$-.95:$+.35],t,e.h??.25,{hot:!0,bend:e.bend||0});yield It(.16,i.r);let o=r>0?-1:1;he(Ye,"dive",{dir:s?o*un(.35,Fr(Vn(r)/1.3)):o,high:n[1]>1.35?.85:n[1]>.7?.45:.1});let c=s?n[0]-Math.sign(r)*It(Vn(r),.75):Ye.x+Math.sign(r)*It(Vn(r)*.55,1.2);if(Ye.tx=un(-2.3,It(2.3,c)),Ye.tz=$-.65,Ye.sp=s?un(2.5,Vn(c-Ye.x)/un(.12,t-.12)):2.6,Ye.jk=!1,fn=.5,yield a,fn=1,s)return Po(),Bn("save"),Lt.shake=.25,Tt("SAVED!","bad"),J.v=[Math.sign(r)*2.5+(Math.random()-.5),2.4,-4.5],yield .75,!1;if(!$l(n)){let l=Vn(Vn(n[0])-ti)<.22&&n[1]<gn||Vn(n[1]-gn)<.2&&Vn(n[0])<ti;return Tt(l?"THE POST!":"WIDE!","bad"),Ce.ooh(),l&&(J.f=null,J.v=[-Math.sign(n[0])*2,1,-5],Ce.kick(.8),Lt.shake=.3),yield .7,!1}return yield*Hp(n),!0}function*Hp(n){cn.hitNet(1,n[0],n[1],1),cn.u.hype.value=1,J.f=null,J.v=[0,-1,.2],Ce.goal?Ce.goal():Ce.win(),Bn("goal"),_i&&_i("roar",.9),Lt.shake=.45,Tt(ts(["GOAL!","GOAL!","GOLAZO!"]),"goal"),la=is.length,zo(40)}var cx=()=>{Ye.act=null,Ye.lock=!1,Ye.tx=Ye.x,ve(Ye,0,$-.7,4),Ye.look=null};function*Ru(n,e){En=Co=null,Si=e,st="shoot",fn=.35,Uu(e),Ye.act=null,Ye.sway=e!=="chip";let t=Yt;yield()=>Co,Ye.sway=!1,st="play",Uu(e,!1),fn=1,pi=1;let i=Co;return En=null,i}function*Cu(n,e){BM(K),K.act=null,ve(K,n,e,9),yield xt(null,()=>[K.x-.1,gt,K.z+.65],.8,1.4),An(K),K.lock=!0,yield()=>K.tx===null,K.yaw=0,cx()}function ku(){jl.shut.forEach(([n,e],t)=>{fe[t].act&&fe[t].act.k==="fly"||Ai(fe[t],n,$+e,7)}),ii.forEach((n,e)=>{n!==pt&&ve(n,[-5.6,6,-4.4,7.4,-6.4,4.6,8,-5,5.4][e],$-[9.5,10.5,13,12,14,15,16,17,18][e],6)})}var lS={*shoot(n,e){let t=si.slice(0,n).filter(o=>o.step==="shoot").length,i=Oe.k,s=Qi?[0,-3.6,3.4][t]:[0,0,-2.6,2.6][Oe.n%4]*(i>.1?1:0),r=Qi?[9,10.4,8.6][t]:8.6+1.6*i;Oi=K;let a=pt;for(ku(),a!==K&&(ve(K,s,$-r-1.2,8.5),ve(a,s>0?-4.2:4.2,It(un(a.z+1.2,$-12),$-8),6.5),yield()=>K.tx===null&&a.tx===null,a.lock=!0,a.yaw=di(K.x-a.x,K.z-a.z),yield*Ui(a,"pass"),yield xt(null,()=>[K.x-.1,gt,K.z+.65],.5),ve(a,a.x>0?6:-5.6,$-6,4)),An(K),K.lock=!0,K.yaw=0,ve(K,s,$-r,6),$e={k:"shoot"},yield()=>K.tx===null,K.yaw=0,(!t||!Qi)&&ns(Qi?"boss":"shoot");;){let o=yield*Ru(K,"shoot");if(K.lock=!0,he(K,"strike",{style:"laces",dir:di(o[0]-K.x,$-K.z)}),yield .24,Ce.kick(1),Lt.shake=.2,yield*Vp(o,{bend:o[2]||0}))break;if(yield*oa())return;yield*Cu(s,$-r)}K.lock=!1,Qi&&(Qi.n++,Bs=!0,Vu(),e||(he(Ye,"oops"),he(K,"cheer",{how:"pump"}),yield 1.1,Tt(Qi.n===1?"2 MORE!":"1 MORE!"),cx(),yield .3,yield*Cu(0,$-13)))},*chip(){Oi=K;let n=pt,e=$-23;ku(),n!==K&&(ve(K,0,e-1,9),yield()=>K.tx===null,yield*Qb(n)),An(K),ve(K,0,e,6),ve(Ye,.3,$-9.5,7),$e={k:"chip"},yield()=>K.tx===null,K.lock=!0,K.yaw=0,ns("chip");let t=Oe.gk;for(;;){Ai(Ye,.3,$-9.5,5);let i=yield*Ru(K,"chip");he(K,"strike",{style:"chip",dir:0}),yield .2,Ce.kick(.9),$e={k:"fly"};let s=i[1]<.75,r=i[0],a=xt(null,[r,It(i[1],2.6),$+.35],1.9,7.4,{hot:!0});if(ve(Ye,r*.6,$-1.2,4.6+2*Oe.k),yield a,$l(i)&&!(s&&Vn(r)<1.1)){Bs=!0,yield*Hp(i),he(Ye,"fall");break}if($l(i)?(Po(),Tt("SAVED!","bad")):(Tt("WIDE!","bad"),Ce.ooh()),yield .8,yield*oa())return;$e={k:"chip"},yield*Cu(0,e),ve(Ye,.3,$-9.5,8),yield .4}K.lock=!1},*free(){Oi=K;let n=Oe.mir?-1:1,e=n*3.2,t=$-11.5;ku(),Tn(K,e+.1,t-.5,0),An(K),[J.x,J.y,J.z]=[e,gt,t],$e={k:"free",x:e},Lt.snap=!0;let i=Ct(e,n*1.25,.45),s=Ct(t,$,.45);for(fe.slice(2,6).forEach((r,a)=>{Tn(r,i+(a-1.5)*.62,s,hn),r.act={k:"proud"},r.lock=!0,r.yaw=di(e-r.x,t-r.z)}),Tn(Ye,-n*1,$-.7,hn),yield .5,ns("free"),K.lock=!0,J.own=null;;){[J.x,J.y,J.z]=[e,gt,t],J.f=J.v=null,Tn(K,e+.75,t-1.5,-.35),K.lock=!0,Ye.act=null,Ye.x=-n*1,Ye.z=$-.7;let r=yield*Ru(K,"free");ve(K,e+.14,t-.46,5),yield()=>K.tx===null,K.lock=!0,K.yaw=0,he(K,"strike",{style:"curl"}),yield .24,Ce.kick(1);let a=r[2]||0,o=.45,c=Ct(e,r[0],o)+a*4*o*(1-o),l=Ct(gt,r[1],o)+1.05*4*o*(1-o);if(fe.slice(2,6).forEach(h=>he(h,"header",{T:.7,h:.28})),Vn(c-i)<1.22&&l<1.72)xt(null,[c,l,s-.3],.28,0,{hot:!0}),yield .28,Ce.tackle(),Tt("THE WALL!","bad"),J.v=[-n*1.5,3,-5],Lt.shake=.25,yield .8,fe.slice(2,6).forEach(h=>{h.act={k:"proud"}});else if(yield*Vp(r,{T:.72,h:1.05,bend:a})){Bs=!0;break}if(yield*oa())return;fe.slice(2,6).forEach(h=>{h.act={k:"proud"}})}K.lock=!1},*rush(){Oi=K;let n=pt;for(ku(),n!==K&&(ve(K,0,$-15,9),ve(n,4.4,$-13,6),yield()=>K.tx===null,yield*Qb(n)),An(K);;){K.lock=!0,K.yaw=0,ve(K,0,$-11,6.5),$e={k:"rush"},ve(Ye,0,$-7.4,6),yield()=>K.tx===null;let e=ts([-1,1]);Ai(Ye,e*.55,$-8.6,3),ns("rush");let i=(yield*Ru(K,"rush"))[0]>0?1:-1;if(he(Ye,"dive",{dir:-e,high:.05}),ve(Ye,e*1.7,$-9.3,5),K.lock=!1,ve(K,i*1.9,$-8.2,8.4),yield .3,i===e){if(J.own=null,J.v=[e,1,-2],Po(),he(K,"fall"),Tt("SAVED!","bad"),Lt.shake=.3,yield .9,yield*oa())return;yield*Cu(0,$-13);continue}Ce.skill(),Tt("BYE!"),yield()=>K.tx===null,ve(K,i*.8,$-5.4,7),yield()=>K.tx===null,K.lock=!0,K.yaw=0,he(K,"strike",{style:"pass",pow:.6}),yield .16,Ce.kick(.7),yield xt(null,[i*.3,.3,$+.35],.45,0,{hot:!0}),Bs=!0,yield*Hp([i*.3,.3]);break}K.lock=!1}};function*Qb(n){n.lock=!0,n.yaw=di(K.x-n.x,K.z-n.z),yield*Ui(n,"pass"),yield xt(null,()=>[K.x-.1,gt,K.z+.65],.7,Bi(K.x-n.x,K.z-n.z)>9?1.5:0),An(K)}var Ti=null;function*cS(n){let e=si.slice(0,n).filter(s=>s.step==="save").length,t=fe[0],i=[0,2.6,-2.6][e%3]*(Oe.mir?-1:1);Ut.d=-1,Tn(ln,0,-$+.75,0),ln.lock=!0;for(let s of ii)ve(s,s.x>0?6:-6,un(-$+9,It(-$+16,s.z)),5);if(fe.slice(1).forEach((s,r)=>Ai(s,[5.4,-5.8,7,-7.2,4,-4.4,9,-3,6][r],-$+13+r,6)),J.own!==t){let s=-$+10.6;Bi(t.x-i,t.z-s)>9&&Tn(t,i+4,s+5,hn),ve(t,i,s,8),J.own=null,xt(null,()=>[t.x,gt,t.z-.6],.7,1),!e&&n&&Tt("SECOND BALL!"),yield()=>!J.f&&t.tx===null}else ve(t,i,-$+10.6,7),yield()=>t.tx===null;for(J.own=t,pt=t,t.lock=!0,t.yaw=hn,$e={k:"save"},K.on=!0,ve(K,-7,-$+12,6),e||ns("save"),yield .55;;){let s=ts([-1,1]),r=Oe.k,a=[s*(1.25+.75*Math.random()),ts([.35,1,1.65])];st="save",He("#pop").className="",ys=null,Uu("save"),he(t,"strike",{style:"laces"}),pi=fn=.3,yield .2,$e={k:"save2"},Ce.kick(1),Ti={at:a,u:0};let o=Ct(.95,.58,r)*(e?.92:1);xt(null,()=>[a[0],a[1],-$+.95],o,.3,{hot:!0});let c=J.f;fn=Ct(.42,.7,r);let l=r>.35&&Math.random()<.5;for(;J.f===c&&!ys;)Ti.u=c.t/c.T,l&&!Ti.f&&Ti.u>.22&&(Ti.f=1,a=[-a[0],ts([.35,1.65])],Ti.at=a),yield .001;st="play",Uu("save",!1);let h=J.f===c?c.T-c.t:0,f=!1;if(ys){let d=di(ys[1],ys[0]),m=di((a[1]-1)*.9,a[0]);f=Vn(Xl(d,m))<(e>1?.85:.95)}fn=.7;let u=f?a:[ys?Math.sign(ys[0])*1.6:0,1];if(he(ln,"dive",{dir:u[0]>0?.95:-.95,high:u[1]>1.35?.85:u[1]>.7?.45:.1}),ys||(ln.act=null),ln.tx=f?a[0]*.55:u[0]*.5,ln.tz=-$+.75,ln.sp=4.6,yield()=>J.f!==c,Ti=null,fn=1,f){Po(),Bn("save"),_i&&_i("roar",.7),Lt.shake=.35,zo(60),Tt(ts(["WHAT A SAVE!","SAVED!","NO WAY!"]),"goal"),J.v=[Math.sign(a[0])*3,2.6,4],he(t,"oops"),h>.18&&(Bs=!0),yield 1.1,ln.act=null,ln.x=0,$e={k:"save"};break}if(J.f=null,cn.hitNet(-1,a[0],a[1],1),J.v=[0,-1,-.3],Ce.ooh(),Tt("OH NO!","bad"),he(t,"cheer",{how:"jump"}),yield 1.1,yield*oa())return;t.act=null,Tn(t,i,-$+10.6,hn),t.lock=!0,J.own=t,ln.act=null,Tn(ln,0,-$+.75,0),ln.lock=!0,$e={k:"save"},yield .6}pt=ln}function*hS(){let n=da.map(i=>i.m),e=si.at(-1).step==="save",t=e?ln:Oi||K;if(Dn||(Ne.goals++,Nr()),e?ct.confetti(0,-$+7,160):ct.confetti(0,$-6,160),Wp=!1,e)$e={k:"joyback"},ln.lock=!1,he(ln,"cheer",{how:"jump"}),[K,...n].forEach((i,s)=>{i.lock=!1,i.on=!0,ve(i,[-1.3,1.3,-2.2,2.2][s%4],-$+[2.6,2.8,4,4][s%4],9)}),yield 1.6,[K,...n].forEach(i=>{i.tx=null,he(i,"cheer",{how:"jump"})}),yield 1.4;else{$e={k:"joy",h:t},t.smile=1,t.lock=!1,t.act=null,ve(t,-3.2,$-7,7),yield .6;let i=[K,...n].filter(r=>r!==t);i.forEach((r,a)=>{r.lock=!1,r.act=null,r.on=!0,r.z<$-16&&(r.z=$-16),ve(r,-3.2+[-1.1,1.1,.2,-2][a%4],$-7+[.5,.6,-1.1,-.3][a%4],9)});let s=Yt;yield()=>t.tx===null||Yt-s>2;for(let r of[t,...i])r.look={x:t.x+.4,z:t.z-6};he(t,"cheer",{how:"slide"}),he(Ye,"cheer",{how:"sad"}),yield .7,i.forEach((r,a)=>{r.tx=null,he(r,"cheer",{how:a%2?"pump":"jump"})}),Bn("emmagoal"),yield 1.2,yield*uS()}st="end",yS()}function*uS(){st="replay",He("#pop").className="",document.body.classList.add("tv"),He("#names").innerHTML=[...da.map(t=>Tu(t.id).name),...Oi&&Oi.id?[]:[up().name]].map((t,i)=>`<b style="--d:${i*.35}s">${t}</b>`).join("");let n=un(0,la-95),e=It(is.length-1,la+34);for(zn={i:n},$e={k:"replay"},Lt.snap=!0,Ou.clear();zn.i<e&&!Wp;){let t=zn.i>la-50,i=zn.i|0;ox(is[i],is[It(i+1,is.length-1)],zn.i-i),zn.i+=(t?17:40)*hx,!zn.hit&&zn.i>=la&&(zn.hit=!0,cn.hitNet(1,J.x,J.y,1),Ce.kick(.6),_i&&_i("roar",.5)),yield 0}document.body.classList.remove("tv"),$e={k:"joy",h:Oi||K},Lt.snap=!0}var hx=0;function fS(n){let e=[{g:n,w:0}];return t=>{let i=e[0];if(typeof i.w=="function"){if(!i.w())return}else if((i.w-=t)>0)return;for(let s=0;s<40;s++){let r=i.g.next();if(r.done){ua=null;return}if(i.w=r.value??0,typeof i.w!="function"||!i.w())return}}}function Tt(n,e=""){let t=He("#pop");t.textContent=n,t.className=e,t.offsetWidth,t.classList.add("go")}var Mi=null,dS={shoot:9,chip:9,free:9,rush:9};function pS(){let n=He("#swipe"),e=i=>{let s=It(innerWidth,innerHeight*1.6),r=(i.clientX-Mi.x)/s,a=(Mi.y-i.clientY)/innerHeight;Mi.pts.push([r,a]);let o=0;if(Si==="free"||Si==="shoot"){let c=Bi(r,a)||1;for(let[l,h]of Mi.pts){let f=(l*a-h*r)/c;Vn(f)>Vn(o)&&(o=f)}o=Vn(o)<.02?0:un(-3.2,It(3.2,-o*15))*(Si==="free"?1:.45)}En=[un(-ti-.55,It(ti+.55,-r*dS[Si])),un(.25,It(gn+.5,.3+a*4.4)),o]};document.addEventListener("pointerdown",i=>{if(st==="replay"){Wp=!0;return}if(!i.target.closest("button")){if(_s){Jl=!0;return}st!=="shoot"&&st!=="save"||(Mi={x:i.clientX,y:i.clientY,pts:[]},st==="shoot"&&(En=[0,.4,0]),n.classList.add("on"))}}),document.addEventListener("pointermove",i=>{if(Mi){if(st==="shoot")e(i);else if(st==="save"){let s=i.clientX-Mi.x,r=Mi.y-i.clientY;Bi(s,r)>34&&(ys=[s,r],Mi=null,n.classList.remove("on"))}}});let t=i=>{Mi&&(st==="shoot"&&(e(i),Bi(i.clientX-Mi.x,i.clientY-Mi.y)>26?Co=En:En=null),Mi=null,n.classList.remove("on"))};document.addEventListener("pointerup",t),document.addEventListener("pointercancel",()=>{Mi=null,En=null})}var jt=new U,Kt=new U,Wl=new U,ux=null;function mS(n){let e=Ng(),t=$e||{k:"tv"},i=J.x,s=J.z,r=Ut.cx*.75,a=Ut.d,o=40,c=3.4;if(t.k==="tv")jt.set(-10+r,4.6,s+1.6*a),Kt.set(r,.6,s+2.8*a),o=e?66:42;else if(t.k==="way"){let l=t.z??s;if(t.near)jt.set(-11.4+r,6.4,l+2.2*a),Kt.set(.4+r,e?-1.5:Dn?-.1:-.95,l+(e?2.9:2.8)*a),o=e?68:42,c=5;else{let h=Ct(s,l,.45);jt.set(-10.4+r,5.2,h+1.6*a),Kt.set(r,.3,h+2.8*a),o=e?66:42}}else if(t.k==="cross")jt.set(-9.4,t.near?6.2:5.2,$-13.4),Kt.set(e?1.5:2.6,e?-1:-.4,$-5.6),o=e?72:46,c=t.near?5:3;else if(t.k==="box")jt.set(-9.6,t.near?6.2:4.6,-$+12.6),Kt.set(e?1:2,e?-1:-.5,-$+6),o=e?72:46,c=t.near?5:3.4;else if(t.k==="meet")jt.set(-4.4,1.75,$-9.4),Kt.set(.3,1.35,$-5.2),o=e?58:36,c=4;else if(t.k==="run"){let l=t.a,h=t.back?-1:1;jt.set(l.x-4,1.05,l.z+2.9*h),Kt.set(l.x+.5,1.05,l.z+.5*h),o=e?66:46,c=9}else if(t.k==="low")jt.set(-5.6+Ut.cx,1.25,t.z+3.2),Kt.set(.2+Ut.cx,1.4,t.z+3.8),o=e?76:52,c=6;else if(t.k==="high")jt.set(-8.6+r,t.low?2.6:3.4,t.z-1.6),Kt.set(r,1.4,t.z+.3),o=e?74:50,c=4;else if(t.k==="behind")jt.set(-3.6,2.6,ur.z-3.8),Kt.set(.2,1,$-6),o=e?64:46,c=5;else if(t.k==="oops"){let l=t.a;jt.set(l.x-5.2,1.8,l.z+1.4*a),Kt.set(l.x+.4,1,l.z+1.3*a),o=e?70:48,c=4}else if(t.k==="shoot"||t.k==="rush"){let l=K.x*.8;jt.set(l+(e?-.6:-1.5),e?2.3:1.75,K.z-(e?4.6:3.9)),Kt.set(e?l*.25:l*.25-.35,e?.9:1.1,$-1),o=e?46:t.k==="rush"?36:32,c=4}else if(t.k==="chip")jt.set(-1.7,2.7,K.z-5.2),Kt.set(-.2,1.5,$-3),o=e?44:30,c=3.4;else if(t.k==="fly")jt.set(-4.6,3.4,s-7),Kt.set(i,Ct(J.y,1,.35),s+2),o=e?62:46,c=5;else if(t.k==="free")jt.set(t.x+(e?0:-.9),2,$-16.4),Kt.set(t.x*.35,1.15,$-1),o=e?46:33,c=5;else if(t.k==="save")jt.set(e?.4:1.4,e?2.4:1.9,-$+(e?15.4:14.2)),Kt.set(e?0:.3,e?.9:1.1,-$+1),o=e?46:31,c=5;else if(t.k==="save2")jt.set(e?0:.3,1.55,-$+8.6),Kt.set(0,1.1,-$+1),o=e?56:33,c=6;else if(t.k==="joy"){let l=t.h||K,h=xn(Yt*.4)*.5,f=st==="end";jt.set(l.x+.4+h,1.25,l.z-(f?5.4:4.7)),Kt.set(l.x-(f&&!e?1.7:0),f&&e?-1:e?.55:.85,l.z),o=e?58:42,c=3}else if(t.k==="joyback"){let l=st==="end";jt.set(xn(Yt*.4)*.5,1.35,-$+7.4),Kt.set(l&&!e?1.7:0,l&&e?-1:.9,-$+1.5),o=e?60:44,c=4}else if(t.k==="replay"){let l=zn&&zn.i>la-50,h=zn&&zn.i>la-21,f=Oi||K;if(h)jt.set(e?-4.6:-4.2,1,$-4.4),Kt.set(Ct(i,0,.6),1.15,Ct(s,$,.72)),o=e?64:46;else if(l&&f.pl.group.position.z>$-14){let d=f.pl.group.position;jt.set(d.x+2,.75,d.z+3.4),Kt.set(d.x-.1,.95,d.z),o=e?60:42}else jt.set(i-5.6,1.7,s+1.4),Kt.set(i,1+J.y*.3,s+.5),o=e?64:46;let u=h?2:l?1:0;zn&&zn.sh!==u&&(zn.sh=u,Lt.snap=!0),c=9}else if(t.k==="menu"){let l=Yt*.12;jt.set((e?.3:-.75)+xn(l)*.3,1.5,e?6.4:5.1),Kt.set(e?.3:-.75,e?.35:1.42,0),o=e?50:42}ct.camera(n,{p:jt,t:Kt,f:o,k:c})}var Pu=(n,e,t,i)=>(Wl.set(e,t,i).project(Ns),n.style.transform=`translate(${n.id==="need"?un(42,It(innerWidth-42,(Wl.x+1)/2*innerWidth)):(Wl.x+1)/2*innerWidth}px,${(1-Wl.y)/2*innerHeight}px)`,Wl.z<1),gS={shoot:.25,rush:.1,free:1.05,chip:7.4};function bS(){let n=st==="shoot"&&En&&Si!=="rush"&&(Oe.k<.55||Si!=="shoot"),e=gS[Si]*1;ux.forEach((t,i)=>{if(t.visible=!!n,!n)return;let s=(i+1)/11,r=Si==="free"?[J.x,gt,J.z]:[K.x-.1,gt,K.z+.6];t.position.set(Ct(r[0],En[0],s)+(En[2]||0)*4*s*(1-s),Ct(r[1],En[1],s)+e*4*s*(1-s),Ct(r[2],$,s)),t.scale.setScalar(Si==="chip"?1.6:1)})}function fx(n){Yt+=n,pi+=(fn-pi)*(1-Us(-n*(fn<pi?16:7)));let e=n*(fn===0&&pi<.02?0:pi);hx=n;let t=st==="replay"||st==="rewind";ua&&!document.body.classList.contains("wait")&&ua(fn===0&&!fa?0:t?n:e);let i=st==="play"||st==="shoot"||st==="save";if(!t){for(let a of Wn)GM(a,st==="menu"?n:e);if(HM(e),i&&e>0&&sS(e),Ye&&Ye.sway&&st==="shoot"&&Si!=="rush"){let a=Oe.gk,o=a.follow&&En?un(-1.7,It(1.7,En[0])):xn(Yt*(a.sway||1.1)*1.25)*(a.nap?.35:1.2);Ye.x+=un(-n*(a.follow?2.1*a.follow:5),It(n*(a.follow?2.1*a.follow:5),o-Ye.x)),Ye.tx=null,Ye.z=$-.7-(a.out||0)}}for(let a of Wn)a.hot&&a.on&&e>0&&Op.emit(0,0,0,4,()=>({x:a.x+(Math.random()-.5)*.5,y:.12+Math.random()*1.2,z:a.z-.35*Ut.d-Math.random()*.4,vx:0,vy:.4,vz:1.5*Ut.d,g:-.5,d:3,l:.35+Math.random()*.3,s:.3,grow:.6,c:ts(["#ffd21f","#fff3a0","#ff9a2e"])}));cn.u.hype.value+=((st==="end"||st==="replay"?.7:es?.1:.3)-cn.u.hype.value)*(1-Us(-n*.8)),Db(cn.u.hype.value*.7),cn.update(n,{x:0,z:Ns.position.z*.3+Lt.t.z*.7}),Op.update(e||n*.05),qn.arrow.offset.y=-(Yt*.9)%1;for(let a of cn.near)a.visible=Ns.position.z>-$+3;if(es){es.t+=n,ur.c.forEach(c=>{let l=qn.spots[c.k];l.visible=es.left.includes(c),l.position.set(c.m.x,.024,c.m.z),l.scale.setScalar(1+.09*xn(Yt*5))}),qn.ring.scale.setScalar(1+.05*xn(Yt*6));let o=He("#need");if(!o.hidden){Pu(o,+o.dataset.x,+o.dataset.y,+o.dataset.z);let c=o.style.transform.match(/, ?([-\d.]+)px/),l=innerHeight*(Dn?.4:.3);c&&+c[1]<l&&(o.style.transform=o.style.transform.replace(c[0],", "+l+"px"))}Os>0&&es.t>.5&&(Os-=n,He("#clock").textContent=Math.ceil(Os),Os<=0&&(Os=10,Or--,Zl++,Vu(!0),Tt("TIME!","bad"),zo(120),Or<0&&(qp(),ua=null,st="lost",xx())))}He("#clock").hidden=!(es&&Os>0);let s=He("#aim");if(st==="shoot"&&En?(s.hidden=!1,s.className=$l(En)?"":"out",Pu(s,En[0],En[1],$)):s.hidden=!0,bS(),_s){let a=He("#tap");Pu(a,_s.x,_s.y,_s.z),a.style.setProperty("--r",1+(1-_s.u)*3.4)}let r=He("#in");r.hidden=!Ti,Ti&&(Pu(r,Ti.at[0],Ti.at[1],-$+.6),r.style.setProperty("--r",2.6-1.6*Ti.u)),mS(n);for(let a of Wn){let o=a.pl.group;o.visible&&a!==K&&a!==Oi&&a!==ln&&st!=="menu"&&Bi(o.position.x-Ns.position.x,o.position.z-Ns.position.z)<(st==="shoot"?4:2.7)&&(o.visible=!1)}for(let a of Wn){let o=a.pl.group;if(!o.visible)continue;let c=Bi(o.position.x-Ns.position.x,o.position.y-Ns.position.y,o.position.z-Ns.position.z)*Ns.fov,l=c<250&&ct.lv<2?1:0;a.dw!==l&&(a.dw=l,a.pl.detail(l))}ct.shadows()}var Xp=()=>Object.values(Ne.lv).reduce((n,e)=>n+e,0),Io=()=>{for(let n=1;n<=Mo;n++)if(!Ne.lv[n])return n;return Mo},pa=(n,e)=>{let t=He("#sheet");t.innerHTML=e,t.className=n,t.hidden=!1},dx=()=>Object.keys(Ne.own).length,Do='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 3 2.5 11.500H5V21h5v-6h4v6h5v-9.500h2.500z" fill="currentColor"/></svg>',xS='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 2.500v7h-7z" fill="currentColor"/></svg>',px='<svg class="cr" viewBox="0 0 24 20" aria-hidden="true"><path d="m2 4 5.5 5L12 1.5 16.5 9 22 4l-2 14H4z" fill="#ffd23f" stroke="#7a3d00" stroke-width="1.5" stroke-linejoin="round"/></svg>',ca=n=>`<svg class="st ${n?"on":""}" viewBox="0 0 24 23" aria-hidden="true"><path d="m12 1 3.300 7 7.700 1-5.600 5.300 1.400 7.600L12 18.200 5.200 21.900l1.400-7.600L1 9l7.700-1z"/></svg>`.replace(/(\d\.\d)00/g,"$1");function vS(){let n=Math.floor(Xp()/10);n>Ne.open&&(Ne.packs+=n-Ne.open,Ne.open=n)}function mx(){ua=null,es=_s=Ti=null,Jl=!1,ys=Co=En=null,fn=pi=1,Os=0,qn&&Ql(),He("#sheet").hidden=!0;for(let n of["tray","need","tap","tell","swipe","aim","in"])He("#"+n).hidden=!0;document.body.classList.remove("still","tv","rew","tr"),He("#pop").className="",He("#intro").className=""}function jp(){ua=null,mx(),st="menu",Oe=Dr(Io()),$M(),ws=Yl=1,tx.scale.setScalar(1),ii.length||rx();for(let i of Wn)i.on=!1;Ql(),Tn(K,0,0,0),K.lock=!0,J.f=J.v=null,J.own=K,$e={k:"menu"},Lt.snap=!0,Oi=null,ii.slice(0,3).forEach((i,s)=>{Tn(i,[-1.05,1.05,-2.05][s],-.55-(s>1?.5:0),0),i.lock=!0,i.smile=.9,he(i,"proud")}),document.body.dataset.m="menu",He("#how").hidden=!Ne.trained;let n=Io(),e=Ne.gift.d===ha(),t=Ne.day.d===ha();He("#go").innerHTML=`<b>Play</b><small>${Ne.trained?"Level "+n:"Learn to play"}</small>`,He("#menu .row").innerHTML=`<button class="tile" data-a="map"><b>${Xp()}</b>${ca(1)}<span>The road</span></button><button class="tile" data-a="album"><b>${dx()}/${ko.length}</b><span>My cards</span></button><button class="tile ${e?"":"new"}" data-a="gift"><b>${Ne.packs?Ne.packs:e?"\u2713":"1"}</b><span>${Ne.packs||!e?"Gift!":"Tomorrow"}</span></button>${Ne.trained?`<button class="tile ${t?"":"new"}" data-a="daily"><b>${t?Ne.day.st:"?"}</b>${t?ca(1):""}<span>Today\u2019s match</span></button>`:""}`,Lu.where("Menu"),aa("menu")}function cr(n){mx(),Oe=n,Dn=!!n.tr,Lu.where(Dn?"Training":n.day?"Today\u2019s match":"Level "+n.n),yo(),He("#sheet").hidden=!0,document.body.dataset.m="play",document.body.classList.toggle("tr",Dn),ZM(),rx(),st="play",pi=fn=1,Ou.clear();let e=lr[n.w],t=[...n.tw].map(s=>Vb[s]).filter(Boolean)[0],i=He("#intro");i.innerHTML=Dn?"<b>Training</b>":`<small>${n.day?"Today\u2019s match":"Level "+n.n+", "+e.name}</small><b>${n.title}</b>${n.boss?`<em>${n.boss.tip}</em>`:t?`<em>${t}</em>`:""}`,i.className="",i.offsetWidth,i.className="go",ua=fS(tS())}var gx=()=>({n:1,w:0,i:0,k:0,title:"Training",steps:["space","crowd","giant","far","shoot"],tw:new Set,gk:Eu(0),mir:!1,tr:1}),bx=()=>Ne.trained?cr(Dr(Io())):cr(gx());function yS(){if(document.body.classList.remove("tr"),aa("end"),Dn){Ne.trained=!0,Nr(),ns("ready"),pa("end",`<div class="card"><h2>You\u2019re ready!</h2><ul class="know">${[["fast","Space"],["pass","Crowd"],["strong","Giant"],["shot","Open goal"]].map(([o,c])=>`<li><b>${c}</b><em style="--c:${Hn[o].c};--i:${Hn[o].i}">${Ao(o)}${Hn[o].n}</em></li>`).join("")}</ul><button class="big" data-a="play">Level 1</button></div>`);return}let n=Zl===0,e=1+n+Bs,t=0;Oe.day?(Ne.day.d!==ha()||Ne.day.st<e)&&(Ne.day={d:ha(),st:e}):(!Ne.lv[Oe.n]&&(Oe.i===4||Oe.i===9)&&(Ne.packs++,t=1),Ne.lv[Oe.n]=un(Ne.lv[Oe.n]||0,e));let i=Ne.packs;vS(),Ne.packs>i&&(t=1),Nr(),Up="",Lu.where("Level won"),Lu.award(ha()),ns(e===3?"wow":"great");let s=si.at(-1).step==="save",r=Oe.boss,a=!Oe.day&&Oe.n===Mo;pa("end",`<div class="card"><div class="stars">${[1,2,3].map(o=>`<i style="--d:${o*.18}s">${ca(o<=e)}</i>`).join("")}</div><h2>${r?Oe.boss.name+" is beaten!":s?"Nobody gets past!":e===3?"What a goal!":"Goal!"}</h2><ul class="why"><li class="on">${s?"Goal saved":"Goal"}</li><li class="${n?"on":""}">No mistakes</li><li class="${Bs?"on":""}">Star move</li></ul><p id="board" role="status">${Up}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${Do}</button><button class="sq" data-a="again" aria-label="Play again">${xS}</button>${t?'<button class="big gift" data-a="gift">Open your gift!</button>':a||Oe.day?'<button class="big" data-a="map">The road</button>':'<button class="big" data-a="play1">Next level</button>'}</div></div>`)}function xx(){document.body.classList.remove("tr"),aa("end"),He("#tell").hidden=He("#swipe").hidden=!0,setTimeout(()=>{st==="lost"&&pa("end",`<div class="card"><h2>So close!</h2><p class="tip">${Oe.boss?Oe.boss.tip:"Look at the pitch first. Then choose."}</p><div class="btns"><button class="sq" data-a="home" aria-label="Home">${Do}</button><button class="big" data-a="again">Try again</button></div></div>`)},kr?0:900)}function vx(){st="menu";let n=Io();pa("road",`<header><button class="sq" data-a="home" aria-label="Home">${Do}</button><h2>The road to the Moon Cup</h2><span>${Xp()} ${ca(1)}</span></header><div class="worlds">${lr.map((t,i)=>{let s=n>i*10,r=Ne.lv[i*10+10];return`<section class="${s?"":"shut"}" style="--k:${t.kit.a};--b:${t.kit.b}"><h3><i></i>${s?t.name:"?"}</h3><div>${Array.from({length:10},(a,o)=>{let c=i*10+o+1,l=Ne.lv[c]||0,h=Dr(c);return`<button data-lv="${c}" ${c<=n?"":"disabled"} class="${c===n?"now":""} ${h.boss?"boss":""}" aria-label="Level ${c}"><b>${h.boss?px:c}</b><span>${l?ca(l>0)+ca(l>1)+ca(l>2):""}</span></button>`}).join("")}</div>${r?`<p>${t.boss.name} is beaten!</p>`:s?`<p>At the end: ${t.boss.name}</p>`:""}</section>`}).join("")}</div>`);let e=He("#sheet .now");e&&e.scrollIntoView({block:"center"})}function yx(){st="menu",pa("album",`<header><button class="sq" data-a="home" aria-label="Home">${Do}</button><h2>My cards</h2><span>${dx()}/${ko.length}</span></header><div class="grid">${[...ko].sort((n,e)=>fr(e.id)-fr(n.id)).map(n=>{let e=Bu(n),t=fr(n.id);return`<figure class="${t?"":"no"} t${n.tier}" style="--c:${Hn[e].c};--i:${Hn[e].i}"><img src="${Gu(n.id)}" alt="" loading="lazy"><em>${Ao(e)}</em><figcaption>${t?n.name:"?"}</figcaption>${t>1?`<b>${"\u2605".repeat(It(3,t-1))}</b>`:""}</figure>`}).join("")}</div>`)}var ql=null;function _x(){st="menu";let n=ha(),e=Ne.gift.d!==n;e&&(Ne.gift={d:n,n:Ne.gift.n+1},Ne.packs++,Nr());let t=(Ne.gift.n-1)%7;if(!Ne.packs){pa("gift",`<div class="card"><h2>All open!</h2><p class="tip">Come back tomorrow for another gift.</p>${ex(t)}<div class="btns"><button class="sq" data-a="home" aria-label="Home">${Do}</button><button class="big" data-a="play1">Play</button></div></div>`),ns("back");return}let i=e&&t===6,s=Iu(ko.filter(o=>i?o.tier!=="r":o.tier!=="l"||Math.random()<.2)),r=s.filter(o=>!fr(o.id)),a=[];for(;a.length<3;)a.push((Math.random()<.75&&r.length?r:s).find(o=>!a.includes(o))||s.find(o=>!a.includes(o)));ql=a,pa("gift",`<div class="card ${i?"gold":""}"><h2>Pick one!</h2><div class="backs">${a.map((o,c)=>`<button data-open="${c}" aria-label="Card ${c+1}"><span>?</span></button>`).join("")}</div>${ex(t)}</div>`),ns("gift")}var ex=n=>`<ol class="week">${[0,1,2,3,4,5,6].map(e=>`<li class="${e<=n?"on":""}">${e===6?px:e+1}</li>`).join("")}</ol>`;function _S(n){if(!ql)return;let e=ql[n],t=fr(e.id);Ne.own[e.id]=t+1,Ne.packs--,Nr(),Ce.win(),ct.confetti(0,2,90);let i=ql;ql=null,document.querySelectorAll(".backs button").forEach((s,r)=>{let a=i[r],o=Bu(a);s.disabled=!0,s.className=(r===n?"got":"other")+" t"+a.tier,s.style.setProperty("--c",Hn[o].c),s.style.setProperty("--i",Hn[o].i),s.innerHTML=`<img src="${Gu(a.id)}" alt=""><em>${Ao(o)}${Hn[o].n}</em><small>${a.name}</small>`}),He("#sheet h2").textContent=t?e.name+" is stronger now!":e.name+" joins your team!",He("#sheet .card").insertAdjacentHTML("beforeend",`<div class="btns"><button class="sq" data-a="home" aria-label="Home">${Do}</button>${Ne.packs?'<button class="big gift" data-a="gift">One more!</button>':'<button class="big" data-a="play1">Play</button>'}</div>`)}document.addEventListener("click",n=>{let e=n.target.closest("button");if(!e||e.disabled)return;if(Sp(),e.dataset.pick!==void 0){if(!es||es.t<.25)return;Ce.ui(),fa=ur.c[+e.dataset.pick];return}if(Ce.ui(),e.dataset.open!==void 0)return _S(+e.dataset.open);if(e.dataset.lv)return cr(Dr(+e.dataset.lv));let t=e.dataset.a;t==="play"&&bx(),t==="play1"&&cr(Dr(Oe&&Oe.n&&Ne.lv[Oe.n]&&Oe.n<Mo&&st==="end"&&!Oe.day?Oe.n+1:Io())),t==="again"&&cr(Oe),t==="home"&&jp(),t==="map"&&vx(),t==="album"&&yx(),t==="gift"&&_x(),t==="daily"&&cr(Cp(ha())),t==="train"&&cr(gx()),t==="skip"&&(Ne.trained=!0,Nr(),qp(),He("#swipe").hidden=He("#tell").hidden=!0,document.body.classList.remove("tv","rew"),cr(Dr(Io()))),t==="mus"&&(Ne.music=!Ne.music,Nr(),Ap(Ne.music),e.classList.toggle("off",!Ne.music)),t==="snd"&&(Ne.sound=!Ne.sound,Nr(),Tp(Ne.sound),e.classList.toggle("off",!Ne.sound))});async function wS(){let[n]=await Promise.all([fetch("../street-3v3/people.bin?v=1").then(t=>t.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await Eg(n),WM();let e=up();K=Eo({...e.look,boots:"#ffe600"},zu,10,e.name),ln=Eo(e.look,{a:"#ff8a1f",b:"#1b2250",shorts:"#1b2250",socks:"#ff8a1f",style:"plain",boots:"#fff"},1,e.name),ln.gk=!0,ln.on=!1,ux=Array.from({length:10},()=>{let t=new Ke(new $n(.065,10,8),new Ft({color:"#ffffff",transparent:!0,opacity:.9,fog:!1}));return t.visible=!1,Ei.add(t),t}),He("#ics").innerHTML=`<button data-a="mus" class="${Ne.music?"":"off"}" aria-label="Music">${jd.music}</button><button data-a="snd" class="${Ne.sound?"":"off"}" aria-label="Sound">${jd.sound}</button>`,Tp(Ne.sound),Ap(Ne.music);for(let t of["pointerdown","pointerup","touchend"])addEventListener(t,()=>Sp(),{passive:!0});pS(),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("visibilitychange",()=>zb(document.hidden)),ct.size(),jp(),await cn.ready,He("#load").remove(),kb(["goal","shot","skill","save","kick","emmagoal","cross"]),kr||ct.run(fx,()=>st==="play")}wS().catch(n=>{console.error(n),He("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again.</span>"});kr&&(window.__g={get mode(){return st},get tr(){return Dn},get foes(){return fe},get gk(){return Ye},get me(){return K},get frozen(){return es},get station(){return ur},get plan(){return si},get err(){return Zl},get hearts(){return Or},get LV(){return Oe},get aimMode(){return Si},get meeting(){return _s},get ringIn(){return Ti},tick:fx,G:ct,S:Ne,start:cr,win:n=>Gs(n).win,level:Dr,daily:Cp,play:bx,home:jp,road:vx,album:yx,gift:_x,B:J,reaches:lx,WORLDS:lr,COUNT:Mo,all:Wn,pick:n=>{fa=ur.c.find(e=>e.k===n)},shoot:n=>{Co=n},aim:n=>{En=n},tapIt:()=>{Jl=!0},swipe:n=>{ys=n},get rec(){return is.length},get B1(){return J.f&&{t:J.f.t,T:J.f.T}}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
