(()=>{var ry=Object.defineProperty;var cd=(i,t)=>{for(var e in t)ry(i,e,{get:t[e],enumerable:!0})};var dl={};cd(dl,{CONTACT:()=>gs,DIVE_AT:()=>Np,KICKLEN:()=>jo,angle:()=>cn,cheer:()=>Xp,dive:()=>Op,holdBall:()=>Gp,idle:()=>_n,key:()=>Se,lerpPose:()=>$s,mix:()=>st,poke:()=>jc,run:()=>kp,sat:()=>Vn,slide:()=>Vp,ss:()=>zt,stepover:()=>Wp,strideRate:()=>Up,strike:()=>t2,stumble:()=>Qp,throwBall:()=>Hp});var ag=0,Hd=1,lg=2;var Xo=1,cg=2,rl=3,no=0,bn=1,Hn=2,xr=0,ol=1,yr=2,Vd=3,Qd=4,Ag=5;var Yo=100,hg=101,ug=102,fg=103,dg=104,pg=200,mg=201,gg=202,vg=203,Wd=204,Xd=205,xg=206,yg=207,wg=208,bg=209,_g=210,Mg=211,Sg=212,Tg=213,Eg=214,dh=0,ph=1,mh=2,Ya=3,gh=4,vh=5,xh=6,yh=7,Vh=0,Cg=1,Pg=2,Ks=0,Pc=1,Bc=2,Rc=3,Ic=4,Dc=5,Lc=6,qo=7,Dd="attached",Bg="detached",Yd=300,Ko=301,al=302,Qh=303,Wh=304,Yr=1e3,Qs=1001,wh=1002,Gn=1003,Rg=1004;var Fc=1005;var _i=1006,Xh=1007;var Ds=1008;var Vi=1009,qd=1010,Kd=1011,ll=1012,Yh=1013,Ls=1014,rs=1015,Pn=1016,qh=1017,Kh=1018,Jo=1020,Jd=35902,Zd=35899,jd=1021,$d=1022,ps=1023,mr=1026,wr=1027,Jh=1028,Zh=1029,io=1030,jh=1031;var $h=1033,zc=33776,kc=33777,Uc=33778,Nc=33779,tu=35840,eu=35841,nu=35842,iu=35843,su=36196,ru=37492,ou=37496,au=37488,lu=37489,Oc=37490,cu=37491,Au=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,vu=37816,xu=37817,yu=37818,wu=37819,bu=37820,_u=37821,Mu=36492,Su=36494,Tu=36495,Eu=36283,Cu=36284,Gc=36285,Pu=36286;var lc=2300,bh=2301,uh=2302,Ld=2303,Fd=2400,zd=2401,kd=2402;var Ig=3200;var Hc=0,Dg=1,br="",Kn="srgb",cc="srgb-linear",Ac="linear",Me="srgb";var fh=7680;var Lg=519,Fg=512,zg=513,kg=514,tp=515,Ug=516,Ng=517,ep=518,np=519,ip=35044;var sp="300 es",ds=2e3,qa=2001;function oy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Og(){let i=hc("canvas");return i.style.display="block",i}var S0={},Ka=null;function uc(...i){let t="THREE."+i.shift();Ka?Ka("log",t,...i):console.log(t,...i)}function Gg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Gg(i);let t="THREE."+i.shift();if(Ka)Ka("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Gg(i);let t="THREE."+i.shift();if(Ka)Ka("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function rc(...i){let t=i.join(" ");t in S0||(S0[t]=!0,Wt(...i))}function Hg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vg={[dh]:dh,[mh]:xh,[gh]:gh,[Ya]:vh,[ph]:ph,[xh]:mh,[yh]:yh,[vh]:Ya},Ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T0=1234567,oc=Math.PI/180,Ja=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function rp(i,t){return(i%t+t)%t}function ly(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cy(i,t,e){return i!==t?(e-i)/(t-i):0}function ac(i,t,e){return(1-e)*i+e*t}function Ay(i,t,e,n){return ac(i,t,1-Math.exp(-e*n))}function hy(i,t=1){return t-Math.abs(rp(i,t*2)-t)}function uy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function py(i,t){return i+Math.random()*(t-i)}function my(i){return i*(.5-Math.random())}function gy(i){i!==void 0&&(T0=i);let t=T0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vy(i){return i*oc}function xy(i){return i*Ja}function yy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function by(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),A=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*A,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*A,a*l);break;case"XZX":i.set(a*A,c*d,c*f,a*l);break;case"YXY":i.set(c*f,a*A,c*d,a*l);break;case"ZYZ":i.set(c*d,c*f,a*A,a*l);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,t){if(t.constructor===Float32Array)return i;let e=Bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lp(i,t){if(t.constructor===Float32Array)return i;let e=Bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vc={DEG2RAD:oc,RAD2DEG:Ja,generateUUID:_r,clamp:xe,euclideanModulo:rp,mapLinear:ly,inverseLerp:cy,lerp:ac,damp:Ay,pingpong:hy,smoothstep:uy,smootherstep:fy,randInt:dy,randFloat:py,randFloatSpread:my,seededRandom:gy,degToRad:vy,radToDeg:xy,isPowerOfTwo:yy,ceilPowerOfTwo:wy,floorPowerOfTwo:op,setQuaternionFromProperEuler:by,normalize:lp,denormalize:ap},fp=class fp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;var Ft=fp,ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],A=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],d=r[o+2],g=r[o+3];if(u!==g||c!==h||l!==f||A!==d){let p=c*h+l*f+A*d+u*g;p<0&&(h=-h,f=-f,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let w=Math.acos(p),x=Math.sin(w);m=Math.sin(m*w)/x,a=Math.sin(a*w)/x,c=c*m+h*a,l=l*m+f*a,A=A*m+d*a,u=u*m+g*a}else{c=c*m+h*a,l=l*m+f*a,A=A*m+d*a,u=u*m+g*a;let w=1/Math.sqrt(c*c+l*l+A*A+u*u);c*=w,l*=w,A*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],A=n[s+3],u=r[o],h=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+A*u+c*f-l*h,t[e+1]=c*d+A*h+l*u-a*f,t[e+2]=l*d+A*f+a*h-c*u,t[e+3]=A*d-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),A=a(s/2),u=a(r/2),h=c(n/2),f=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=h*A*u+l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u-h*f*d;break;case"YXZ":this._x=h*A*u+l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u+h*f*d;break;case"ZXY":this._x=h*A*u-l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u-h*f*d;break;case"ZYX":this._x=h*A*u-l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u+h*f*d;break;case"YZX":this._x=h*A*u+l*f*d,this._y=l*f*u+h*A*d,this._z=l*A*d-h*f*u,this._w=l*A*u-h*f*d;break;case"XZY":this._x=h*A*u-l*f*d,this._y=l*f*u-h*A*d,this._z=l*A*d+h*f*u,this._w=l*A*u+h*f*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],A=e[6],u=e[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(A-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+o*a+s*l-r*c,this._y=s*A+o*c+r*a-n*l,this._z=r*A+o*l+n*c-s*a,this._w=o*A-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dp=class dp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(E0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(E0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),A=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*A,this.y=n+c*A+a*l-r*u,this.z=s+c*u+r*A-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ad.copy(this).projectOnVector(t),this.sub(Ad)}reflect(t){return this.sub(Ad.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dp.prototype.isVector3=!0;var U=dp,Ad=new U,E0=new ln,pp=class pp{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=o,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],A=n[4],u=n[7],h=n[2],f=n[5],d=n[8],g=s[0],p=s[3],m=s[6],w=s[1],x=s[4],y=s[7],E=s[2],T=s[5],v=s[8];return r[0]=o*g+a*w+c*E,r[3]=o*p+a*x+c*T,r[6]=o*m+a*y+c*v,r[1]=l*g+A*w+u*E,r[4]=l*p+A*x+u*T,r[7]=l*m+A*y+u*v,r[2]=h*g+f*w+d*E,r[5]=h*p+f*x+d*T,r[8]=h*m+f*y+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8];return e*o*A-e*a*l-n*r*A+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],u=A*o-a*l,h=a*c-A*r,f=l*r-o*c,d=e*u+n*h+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*l-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(A*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hd.makeScale(t,e)),this}rotate(t){return rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hd.makeRotation(-t)),this}translate(t,e){return rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;var te=pp,hd=new te,C0=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P0=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _y(){let i={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Xa(s.r),s.g=Xa(s.g),s.b=Xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===br?Ac:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cc]:{primaries:t,whitePoint:n,transfer:Ac,toXYZ:C0,fromXYZ:P0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:C0,fromXYZ:P0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}var pe=_y();function pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ca,_h=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ca===void 0&&(Ca=hc("canvas")),Ca.width=t.width,Ca.height=t.height;let s=Ca.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ca}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pr(e[n]/255)*255):e[n]=pr(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},My=0,Za=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ud(s[o].image)):r.push(ud(s[o]))}else r=ud(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ud(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Sy=0,fd=new U,Zn=class i extends Ws{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qs,s=Qs,r=_i,o=Ds,a=ps,c=Vi,l=i.DEFAULT_ANISOTROPY,A=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=_r(),this.name="",this.source=new Za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fd).x}get height(){return this.source.getSize(fd).y}get depth(){return this.source.getSize(fd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case wh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case wh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Yd;Zn.DEFAULT_ANISOTROPY=1;var mp=class mp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],u=c[8],h=c[1],f=c[5],d=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(A-h)<.01&&Math.abs(u-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(A+h)<.1&&Math.abs(u+g)<.1&&Math.abs(d+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,E=(m+1)/2,T=(A+h)/4,v=(u+g)/4,S=(d+p)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-d)*(p-d)+(u-g)*(u-g)+(h-A)*(h-A));return Math.abs(w)<.001&&(w=1),this.x=(p-d)/w,this.y=(u-g)/w,this.z=(h-A)/w,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;var Le=mp,Mh=class extends Ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Za(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Mh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fc=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hh=class Hh{constructor(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,p)}set(t,e,n,s,r,o,a,c,l,A,u,h,f,d,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=A,m[10]=u,m[14]=h,m[3]=f,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pa.setFromMatrixColumn(t,0).length(),r=1/Pa.setFromMatrixColumn(t,1).length(),o=1/Pa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*A,f=o*u,d=a*A,g=a*u;e[0]=c*A,e[4]=-c*u,e[8]=l,e[1]=f+d*l,e[5]=h-g*l,e[9]=-a*c,e[2]=g-h*l,e[6]=d+f*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*A,f=c*u,d=l*A,g=l*u;e[0]=h+g*a,e[4]=d*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*A,e[9]=-a,e[2]=f*a-d,e[6]=g+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*A,f=c*u,d=l*A,g=l*u;e[0]=h-g*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*A,e[9]=g-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*A,f=o*u,d=a*A,g=a*u;e[0]=c*A,e[4]=d*l-f,e[8]=h*l+g,e[1]=c*u,e[5]=g*l+h,e[9]=f*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,f=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=g-h*u,e[8]=d*u+f,e[1]=u,e[5]=o*A,e[9]=-a*A,e[2]=-l*A,e[6]=f*u+d,e[10]=h-g*u}else if(t.order==="XZY"){let h=o*c,f=o*l,d=a*c,g=a*l;e[0]=c*A,e[4]=-u,e[8]=l*A,e[1]=h*u+g,e[5]=o*A,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*A,e[10]=g*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ty,t,Ey)}lookAt(t,e,n){let s=this.elements;return es.subVectors(t,e),es.lengthSq()===0&&(es.z=1),es.normalize(),Hr.crossVectors(n,es),Hr.lengthSq()===0&&(Math.abs(n.z)===1?es.x+=1e-4:es.z+=1e-4,es.normalize(),Hr.crossVectors(n,es)),Hr.normalize(),NA.crossVectors(es,Hr),s[0]=Hr.x,s[4]=NA.x,s[8]=es.x,s[1]=Hr.y,s[5]=NA.y,s[9]=es.y,s[2]=Hr.z,s[6]=NA.z,s[10]=es.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],A=n[1],u=n[5],h=n[9],f=n[13],d=n[2],g=n[6],p=n[10],m=n[14],w=n[3],x=n[7],y=n[11],E=n[15],T=s[0],v=s[4],S=s[8],F=s[12],P=s[1],R=s[5],N=s[9],O=s[13],B=s[2],Q=s[6],J=s[10],q=s[14],rt=s[3],D=s[7],H=s[11],K=s[15];return r[0]=o*T+a*P+c*B+l*rt,r[4]=o*v+a*R+c*Q+l*D,r[8]=o*S+a*N+c*J+l*H,r[12]=o*F+a*O+c*q+l*K,r[1]=A*T+u*P+h*B+f*rt,r[5]=A*v+u*R+h*Q+f*D,r[9]=A*S+u*N+h*J+f*H,r[13]=A*F+u*O+h*q+f*K,r[2]=d*T+g*P+p*B+m*rt,r[6]=d*v+g*R+p*Q+m*D,r[10]=d*S+g*N+p*J+m*H,r[14]=d*F+g*O+p*q+m*K,r[3]=w*T+x*P+y*B+E*rt,r[7]=w*v+x*R+y*Q+E*D,r[11]=w*S+x*N+y*J+E*H,r[15]=w*F+x*O+y*q+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],A=t[2],u=t[6],h=t[10],f=t[14],d=t[3],g=t[7],p=t[11],m=t[15],w=c*f-l*h,x=a*f-l*u,y=a*h-c*u,E=o*f-l*A,T=o*h-c*A,v=o*u-a*A;return e*(g*w-p*x+m*y)-n*(d*w-p*E+m*T)+s*(d*x-g*E+m*v)-r*(d*y-g*T+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],A=t[10];return e*(o*A-a*l)-n*(r*A-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],A=t[8],u=t[9],h=t[10],f=t[11],d=t[12],g=t[13],p=t[14],m=t[15],w=e*a-n*o,x=e*c-s*o,y=e*l-r*o,E=n*c-s*a,T=n*l-r*a,v=s*l-r*c,S=A*g-u*d,F=A*p-h*d,P=A*m-f*d,R=u*p-h*g,N=u*m-f*g,O=h*m-f*p,B=w*O-x*N+y*R+E*P-T*F+v*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/B;return t[0]=(a*O-c*N+l*R)*Q,t[1]=(s*N-n*O-r*R)*Q,t[2]=(g*v-p*T+m*E)*Q,t[3]=(h*T-u*v-f*E)*Q,t[4]=(c*P-o*O-l*F)*Q,t[5]=(e*O-s*P+r*F)*Q,t[6]=(p*y-d*v-m*x)*Q,t[7]=(A*v-h*y+f*x)*Q,t[8]=(o*N-a*P+l*S)*Q,t[9]=(n*P-e*N-r*S)*Q,t[10]=(d*T-g*y+m*w)*Q,t[11]=(u*y-A*T-f*w)*Q,t[12]=(a*F-o*R-c*S)*Q,t[13]=(e*R-n*F+s*S)*Q,t[14]=(g*x-d*E-p*w)*Q,t[15]=(A*E-u*x+h*w)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,A=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,A*a+n,A*c-s*o,0,l*c-s*a,A*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,A=o+o,u=a+a,h=r*l,f=r*A,d=r*u,g=o*A,p=o*u,m=a*u,w=c*l,x=c*A,y=c*u,E=n.x,T=n.y,v=n.z;return s[0]=(1-(g+m))*E,s[1]=(f+y)*E,s[2]=(d-x)*E,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(h+m))*T,s[6]=(p+w)*T,s[7]=0,s[8]=(d+x)*v,s[9]=(p-w)*v,s[10]=(1-(h+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Pa.set(s[0],s[1],s[2]).length(),a=Pa.set(s[4],s[5],s[6]).length(),c=Pa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Es.copy(this);let l=1/o,A=1/a,u=1/c;return Es.elements[0]*=l,Es.elements[1]*=l,Es.elements[2]*=l,Es.elements[4]*=A,Es.elements[5]*=A,Es.elements[6]*=A,Es.elements[8]*=u,Es.elements[9]*=u,Es.elements[10]*=u,e.setFromRotationMatrix(Es),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ds,c=!1){let l=this.elements,A=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(c)d=r/(o-r),g=o*r/(o-r);else if(a===ds)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ds,c=!1){let l=this.elements,A=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),d,g;if(c)d=1/(o-r),g=o/(o-r);else if(a===ds)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===qa)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=A,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hh.prototype.isMatrix4=!0;var Xt=Hh,Pa=new U,Es=new Xt,Ty=new U(0,0,0),Ey=new U(1,1,1),Hr=new U,NA=new U,es=new U,B0=new Xt,R0=new ln,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],A=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return B0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(B0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return R0.setFromEuler(this),this.setFromQuaternion(R0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var dc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cy=0,I0=new U,Ba=new ln,cr=new Xt,OA=new U,Kl=new U,Py=new U,By=new ln,D0=new U(1,0,0),L0=new U(0,1,0),F0=new U(0,0,1),z0={type:"added"},Ry={type:"removed"},Ra={type:"childadded",child:null},dd={type:"childremoved",child:null},dn=class i extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Oi,n=new ln,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new te}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.premultiply(Ba),this}rotateX(t){return this.rotateOnAxis(D0,t)}rotateY(t){return this.rotateOnAxis(L0,t)}rotateZ(t){return this.rotateOnAxis(F0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(D0,t)}translateY(t){return this.translateOnAxis(L0,t)}translateZ(t){return this.translateOnAxis(F0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?OA.copy(t):OA.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(Kl,OA,this.up):cr.lookAt(OA,Kl,this.up),this.quaternion.setFromRotationMatrix(cr),s&&(cr.extractRotation(s.matrixWorld),Ba.setFromRotationMatrix(cr),this.quaternion.premultiply(Ba.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(z0),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ry),dd.child=t,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cr.multiply(t.parent.matrixWorld)),t.applyMatrix4(cr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(z0),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kl,t,Py),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kl,By,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),A=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let c=[];for(let l in a){let A=a[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new U(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iy={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let A=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=A.position.distanceTo(u.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vr={h:0,s:0,l:0},GA={h:0,s:0,l:0};function pd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=rp(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pd(o,r,t+1/3),this.g=pd(o,r,t),this.b=pd(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kn){let n=Qg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}copyLinearToSRGB(t){return this.r=Xa(t.r),this.g=Xa(t.g),this.b=Xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kn){return pe.workingToColorSpace(ui.copy(this),t),Math.round(xe(ui.r*255,0,255))*65536+Math.round(xe(ui.g*255,0,255))*256+Math.round(xe(ui.b*255,0,255))}getHexString(t=Kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(ui.copy(this),e);let n=ui.r,s=ui.g,r=ui.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,A=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=A<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Kn){pe.workingToColorSpace(ui.copy(this),t);let e=ui.r,n=ui.g,s=ui.b;return t!==Kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vr),this.setHSL(Vr.h+t,Vr.s+e,Vr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vr),t.getHSL(GA);let n=ac(Vr.h,GA.h,e),s=ac(Vr.s,GA.s,e),r=ac(Vr.l,GA.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new Mt;Mt.NAMES=Qg;var No=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cs=new U,Ar=new U,md=new U,hr=new U,Ia=new U,Da=new U,k0=new U,gd=new U,vd=new U,xd=new U,yd=new Le,wd=new Le,bd=new Le,dr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cs.subVectors(t,e),s.cross(Cs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cs.subVectors(s,e),Ar.subVectors(n,e),md.subVectors(t,e);let o=Cs.dot(Cs),a=Cs.dot(Ar),c=Cs.dot(md),l=Ar.dot(Ar),A=Ar.dot(md),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-a*A)*h,d=(o*A-a*c)*h;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hr.x),c.addScaledVector(o,hr.y),c.addScaledVector(a,hr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return yd.setScalar(0),wd.setScalar(0),bd.setScalar(0),yd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,n),bd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yd,r.x),o.addScaledVector(wd,r.y),o.addScaledVector(bd,r.z),o}static isFrontFacing(t,e,n,s){return Cs.subVectors(n,e),Ar.subVectors(t,e),Cs.cross(Ar).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cs.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),Cs.cross(Ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ia.subVectors(s,n),Da.subVectors(r,n),gd.subVectors(t,n);let c=Ia.dot(gd),l=Da.dot(gd);if(c<=0&&l<=0)return e.copy(n);vd.subVectors(t,s);let A=Ia.dot(vd),u=Da.dot(vd);if(A>=0&&u<=A)return e.copy(s);let h=c*u-A*l;if(h<=0&&c>=0&&A<=0&&c-A>0)return o=c/(c-A),e.copy(n).addScaledVector(Ia,o);xd.subVectors(t,r);let f=Ia.dot(xd),d=Da.dot(xd);if(d>=0&&f<=d)return e.copy(r);let g=f*l-c*d;if(g<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Da,a);let p=A*d-f*u;if(p<=0&&u-A>=0&&f-d>=0)return k0.subVectors(r,s),a=(u-A)/(u-A+(f-d)),e.copy(s).addScaledVector(k0,a);let m=1/(p+g+h);return o=g*m,a=h*m,e.copy(n).addScaledVector(Ia,o).addScaledVector(Da,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rs=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ps.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ps.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ps.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ps):Ps.fromBufferAttribute(r,o),Ps.applyMatrix4(t.matrixWorld),this.expandByPoint(Ps);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),HA.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),HA.copy(n.boundingBox)),HA.applyMatrix4(t.matrixWorld),this.union(HA)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ps),Ps.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jl),VA.subVectors(this.max,Jl),La.subVectors(t.a,Jl),Fa.subVectors(t.b,Jl),za.subVectors(t.c,Jl),Qr.subVectors(Fa,La),Wr.subVectors(za,Fa),Fo.subVectors(La,za);let e=[0,-Qr.z,Qr.y,0,-Wr.z,Wr.y,0,-Fo.z,Fo.y,Qr.z,0,-Qr.x,Wr.z,0,-Wr.x,Fo.z,0,-Fo.x,-Qr.y,Qr.x,0,-Wr.y,Wr.x,0,-Fo.y,Fo.x,0];return!_d(e,La,Fa,za,VA)||(e=[1,0,0,0,1,0,0,0,1],!_d(e,La,Fa,za,VA))?!1:(QA.crossVectors(Qr,Wr),e=[QA.x,QA.y,QA.z],_d(e,La,Fa,za,VA))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ps).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ps).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ur=[new U,new U,new U,new U,new U,new U,new U,new U],Ps=new U,HA=new Rs,La=new U,Fa=new U,za=new U,Qr=new U,Wr=new U,Fo=new U,Jl=new U,VA=new U,QA=new U,zo=new U;function _d(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zo.fromArray(i,r);let a=s.x*Math.abs(zo.x)+s.y*Math.abs(zo.y)+s.z*Math.abs(zo.z),c=t.dot(zo),l=e.dot(zo),A=n.dot(zo);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>a)return!1}return!0}var wn=new U,WA=new Ft,Dy=0,he=class extends Ws{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=rs,this.version=0,this._normalizationScale=t!==void 0?Bu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)WA.fromBufferAttribute(this,e),WA.applyMatrix3(t),this.setXY(e,WA.x,WA.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.array)}};var pc=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mc=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ly=new Rs,Zl=new U,Md=new U,Gi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ly.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zl.subVectors(t,this.center);let e=Zl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Md.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zl.copy(t.center).add(Md)),this.expandByPoint(Zl.copy(t.center).sub(Md))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fy=0,fs=new Xt,Sd=new dn,ka=new U,ns=new Rs,jl=new Rs,On=new U,Fe=class i extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oy(t)?mc:pc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,e,n){return fs.makeTranslation(t,e,n),this.applyMatrix4(fs),this}scale(t,e,n){return fs.makeScale(t,e,n),this.applyMatrix4(fs),this}lookAt(t){return Sd.lookAt(t),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ka).negate(),this.translate(ka.x,ka.y,ka.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ns.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,ns.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,ns.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(ns.min),this.boundingBox.expandByPoint(ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ns.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jl.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(ns.min,jl.min),ns.expandByPoint(On),On.addVectors(ns.max,jl.max),ns.expandByPoint(On)):(ns.expandByPoint(jl.min),ns.expandByPoint(jl.max))}ns.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,A=a.count;l<A;l++)On.fromBufferAttribute(a,l),c&&(ka.fromBufferAttribute(t,l),On.add(ka)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new U,c[F]=new U;let A=new U,u=new U,h=new U,f=new Ft,d=new Ft,g=new Ft,p=new U,m=new U;function w(F,P,R){l[F]=l[P]=l[R]=1,A.fromBufferAttribute(n,F),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),u.sub(A),h.sub(A),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(N),a[F].add(p),a[P].add(p),a[R].add(p),c[F].add(m),c[P].add(m),c[R].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let F=0,P=x.length;F<P;++F){let R=x[F],N=R.start,O=R.count;for(let B=N,Q=N+O;B<Q;B+=3)w(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new U,E=new U,T=new U,v=new U;function S(F){T.fromBufferAttribute(s,F),v.copy(T);let P=a[F];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(v,P);let N=E.dot(c[F])<0?-1:1;o.setXYZW(F,y.x,y.y,y.z,N)}for(let F=0,P=n.count;F<P;++F)l[F]&&S(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,A=new U,u=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){let d=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(A),c.add(A),l.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),A.subVectors(o,r),u.subVectors(s,r),A.cross(u),n.setXYZ(h+0,A.x,A.y,A.z),n.setXYZ(h+1,A.x,A.y,A.z),n.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,c){let l=a.array,A=a.itemSize,u=a.normalized,h=new l.constructor(c.length*A),f=0,d=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*A;for(let m=0;m<A;m++)h[d++]=l[f++]}return new he(h,A,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let A=0,u=l.length;A<u;A++){let h=l[A],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],u=r[l];for(let h=0,f=u.length;h<f;h++)A.push(u[h].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,A=o.length;l<A;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ip,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=U0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=U0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function U0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_r()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bi=new U,Kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.data.array)}},Td=new U,zy=new U,ky=new te,Bs=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Td.subVectors(n,e).cross(zy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ky.getNormalMatrix(t),s=this.coplanarPoint(Td).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Uy=0,Is=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=ol,this.side=no,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=Yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Go=class extends Is{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ua,$l=new U,Na=new U,Oa=new U,Ga=new Ft,tc=new Ft,Wg=new Xt,XA=new U,ec=new U,YA=new U,N0=new Ft,Ed=new Ft,O0=new Ft,$a=class extends dn{constructor(t=new Go){if(super(),this.isSprite=!0,this.type="Sprite",Ua===void 0){Ua=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(e,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new Kr(n,3,0,!1)),Ua.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=Ua,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Na.setFromMatrixScale(this.matrixWorld),Wg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Oa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qA(XA.set(-.5,-.5,0),Oa,o,Na,s,r),qA(ec.set(.5,-.5,0),Oa,o,Na,s,r),qA(YA.set(.5,.5,0),Oa,o,Na,s,r),N0.set(0,0),Ed.set(1,0),O0.set(1,1);let a=t.ray.intersectTriangle(XA,ec,YA,!1,$l);if(a===null&&(qA(ec.set(-.5,.5,0),Oa,o,Na,s,r),Ed.set(0,1),a=t.ray.intersectTriangle(XA,YA,ec,!1,$l),a===null))return;let c=t.ray.origin.distanceTo($l);c<t.near||c>t.far||e.push({distance:c,point:$l.clone(),uv:dr.getInterpolation($l,XA,ec,YA,N0,Ed,O0,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function qA(i,t,e,n,s,r){Ga.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(tc.x=r*Ga.x-s*Ga.y,tc.y=s*Ga.x+r*Ga.y):tc.copy(Ga),i.copy(t),i.x+=tc.x,i.y+=tc.y,i.applyMatrix4(Wg)}var fr=new U,Cd=new U,KA=new U,JA=new U,tl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,e),fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cd.copy(t).add(e).multiplyScalar(.5),KA.copy(e).sub(t).normalize(),JA.copy(this.origin).sub(Cd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(KA),a=JA.dot(this.direction),c=-JA.dot(KA),l=JA.lengthSq(),A=Math.abs(1-o*o),u,h,f,d;if(A>0)if(u=o*c-a,h=o*a-c,d=r*A,u>=0)if(h>=-d)if(h<=d){let g=1/A;u*=g,h*=g,f=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-d?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=d?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cd).addScaledVector(KA,h),f}intersectSphere(t,e){if(t.radius<0)return null;fr.subVectors(t.center,this.origin);let n=fr.dot(this.direction),s=fr.dot(fr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,A=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),A>=0?(r=(t.min.y-h.y)*A,o=(t.max.y-h.y)*A):(r=(t.max.y-h.y)*A,o=(t.min.y-h.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,A=a.z,u=t.x-o.x,h=t.y-o.y,f=t.z-o.z,d=e.x-o.x,g=e.y-o.y,p=e.z-o.z,m=n.x-o.x,w=n.y-o.y,x=n.z-o.z,y=Math.abs(c),E=Math.abs(l),T=Math.abs(A),v,S,F,P,R,N,O,B,Q,J,q,rt;if(y>=E&&y>=T?(F=c,N=u,Q=d,rt=m,c>=0?(v=l,S=A,P=h,R=f,O=g,B=p,J=w,q=x):(v=A,S=l,P=f,R=h,O=p,B=g,J=x,q=w)):E>=T?(F=l,N=h,Q=g,rt=w,l>=0?(v=A,S=c,P=f,R=u,O=p,B=d,J=x,q=m):(v=c,S=A,P=u,R=f,O=d,B=p,J=m,q=x)):(F=A,N=f,Q=p,rt=x,A>=0?(v=c,S=l,P=u,R=h,O=d,B=g,J=m,q=w):(v=l,S=c,P=h,R=u,O=g,B=d,J=w,q=m)),F===0)return null;let D=v/F,H=S/F,K=1/F,ot=P-D*N,Ct=R-H*N,Z=O-D*Q,at=B-H*Q,ut=J-D*rt,Bt=q-H*rt,_t=ut*at-Bt*Z,Zt=ot*Bt-Ct*ut,Ge=Z*Ct-at*ot;if(s){if(_t<0||Zt<0||Ge<0)return null}else if((_t<0||Zt<0||Ge<0)&&(_t>0||Zt>0||Ge>0))return null;let Ut=_t+Zt+Ge;if(Ut===0)return null;let ce=K*(_t*N+Zt*Q+Ge*rt);return(Ut>0?ce<0:ce>0)?null:this.at(ce/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},G0=new Xt,ko=new tl,ZA=new Gi,H0=new U,jA=new U,$A=new U,th=new U,Pd=new U,eh=new U,V0=new U,nh=new U,Ee=class extends dn{constructor(t=new Fe,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){eh.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let A=a[c],u=r[c];A!==0&&(Pd.fromBufferAttribute(u,t),o?eh.addScaledVector(Pd,A):eh.addScaledVector(Pd.sub(e),A))}e.add(eh)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ZA.copy(n.boundingSphere),ZA.applyMatrix4(r),ko.copy(t.ray).recast(t.near),!(ZA.containsPoint(ko.origin)===!1&&(ko.intersectSphere(ZA,H0)===null||ko.origin.distanceToSquared(H0)>(t.far-t.near)**2))&&(G0.copy(r).invert(),ko.copy(t.ray).applyMatrix4(G0),!(n.boundingBox!==null&&ko.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ko)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let p=h[d],m=o[p.materialIndex],w=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,E=x;y<E;y+=3){let T=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);s=ih(this,m,t,n,l,A,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let w=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);s=ih(this,o,t,n,l,A,u,w,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let p=h[d],m=o[p.materialIndex],w=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=w,E=x;y<E;y+=3){let T=y,v=y+1,S=y+2;s=ih(this,m,t,n,l,A,u,T,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let p=d,m=g;p<m;p+=3){let w=p,x=p+1,y=p+2;s=ih(this,o,t,n,l,A,u,w,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ny(i,t,e,n,s,r,o,a){let c;if(t.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===no,a),c===null)return null;nh.copy(a),nh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(nh);return l<e.near||l>e.far?null:{distance:l,point:nh.clone(),object:i}}function ih(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,jA),i.getVertexPosition(c,$A),i.getVertexPosition(l,th);let A=Ny(i,t,e,n,jA,$A,th,V0);if(A){let u=new U;dr.getBarycoord(V0,jA,$A,th,u),s&&(A.uv=dr.getInterpolatedAttribute(s,a,c,l,u,new Ft)),r&&(A.uv1=dr.getInterpolatedAttribute(r,a,c,l,u,new Ft)),o&&(A.normal=dr.getInterpolatedAttribute(o,a,c,l,u,new U),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new U,materialIndex:0};dr.getNormal(jA,$A,th,h.normal),A.face=h,A.barycoord=u}return A}var nc=new Le,Q0=new Le,W0=new Le,Oy=new Le,X0=new Xt,sh=new U,Bd=new Gi,Y0=new Xt,Rd=new tl,gc=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dd,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sh),this.boundingBox.expandByPoint(sh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sh),this.boundingSphere.expandByPoint(sh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bd.copy(this.boundingSphere),Bd.applyMatrix4(s),t.ray.intersectsSphere(Bd)!==!1&&(Y0.copy(s).invert(),Rd.copy(t.ray).applyMatrix4(Y0),!(this.boundingBox!==null&&Rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Q0.fromBufferAttribute(s.attributes.skinIndex,t),W0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(nc.copy(e),e.set(0,0,0,0)):(nc.set(e.x,e.y,e.z,1),e.set(0,0,0)),nc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=W0.getComponent(r);if(o!==0){let a=Q0.getComponent(r);X0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Oy.copy(nc).applyMatrix4(X0),o)}}return e.isVector4&&(e.w=nc.w),e.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},el=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Gn,A=Gn,u,h){super(null,o,a,c,l,A,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},q0=new Xt,Gy=new Xt,vc=class i{constructor(t=[],e=[]){this.uuid=_r(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Gy;q0.multiplyMatrices(a,e[r]),q0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new el(e,t,t,ps,rs);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Wt("Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Hi=class extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ha=new Xt,K0=new Xt,rh=[],J0=new Rs,Hy=new Xt,ic=new Ee,sc=new Gi,Vo=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ha),J0.copy(t.boundingBox).applyMatrix4(Ha),this.boundingBox.union(J0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ha),sc.copy(t.boundingSphere).applyMatrix4(Ha),this.boundingSphere.union(sc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ic.geometry=this.geometry,ic.material=this.material,ic.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),t.ray.intersectsSphere(sc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ha),K0.multiplyMatrices(n,Ha),ic.matrixWorld=K0,ic.raycast(t,rh);for(let o=0,a=rh.length;o<a;o++){let c=rh[o];c.instanceId=r,c.object=this,e.push(c)}rh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(s*this.count),s,this.count,Jh,rs));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uo=new Gi,Vy=new Ft(.5,.5),oh=new U,Jr=class{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,o=new Bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ds,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],A=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],p=r[10],m=r[11],w=r[12],x=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,f-A,m-d,E-w).normalize(),s[1].setComponents(l+o,f+A,m+d,E+w).normalize(),s[2].setComponents(l+a,f+u,m+g,E+x).normalize(),s[3].setComponents(l-a,f-u,m-g,E-x).normalize(),n)s[4].setComponents(c,h,p,y).normalize(),s[5].setComponents(l-c,f-h,m-p,E-y).normalize();else if(s[4].setComponents(l-c,f-h,m-p,E-y).normalize(),e===ds)s[5].setComponents(l+c,f+h,m+p,E+y).normalize();else if(e===qa)s[5].setComponents(c,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Uo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Uo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Uo)}intersectsSprite(t){Uo.center.set(0,0,0);let e=Vy.distanceTo(t.center);return Uo.radius=.7071067811865476+e,Uo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Uo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oh.x=s.normal.x>0?t.max.x:t.min.x,oh.y=s.normal.y>0?t.max.y:t.min.y,oh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Z0=new Xt,Th=class i{constructor(){this.coordinateSystem=ds,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Z0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jr),n[s].setFromProjectionMatrix(Z0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Eh=class extends Is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j0=new Xt,Ud=new tl,ah=new Gi,lh=new U,xc=class extends dn{constructor(t=new Fe,e=new Eh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ah.copy(n.boundingSphere),ah.applyMatrix4(s),ah.radius+=r,t.ray.intersectsSphere(ah)===!1)return;j0.copy(s).invert(),Ud.copy(t.ray).applyMatrix4(j0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let d=h,g=f;d<g;d++){let p=l.getX(d);lh.fromBufferAttribute(u,p),$0(lh,p,c,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=h,g=f;d<g;d++)lh.fromBufferAttribute(u,d),$0(lh,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $0(i,t,e,n,s,r,o){let a=Ud.distanceSqToPoint(i);if(a<e){let c=new U;Ud.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yc=class extends Zn{constructor(t=[],e=Ko,n,s,r,o,a,c,l,A){super(t,e,n,s,r,o,a,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gr=class extends Zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vr=class extends Zn{constructor(t,e,n=Ls,s,r,o,a=Gn,c=Gn,l,A=mr,u=1){if(A!==mr&&A!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wc=class extends vr{constructor(t,e=Ls,n=Ko,s,r,o=Gn,a=Gn,c,l=mr){let A={width:t,height:t,depth:1},u=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},bc=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fi=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],A=[],u=[],h=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(A,3)),this.setAttribute("uv",new Ne(u,2));function d(g,p,m,w,x,y,E,T,v,S,F){let P=y/v,R=E/S,N=y/2,O=E/2,B=T/2,Q=v+1,J=S+1,q=0,rt=0,D=new U;for(let H=0;H<J;H++){let K=H*R-O;for(let ot=0;ot<Q;ot++){let Ct=ot*P-N;D[g]=Ct*w,D[p]=K*x,D[m]=B,l.push(D.x,D.y,D.z),D[g]=0,D[p]=0,D[m]=T>0?1:-1,A.push(D.x,D.y,D.z),u.push(ot/v),u.push(1-H/S),q+=1}}for(let H=0;H<S;H++)for(let K=0;K<v;K++){let ot=h+K+Q*H,Ct=h+K+Q*(H+1),Z=h+(K+1)+Q*(H+1),at=h+(K+1)+Q*H;c.push(ot,Ct,at),c.push(Ct,Z,at),rt+=6}a.addGroup(f,rt,F),f+=rt,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zr=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,A=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),A.x=(o[h]/t+1)/2,A.y=(o[h+1]/t+1)/2,c.push(A.x,A.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},is=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let A=[],u=[],h=[],f=[],d=0,g=[],p=n/2,m=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(A),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2));function w(){let y=new U,E=new U,T=0,v=(e-t)/n;for(let S=0;S<=r;S++){let F=[],P=S/r,R=P*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,B=O*c+a,Q=Math.sin(B),J=Math.cos(B);E.x=R*Q,E.y=-P*n+p,E.z=R*J,u.push(E.x,E.y,E.z),y.set(Q,v,J).normalize(),h.push(y.x,y.y,y.z),f.push(O,1-P),F.push(d++)}g.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let P=g[F][S],R=g[F+1][S],N=g[F+1][S+1],O=g[F][S+1];(t>0||F!==0)&&(A.push(P,R,O),T+=3),(e>0||F!==r-1)&&(A.push(R,N,O),T+=3)}l.addGroup(m,T,0),m+=T}function x(y){let E=d,T=new Ft,v=new U,S=0,F=y===!0?t:e,P=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),d++;let R=d;for(let N=0;N<=s;N++){let B=N/s*c+a,Q=Math.cos(B),J=Math.sin(B);v.x=F*J,v.y=p*P,v.z=F*Q,u.push(v.x,v.y,v.z),h.push(0,P,0),T.x=Q*.5+.5,T.y=J*.5*P+.5,f.push(T.x,T.y),d++}for(let N=0;N<s;N++){let O=E+N,B=R+N;y===!0?A.push(B,B+1,O):A.push(B+1,B,O),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class i extends is{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jn=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,A=c+1,u=t/a,h=e/c,f=[],d=[],g=[],p=[];for(let m=0;m<A;m++){let w=m*h-o;for(let x=0;x<l;x++){let y=x*u-r;d.push(y,-w,0),g.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<a;w++){let x=w+l*m,y=w+l*(m+1),E=w+1+l*(m+1),T=w+1+l*m;f.push(x,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nl=class i extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],A=[],u=t,h=(e-t)/s,f=new U,d=new Ft;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,A.push(d.x,d.y)}u+=h}for(let g=0;g<s;g++){let p=g*(n+1);for(let m=0;m<n;m++){let w=m+p,x=w,y=w+n+1,E=w+n+2,T=w+1;a.push(x,y,T),a.push(y,E,T)}}this.setIndex(a),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xs=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,A=[],u=new U,h=new U,f=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let w=[],x=m/n,y=o+x*a,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let F=S/e,P=s+F*r;u.x=-T*Math.cos(P),u.y=E,u.z=T*Math.sin(P),d.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),p.push(F+v,1-x),w.push(l++)}A.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let x=A[m][w+1],y=A[m][w],E=A[m+1][w],T=A[m+1][w+1];(m!==0||o>0)&&f.push(x,y,T),(m!==n-1||c<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Zo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tg(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function di(i){let t={};for(let e=0;e<i.length;e++){let n=Zo(i[e]);for(let s in n)t[s]=n[s]}return t}function tg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Mr={clone:Zo,merge:di},Wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wy,this.fragmentShader=Xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zo(t.uniforms),this.uniformsGroups=Qy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ys=class extends Is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qo=class extends Is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Vh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ch=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ph=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Va(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ch(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bh=class extends jr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fd,endingEnd:Fd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zd:r=t,a=2*e-n;break;case kd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zd:o=t,c=2*n-e;break;case kd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),g=d*d,p=g*d,m=-h*p+2*h*g-h*d,w=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*d+1,x=(-1-f)*p+(1.5+f)*g+.5*d,y=f*p-f*g;for(let E=0;E!==a;++E)r[E]=m*o[A+E]+w*o[l+E]+x*o[c+E]+y*o[u+E];return r}},Rh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=(n-e)/(s-e),u=1-A;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*A;return r}},Ih=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dh=class extends jr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,A=this.inTangents,u=this.outTangents;if(!A||!u){let d=(n-e)/(s-e),g=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*g+o[c+p]*d;return r}let h=a*2,f=t-1;for(let d=0;d!==a;++d){let g=o[l+d],p=o[c+d],m=f*h+d*2,w=u[m],x=u[m+1],y=t*h+d*2,E=A[y],T=A[y+1],v=qy(n,e,w,E,s);r[d]=Xg(v,g,x,T,p)}return r}};function Xg(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yy(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qy(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xg(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Yy(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Va(e,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Va(t.times,Array),values:Va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ch(t.settings)&&(n.settings={inTangents:Va(t.settings.inTangents,Array),outTangents:Va(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lc:e=this.InterpolantFactoryMethodDiscrete;break;case bh:e=this.InterpolantFactoryMethodLinear;break;case uh:e=this.InterpolantFactoryMethodSmooth;break;case Ld:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return uh;case this.InterpolantFactoryMethodBezier:return Ld}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ch(this.settings)&&(eg(this.settings.inTangents,t),eg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ch(this.settings)&&(ng(this.settings.inTangents,t),ng(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ay(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],A=t[a+1];if(l!==A&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[h+d]||g!==e[f+d]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ch(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ng(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ss.prototype.ValueTypeName="";ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=bh;var $r=class extends ss{constructor(t,e,n){super(t,e,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=lc;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Lh.prototype.ValueTypeName="color";var Fh=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};Fh.prototype.ValueTypeName="number";var zh=class extends jr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let A=l+a;l!==A;l+=4)ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mc=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zh(this.times,this.values,this.getValueSize(),t)}};Mc.prototype.ValueTypeName="quaternion";Mc.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends ss{constructor(t,e,n){super(t,e,n)}};to.prototype.ValueTypeName="string";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=lc;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}};kh.prototype.ValueTypeName="vector";var Uh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,u){return l.push(A,u),this},this.removeHandler=function(A){let u=l.indexOf(A);return u!==-1&&l.splice(u,2),this},this.getHandler=function(A){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],d=l[u+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yg=new Uh,Nh=class{constructor(t){this.manager=t!==void 0?t:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sc=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},eo=class extends Sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Id=new Xt,ig=new U,sg=new U,Oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ig.setFromMatrixPosition(t.matrixWorld),e.position.copy(ig),sg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Id,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===qa||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Id)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ah=new U,hh=new ln,Vs=new U,Tc=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ds,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ah,hh,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,hh,Vs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ah,hh,Vs),Vs.x===1&&Vs.y===1&&Vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ah,hh,Vs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xr=new U,rg=new Ft,og=new Ft,Jn=class extends Tc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,e){return this.getViewBounds(t,rg,og),e.subVectors(og,rg)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wo=class extends Tc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=A*this.view.offsetY,c=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nd=class extends Oh{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Nd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ec=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qa=-90,Wa=1,sl=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(Qa,Wa,t,e);s.layers=this.layers,this.add(s);let r=new Jn(Qa,Wa,t,e);r.layers=this.layers,this.add(r);let o=new Jn(Qa,Wa,t,e);o.layers=this.layers,this.add(o);let a=new Jn(Qa,Wa,t,e);a.layers=this.layers,this.add(a);let c=new Jn(Qa,Wa,t,e);c.layers=this.layers,this.add(c);let l=new Jn(Qa,Wa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ds)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,A]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(u,h,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Gh=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Cc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ky.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ky(){this._document.hidden===!1&&this.reset()}var Ap="\\[\\]\\.:\\/",Jy=new RegExp("["+Ap+"]","g"),hp="[^"+Ap+"]",Zy="[^"+Ap.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",hp),$y=/(WCOD+)?/.source.replace("WCOD",Zy),tw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),ew=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),nw=new RegExp("^"+jy+$y+tw+ew+"$"),iw=["material","materials","bones","map"],Od=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jy,"")}static parseTrackName(t){let e=nw.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Od;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s3=new Float32Array(1);var gp=class gp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};gp.prototype.isMatrix2=!0;var Gd=gp;function up(i,t,e,n){let s=sw(n);switch(e){case jd:return i*t;case Jh:return i*t/s.components*s.byteLength;case Zh:return i*t/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case jh:return i*t*2/s.components*s.byteLength;case $d:return i*t*3/s.components*s.byteLength;case ps:return i*t*4/s.components*s.byteLength;case $h:return i*t*4/s.components*s.byteLength;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eu:case iu:return Math.max(i,16)*Math.max(t,8)/4;case tu:case nu:return Math.max(i,8)*Math.max(t,8)/2;case su:case ru:case au:case lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ou:case Oc:case cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mu:case Su:case Tu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eu:case Cu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Pu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sw(i){switch(i){case Vi:case qd:return{byteLength:1,components:1};case ll:case Kd:case Pn:return{byteLength:2,components:1};case qh:case Kh:return{byteLength:2,components:4};case Ls:case Yh:case rs:return{byteLength:4,components:1};case Jd:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pv(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hw(i){let t=new WeakMap;function e(a,c){let l=a.array,A=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,A),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let A=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,A);else{u.sort((f,d)=>f.start-d.start);let h=0;for(let f=1;f<u.length;f++){let d=u[h],g=u[f];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,d=u.length;f<d;f++){let g=u[f];i.bufferSubData(l,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var uw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fw=`#ifdef USE_ALPHAHASH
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
#endif`,dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vw=`#ifdef USE_AOMAP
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
#endif`,xw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yw=`#ifdef USE_BATCHING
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
#endif`,ww=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_w=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sw=`#ifdef USE_IRIDESCENCE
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
#endif`,Tw=`#ifdef USE_BUMPMAP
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
#endif`,Ew=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fw=`#define PI 3.141592653589793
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
} // validated`,zw=`vec3 transformedNormal = objectNormal;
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
#endif`,kw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ow=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vw=`#ifdef USE_ENVMAP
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
#endif`,Qw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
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
#endif`,Xw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yw=`#ifdef USE_ENVMAP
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
#endif`,qw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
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
}`,$w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ib=`#ifdef USE_ENVMAP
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
#endif`,sb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lb=`PhysicalMaterial material;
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
#endif`,cb=`uniform sampler2D dfgLUT;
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
}`,Ab=`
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
#endif`,hb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wb=`#if defined( USE_POINTS_UV )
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
#endif`,bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`#ifdef USE_MORPHTARGETS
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
#endif`,Cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_NORMALMAP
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
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jb=`float getShadowMask() {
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
}`,Zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform float backgroundBlurriness;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,U_=`#define TOON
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
}`,N_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,H_=`uniform vec3 color;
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
}`,V_=`uniform float rotation;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:uw,alphahash_pars_fragment:fw,alphamap_fragment:dw,alphamap_pars_fragment:pw,alphatest_fragment:mw,alphatest_pars_fragment:gw,aomap_fragment:vw,aomap_pars_fragment:xw,batching_pars_vertex:yw,batching_vertex:ww,begin_vertex:bw,beginnormal_vertex:_w,bsdfs:Mw,iridescence_fragment:Sw,bumpmap_pars_fragment:Tw,clipping_planes_fragment:Ew,clipping_planes_pars_fragment:Cw,clipping_planes_pars_vertex:Pw,clipping_planes_vertex:Bw,color_fragment:Rw,color_pars_fragment:Iw,color_pars_vertex:Dw,color_vertex:Lw,common:Fw,defaultnormal_vertex:zw,displacementmap_pars_vertex:kw,displacementmap_vertex:Uw,emissivemap_fragment:Nw,emissivemap_pars_fragment:Ow,colorspace_fragment:Gw,colorspace_pars_fragment:Hw,envmap_fragment:Vw,envmap_common_pars_fragment:Qw,envmap_pars_fragment:Ww,envmap_pars_vertex:Xw,envmap_physical_pars_fragment:ib,envmap_vertex:Yw,fog_vertex:qw,fog_pars_vertex:Kw,fog_fragment:Jw,fog_pars_fragment:Zw,gradientmap_pars_fragment:jw,lightmap_pars_fragment:$w,lights_lambert_fragment:tb,lights_lambert_pars_fragment:eb,lights_pars_begin:nb,lights_toon_fragment:sb,lights_toon_pars_fragment:rb,lights_phong_fragment:ob,lights_phong_pars_fragment:ab,lights_physical_fragment:lb,lights_physical_pars_fragment:cb,lights_fragment_begin:Ab,lights_fragment_maps:hb,lights_fragment_end:ub,lightprobes_pars_fragment:fb,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:pb,logdepthbuf_pars_vertex:mb,logdepthbuf_vertex:gb,map_fragment:vb,map_pars_fragment:xb,map_particle_fragment:yb,map_particle_pars_fragment:wb,metalnessmap_fragment:bb,metalnessmap_pars_fragment:_b,morphinstance_vertex:Mb,morphcolor_vertex:Sb,morphnormal_vertex:Tb,morphtarget_pars_vertex:Eb,morphtarget_vertex:Cb,normal_fragment_begin:Pb,normal_fragment_maps:Bb,normal_pars_fragment:Rb,normal_pars_vertex:Ib,normal_vertex:Db,normalmap_pars_fragment:Lb,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:zb,clearcoat_pars_fragment:kb,iridescence_pars_fragment:Ub,opaque_fragment:Nb,packing:Ob,premultiplied_alpha_fragment:Gb,project_vertex:Hb,dithering_fragment:Vb,dithering_pars_fragment:Qb,roughnessmap_fragment:Wb,roughnessmap_pars_fragment:Xb,shadowmap_pars_fragment:Yb,shadowmap_pars_vertex:qb,shadowmap_vertex:Kb,shadowmask_pars_fragment:Jb,skinbase_vertex:Zb,skinning_pars_vertex:jb,skinning_vertex:$b,skinnormal_vertex:t_,specularmap_fragment:e_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:a_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:A_,background_vert:h_,background_frag:u_,backgroundCube_vert:f_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:v_,distance_vert:x_,distance_frag:y_,equirect_vert:w_,equirect_frag:b_,linedashed_vert:__,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:T_,meshlambert_vert:E_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:B_,meshnormal_vert:R_,meshnormal_frag:I_,meshphong_vert:D_,meshphong_frag:L_,meshphysical_vert:F_,meshphysical_frag:z_,meshtoon_vert:k_,meshtoon_frag:U_,points_vert:N_,points_frag:O_,shadow_vert:G_,shadow_frag:H_,sprite_vert:V_,sprite_frag:Q_},Tt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Zs={basic:{uniforms:di([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:di([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:di([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:di([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:di([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:di([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:di([Tt.points,Tt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:di([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:di([Tt.common,Tt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:di([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:di([Tt.sprite,Tt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:di([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:di([Tt.lights,Tt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Zs.physical={uniforms:di([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Ru={r:0,b:0,g:0},W_=new Xt,mv=new te;mv.set(-1,0,0,0,1,0,0,0,1);function X_(i,t,e,n,s,r){let o=new Mt(0),a=s===!0?0:1,c,l,A=null,u=0,h=null;function f(w){let x=w.isScene===!0?w.background:null;if(x&&x.isTexture){let y=w.backgroundBlurriness>0;x=t.get(x,y)}return x}function d(w){let x=!1,y=f(w);y===null?p(o,a):y&&y.isColor&&(p(y,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,x){let y=f(x);y&&y.isCubeTexture?(l===void 0&&(l=new Ee(new fi(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Zo(Zs.backgroundCube.uniforms),vertexShader:Zs.backgroundCube.vertexShader,fragmentShader:Zs.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mv),l.material.toneMapped=pe.getTransfer(y.colorSpace)!==Me,(A!==y||u!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,A=y,u=y.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ee(new jn(2,2),new qe({name:"BackgroundMaterial",uniforms:Zo(Zs.background.uniforms),vertexShader:Zs.background.vertexShader,fragmentShader:Zs.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=pe.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(A!==y||u!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,A=y,u=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Ru,cp(i)),e.buffers.color.setClear(Ru.r,Ru.g,Ru.b,x,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),a=x,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,p(o,a)},render:d,addToRenderList:g,dispose:m}}function Y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(R,N,O,B,Q){let J=!1,q=u(R,B,O,N);r!==q&&(r=q,l(r.object)),J=f(R,B,O,Q),J&&d(R,B,O,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(R,N,O,B),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function A(R){return i.deleteVertexArray(R)}function u(R,N,O,B){let Q=B.wireframe===!0,J=n[N.id];J===void 0&&(J={},n[N.id]=J);let q=R.isInstancedMesh===!0?R.id:0,rt=J[q];rt===void 0&&(rt={},J[q]=rt);let D=rt[O.id];D===void 0&&(D={},rt[O.id]=D);let H=D[Q];return H===void 0&&(H=h(c()),D[Q]=H),H}function h(R){let N=[],O=[],B=[];for(let Q=0;Q<e;Q++)N[Q]=0,O[Q]=0,B[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:B,object:R,attributes:{},index:null}}function f(R,N,O,B){let Q=r.attributes,J=N.attributes,q=0,rt=O.getAttributes();for(let D in rt)if(rt[D].location>=0){let K=Q[D],ot=J[D];if(ot===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(ot=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(ot=R.instanceColor)),K===void 0||K.attribute!==ot||ot&&K.data!==ot.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function d(R,N,O,B){let Q={},J=N.attributes,q=0,rt=O.getAttributes();for(let D in rt)if(rt[D].location>=0){let K=J[D];K===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let ot={};ot.attribute=K,K&&K.data&&(ot.data=K.data),Q[D]=ot,q++}r.attributes=Q,r.attributesNum=q,r.index=B}function g(){let R=r.newAttributes;for(let N=0,O=R.length;N<O;N++)R[N]=0}function p(R){m(R,0)}function m(R,N){let O=r.newAttributes,B=r.enabledAttributes,Q=r.attributeDivisors;O[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),Q[R]!==N&&(i.vertexAttribDivisor(R,N),Q[R]=N)}function w(){let R=r.newAttributes,N=r.enabledAttributes;for(let O=0,B=N.length;O<B;O++)N[O]!==R[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function x(R,N,O,B,Q,J,q){q===!0?i.vertexAttribIPointer(R,N,O,Q,J):i.vertexAttribPointer(R,N,O,B,Q,J)}function y(R,N,O,B){g();let Q=B.attributes,J=O.getAttributes(),q=N.defaultAttributeValues;for(let rt in J){let D=J[rt];if(D.location>=0){let H=Q[rt];if(H===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let K=H.normalized,ot=H.itemSize,Ct=t.get(H);if(Ct===void 0)continue;let Z=Ct.buffer,at=Ct.type,ut=Ct.bytesPerElement,Bt=at===i.INT||at===i.UNSIGNED_INT||H.gpuType===Yh;if(H.isInterleavedBufferAttribute){let _t=H.data,Zt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ge=H.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ut=0;Ut<D.locationSize;Ut++)m(D.location+Ut,_t.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<D.locationSize;Ut++)p(D.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ut=0;Ut<D.locationSize;Ut++)x(D.location+Ut,ot/D.locationSize,at,K,Zt*ut,(Ge+ot/D.locationSize*Ut)*ut,Bt)}else{if(H.isInstancedBufferAttribute){for(let _t=0;_t<D.locationSize;_t++)m(D.location+_t,H.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let _t=0;_t<D.locationSize;_t++)p(D.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _t=0;_t<D.locationSize;_t++)x(D.location+_t,ot/D.locationSize,at,K,ot*ut,ot/D.locationSize*_t*ut,Bt)}}else if(q!==void 0){let K=q[rt];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(D.location,K);break;case 3:i.vertexAttrib3fv(D.location,K);break;case 4:i.vertexAttrib4fv(D.location,K);break;default:i.vertexAttrib1fv(D.location,K)}}}}w()}function E(){F();for(let R in n){let N=n[R];for(let O in N){let B=N[O];for(let Q in B){let J=B[Q];for(let q in J)A(J[q].object),delete J[q];delete B[Q]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let O in N){let B=N[O];for(let Q in B){let J=B[Q];for(let q in J)A(J[q].object),delete J[q];delete B[Q]}}delete n[R.id]}function v(R){for(let N in n){let O=n[N];for(let B in O){let Q=O[B];if(Q[R.id]===void 0)continue;let J=Q[R.id];for(let q in J)A(J[q].object),delete J[q];delete Q[R.id]}}}function S(R){for(let N in n){let O=n[N],B=R.isInstancedMesh===!0?R.id:0,Q=O[B];if(Q!==void 0){for(let J in Q){let q=Q[J];for(let rt in q)A(q[rt].object),delete q[rt];delete Q[J]}delete O[B],Object.keys(O).length===0&&delete n[N]}}}function F(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:w}}function q_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function a(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let h=0;for(let f=0;f<A;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ps&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Vi&&v!==rs&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(Wt("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:T}}function J_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bs,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=A(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!p)r?A(null):l();else{let w=r?0:n,x=w*4,y=m.clippingState||null;c.value=y,y=A(d,h,x,f);for(let E=0;E!==x;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(u,h,f,d){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,d!==!0||p===null){let m=f+g*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,y=f;x!==g;++x,y+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Xc=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:xr});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=_i),new sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qg=256,Z_=3,j_=20,gv=256,vv=16,$_=3,tM=new U,eM=new Mt,Al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sl(1,10,null),this._boxMesh=new Ee(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=tM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(eM));let p=new sl(n,s,A);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qg,op(t))}_fromTexture(t,e){t.mapping===Ko||t.mapping===al?this._setSize(t.image.length===0?qg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Kg(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ko||t.mapping===al?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nM(),this._integrationMaterial=iM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vv);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(gv*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Kg(i,t,e){return new Xc(i,{minFilter:Ds,generateMipmaps:t,type:Pn,colorSpace:cc,depthBuffer:e})}function Yc(i,t,e){return new qe({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:bn,blending:xr,depthTest:!1,depthWrite:!1})}function nM(){return Yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gv}u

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
	`)}function iM(){return Yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vv}},`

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
	`)}function sM(){return Yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j_}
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
	`)}function Jg(){return Yc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zg(){return Yc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Qh||f===Wh)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let g=new Xc(d.height);return g.fromEquirectangularTexture(i,h),t.set(h,g),h.addEventListener("dispose",l),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===Qh||f===Wh,g=f===Ko||f===al;if(d||g){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Al(i)),p=d?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let w=h.image;return d&&w&&w.height>0||g&&w&&c(w)?(n===null&&(n=new Al(i)),p=d?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",A),p.texture):null}}}return h}function a(h,f){return f===Qh?h.mapping=Ko:f===Wh&&(h.mapping=al),h}function c(h){let f=0,d=6;for(let g=0;g<d;g++)h[g]!==void 0&&f++;return f===d}function l(h){let f=h.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(h){let f=h.target;f.removeEventListener("dispose",A);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function oM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rc("WebGLRenderer: "+n+" extension not supported."),s}}}function aM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function u(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let w=g!==null?g.array.length:p.array.length/3-1,x=p.count>=65535?mc:pc,y=new x(Math.ceil(w/3)*6,1),E=y.array;if(g!==null){let v=g.array;m=g.version;for(let S=0,F=0;S<w;S+=3){let P=v[S+0],R=v[S+1],N=v[S+2];E[F++]=P,E[F++]=R,E[F++]=R,E[F++]=N,E[F++]=N,E[F++]=P}}else{m=p.version;for(let v=0,S=0;v<w;v+=3){let F=v+0,P=v+1,R=v+2;E[S++]=F,E[S++]=P,E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=F}}y.version=m;let T=r.get(d);T&&t.remove(T),r.set(d,y)}function h(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:l,update:A,getWireframeAttribute:h,dispose:f}}function lM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function l(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*o,f),e.update(h,n,f))}function A(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let g=0;for(let p=0;p<f;p++)g+=h[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function cM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function AM(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=A!==void 0?A.length:0,h=n.get(a);if(h===void 0||h.count!==u){let F=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),g===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*u),v=new fc(T,y,E,u);v.type=rs,v.needsUpdate=!0;let S=x*4;for(let P=0;P<u;P++){let R=p[P],N=m[P],O=w[P],B=y*E*4*P;for(let Q=0;Q<R.count;Q++){let J=Q*S;f===!0&&(s.fromBufferAttribute(R,Q),T[B+J+0]=s.x,T[B+J+1]=s.y,T[B+J+2]=s.z,T[B+J+3]=0),d===!0&&(s.fromBufferAttribute(N,Q),T[B+J+4]=s.x,T[B+J+5]=s.y,T[B+J+6]=s.z,T[B+J+7]=0),g===!0&&(s.fromBufferAttribute(O,Q),T[B+J+8]=s.x,T[B+J+9]=s.y,T[B+J+10]=s.z,T[B+J+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new Ft(y,E)},n.set(a,h),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function hM(i,t,e,n,s){let r=new WeakMap;function o(l){let A=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==A&&(t.update(h),r.set(h,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return h}function a(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var uM={[Pc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[qo]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function fM(i,t,e,n,s,r){let o=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,A=new Fe;A.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ee(A,u),f=new Wo(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,w=null,x=[],y=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),c!==null&&c.setSize(E,T);for(let v=0;v<x.length;v++){let S=x[v];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;let T=o.width,v=o.height;x.length>0&&a===null&&(a=new fn(T,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new fn(T,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&x.some(F=>F.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new vr(T,v),r===!0&&(l.format=wr,l.type=Jo)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let F=0;F<x.length;F++){let P=x[F];P.setSize&&P.setSize(T,v),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,T){if(p||E.toneMapping===Ks&&x.length===0)return!1;if(w=T,T!==null){let v=T.width,S=T.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ks,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=m,p=!0;let v=o,S=a;for(let F=0;F<x.length;F++){let P=x[F];P.enabled!==!1&&(P.render(E,S,v,T),P.needsSwap!==!1&&(v=S,S=S===a?c:a))}if(d!==E.outputColorSpace||g!==E.toneMapping){d=E.outputColorSpace,g=E.toneMapping,u.defines={},pe.getTransfer(d)===Me&&(u.defines.SRGB_TRANSFER="");let F=uM[g];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(w),E.render(h,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),A.dispose(),u.dispose()}}var xv=new Zn,yv=new vr(1,1),wv=new wc(1),bv=new fc,_v=new Sh,Mv=new yc,jg=[],$g=[],tv=new Float32Array(16),ev=new Float32Array(9),nv=new Float32Array(4);function hl(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jg[s];if(r===void 0&&(r=new Float32Array(s),jg[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lu(i,t){let e=$g[t];e===void 0&&(e=new Int32Array(t),$g[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function mM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function gM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function vM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Bn(e,n))return;nv.set(n),i.uniformMatrix2fv(this.addr,!1,nv),Rn(e,n)}}function xM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Bn(e,n))return;ev.set(n),i.uniformMatrix3fv(this.addr,!1,ev),Rn(e,n)}}function yM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Bn(e,n))return;tv.set(n),i.uniformMatrix4fv(this.addr,!1,tv),Rn(e,n)}}function wM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function _M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function SM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function CM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function Fu(i){return i.version===0&&(i.compareFunction=np,i.needsUpdate=!0),i}function PM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fu(yv):r=xv,e.setTexture2D(t||r,s)}function BM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_v,s)}function RM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fu(wv):r=Mv,e.setTextureCube(t||r,s)}function IM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bv,s)}function DM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return vM;case 35675:return xM;case 35676:return yM;case 5124:case 35670:return wM;case 35667:case 35671:return bM;case 35668:case 35672:return _M;case 35669:case 35673:return MM;case 5125:return SM;case 36294:return TM;case 36295:return EM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return IM}}function LM(i,t){i.uniform1fv(this.addr,t)}function FM(i,t){let e=hl(t,this.size,2);i.uniform2fv(this.addr,e)}function zM(i,t){let e=hl(t,this.size,3);i.uniform3fv(this.addr,e)}function kM(i,t){let e=hl(t,this.size,4);i.uniform4fv(this.addr,e)}function UM(i,t){let e=hl(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function NM(i,t){let e=hl(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function OM(i,t){let e=hl(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function GM(i,t){i.uniform1iv(this.addr,t)}function HM(i,t){i.uniform2iv(this.addr,t)}function VM(i,t){i.uniform3iv(this.addr,t)}function QM(i,t){i.uniform4iv(this.addr,t)}function WM(i,t){i.uniform1uiv(this.addr,t)}function XM(i,t){i.uniform2uiv(this.addr,t)}function YM(i,t){i.uniform3uiv(this.addr,t)}function qM(i,t){i.uniform4uiv(this.addr,t)}function KM(i,t,e){let n=this.cache,s=t.length,r=Lu(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fu(yv):o=xv;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function JM(i,t,e){let n=this.cache,s=t.length,r=Lu(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_v,r[o])}function ZM(i,t,e){let n=this.cache,s=t.length,r=Lu(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fu(wv):o=Mv;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function jM(i,t,e){let n=this.cache,s=t.length,r=Lu(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bv,r[o])}function $M(i){switch(i){case 5126:return LM;case 35664:return FM;case 35665:return zM;case 35666:return kM;case 35674:return UM;case 35675:return NM;case 35676:return OM;case 5124:case 35670:return GM;case 35667:case 35671:return HM;case 35668:case 35672:return VM;case 35669:case 35673:return QM;case 5125:return WM;case 36294:return XM;case 36295:return YM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return jM}}var yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=DM(e.type)}},wp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$M(e.type)}},bp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vp=/(\w+)(\])?(\[|\.)?/g;function iv(i,t){i.seq.push(t),i.map[t.id]=t}function tS(i,t,e){let n=i.name,s=n.length;for(vp.lastIndex=0;;){let r=vp.exec(n),o=vp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){iv(e,l===void 0?new yp(a,i,t):new wp(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bp(a),iv(e,u)),e=u}}}var cl=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);tS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sv(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eS=37297,nS=0;function iS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rv=new te;function sS(i){pe._getMatrix(rv,pe.workingColorSpace,i);let t=`mat3( ${rv.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ac:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ov(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iS(i.getShaderSource(t),a)}else return r}function rS(i,t){let e=sS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oS={[Pc]:"Linear",[Bc]:"Reinhard",[Rc]:"Cineon",[Ic]:"ACESFilmic",[Lc]:"AgX",[qo]:"Neutral",[Dc]:"Custom"};function aS(i,t){let e=oS[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Iu=new U;function lS(){pe.getLuminanceCoefficients(Iu);let i=Iu.x.toFixed(4),t=Iu.y.toFixed(4),e=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wc).join(`
`)}function AS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wc(i){return i!==""}function av(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lv(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(i){return i.replace(uS,fS)}function fS(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _p(e)}var dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cv(i){return i.replace(dS,pS)}function pS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Av(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mS={[Xo]:"SHADOWMAP_TYPE_PCF",[rl]:"SHADOWMAP_TYPE_VSM"};function gS(i){return mS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vS={[al]:"ENVMAP_MODE_REFRACTION"};function xS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yS={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Pg]:"ENVMAP_BLENDING_ADD"};function wS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yS[i.combine]||"ENVMAP_BLENDING_NONE"}function bS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=gS(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=xS(e),u=wS(e),h=cS(e),f=AS(r),d=s.createProgram(),g,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wc).join(`
`),p.length>0&&(p+=`
`)):(g=[Av(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wc).join(`
`),p=[Av(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ks?"#define TONE_MAPPING":"",e.toneMapping!==Ks?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ks?aS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,rS("linearToOutputTexel",e.outputColorSpace),lS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wc).join(`
`)),o=_p(o),o=av(o,e),o=lv(o,e),a=_p(a),a=av(a,e),a=lv(a,e),o=cv(o),a=cv(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+g+o,x=m+p+a,y=sv(s,s.VERTEX_SHADER,w),E=sv(s,s.FRAGMENT_SHADER,x);s.attachShader(d,y),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",B=R.trim(),Q=N.trim(),J=O.trim(),q=!0,rt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,E);else{let D=ov(s,y,"vertex"),H=ov(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+D+`
`+H)}else B!==""?Wt("WebGLProgram: Program Info Log:",B):(Q===""||J==="")&&(rt=!1);rt&&(P.diagnostics={runnable:q,programLog:B,vertexShader:{log:Q,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(y),s.deleteShader(E),v=new cl(s,d),S=hS(s,d)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(d,eS)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nS++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=E,this}var _S=0,Mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sp(t),e.set(t,n)),n}},Sp=class{constructor(t){this.id=_S++,this.code=t,this.usedTimes=0}};function MS(i){return i===io||i===Oc||i===Gc}function SS(i,t,e,n,s,r){let o=new dc,a=new Mp,c=new Set,l=[],A=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,S,F,P,R,N){let O=P.fog,B=R.geometry,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||Q,J),rt=h[v.type],D=n.precision;v.precision!==null&&(D=n.getMaxPrecision(v.precision),D!==v.precision&&Wt("WebGLProgram.getParameters:",v.precision,"not supported, using",D,"instead."));let H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,K=H!==void 0?H.length:0,ot=0;B.morphAttributes.position!==void 0&&(ot=1),B.morphAttributes.normal!==void 0&&(ot=2),B.morphAttributes.color!==void 0&&(ot=3);let Ct,Z,at,ut;if(rt){let St=Zs[rt];Ct=St.vertexShader,Z=St.fragmentShader}else{Ct=v.vertexShader,Z=v.fragmentShader;let St=a.getVertexShaderStage(v),De=a.getFragmentShaderStage(v);a.update(v,St,De),at=St.id,ut=De.id}let Bt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Zt=R.isInstancedMesh===!0,Ge=R.isBatchedMesh===!0,Ut=!!v.map,ce=!!v.matcap,we=!!q,oe=we&&q.isPMREMTexture===!0,rn=!!v.aoMap,ke=!!v.lightMap,ai=!!v.bumpMap&&v.wireframe===!1,Xe=!!v.normalMap,ts=!!v.displacementMap,un=!!v.emissiveMap,li=!!v.metalnessMap,Ui=!!v.roughnessMap,Tn=v.anisotropy>0,k=v.clearcoat>0,yi=v.diffuseRoughness>0,Ue=v.dispersion>0,Ce=v.retroreflectivity>0,vt=v.iridescence>0,En=v.sheen>0,Kt=v.transmission>0,ee=Tn&&!!v.anisotropyMap,C=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,W=k&&!!v.clearcoatRoughnessMap,ct=yi&&!!v.diffuseRoughnessMap,it=vt&&!!v.iridescenceMap,ft=vt&&!!v.iridescenceThicknessMap,wt=En&&!!v.sheenColorMap,tt=En&&!!v.sheenRoughnessMap,et=!!v.specularMap,pt=!!v.specularColorMap,L=!!v.specularIntensityMap,nt=Kt&&!!v.transmissionMap,$=Kt&&!!v.thicknessMap,mt=!!v.gradientMap,ht=!!v.alphaMap,dt=v.alphaTest>0,Gt=!!v.alphaHash,Ae=!!v.extensions,At=Ks;v.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(At=i.toneMapping);let Qt=oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ae={shaderID:rt,shaderType:v.type,shaderName:v.name,vertexShader:Ct,fragmentShader:Z,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:D,batching:Ge,batchingColor:Ge&&R._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&R.instanceColor!==null,instancingMorph:Zt&&R.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:ce,envMap:we,envMapMode:we&&q.mapping,envMapPMREM:oe,envMapMaxLod:oe?Qt.length-1:null,envMapSize:oe?Qt[0].width:null,aoMap:rn,lightMap:ke,bumpMap:ai,normalMap:Xe,displacementMap:ts,emissiveMap:un,normalMapObjectSpace:Xe&&v.normalMapType===Dg,normalMapTangentSpace:Xe&&v.normalMapType===Hc,packedNormalMap:Xe&&v.normalMapType===Hc&&MS(v.normalMap.format),metalnessMap:li,roughnessMap:Ui,anisotropy:Tn,anisotropyMap:ee,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:yi,diffuseRoughnessMap:ct,dispersion:Ue,retroreflection:Ce,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:En,sheenColorMap:wt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:pt,specularIntensityMap:L,transmission:Kt,transmissionMap:nt,thicknessMap:$,gradientMap:mt,opaque:v.transparent===!1&&v.blending===ol&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Gt,combine:v.combine,mapUv:Ut&&f(v.map.channel),aoMapUv:rn&&f(v.aoMap.channel),lightMapUv:ke&&f(v.lightMap.channel),bumpMapUv:ai&&f(v.bumpMap.channel),normalMapUv:Xe&&f(v.normalMap.channel),displacementMapUv:ts&&f(v.displacementMap.channel),emissiveMapUv:un&&f(v.emissiveMap.channel),metalnessMapUv:li&&f(v.metalnessMap.channel),roughnessMapUv:Ui&&f(v.roughnessMap.channel),anisotropyMapUv:ee&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(v.sheenRoughnessMap.channel),specularMapUv:et&&f(v.specularMap.channel),specularColorMapUv:pt&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:nt&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xe||Tn),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Ut||ht),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&Xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&pe.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:un&&v.emissiveMap.isVideoTexture===!0&&pe.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||Ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function g(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)S.push(F),S.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function w(v){let S=h[v.type],F;if(S){let P=Zs[S];F=Mr.clone(P.uniforms)}else F=v.uniforms;return F}function x(v,S){let F=A.get(S);return F!==void 0?++F.usedTimes:(F=new bS(i,S,v,s),l.push(F),A.set(S,F)),F}function y(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),A.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:w,acquireProgram:x,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:T}}function TS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ES(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uv(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,g,p,m){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:p,group:m},i[t]=w):(w.id=h.id,w.object=h,w.geometry=f,w.material=d,w.materialVariant=o(h),w.groupOrder=g,w.renderOrder=h.renderOrder,w.z=p,w.group=m),t++,w}function c(h,f,d,g,p,m,w){w.reversedDepth===!0&&(p=-p);let x=a(h,f,d,g,p,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(h,f,d,g,p,m){let w=a(h,f,d,g,p,m);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function A(h,f){e.length>1&&e.sort(h||ES),n.length>1&&n.sort(f||hv),s.length>1&&s.sort(f||hv)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:A}}function CS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new uv,i.set(n,[o])):s>=r.length?(o=new uv,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function PS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Mt};break;case"SpotLight":e={position:new U,direction:new U,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function BS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var RS=0;function IS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function DS(i){let t=new PS,e=BS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Xt,o=new Xt;function a(l){let A=0,u=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,d=0,g=0,p=0,m=0,w=0,x=0,y=0,E=0,T=0,v=0,S=0,F=0,P=0;l.sort(IS);for(let N=0,O=l.length;N<O;N++){let B=l[N],Q=B.color,J=B.intensity,q=B.distance,rt=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===io?rt=B.shadow.map.texture:rt=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)A+=Q.r*J,u+=Q.g*J,h+=Q.b*J;else if(B.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(B.sh.coefficients[D],J);P++}else if(B.isSunLight){let D=t.get(B);if(D.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,K=e.get(B);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[d]=K,n.sunShadowMap[d]=rt;let ot=H.getViewportCount();for(let Ct=0;Ct<ot;Ct++)n.sunShadowMatrix[g+Ct]=H.getMatrix(Ct),n.sunShadowCascade[g+Ct]=H._cascadeData[Ct];g+=ot,d++}n.sun[f]=D,f++}else if(B.isDirectionalLight){let D=t.get(B);if(D.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,K=e.get(B);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=rt,n.directionalShadowMatrix[p]=B.shadow.matrix,E++}n.directional[p]=D,p++}else if(B.isSpotLight){let D=t.get(B);D.position.setFromMatrixPosition(B.matrixWorld),D.color.copy(Q).multiplyScalar(J),D.distance=q,D.coneCos=Math.cos(B.angle),D.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),D.decay=B.decay,n.spot[w]=D;let H=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,H.updateMatrices(B),B.castShadow&&F++),n.spotLightMatrix[w]=H.matrix,B.castShadow){let K=e.get(B);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[w]=K,n.spotShadowMap[w]=rt,v++}w++}else if(B.isRectAreaLight){let D=t.get(B);D.color.copy(Q).multiplyScalar(J),D.halfWidth.set(B.width*.5,0,0),D.halfHeight.set(0,B.height*.5,0),n.rectArea[x]=D,x++}else if(B.isPointLight){let D=t.get(B);if(D.color.copy(B.color).multiplyScalar(B.intensity),D.distance=B.distance,D.decay=B.decay,B.castShadow){let H=B.shadow,K=e.get(B);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=rt,n.pointShadowMatrix[m]=B.shadow.matrix,T++}n.point[m]=D,m++}else if(B.isHemisphereLight){let D=t.get(B);D.skyColor.copy(B.color).multiplyScalar(J),D.groundColor.copy(B.groundColor).multiplyScalar(J),n.hemi[y]=D,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=u,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==w||R.rectAreaLength!==x||R.hemiLength!==y||R.numSunShadows!==d||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=x,n.point.length=m,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=w,R.rectAreaLength=x,R.hemiLength=y,R.numSunShadows=d,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=P,n.version=RS++)}function c(l,A){let u=0,h=0,f=0,d=0,g=0,p=0,m=A.matrixWorldInverse;for(let w=0,x=l.length;w<x;w++){let y=l[w];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(y.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function fv(i){let t=new DS(i),e=[],n=[],s=[];function r(u){A.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function LS(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fv(i),t.set(s,[a])):r>=o.length?(a=new fv(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var FS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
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
}`,kS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],US=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],dv=new Xt,Qc=new U,xp=new U;function NS(i,t,e){let n=new Jr,s=new Ft,r=new Ft,o=new Le,a=new Ch,c=new Ph,l={},A=e.maxTextureSize,u={[no]:bn,[bn]:no,[Hn]:Hn},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:FS,fragmentShader:zS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new Fe;d.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ee(d,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let m=this.type;this.render=function(T,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===cg&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(xr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Q=>Q.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Q=T.length;B<Q;B++){let J=T[B],q=J.shadow;if(q===void 0){Wt("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let rt=q.getFrameExtents();s.multiply(rt),r.copy(q.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/rt.x),s.x=r.x*rt.x,q.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/rt.y),s.y=r.y*rt.y,q.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=D,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===rl){if(J.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fn(s.x,s.y,{format:io,type:Pn,minFilter:_i,magFilter:_i,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new vr(s.x,s.y,rs),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=mr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gn,q.map.depthTexture.magFilter=Gn}else J.isPointLight?(q.map=new Xc(s.x),q.map.depthTexture=new wc(s.x,Ls)):(q.map=new fn(s.x,s.y),q.map.depthTexture=new vr(s.x,s.y,Ls)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=mr,this.type===Xo?(q.map.depthTexture.compareFunction=D?ep:tp,q.map.depthTexture.minFilter=_i,q.map.depthTexture.magFilter=_i):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gn,q.map.depthTexture.magFilter=Gn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let H=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,S);let K=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let ot=0;ot<H;ot++){let Ct=q.getCamera(ot);if(J.isPointLight){let Z=q.camera,at=q.matrix,ut=J.distance||Z.far;ut!==Z.far&&(Z.far=ut,Z.updateProjectionMatrix()),Qc.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Qc),xp.copy(Z.position),xp.add(kS[ot]),Z.up.copy(US[ot]),Z.lookAt(xp),Z.updateMatrixWorld(),at.makeTranslation(-Qc.x,-Qc.y,-Qc.z),dv.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(dv,Z.coordinateSystem,Z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(q.map),i.clear());let Z=q.getViewport(ot);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}n=q.getFrustum(ot),y(v,S,Ct,J,K,this.type)}q.isPointLightShadow!==!0&&this.type===rl&&w(q,S),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,P,R)};function w(T,v){let S=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(s.x,s.y,{format:io,type:Pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,S,h,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,S,f,g,null)}function x(T,v,S,F){let P=null,R=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)P=R;else if(P=S.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=P.uuid,O=v.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let Q=B[O];Q===void 0&&(Q=P.clone(),B[O]=Q,v.addEventListener("dispose",E)),P=Q}if(P.visible=v.visible,P.wireframe=v.wireframe,F===rl?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=S}return P}function y(T,v,S,F,P,R){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===rl)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let B=t.update(T),Q=T.material;if(Array.isArray(Q)){let J=B.groups;for(let q=0,rt=J.length;q<rt;q++){let D=J[q],H=Q[D.materialIndex];if(H&&H.visible){let K=x(T,H,F,R);T.onBeforeShadow(i,T,v,S,B,K,D),i.renderBufferDirect(S,null,B,K,T,D),T.onAfterShadow(i,T,v,S,B,K,D)}}}else if(Q.visible){let J=x(T,Q,F,R);T.onBeforeShadow(i,T,v,S,B,J,null),i.renderBufferDirect(S,null,B,J,T,null),T.onAfterShadow(i,T,v,S,B,J,null)}}let O=T.children;for(let B=0,Q=O.length;B<Q;B++)y(O[B],v,S,F,P,R)}function E(T){T.target.removeEventListener("dispose",E);for(let S in l){let F=l[S],P=T.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function OS(i,t){function e(){let L=!1,nt=new Le,$=null,mt=new Le(0,0,0,0);return{setMask:function(ht){$!==ht&&!L&&(i.colorMask(ht,ht,ht,ht),$=ht)},setLocked:function(ht){L=ht},setClear:function(ht,dt,Gt,Ae,At){At===!0&&(ht*=Ae,dt*=Ae,Gt*=Ae),nt.set(ht,dt,Gt,Ae),mt.equals(nt)===!1&&(i.clearColor(ht,dt,Gt,Ae),mt.copy(nt))},reset:function(){L=!1,$=null,mt.set(-1,0,0,0)}}}function n(){let L=!1,nt=!1,$=null,mt=null,ht=null;return{setReversed:function(dt){if(nt!==dt){let Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),nt=dt;let Ae=ht;ht=null,this.setClear(Ae)}},getReversed:function(){return nt},setTest:function(dt){dt?_t(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!L&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(nt&&(dt=Vg[dt]),mt!==dt){switch(dt){case dh:i.depthFunc(i.NEVER);break;case ph:i.depthFunc(i.ALWAYS);break;case mh:i.depthFunc(i.LESS);break;case Ya:i.depthFunc(i.LEQUAL);break;case gh:i.depthFunc(i.EQUAL);break;case vh:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=dt}},setLocked:function(dt){L=dt},setClear:function(dt){ht!==dt&&(ht=dt,nt&&(dt=1-dt),i.clearDepth(dt))},reset:function(){L=!1,$=null,mt=null,ht=null,nt=!1}}}function s(){let L=!1,nt=null,$=null,mt=null,ht=null,dt=null,Gt=null,Ae=null,At=null;return{setTest:function(Qt){L||(Qt?_t(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(Qt){nt!==Qt&&!L&&(i.stencilMask(Qt),nt=Qt)},setFunc:function(Qt,ae,St){($!==Qt||mt!==ae||ht!==St)&&(i.stencilFunc(Qt,ae,St),$=Qt,mt=ae,ht=St)},setOp:function(Qt,ae,St){(dt!==Qt||Gt!==ae||Ae!==St)&&(i.stencilOp(Qt,ae,St),dt=Qt,Gt=ae,Ae=St)},setLocked:function(Qt){L=Qt},setClear:function(Qt){At!==Qt&&(i.clearStencil(Qt),At=Qt)},reset:function(){L=!1,nt=null,$=null,mt=null,ht=null,dt=null,Gt=null,Ae=null,At=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,A={},u={},h={},f=new WeakMap,d=[],g=null,p=!1,m=null,w=null,x=null,y=null,E=null,T=null,v=null,S=new Mt(0,0,0),F=0,P=!1,R=null,N=null,O=null,B=null,Q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,rt=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=rt>=1):D.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=rt>=2);let H=null,K={},ot=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Z=new Le().fromArray(ot),at=new Le().fromArray(Ct);function ut(L,nt,$,mt){let ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(L,dt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<$;Gt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(nt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}let Bt={};Bt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),o.setFunc(Ya),ai(!1),Xe(Hd),_t(i.CULL_FACE),rn(xr);function _t(L){A[L]!==!0&&(i.enable(L),A[L]=!0)}function Zt(L){A[L]!==!1&&(i.disable(L),A[L]=!1)}function Ge(L,nt){return h[L]!==nt?(i.bindFramebuffer(L,nt),h[L]=nt,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=nt),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ut(L,nt){let $=d,mt=!1;if(L){$=f.get(nt),$===void 0&&($=[],f.set(nt,$));let ht=L.textures;if($.length!==ht.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Gt=ht.length;dt<Gt;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=ht.length,mt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,mt=!0);mt&&i.drawBuffers($)}function ce(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let we={[Yo]:i.FUNC_ADD,[hg]:i.FUNC_SUBTRACT,[ug]:i.FUNC_REVERSE_SUBTRACT};we[fg]=i.MIN,we[dg]=i.MAX;let oe={[pg]:i.ZERO,[mg]:i.ONE,[gg]:i.SRC_COLOR,[Wd]:i.SRC_ALPHA,[_g]:i.SRC_ALPHA_SATURATE,[wg]:i.DST_COLOR,[xg]:i.DST_ALPHA,[vg]:i.ONE_MINUS_SRC_COLOR,[Xd]:i.ONE_MINUS_SRC_ALPHA,[bg]:i.ONE_MINUS_DST_COLOR,[yg]:i.ONE_MINUS_DST_ALPHA,[Mg]:i.CONSTANT_COLOR,[Sg]:i.ONE_MINUS_CONSTANT_COLOR,[Tg]:i.CONSTANT_ALPHA,[Eg]:i.ONE_MINUS_CONSTANT_ALPHA};function rn(L,nt,$,mt,ht,dt,Gt,Ae,At,Qt){if(L===xr){p===!0&&(Zt(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),L!==Ag){if(L!==m||Qt!==P){if((w!==Yo||E!==Yo)&&(i.blendEquation(i.FUNC_ADD),w=Yo,E=Yo),Qt)switch(L){case ol:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFunc(i.ONE,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",L);break}else switch(L){case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vd:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qd:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",L);break}x=null,y=null,T=null,v=null,S.set(0,0,0),F=0,m=L,P=Qt}return}ht=ht||nt,dt=dt||$,Gt=Gt||mt,(nt!==w||ht!==E)&&(i.blendEquationSeparate(we[nt],we[ht]),w=nt,E=ht),($!==x||mt!==y||dt!==T||Gt!==v)&&(i.blendFuncSeparate(oe[$],oe[mt],oe[dt],oe[Gt]),x=$,y=mt,T=dt,v=Gt),(Ae.equals(S)===!1||At!==F)&&(i.blendColor(Ae.r,Ae.g,Ae.b,At),S.copy(Ae),F=At),m=L,P=!1}function ke(L,nt){L.side===Hn?Zt(i.CULL_FACE):_t(i.CULL_FACE);let $=L.side===bn;nt&&($=!$),ai($),L.blending===ol&&L.transparent===!1?rn(xr):rn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;a.setTest(mt),mt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),un(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ai(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function Xe(L){L!==ag?(_t(i.CULL_FACE),L!==N&&(L===Hd?i.cullFace(i.BACK):L===lg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),N=L}function ts(L){L!==O&&(q&&i.lineWidth(L),O=L)}function un(L,nt,$){L?(_t(i.POLYGON_OFFSET_FILL),(B!==nt||Q!==$)&&(B=nt,Q=$,o.getReversed()&&(nt=-nt,$=-$),i.polygonOffset(nt,$))):Zt(i.POLYGON_OFFSET_FILL)}function li(L){L?_t(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Ui(L){L===void 0&&(L=i.TEXTURE0+J-1),H!==L&&(i.activeTexture(L),H=L)}function Tn(L,nt,$){$===void 0&&(H===null?$=i.TEXTURE0+J-1:$=H);let mt=K[$];mt===void 0&&(mt={type:void 0,texture:void 0},K[$]=mt),(mt.type!==L||mt.texture!==nt)&&(H!==$&&(i.activeTexture($),H=$),i.bindTexture(L,nt||Bt[L]),mt.type=L,mt.texture=nt)}function k(){let L=K[H];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yi(){try{i.compressedTexImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function vt(){try{i.texSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function En(){try{i.compressedTexSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function ee(){try{i.texStorage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function ct(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function it(L,nt){u[L]!==nt&&(i.pixelStorei(L,nt),u[L]=nt)}function ft(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function wt(L){at.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function tt(L,nt){let $=l.get(nt);$===void 0&&($=new WeakMap,l.set(nt,$));let mt=$.get(L);mt===void 0&&(mt=i.getUniformBlockIndex(nt,L.name),i.uniformBlockBinding(nt,mt,mt),$.set(L,mt))}function et(L,nt,$){let ht=l.get(nt).get(L);c[ht]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,$),c[ht]=$)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},u={},H=null,K={},h={},c={},f=new WeakMap,d=[],g=null,p=!1,m=null,w=null,x=null,y=null,E=null,T=null,v=null,S=new Mt(0,0,0),F=0,P=!1,R=null,N=null,O=null,B=null,Q=null,Z.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_t,disable:Zt,bindFramebuffer:Ge,drawBuffers:Ut,useProgram:ce,setBlending:rn,setMaterial:ke,setFlipSided:ai,setCullFace:Xe,setLineWidth:ts,setPolygonOffset:un,setScissorTest:li,activeTexture:Ui,bindTexture:Tn,unbindTexture:k,compressedTexImage2D:yi,compressedTexImage3D:Ue,texImage2D:b,texImage3D:W,pixelStorei:it,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:ee,texStorage3D:C,texSubImage2D:Ce,texSubImage3D:vt,compressedTexSubImage2D:En,compressedTexSubImage3D:Kt,scissor:ft,viewport:wt,reset:pt}}function GS(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,A=new WeakMap,u=new Set,h,f=new WeakMap,d=new Set,g=new FinalizationRegistry(C=>d.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):hc("canvas")}function w(C,b,W){let ct=1,it=ee(C);if((it.width>W||it.height>W)&&(ct=W/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ft=Math.floor(ct*it.width),wt=Math.floor(ct*it.height);h===void 0&&(h=m(ft,wt));let tt=b?m(ft,wt):h;return tt.width=ft,tt.height=wt,tt.getContext("2d").drawImage(C,0,0,ft,wt),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+wt+")."),tt}else return"data"in C&&Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function x(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,b,W,ct,it,ft=!1){if(C!==null){if(i[C]!==void 0)return i[C];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;ct&&(wt=t.get("EXT_texture_norm16"),wt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&wt&&(tt=wt.R16_EXT),W===i.SHORT&&wt&&(tt=wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&wt&&(tt=wt.RG16_EXT),W===i.SHORT&&wt&&(tt=wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGB16_EXT),W===i.SHORT&&wt&&(tt=wt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),b===i.RGBA){let et=ft?Ac:pe.getTransfer(it);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=et===Me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGBA16_EXT),W===i.SHORT&&wt&&(tt=wt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(C,b){let W;return C?b===null||b===Ls||b===Jo?W=i.DEPTH24_STENCIL8:b===rs?W=i.DEPTH32F_STENCIL8:b===ll&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ls||b===Jo?W=i.DEPTH_COMPONENT24:b===rs?W=i.DEPTH_COMPONENT32F:b===ll&&(W=i.DEPTH_COMPONENT16),W}function S(C,b){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gn&&C.minFilter!==_i?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function F(C){let b=new WeakRef(C);n.get(C).__ref=b,d.add(b),g.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(d.delete(b),g.unregister(b))}function R(C){O(C.target)}function N(C){B(C.target)}function O(C){C.removeEventListener("dispose",R),P(C),J(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&u.delete(C)}function B(C){C.removeEventListener("dispose",N),P(C),rt(C)}function Q(){for(let C of d){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):O(b))}d.clear(),u.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,ct=f.get(W);if(ct){let it=ct[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(C),Object.keys(ct).length===0&&f.delete(W)}n.remove(C)}function q(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,ct=f.get(W);delete ct[b.__cacheKey],o.memory.textures--}function rt(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let ft=0;ft<b.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)i.deleteFramebuffer(b.__webglFramebuffer[it]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ct=C.textures;for(let it=0,ft=ct.length;it<ft;it++){let wt=n.get(ct[it]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ct[it])}n.remove(C)}let D=0;function H(){D=0}function K(){return D}function ot(C){D=C}function Ct(){let C=D;return C>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function at(C,b){let W=n.get(C);if(C.isVideoTexture&&En(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ct=C.image;if(ct===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(W,C,b);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function ut(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ke(W,C,b);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Bt(C,b){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ke(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function _t(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ai(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Zt={[Yr]:i.REPEAT,[Qs]:i.CLAMP_TO_EDGE,[wh]:i.MIRRORED_REPEAT},Ge={[Gn]:i.NEAREST,[Rg]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[_i]:i.LINEAR,[Xh]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},Ut={[Fg]:i.NEVER,[np]:i.ALWAYS,[zg]:i.LESS,[tp]:i.LEQUAL,[kg]:i.EQUAL,[ep]:i.GEQUAL,[Ug]:i.GREATER,[Ng]:i.NOTEQUAL};function ce(C,b){if(b.type===rs&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_i||b.magFilter===Xh||b.magFilter===Fc||b.magFilter===Ds||b.minFilter===_i||b.minFilter===Xh||b.minFilter===Fc||b.minFilter===Ds)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Zt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Zt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Zt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ge[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ge[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Gn||b.minFilter!==Fc&&b.minFilter!==Ds||b.type===rs&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function we(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),F(b));let ct=b.source,it=f.get(ct);it===void 0&&(it={},f.set(ct,it));let ft=Z(b);if(ft!==C.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[ft].usedTimes++;let wt=it[C.__cacheKey];wt!==void 0&&(it[C.__cacheKey].usedTimes--,wt.usedTimes===0&&q(b)),C.__cacheKey=ft,C.__webglTexture=it[ft].texture}return W}function oe(C,b,W){return Math.floor(Math.floor(C/W)/b)}function rn(C,b,W,ct){let ft=C.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ct,b.data);else{ft.sort((L,nt)=>L.start-nt.start);let wt=0;for(let L=1;L<ft.length;L++){let nt=ft[wt],$=ft[L],mt=nt.start+nt.count,ht=oe($.start,b.width,4),dt=oe(nt.start,b.width,4);$.start<=mt+1&&ht===dt&&oe($.start+$.count-1,b.width,4)===ht?nt.count=Math.max(nt.count,$.start+$.count-nt.start):(++wt,ft[wt]=$)}ft.length=wt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,nt=ft.length;L<nt;L++){let $=ft[L],mt=Math.floor($.start/4),ht=Math.ceil($.count/4),dt=mt%b.width,Gt=Math.floor(mt/b.width),Ae=ht,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,dt,Gt,Ae,At,W,ct,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ke(C,b,W){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);let it=we(C,b),ft=b.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+W);let wt=n.get(ft);if(ft.version!==wt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let At=pe.getPrimaries(pe.workingColorSpace),Qt=b.colorSpace===br?null:pe.getPrimaries(b.colorSpace),ae=b.colorSpace===br||At===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let et=w(b.image,!1,s.maxTextureSize);et=Kt(b,et);let pt=r.convert(b.format,b.colorSpace),L=r.convert(b.type),nt=T(b.internalFormat,pt,L,b.normalized,b.colorSpace,b.isVideoTexture);ce(ct,b);let $,mt=b.mipmaps,ht=b.isVideoTexture!==!0,dt=wt.__version===void 0||it===!0,Gt=ft.dataReady,Ae=S(b,et);if(b.isDepthTexture)nt=v(b.format===wr,b.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,pt,L,null));else if(b.isDataTexture)if(mt.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Ae,nt,mt[0].width,mt[0].height);for(let At=0,Qt=mt.length;At<Qt;At++)$=mt[At],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,L,$.data):e.texImage2D(i.TEXTURE_2D,At,nt,$.width,$.height,0,pt,L,$.data);b.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,Ae,nt,et.width,et.height),Gt&&rn(b,et,pt,L)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,pt,L,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,nt,mt[0].width,mt[0].height,et.depth);for(let At=0,Qt=mt.length;At<Qt;At++)if($=mt[At],b.format!==ps)if(pt!==null)if(ht){if(Gt)if(b.layerUpdates.size>0){let ae=up($.width,$.height,b.format,b.type);for(let St of b.layerUpdates){let De=$.data.subarray(St*ae/$.data.BYTES_PER_ELEMENT,(St+1)*ae/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,St,$.width,$.height,1,pt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,$.width,$.height,et.depth,pt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,nt,$.width,$.height,et.depth,0,$.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,$.width,$.height,et.depth,pt,L,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,nt,$.width,$.height,et.depth,0,pt,L,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,Ae,nt,mt[0].width,mt[0].height);for(let At=0,Qt=mt.length;At<Qt;At++)$=mt[At],b.format!==ps?pt!==null?ht?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,At,nt,$.width,$.height,0,$.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,$.width,$.height,pt,L,$.data):e.texImage2D(i.TEXTURE_2D,At,nt,$.width,$.height,0,pt,L,$.data)}else if(b.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,nt,et.width,et.height,et.depth),Gt)if(b.layerUpdates.size>0){let At=up(et.width,et.height,b.format,b.type);for(let Qt of b.layerUpdates){let ae=et.data.subarray(Qt*At/et.data.BYTES_PER_ELEMENT,(Qt+1)*At/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,et.width,et.height,1,pt,L,ae)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,L,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,pt,L,et.data);else if(b.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,Ae,nt,et.width,et.height,et.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,L,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,pt,L,et.data);else if(b.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,Ae,nt,et.width,et.height);else{let At=et.width,Qt=et.height;for(let ae=0;ae<Ae;ae++)e.texImage2D(i.TEXTURE_2D,ae,nt,At,Qt,0,pt,L,null),At>>=1,Qt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),et.parentNode!==At){At.appendChild(et),u.add(b),At.onpaint=Qt=>{let ae=Qt.changedElements;for(let St of u)ae.includes(St.image)&&(St.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let ae=i.RGBA,St=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,St,De,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ht&&dt){let At=ee(mt[0]);e.texStorage2D(i.TEXTURE_2D,Ae,nt,At.width,At.height)}for(let At=0,Qt=mt.length;At<Qt;At++)$=mt[At],ht?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,pt,L,$):e.texImage2D(i.TEXTURE_2D,At,nt,pt,L,$);b.generateMipmaps=!1}else if(ht){if(dt){let At=ee(et);e.texStorage2D(i.TEXTURE_2D,Ae,nt,At.width,At.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,L,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,pt,L,et);x(b)&&b.mipmapsAutoUpdate===!0&&y(ct),wt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ai(C,b,W){if(b.image.length!==6)return;let ct=we(C,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ft=n.get(it);if(it.version!==ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let wt=pe.getPrimaries(pe.workingColorSpace),tt=b.colorSpace===br?null:pe.getPrimaries(b.colorSpace),et=b.colorSpace===br||wt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let St=0;St<6;St++)!pt&&!L?nt[St]=w(b.image[St],!0,s.maxCubemapSize):nt[St]=L?b.image[St].image:b.image[St],nt[St]=Kt(b,nt[St]);let $=nt[0],mt=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),dt=T(b.internalFormat,mt,ht,b.normalized,b.colorSpace),Gt=b.isVideoTexture!==!0,Ae=ft.__version===void 0||ct===!0,At=it.dataReady,Qt=S(b,$);ce(i.TEXTURE_CUBE_MAP,b);let ae;if(b.isDepthTexture){if(dt=v(b.format===wr,b.type),Ae)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,$.width,$.height,0,mt,ht,null)}else if(pt){Gt&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,dt,$.width,$.height);for(let St=0;St<6;St++){ae=nt[St].mipmaps;for(let De=0;De<ae.length;De++){let Un=ae[De];b.format!==ps?mt!==null?Gt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De,0,0,Un.width,Un.height,mt,Un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De,dt,Un.width,Un.height,0,Un.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De,0,0,Un.width,Un.height,mt,ht,Un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De,dt,Un.width,Un.height,0,mt,ht,Un.data)}}}else{if(ae=b.mipmaps,Gt&&Ae){ae.length>0&&Qt++;let St=ee(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,dt,St.width,St.height)}for(let St=0;St<6;St++)if(L){Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt[St].width,nt[St].height,mt,ht,nt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,nt[St].width,nt[St].height,0,mt,ht,nt[St].data);for(let De=0;De<ae.length;De++){let Or=ae[De].image[St].image;Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De+1,0,0,Or.width,Or.height,mt,ht,Or.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De+1,dt,Or.width,Or.height,0,mt,ht,Or.data)}}else{Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,mt,ht,nt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,mt,ht,nt[St]);for(let De=0;De<ae.length;De++){let Un=ae[De];Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De+1,0,0,mt,ht,Un.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,De+1,dt,mt,ht,Un.image[St])}}}x(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ft.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Xe(C,b,W,ct,it,ft){let wt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=T(W.internalFormat,wt,tt,W.normalized,W.colorSpace),pt=n.get(b),L=n.get(W);if(L.__renderTarget=b,!pt.__hasExternalTextures){let nt=Math.max(1,b.width>>ft),$=Math.max(1,b.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,et,nt,$,b.depth,0,wt,tt,null):e.texImage2D(it,ft,et,nt,$,0,wt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,L.__webglTexture,0,Ce(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,L.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ts(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let ct=b.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,ft=v(b.stencilBuffer,it),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),ft,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let ct=b.textures;for(let it=0;it<ct.length;it++){let ft=ct[it],wt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),et=T(ft.internalFormat,wt,tt,ft.normalized,ft.colorSpace);vt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(b),et,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(b),et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function un(C,b,W){let ct=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(b.depthTexture);it.__renderTarget=b;let ft=ct?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),ct?_t(b.depthTexture,0):at(b.depthTexture,0);let wt=it.__webglTexture,tt=Ce(b),et=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,pt=b.depthTexture.format===wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===mr)vt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,et,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,et,wt,0);else if(b.depthTexture.format===wr)vt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,et,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,et,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=ct}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)un(b.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?un(b.__webglFramebuffer[0],C,0):un(b.__webglFramebuffer,C,0);else if(W){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),ts(b.__webglDepthbuffer[ct],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ts(b.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ui(C,b,W){let ct=n.get(C);b!==void 0&&Xe(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&li(C)}function Tn(C){let b=C.texture,W=n.get(C),ct=n.get(b);C.addEventListener("dispose",N),F(C);let it=C.textures,ft=C.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,o.memory.textures++),ft){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<b.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(wt)for(let tt=0,et=it.length;tt<et;tt++){let pt=n.get(it[tt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let pt=r.convert(et.format,et.colorSpace),L=r.convert(et.type),nt=T(et.internalFormat,pt,L,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),$=Ce(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,nt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ts(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),ce(i.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Xe(W.__webglFramebuffer[tt][et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Xe(W.__webglFramebuffer[tt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);x(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let tt=0,et=it.length;tt<et;tt++){let pt=it[tt],L=n.get(pt),nt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,L.__webglTexture),ce(nt,pt),Xe(W.__webglFramebuffer,C,pt,i.COLOR_ATTACHMENT0+tt,nt,0),x(pt)&&y(nt)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),ce(tt,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Xe(W.__webglFramebuffer[et],C,b,i.COLOR_ATTACHMENT0,tt,et);else Xe(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,tt,0);x(b)?y(tt):b.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&li(C)}function k(C){let b=C.textures;for(let W=0,ct=b.length;W<ct;W++){let it=b[W];if(x(it)&&it.mipmapsAutoUpdate===!0){let ft=E(C),wt=n.get(it).__webglTexture;e.bindTexture(ft,wt),y(ft),e.unbindTexture()}}}let yi=[];function Ue(C){if(C.samples>0){if(vt(C)===!1){let b=C.textures,W=C.width,ct=C.height,it=i.COLOR_BUFFER_BIT,ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),tt=b.length>1;if(tt)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let L=n.get(b[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,it,i.NEAREST),c===!0&&(yi.length=0,yi.push(i.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yi.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yi))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);let L=n.get(b[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function En(C){let b=o.render.frame;A.get(C)!==b&&(A.set(C,b),C.update())}function Kt(C,b){let W=C.colorSpace,ct=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==cc&&W!==br&&(pe.getTransfer(W)===Me?(ct!==ps||it!==Vi)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),b}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ct,this.resetTextureUnits=H,this.getTextureUnits=K,this.setTextureUnits=ot,this.setTexture2D=at,this.setTexture2DArray=ut,this.setTexture3D=Bt,this.setTextureCube=_t,this.rebindTextures=Ui,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=vt,this.dispose=Q}function HS(i,t){function e(n,s=br){let r,o=pe.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===qh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qd)return i.BYTE;if(n===Kd)return i.SHORT;if(n===ll)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Ls)return i.UNSIGNED_INT;if(n===rs)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===$d)return i.RGB;if(n===ps)return i.RGBA;if(n===mr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===Zh)return i.RED_INTEGER;if(n===io)return i.RG;if(n===jh)return i.RG_INTEGER;if(n===$h)return i.RGBA_INTEGER;if(n===zc||n===kc||n===Uc||n===Nc)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tu||n===eu||n===nu||n===iu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===su||n===ru||n===ou||n===au||n===lu||n===Oc||n===cu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===su||n===ru)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ou)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===au)return r.COMPRESSED_R11_EAC;if(n===lu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oc)return r.COMPRESSED_RG11_EAC;if(n===cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Au||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===vu||n===xu||n===yu||n===wu||n===bu||n===_u)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Au)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===du)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mu||n===Su||n===Tu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mu)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eu||n===Cu||n===Gc||n===Pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:VS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends Ws{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,A=null,u=null,h=null,f=null,d=null,g=typeof XRWebGLBinding<"u",p=new Tp,m={},w=e.getContextAttributes(),x=null,y=null,E=[],T=[],v=new Ft,S=null,F=null,P=new Jn;P.viewport=new Le;let R=new Jn;R.viewport=new Le;let N=[P,R],O=new Gh,B=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=E[Z];return at===void 0&&(at=new ja,E[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=E[Z];return at===void 0&&(at=new ja,E[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=E[Z];return at===void 0&&(at=new ja,E[Z]=at),at.getHandSpace()};function J(Z){let at=T.indexOf(Z.inputSource);if(at===-1)return;let ut=E[at];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||o),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",rt);for(let Z=0;Z<E.length;Z++){let at=T[Z];at!==null&&(T[Z]=null,E[Z].disconnect(at))}B=null,Q=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(x),f=null,h=null,u=null,s=null,y=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",rt),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Bt=null,_t=null;w.depth&&(_t=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=w.stencil?wr:mr,Bt=w.stencil?Jo:Ls);let Zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new fn(h.textureWidth,h.textureHeight,{format:ps,type:Vi,depthTexture:new vr(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ut={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fn(f.framebufferWidth,f.framebufferHeight,{format:ps,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(Z){for(let at=0;at<Z.removed.length;at++){let ut=Z.removed[at],Bt=T.indexOf(ut);Bt>=0&&(T[Bt]=null,E[Bt].disconnect(ut))}for(let at=0;at<Z.added.length;at++){let ut=Z.added[at],Bt=T.indexOf(ut);if(Bt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=T.length){T.push(ut),Bt=Zt;break}else if(T[Zt]===null){T[Zt]=ut,Bt=Zt;break}if(Bt===-1)break}let _t=E[Bt];_t&&_t.connect(ut)}}function D(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ut=Z.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),O.near=R.near=P.near=at,O.far=R.far=P.far=ut,(B!==O.near||Q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,Q=O.far),O.layers.mask=Z.layers.mask|6,P.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let Bt=Z.parent,_t=O.cameras;D(O,Bt);for(let Zt=0;Zt<_t.length;Zt++)D(_t[Zt],Bt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,O,Bt)};function H(Z,at,ut){ut===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(Z){return m[Z]};let K=null;function ot(Z,at){if(A=at.getViewerPose(l||o),d=at,A!==null){let ut=A.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Bt=!1;ut.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let Ut=0;Ut<ut.length;Ut++){let ce=ut[Ut],we=null;if(f!==null)we=f.getViewport(ce);else{let rn=u.getViewSubImage(h,ce);we=rn.viewport,Ut===0&&(t.setRenderTargetTextures(y,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(y))}let oe=N[Ut];oe===void 0&&(oe=new Jn,oe.layers.enable(Ut),oe.viewport=new Le,N[Ut]=oe),oe.matrix.fromArray(ce.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ce.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(we.x,we.y,we.width,we.height),Ut===0&&(O.matrix.copy(oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(oe)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Ut=u.getDepthInformation(ut[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,s.renderState)}if(_t&&_t.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<ut.length;Ut++){let ce=ut[Ut].camera;if(ce){let we=m[ce];we||(we=new bc,m[ce]=we);let oe=u.getCameraImage(ce);we.sourceTexture=oe}}}}for(let ut=0;ut<E.length;ut++){let Bt=T[ut],_t=E[ut];Bt!==null&&_t!==void 0&&_t.update(Bt,at,l||o)}K&&K(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),d=null}let Ct=new pv;Ct.setAnimationLoop(ot),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},WS=new Xt,Sv=new te;Sv.set(-1,0,0,0,1,0,0,0,1);function XS(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,cp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,x,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),A(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,w,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=t.get(m),x=w.envMap,y=w.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(WS.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sv),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,w,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function A(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let w=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function YS(i,t,e,n){let s={},r={};function o(w,x){let y=x.program;n.uniformBlockBinding(w,y,s[w.id])}function a(w,x){let y=s[w.id];y===void 0&&(d(w),y=c(w),s[w.id]=y,w.addEventListener("dispose",p));let E=x.program;n.updateUBOMapping(w,E);let T=t.render.frame;r[w.id]!==T&&(l(w),r[w.id]=T)}function c(w){let x=i.createBuffer(),y=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(w){let x=s[w.id],y=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,v=y.length;T<v;T++){let S=y[T];if(Array.isArray(S))for(let F=0,P=S.length;F<P;F++)A(S[F],T,F,E);else A(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(w,x,y,E){if(h(w,x,y,E)===!0){let T=w.__offset,v=w.value;if(Array.isArray(v)){let S=0;for(let F=0;F<v.length;F++){let P=v[F],R=g(P,!0);u(P,w.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function u(w,x,y){typeof w=="number"||typeof w=="boolean"?x[y]=w:w.isMatrix3?(x[y]=w.elements[0],x[y+1]=w.elements[1],x[y+2]=w.elements[2],x[y+3]=0,x[y+4]=w.elements[3],x[y+5]=w.elements[4],x[y+6]=w.elements[5],x[y+7]=0,x[y+8]=w.elements[6],x[y+9]=w.elements[7],x[y+10]=w.elements[8],x[y+11]=0):ArrayBuffer.isView(w)?x.set(w.subarray(0,x.length-y),y):w.toArray(x,y)}function h(w,x,y,E){let T=w.value,v=x+"_"+y;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let S=E[v],F=!1;for(let P=0;P<T.length;P++)f(T[P],S,P)===!0&&(F=!0);return F}return f(T,E,v)}function f(w,x,y){if(x[y]===void 0)return typeof w=="number"||typeof w=="boolean"?x[y]=w:ArrayBuffer.isView(w)?x[y]=w.slice():x[y]=w.clone(),!0;{let E=x[y];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return x[y]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function d(w){let x=w.uniforms,y=0,E=16;for(let v=0,S=x.length;v<S;v++){let F=Array.isArray(x[v])?x[v]:[x[v]];for(let P=0,R=F.length;P<R;P++){let N=F[P],O=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(x[v])||Array.isArray(N.value),Q=y;for(let q=0,rt=O.length;q<rt;q++){let D=O[q],H=g(D,B),K=y%E,ot=K%H.boundary,Ct=K+ot;y+=ot,Ct!==0&&E-Ct<H.storage&&(y+=E-Ct),q===0&&(Q=y),y+=H.storage}let J=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new J((y-Q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Q}}let T=y%E;return T>0&&(y+=E-T),w.__size=y,w.__cache={},this}function g(w,x){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=16,y.storage=48):w.isMatrix4?(y.boundary=16,y.storage=64):w.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(y.boundary=16,y.storage=w.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",w),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(w){let x=w.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:m}}var qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Js=null;function KS(){return Js===null&&(Js=new el(qS,16,16,io,Pn),Js.name="DFG_LUT",Js.minFilter=_i,Js.magFilter=_i,Js.wrapS=Qs,Js.wrapT=Qs,Js.generateMipmaps=!1,Js.needsUpdate=!0),Js}var Du=class{constructor(t={}){let{canvas:e=Og(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Vi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=f,p=new Set([$h,jh,Zh]),m=new Set([Vi,Ls,ll,Jo,qh,Kh]),w=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,v=[],S=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,N=null,O=null,B=null,Q=null;this._outputColorSpace=Kn;let J=0,q=0,rt=null,D=-1,H=null,K=new Le,ot=new Le,Ct=null,Z=new Mt(0),at=0,ut=e.width,Bt=e.height,_t=1,Zt=null,Ge=null,Ut=new Le(0,0,ut,Bt),ce=new Le(0,0,ut,Bt),we=!1,oe=new Jr,rn=new Th,ke=!1,ai=!1,Xe=new Xt,ts=new U,un=new Le,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function Tn(){return rt===null?_t:1}let k=n;function yi(_,z){return e.getContext(_,z)}let Ue,Ce,vt,En,Kt,ee,C,b,W,ct,it,ft,wt,tt,et,pt,L,nt,$,mt,ht,dt,Gt;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let z="webgl2";if(k=yi(z,_),k===null)throw yi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(_){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",St,!1),jt("WebGLRenderer: "+_.message),_}function Ae(){Ue=new oM(k),Ue.init(),ht=new HS(k,Ue),Ce=new K_(k,Ue,t,ht),vt=new OS(k,Ue),Ce.reversedDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),O=k.createFramebuffer(),B=k.createFramebuffer(),Q=k.createFramebuffer(),En=new cM(k),Kt=new TS,ee=new GS(k,Ue,vt,Kt,Ce,ht,En),C=new rM(P),b=new hw(k),dt=new Y_(k,b),W=new aM(k,b,En,dt),ct=new hM(k,W,b,dt,En),nt=new AM(k,Ce,ee),et=new J_(Kt),it=new SS(P,C,Ue,Ce,dt,et),ft=new XS(P,Kt),wt=new CS,tt=new LS(Ue),L=new X_(P,C,vt,ct,d,c),pt=new NS(P,ct,Ce),Gt=new YS(k,En,Ce,vt),$=new q_(k,Ue,En),mt=new lM(k,Ue,En),En.programs=it.programs,P.capabilities=Ce,P.extensions=Ue,P.properties=Kt,P.renderLists=wt,P.shadowMap=pt,P.state=vt,P.info=En}g!==Vi&&(F=new fM(g,e.width,e.height,a,s,r));let At=new Ep(P,k);this.xr=At,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let _=Ue.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ue.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(_){_!==void 0&&(_t=_,this.setSize(ut,Bt,!1))},this.getSize=function(_){return _.set(ut,Bt)},this.setSize=function(_,z,j=!0){if(At.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=_,Bt=z,e.width=Math.floor(_*_t),e.height=Math.floor(z*_t),j===!0&&(e.style.width=_+"px",e.style.height=z+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,_,z)},this.getDrawingBufferSize=function(_){return _.set(ut*_t,Bt*_t).floor()},this.setDrawingBufferSize=function(_,z,j){ut=_,Bt=z,_t=j,e.width=Math.floor(_*j),e.height=Math.floor(z*j),this.setViewport(0,0,_,z)},this.setEffects=function(_){if(g===Vi){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let z=0;z<_.length;z++)if(_[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(K)},this.getViewport=function(_){return _.copy(Ut)},this.setViewport=function(_,z,j,V){_.isVector4?Ut.set(_.x,_.y,_.z,_.w):Ut.set(_,z,j,V),vt.viewport(K.copy(Ut).multiplyScalar(Tn()).round())},this.getScissor=function(_){return _.copy(ce)},this.setScissor=function(_,z,j,V){_.isVector4?ce.set(_.x,_.y,_.z,_.w):ce.set(_,z,j,V),vt.scissor(ot.copy(ce).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(_){vt.setScissorTest(we=_)},this.setOpaqueSort=function(_){Zt=_},this.setTransparentSort=function(_){Ge=_},this.getClearColor=function(_){return _.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(_=!0,z=!0,j=!0){let V=0;if(_){let Y=!1;if(rt!==null){let bt=rt.texture.format;Y=p.has(bt)}if(Y){let bt=rt.texture.type,Rt=m.has(bt),xt=L.getClearColor(),Pt=L.getClearAlpha(),Nt=xt.r,se=xt.g,ge=xt.b;Rt?(w[0]=Nt,w[1]=se,w[2]=ge,w[3]=Pt,k.clearBufferuiv(k.COLOR,0,w)):(x[0]=Nt,x[1]=se,x[2]=ge,x[3]=Pt,k.clearBufferiv(k.COLOR,0,x))}else V|=k.COLOR_BUFFER_BIT}z&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),wt.dispose(),tt.dispose(),ee.dispose(),Kt.dispose(),C.dispose(),ct.dispose(),W.dispose(),dt.dispose(),Gt.dispose(),it.dispose(),At.dispose(),At.removeEventListener("sessionstart",p0),At.removeEventListener("sessionend",m0),Io.stop()};function Qt(_){_.preventDefault(),uc("WebGLRenderer: Context Lost."),R=!0}function ae(){uc("WebGLRenderer: Context Restored."),R=!1;let _=En.autoReset,z=pt.enabled,j=pt.autoUpdate,V=pt.needsUpdate,Y=pt.type;Ae(),En.autoReset=_,pt.enabled=z,pt.autoUpdate=j,pt.needsUpdate=V,pt.type=Y}function St(_){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function De(_){let z=_.target;z.removeEventListener("dispose",De),Un(z)}function Un(_){Or(_),Kt.remove(_)}function Or(_){let z=Kt.get(_).programs;z!==void 0&&(z.forEach(function(j){it.releaseProgram(j)}),_.isShaderMaterial&&it.releaseShaderCache(_))}this.renderBufferDirect=function(_,z,j,V,Y,bt){z===null&&(z=li);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xt=ny(_,z,j,V,Y);vt.setMaterial(V,Rt);let Pt=j.index,Nt=1;if(V.wireframe===!0){if(Pt=W.getWireframeAttribute(j),Pt===void 0)return;Nt=2}let se=j.drawRange,ge=j.attributes.position,Dt=se.start*Nt,ve=(se.start+se.count)*Nt;bt!==null&&(Dt=Math.max(Dt,bt.start*Nt),ve=Math.min(ve,(bt.start+bt.count)*Nt)),Pt!==null?(Dt=Math.max(Dt,0),ve=Math.min(ve,Pt.count)):ge!=null&&(Dt=Math.max(Dt,0),ve=Math.min(ve,ge.count));let yn=ve-Dt;if(yn<0||yn===1/0)return;dt.setup(Y,V,xt,j,Pt);let Ye,He=$;if(Pt!==null&&(Ye=b.get(Pt),He=mt,He.setIndex(Ye)),Y.isMesh)V.wireframe===!0?(vt.setLineWidth(V.wireframeLinewidth*Tn()),He.setMode(k.LINES)):He.setMode(k.TRIANGLES);else if(Y.isLine){let ci=V.linewidth;ci===void 0&&(ci=1),vt.setLineWidth(ci*Tn()),Y.isLineSegments?He.setMode(k.LINES):Y.isLineLoop?He.setMode(k.LINE_LOOP):He.setMode(k.LINE_STRIP)}else Y.isPoints?He.setMode(k.POINTS):Y.isSprite&&He.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))He.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ci=Y._multiDrawStarts,Lt=Y._multiDrawCounts,wi=Y._multiDrawCount,Te=Pt?b.get(Pt).bytesPerElement:1,Do=Kt.get(V).currentProgram.getUniforms();for(let Ai=0;Ai<wi;Ai++)Do.setValue(k,"_gl_DrawID",Ai),He.render(ci[Ai]/Te,Lt[Ai])}else if(Y.isInstancedMesh)He.renderInstances(Dt,yn,Y.count);else if(j.isInstancedBufferGeometry){let ci=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lt=Math.min(j.instanceCount,ci);He.renderInstances(Dt,yn,Lt)}else He.render(Dt,yn)};function d0(_,z,j,V){N!==null&&_.isNodeMaterial&&N.setObject(V,_),ke===!0&&et.setState(_,j,!1),_.transparent===!0&&_.side===Hn&&_.forceSinglePass===!1?(_.side=bn,_.needsUpdate=!0,ql(_,z,V),_.side=no,_.needsUpdate=!0,ql(_,z,V),_.side=Hn):ql(_,z,V)}this.compile=function(_,z,j=null){j===null&&(j=_),N!==null&&N.renderStart(_,z,j),T=tt.get(j),T.init(z),S.push(T),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),_!==j&&_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),ai=this.localClippingEnabled,ke=et.init(this.clippingPlanes,ai),ke===!0&&et.setGlobalState(this.clippingPlanes,z),N!==null&&pt.render(T.state.shadowsArray,j,z);let V=new Set;return _.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Rt=0;Rt<bt.length;Rt++){let xt=bt[Rt];d0(xt,j,z,Y),V.add(xt)}else d0(bt,j,z,Y),V.add(bt)}),T=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(_,z,j=null){let V=this.compile(_,z,j);return new Promise(Y=>{function bt(){if(V.forEach(function(Rt){let Pt=Kt.get(Rt).currentProgram;(Pt===void 0||Pt.isReady())&&V.delete(Rt)}),V.size===0){Y(_);return}setTimeout(bt,10)}Ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ad=null;function ty(_){ad&&ad(_)}function p0(){Io.stop()}function m0(){Io.start()}let Io=new pv;Io.setAnimationLoop(ty),typeof self<"u"&&Io.setContext(self),this.setAnimationLoop=function(_){ad=_,At.setAnimationLoop(_),_===null?Io.stop():Io.start()},At.addEventListener("sessionstart",p0),At.addEventListener("sessionend",m0),this.render=function(_,z){if(z!==void 0&&z.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(_,z);let j=At.enabled===!0&&At.isPresenting===!0,V=F!==null&&(rt===null||j)&&F.begin(P,rt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(z),z=At.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,z,rt),T=tt.get(_,S.length),T.init(z),T.state.textureUnits=ee.getTextureUnits(),S.push(T),Xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?rn.setFromArrayCamera(z):oe.setFromProjectionMatrix(Xe,ds,z.reversedDepth),ai=this.localClippingEnabled,ke=et.init(this.clippingPlanes,ai),E=wt.get(_,v.length),E.init(),v.push(E),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Rt=P.xr.getDepthSensingMesh();Rt!==null&&ld(Rt,z,-1/0,P.sortObjects)}ld(_,z,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Zt,Ge),Ui=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ui&&L.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),ke===!0&&et.beginShadows();let Y=T.state.shadowsArray;if(pt.render(Y,_,z),ke===!0&&et.endShadows(),(V&&F.hasRenderPass())===!1){let Rt=E.opaque,xt=E.transmissive;if(T.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(xt.length>0)for(let Nt=0,se=Pt.length;Nt<se;Nt++){let ge=Pt[Nt];v0(Rt,xt,_,ge)}Ui&&L.render(_);for(let Nt=0,se=Pt.length;Nt<se;Nt++){let ge=Pt[Nt];g0(E,_,ge,ge.viewport)}}else xt.length>0&&v0(Rt,xt,_,z),Ui&&L.render(_),g0(E,_,z)}rt!==null&&q===0&&(ee.updateMultisampleRenderTarget(rt),ee.updateRenderTargetMipmap(rt)),V&&F.end(P),_.isScene===!0&&_.onAfterRender(P,_,z),dt.resetDefaultState(),D=-1,H=null,S.pop(),S.length>0?(T=S[S.length-1],ee.setTextureUnits(T.state.textureUnits),ke===!0&&et.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function ld(_,z,j,V){if(_.visible===!1)return;if(_.layers.test(z.layers)){if(_.isGroup)j=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(z);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Rt=z.isArrayCamera?rn:oe;if(!_.frustumCulled||_.intersectsFrustum(Rt)){V&&un.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Xe);let xt=ct.update(_),Pt=_.material;Pt.visible&&E.push(_,xt,Pt,j,un.z,null,z)}}else if(_.isMesh||_.isLine||_.isPoints){let Rt=z.isArrayCamera?rn:oe;if(!_.frustumCulled||_.intersectsFrustum(Rt)){let xt=ct.update(_),Pt=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),un.copy(_.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),un.copy(xt.boundingSphere.center)),un.applyMatrix4(_.matrixWorld).applyMatrix4(Xe)),Array.isArray(Pt)){let Nt=xt.groups;for(let se=0,ge=Nt.length;se<ge;se++){let Dt=Nt[se],ve=Pt[Dt.materialIndex];ve&&ve.visible&&E.push(_,xt,ve,j,un.z,Dt,z)}}else Pt.visible&&E.push(_,xt,Pt,j,un.z,null,z)}}}let bt=_.children;for(let Rt=0,xt=bt.length;Rt<xt;Rt++)ld(bt[Rt],z,j,V)}function g0(_,z,j,V){let{opaque:Y,transmissive:bt,transparent:Rt}=_;T.setupLightsView(j),ke===!0&&et.setGlobalState(P.clippingPlanes,j),V&&vt.viewport(K.copy(V)),Y.length>0&&kA(Y,z,j),bt.length>0&&kA(bt,z,j),Rt.length>0&&kA(Rt,z,j),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function v0(_,z,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Dt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new fn(1,1,{generateMipmaps:!0,type:Dt?Pn:Vi,minFilter:Ds,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let bt=T.state.transmissionRenderTarget[V.id],Rt=V.viewport||K;bt.setSize(Rt.z*P.transmissionResolutionScale,Rt.w*P.transmissionResolutionScale);let xt=P.getRenderTarget(),Pt=P.getActiveCubeFace(),Nt=P.getActiveMipmapLevel();P.setRenderTarget(bt),P.getClearColor(Z),at=P.getClearAlpha(),at<1&&P.setClearColor(16777215,.5),P.clear(),Ui&&L.render(j);let se=P.toneMapping;P.toneMapping=Ks;let ge=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ke===!0&&et.setGlobalState(P.clippingPlanes,V),kA(_,j,V),ee.updateMultisampleRenderTarget(bt),ee.updateRenderTargetMipmap(bt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ve=0,yn=z.length;ve<yn;ve++){let Ye=z[ve],{object:He,geometry:ci,material:Lt,group:wi}=Ye;if(Lt.side===Hn&&He.layers.test(V.layers)){let Te=Lt.side;Lt.side=bn,Lt.needsUpdate=!0,x0(He,j,V,ci,Lt,wi),Lt.side=Te,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(ee.updateMultisampleRenderTarget(bt),ee.updateRenderTargetMipmap(bt))}P.setRenderTarget(xt,Pt,Nt),P.setClearColor(Z,at),ge!==void 0&&(V.viewport=ge),P.toneMapping=se}function kA(_,z,j){let V=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,bt=_.length;Y<bt;Y++){let Rt=_[Y],{object:xt,geometry:Pt,group:Nt}=Rt,se=Rt.material;se.allowOverride===!0&&V!==null&&(se=V),xt.layers.test(j.layers)&&x0(xt,z,j,Pt,se,Nt)}}function x0(_,z,j,V,Y,bt){N!==null&&Y.isNodeMaterial&&N.setObject(_,Y),_.onBeforeRender(P,z,j,V,Y,bt),_.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Y.onBeforeRender(P,z,j,V,_,bt),Y.transparent===!0&&Y.side===Hn&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,P.renderBufferDirect(j,z,V,Y,_,bt),Y.side=no,Y.needsUpdate=!0,P.renderBufferDirect(j,z,V,Y,_,bt),Y.side=Hn):P.renderBufferDirect(j,z,V,Y,_,bt),_.onAfterRender(P,z,j,V,Y,bt)}function y0(_){let z=0;for(let j of _)j.texture!==null&&z++;return z}function ql(_,z,j){z.isScene!==!0&&(z=li);let V=Kt.get(_),Y=T.state.lights,bt=T.state.shadowsArray,Rt=Y.state.version,xt=it.getParameters(_,Y.state,bt,z,j,T.state.lightProbeGridArray),Pt=it.getProgramCacheKey(xt),Nt=V.programs;V.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;let se=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;V.envMap=C.get(_.envMap||V.environment,se),V.envMapRotation=V.environment!==null&&_.envMap===null?z.environmentRotation:_.envMapRotation,Nt===void 0&&(_.addEventListener("dispose",De),Nt=new Map,V.programs=Nt,V.programVariants=new Map);let ge=Nt.get(Pt);if(ge!==void 0){if(V.currentProgram===ge&&V.lightsStateVersion===Rt)return b0(_,xt),ge}else xt.uniforms=it.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,j,xt),_.onBeforeCompile(xt,P),ge=it.acquireProgram(xt,Pt),Nt.set(Pt,ge),V.uniforms=xt.uniforms;let Dt=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Dt.clippingPlanes=et.uniform),b0(_,xt),V.needsLights=sy(_),V.lightsStateVersion=Rt,V.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.sunLights.value=Y.state.sun,Dt.sunLightShadows.value=Y.state.sunShadow,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Dt.sunShadowCascade.value=Y.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=y0(T.state.lightProbeGridArray),V.currentProgram=ge,V.uniformsList=null,ge}function ey(_,z,j,V,Y){let bt=Kt.get(_),Rt=bt.currentProgram.id+","+V+","+Y,xt=bt.programVariants.get(Rt);return xt===void 0?(xt=ql(_,z,j),bt.programVariants.set(Rt,xt)):(bt.currentProgram=xt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=Y),xt}function w0(_){if(_.uniformsList===null){let z=_.currentProgram.getUniforms();_.uniformsList=cl.seqWithValue(z.seq,_.uniforms)}return _.uniformsList}function b0(_,z){let j=Kt.get(_);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function ny(_,z,j,V,Y){z.isScene!==!0&&(z=li),ee.resetTextureUnits();let bt=z.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,xt=rt===null?P.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:pe.workingColorSpace,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Nt=C.get(V.envMap||Rt,Pt),se=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ge=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!j.morphAttributes.position,ve=!!j.morphAttributes.normal,yn=!!j.morphAttributes.color,Ye=Ks;V.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ye=P.toneMapping);let He=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ci=He!==void 0?He.length:0,Lt=Kt.get(V),wi=T.state.lights;if(ke===!0&&(ai===!0||_!==H)){let an=_===H&&V.id===D;et.setState(V,_,an)}let Te=!1,Do=!1;V.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==wi.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==Nt||V.fog===!0&&Lt.fog!==bt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==et.numPlanes||Lt.numIntersection!==et.numIntersection)||Lt.vertexAlphas!==se||Lt.vertexTangents!==ge||Lt.morphTargets!==Dt||Lt.morphNormals!==ve||Lt.morphColors!==yn||Lt.morphTargetsCount!==ci||Lt.numLightProbeGrids!==y0(T.state.lightProbeGridArray)?Te=!0:(Lt.outputColorSpace!==xt||Lt.toneMapping!==Ye)&&(Do=!0):(Te=!0,Lt.__version=V.version);let Ai=Lt.currentProgram;(Te===!0||Do===!0)&&(Ai=Do===!0?ey(V,z,Y,xt,Ye):ql(V,z,Y),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Ai,Lt));let UA=!1,Gr=!1,Lo=!1,_e=Ai.getUniforms(),qn=Lt.uniforms;if(vt.useProgram(Ai.program)&&(UA=!0,Gr=!0,Lo=!0),V.id!==D&&(D=V.id,Gr=!0),UA||H!==_){vt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",_.projectionMatrix),_e.setValue(k,"viewMatrix",_.matrixWorldInverse);let Nn=_e.map.cameraPosition;Nn!==void 0&&Nn.setValue(k,ts.setFromMatrixPosition(_.matrixWorld)),Ce.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_e.setValue(k,"isOrthographic",_.isOrthographicCamera===!0),H!==_&&(H=_,Gr=!0,Lo=!0)}if(Lt.needsLights&&(wi.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",wi.state.sunShadowMap,ee),wi.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",wi.state.directionalShadowMap,ee),wi.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",wi.state.spotShadowMap,ee),wi.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",wi.state.pointShadowMap,ee)),Y.isSkinnedMesh){_e.setOptional(k,Y,"bindMatrix"),_e.setOptional(k,Y,"bindMatrixInverse");let an=Y.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),_e.setValue(k,"boneTexture",an.boneTexture,ee))}Y.isBatchedMesh&&(_e.setOptional(k,Y,"batchingTexture"),_e.setValue(k,"batchingTexture",Y._matricesTexture,ee),_e.setOptional(k,Y,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",Y._indirectTexture,ee),_e.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",Y._colorsTexture,ee));let Ts=j.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&nt.update(Y,j,Ai),(Gr||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,_e.setValue(k,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(qn.envMapIntensity.value=z.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=KS()),Gr){if(_e.setValue(k,"toneMappingExposure",P.toneMappingExposure),Lt.needsLights&&iy(qn,Lo),bt&&V.fog===!0&&ft.refreshFogUniforms(qn,bt),ft.refreshMaterialUniforms(qn,V,_t,Bt,T.state.transmissionRenderTarget[_.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let an=y,Nn=0;for(let lr of T.state.lightProbeGridArray)lr.texture!==null&&(an.textures[Nn]=lr.texture,an.min[Nn]=lr.boundingBox.min,an.max[Nn]=lr.boundingBox.max,an.resolution[Nn]=lr.resolution,Nn++);for(let lr in an)an[lr].length=Nn;qn.probesSH.value=an.textures,qn.probesMin.value=an.min,qn.probesMax.value=an.max,qn.probesResolution.value=an.resolution}cl.upload(k,w0(Lt),qn,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(cl.upload(k,w0(Lt),qn,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_e.setValue(k,"center",Y.center),_e.setValue(k,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(k,"normalMatrix",Y.normalMatrix),_e.setValue(k,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let an=V.uniformsGroups;for(let Nn=0,lr=an.length;Nn<lr;Nn++){let M0=an[Nn];Gt.update(M0,Ai),Gt.bind(M0,Ai)}}return Ai}function iy(_,z){_.ambientLightColor.needsUpdate=z,_.lightProbe.needsUpdate=z,_.sunLights.needsUpdate=z,_.sunLightShadows.needsUpdate=z,_.directionalLights.needsUpdate=z,_.directionalLightShadows.needsUpdate=z,_.pointLights.needsUpdate=z,_.pointLightShadows.needsUpdate=z,_.spotLights.needsUpdate=z,_.spotLightShadows.needsUpdate=z,_.rectAreaLights.needsUpdate=z,_.hemisphereLights.needsUpdate=z}function sy(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(_,z,j){let V=Kt.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Kt.get(_.texture).__webglTexture=z,Kt.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,z){let j=Kt.get(_);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(_,z=0,j=0){rt=_,J=z,q=j;let V=null,Y=!1,bt=!1;if(_){let xt=Kt.get(_);if(xt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,xt.__webglFramebuffer),K.copy(_.viewport),ot.copy(_.scissor),Ct=_.scissorTest,vt.viewport(K),vt.scissor(ot),vt.setScissorTest(Ct),D=-1;return}else if(xt.__webglFramebuffer===void 0)ee.setupRenderTarget(_);else if(xt.__hasExternalTextures)ee.rebindTextures(_,Kt.get(_.texture).__webglTexture,Kt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let se=_.depthTexture;if(xt.__boundDepthTexture!==se){if(se!==null&&Kt.has(se)&&(_.width!==se.image.width||_.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(_)}}let Pt=_.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Nt=Kt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?V=Nt[z][j]:V=Nt[z],Y=!0):_.samples>0&&ee.useMultisampledRTT(_)===!1?V=Kt.get(_).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[j]:V=Nt,K.copy(_.viewport),ot.copy(_.scissor),Ct=_.scissorTest}else K.copy(Ut).multiplyScalar(_t).floor(),ot.copy(ce).multiplyScalar(_t).floor(),Ct=we;if(j!==0&&(V=O),vt.bindFramebuffer(k.FRAMEBUFFER,V)&&vt.drawBuffers(_,V),vt.viewport(K),vt.scissor(ot),vt.setScissorTest(Ct),Y){let xt=Kt.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,xt.__webglTexture,j)}else if(bt){let xt=z;for(let Pt=0;Pt<_.textures.length;Pt++){let Nt=Kt.get(_.textures[Pt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pt,Nt.__webglTexture,j,xt)}}else if(_!==null&&j!==0){let xt=Kt.get(_.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,j)}D=-1};function _0(_){let z=Kt.get(_);return(z.__readFormat!==_.format||z.__readType!==_.type)&&(z.__readFormat=_.format,z.__readType=_.type,z.__formatReadable=Ce.textureFormatReadable(_.format),z.__typeReadable=Ce.textureTypeReadable(_.type)),z}this.readRenderTargetPixels=function(_,z,j,V,Y,bt,Rt,xt=0){if(!(_&&_.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){vt.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let Nt=_.textures[xt],se=Nt.format,ge=Nt.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let Dt=_0(Nt);if(Dt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=_.width-V&&j>=0&&j<=_.height-Y&&k.readPixels(z,j,V,Y,ht.convert(se),ht.convert(ge),bt)}finally{let Nt=rt!==null?Kt.get(rt).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(_,z,j,V,Y,bt,Rt,xt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(z>=0&&z<=_.width-V&&j>=0&&j<=_.height-Y){vt.bindFramebuffer(k.FRAMEBUFFER,Pt);let Nt=_.textures[xt],se=Nt.format,ge=Nt.type;_.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+xt);let Dt=_0(Nt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ve),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(z,j,V,Y,ht.convert(se),ht.convert(ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let yn=rt!==null?Kt.get(rt).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,yn);let Ye=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hg(k,Ye,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ve),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ve),k.deleteSync(Ye),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,z=null,j=0){let V=Math.pow(2,-j),Y=Math.floor(_.image.width*V),bt=Math.floor(_.image.height*V),Rt=z!==null?z.x:0,xt=z!==null?z.y:0;ee.setTexture2D(_,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Rt,xt,Y,bt),vt.unbindTexture()},this.copyTextureToTexture=function(_,z,j=null,V=null,Y=0,bt=0){let Rt,xt,Pt,Nt,se,ge,Dt,ve,yn,Ye=_.isCompressedTexture?_.mipmaps[bt]:_.image;if(j!==null)Rt=j.max.x-j.min.x,xt=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,Nt=j.min.x,se=j.min.y,ge=j.isBox3?j.min.z:0;else{let _e=Math.pow(2,-Y);Rt=Math.floor(Ye.width*_e),xt=Math.floor(Ye.height*_e),_.isDataArrayTexture?Pt=Ye.depth:_.isData3DTexture?Pt=Math.floor(Ye.depth*_e):Pt=1,Nt=0,se=0,ge=0}V!==null?(Dt=V.x,ve=V.y,yn=V.z):(Dt=0,ve=0,yn=0);let He=ht.convert(z.format),ci=ht.convert(z.type),Lt;z.isData3DTexture?(ee.setTexture3D(z,0),Lt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ee.setTexture2DArray(z,0),Lt=k.TEXTURE_2D_ARRAY):(ee.setTexture2D(z,0),Lt=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let wi=vt.getParameter(k.UNPACK_ROW_LENGTH),Te=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),Do=vt.getParameter(k.UNPACK_SKIP_PIXELS),Ai=vt.getParameter(k.UNPACK_SKIP_ROWS),UA=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Ye.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ye.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Nt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,se),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,ge);let Gr=_.isDataArrayTexture||_.isData3DTexture,Lo=z.isDataArrayTexture||z.isData3DTexture;if(_.isDepthTexture){let _e=Kt.get(_),qn=Kt.get(z),Ts=Kt.get(_e.__renderTarget),an=Kt.get(qn.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,Ts.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Nn=0;Nn<Pt;Nn++)Gr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.get(_).__webglTexture,Y,ge+Nn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.get(z).__webglTexture,bt,yn+Nn)),k.blitFramebuffer(Nt,se,Nt+Rt,se+xt,Dt,ve,Dt+Rt,ve+xt,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||_.isRenderTargetTexture||Kt.has(_)){let _e=Kt.get(_),qn=Kt.get(z);vt.bindFramebuffer(k.READ_FRAMEBUFFER,B),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Q);for(let Ts=0;Ts<Pt;Ts++)Gr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,Y,ge+Ts):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,Y),Lo?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qn.__webglTexture,bt,yn+Ts):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qn.__webglTexture,bt),Y!==0?k.blitFramebuffer(Nt,se,Nt+Rt,se+xt,Dt,ve,Dt+Rt,ve+xt,k.COLOR_BUFFER_BIT,k.NEAREST):Lo?k.copyTexSubImage3D(Lt,bt,Dt,ve,yn+Ts,Nt,se,Rt,xt):k.copyTexSubImage2D(Lt,bt,Dt,ve,Nt,se,Rt,xt);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Lo?_.isDataTexture||_.isData3DTexture?k.texSubImage3D(Lt,bt,Dt,ve,yn,Rt,xt,Pt,He,ci,Ye.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,bt,Dt,ve,yn,Rt,xt,Pt,He,Ye.data):k.texSubImage3D(Lt,bt,Dt,ve,yn,Rt,xt,Pt,He,ci,Ye):_.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,Dt,ve,Rt,xt,He,ci,Ye.data):_.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,Dt,ve,Ye.width,Ye.height,He,Ye.data):k.texSubImage2D(k.TEXTURE_2D,bt,Dt,ve,Rt,xt,He,ci,Ye);vt.pixelStorei(k.UNPACK_ROW_LENGTH,wi),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Do),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Ai),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,UA),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),vt.unbindTexture()},this.initRenderTarget=function(_){Kt.get(_).__webglFramebuffer===void 0&&ee.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ee.setTextureCube(_,0):_.isData3DTexture?ee.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ee.setTexture2DArray(_,0):ee.setTexture2D(_,0),vt.unbindTexture()},this.resetState=function(){J=0,q=0,rt=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Tr={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Si=U,js=ln,ZS=Oi,M={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},In=.085,Ip=Tr.names,$e=Ip.map(i=>new Si(...Tr.bones[i])),Mi=i=>Ip.indexOf(i),Cp=new Si(1,0,0),Tv=new Si(0,1,0),qc=new Si(0,0,1),so=35*Math.PI/180,$n={th:$e[Mi("thighL")].distanceTo($e[Mi("shinL")]),sh:$e[Mi("shinL")].distanceTo($e[Mi("footL")]),ua:$e[Mi("armL")].distanceTo($e[Mi("foreL")]),fa:$e[Mi("foreL")].distanceTo($e[Mi("handL")])},Er=new Si,Kc=new Si,jS=new Si,zu=new Si,Pp=new Si,Cr=new js,Jc=new js,ku=new js,Uu=new ZS,Ev=new Xt;function Nu(i,t,e){zu.copy(t).negate(),Pp.crossVectors(zu,e).normalize();let n=jS.crossVectors(Pp,zu).normalize();return Ev.makeBasis(Pp,zu,n),i.setFromRotationMatrix(Ev)}var pi=()=>{let i=new Float32Array(M.N);return i[M.L]=.095,i[M.R]=-.095,i[M.L+1]=i[M.R+1]=In,i};function Vu(){return Ip.map((i,t)=>{let e=new Ho;return e.name=i,e.position.copy($e[t]),e})}var Cv=()=>$e.map(i=>new Xt().makeTranslation(-i.x,-i.y,-i.z)),Zc=new js,ro=new js,Bp=new js,Rp=new js,ul=new Si,Ou=new Si,oo=new Si,Gu=new js,ms=new Si,Pr=new Si;function Qu(i,t){Zc.setFromEuler(Uu.set(t[M.ppitch],t[M.pyaw],t[M.proll],"YXZ")),ro.setFromEuler(Uu.set(t[M.cpitch],t[M.cyaw],t[M.croll],"YXZ")),Bp.slerpQuaternions(Zc,ro,.5);let e=i[0];e.position.copy($e[0]).add(Er.set(t[M.px],t[M.py],t[M.pz])),e.quaternion.copy(Zc);let n=i[1];n.position.copy($e[1]).sub($e[0]).applyQuaternion(Zc).add(e.position),n.quaternion.copy(Bp);let s=i[2];s.position.copy($e[2]).sub($e[1]).applyQuaternion(Bp).add(n.position),s.quaternion.copy(ro),Rp.setFromEuler(Uu.set(t[M.hpitch],t[M.hyaw],0,"YXZ"));let r=i[3];r.position.copy($e[3]).sub($e[2]).applyQuaternion(ro).add(s.position),r.quaternion.slerpQuaternions(ro,Rp,.45);let o=i[4];o.position.copy($e[4]).sub($e[3]).applyQuaternion(r.quaternion).add(r.position),o.quaternion.copy(Rp);for(let a=0;a<2;a++){let c=a?-1:1,l=a?M.R:M.L,A=a?"R":"L",u=a?Hu.R:Hu.L;ul.copy($e[u]).sub($e[0]).applyQuaternion(Zc).add(e.position),oo.set(t[l],t[l+1],t[l+2]),ms.subVectors(oo,ul);let h=ms.length(),f=($n.th+$n.sh)*.9995;h>f&&(ms.multiplyScalar(f/h),oo.copy(ul).add(ms),h=f),ms.divideScalar(h);let d=c*t[l+6];Pr.set(Math.sin(d),0,Math.cos(d)).applyQuaternion(Cr.setFromAxisAngle(Tv,t[M.pyaw]*.6)),Pr.addScaledVector(ms,-Pr.dot(ms)),Pr.lengthSq()<.02&&Pr.set(0,ms.z>0?1:-1,0).addScaledVector(ms,-ms.y*(ms.z>0?1:-1)),Pr.normalize();let g=($n.th*$n.th+h*h-$n.sh*$n.sh)/(2*h),p=Math.sqrt(Math.max(0,$n.th*$n.th-g*g));Ou.copy(ul).addScaledVector(ms,g).addScaledVector(Pr,p);let m=i[u],w=i[u+1],x=i[u+2],y=i[u+3];m.position.copy(ul),Nu(m.quaternion,Er.subVectors(Ou,ul).normalize(),Pr),w.position.copy(Ou),Nu(w.quaternion,Er.subVectors(oo,Ou).normalize(),Pr),Gu.setFromEuler(Uu.set(t[l+3],c*t[l+4],c*t[l+5],"YXZ")),x.position.copy(oo),x.quaternion.copy(Gu),y.position.copy($e[u+3]).sub($e[u+2]).applyQuaternion(Gu).add(oo);let E=oo.y<.24&&t[l+3]>0?Math.min(t[l+3],.75)*Vc.smoothstep(.26-oo.y,0,.08):0;y.quaternion.copy(Gu).multiply(Cr.setFromAxisAngle(Cp,-E));let T=a?M.AR:M.AL,v=a?Hu.AR:Hu.AL,S=i[v],F=i[v+1],P=i[v+2];S.position.copy($e[v]).sub($e[2]).applyQuaternion(ro).add(s.position),Jc.setFromAxisAngle(qc,c*t[T+1]).multiply(Cr.setFromAxisAngle(Cp,-t[T])).multiply(Cr.setFromAxisAngle(Tv,-c*t[T+2])),ku.copy(ro).multiply(Jc);let R=Cr.setFromAxisAngle(qc,-c*so);if(S.quaternion.copy(ku).multiply(R),Er.set(0,-$n.ua,0).applyQuaternion(ku).add(S.position),F.position.copy(Er),Jc.copy(ku).multiply(Cr.setFromAxisAngle(Cp,-t[T+3])),F.quaternion.copy(Jc).multiply(Cr.setFromAxisAngle(qc,-c*so)),P.position.set(0,-$n.fa,0).applyQuaternion(Jc).add(F.position),P.quaternion.copy(F.quaternion),t[M.hold]>.001){let N=t[M.hold];Kc.set(t[M.hx]+c*t[M.spread],t[M.hy],t[M.hz]).sub(S.position);let O=Kc.length(),B=($n.ua+$n.fa)*.995;O>B&&(Kc.multiplyScalar(B/O),O=B);let Q=Kc.clone().divideScalar(O),J=new Si(c*.75,-.55,-.35).applyQuaternion(ro);J.addScaledVector(Q,-J.dot(Q)).normalize();let q=($n.ua**2+O*O-$n.fa**2)/(2*O),rt=Math.sqrt(Math.max(0,$n.ua**2-q*q)),D=S.position.clone().addScaledVector(Q,q).addScaledVector(J,rt),H=S.position.clone().add(Kc),K=J.clone().negate(),ot=Nu(new js,D.clone().sub(S.position).normalize(),K).multiply(Cr.setFromAxisAngle(qc,-c*so)),Ct=Nu(new js,H.clone().sub(D).normalize(),K).multiply(Cr.setFromAxisAngle(qc,-c*so));S.quaternion.slerp(ot,N),Er.set(c*Math.sin(so),-Math.cos(so),0).applyQuaternion(S.quaternion),F.position.copy(S.position).addScaledVector(Er,$n.ua),F.quaternion.slerp(Ct,N),Er.set(c*Math.sin(so),-Math.cos(so),0).applyQuaternion(F.quaternion),P.position.copy(F.position).addScaledVector(Er,$n.fa),P.quaternion.copy(F.quaternion)}}}var Hu={L:Mi("thighL"),R:Mi("thighR"),AL:Mi("armL"),AR:Mi("armR")},mP=Mi("head"),gP=Mi("handL"),vP=Mi("handR");var{sin:Qi,cos:Lp,abs:Fp,min:zp,max:Wu,PI:os,exp:wP,sign:bP,hypot:_P,atan2:MP}=Math,fl=os*2,Vn=i=>zp(1,Wu(0,i)),zt=(i,t,e)=>(e=Vn((e-i)/(t-i)),e*e*(3-2*e)),st=(i,t,e)=>i+(t-i)*e,Dp=os/180,cn=(i,t)=>{let e=(t-i)%fl;return e>os&&(e-=fl),e<-os&&(e+=fl),e},$s=(i,t,e,n)=>{for(let s=0;s<M.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function Se(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],c=o-s,l=(t-s)/c,A=n?(a-i[n-1][1])/(o-i[n-1][0])*c:0,u=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(A+l*(-3*r+3*a-2*A-u+l*(2*r-2*a+A+u)))}function _n(i,t,e=0,n=0){let s=Qi(t*2.1+e*3);i.set(pi());let r=.03+n*.05;i[M.py]=-.035-n*.13+s*.004,i[M.px]=Qi(t*.9+e)*.012,i[M.cpitch]=.05+n*.42+s*.012,i[M.ppitch]=n*.22,i[M.hpitch]=-n*.05,i[M.pz]=-n*.05;for(let[o,a]of[[M.L,1],[M.R,-1]])i[o]=a*(.105+r),i[o+1]=In,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[M.AL,M.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var Pv=[0,0],Fs={y:0,d:0,t:0};function $S(i,t,e,n,s){if(i<t){let r=i/t;Fs.d=st(e,-e,r);let o=zt(.62,1,r);Fs.y=In+o*(.055+.045*s),Fs.t=o*(.75+.25*s)-zt(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;Fs.d=st(-e,e*(1+.12*s*(1-r)),o);let a=Qi(os*zp(1,r*1.18))*(1-r*.35);Fs.y=In+.1*(1-zt(0,.25,r))*1+n*a,Fs.t=st(1,-.28,zt(.1,.75,r))+s*.55*a*(1-r)}}function kp(i,t,e,n,s,r={}){let o=zt(1.2,5.2,t),a=.42+.17*t,c=st(.6,.36,zt(.5,5,t)),l=a*c,A=st(.07,.36,o);i.set(pi());let u=Lp(fl*2*s),h=r.low||0,f=0;for(let[g,p]of[[M.L,1],[M.R,-1]]){let m=(s+f++*.5)%1;$S(m,c,l,A,o);let w=st(.095,.052,o)+Fp(e)*.05;i[g]=p*w+e*Fs.d,i[g+2]=n*Fs.d+.02*o,i[g+1]=Fs.y,i[g+3]=Fs.t*n,i[g+4]=.1,i[g+6]=.06,Pv[f-1]=Fs.d/l}let d=Pv[0];i[M.py]=-.04-.035*o+.024*o*-u*-1+.008*u-h*.08,i[M.pz]=-.02*o,i[M.pyaw]=-d*.17*o*n,i[M.ppitch]=.1*o,i[M.proll]=.05*o*Qi(fl*s+.6),i[M.cpitch]=st(.05,.27,o)*Wu(.25,n)+h*.25,i[M.cyaw]=d*.24*(.3+.7*o)*n,i[M.croll]=-i[M.proll]*.7,i[M.hpitch]=.02,i[M.hyaw]=0;for(let[g,p]of[[M.AL,-1],[M.AR,1]]){let m=p*d;i[g]=.12*o+m*st(.28,.92,o),i[g+1]=st(.14,.2,o)+(m<0?.1*o:0),i[g+3]=st(.35,1.55,o)+(m>0?.25*o:-.15*o),i[g+2]=.35*o+(m>0?.35*o:0)}return i}var Up=i=>i/(2*(.42+.17*i)),gs={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},jo={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function t2(i,t,e){let n=gs[t.style],s=t.foot,r=s>0?M.L:M.R,o=s>0?M.R:M.L,a=s>0?M.AR:M.AL,c=s>0?M.AL:M.AR,l=e/n,A=t.pow??.8,u=Qi(t.dir),h=Lp(t.dir),f=h,d=-u,g=(Q,J)=>[t.bx+u*Q+f*J,t.bz+h*Q+d*J],p=t.style,m=p==="curl"?1:p==="pass"?1.25:0,w=g(-.03,-s*.21);i[o]=w[0],i[o+2]=w[1]-(t.slip||0),i[o+1]=In+.05*(1-zt(.1,.5,l))+(l>1.5?.05*zt(1.5,2,l)*A:0),i[o+3]=-.18*(1-zt(.2,.55,l))+.5*zt(1.35,2,l)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let x,y,E,T,v,S=0;p==="pass"?(x=Se([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),y=Se([[0,s*.06],[1,0],[2.9,s*.1]],l),E=Se([[0,In],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,In]],l),T=-.12,v=zt(.2,.8,l)*(1-zt(1.8,2.8,l))*78*Dp):p==="curl"?(x=Se([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),y=Se([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),E=Se([[0,In],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,In]],l),T=Se([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),v=zt(.3,.9,l)*(1-zt(1.3,2.4,l))*52*Dp,S=-.18*zt(.6,1,l)*(1-zt(1.3,2,l))):p==="chip"?(x=Se([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),y=0,E=Se([[0,In],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,In]],l),T=Se([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),v=.12):(x=Se([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),y=Se([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),E=Se([[0,In],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,In]],l),T=Se([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),v=zt(.4,.9,l)*(1-zt(1.2,2,l))*.24);let F=g(x,y);i[r]=F[0],i[r+2]=F[1],i[r+1]=Wu(In*.8,E),i[r+3]=T,i[r+4]=v+s*t.dir,i[r+5]=S,i[r+6]=v*.62+.12*zt(.2,.6,l)*(1-zt(.9,1.2,l));let P=p==="pass"?.45:p==="chip"?.6:1,R=Se([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*P;i[M.pyaw]=t.dir*.8-s*-1*R*-1,i[M.cyaw]=t.dir*.7+s*Se([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*P*1;let N=w[0]*.62,O=w[1]*.55;i[M.px]=st(i[M.px],N,zt(0,.6,l)*(1-zt(2,3,l))),i[M.pz]=st(i[M.pz],O-.13*zt(.1,.6,l)*P+.12*zt(1,1.7,l)*P,zt(0,.6,l)*(1-zt(2.2,3,l))),i[M.py]=-.075-.03*zt(0,.7,l)*(1-zt(1,1.6,l))+.03*zt(1.1,1.8,l)*(1-zt(2,2.8,l))*A,i[M.ppitch]=Se([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*P],[3,.03]],l),i[M.proll]=s*Se([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*P*(p==="curl"?1.35:1),i[M.cpitch]=Se([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(t.h>.5?.4:1)-(t.h>.5?.1*zt(.6,1.2,l):0),i[M.croll]=s*Se([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*P*(p==="curl"?1.5:1),i[M.hyaw]=t.dir*.5*zt(1.2,1.9,l),i[M.hpitch]=.42*zt(.1,.5,l)*(1-zt(1.25,1.7,l));let B=P;return i[a]=Se([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[a+1]=Se([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*B+(1-B)*.4,i[a+3]=Se([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[a+2]=0,i[c]=Se([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*B,i[c+1]=Se([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*B,i[c+3]=.55,i[c+2]=0,i}var Np=.34;function Op(i,t,e){let n=t.dir<0?-1:1,s=Fp(t.dir),r=zt(0,.16,e),o=zt(.12,.36,e),a=zt(.42,.66,e),c=zt(1.25,1.8,e),l=s*(72+14*a)*Dp*o*(1-c);_n(i,e,0,.9*(1-c));let A=t.high*.62*Qi(os*Vn((e-.12)/.62))*s+(1-s)*t.high*.35*Qi(os*Vn((e-.1)/.6)),u=s*(1-c);i[M.rroll]=-n*l,i[M.ry]=A+u*st(0,.115,o)*1;let h=n>0?M.L:M.R,f=n>0?M.R:M.L;return i[M.py]=st(i[M.py],-.05,o*u)-.08*r*(1-o),i[h+1]=st(i[h+1],.16,o*u),i[h+2]=st(i[h+2],-.18,o*u),i[h+3]=st(0,.7,o*u),i[f+1]=st(i[f+1],.34,o*u),i[f]=st(i[f],n*-.12,o*u),i[f+2]=st(i[f+2],.1,o*u),i[f+3]=st(0,.5,o*u),i[M.cpitch]=st(i[M.cpitch],.12,o),i[M.croll]=-n*.22*o*u,i[M.hpitch]=0,i[M.hold]=zt(.06,.28,e)*(1-c),i[M.hx]=st(0,n*.05,s*o),i[M.hy]=st(.95+t.high*.75,1.72,s*o),i[M.hz]=st(.36,.2,o),i[M.spread]=.1,i}function Gp(i,t=1){return i[M.hold]=t,i[M.hx]=0,i[M.hy]=1.02,i[M.hz]=.27,i[M.spread]=.105,i[M.cpitch]=Wu(i[M.cpitch],.1),i}function Hp(i,t){let e=t/.5;return _n(i,t),i[M.AR]=Se([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[M.AR]=Se([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[M.AR+3]=Se([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[M.AR+1]=.25,i[M.AL]=Se([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[M.cyaw]=Se([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[M.cpitch]=Se([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[M.L+2]=.18,i[M.R+2]=-.16,i}function Vp(i,t,e){let n=zt(0,.16,e),s=zt(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?M.L:M.R,c=o>0?M.R:M.L;return _n(i,e),i[M.py]=st(i[M.py],-.6,r),i[M.pz]=-.28*r,i[M.ppitch]=-.85*r,i[M.cpitch]=st(.05,-.52,r),i[M.hpitch]=.1,i[M.proll]=o*.25*r,i[a]=st(i[a],o*.04,r),i[a+1]=st(In,.13,r),i[a+2]=st(0,.52,r),i[a+3]=st(0,-.5,r),i[c]=st(i[c],-o*.12,r),i[c+1]=st(In,.1,r),i[c+2]=st(0,.1,r),i[c+3]=st(0,.5,r),i[c+6]=.9*r,i[M.AL]=st(.1,-.7,r),i[M.AR]=st(.1,-.7,r),i[M.AL+1]=i[M.AR+1]=st(.2,.85,r),i[M.AL+3]=i[M.AR+3]=.35,i}function jc(i,t,e){let n=zt(0,.1,e)*(1-zt(.22,.42,e)),s=t.foot>0?M.L:M.R;return i[s]=st(i[s],t.bx,n),i[s+2]=st(i[s+2],zp(.55,t.bz),n),i[s+1]=st(i[s+1],.12,n),i[s+3]=st(i[s+3],-.1,n),i[M.py]-=.1*n,i[M.pz]+=.1*n,i[M.cpitch]+=.2*n,i[M.AL+1]+=.5*n,i[M.AR+1]+=.5*n,i}function Qp(i,t){let e=Qi(os*Vn(t/.75));return i[M.cpitch]+=.7*e,i[M.py]-=.1*e,i[M.AL]+=1.1*e,i[M.AR]+=.9*e,i[M.AL+1]+=.7*e,i[M.AR+1]+=.8*e,i[M.hpitch]+=.2*e,i}function Wp(i,t,e){let n=Vn(t/.42),s=Qi(os*n),r=e>0?M.L:M.R,o=-os*.75+n*fl*.8;return i[r]=st(i[r],e*(.02+.22*Lp(o+os*.5)),s),i[r+2]=st(i[r+2],.36+.17*Qi(o+os*.5),s),i[r+1]=st(i[r+1],.27,s),i[r+3]=st(i[r+3],.3,s),i[M.pyaw]+=-e*.35*s,i[M.cyaw]+=e*.45*s,i[M.croll]+=-e*.2*s,i[M.px]+=e*.06*s,i[M.py]-=.04*s,i[M.AL+1]+=.6*s,i[M.AR+1]+=.6*s,i}function Xp(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=Qi(os*Vn((r-.22)/.6));_n(i,e);let a=zt(0,.18,r)*(1-zt(.2,.3,r))+zt(.82,.9,r)*(1-zt(.92,1,r));i[M.ry]=.34*o,i[M.py]-=.13*a;for(let l of[M.L,M.R])i[l+3]=.8*o,i[l+1]=In+.05*o,i[l+2]=-.14*o;let c=zt(.12,.3,r)*(1-zt(.85,1,r));i[M.AL]=st(1.2,2.9,c),i[M.AR]=st(1.2,2.9,c),i[M.AL+1]=i[M.AR+1]=.32,i[M.AL+3]=i[M.AR+3]=st(1.3,.35,c),i[M.hpitch]=-.25*o,i[M.cpitch]=-.1*o}else if(t==="slide"){let r=zt(0,.3,e);_n(i,e),i[M.py]=st(-.035,-.4,r),i[M.ppitch]=-.22*r,i[M.cpitch]=-.42*r,i[M.hpitch]=-.35*r;for(let[a,c]of[[M.L,1],[M.R,-1]])i[a]=c*st(.1,.16,r),i[a+2]=st(0,-.38,r),i[a+1]=st(In,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=Qi(e*9)*.08;i[M.AL]=i[M.AR]=st(.2,.55+o,r),i[M.AL+1]=i[M.AR+1]=st(.2,1.75+o,r),i[M.AL+3]=i[M.AR+3]=st(.4,.35,r)}else if(t==="pump"){_n(i,e);let r=Fp(Qi(s*5));i[M.py]-=.03*r,i[M.AR]=st(1.9,2.6,r),i[M.AR+1]=.2,i[M.AR+3]=st(1.7,1,r),i[M.AL]=.5,i[M.AL+3]=1.4,i[M.AL+1]=.3,i[M.cyaw]=-.25,i[M.hpitch]=-.15,i[M.croll]=.08*Qi(s*5)}else t==="sad"&&(_n(i,e),i[M.cpitch]=.22,i[M.hpitch]=.55,i[M.AL]=i[M.AR]=.5,i[M.AL+1]=i[M.AR+1]=.62,i[M.AL+3]=i[M.AR+3]=1.75,i[M.AL+2]=i[M.AR+2]=.9);return i}var{sin:ti,cos:as,abs:me,min:Ve,max:Jt,hypot:kt,atan2:vs,PI:$c,sign:pn,sqrt:e2,exp:$o}=Math,yt=8,G=14,Iv=(i,t)=>{yt=i,G=t},ne=2.05,le=2,ie=4,Dv=(i,t)=>{ne=i,le=t},lt=.115,Dn=9.8,ta=1.05,Bv=.05,Ti=1.15,Lv=(i,t)=>{let e=Math.abs(t);return e<14?i:-Math.sign(t)*(e<112?Math.min(1.81,.45+(e-14)/33):Math.min(2.7,1.81+(e-112)/30))};var tA=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],Rv={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},Fv=[[0,-3.2],[3.6,2.6],[-3.6,2.6]],zv=(i,t)=>{ie=i,Fv=t},n2={shot:0,dribble:0,pass:0,speed:0},Xu=class{constructor(t,e=Math.random,n=1,s=null){this.rand=e;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},o=Jt(0,(r.shot+r.dribble+r.pass+r.speed)/4),a=tA[n]||tA[1],c={...t};this.level=n,c.sp*=a.sp*(1+.05*o),c.think*=a.think*(1-.12*o);for(let l of["tackle","aim","gk","press"])c[l]=Ve(.97,c[l]*a[l]);c.cut=a.cut,this.ai=[{...Rv,sp:Rv.sp*a.mate,cut:.6},c],this.score=[0,0],this.clock=this.mins||120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let l=0;l<2;l++)for(let A=0;A<ie;A++)this.p.push({id:l*ie+A,team:l,i:A,gk:A===ie-1,x:0,z:0,vx:0,vz:0,yaw:l?$c:0,ph:Math.random(),act:null,at:0,cool:0,think:e(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:lt,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(t,e={}){this.events.push({type:t,...e})}kickoff(t){let e=t?-1:1;this.phase="ready",this.pt=0,this.kick=t;for(let r of this.p){let o=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-o*(G-.8)):(r.x=o*Fv[r.i][0]*(r.team===t?1:.55),r.z=r.i?-o*(r.team===t?.9:3.4):-o*(r.team===t?5:7)),r.yaw=r.team?$c:0}let n=this.p[t*ie+1];n.x=0,n.z=-e*.5;let s=this.ball;Object.assign(s,{mine:null,x:0,y:lt,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=t?this.nearest(0,0,0).id:1}nearest(t,e,n,s){let r=null,o=1e9;for(let a of this.p)if(a.team===t&&!a.gk&&a!==s){let c=kt(a.x-e,a.z-n);c<o&&(o=c,r=a)}return r}fwd(t){return[ti(t.yaw),as(t.yaw)]}might(t){return t.team?n2:t.pw||this.pw}mine(t){return t.team===0&&t.id===this.ctl}busy(t){return t.act&&["strike","slide","dive","stumble","throw","hold"].includes(t.act.type)}aimAt(t,e,n,s){let r=t.team?-G:G,o=e-t.x,a=r-t.z,c=kt(o,a);return{style:n>1.15&&s<.55&&c>3.5?"chip":me(e)>.75&&s<.86?"curl":"laces",d:c}}shoot(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;let{style:r,d:o}=this.aimAt(t,e,n,s),a=t.team?-G:G,c=vs(e-t.x,a-t.z),l=pn(e-t.x)*(t.team?-1:1)||1,A=r==="curl"?-l:(me(cn(t.yaw,c))>.5?-pn(cn(t.yaw,c)):-1)||-1,u=c-A*(r==="curl"?.3:.16);return t.act={type:"strike",style:r,foot:A,pow:s,t:0,shot:{tx:e,ty:n,yaw:c,style:r,pow:s},face:u,hit:!1,h:Vn(n/2),goal:a},this.stats.shots+=t.team?0:1,this.say("windup",{p:t.id}),!0}path(t,e,n,s,r=22){let{style:o}=this.aimAt(t,e,n,s),a=this.ball,c=t.team?-G:G,l=c-a.z,A=e-a.x,u=kt(A,l),h=pn(e-t.x)||1,f=this.might(t).shot,d=(1+.18*f)*(o==="chip"?st(8.5,11,s):o==="curl"?st(12,16.5,s):st(14,22,s)),g=u/d,p=o==="curl"?h*st(5,8.5,s)*(1+.35*f)*Ve(1,u/7):0,m=[];for(let w=0;w<=r;w++){let x=g*w/r;m.push([a.x+(A/g-p*g/2)*x+p*x*x/2,Jt(lt*.7,lt+((n-lt)/g+Dn*g/2)*x-Dn*x*x/2),a.z+l/g*x])}return{style:o,pts:m,foot:o==="curl"?-h:0}}pick(t,e,n){let s=null,r=-1e9,o=kt(e,n)>.25,a=o?vs(e,n):t.yaw;for(let c of this.p)if(c.team===t.team&&c!==t&&!c.gk){let l=c.x-t.x,A=c.z-t.z,u=kt(l,A),f=-me(cn(a,vs(l,A)))*(o?3:1.8)-me(u-6)*.05;for(let d of this.p)d.team!==t.team&&!d.gk&&this.lane(t,c,d)<.7&&(f-=.35);f>r&&(r=f,s=c)}return s}pass(t,e,n){if(this.ball.owner!==t||this.busy(t))return!1;let s=this.pick(t,e,n);return s?this.passTo(t,s):!1}meet(t,e,n,s){let r=n.x,o=n.z,a=9,c=.5;for(let l=0;l<4;l++){let A=kt(r-t,o-e);if(s)c=Jt(.55,A/10.5),a=A/c;else{let h=st(5.2,7,Vn(A/12));a=e2(h*h+4*A),c=(a-h)/2+.02}let u=Ve(.7,c)*.75;r=Jt(-yt+.7,Ve(yt-.7,n.x+n.vx*u)),o=Jt(-G+.9,Ve(G-.9,n.z+n.vz*u))}return{x:r,z:o,v:a,T:c}}lane(t,e,n){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r||1,a=Vn(((n.x-t.x)*s+(n.z-t.z)*r)/o);return kt(n.x-t.x-s*a,n.z-t.z-r*a)}passTo(t,e){let{x:n,z:s}=this.meet(t.x,t.z,e),r=kt(n-t.x,s-t.z),o=vs(n-t.x,s-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Ve(a,this.lane(t,{x:n,z:s},A)));let c=cn(t.yaw,o),l=c>0?-1:1;return t.act={type:"strike",style:"pass",foot:l,pow:.4,t:0,pass:{q:e,x:n,z:s,loft:a<.95&&r>3},face:o-l*.35,hit:!1,h:0},t.team||this.stats.passes++,!0}fool(t,e){t&&!t.gk&&this.rand()<e&&(t.cool=Jt(t.cool,.55+.35*e),t.slow=.45+.3*e)}trick(t){return t.trick||t.pw||{}}energy(t,e,n){t.en===void 0&&(t.en=1);let s=Jt(0,this.might(t).speed),r=kt(t.mx||0,t.mz||0)>.3,o=e&&r&&!t.tired&&!this.busy(t)&&!(t.act&&t.act.type==="stumble");return t.sprint=o,o?(t.en-=n/(3.6+2.2*s),t.en<=0&&(t.en=0,t.tired=!0,t.sprint=!1)):(t.en=Ve(1,t.en+n/(7-2.5*Ve(1,s))),t.en>.28&&(t.tired=!1)),o?this.ball.owner===t?1.24:1.32:1}past(t,e,n,s){let r=this.ball,o=e.x-t.x,a=e.z-t.z,c=kt(o,a)||1,l=c+(n==="rain"?2.5:2),A=t.x+o/c*l,u=t.z+a/c*l;if(me(A)>yt-.7||me(u)>G-1.2)return!1;let h=this.rand()<(n==="rain"?.5:.54)+.46*s;return t.act={type:n,t:0,len:.46,C:.14,hit:!1,to:[A,u],o:e,ok:h,side:this.rand()<.5?1:-1},t.yaw+=cn(t.yaw,vs(o,a))*.8,!0}release(t,e){let n=this.ball,s=e.type==="rain"?.98:.42,r=e.to[0]-n.x,o=e.to[1]-n.z;if(n.owner=null,n.last=t,n.target=t,n.passT=0,n.shot=null,n.curl=0,n.free=e.type==="rain"?.42:.2,n.vx=r/s*.94,n.vz=o/s*.94,n.vy=e.type==="rain"?(lt-n.y)/s+Dn*s/2:0,n.mine=e.ok?t:null,n.mineT=e.type==="rain"?1.3:.8,e.ok)t.burst=Jt(t.burst||0,1+.3*(this.trick(t).mv||0));else{let a=e.type==="rain"?.45:.4;n.vx*=a,n.vz*=a,n.vy*=.55,n.target=null,n.free=.05,t.cool=.35}e.ok&&(e.o.cool=Jt(e.o.cool,.75),this.busy(e.o)||(e.o.act={type:"stumble",t:0,len:.55}),this.say("beat",{p:t.id,kind:e.type}))}skill(t){if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=this.trick(t),n=e.move,s=e.mv||0,r=null,o=1e9;for(let f of this.p)if(f.team!==t.team){let d=kt(f.x-t.x,f.z-t.z);d<o&&(o=d,r=f)}let[a,c]=this.fwd(t),l=r&&pn((r.x-t.x)*c-(r.z-t.z)*a)||1,A=r&&((r.x-t.x)*a+(r.z-t.z)*c)/(o||1);if((n==="meg"||n==="rain")&&r&&!r.gk&&o>.55&&o<(n==="rain"?3:2.6)&&A>.55&&this.past(t,r,n,s))return t.safe=.35,t.skillCool=3-1.3*s,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:n}),!0;if(n==="drag")return this.fool(r,.25+.72*s),t.act={type:"drag",t:0,side:r?-l:1,yaw0:t.yaw,len:.5},t.safe=.65+.6*s,t.skillCool=1.9-.9*s,t.burst=1+.35*s,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:n}),!0;this.fool(r,.15+.8*s);let u=n==="step"?!1:n==="spin"?!0:kt(t.vx,t.vz)>2.2&&this.rand()<.55;t.act={type:u?"spin":"step",t:0,side:-l,yaw0:t.yaw,len:u?.52:.42};let h=(this.mine(t)?this.might(t).dribble:0)+.35*s;return t.safe=.6+.5*h,t.skillCool=Jt(.6,1.85-.7*h-.45*s),t.burst=.95+.35*h,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:t.act.type}),!0}tackle(t,e){if(this.ball.owner===t||this.busy(t)||t.cool>0)return!1;let n=this.ball,s=kt(n.x-t.x,n.z-t.z),r=vs(n.x-t.x,n.z-t.z);if(t.yaw+=cn(t.yaw,r)*.8,s>1.25||e){t.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let o=7.2;t.vx=ti(r)*o,t.vz=as(r)*o,t.cool=1.15,this.say("slide",{p:t.id})}else t.act={type:"poke",t:0,foot:-1,len:.42,done:!1},t.cool=.55;return!0}switchTo(){let t=this.ball,e=this.p[this.ctl],n=this.nearest(0,t.x+t.vx*.25,t.z+t.vz*.25,e);n&&(this.ctl=n.id)}step(t,e){this.t+=t;let n=this.ball;if(this.phase==="ready")this.pt+=t,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=Jt(0,this.clock-t),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=t;let s=this.phase==="play";for(let r of this.p)r.cool=Jt(0,r.cool-t),r.safe=Jt(0,(r.safe||0)-t),r.skillCool=Jt(0,(r.skillCool||0)-t),r.burst=Jt(0,(r.burst||0)-t),r.slow&&(r.slow=Jt(0,r.slow-t)),r.act&&(r.act.t+=t,this.action(r,t));if(s){this.user(e,t);for(let r of this.p)r.gk?this.keeper(r,t):(r.id!==this.ctl||e.auto)&&this.think(r,t)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,t);this.apart(),this.moveBall(t),s&&this.contest(t)}finish(){this.phase="end",this.pt=0;let t=this.score[0]>this.score[1];this.say("end",{win:t});for(let e of this.p)e.act={type:"cheer",kind:e.team===0===t?e.i===1?"pump":"jump":"sad",t:0},e.vx=e.vz=0}user(t,e){let n=this.p[this.ctl],s=this.ball;if(!t.auto){let r=s.owner===n;n.mx=t.mx,n.mz=t.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(t.aim?.55:1);{let o=this.energy(n,!!t.run&&!t.aim,e);n.top*=n.burst>0?Jt(1,o/1.12):o}if(s.target===n&&!s.owner){let o=kt(s.vx,s.vz)||1,a=s.vx/o,c=s.vz/o,l=Jt(.2,(n.x-s.x)*a+(n.z-s.z)*c),A=s.x+a*l-n.x,u=s.z+c*l-n.z,h=kt(A,u),f=Ve(1,h/.5),d=A/(h||1)*f,g=u/(h||1)*f;(l<2.2||h<.35)&&(d+=t.mx*.35,g+=t.mz*.35),n.mx=d,n.mz=g;return}if(!r&&kt(t.mx,t.mz)<.15&&!s.owner&&kt(s.x-n.x,s.z-n.z)<5){let a=s.x+s.vx*.35,c=s.z+s.vz*.35,l=kt(a-n.x,c-n.z);l>.25&&(n.mx=(a-n.x)/l,n.mz=(c-n.z)/l)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),o=this.p[this.ctl];this.swap=(this.swap||0)-e,r&&r!==o&&this.swap<0&&kt(o.x-s.x,o.z-s.z)>kt(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(t,e){let n=this.ai[t.team],s=this.ball,r=t.team?-1:1,o=s.owner,a=o&&o.team===t.team;t.think-=e,t.top=5.2*n.sp*(t.burst>0?1.2:1),t.en!==void 0&&this.energy(t,!1,e),t.team&&o&&o.sprint&&kt(o.x-t.x,o.z-t.z)<6&&(t.top*=[1.04,1.12,1.19][this.level]??1.1);let c=(p,m,w=1,x=.25)=>{let y=p-t.x,E=m-t.z,T=kt(y,E);if(T<x){t.mx=t.mz=0;return}let v=Ve(1,T/.9)*w;t.mx=y/T*v,t.mz=E/T*v};if(o===t){let p=r*G,m=kt(t.x,p-t.z),w=null,x=9;for(let S of this.p)if(S.team!==t.team&&!S.gk){let F=kt(S.x-t.x,S.z-t.z);(S.z-t.z)*r>-.6&&F<x&&(x=F,w=S)}let y=(t.x>0?1:-1)*Ve(1.6,me(t.x)*.6)-t.x*.4,E=-t.x*.35+(t.i===1?.8:-.8)*r*.6,T=r*3;if(w&&x<2.6){let S=pn(t.x-w.x)||(this.rand()<.5?1:-1),F=S>0?yt-t.x:yt+t.x;E+=(F<1.2?-S:S)*3.4*(2.8-x)/2}let v=kt(E,T);if(t.mx=E/v,t.mz=T/v,t.top*=.9,t.think<0){t.think=n.think*(.6+this.rand()*.8);let S=w&&x<1.3,F=this.rand();if(m<8.6&&(F<.35+.4*(1-m/8.6)||m<4.2)){let P=this.p[(1-t.team)*ie+ie-1],R=pn(-P.x||this.rand()-.5)||1,N=this.rand()<n.aim,O=N?R*st(.9,1.72,this.rand()):(this.rand()-.5)*4.9,B=N?st(.25,1.55,this.rand()):st(.2,2.7,this.rand());this.shoot(t,O,B,st(.5,.95,this.rand()));return}if(S&&F<.3+.3*n.press){if(this.rand()<.45&&this.skill(t)||this.pass(t,t.mx,t.mz))return}else if((F<.14||t.z*r>G-3&&me(t.x)>4)&&this.pass(t,-t.x*.3,r))return}return}if(a||!o&&s.target&&s.target.team===t.team&&s.target!==t){let p=o||s.target,m=t.i,x=(t.i===0||t.i===3?0:(t.i===1?1:-1)*r)*3.9*yt/8+ti(this.t*.7+t.id)*.8,y=p.z+r*(t.i===0?-3.6*G/14:t.i===3?-.6:2.9*G/14+ti(this.t*.5+t.id*2)*1.1);y=Jt(-G+2,Ve(G-2.6,y)),t.i===0&&p.i!==0&&p.z*r<-4&&(x=-pn(p.x)*3),kt(x-p.x,y-p.z)<2.6&&(x+=pn(x-p.x||1)*2.4);for(let E of this.p)E.team!==t.team&&this.lane(p,{x,z:y},E)<.7&&(x+=(x>E.x?1:-1)*1.1);c(Jt(-yt+1,Ve(yt-1,x)),y,.9);return}if(!o){let p=this.nearest(t.team,s.x,s.z),m=Ve(.8,kt(s.x-t.x,s.z-t.z)/7);if(s.target===t){let w=kt(s.vx,s.vz)||1,x=Jt(.2,((t.x-s.x)*s.vx+(t.z-s.z)*s.vz)/w);c(s.x+s.vx/w*x,s.z+s.vz/w*x,1,.12);return}if(p===t||t.team===0&&p.id===this.ctl&&this.nearest(0,s.x,s.z,p)===t&&!1){c(s.x+s.vx*m,s.z+s.vz*m,1,.1);return}}let l=o||s,A=this.nearest(t.team,l.x,l.z),u=t.team===1?A===t:A===t&&A.id!==this.ctl,h=-r*G;if(u){let p=kt(l.x-t.x,l.z-t.z),m=.45+Ve(.8,p*.12);c(l.x+(o?o.vx*.22:0),l.z+(o?o.vz*.22:0)-r*(p>1.6?m:0),st(.72,1,n.press),.3),o&&p<1.35&&t.think<0&&(t.think=n.think*(1+this.rand()),this.rand()<n.tackle*(o&&this.mine(o)?1-.4*this.might(o).dribble:1)&&this.tackle(t,p>1.05&&this.rand()<.35));return}let f=this.p.filter(p=>p.team!==t.team&&!p.gk&&p!==o),d=f[t.i%Jt(1,f.length)]||l,g=t.i===0?.42:.3;c(st(d.x,0,g),st(d.z,h,g*.8),.88,.35)}keeper(t,e){let n=this.ball,s=t.team?-1:1,r=-s*G,o=this.ai[t.team];if(t.top=3.4,t.act){t.act.type==="hold"&&(t.mx=t.mz=0);return}let a=(n.z-r)*s,c=kt(n.x,n.z-r),l=st(.55,1.7,Vn(1-c/12));n.owner&&n.owner.team!==t.team&&c<4.4&&(l=2);let A=Jt(-ne+.35,Ve(ne-.35,n.x*l/Jt(1.2,a)*1.05)),u=r+s*l,h=A-t.x,f=u-t.z,d=kt(h,f);if(t.mx=d>.06?h/Jt(d,.35):0,t.mz=d>.06?f/Jt(d,.35):0,t.face=vs(n.x-t.x,n.z-t.z),!n.owner&&!n.shot&&!n.mine&&kt(n.x-t.x,n.z-t.z)<2.4&&me(n.x)<ne+1.2&&a<2.6){let g=kt(n.x-t.x,n.z-t.z)||1;t.top=4.6,t.mx=(n.x-t.x)/g,t.mz=(n.z-t.z)/g,g<.7&&n.y<1.3&&this.catchBall(t)}n.owner&&n.owner.team!==t.team&&!this.busy(n.owner)&&kt(n.x-t.x,n.z-t.z)<.75&&t.cool<=0&&(t.cool=1,this.rand()<o.gk*.55&&!(n.owner.safe>0)&&this.catchBall(t))}catchBall(t){let e=this.ball;e.owner=t,e.shot=null,e.target=null,e.vx=e.vy=e.vz=0,t.act={type:"hold",t:0,len:.9},this.say("catch",{p:t.id})}action(t,e){let n=t.act,s=this.ball;if(n.type==="strike"){let r=gs[n.style],o=jo[n.style];if(t.yaw+=cn(t.yaw,n.face)*(1-$o(-e*(n.t<r?17:2))),!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(t,n)),n.t>=o&&(t.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&kt(s.x-t.x-ti(t.yaw)*.25,s.z-t.z-as(t.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let o=s.owner;if(!o||o.team!==t.team&&!(o.safe>0)){n.done=!0,o&&(o.cool=.7,o.act=o.act&&o.act.type==="strike"&&o.act.hit?o.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=t,s.target=null,s.shot=null;let a=n.type==="slide"?5.2:2.6;s.vx=ti(t.yaw)*a+t.vx*.25,s.vz=as(t.yaw)*a+t.vz*.25,s.vy=.5,!t.team&&o&&this.stats.steals++,this.say("tackle",{p:t.id,won:!!o})}}n.t>=n.len&&(t.act=null)}else if(n.type==="meg"||n.type==="rain"){if(!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=n.C&&(n.hit=!0,this.release(t,n)),n.t>=n.len&&(t.act=null)}else if(n.type==="spin"||n.type==="step"||n.type==="drag")(n.t>=n.len||s.owner!==t)&&(t.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=t.team?-1:1,o=null,a=-9;for(let c of this.p)if(c.team===t.team&&!c.gk){let l=9;for(let A of this.p)A.team!==t.team&&(l=Ve(l,kt(A.x-c.x,A.z-c.z)));l-=me(kt(c.x-t.x,c.z-t.z)-7)*.2,l>a&&(a=l,o=c)}t.act={type:"throw",t:0,len:.5,q:o},t.face=vs(o.x-t.x,o.z-t.z)}}else if(n.type==="throw"){if(t.yaw+=cn(t.yaw,t.face)*(1-$o(-e*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,o=kt(r.x-t.x,r.z-t.z),a=Jt(.45,o/11.5);s.owner=null,s.free=.05,s.last=t,t.cool=.8,s.target=r,s.passT=0;for(let c of this.p)c.reads=this.rand()<this.ai[c.team].cut;s.x=t.x+ti(t.yaw)*.4,s.z=t.z+as(t.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*a*.7-s.x)/a,s.vz=(r.z+r.vz*a*.7-s.z)/a,s.vy=(.2-s.y)/a+Dn*a/2,s.curl=0,this.say("throw")}n.t>=n.len&&(t.act=null)}else n.type==="dive"?n.t>=1.75?t.act=null:n.move&&n.t>.1&&n.t<.62&&(t.x+=n.mx*e):n.type==="stumble"&&n.t>=n.len&&(t.act=null)}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=Jt(0,gs[e.style]-e.t),o=(e.style==="pass"?.4:.38)+Ve(.5,r*st(e.style==="pass"?2.6:1.9,Ve(4,t.v||0),.35)),a=as(t.yaw),c=ti(t.yaw);return[t.x+s*a+o*c,t.z-s*c+o*a]}strikeBall(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,e.pass){let f=e.pass,d=this.meet(n.x,n.z,f.q,f.loft),g=d.x-n.x,p=d.z-n.z,m=kt(g,p)||1;n.target=f.q,n.passT=0;let w=1-.6*this.might(t).pass;for(let x of this.p)x.reads=this.rand()<this.ai[x.team].cut*(x.team?w:1);f.q.cool=0,n.vx=g/m*d.v,n.vz=p/m*d.v,n.vy=f.loft?Dn*d.T/2:0,n.y=lt,this.say("pass",{p:t.id});return}let s=e.shot,r=e.goal,o=r-n.z,a=s.tx-n.x,c=kt(a,o),l=s.style==="chip"?st(8.5,11,s.pow):s.style==="curl"?st(12,16.5,s.pow):st(14,22,s.pow),A=this.might(t).shot,u=c/(l*(1+.18*A));n.y=lt,n.vz=o/u;let h=s.style==="curl"?-e.foot*(t.team?-1:1)*st(5,8.5,s.pow)*(1+.35*A)*Ve(1,c/7):0;n.curl=h,n.vx=a/u-h*u/2,n.vy=(s.ty-n.y)/u+Dn*u/2,n.shot={by:t.id,team:t.team,tx:s.tx,ty:s.ty,T:u,t:0,goal:r,style:s.style},this.say("shot",{p:t.id,style:s.style,pow:s.pow,kmh:Math.round(l*(1+.18*A)*4.2)}),this.plan(n.shot,c)}plan(t,e){let n=this.p[(1-t.team)*ie+ie-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=me(t.tx)<ne&&t.ty<le,o=t.T*(1-me(n.z-t.goal)/Jt(1,e)*1),c=t.tx*.9-n.x,l=Jt(0,me(c)-.35),A=st(.2,.09,s.gk),u=A+.06+l/st(4.4,7.4,s.gk)+(t.ty>1.45?.08:0),h=r?zt(-.17,.09,o-u)*st(.62,.98,s.gk):0;t.team===0&&this.score[0]<this.score[1]&&(h*=.85);let f=this.might(this.p[t.by]).shot;h*=1-.3*f,r&&(h=Jt(h,(1-zt(.15,1,l))*st(.6,.92,s.gk)*(1-.18*f))),t.saved=this.rand()<h;let d=Jt(-1,Ve(1,c/1.5))*(n.team?-1:1),g=Jt(.02,o-Np);t.keeper=n,t.when=o,t.dive={at:t.saved?g:Jt(g,A*.8),dir:me(d)<.28?0:d,high:Vn((t.ty-.35)/1.4),mx:Jt(0,me(c)-1.15)*pn(c)/.5*(t.saved?1:.55)}}reach(t,e){let n=this.ball,s=e.goal>0?-1:1,r=kt(n.vx,n.vz)||1,o=Jt(.14,e.when-e.t-.28/r),a=n.x+n.vx*o+.5*n.curl*o*o,c=Jt(lt,n.y+n.vy*o-Dn/2*o*o),l=a-t.x,A=a,u=Ve(le-.1,c);return e.saved||(me(l)>.85?A=t.x+pn(l)*Jt(.75,me(l)*.8-.12):u=u>1?u-.45:u+.4),{D:Jt(.24,o),G:[A,u,t.z+s*.28],x0:t.x,z0:t.z,saved:e.saved}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=(t.top||5)*(t.slow>0?.45:1),a=kt(s,r);a>1&&(s/=a,r/=a);let c=13;if(n){if(n.type==="strike"){let x=gs[n.style],y=n.style==="pass"?2.6:n.t<x?1.9:.9,E=[ti(n.face),as(n.face)];s=E[0],r=E[1],o=y,c=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))o=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))o=0,c=16;else if(n.type==="slide"){let x=$o(-e*2.6);t.vx*=x,t.vz*=x,c=0}else if(n.type==="poke")o*=.8;else if(n.type==="drag"){let x=n.yaw0+n.side*2.35*zt(.3,.85,n.t/n.len),y=n.t/n.len;o=y<.35?.4:4.6,c=y<.35?30:22,s=ti(x),r=as(x),t.yaw=x}else if((n.type==="meg"||n.type==="rain")&&n.o){let x=n.side*.9,y=n.to[0]-t.x,E=n.to[1]-t.z,T=kt(y,E)||1,v=kt(n.o.x-t.x,n.o.z-t.z)<1.5?1:0;s=y/T+E/T*x*v,r=E/T-y/T*x*v;let S=kt(s,r)||1;s/=S,r/=S,o=5.6}else if(n.type==="spin"||n.type==="step"){o=n.type==="spin"?4.4:4;let x=as(t.yaw0||n.yaw0),y=ti(n.yaw0);a<.2&&(s=y,r=x),s+=x*n.side*.55,r-=y*n.side*.55;let E=kt(s,r);s/=E,r/=E}}let l=s*o,A=r*o,u=l-t.vx,h=A-t.vz,f=kt(u,h),d=c*e,g=t.vx,p=t.vz;f>d&&f>0?(t.vx+=u/f*d,t.vz+=h/f*d):c&&(t.vx=l,t.vz=A),t.x+=t.vx*e,t.z+=t.vz*e;let m=.32;if(t.gk&&(t.x=Jt(-3.2,Ve(3.2,t.x))),me(t.x)>yt-m&&(t.x=pn(t.x)*(yt-m),t.vx*=.2),me(t.z)>G-m&&(t.z=pn(t.z)*(G-m),t.vz*=.2),t.v=kt(t.vx,t.vz),!n||n.type==="poke"||n.type==="stumble"||n.type==="meg"||n.type==="rain"){let x=t.yaw;t.gk?x=t.face??t.yaw:t.v>.5?x=vs(t.vx,t.vz):this.ball.owner!==t&&(x=vs(this.ball.x-t.x,this.ball.z-t.z));let y=cn(t.yaw,x);t.yaw+=y*(1-$o(-e*11))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*$c*zt(0,1,n.t/n.len));let w=((t.vx-g)*as(t.yaw)-(t.vz-p)*ti(t.yaw))/Jt(e,.001);t.lean=st(t.lean,Jt(-1,Ve(1,w/13)),1-$o(-e*8))}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,c=kt(o,a)||.01,l=.58-c;if(l>0){let A=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=o/c*l*A,s.z-=a/c*l*A,r.x+=o/c*l*(1-A),r.z+=a/c*l*(1-A)}}}moveBall(t){let e=this.ball,n=e.owner;if(e.free=Jt(0,e.free-t),e.px=e.x,e.py=e.y,e.pz=e.z,n){let a,c,l=lt,A=n.act,[u,h]=this.fwd(n);if(A&&(A.type==="hold"||A.type==="throw")){if(a=n.x+u*.33,c=n.z+h*.33,l=1.02,A.type==="throw"){let w=A.t/.3;a=n.x+u*st(.3,-.05,w)+-as(n.yaw)*.25*w,c=n.z+h*st(.3,-.05,w)+ti(n.yaw)*.25*w,l=st(1.02,1.75,w)}}else if(A&&A.type==="strike")[a,c]=this.spot(n,A);else{let w=Vn(n.v/5),x=(n.ph*2+.15)%1,y=.4+.1*w+.3*w*ti($c*x)+(n.sprint?.16+.16*ti($c*x):0),E=-.09;a=n.x+u*y+as(n.yaw)*E,c=n.z+h*y-ti(n.yaw)*E,A&&A.type==="spin"&&(a=n.x+u*.36,c=n.z+h*.36),A&&A.type==="step"&&(a=n.x+u*.38,c=n.z+h*.38)}let f=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(A&&A.type==="strike")&&c*f>G-lt*.5&&me(e.x)<ne-.2&&e.z*f>G-.6){e.owner=null,e.last=n,e.free=.5,e.shot=null,e.target=null,e.curl=0,e.y=lt,e.vx=(a-e.x)*2,e.vy=0,e.vz=f*5.5,this.say("pass",{p:n.id});return}let d=1-$o(-t*(A&&A.type==="strike"?34:19)),g=st(e.x,a,d),p=st(e.z,c,d),m=st(e.y,l,d);e.vx=(g-e.x)/t,e.vz=(p-e.z)/t,e.vy=0,e.x=Jt(-yt+lt,Ve(yt-lt,g)),e.z=Jt(-G+lt,Ve(G-lt,p)),e.y=m;return}if(e.target){e.passT=(e.passT||0)+t;let a=this.home??2.6,c=e.target,l=kt(e.vx,e.vz),A=c.x+c.vx*.12-e.x,u=c.z+c.vz*.12-e.z,h=kt(A,u);if(e.passT>2.2||l<.6)e.target=null;else if(l>1&&h>.3){let f=vs(e.vx,e.vz),d=Jt(-a*t,Ve(a*t,cn(f,vs(A,u))));e.vx=ti(f+d)*l,e.vz=as(f+d)*l}}let s=Jt(1,Math.ceil(kt(e.vx,e.vy,e.vz)*t/.07)),r=t/s;for(let a=0;a<s;a++)this.sub(r);let o=e.shot;if(o){o.t+=t;let a=o.keeper;if(a&&!o.dove&&o.t>=o.dive.at&&(o.dove=!0,a.act={type:"dive",t:0,dir:o.dive.dir,high:o.dive.high,mx:o.dive.mx,move:!0,...this.reach(a,o)},a.vx=a.vz=0,this.say("dive")),a&&o.saved&&!o.met&&o.t>=o.when-.01){o.met=!0;let c=kt(e.vx,e.vz)<13.5&&this.rand()<.6;this.say("save",{p:a.id,soft:c});let l=o.goal;c&&me(o.dive.dir)<.5?this.catchBall(a):(e.last=a,e.vx=(pn(e.x-a.x||o.tx)||1)*st(2,4.5,this.rand()),e.vz=-pn(l)*st(3,6,this.rand()),e.vy=st(1.5,3.4,this.rand()),e.curl=0),e.shot=null,e.free=.12}else o.t>o.T+1.2&&(e.shot=null)}}sub(t){let e=this.ball;e.vy-=Dn*t,e.curl&&(e.vx+=e.curl*t);let n=e.z;if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<lt&&(e.y=lt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=lt+.01){let s=kt(e.vx,e.vz),r=Jt(0,s-2*t)/(s||1);e.vx*=r,e.vz*=r}if(this.inNet){let s=this.inNet*G;me(e.z)>G+Ti-lt&&(e.z=pn(e.z)*(G+Ti-lt),e.vz*=-.12,e.vx*=.5,e.vy*=.6),me(e.x)>ne-lt&&(e.x=pn(e.x)*(ne-lt),e.vx*=-.15),e.y>le-.1&&(e.y=le-.1,e.vy*=-.1),me(e.z)<G+lt*1.5&&(e.z=this.inNet*(G+lt*1.5),e.vz*=-.2);let r=$o(-t*2.2);e.vx*=r,e.vz*=r;return}if(me(e.x)>yt-lt){e.x=pn(e.x)*(yt-lt);let s=e.y<ta;e.vx*=-(s?.72:.35),e.vz*=s?.94:.7,e.curl=0,this.say(s?"wall":"fence",{v:kt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(e.shot=null)}if(e.mouth){let s=pn(e.z);if(me(e.z)<G-lt){e.mouth=!1;return}me(e.x)>ne-lt&&(e.x=pn(e.x)*(ne-lt),e.vx*=-.4),e.y>le-lt&&(e.y=le-lt,e.vy*=-.3),me(e.z)>G+lt&&(e.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(e.z=s*(G-lt),e.vz*=-.5));return}if(me(e.z)>G-lt){let s=pn(e.z),r=me(me(e.x)-ne)<lt+Bv&&e.y<le+lt,o=me(e.y-le)<lt+Bv&&me(e.x)<ne;if(r||o){let c=kt(e.vx,e.vy,e.vz);r?(e.vx=(me(e.x)>ne?1:-1)*pn(e.x)*Jt(1.5,c*.4),e.vz=-s*me(e.vz)*.6):(e.vy=(e.y>le?1:-1)*Jt(1.5,c*.35),e.vz=-s*me(e.vz)*.55),e.z=s*(G-lt),e.curl=0,e.shot=null,this.say("post",{v:c});return}if(me(e.x)<ne&&e.y<le){e.mouth=!0;return}e.z=s*(G-lt);let a=e.y<ta;e.vz*=-(a?.7:.35),e.vx*=a?.94:.7,e.curl=0,this.say(a?"wall":"fence",{v:kt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(this.say("miss",{team:e.shot.team}),e.shot=null)}}goal(t){let e=this.ball;this.score[t]++,this.inNet=t?-1:1,this.phase="goal",this.pt=0;let n=e.last;(!n||n.team!==t)&&(n=e.shot?this.p[e.shot.by]:this.nearest(t,e.x,e.z)),this.scorer=n;let s=e.shot;e.shot=null,this.say("goal",{team:t,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-t}celebrate(){for(let t of this.p)t.team===this.scorer.team?t.act={type:"cheer",kind:t===this.scorer?["slide","jump","pump"][this.score[t.team]%3]:"jump",t:0}:t.gk||(t.act={type:"cheer",kind:"sad",t:0}),t.vx=t.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(t){let e=this.ball;if(e.owner){let c=e.owner;if(!c.gk&&!(c.safe>0)&&!(c.act&&c.act.type==="strike")){for(let l of this.p)if(l.team!==c.team&&!l.gk&&!this.busy(l)&&l.cool<=0){let A=kt(e.x-l.x,e.z-l.z),u=l.id===this.ctl;if(A<.55){if(l.near+=t*(u?2:this.ai[l.team].tackle*1.1),l.near>.42){l.near=0,c.cool=.55,c.act={type:"stumble",t:0,len:.6},e.owner=l,e.last=l,u&&this.stats.steals++,this.say("steal",{p:l.id});return}}else l.near=Jt(0,l.near-t)}}return}if(e.mine&&((e.mineT-=t)<0||e.owner)&&(e.mine=null),e.free>0||e.y>1.35)return;let n=kt(e.vx,e.vz),s=null,r=.62;for(let c of this.p){if(c.gk||c.cool>0||this.busy(c)||e.mine&&e.mine!==c||e.shot&&e.shot.team===c.team||e.target&&e.target.team!==c.team&&!c.reads)continue;let l=kt(e.x-c.x,e.z-c.z)-(e.target===c?.45:0);l<r&&(r=l,s=c)}if(!s)return;let o=s,a=kt(e.vx-o.vx,e.vz-o.vz);if(e.shot||a>12.5&&e.target!==o){(o.blocked!==e.shot||!e.shot)&&(o.blocked=e.shot,o.cool=.25,this.rand()<.55&&(e.vx=e.vx*-.25+(this.rand()-.5)*3,e.vz*=-.3,e.vy=1.4,e.curl=0,e.shot=null,e.target=null,e.free=.1,this.say("block")));return}e.owner=o,e.last=o,e.target=null,e.curl=0,e.shot=null,this.say("trap",{p:o.id}),o.team===0?this.ctl=o.id:o.think=this.ai[1].think*(.5+this.rand())}};Iv(17,26);Dv(2.6,2.15);zv(11,Array.from({length:10},()=>[0,0]));var{sin:Ei,cos:zs,abs:re,min:Qn,max:fe,hypot:Ot,atan2:Ln,PI:kv,sign:Pe,sqrt:i2,exp:ao}=Math,be=(i,t,e)=>fe(t,Qn(e,i)),s2=.3,Yu=.32,qu=5.3,Ju=1.5,Zu=2.1,r2=1.28,o2=2.12,a2=1.02,Ku=(i,t)=>{let e=zt(0,t*.6,i)*(1-zt(t*.62,t,i)),n=zt(t*.62,t,i),s=zt(t,t+.2,i);return[1.7-.05*e+.02*n-.62*s,.04-.2*e+.26*n+.1*s]},l2=1.15,na=[7.4,5.8],Uv=[4.2,2.1],qp=3.6,Yp=3.3,ea=[{line:0,x:.3},{line:2,x:0,run:0},{line:2,x:.86,run:1},{line:1,x:0},{line:2,x:-.86,run:1},{line:0,x:-.3},{line:0,x:.84},{line:0,x:-.84},{line:1,x:.48,run:2},{line:1,x:-.48,run:3}],eA=class extends Xu{get cage(){return!1}constructor(...t){if(super(...t),!this.cage){let e=this.ai[1];e.sp*=1.025,e.think*=.88,e.aim=Qn(.97,e.aim*1.08)}this.home=.5,this.want=null,this.fid=0,this.aerial={headers:0,crosses:0,volleys:0,claims:0}}busy(t){return super.busy(t)||t.act&&(t.act.type==="header"||t.act.type==="claim"||t.act.type==="throwin"||t.act.type==="fall")}kickoff(t){if(super.kickoff(t),this.want=null,this.set=null,this.next=null,this.wall=null,!this.cage){for(let e of this.p)if(!e.gk&&!(e.team===t&&e.i===1)){let n=e.team?-1:1,s=ea[e.i],r=e.team===t;e.x=n*s.x*yt*(s.line===2?r?.72:.5:.7)+(e.i===1?n*1.2:0),e.z=-n*[G*.62,G*.32,r?1.2:4.2][s.line]-(e.i===3?n*1.6:0),r&&e.i===8&&(e.x=-n*2.6,e.z=-n*2.2)}}this.ball.air=!1;for(let e of this.p)e.go=null,e.run=0}might(t){return t.team&&t.pw?t.pw:super.might(t)}has(t,e){return!!t.pw&&(t.pw.power===e||!!t.pw.powers&&t.pw.powers.includes(e))}dir(t){return t.team?-1:1}toGoal(t){return Ot(t.x,this.dir(t)*G-t.z)}wide(t,e=0){let n=this.dir(t),s=this.cage;return re(t.x)>yt*(s?.58:.46)&&t.z*n>G*(s?.4:.42)&&e*n>-.45}pick(t,e,n){let s=null,r=-1e9,o=Ot(e,n)>.25,a=o?Ln(e,n):t.yaw,c=this.dir(t);for(let l of this.p)if(l.team===t.team&&l!==t&&!l.gk){let A=l.x-t.x,u=l.z-t.z,h=Ot(A,u),d=-re(cn(a,Ln(A,u)))*(o?3.2:1.6)-re(h-7)*.04+(l.run>0?.35:0)+(o?0:u*c*.03);for(let g of this.p)g.team!==t.team&&!g.gk&&this.lane(t,l,g)<.7&&(d-=.3);d>r&&(r=d,s=l)}return s}meet(t,e,n,s){let r=Ot(n.vx,n.vz),o=r>1.2?n.vx/r:0,a=r>1.2?n.vz/r:0,c=this.dir(n),l=a*c>.35,A=null,u=-1e9;for(let h=0;h<=(r>1.2?7:0);h+=.5){let f=n.x+o*h,d=n.z+a*h;if(h&&(re(f)>yt-.7||re(d)>G-1.6))break;let g=Ot(f-t,d-e),p,m;if(s)m=fe(1.02,g/11.5),p=g/m;else{let y=st(7.2,10.2,Vn(g/13));p=i2(y*y+4*g),m=(p-y)/2+.01}let w=h/(qu*.96),x=-re(w-m-(l?.12:0))*2.2+(l?h*.05:0);for(let y of this.p)if(y.team!==n.team){let E=fe(0,Ot(y.x-f,y.z-d)-.5)/(y.gk?3.6:5)+.18;E<m+.05&&(x-=(m+.05-E)*1.5)}x>u&&(u=x,A={x:f,z:d,v:p,T:m})}return A}passTo(t,e,n="auto"){let s=this.meet(t.x,t.z,e,n==="high"),r=Ot(s.x-t.x,s.z-t.z),o=Ln(s.x-t.x,s.z-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Qn(a,this.lane(t,s,A)));let c=cn(t.yaw,o)>0?-1:1,l=n==="high"||n==="auto"&&a<.62&&r>4.5;return t.act={type:"strike",style:l?"chip":"pass",foot:c,pow:.4,t:0,pass:{q:e,x:s.x,z:s.z,loft:l},face:o-c*(l?.16:.35),hit:!1,h:0},t.team||this.stats.passes++,!0}pass(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;if(this.wide(t,n))return this.cross(t,s==="high");let r=this.pick(t,e,n);return r?this.passTo(t,r,s==="low"&&this.level===0?"auto":s):!1}spots(t,e){return[[t*1.3,e*(G-2.7)],[-t*1.7,e*(G-3.1)],[-t*.2,e*(G-6.2)],[t*.5,e*(G-4.4)]]}cross(t,e=!1){if(this.ball.owner!==t||this.busy(t))return!1;let n=this.dir(t),s=Pe(t.x),r=.28,o=null,a=-1e9;for(let A of this.p)if(A.team===t.team&&A!==t&&!A.gk&&A.z*n>1)for(let[u,h]of this.cage?this.spots(s,n).slice(0,3):A.i<8&&ea[A.i].run===void 0?[]:this.spots(s,n)){let f=Ot(u-t.x,h-t.z),d=e?f/13:fe(.62,f/10.8),g=Ot(u-A.x,h-A.z)/qu,p=fe(0,g-d-r),m=9;for(let x of this.p)x.team!==t.team&&!x.gk&&(m=Qn(m,Ot(x.x-u,x.z-h)));let w=-p*5+Qn(m,2.5)*.22-re(h*n-(G-3))*.06+this.rand()*.25;w>a&&(a=w,o={q:A,x:u,z:h,T:d})}if(!o){let A=this.pick(t,-t.x,n);return A?this.passTo(t,A):!1}let c=Ln(o.x-t.x,o.z-t.z),l=cn(t.yaw,c)>0?-1:1;return t.act={type:"strike",style:e?"pass":"curl",foot:l,pow:.7,t:0,pass:{q:o.q,cross:!0,low:e,...o},face:c-l*(e?.35:.3),hit:!1,h:.5},t.team||(this.stats.passes++,this.aerial.crosses++,t.safe=fe(t.safe||0,[.5,.35,.15][this.level])),!0}fly(t,e){let n=this.ball;n.air=!e,n.fid=++this.fid,n.target=t,n.passT=0;for(let s of this.p)s.go=null,s.mind=null}wobble(t,e,n){let s=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(s=Qn(s,Ot(a.x-t.x,a.z-t.z)));let r=Ot(e-t.x,this.dir(t)*G-t.z),o=re(cn(t.yaw,Ln(e-t.x,this.dir(t)*G-t.z)))/kv;return(.05+.02*fe(0,r-5)+.3*Vn((1.7-s)/1.2)+.28*o+.55*fe(0,n-.9))*(1-.6*fe(0,this.might(t).shot))*(t.team?.8:[.55,.85,1.05][this.level])*(this.set&&this.set.direct?.6:1)}shoot(t,e,n,s){let r=this.wobble(t,e,s),o=()=>this.rand()+this.rand()-1;return super.shoot(t,e+o()*r*1.5,fe(.12,n+o()*r*.9),s)}path1(){let t=this.ball,e=[],n=t.x,s=t.y,r=t.z,o=t.vx,a=t.vy,c=t.vz,l=1/45;for(let A=1;A<=62;A++){if(a-=Dn*l,o+=(t.curl||0)*l,n+=o*l,s+=a*l,r+=c*l,s<lt&&(s=lt,a<-1.1?(a*=-.6,o*=.88,c*=.88):a=0),s<=lt+.01){let u=Ot(o,c),h=fe(0,u-2*l)/(u||1);o*=h,c*=h}if(re(n)>(this.cage?yt-lt:yt+.2)||re(r)>G-(this.cage?lt:0))break;e.push([A*l,n,s,r])}return e}when(t,e,n){let s=this.ball;for(let[r,o,a,c]of e){let l=n.head&&a>=r2&&a<=o2?"header":n.foot&&a<=a2?"foot":null;if(!l)continue;let A=l==="header"?s2:gs.volley;if(r<A*.45)continue;let u=l==="header"?.2:.36,h=this.look(t,o,c,n),f=o-Ei(h)*u,d=c-zs(h)*u;if(Ot(f-t.x,d-t.z)<=.22+fe(0,r-.05)*qu*(t.team?this.ai[1].sp:1))return{type:l,t:r,x:o,y:a,z:c,bx:f,bz:d,yaw:h,C:A}}return null}look(t,e,n,s){let r=this.dir(t);return s.kind==="clear"?Ln(Pe(e)*.5||.3,r):Ln(-e,r*G-n)}kindFor(t){let e=this.dir(t);return this.toGoal(t)<11.5?"shot":"clear"}hint(){let t=this.p[this.ctl],e=this.ball;if(this.phase!=="play"||e.owner||e.shot||this.busy(t)||!this.F||!(e.target===t||e.air||e.last&&e.last.team===0))return null;let s=this.when(t,this.F,{head:!0,foot:!0,kind:this.kindFor(t)});return!s||s.t>1.15?null:s.type==="header"?"HEADER":s.y>.38?"VOLLEY":"SHOOT"}first(t,e,n,s=1){let r={first:!0,kind:n,q:s,t:fe(0,e.C-e.t),C:e.C,hit:!1,bx:e.x,by:e.y,bz:e.z,px:e.bx,pz:e.bz,face:e.yaw,fid:this.ball.fid};if(e.type==="header")t.act={...r,type:"header",len:e.C+.5,lift:be(e.y-1.47,-.05,.62)};else{let o=(e.x-t.x)*zs(e.yaw)-(e.z-t.z)*Ei(e.yaw),a=o>0?1:-1;t.act={...r,type:"strike",style:"volley",foot:a,pow:.8,rise:fe(0,e.y-lt),h:.4,shot:{yaw:e.yaw,pow:.8}}}t.go=null,this.say("windup",{p:t.id})}air(t){let e=this.ball;this.F=null;for(let r of this.p)r.go=null;if(e.owner||e.shot){e.owner&&(e.air=!1,this.want=null);return}this.want&&(this.want.t-=t)<0&&(this.want=null),e.air&&e.y<=lt+.02&&e.landed&&(e.air=!1);let n=this.F=this.path1(),s=this.p[this.ctl];for(let r of this.p){if(r.gk||this.busy(r)||r.cool>0&&e.last===r)continue;let o=this.dir(r),a=this.toGoal(r),c=Ot(r.x,r.z+o*G),l=null,A=1;if(r===s&&!this.auto)this.want?l={head:!0,foot:!0,kind:this.want.kind==="shot"?this.kindFor(r):this.want.kind}:e.air&&e.target===r&&a<8.5&&(l={head:!0,kind:"shot",late:!0},A=.45);else if(e.air){if(r.mind===null||r.mind===void 0){let h=this.ai[r.team];r.mind=this.rand()<(r.team?(.1+.62*h.tackle)*[.6,.85,1.1][this.level]:.62)}r.mind&&(a<9&&(e.target===r||!e.target||e.target.team!==r.team)?l={head:!0,foot:r.team===1,kind:"shot"}:c<11&&e.last&&e.last.team!==r.team&&(l={head:!0,kind:"clear"}))}if(!l)continue;let u=this.when(r,n,l);u&&(r.go=u,u.t<=u.C+t&&this.first(r,u,l.kind,A))}}step(t,e){if(this.auto=!!e.auto,this.phase==="dead"?this.dead(t):this.set&&(this.waiting(t),this.clock+=t),this.drill&&this.phase==="play"&&(this.clock+=t),this.wall&&(this.wall.t-=this.set?0:t)<0&&(this.wall=null),this.phase==="play")this.air(t);else{this.F=null,this.want=null;for(let n of this.p)n.go=null}super.step(t,e)}ask(t){return this.phase!=="play"||this.ball.owner||(t==="shot"?!this.hint():this.ball.target!==this.p[this.ctl])?!1:(this.want={kind:t,t:1.3},!0)}user(t,e){super.user(t,e);let n=this.p[this.ctl];if(this.stick=[t.mx||0,t.mz||0],this.set&&this.set.direct){n.mx=n.mz=0;return}t.auto||this.chase(n,.2,t)}chase(t,e=0,n){let s=t.go;if(!s||this.busy(t))return;let r=s.bx-t.x,o=s.bz-t.z,a=Ot(r,o),c=a/fe(.05,s.t-.06);t.top=be(c*1.15,1.5,6.2),t.mx=a>.08?r/a:0,t.mz=a>.08?o/a:0,e&&a<.6&&(t.mx+=n.mx*e,t.mz+=n.mz*e)}think(t,e){let n=this.ball,s=n.owner,r=this.dir(t);if(this.set&&this.set.p===t)return;if(this.drill&&!this.drill.has(t.id)){t.mx=t.mz=0;return}if(t.run=fe(0,(t.run||0)-e),t.rest=fe(0,(t.rest||0)-e),s===t&&t.team&&!this.busy(t)&&this.wide(t,r)&&(t.hope=(t.hope||0)-e)<0&&(t.hope=.5,this.rand()<.34&&this.cross(t,this.rand()<.3)))return;if(this.set&&this.set.direct){let l=t.hold;if(t.mx=t.mz=0,l){let A=l[0]-t.x,u=l[1]-t.z,h=Ot(A,u);h>.15&&(t.mx=A/h*Qn(1,h),t.mz=u/h*Qn(1,h),t.top=3)}return}if(this.set&&this.set.team!==t.team){this.shape(t,!0);return}if(super.think(t,e),s===t||this.busy(t))return;if(t.go)return this.chase(t);if(n.target===t||this.cage&&!(s&&s.team===t.team))return;let o=s?s.team===t.team:n.target?n.target.team===t.team:!1;if(!o&&this.nearest(t.team,(s||n).x,(s||n).z)===t||(this.cage||this.shape(t,!o),!o))return;let a=s||(n.target&&n.target.team===t.team?n.target:null);if(!a||a.team!==t.team||a===t)return;let c=(l,A,u)=>{let h=l-t.x,f=A-t.z,d=Ot(h,f),g=d<.25?0:Qn(1,d/.9);t.mx=h/(d||1)*g,t.mz=f/(d||1)*g,t.top=u};if(a.act&&a.act.pass&&a.act.pass.cross&&a.act.pass.q===t)return c(a.act.pass.x,a.act.pass.z,qu*1.06);if(n.target!==t){if(re(a.x)>yt*.42&&a.z*r>G*(this.cage?.36:.4)&&(this.cage||ea[t.i].run!==void 0)&&(this.cage||re(ea[t.i].x)<.6||t.x*a.x<0)){let l=this.spots(Pe(a.x),r),A=this.cage?(t.i+a.i)%3:ea[t.i].run,u=l[A],h=s&&!s.act?1.3:0;return c(u[0]+Ei(this.t*1.1+t.id)*.4,u[1]-r*h,5.2*this.ai[t.team].sp)}s&&!s.gk&&(this.cage?t.i:ea[t.i].line&&t.i!==3)&&!t.run&&!t.rest&&t.z*r<G-6&&(t.z-a.z)*r>-3&&this.rand()<e*(this.cage?.9:.45)&&(t.run=1.7,t.rest=3+this.rand()*2.5,t.lane=be(t.x+(this.rand()-.5)*3,-yt+1.5,yt-1.5)),t.run>0&&(t.z*r>G-3.4?t.run=0:c(t.lane,t.z+r*4,5.2*this.ai[t.team].sp*1.09))}}tackle(t,e){if(!this.cage&&(t.team||this.auto||t.id!==this.ctl)&&this.inBox(t.x,t.z,t.team)){let n=this.ball;if(Ot(n.x-t.x,n.z-t.z)>1.25&&this.rand()<.85)return!1;e=!1}return super.tackle(t,e)}post(t,e){let n=this.ball,s=n.owner,r=this.dir(t),o=this.ai[t.team],a=be(n.z*r,-G,G),c=be(n.x*r,-yt,yt),l=ea[t.i],A=s||n.target,u,h;if(e){let f=-G+be((a+G)*.52,5.2,G*.92),d=be(f+7,f+3.2,fe(f+3.2,a-1.5));if(u=l.x*yt*(l.line?.66:.62)+c*(l.line===2?.3:.42),h=l.line===0?f+(re(l.x)>.6&&c*l.x<0?.5:0):l.line===1?d+(l.x?.6:-1.2):fe(d+4,Qn(a-(t.i===1?-1.5:1.5),G*.45)),l.line<2){let g=null,p=l.line?3.6:4.8;for(let m of this.p)if(m.team!==t.team&&!m.gk&&m!==s){let w=m.x*r,x=m.z*r,y=Ot(w-u,x-h);if(y<p&&x<a+9){let E=Ot(t.x-m.x,t.z-m.z),T=!0;for(let v of this.p)if(v!==t&&v.team===t.team&&!v.gk&&Ot(v.x-m.x,v.z-m.z)+.6<E){T=!1;break}T&&(p=y,g=m)}}if(g){let m=.5+.4*o.press;u=st(u,g.x*r*.9,m),h=st(h,(g.z*r+G)*.92-G,m)}}if(this.set){let g=u-n.x*r,p=h-a||-1,m=Ot(g,p)||1;m<2.9&&(u=n.x*r+g/m*3,h=a+p/m*3)}}else{let f=re(l.x)>.6,d=c*l.x>0,g=re(c)>yt*.3;if(l.line===0?(u=f?l.x*yt*.92:l.x*yt*.9+c*.28,h=f?be(a+(d||!g?-2.5:-6.5),-G+6,G-7):be(a-11,-G+5.5,3)):l.line===1?(u=t.i===3?c*.45:l.x*yt*.8+c*.35,h=be(a+(t.i===3?-5:d?1.5:-1),-G+8,G-6)):t.i===1?(u=c*.35+1.4*Ei(this.t*.35),h=be(a+8,-4,G-4.6)):(u=l.x*yt*(d||!g?1:.62),h=be(a+(d?5.5:7),-6,G-(d?5.5:4))),A&&A!==t){let p=A.x*r,m=A.z*r,w=Ot(u-p,h-m);if(w<4.2){let x=(4.2-w)/(w||1);u+=(u-p)*x,h+=(h-m)*x}for(let x of this.p)if(x.team!==t.team&&!x.gk&&this.lane(A,{x:u*r,z:h*r},x)<.8){u+=(u>x.x*r?1:-1)*1.3;break}}u+=Ei(this.t*.8+t.id*2)*.5}return[be(u,-yt+.8,yt-.8)*r,be(h,-G+1.5,G-2.4)*r]}shape(t,e){let[n,s]=this.post(t,e),r=n-t.x,o=s-t.z,a=Ot(r,o),c=a<.3?0:Qn(1,a/2.2),l=this.ball,A=a>7?1.04:1;t.mx=r/(a||1)*c,t.mz=o/(a||1)*c,t.top=5.2*this.ai[t.team].sp*(e?1.02:.98)*A}leave(t){if(this.cage||this.phase!=="play"||this.set)return;if(this.drill){this.lost||(this.lost=!0,this.say("lost"));return}let e=this.ball,n=e.last?e.last.team:0,s;if(!t)s={kind:"throw",team:1-n,x:Pe(e.x)*yt,z:be(e.z,-G+1.2,G-1.2)};else{let r=e.z>0?1:0,o=Pe(e.z),a=Pe(e.x)||1;s=n===r?{kind:"corner",team:1-r,x:a*yt,z:o*G}:{kind:"goalkick",team:r,x:a*1.7,z:o*(G-1.8)}}e.shot&&this.say("miss",{team:e.shot.team}),e.shot=null,e.target=null,e.air=!1,e.curl=0,this.want=null,this.phase="dead",this.pt=0,this.next=s,this.count=this.count||{throw:0,corner:0,goalkick:0},this.count[s.kind]++;for(let r of this.p)r.go=null,r.run=0;this.say("out",{kind:s.kind,team:s.team})}inBox(t,e,n){let s=n?-1:1;return re(t)<na[0]&&e*-s>G-na[1]}judge(t,e){let n=this.ball,s=n.owner;if(this.cage||this.drill||e.judged||e.done||this.set||this.phase!=="play"||!s||s.gk||s.team===t.team)return!1;let r=e.type==="slide",o=Ot(n.x-t.x-Ei(t.yaw)*.25,n.z-t.z-zs(t.yaw)*.25);if(e.t<.05||e.t>(r?.5:.24)||o>(r?.95:.85))return!1;e.judged=!0;let a=zs(cn(t.yaw,s.yaw))>.35,c=s.safe>0&&Ot(s.x-t.x,s.z-t.z)<.8,l=(c?r?.45:.05:r?a?.36:.04:a?.055:0)*(t.team?1.1:[.55,.8,1][this.level]);return this.rand()<l*(this.has(t,"lock")?.3:1)}foul(t,e){let n=this.ball,s=e.team,r=s?-1:1,o=this.inBox(e.x,e.z,t.team),a=o?0:be(n.x,-yt+.6,yt-.6),c=o?r*(G-qp):be(n.z,-G+2.4,G-2.4),l=Ot(a,r*G-c),A=o||l<14.5&&c*r>2;n.owner=null,n.shot=null,n.target=null,n.air=!1,n.curl=0,n.vx*=.4,n.vz*=.4,this.want=null,e.act={type:"fall",t:0,len:1.45,side:this.rand()<.5?1:-1},e.near=0,this.phase="dead",this.pt=0,this.next={kind:o?"penalty":"freekick",team:s,x:a,z:c,direct:A,wait:1.55},this.count=this.count||{throw:0,corner:0,goalkick:0};let u=this.next.kind+(A&&!o?"!":"");this.count[u]=(this.count[u]||0)+1;for(let h of this.p)h.go=null,h.run=0;this.say("foul",{by:t.id,on:e.id,team:s,kind:this.next.kind,direct:A})}stage(t){let e=t.team?-1:1,n=e,s=this.ball,r=d=>g=>this.p[d*ie+g],o=r(t.team),a=r(1-t.team),c=a(ie-1),l=o(ie-1),A=new Set([t.p,c,l]);s.x=t.x,s.z=t.z,s.y=lt,s.vx=s.vy=s.vz=0;let u=(d,g,p)=>{d.x=be(g,-yt+.5,yt-.5),d.z=be(p,-G+.4,G-.2),d.hold=[d.x,d.z],A.add(d)};l.x=0,l.z=-e*(G-3),l.hold=[l.x,l.z];let h=[2,4,8,9,3].map(o).filter(d=>d!==t.p),f=[0,5,3,6,7,8,9].map(a);if(t.kind==="penalty"){let d=G-na[1]-.7;h.forEach((g,p)=>u(g,[-4.4,4.6,-1.5,1.9,.2][p],n*(d-(p>2?.9:0)))),f.slice(0,5).forEach((g,p)=>u(g,[-2.9,3.2,.4,5.9,-5.8][p],n*(d-p%2*.5))),u(c,0,n*(G-.28)),this.wall=null}else{let d=Pe(t.x)||1,g=n*G,p=d*ne*.62,m=Ln(p-t.x,g-t.z),w=Ot(t.x,g-t.z)<9.5?3:2,x=t.x+Ei(m)*Yp,y=t.z+zs(m)*Yp,E=[2,3,4].slice(0,w).map(v=>f[v]);E.forEach((v,S)=>{let F=(S-(w-1)/2)*.56;u(v,x+zs(m)*F,y-Ei(m)*F)}),this.wall={men:E,t:.9,x,z:y};let T=[[-d*4.2,G-3],[d*4.6,G-4.4],[-d*6.4,G-6],[d*6.8,G-6.6]];h.slice(0,4).forEach((v,S)=>u(v,T[S][0],n*T[S][1])),f.filter(v=>!E.includes(v)).forEach((v,S)=>{let F=h[S];F&&S<4&&u(v,F.x+d*.6,F.z+n*.6)}),u(c,-d*.55,n*(G-.65))}for(let d of this.p)if(!A.has(d)){let[g,p]=this.post(d,d.team!==t.team),m=g-t.x,w=p-t.z,x=Ot(m,w)||1,y=t.kind==="penalty"&&this.inBox(g,p,1-t.team);u(d,x<3.2?t.x+m/x*3.4:g,y?n*(G-na[1]-1.6):x<3.2?t.z+w/x*3.4:p)}for(let d of this.p)d.vx=d.vz=0,d.v=0,d.act=null,d.yaw=Ln(t.x-d.x,t.z-d.z)}line(t,e,n,s){let r=this.ball,o=this.dir(t)*G,a=this.wall,{style:c}=this.aimAt(t,e,n,s),l=Ot(e-r.x,o-r.z),A=this.might(t).shot,u=(c==="chip"?st(8.5,11,s):c==="curl"?st(12,16.5,s):st(14,22,s))*(1+.18*A),h=l/u;if(!a||c==="chip"||n<1)return null;let f=!1;for(let m of a.men)this.lane({x:r.x,z:r.z},{x:e,z:o},m)<.55&&(f=!0);if(!f)return null;let d=Yp/l,g=d*h,p=be(2*(2.12-lt-(n-lt)*d)/(g*(h-g)),Dn,46);return{T:h,g:p,style:"laces"}}path(t,e,n,s,r=22){let o=this.set&&this.set.direct&&this.line(t,e,n,s);if(!o)return super.path(t,e,n,s,r);let a=this.ball,c=this.dir(t)*G,l=[];for(let A=0;A<=r;A++){let u=o.T*A/r;l.push([a.x+(e-a.x)*A/r,fe(lt*.7,lt+((n-lt)/o.T+o.g*o.T/2)*u-o.g*u*u/2),a.z+(c-a.z)*A/r])}return{style:"dip",pts:l,foot:0}}reach(t,e){let n=super.reach(t,e),s=this.ball;if(s.dip&&e.saved){let r=Ot(s.vx,s.vz)||1,o=fe(.14,e.when-e.t-.28/r);n.G[1]=be(s.y+s.vy*o-(Dn+s.dip)/2*o*o,lt,le-.1)}return n}free(t,e,n){let s=this.ball,r=e.shot,o=n.kind==="freekick"?this.line(t,r.tx,r.ty,r.pow):null;super.strikeBall(t,e);let a=s.shot;if(a){if(s.last=t,o){let c=a.goal,l=o.T;s.curl=0,s.vx=(r.tx-s.x)/l,s.vz=(c-s.z)/l,s.dip=o.g-Dn,s.vy=(r.ty-s.y)/l+o.g*l/2,a.T=l}if(this.wall)for(let c of this.wall.men)c.cool=.7,c.act={type:"hop",t:-.06-this.rand()*.05,len:.62};if(n.kind==="freekick"&&a.saved&&this.rand()<.42*Vn((re(r.tx)-1.1)/.8)*(1+.3*fe(0,this.might(t).shot))*(t.team?.8:[1.3,1,.8][this.level])&&(a.saved=!1,a.dive.mx*=.55,a.dive.at+=.08),n.kind==="penalty"&&re(r.tx)<ne&&r.ty<le){let c=a.keeper,l=this.ai[c.team].gk,A=re(r.tx)<.5?0:Pe(r.tx),u=this.guess,h;c.team===0&&!this.auto?h=u?u===A||!A?.72:.06:.25+.15*l:h=(this.rand()<.5||!A?.25+.55*l:.03)*(1-.25*fe(0,this.might(t).shot))*[.7,1,1.1][this.level],r.ty>1.45&&(h*=.55),re(r.tx)>ne-.55&&(h*=.7);let f=a.saved;if(a.saved=this.rand()<h,a.saved&&!f)a.dive.at=fe(.02,a.when-.34),a.dive.mx/=.55;else if(!a.saved){let d=c.team===0&&u?u:this.rand()<.5?A||1:-(A||1);d!==A&&(a.dive.dir=d*(c.team?-1:1),a.dive.mx=d*2.2),a.dive.at=.05}}}}pickTaker(t){if(t.direct)return this.p[t.team*ie+1];if(t.kind==="goalkick")return this.p[t.team*ie+ie-1];let e=null,n=1e9;for(let s of this.p)if(s.team===t.team&&!s.gk&&!(t.kind==="corner"&&s.i===0)){let r=Ot(s.x-t.x,s.z-t.z);r<n&&(n=r,e=s)}return e}dead(t){let e=this.next,n=this.ball,s=e.team?-1:1,r=e.wait||.95;if(this.pt<r-.35)return;if(!e.p){let a=e.p=this.pickTaker(e),c=e.kind==="throw"?-Pe(e.x):e.kind==="corner"?-Pe(e.x)*.8:0,l=e.kind==="throw"?0:e.kind==="corner"?-Pe(e.z)*.35:s;e.face=e.direct?Ln(-e.x,s*G-e.z):Ln(c,l);let A=e.kind==="throw"?-.12:.38;e.px=e.x-Ei(e.face)*(e.kind==="throw"?.12:A),e.pz=e.z-zs(e.face)*(e.kind==="throw"?0:A);for(let u of this.p)u.act&&u.act.type!=="stumble"&&u.act.type!=="fall"&&(u.act=null),u.cool=0}let o=e.p;if(e.kind==="corner"&&this.pt>.95&&!e.cut){e.cut=!0,this.say("cut"),n.x=e.x,n.z=e.z,n.y=lt,n.vx=n.vz=n.vy=0;let a=Pe(e.z),c=Pe(e.x),l=[[c*1.7,G-4.6],[-c*2.4,G-5],[-c*.3,G-8.8],[c*.9,G-6.6],[-c*3.6,G-7.6]],A=[],u=new Set([o]);for(let f of[1,2,4,9,8,5]){let d=this.p[e.team*ie+f];if(d!==o&&A.length<5){let g=l[A.length];d.x=g[0],d.z=a*g[1],A.push(d),u.add(d)}}let h=0;for(let f of[0,5,3,6,7,8,9]){let d=this.p[(1-e.team)*ie+f];if(u.add(d),h<5){let g=A[h++];d.x=g.x*.85+.3,d.z=g.z+a*.9}else h++===5?(d.x=c*yt*.42,d.z=a*(G-3.4)):(d.x=c*2.3,d.z=a*(G-1.2))}for(let f of this.p)if(f.gk)f.x=f.team===e.team?0:c*.4,f.z=f.team===e.team?-a*(G-3):a*(G-.9);else if(!u.has(f)){let[d,g]=this.post(f,f.team!==e.team);f.x=d,f.z=g}for(let f of this.p)f.vx=f.vz=0,f.yaw=Ln(e.x-f.x,e.z-f.z);o.x=e.px,o.z=e.pz}e.direct&&this.pt>r&&!e.cut&&(e.cut=!0,this.say("cut"),this.stage(e),o.x=e.px,o.z=e.pz),this.pt>r&&!e.down&&(e.down=!0,Object.assign(n,{x:e.x,y:lt,z:e.z,vx:0,vy:0,vz:0})),this.pt>r&&(Ot(o.x-e.px,o.z-e.pz)<.2||this.pt>r+2.5)&&(o.x=e.px,o.z=e.pz,o.vx=o.vz=0,o.yaw=e.face,o.act=e.kind==="throw"?{type:"throwin",wait:!0,t:0,h:Ku(0,.3)}:null,n.owner=o,n.last=o,n.free=0,n.y=lt,this.set={...e,t:0,due:o.team||this.auto?.7+this.rand()*.8:e.kind==="goalkick"?3.5:e.direct?9:6},this.guess=0,e.direct&&(o.team||this.auto)&&(this.set.due=e.kind==="penalty"?2.2:1.3),e.direct||(this.wall=null),this.next=null,this.phase="play",this.pt=0,!o.team&&!o.gk&&(this.ctl=o.id),this.say("set",{kind:e.kind,team:e.team}))}waiting(t){let e=this.set,n=e.p;if(e.t+=t,n.safe=.5,this.ball.owner!==n){this.set=null;return}e.kind==="penalty"&&n.team&&!this.auto&&this.stick&&re(this.stick[0])>.35&&(this.guess=Pe(this.stick[0])),!e.gone&&e.t>e.due&&this.take(e.kind==="freekick"?this.rand()<.5?"short":"main":e.kind==="goalkick"?this.rand()<.6?"short":"main":e.kind==="corner"&&this.rand()<.15?"short":"main")}take(t,e=0,n=0){let s=this.set;if(!s||s.gone||s.t<.12)return!1;let r=s.p,o=this.dir(r),a;if(s.direct&&t==="main"||s.direct&&s.t>s.due){let c=this.ai[r.team],l=this.p[(1-r.team)*ie+ie-1],A=this.rand()<.35+.6*c.aim,u=s.kind==="penalty"?this.rand()<.5?1:-1:l.x>0?-1:1;return a=s.kind==="freekick"&&this.rand()<.5?this.shoot(r,-u*(A?st(1.2,ne-.4,this.rand()):this.rand()*ne*1.2),A?st(1.2,1.7,this.rand()):st(1.1,2.8,this.rand()),st(.55,.8,this.rand())):this.shoot(r,u*(A?st(s.kind==="freekick"?1.6:1.1,ne-.4,this.rand()):this.rand()*ne*1.15),A?st(.35,1.5,this.rand()):st(.3,2.6,this.rand()),st(.5,.85,this.rand())),a&&(s.gone=!0),a}if(s.kind==="corner"&&t==="main")a=this.cross(r,!1);else{let c=Ot(e,n)>.25,l=c||t==="short"?null:this.freest(r,o);if(l||(l=c?this.pick(r,e,n):this.freest(r,0)),!l)return!1;s.kind==="throw"?(r.act={type:"throwin",t:0,C:.3,len:.72,q:l,long:t==="main",h:Ku(0,.3)},r.team||this.stats.passes++,a=!0):a=this.passTo(r,l,t==="main"?"high":"low")}return a&&(s.gone=!0),a}freest(t,e){let n=null,s=-1e9;for(let r of this.p)if(r.team===t.team&&r!==t&&!r.gk){let o=9;for(let l of this.p)l.team!==t.team&&(o=Qn(o,Ot(l.x-r.x,l.z-r.z),this.lane(t,r,l)*1.6));let a=Ot(r.x-t.x,r.z-t.z),c=Qn(o,4)+(e?be((r.z-t.z)*e,-6,9)*.3:0)-(e?0:a*.12)-(a<2?2:0);c>s&&(s=c,n=r)}return n}letGo(t,e){let n=this.ball,s=e.q,r=e.h,[o,a]=this.fwd(t);n.owner=null,n.last=t,t.cool=.8,n.free=.12,n.x=t.x+o*r[1],n.z=t.z+a*r[1],n.y=r[0]+.05,n.curl=0,n.shot=null,n.landed=!1;let c=Ot(s.x-n.x,s.z-n.z),l=be(c/(e.long?9.5:8.2),.4,1.15),A=s.x+s.vx*l*.8,u=s.z+s.vz*l*.8,h=Ot(A-n.x,u-n.z),f=Qn(1,10.5/h);A=n.x+(A-n.x)*f,u=n.z+(u-n.z)*f,n.vx=(be(A,-yt+.6,yt-.6)-n.x)/l,n.vz=(be(u,-G+1,G-1)-n.z)/l,n.vy=(.35-n.y)/l+Dn*l/2,n.target=s,n.passT=0,this.reads();for(let d of this.p)d.go=null,d.mind=null;n.air=!0,n.fid=++this.fid,this.set=null,this.say("throw")}keeper(t,e){if(this.set&&(this.set.p===t||this.set.direct)){let o=t.hold;if(t.mx=t.mz=0,t.face=Ln(this.ball.x-t.x,this.ball.z-t.z),o&&this.set.p!==t){let a=o[0]+Ei(this.t*2.6)*.18-t.x;t.mx=be(a*3,-1,1),t.top=1.6}return}let n=this.ball,s=this.dir(t),r=this.ai[t.team];if(n.air&&!n.owner&&!n.shot&&!t.act&&n.last&&n.last.team!==t.team&&this.F&&(t.come!==n.fid&&(t.come=n.fid,t.claim=this.rand()<.1+.52*r.gk),t.claim))for(let[o,a,c,l]of this.F){if(c<1.15||c>2.4||o<.2||re(a)>3.1||re(-s*G-l)>3.6)continue;let A=Ot(a-t.x,l-t.z);if(A<=.3+fe(0,o-.12)*4.6){o<=Yu+e?t.act={type:"claim",t:fe(0,Yu-o),C:Yu,len:Yu+.55,bx:a,by:c,bz:l,px:a-Ei(Ln(n.x-a,n.z-l))*.18,pz:l-zs(Ln(n.x-a,n.z-l))*.18,face:Ln(n.x-a,n.z-l),lift:be(c-1.75,0,.5),hit:!1}:(t.top=4.6,t.mx=(a-t.x)/(A||1),t.mz=(l-t.z)/(A||1),t.face=Ln(n.x-t.x,n.z-t.z));return}}super.keeper(t,e)}spot(t,e){return e.first?[e.bx,e.bz]:super.spot(t,e)}action(t,e){let n=t.act,s=this.ball;if(n.type==="fall"||n.type==="hop"){n.type==="hop"&&(t.hop=n.t>0?.3*fe(0,Ei(kv*Qn(1,n.t/n.len))):0),n.t>=n.len&&(t.act=null,t.hop=0);return}if((n.type==="poke"||n.type==="slide")&&this.judge(t,n)){n.done=!0,this.foul(t,s.owner);return}if(n.type==="throwin"){if(n.wait){n.h=Ku(0,.3);return}n.h=Ku(n.t,n.C),t.yaw+=cn(t.yaw,Ln(n.q.x-t.x,n.q.z-t.z))*(1-ao(-e*12)),!n.hit&&n.t>=n.C&&(n.hit=!0,s.owner===t&&this.letGo(t,n)),n.t>=n.len&&(t.act=null);return}if(!n.first&&n.type!=="claim")return(n.type==="poke"||n.type==="slide")&&!s.owner&&s.free>0&&s.last&&s.last.team!==t.team&&n.t<n.len?void 0:super.action(t,e);if(n.face!==void 0&&(t.yaw+=cn(t.yaw,n.face)*(1-ao(-e*(n.t<n.C?16:2)))),!n.hit&&n.t>=n.C){n.hit=!0;let r=Ot(s.x-n.bx,s.y-n.by,s.z-n.bz);!s.owner&&!s.shot&&r<.55?n.type==="claim"?this.gather(t,n):this.duel(t,n):n.lost=!0}n.t>=(n.type==="strike"?jo.volley:n.len)&&(t.act=null)}duel(t,e){let n=this.ball,s=a=>{let c=a.act&&a.act.q||1;return(.55+this.rand())*(a.team?.62+.62*this.ai[1].tackle:[1.5,1.25,1.05][this.level]*(1+.25*fe(0,this.might(a).shot))*(this.has(a,"sky")?1.6:1))*(c<1?.75:1)},r=t,o=s(t);for(let a of this.p){let c=a.act;if(a.team!==t.team&&c&&c.first&&!c.hit&&c.C-c.t<.13&&Ot(c.bx-e.bx,c.bz-e.bz)<1){let l=s(a);l>o&&(o=l,r=a)}}if(r!==t){e.lost=!0;return}for(let a of this.p)a!==t&&a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);this.play(t,e)}play(t,e){let n=this.ball,s=this.dir(t),r=e.type==="header",o=this.ai[t.team],a=fe(0,this.might(t).shot);n.owner=null,n.last=t,n.curl=0,n.shot=null,n.target=null,n.air=!1,n.landed=!1,n.free=.1,t.cool=.4,this.want=null;let[c]=t===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];if(!t.team&&r&&this.aerial.headers++,!t.team&&!r&&e.rise>.27&&this.aerial.volleys++,e.kind==="shot"){let l=this.p[(1-t.team)*ie+ie-1],A=s*G,u=Ot(n.x,A-n.z),h=re(c)>.35?Pe(c):Pe(n.x-l.x)*-1||1,f=t.team?.35+.6*o.aim:(e.q<1?.45:[.92,.82,.74][this.level]+.12*a)+(this.has(t,"sky")&&r?.12:0),d=()=>this.rand()+this.rand()-1,g=(r?.62+.075*u:.46+.06*u)*(1.35-f),p=h*st(.75,ne-.42,f*(.6+.4*this.rand()))+d()*g*1.9,m=fe(.14,(r?this.rand()<.6?.45:1.35:.65)+d()*g*1.15),w=(r?st(11,14.5,f):st(16,22,f))*(1+.12*a),x=fe(.16,u/w);n.vx=(p-n.x)/x,n.vz=(A-n.z)/x,n.vy=(m-n.y)/x+Dn*x/2,n.shot={by:t.id,team:t.team,tx:p,ty:m,T:x,t:0,goal:A,style:r?"header":e.rise>.27?"volley":"laces"},t.team||this.stats.shots++,this.say("shot",{p:t.id,style:n.shot.style,pow:r?.45:.8,kmh:Math.round(w*4.2)}),this.plan(n.shot,u);let y=n.shot;re(p)<ne&&m<le&&y.dive&&!y.saved&&this.rand()<(.1+.46*this.ai[1-t.team].gk)*(1-.35*(e.q<1?0:f))*(1-.25*a)*(t.team?1:[.6,1,1.1][this.level])&&(y.saved=!0,y.dive.at=fe(.02,y.when-.34),y.dive.mx/=.55)}else if(e.kind==="pass"){let[l,A]=this.stick||[0,0],u=this.pick(t,l,A)||this.nearest(t.team,t.x,t.z,t),h=Ot(u.x-n.x,u.z-n.z),f=be(h/9.5,.3,1.1);n.vx=(u.x+u.vx*f*.8-n.x)/f,n.vz=(u.z+u.vz*f*.8-n.z)/f,n.vy=(lt-n.y)/f+Dn*f/2,n.target=u,n.passT=0,t.team||this.stats.passes++,this.reads(),this.say("pass",{p:t.id,head:r})}else{let l=e.face+(this.rand()-.5)*.7,A=st(7,10,this.rand());n.vx=Ei(l)*A,n.vz=zs(l)*A,n.vy=st(2.6,4.4,this.rand()),n.air=!0,n.fid=++this.fid;for(let u of this.p)u.mind=null;this.reads(),this.say("pass",{p:t.id,head:r,clear:!0})}}reads(){for(let t of this.p)t.reads=this.rand()<this.ai[t.team].cut}gather(t,e){let n=this.ball,s=this.ai[t.team],r=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(r=Qn(r,Ot(a.x-t.x,a.z-t.z)));for(let a of this.p)a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);if(this.aerial.claims++,n.air=!1,this.rand()<.35+.5*s.gk-(r<.8?.35:0)){this.catchBall(t),t.act.from=e.by;return}n.last=t,n.target=null;let o=t.yaw+(this.rand()-.5)*1.1;n.vx=Ei(o)*8,n.vz=zs(o)*8,n.vy=4.2,n.curl=0,n.free=.15,n.fid=++this.fid,this.say("save",{p:t.id,punch:!0})}strikeBall(t,e){let n=e.pass,s=this.ball,r=this.set;if(r&&r.p===t){this.set=null;for(let u of this.p)u.hold=null;if(r.direct&&e.shot)return this.free(t,e,r);this.wall=null}if(!n)return super.strikeBall(t,e);if(!n.cross){super.strikeBall(t,e),s.free=.12,n.loft&&this.fly(n.q,!1),s.landed=!1;return}s.owner=null,s.last=t,t.cool=.35,s.free=.2,s.shot=null,s.y=lt,s.landed=!1;let o=(1-.7*fe(0,this.might(t).pass))*(t.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),a=n.x+(this.rand()-.5)*o*1.6,c=n.z+(this.rand()-.5)*o*1.6,l=Ot(a-s.x,c-s.z),A=n.low?l/13:fe(.62,l/10.8);s.curl=n.low?0:-Pe(s.x)*2.2*(l/9),s.vx=(a-s.x)/A-s.curl*A/2,s.vz=(c-s.z)/A,s.vy=n.low?.6:(1.66-lt)/A+Dn*A/2,this.fly(n.q,n.low),this.reads(),this.say("cross",{p:t.id,low:n.low})}move(t,e){let n=t.act,s=this.set,r=t.x,o=t.z;if(n&&n.type==="fall"){let f=ao(-e*3.2);t.vx*=f,t.vz*=f,t.x=be(t.x+t.vx*e,-yt+.32,yt-.32),t.z=be(t.z+t.vz*e,-G+.32,G-.32),t.v=0,t.lean*=.9;return}if(n&&n.type==="hop"){t.vx=t.vz=t.v=0;return}if(s&&s.p===t&&!(n&&n.type==="strike")){t.vx=t.vz=0,t.v=0,t.x=s.px,t.z=s.pz,(!n||n.wait)&&(t.yaw+=cn(t.yaw,s.face)*(1-ao(-e*10))),t.lean*=.9;return}if(this.phase==="dead"&&this.next&&this.next.p&&this.next.direct&&!n)t.mx=t.mz=0;else if(this.phase==="dead"&&this.next&&this.next.p&&!n){let f=this.next;if(f.p===t){let d=f.px-t.x,g=f.pz-t.z,p=Ot(d,g),m=Qn(6.6,p*4+.4),w=1-ao(-e*9);t.vx+=(d/(p||1)*m-t.vx)*w,t.vz+=(g/(p||1)*m-t.vz)*w,t.x+=t.vx*e,t.z+=t.vz*e,t.v=Ot(t.vx,t.vz),t.yaw+=cn(t.yaw,t.v>.8?Ln(t.vx,t.vz):f.face)*(1-ao(-e*11));return}if(!t.gk&&f.kind!=="corner")this.shape(t,t.team!==f.team);else if(t.gk){let d=this.dir(t),g=-t.x,p=-d*(G-1.2)-t.z,m=Ot(g,p);t.top=3,t.mx=m>.2?g/m:0,t.mz=m>.2?p/m:0}}if(!n||!(n.first||n.type==="claim")){if(super.move(t,e),re(r)>yt-.32&&(t.x=Pe(r)*fe(yt-.32,re(r)-3*e)),re(o)>G-.32&&(t.z=Pe(o)*fe(G-.32,re(o)-3*e)),s&&t.team!==s.team){let f=t.x-s.x,d=t.z-s.z,g=Ot(f,d)||1,p=2.4-g;if(p>0){let m=Qn(p,4*e);t.x=be(t.x+f/g*m,-yt+.32,yt-.32),t.z=be(t.z+d/g*m,-G+.32,G-.32)}}return}let a=n.t<n.C&&!n.hit,c=t.vx,l=t.vz,A,u;if(a){let f=fe(.035,n.C-n.t);A=(n.px-t.x)/f,u=(n.pz-t.z)/f;let d=Ot(A,u),g=6.4;d>g&&(A*=g/d,u*=g/d)}else{let f=n.type==="claim"?.2:1.1;A=Ei(n.face)*f,u=zs(n.face)*f}let h=1-ao(-e*(a?26:6));t.vx+=(A-t.vx)*h,t.vz+=(u-t.vz)*h,t.x=be(t.x+t.vx*e,-yt+.32,yt-.32),t.z=be(t.z+t.vz*e,-G+.32,G-.32),t.v=Ot(t.vx,t.vz),t.lean*=ao(-e*6)}contest(t){if(this.set)return;{let a=this.ball.owner;if(a&&!a.gk&&!(a.safe>0))for(let c of this.p)c.team!==a.team&&this.has(c,"lock")&&Ot(c.x-a.x,c.z-a.z)<.8&&!this.busy(c)&&(c.near+=t*.9)}let e=this.ball,n=e.owner,s=e.y,r=e.shot;if(super.contest(t),r&&!e.shot&&!e.owner)for(let a of this.p)a.blocked===r&&(e.last=a);let o=e.owner;if(!(!o||o===n)&&(s>.45&&!o.gk&&(e.drop={y:s,v:0}),e.air=!1,o===this.p[this.ctl]&&!this.auto&&this.want)){let a=this.want.kind;this.want=null;let[c,l]=this.stick||[0,0];if(a==="pass")this.pass(o,c,l,"low");else{let A=this.p[ie+ie-1],u=re(c)>.35?Pe(c):-Pe(A.x-o.x*.25)||1;this.shoot(o,u*1.75,.35+this.rand()*.7,.8)}}}moveBall(t){let e=this.ball,n=this.set,s=e.shot,r=s&&s.met;if(n&&e.owner===n.p&&!(n.p.act&&n.p.act.type==="strike")){let a=n.p.act;if(e.px=e.x,e.py=e.y,e.pz=e.z,a&&a.type==="throwin"){let[c,l]=this.fwd(n.p);e.x=n.p.x+c*a.h[1],e.z=n.p.z+l*a.h[1],e.y=a.h[0]+.05}else e.x=n.x,e.z=n.z,e.y=lt;e.vx=e.vy=e.vz=0;return}if(e.owner||(e.drop=null),super.moveBall(t),s&&!r&&s.met&&!e.owner&&re(e.x)>1.1&&this.rand()<.5){let a=Pe(s.goal),c=Pe(e.x);e.vx=c*st(6,8.5,this.rand()),e.vz=a*st(1.2,2.4,this.rand()),e.vy=st(1.2,2.6,this.rand())}let o=e.drop;o&&(o.v-=Dn*t,o.y+=o.v*t,o.y<=lt?e.drop=null:e.y=o.y)}sub(t){let e=this.ball;{let o=Ot(e.vx,e.vy,e.vz);if(!(o<48)){let a=o>0&&o<1e9?48/o:0;e.vx=e.vx*a||0,e.vy=e.vy*a||0,e.vz=e.vz*a||0}}if(this.inNet||this.cage)return super.sub(t);e.dip&&e.shot?e.vy-=e.dip*t:e.dip=0,e.vy-=Dn*t,e.curl&&(e.vx+=e.curl*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let n=re(e.z),s=re(e.x),r=Pe(e.z);if(this.wall&&e.shot)for(let o of this.wall.men){let a=o.hop||0;if(Ot(e.x-o.x,e.z-o.z)<.34&&e.y<1.58+a&&e.y>a-.06){e.vx=e.vx*-.2+(this.rand()-.5)*4,e.vz*=-.28,e.vy=st(1,3,this.rand()),e.curl=0,e.dip=0,e.shot=null,e.last=o,e.free=.1,this.wall=null,this.say("block",{wall:!0});break}}if(e.y<lt&&(e.y=lt,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=lt+.01){let o=Ot(e.vx,e.vz),a=fe(0,o-(this.phase==="dead"?3.2:2)*t)/(o||1);e.vx*=a,e.vz*=a}if(e.mouth){if(n<G-lt){e.mouth=!1;return}s>ne-lt&&(e.x=Pe(e.x)*(ne-lt),e.vx*=-.4),e.y>le-lt&&(e.y=le-lt,e.vy*=-.3),n>G+lt&&(e.mouth=!1,this.phase==="play"?this.goal(r>0?0:1):(e.z=r*(G-lt),e.vz*=-.5));return}if(n>G-lt&&n<G+lt&&e.vz*r>0){let o=re(s-ne)<lt+.05&&e.y<le+lt,a=re(e.y-le)<lt+.05&&s<ne;if(o||a){let c=Ot(e.vx,e.vy,e.vz);o?(e.vx=(s>ne?1:-1)*Pe(e.x)*fe(1.5,c*.4),e.vz=-r*re(e.vz)*.6):(e.vy=(e.y>le?1:-1)*fe(1.5,c*.35),e.vz=-r*re(e.vz)*.55),e.z=r*(G-lt),e.curl=0,e.shot=null,this.say("post",{v:c});return}if(s<ne&&e.y<le){e.mouth=!0;return}}n>G&&n<G+l2+lt&&s<ne+lt&&e.y<le+lt&&(e.y>le-.35?(e.y=le+lt,e.vy=re(e.vy)*.2,e.vz+=r*.6*t*20):s>ne-.25&&(e.x=Pe(e.x)*(ne+lt),e.vx=Pe(e.x)*re(e.vx)*.3)),n>G+lt?this.leave(!0):s>yt+lt&&this.leave(!1),re(e.x)>yt+Ju-lt&&(e.x=Pe(e.x)*(yt+Ju-lt),re(e.vx)>2&&this.say(e.y<1.05?"wall":"fence",{v:Ot(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vx*=-.4,e.vz*=.7),re(e.z)>G+Zu-lt&&(e.z=Pe(e.z)*(G+Zu-lt),re(e.vz)>2&&this.say(e.y<1.05?"wall":"fence",{v:Ot(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vz*=-.4,e.vx*=.7)}};var pl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ls=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},c2=new Wo(-1,1,1,-1,0,1),Kp=class extends Fe{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}},A2=new Kp,lo=class{constructor(t){this._mesh=new Ee(A2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,c2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ju=class extends ls{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mr.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new lo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nA=class extends ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$u=class extends ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var tf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ft);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ju(pl),this.copyPass.material.blending=xr,this.timer=new Cc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nA!==void 0&&(o instanceof nA?n=!0:o instanceof $u&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ef=class extends ls{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Mt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Nv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ml=class i extends ls{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ft(t.x,t.y):new Ft(256,256),this.clearColor=new Mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let u=new fn(r,o,{type:Pn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+A,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new fn(r,o,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Nv;this.highPassUniforms=Mr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new Ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mr.clone(pl.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,premultipliedAlpha:!0,blending:yr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Mt,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new lo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ft(.5,.5)},direction:{value:new Ft(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ml.BlurDirectionX=new Ft(1,0);ml.BlurDirectionY=new Ft(0,1);var iA={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nf=class extends ls{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mr.clone(iA.uniforms),this.material=new il({name:iA.name,uniforms:this.uniforms,vertexShader:iA.vertexShader,fragmentShader:iA.fragmentShader}),this._fsQuad=new lo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Dc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ov={mid:[0,7800],low:[15600,2994],head:[21588,4497],headS:[30584,780],hair_short:[32144,5100],hair_side:[42344,5100],hair_mop:[52544,5100],hair_tail:[62744,5100],hair_curly:[72944,5100],hair_flat:[83144,5100],hair_puffs:[93344,5100]};var Wn={},Br=null,Qe=Tr.heads,Gv=Object.keys(Qe.pos);function Hv(i){for(let[o,a]of Object.entries(Tr.meshes)){let c=new Fe,l=new Int16Array(i,a.pos,a.n*3),A=new Float32Array(a.n*3);for(let u=0;u<A.length;u++)A[u]=l[u]/2e4;if(c.setAttribute("position",new he(A,3)),c.setAttribute("normal",new Kr(new Oo(new Int8Array(i,a.nrm,a.n*4),4),3,0,!0)),c.setAttribute("za",new he(new Uint8Array(i,a.za,a.n*2),2)),a.one||(c.setAttribute("skinIndex",new he(new Uint8Array(i,a.si,a.n*4),4)),c.setAttribute("skinWeight",new he(new Uint8Array(i,a.sw,a.n*4),4,!0))),a.one){let u=new Uint8Array(a.n*4),h=new Uint8Array(a.n*4);for(let p=0;p<a.n;p++)u[p*4]=a.one,h[p*4]=255;c.setAttribute("skinIndex",new he(u,4)),c.setAttribute("skinWeight",new he(h,4,!0)),c.setAttribute("can",new he(new Int16Array(i,a.can,a.n*3),3));let f=new Uint16Array(i,a.idx,a.t*3),d=f.length-a.dbl,g=new Uint16Array(f.length+d);g.set(f);for(let p=0;p<d;p+=3)g[f.length+p]=f[a.dbl+p],g[f.length+p+1]=f[a.dbl+p+2],g[f.length+p+2]=f[a.dbl+p+1];c.setIndex(new he(g,1))}else c.setIndex(new he(new Uint16Array(i,a.idx,a.t*3),1));c.boundingSphere=new Gi(new U(0,.8,0),2.2),Wn[o]=c}let t=Qe.n,e=(o,a,c,l)=>new he(new o(i,a,t*c),c,l),n={za:e(Uint8Array,Qe.za,2),skinIndex:e(Uint8Array,Qe.si,4),skinWeight:e(Uint8Array,Qe.sw,4,!0),can:e(Int16Array,Qe.can,3),dS:e(Int16Array,Qe.dS,3),dB:e(Int16Array,Qe.dB,3),nS:e(Int8Array,Qe.nS,4,!0)},s=[new he(new Uint16Array(i,Qe.idx,Qe.t*3),1),new he(new Uint16Array(i,Qe.lo,Qe.tl*3),1)];for(let o of Gv){let a=new Int16Array(i,Qe.pos[o],t*3),c=new Float32Array(t*3);for(let u=0;u<c.length;u++)c[u]=a[u]/2e4;let l=new he(c,3),A=e(Int8Array,Qe.nrm[o],4,!0);s.forEach((u,h)=>{let f=new Fe;f.setAttribute("position",l),f.setAttribute("normal",A);for(let d in n)f.setAttribute(d,n[d]);f.setIndex(u),f.boundingSphere=new Gi(new U(0,.8,0),2.2),Wn["head_"+o+(h?"_lo":"")]=f})}Br=new Zn,Br.flipY=!1,Br.generateMipmaps=!0,Br.minFilter=Ds,Br.anisotropy=4;let r=new Image;r.onload=()=>{Br.image=r,Br.needsUpdate=!0},r.src=URL.createObjectURL(new Blob([new Uint8Array(i,Qe.mask[0],Qe.mask[1])],{type:"image/webp"})),Br.userData.ready=r.decode().catch(()=>{})}var Wi=null;function Vv(i,t){Wi={};let e=s=>new he(new Uint16Array(i,t[s][0],t[s][1]),1),n=(s,r)=>{let o=new Fe;for(let a in s.attributes)o.setAttribute(a,s.attributes[a]);return o.setIndex(e(r)),o.boundingSphere=s.boundingSphere,o};Wi.body=n(Wn.mid,"mid"),Wi.low=n(Wn.low,"low");for(let s of Gv)Wi["head_"+s]=n(Wn["head_"+s],"head"),Wi["head_"+s+"_lo"]=n(Wn["head_"+s],"headS");for(let s in t)s.startsWith("hair_")&&(Wi[s]=n(Wn[s],s))}var Qv=i=>Wn[i];var u2={};function f2(i){if(Wn["head_"+i])return i;let[t,e]=i.split("+"),[n,s]=e.split("*"),r=+s||.5;if(!Qe.pos[t]||!Qe.pos[n])return t;let o=(h,f,d,g)=>{let p=new g(h.length);for(let m=0;m<p.length;m++)p[m]=h[m]+(f[m]-h[m])*d;return p},a=Wn["head_"+t].attributes,c=Wn["head_"+n].attributes,l=new he(o(a.position.array,c.position.array,r,Float32Array),3),A=new he(o(a.normal.array,c.normal.array,r,Int8Array),4,!0),u=(h,f,d)=>{if(!h||!h[d])return;let g=new Fe;for(let p in h[d].attributes)g.setAttribute(p,h[d].attributes[p]);g.setAttribute("position",l),g.setAttribute("normal",A),g.setIndex(h[d].index),g.boundingSphere=h[d].boundingSphere,h[f]=g};for(let h of["","_lo"])u(Wn,"head_"+i+h,"head_"+t+h),u(Wi,"head_"+i+h,"head_"+t+h);return u2[i]=1,Qe.fit[i]={s:o(Qe.fit[t].s,Qe.fit[n].s,r,Array),o:o(Qe.fit[t].o,Qe.fit[n].o,r,Array)},i}var Jp=i=>i.head&&i.head.includes("+")?f2(i.head):i.head&&Qe.pos[i.head]?i.head:(()=>{let t=new Mt(i.skin),e=t.r*.3+t.g*.6+t.b*.1;return i.girl?e<.2?"zuri":e<.48?"lina":"ruby":(e<.2?"kofi":e<.4?"lian":"kian").replace("lian","kian")})(),d2="attribute vec3 can,dS,dB; attribute vec4 nS; uniform float blink,smile; uniform vec3 hairS,hairO; varying vec3 vCan; attribute vec2 za; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",p2=`uniform float curl; varying vec3 vCan; uniform sampler2D mask; uniform float freck; varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;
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
 return c; }`;function m2(i){let t={cSkin:{value:new Mt(i.skin)},cA:{value:new Mt(i.a)},cB:{value:new Mt(i.b)},cShorts:{value:new Mt(i.shorts)},cSock:{value:new Mt(i.socks)},cBoot:{value:new Mt(i.boots)},cSole:{value:new Mt(i.sole||"#f4f7fb")},cHair:{value:new Mt(i.hairColor)},cIris:{value:new Mt(i.iris||"#5b3a1e")},mask:{value:Br},freck:{value:i.freckles?1:0},curl:{value:/curly|flat|puffs/.test(i.hair)?1:0},hairS:{value:new U(...Qe.fit[Jp(i)].s)},hairO:{value:new U(...Qe.fit[Jp(i)].o)},cBand:{value:new Mt(i.band||"#ffffff")},kit:{value:i.kit},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ft},girl:{value:i.girl?1:0},cGlove:{value:new Mt(i.gloves||"#ffffff")},gloved:{value:i.gloves?1:0},sleeves:{value:i.sleeves?1:0},rimC:{value:new Mt("#9cc8ff")},rimP:{value:.55},glow:{value:0}},e=new Ys({roughness:.6,metalness:0,envMapIntensity:.9});return e.userData.u=t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+d2).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position; vRestN=normal; vZA=vec2(za.x,za.y/255.); vCan=can/8000.; if(za.x>9.5&&za.x<12.5||abs(za.x-7.)<.5)transformed+=(smile*dS+blink*dB)/400000.; if(abs(za.x-8.5)<.75&&za.x<9.5||za.x>12.5)transformed=transformed*hairS+hairO;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 if(za.x>9.5&&za.x<12.5)objectNormal=normalize(objectNormal+smile*.55*nS.xyz);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+p2).replace("#include <color_fragment>","if(vZA.x>10.5&&vZA.x<11.5){ float u=vCan.x*mix(17.,24.,girl)+.35*vCan.y*(vCan.x-.35)*8.; if(abs(fract(u)-.5)*2.>1.-clamp(vCan.y,0.,1.)*.98||vCan.y>mix(.34,1.05,girl))discard; } if(vZA.x>12.5){ float kd=floor(vCan.z*.5+.001), q=vCan.z-2.*kd, u=vCan.x*mix(9.,6.,kd)+q*23.; float s=vn(vec2(u,q*7.+vCan.y*.8))*.65+vn(vec2(u*2.7,q*5.))*.35; float e=abs(vCan.x-.5)*2.; if(s<smoothstep(.35,1.02,vCan.y)*.92+smoothstep(.55,1.,e)*.45*vCan.y-.02||vCan.y<.24*(1.-kd)*vn(vec2(u*1.9,q*13.))*(.4+e))discard; } diffuseColor.rgb=paint();").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.45); float isSkin=step(vZA.x,.5)+step(9.5,vZA.x)*step(vZA.x,10.5); reflectedLight.directDiffuse+=isSkin*diffuseColor.rgb*vec3(.12,.03,.015)*aoV; float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.2)*saturate(normal.y*.6+.5); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.35+.65*diffuseColor.rgb+.12);`).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"player4",e}function g2(i){let e=i.tex||1,n=document.createElement("canvas");n.width=512*2*e,n.height=512*e;let s=n.getContext("2d");s.scale(e,e);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(i.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,u]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-A:A,u);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,i.a),A.addColorStop(1,i.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let a=String(i.number),c=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(a,512/2,262),s.fillStyle=c,s.fillText(a,512/2,262),i.name&&(s.font="400 48px Lilita One, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(a,512/2,235),s.fillStyle=c,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new gr(n);return r.colorSpace=Kn,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var gl=class{constructor(t){this.look=t;let e=this.mat=m2({...t,kit:g2(t)});this.bones=Vu(),this.group=new Ni,this.tilt=new Ni,this.group.add(this.tilt),this.skel=new vc(this.bones,Cv());for(let r of this.bones)this.tilt.add(r);let n=(r,o,a)=>{let c=new gc(Wn[r],o);return c.bind(this.skel,new Xt),c.frustumCulled=!1,c.castShadow=a,c.receiveShadow=!a,this.tilt.add(c),c};this.body=n("body",e,!1),this.hn="head_"+Jp(t),this.head=n(this.hn,e,!1),t.hair&&t.hair!=="none"&&(this.hair=n("hair_"+t.hair,e,!1)),t.band&&n("band",e,!1);let s=new Cn({colorWrite:!1,depthWrite:!1});if(this.shadow=n("low",s,!0),this.headS=n(this.hn+"_lo",s,!0),this.headS.receiveShadow=!1,this.shadow.receiveShadow=!1,t.hair&&t.hair!=="none"){let r=this.hairS=n("hair_"+t.hair,s,!0);r.receiveShadow=!1}this.pose=pi(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3}detail(t){if(Wi&&t===0){this.body.geometry=Wi.body,this.head.geometry=Wi[this.hn],this.shadow.geometry=Wi.low,this.headS.geometry=Wi[this.hn+"_lo"],this.hair&&(this.hair.geometry=Wi["hair_"+this.look.hair],this.hairS.visible=!1);return}Wi&&(this.shadow.geometry=Wn.low,this.headS.geometry=Wn[this.hn+"_lo"],this.hair&&(this.hair.geometry=Wn["hair_"+this.look.hair],this.hairS.visible=!0)),this.body.geometry=Wn[t?"body":"mid"],this.head.geometry=Wn[this.hn+(t?"":"_lo")]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[M.ry],this.tilt.rotation.set(t[M.rpitch],0,t[M.rroll]),Qu(this.bones,t)}face(t,e){this.nextBlink-=e;let n=this.mat.userData.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};function Ci(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Fe;c.morphTargetsRelative=a;let l=0;for(let A=0;A<i.length;++A){let u=i[A],h=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,A),l+=d}}if(e){let A=0,u=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+A);A+=i[h].attributes.position.count}c.setIndex(u)}for(let A in r){let u=Wv(r[A]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;c.setAttribute(A,u)}for(let A in o){let u=o[A][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[A]=[];for(let h=0;h<u;++h){let f=[];for(let g=0;g<o[A].length;++g)f.push(o[A][g][h]);let d=Wv(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;c.morphAttributes[A].push(d)}}}return c}function Wv(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let A=i[l];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new he(o,e,n),c=0;for(let l=0;l<i.length;++l){let A=i[l];if(A.isInterleavedBufferAttribute){let u=c/e;for(let h=0,f=A.count;h<f;h++)for(let d=0;d<e;d++){let g=A.getComponent(h,d);a.setComponent(h+u,d,g)}}else o.set(A.array,c);c+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var ia=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new gr(s);return n&&(r.colorSpace=Kn),r.anisotropy=8,r};function sA(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var v2="Lilita One, Arial Black, sans-serif";var x2=()=>ia(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function Xv(i,t){return ia(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let c=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,c+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+v2,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+c/2,s/2+4,c-30),r+=c}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var Yv="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function y2(i){let t=Qv("crowd"),e=t.attributes.position.count,n=Vu();Qu(n,i);for(let d of n)d.updateMatrix();let s=Tr.names.map(d=>new U(...Tr.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),c=new U,l=new U,A=new U,u=new U,h=new U;for(let d=0;d<e;d++){c.fromBufferAttribute(t.attributes.position,d),u.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),h.set(0,0,0);for(let g=0;g<4;g++){let p=t.attributes.skinWeight.getComponent(d,g);if(!p)continue;let m=t.attributes.skinIndex.getComponent(d,g);l.copy(c).sub(s[m]).applyMatrix4(n[m].matrix),A.addScaledVector(l,p),l.copy(u).applyQuaternion(n[m].quaternion),h.addScaledVector(l,p)}A.toArray(r,d*3),h.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let f=new Fe;return f.setAttribute("position",new he(r,3)),f.setAttribute("normal",new he(o,3)),f.setAttribute("zone",new he(a,1)),f.setIndex(t.index),f}function qv(i,t,e){let n=sA(3),s=new Ni,r=e?e.slice():[];if(!e){let h=(f,d)=>{for(let g=0;g<f;g++)n()<.9&&r.push(d(g))};for(let f=0;f<3;f++)for(let d of[-1,1])h(26,g=>[d*(yt+1.5+f*.95),.35+f*.5,-G+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let f=0;f<3;f++)h(18,d=>[-yt+.5+d*.93+(n()-.5)*.3,.35+f*.5,G+2.6+f*.95,Math.PI])}for(let h=r.length-1;h>0;h--){let f=n()*(h+1)|0;[r[h],r[f]]=[r[f],r[h]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(h=>{let f=pi();return f[M.py]=-.02,h===0&&(f[M.AL]=f[M.AR]=2.7,f[M.AL+1]=f[M.AR+1]=.35,f[M.AL+3]=f[M.AR+3]=.4),h===1&&(f[M.AL]=f[M.AR]=1,f[M.AL+3]=f[M.AR+3]=1.2,f[M.AL+2]=f[M.AR+2]=.7),h===2&&(f[M.AL]=.2,f[M.AR]=2.6,f[M.AR+1]=.3,f[M.AR+3]=.5,f[M.AL+3]=1),y2(f)}),a=new Qo;a.onBeforeCompile=h=>{h.uniforms.uT=i.time,h.uniforms.uH=i.hype,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let c=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],l=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],u=new Mt;for(let h=0;h<3;h++){let f=r.filter((w,x)=>x%3===h),d=new Vo(o[h],a,f.length),g=[new Float32Array(f.length*3),new Float32Array(f.length*3),new Float32Array(f.length*3)],p=new Float32Array(f.length),m=new dn;f.forEach((w,x)=>{m.position.set(w[0],w[1],w[2]),m.rotation.y=w[3]+(n()-.5)*.6,m.scale.setScalar(.92+n()*.2),m.updateMatrix(),d.setMatrixAt(x,m.matrix),u.set(c[n()*c.length|0]).toArray(g[0],x*3),u.set(l[n()*l.length|0]).toArray(g[1],x*3),u.set(A[n()*A.length|0]).toArray(g[2],x*3),p[x]=n()}),d.geometry.setAttribute("iA",new Hi(g[0],3)),d.geometry.setAttribute("iB",new Hi(g[1],3)),d.geometry.setAttribute("iC",new Hi(g[2],3)),d.geometry.setAttribute("iP",new Hi(p,1)),d.frustumCulled=!1,s.add(d)}return s}function Kv(i,t){let e=r=>new Ys(r),n=[],s=x2();s.wrapS=s.wrapT=Yr;for(let r of[1,-1]){let o=[];for(let d of[-ne,ne]){let g=new is(.06,.06,le,14);g.translate(d,le/2,0),o.push(g);let p=new is(.03,.03,Ti,8);p.rotateX(Math.PI/2),p.translate(d,.03,r*Ti/2),o.push(p);let m=new is(.03,.03,le,8);m.translate(d,le/2,r*Ti),o.push(m)}let a=new is(.06,.06,ne*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,le,0),o.push(a);let c=t(Ci(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*G;let l={hit:{value:new U(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,p,m)=>{let w=new jn(d,g,Math.ceil(d*6),Math.ceil(g*6)),x=w.attributes.uv;for(let y=0;y<x.count;y++)x.setXY(y,x.getX(y)*d/.13,x.getY(y)*g/.13);return w},u=Ci([A(ne*2,le).translate(0,le/2,r*Ti),A(Ti,le).rotateY(Math.PI/2).translate(ne,le/2,r*Ti/2),A(Ti,le).rotateY(Math.PI/2).translate(-ne,le/2,r*Ti/2),A(ne*2,Ti).rotateX(Math.PI/2).translate(0,le,r*Ti/2)]),h=new Cn({map:s,transparent:!0,side:Hn,opacity:.72,depthWrite:!1});h.onBeforeCompile=d=>{Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let f=new Ee(u,h);f.position.z=r*G,f.renderOrder=4,i.add(f),n.push({k:r,u:l})}return n}function Jv(i){let t=(1+Math.sqrt(5))/2,e=new Ys({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new Ee(new Xs(i,32,22),e);return n.castShadow=!0,n}function Zv(){let t=new Fe,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let u=0;u<25;u++)s.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);t.setIndex(s),t.setAttribute("position",new he(e,3)),t.setAttribute("al",new he(n,1)),t.setAttribute("sd",new he(new Float32Array(52).map((u,h)=>h%2?1:-1),1));let r=new qe({transparent:!0,depthWrite:!1,side:Hn,blending:yr,uniforms:{c:{value:new Mt("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new Ee(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],c=new U,l=new U,A=new U;return o.push=(u,h,f,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-u,a[0][1]-h,a[0][2]-f)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([u,h,f,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=u=>{for(let h=0;h<26;h++){let f=a[Math.min(h,a.length-1)]||[0,-9,0,0],d=a[Math.min(h+1,a.length-1)]||f;c.set(f[0]-d[0],f[1]-d[1],f[2]-d[2]),A.set(f[0],f[1],f[2]).sub(u.position),A.cross(c),A.lengthSq()>1e-7&&c.lengthSq()>1e-5?(A.normalize(),h&&A.dot(l)<0&&A.negate(),l.copy(A)):h||l.set(1,0,0);let g=1-h/25,p=.115*Math.pow(g,.7);e.set([f[0]+l.x*p,f[1]+l.y*p,f[2]+l.z*p,f[0]-l.x*p,f[1]-l.y*p,f[2]-l.z*p],h*6),n[h*2]=n[h*2+1]=h<a.length?f[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function jv(i=420){let t=new Ec,e=new jn(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new Hi(n,3)),t.setAttribute("iC",new Hi(s,4)),t.setAttribute("iS",new Hi(r,3));let c=new qe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new Ee(t,c);l.frustumCulled=!1,l.renderOrder=6;let A=new Mt;return l.emit=(u,h,f,d,g)=>{for(let p=0;p<d;p++){let m=o[a];Object.assign(m,{x:u,y:h,z:f,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(p)),m.L=m.l,A.set(m.c),m.cr=A.r,m.cg=A.g,m.cb=A.b,a=(a+1)%i}},l.update=u=>{for(let h=0;h<i;h++){let f=o[h];if(f.l<=0){s[h*4+3]=0;continue}f.l-=u;let d=Math.exp(-u*f.d);f.vx*=d,f.vz*=d,f.vy=f.vy*d-f.g*u,f.x+=f.vx*u,f.y=Math.max(.02,f.y+f.vy*u),f.z+=f.vz*u,f.r+=f.w*u,n[h*3]=f.x,n[h*3+1]=f.y,n[h*3+2]=f.z,s[h*4]=f.cr,s[h*4+1]=f.cg,s[h*4+2]=f.cb,s[h*4+3]=Math.min(1,f.l/f.L*2)*(f.a||1),r[h*3]=f.s*(f.grow?1+f.grow*(1-f.l/f.L):1),r[h*3+1]=f.r,r[h*3+2]=f.q}for(let h of["iP","iC","iS"])t.attributes[h].needsUpdate=!0},t.instanceCount=i,l}var sa={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR"],bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085]},meshes:{crowd:{n:322,t:617,pos:0,nrm:1932,za:3220,si:3864,sw:5152,idx:6440},body:{n:16018,t:31918,pos:10144,nrm:106252,za:170324,si:202360,sw:266432,idx:330504},mid:{n:3240,t:6382,pos:522012,nrm:541452,za:554412,si:560892,sw:573852,idx:586812},low:{n:1226,t:2380,pos:625104,nrm:632460,za:637364,si:639816,sw:644720,idx:649624},hair_short:{n:7077,t:8340,pos:663904,nrm:706368,za:734676,one:4,dbl:5100,idx:748832,can:798872},hair_side:{n:7017,t:8276,pos:841336,nrm:883440,za:911508,one:4,dbl:5100,idx:925544,can:975200},hair_mop:{n:7602,t:8900,pos:1017304,nrm:1062916,za:1093324,one:4,dbl:5100,idx:1108528,can:1161928},hair_tail:{n:10290,t:12372,pos:1207540,nrm:1269280,za:1310440,one:4,dbl:5100,idx:1331020,can:1405252},hair_curly:{n:7407,t:8692,pos:1466992,nrm:1511436,za:1541064,one:4,dbl:5100,idx:1555880,can:1608032},hair_flat:{n:6297,t:7508,pos:1652476,nrm:1690260,za:1715448,one:4,dbl:5100,idx:1728044,can:1773092},hair_puffs:{n:11652,t:13220,pos:1810876,nrm:1880788,za:1927396,one:4,dbl:5100,idx:1950700,can:2030020},band:{n:800,t:1600,pos:2099932,nrm:2104732,za:2107932,si:2109532,sw:2112732,idx:2115932}},heads:{n:5490,t:10676,tl:4171,idx:2125532,lo:2189588,can:2214616,za:2247556,sw:2258536,si:2280496,dS:2302456,dB:2335396,nS:2368336,pos:{kian:2390296,zuri:2445196,mika:2500096,ruby:2554996,kofi:2609896,lina:2664796,max:2719696},nrm:{kian:2423236,zuri:2478136,mika:2533036,ruby:2587936,kofi:2642836,lina:2697736,max:2752636},fit:{kian:{s:[.9426,.9383,1.1395],o:[0,.0863,-8e-4]},zuri:{s:[.9319,.9259,1.0783],o:[0,.1037,.0066]},mika:{s:[.8653,.8262,1.0922],o:[0,.2433,-.004]},ruby:{s:[.9139,.9114,1.0762],o:[0,.124,.0086]},kofi:{s:[.9244,.9292,1.152],o:[0,.0992,-.0042]},lina:{s:[.9112,.9041,1.0368],o:[0,.1343,.0073]},max:{s:[.9519,.9306,1.2268],o:[0,.0972,-.0116]}},mask:[2774596,17970]}};var Xi=U,Ao=ln,b2=Oi,ye={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},vl=.085,$v=sa.names,co=$v.map(i=>new Xi(...sa.bones[i])),Pi=i=>$v.indexOf(i),bB=new Xi(1,0,0),_B=new Xi(0,1,0),MB=new Xi(0,0,1),SB=35*Math.PI/180,TB={th:co[Pi("thighL")].distanceTo(co[Pi("shinL")]),sh:co[Pi("shinL")].distanceTo(co[Pi("footL")]),ua:co[Pi("armL")].distanceTo(co[Pi("foreL")]),fa:co[Pi("foreL")].distanceTo(co[Pi("handL")])},EB=new Xi,CB=new Xi,PB=new Xi,BB=new Xi,RB=new Xi,IB=new Ao,DB=new Ao,LB=new Ao,FB=new b2,zB=new Xt;var ra=()=>{let i=new Float32Array(ye.N);return i[ye.L]=.095,i[ye.R]=-.095,i[ye.L+1]=i[ye.R+1]=vl,i};var kB=new Ao,UB=new Ao,NB=new Ao,OB=new Ao,GB=new Xi,HB=new Xi,VB=new Xi,QB=new Ao,WB=new Xi,XB=new Xi;var YB={L:Pi("thighL"),R:Pi("thighR"),AL:Pi("armL"),AR:Pi("armR")},qB=Pi("head"),KB=Pi("handL"),JB=Pi("handR");var{sin:$B,cos:tR,abs:eR,min:_2,max:M2,PI:tx,exp:nR,sign:iR,hypot:sR,atan2:rR}=Math,oR=tx*2,mi=i=>_2(1,M2(0,i)),Ht=(i,t,e)=>(e=mi((e-i)/(t-i)),e*e*(3-2*e)),Be=(i,t,e)=>i+(t-i)*e,aR=tx/180;var ex=(i,t,e,n)=>{for(let s=0;s<ye.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var nx={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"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"}};var{sin:ox,cos:T2,max:jp,min:E2,PI:ax}=Math,Zp=ax/180,$p={};for(let[i,t]of Object.entries(nx)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);$p[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var ix=44,C2={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function sf(i,t,e,n){let s=jp(0,E2(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*ix,c=a+ix,l=t.d,A=h=>(l[a+h]+(l[c+h]-l[a+h])*o)/4e3,u=n>0;for(let h=0;h<41;h++)i[h]=0;for(let h=0;h<11;h++)i[h]=A(h);for(let h=0;h<7;h++)i[(u?ye.L:ye.R)+h]=A(11+h),i[(u?ye.R:ye.L)+h]=A(18+h);for(let h=0;h<4;h++)i[(u?ye.AL:ye.AR)+h]=A(25+h),i[(u?ye.AR:ye.AL)+h]=A(29+h);if(!u)for(let h of[ye.px,ye.pyaw,ye.proll,ye.cyaw,ye.croll,ye.hyaw,ye.L,ye.R])i[h]=-i[h];return[A(41)*n,A(42),A(43)*n]}function sx(i,t){let e=ra(),n=sf(e,i,0,t),s=t>0?ye.R:ye.L,r=T2(n[2]),o=ox(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var rx=ra();function lx(i,t,e){let n=sf(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Ht(-.4,-.12,t),r=sf(rx,i.run,t,i.s);ex(e,e,rx,s),n[0]=Be(n[0],r[0]+i.ro[0],s),n[1]=Be(n[1],r[1]+i.ro[1],s),n[2]=Be(n[2],r[2],s)}return n}function cx(i,t){let e=C2[i],n=$p[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&$p[e.run]},r=ra(),o=sf(r,n,0,t),a=t>0?ye.R:ye.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*Zp-r[a+3],yaw:e.yaw*Zp-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*Zp-r[a+5]*.6,knee:e.knee},s.o=sx(n,t),s.run&&(s.ro=sx(s.run,t)),s}function Ax(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?ye.R:ye.L,a=s>0?ye.L:ye.R,c=Ht(-.13,-.015,e)*(1-Ht(.05+(n.hold||0),.34+(n.hold||0),e)),l=Ht(-.075,-.005,e)*(1-Ht(0,.09,e)),A=Ht(-.13,-.015,e)*(1-Ht(.1,.46,e)),u=Ht(.01,.2,e)*(1-Ht(.34,.62,e));t[o+1]+=r.y*l+n.rise*u,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*c,t[o+5]=Be(t[o+5],n.roll*ax/180,c),t[o+6]+=r.knee*Ht(-.16,-.02,e)*(1-Ht(.1,.36,e)),t[o]+=s*n.across*u,t[o+1]=jp(t[o+1],vl*.95+jp(0,ox(t[o+3]))*.105),i.type==="outside"&&(t[ye.cyaw]+=s*.16*u,t[ye.proll]+=0),i.type==="chip"&&(t[ye.cpitch]-=.14*Ht(-.1,.02,e)*(1-Ht(.2,.5,e)),t[o+3]-=.5*Ht(0,.1,e)*(1-Ht(.3,.5,e)))}var{sin:ei,cos:of,abs:tm,min:qi,max:ni,PI:tr,atan2:P2,hypot:gR,sign:nm}=Math,Rr=U,lA=ln,B2=new Rr(1,0,0),ux=new Rr(0,1,0),R2=new Rr(0,0,1),I2=35*tr/180,aA=1.17,Yi=sa.names.map(i=>new Rr(...sa.bones[i])),rA=Object.fromEntries(sa.names.map((i,t)=>[i,t])),xl=vl*aA,af=new Xt,ii=i=>new lA().setFromAxisAngle(B2,i),oa=i=>new lA().setFromAxisAngle(ux,i),er=i=>new lA().setFromAxisAngle(R2,i),de=(i,t,e)=>new Rr(i,t,e);function rf(i,t){let e=i.clone().negate().normalize(),n=new Rr().crossVectors(e,t).normalize(),s=new Rr().crossVectors(n,e);return af.makeBasis(n,e,s),new lA().setFromRotationMatrix(af)}function oA(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),p=s(d);return g*p<=0?0:2*g*p/(g+p)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,c=i[n][1],l=i[n+1][1],A=r(n)*o,u=r(n+1)*o,h=a*a,f=h*a;return c*(2*f-3*h+1)+A*(f-2*h+a)+l*(3*h-2*f)+u*(f-h)}function hx(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),c=(n+s)*.998,l=1;a>c&&(r&&(l=qi(r,a/c)),a=qi(a,c*l)),n*=l,s*=l,o.normalize();let A=(a*a+n*n-s*s)/(2*a),u=Math.sqrt(ni(0,n*n-A*A)),h=e.clone().addScaledVector(o,-e.dot(o));return h.lengthSq()<1e-4&&h.set(0,0,1).addScaledVector(o,-o.z),h.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(h,u),end:i.clone().addScaledVector(o,a),p:h}}function D2(i,t){let e=i.P,n=e.bones;i.keeperSet||(e.set(ra(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,p,m,w)=>{n[g].position.copy(Yi[g]).sub(Yi[p]).applyQuaternion(m).add(n[p].position),n[g].quaternion.copy(w)};n[0].position.copy(t.hip).divideScalar(aA),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let c=n[2].position.clone().add(de(0,.36,0).applyQuaternion(r)),l=t.look.clone().divideScalar(aA).sub(c).normalize(),A=de(0,1,0).applyQuaternion(r).lerp(ux,.35).normalize(),u=new Rr().crossVectors(A,l).normalize(),h=new Rr().crossVectors(l,u);af.makeBasis(u,h,l);let f=new lA().setFromRotationMatrix(af),d=r.angleTo(f);d>1.05&&(f=r.clone().slerp(f,1.05/d)),t.nod&&f.multiply(ii(t.nod)),a(3,2,r,r.clone().slerp(f,.45)),a(4,3,n[3].quaternion,f);for(let g of["L","R"]){let p=g==="L"?1:-1,m=rA["arm"+g],w=t.hands[g],x=Yi[m].clone().sub(Yi[2]).applyQuaternion(r).add(n[2].position),y=w.p.clone().divideScalar(aA),E=y.clone().sub(x).normalize(),T=Ht(.4,.52,y.distanceTo(x));x.addScaledVector(E,.045*T),y.addScaledVector(E,-.055);let v=hx(x,y,w.pole,Yi[rA["fore"+g]].distanceTo(Yi[m]),Yi[rA["hand"+g]].distanceTo(Yi[rA["fore"+g]]),1.07),S=v.p.clone().negate(),F=er(-p*I2);n[m].position.copy(x),n[m].quaternion.copy(rf(v.mid.clone().sub(x),S)).multiply(F),n[m+1].position.copy(v.mid),n[m+1].quaternion.copy(rf(v.end.clone().sub(v.mid),S)).multiply(F),n[m+2].position.copy(v.end),n[m+2].quaternion.copy(n[m+1].quaternion),n[m+2].scale.setScalar(1.26);let P=t.feet[g],R=rA["thigh"+g],N=Yi[R].clone().sub(Yi[0]).applyQuaternion(s).add(n[0].position),O=hx(N,P.p.clone().divideScalar(aA),P.pole,Yi[R].distanceTo(Yi[R+1]),Yi[R+1].distanceTo(Yi[R+2]));O.mid.y<.075&&(O.mid.y=.075),O.end.y<.06&&(O.end.y=.06),n[R].position.copy(N),n[R].quaternion.copy(rf(O.mid.clone().sub(N),O.p)),n[R+1].position.copy(O.mid);let B=rf(O.end.clone().sub(O.mid),O.p);n[R+1].quaternion.copy(B);let Q=P.q.clone().slerp(B.clone().multiply(ii(P.toe??.55)),P.free||0);n[R+2].position.copy(O.end),n[R+2].quaternion.copy(Q),a(R+3,R+2,Q,Q),!P.free&&P.heel>0&&n[R+3].quaternion.multiply(ii(-qi(P.heel,.7)))}}function cf(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=ei(tr*mi(o/.8)),c=Ht(.72,1,o),l=(1-Ht(0,.3,o))*(i.calm??1),A=n*4.4,u=ei(A)*l,h={feet:{},hands:{}},f=.24+.07*c+.05*r,d=.8-.075*c-.1*r+.012*of(A*2)*l;h.hip=de(t+.045*u,d+.075*a,e-.1-.03*c);let g=.42+.1*c+.12*r;h.pq=er(-.035*u).multiply(ii(.34+.08*c+.1*r)),h.cq=er(.03*u).multiply(ii(g)),h.look=s||de(t,1,e+9);for(let[p,m]of[["L",1],["R",-1]]){let w=ni(0,-m*u-.25)*.05*l,x=.16+.18*c+w*5;h.feet[p]={p:de(t+m*(f+0),xl+ei(x)*.115+w+.06*a,e),q:oa(m*.26).multiply(ii(x)),heel:x,pole:de(m*.32,0,1),free:0},h.hands[p]={p:de(t+.03*u+m*(.33+.05*c),.8+.02*ei(A+m)*l-.03*c+.05*a,e+.42),pole:de(m*.75,-.65,-.25)}}return h}var em=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:Be(i.free||0,t.free||0,e),heel:Be(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function L2(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,c=nm(o.x-t)||1,l=s/r,A=ni(0,s-r),u=tm(o.x-t),h=ni(.16,qi(2.35,o.y)),f=c>0?"L":"R",d=c>0?"R":"L",g={feet:{},hands:{}},p=cf({...i,hop:1,crouch:.25}),m=ni(.32,qi(1.62,P2(u-.12,h-.52))),w=.99,x=de(o.x-c*w*ei(m),ni(.24,h-w*of(m)),o.z-.16),y=x.y,E=qi(.42,.1+.17*u),T=.72,v=tm(x.x-p.hip.x)*1.45/r,S=l<=0?0:l<T?1.0069*l*l:.522+1.707*(l-T),F=qi(.6,v*.17),P=Be(p.hip.x,x.x,qi(1,S))+c*F*(1-Math.exp(-A/.17)),R=p.hip.y,N=.185,O=l<1?oA([[0,R],[.3,qi(R,.66)-.03*(1-y)],[T,Be(.58,y,.6)],[1,y]],l):0,B=l<1?0:(y-Be(.58,y,.6))/(r*.28)*.16,Q=y+B*A-4.9*A*A,J=(B+Math.sqrt(ni(0,B*B+19.6*ni(0,y-N))))/9.8;l>=1&&(O=A<J?ni(N,Q):N+.035*ei(tr*mi((A-J)/.22))*mi(y-.2)),g.hip=de(P,O,Be(p.hip.z,x.z,Ht(.05,1,l))+.05*Ht(0,.4,A));let q=Ht(0,J+.05,A),rt=Ht(J+.05,J+.55,A),D=1.5,H=m+(D-m)*q,K=oA([[0,0],[.18,.09],[.42,.36],[T,.73],[1,1]],l),ot=oA([[0,0],[.18,.2],[.42,.54],[T,.86],[1,1.03]],l),Ct=c*(.42*Ht(.05,.5,l)*(1-.45*Ht(.6,1,l))+.3*q),Z=ei(tr*mi(l))*0;g.pq=er(-c*(l<1?m*K:Be(m,D+.03,q))).multiply(oa(Ct*.8)).multiply(ii(Be(.42,.1,Ht(.25,.9,l))+.1*q+.1*rt)),g.cq=er(-c*(l<1?m*ot:Be(m*1.03,D-.1,q)-.16*rt)).multiply(oa(Ct)).multiply(ii(Be(.52,-.04,Ht(.25,.95,l))+.12*q+.16*rt));let at=(Tn,...k)=>de(...k).applyQuaternion(Tn).add(g.hip),ut=(Tn,...k)=>de(...k).applyQuaternion(Tn),Bt=t+c*Be(.31,.31+E,Ht(0,.24,l)),_t=oA([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Zt=ei(tr*mi(l/.24))*.05,Ge={p:de(Bt+c*ei(_t)*.03,xl+ei(qi(_t,1.3))*.135+Zt,e+.04*Ht(0,.3,l)+(1-of(_t))*.1),q:oa(c*Be(.26,.72,Ht(0,.24,l))).multiply(ii(_t)),heel:_t,pole:de(c*.75,.1,1),free:0},Ut={p:at(g.pq,c*.07,-.86+.05*mi(A/.3)+.1*rt,-.13-.1*rt),q:g.pq.clone(),pole:ut(g.pq,c*.15,0,1),free:1,toe:.85};g.feet[f]=em(Ge,Ut,Ht(.76,1.02,l));let ce=oA([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),we={p:de(t-c*.31+c*.03*Ht(.3,.6,l),xl+ei(qi(ce,1.3))*.135,e+(1-of(ce))*.1),q:oa(-c*.2+c*.35*Ht(.1,.5,l)).multiply(ii(ce)),heel:ce,pole:de(-c*.1+c*.35*Ht(.1,.5,l),.05,1),free:0},oe=Ht(.62,1.05,l)*(1-.55*Ht(J*.4,J+.12,A)),rn={p:at(g.pq,-c*(.13+.1*oe-.1*q),-.8+.4*oe+.12*rt,-.1+.24*oe+.16*q),q:g.pq.clone(),pole:ut(g.pq,-c*(.55-.35*q),.35,1),free:1,toe:.75};g.feet[d]=em(we,rn,Ht(.5,.86,l));let ke=Ht(.22,.97,l),ai=Ht(.3,1,l),Xe=ei(tr*mi(l/.42))*.1,ts=ut(g.pq,1,0,0),un=at(g.cq,0,w,.16),li=l<1?o.clone().add(de(g.hip.x-x.x,g.hip.y-x.y,g.hip.z-x.z).multiplyScalar(1-Ht(.75,1,l))):un.clone(),Ui=Ht(0,.12,A);l>=1&&li.copy(o).add(de(g.hip.x-x.x,g.hip.y-x.y,0)).lerp(un,Ui);for(let[Tn,k,yi]of[[f,c,ke],[d,-c,ai]]){let Ue=p.hands[Tn].p.clone().sub(p.hip).applyQuaternion(er(-c*m*ot*.7)).add(g.hip);Ue.y-=Xe,Ue.z-=Xe*.4;let Ce=li.clone().addScaledVector(ts,k*.095).addScaledVector(ut(g.cq,0,1,0),k===c?.02:-.02);if(i.held)Ce.copy(li).addScaledVector(ts,k*.12).lerp(at(g.cq,k*.12,.34,.36),Ht(.03,.4,A));else{let vt=at(g.cq,k*.1,k===c?.88:.8,k===c?.2:.3);vt.y=ni(k===c?.1:.13,vt.y),Ce.lerp(vt,rt)}Ce.y=ni(.105,Ce.y),g.hands[Tn]={p:Ue.lerp(Ce,yi).addScaledVector(ut(g.cq,-k*.25*(k===c?0:1),.25,1),.24*ei(tr*yi)),pole:de(k*.6,-.6,-.35).lerp(ut(g.cq,k*.55,-.2,-.75),ke)}}return g.look=l<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(de(g.hip.x,1,e+8),Ht(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*rt:0,l>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function F2(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,c=cf({...i,hop:1,crouch:.1}),l=Ht(.15,1,a),A=ni(.14,qi(2.6,r.y)),u=ni(-.9,qi(.9,r.x-t)),h=nm(u)||1,f=1-Ht(.35,.95,A),d=Ht(1.45,2,A),g={feet:{},hands:{}},p=ni(0,r.z-e-.5)*.85*l,m=i.held?0:Ht(.35,.9,n-s),w=Ht(.05,.8,a)*u*.72,x=d*ni(0,A-1.86)*ei(tr*mi((n-s*.45)/(s*1.1+.12))),y=ei(tr*mi(a/.55))*.07*d;g.hip=de(c.hip.x+w,Be(Be(c.hip.y,.88,d*l),.47,f*l)-y+x,c.hip.z+.08*f*l+.06*d*l+p);let E=-u*.22*l;g.pq=er(E*.6).multiply(ii(Be(Be(.42,.12,d*l),.55,f*l))),g.cq=er(E).multiply(ii(Be(Be(.52,-.05,d*l),1.02,f*l)));for(let[T,v]of[["L",1],["R",-1]]){let S=v===h,F=S?Ht(.02,.34,a):Ht(.34,.72,a),P=ei(tr*mi(S?a/.34:(a-.34)/.38))*.05,R=f*l*(S?0:1),N=Be(.34,.15,l)+.9*R+.8*d*mi(x*6),O=d*mi(x*5)*(S?1:0);g.feet[T]={p:de(t+v*Be(.31,.23,l)+w*F,xl+ei(qi(N,1.3))*.13+P+x+.22*O,e-.34*R+.08*O+p),q:oa(v*.24).multiply(ii(N)),heel:N,pole:de(v*Be(.32,.5,f*l),-.6*R,1),free:mi(x*6)*.8,toe:.6};let B=(...q)=>de(...q).applyQuaternion(g.cq).add(g.hip),Q=g.hip.clone().add(de(v*.31,.02,.5)),J=de(r.x+v*(i.held?.12:.1),A,r.z-.02);J.y=ni(.11,J.y),i.held&&J.lerp(B(v*.12,.34,.36),Ht(.03,.35,n-s)),g.hands[T]={p:c.hands[T].p.clone().add(de(w,0,0)).lerp(J,l).lerp(Q,m),pole:de(v*Be(.7,.45,d),-.65,-.25)}}return g.look=i.held?de(g.hip.x,1,e+8):i.ball?de(i.ball.x,i.ball.y,ni(i.ball.z,e+1.1)):r.clone(),g}function lf(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:Be(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=em(i.feet[s],t.feet[s],e);return n}function z2(i,t,e){let n=nm(t.go?.G.x-t.x)||1,s=i.hip,r=Be(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:de(r-n*.12,.45,o),pq:er(-n*.42).multiply(ii(.62)),cq:er(-n*.34).multiply(ii(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let A=l===n;a.hands[c]={p:de(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:de(l*.6,.2,-.4)},a.feet[c]=A?{p:de(r-n*.1,xl+.1,o-.42),q:ii(1.2),heel:1.2,pole:de(n*.4,-.5,1),free:0}:{p:de(r-n*.42,xl,o+.02),q:oa(-n*.3).multiply(ii(.1)),heel:.1,pole:de(-n*.5,.2,1),free:0}}return lf(lf(i,a,Ht(0,.52,e)),cf({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Ht(.44,1,e))}function fx(i,t){let e=t.q===void 0?0:t.q<0?mi((t.q+.3)/.3):1,n={...t,hop:e},s=cf(n);if(t.go&&t.go.t>0){let a={...t,...t.go},c=tm(a.G.x-t.x),l=t.go.dive??c>(a.G.y<.6?.55:.72)?L2(a):F2(a);s=lf(s,l,Ht(0,.07,a.t)),t.up>0&&(s=z2(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Ht(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=lf(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,c]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(de(1,0,0).applyQuaternion(s.cq),c*.1),t.grab.w);D2(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(de(0,0,.05).applyQuaternion(s.cq))}var{ss:Yt,mix:Bi,angle:dx}=dl,{sin:aa,cos:px,max:xs,min:Ki,PI:Ir,exp:k2,atan2:U2}=Math,Ji={scene:null},mx=new U(0,1,0),yl=class{constructor(t){this.pl=new gl(t),Ji.scene.add(this.pl.group),this.pose=pi(),this.t=pi(),this.b=pi(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=px(t.yaw),a=aa(t.yaw),c=t.vx*a+t.vz*o,l=t.vx*o-t.vz*a,A=xs(r,.01);t.ph=(t.ph+Up(r)*e*(r>.15?1:0))%1;let u=null,h=0,f=Yt(.25,1.1,r),d=t.gk?1:Ji.sim&&Ji.sim.ball.owner&&Ji.sim.ball.owner.team!==t.team?.35:.08;_n(n,this.time,t.id,d*(t.gk?.9:.8)),f>0&&(kp(this.b,r,l/A,c/A,t.ph,{low:t.gk?.8:0}),$s(n,n,this.b,f)),n[M.croll]-=t.lean*.2*f,n[M.proll]-=t.lean*.13*f,n[M.px]+=t.lean*.05*f;let g=30;if(this.sp=(this.sp||0)+((t.sprint?1:0)-(this.sp||0))*Ki(1,e*7),this.sp>.02&&(n[M.cpitch]+=.13*this.sp*f,n[M.ppitch]+=.05*this.sp*f,n[M.hpitch]-=.12*this.sp*f,n[M.AL+3]+=.25*this.sp*f,n[M.AR+3]+=.25*this.sp*f),!s&&Ji.sim){let x=Ji.sim.ball,y=dx(t.yaw,U2(x.x-t.x,x.z-t.z));n[M.hyaw]+=xs(-1,Ki(1,y))*.7,x.owner===t&&(n[M.hpitch]+=.16*f)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let x=gs[s.style],y=jo[s.style],E=s.t<x?(s.t-x)*1.25:s.t-x,T=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=cx({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=Ji.sim.spot(t,s));let v=this.K,S=lx(v,E,this.b),F=S[0]-v.s*v.W.side,P=S[1]+v.W.fwd-.02,R=px(T),N=aa(T);if(Ax(v,this.b,E),s.rise>.06){let O=Yt(-.2,-.01,E)*(1-Yt(.05,.32,E)),B=v.s>0?M.R:M.L,Q=this.b;Q[B+1]+=Ki(.8,s.rise)*O,Q[M.croll]+=(v.s>0?1:-1)*.42*Ki(1,s.rise/.6)*O,Q[M.proll]+=(v.s>0?1:-1)*.3*Ki(1,s.rise/.6)*O,Q[M.cpitch]-=.16*O,Q[B+6]+=.35*O}h=Yt(0,Ki(.1,x*.55),s.t)*(1-Yt(y-.24,y,s.t)),$s(n,n,this.b,h),u=[this.hit[0]+R*F+N*P,this.hit[1]-N*F+R*P,T+S[2]],g=90;break}case"header":{let x=s.C,y=s.t,E=Yt(x*.3,x,y)*(1-Yt(x+.04,x+.34,y)),T=Yt(x*.25,x*.8,y)*(1-Yt(x*.86,x*1.12,y)),v=Yt(x*.84,x*1.1,y)*(1-Yt(x+.12,x+.42,y)),S=Yt(0,x*.22,y)*(1-Yt(x*.28,x*.55,y))+Yt(x+.28,x+.36,y)*(1-Yt(x+.38,s.len,y)),F=xs(0,s.lift),P=Ki(1,F/.25);h=Yt(0,.08,y)*(1-Yt(s.len-.14,s.len,y));let R=this.b;_n(R,this.time,t.id,.1),R[M.ry]=F*E,R[M.py]-=.13*S*(.4+.6*P)+xs(0,-s.lift)*E,R[M.cpitch]+=-.42*T+.62*v,R[M.ppitch]+=.16*T-.18*v,R[M.hpitch]+=-.34*T+.34*v,R[M.pz]+=-.05*T+.05*v;let N=E*P;R[M.L+2]+=-.3*N*(1-.5*v),R[M.R+2]+=-.14*N+.26*v*P,R[M.L+1]+=.2*N,R[M.R+1]+=.1*N,R[M.L+3]=1.05*N,R[M.R+3]=.75*N;for(let[O,B]of[[M.AL,1],[M.AR,-1]])R[O]=Bi(R[O],.95-1.5*v,xs(T,v)*.9),R[O+1]=Bi(R[O+1],.95,xs(E,T)*.9),R[O+3]=Bi(R[O+3],1.25,xs(E,T));$s(n,n,R,h),g=70;break}case"hop":{let x=s.t>0?aa(Ir*Ki(1,s.t/s.len)):0;_n(n,this.time,t.id,.05),n[M.ry]=.3*x,n[M.L+3]=n[M.R+3]=.8*x,n[M.AL]=n[M.AR]=.75,n[M.AL+1]=n[M.AR+1]=-.12,n[M.AL+3]=n[M.AR+3]=1.1,n[M.hpitch]-=.12*x,g=45;break}case"fall":{let x=s.t,y=Yt(.04,.36,x),E=Yt(s.len-.52,s.len-.06,x),T=y*(1-E),v=Yt(.05,.24,x)*(1-Yt(.55,.9,x));_n(n,this.time,t.id,0),n[M.rpitch]=1.42*T,n[M.ry]=.14*T+.1*aa(Ir*Ki(1,x/.36)),n[M.rroll]=s.side*.55*Yt(.4,.75,x)*(1-E),n[M.AL]=Bi(n[M.AL],2.1,xs(v,T*.6)),n[M.AR]=Bi(n[M.AR],2.2,xs(v,T*.6)),n[M.AL+1]=Bi(n[M.AL+1],.55,T),n[M.AR+1]=Bi(n[M.AR+1],.45,T),n[M.AL+3]=n[M.AR+3]=Bi(.5,.9,T),n[M.L+2]-=.16*T,n[M.R+2]+=.1*T,n[M.L+1]+=.1*T,n[M.R+1]+=.05*T,n[M.L+3]=.9*T,n[M.R+3]=.7*T,n[M.hpitch]=-.45*T,n[M.py]-=.16*aa(Ir*E),g=40;break}case"throwin":{let x=s.wait?0:s.t,y=s.C||.3,E=s.wait?0:Yt(0,y*.6,x)*(1-Yt(y*.66,y,x)),T=s.wait?0:Yt(y*.66,y+.06,x)*(1-Yt(y+.2,s.len||.72,x)),v=Yt(0,.2,this.hands=Ki(1,(this.hands||0)+e))*(s.wait?1:1-Yt(y+.15,s.len,x));_n(n,this.time,t.id,.05),n[M.hold]=v,n[M.hx]=0,n[M.hy]=s.h[0],n[M.hz]=s.h[1],n[M.spread]=.105,n[M.cpitch]+=-.36*E+.5*T,n[M.ppitch]+=.14*E-.1*T,n[M.hpitch]+=.2*E-.25*T,n[M.L+2]+=.2,n[M.R+2]-=.2,n[M.R+3]+=.55*xs(E,T),n[M.R+1]+=.05*xs(E,T),g=60;break}case"claim":{let x=s.C,y=s.t,E=Yt(x*.25,x,y)*(1-Yt(x+.06,x+.36,y)),T=Yt(x*.15,x*.85,y)*(1-Yt(s.len-.2,s.len,y)),v=Yt(0,x*.2,y)*(1-Yt(x*.25,x*.5,y));_n(n,this.time,t.id,.35*(1-T)),n[M.ry]=s.lift*E,n[M.py]-=.12*v,n[M.hold]=T,n[M.hx]=0,n[M.hy]=Bi(1.25,s.by-s.lift*E,T),n[M.hz]=.24,n[M.spread]=.1,n[M.hpitch]=-.35*T,n[M.L+2]+=.2*E,n[M.L+1]+=.3*E,n[M.L+3]=.3*E,g=60;break}case"trap":jc(n,{foot:-1,bx:-.05,bz:.34},.15),n[M.hpitch]+=.18,g=40;break;case"head":{let x=Ki(1,s.t/s.len),y=Math.sin(Ir*x);n[M.py]+=.34*y,n[M.cpitch]+=(x<.42?-.34*Yt(0,.4,x):-.34+.95*Yt(.42,.58,x))*(1-Yt(.75,1,x)),n[M.AL]+=.9*y,n[M.AR]+=.9*y,g=50;break}case"poke":jc(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":$s(n,n,Vp(this.b,s,s.t),1),g=40;break;case"stumble":Qp(n,s.t);break;case"dive":Op(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":Gp(n,Yt(0,.12,s.t));break;case"throw":$s(n,n,Hp(this.b,s.t),Yt(0,.08,s.t)),g=45;break;case"step":Wp(n,s.t,s.side),g=50;break;case"drag":{let x=s.t/s.len,y=Yt(.02,.18,x)*(1-Yt(.36,.55,x));n[M.R+1]+=.17*y,n[M.R+2]=Bi(n[M.R+2],.34-.22*Yt(.12,.4,x),y),n[M.R+3]=Bi(n[M.R+3],-.25,y),n[M.py]-=.07*y,n[M.cpitch]+=.16*y,n[M.hpitch]+=.22*y,n[M.AL+1]+=.7*y,n[M.AR+1]+=.7*y,g=45;break}case"meg":jc(n,{foot:-1,bx:-.04,bz:.5},s.t),g=50;break;case"rain":{let x=s.t/s.len,y=Yt(0,.22,x)*(1-Yt(.45,.9,x)),E=Yt(.18,.4,x)*(1-Yt(.5,.8,x));n[M.cpitch]+=.42*y,n[M.hpitch]-=.25*y,n[M.ry]=.12*E,n[M.R+1]+=.42*E,n[M.R+2]-=.34*E,n[M.R+3]+=1*E,n[M.L+2]+=.1*y,n[M.AL+1]+=.9*y,n[M.AR+1]+=.9*y,n[M.AL]-=.5*y,n[M.AR]-=.5*y,g=50;break}case"spin":n[M.cpitch]+=.12,n[M.py]-=.05,n[M.AL+1]+=.6,n[M.AR+1]+=.6;break;case"look":n[M.hyaw]+=1.05*aa(s.t/s.len*Ir*2),n[M.cyaw!==void 0?M.cyaw:M.hyaw]+=.12*aa(s.t/s.len*Ir*2);break;case"call":{let x=Yt(0,.18,s.t)*(1-Yt(s.len-.2,s.len,s.t));n[M.AR]=Bi(n[M.AR],2.7,x),n[M.AR+3]=Bi(n[M.AR+3],.25,x),g=45;break}case"cheer":Xp(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}$s(this.pose,this.pose,n,1-k2(-e*g));let p=this.pl.mat.userData.u,m=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;p.smile.value+=(m-p.smile.value)*Ki(1,e*8),p.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-p.brow.value)*Ki(1,e*10),this.pl.face(0,e);let w=this.at;w[0]=t.x,w[1]=t.z,w[2]=t.yaw,u&&(w[0]=Bi(t.x,u[0],h),w[1]=Bi(t.z,u[1],h),w[2]=t.yaw+dx(t.yaw,u[2])*h),this.pl.set(this.pose,w[0],w[1],w[2]),t.gk&&this.save(t,e)}save(t,e){let n=Ji.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,c=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=xs(0,Ki(1,this.kw+e*(o?13:-7))),o){let l=t.team?-1:1,A=-l*G,u=(x,y,E)=>new U(x*l*c,y*c,(E-A)*l*c),h=Ji.sim.ball,f={x:(s?s.x0:t.x)*l*c,z:((s?s.z0:t.z)-A)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:u(h.x,h.y,h.z)};if(s){let x=u(...s.G);f.go={t:s.t,D:s.D,G:x},s.saved&&Ji.sim.ball.shot&&(f.grab={p:f.ball.clone().setZ(x.z),w:Yt(s.D-.1,s.D,s.t)*(1-Yt(s.D+.02,s.D+.12,s.t))}),f.up=Yt(1.02,1.72,s.t),f.upX=t.x*l*c,f.upZ=f.z}let d=a.map(x=>[x.position.clone(),x.quaternion.clone()]),g=this.pl.group,p=this.pl.tilt;g.updateMatrix(),p.updateMatrix();let m=new Xt().makeRotationY(t.team?Ir:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(p.matrix),w=new ln().setFromAxisAngle(mx,-(t.team?Ir:0)).multiply(g.quaternion).multiply(p.quaternion);fx(this.H,f),this.solved=a.map(x=>[x.position.clone(),x.quaternion.clone()]),this.frame=[0,A,t.team?Ir:0],this.mixBones(d,m,w)}else if(this.kw>0&&this.solved){let l=a.map(p=>[p.position.clone(),p.quaternion.clone()]),A=this.pl.group,u=this.pl.tilt;A.updateMatrix(),u.updateMatrix();let[h,f,d]=this.frame,g=new Xt().makeRotationY(d).setPosition(h,0,f).invert().multiply(A.matrix).multiply(u.matrix);this.mixBones(l,g,new ln().setFromAxisAngle(mx,-d).multiply(A.quaternion).multiply(u.quaternion))}}mixBones(t,e,n){let s=Yt(0,1,this.kw),[r,o,a]=this.frame,c=this.pl.group;c.position.set(r,0,o),c.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,A)=>{let u=t[A][1].premultiply(n);l.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/c.scale.x)).lerp(this.solved[A][0],s),l.quaternion.copy(u).slerp(this.solved[A][1],s)})}dispose(){Ji.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var rm="../sound/",mn=null,hf=null,bl=null,uf=null,ks=null,im=null,wl=new Map,_l=()=>mn.currentTime,ho=Math.random,N2=(i,t)=>{try{let e=localStorage.getItem(i);return e===null?t:e==="1"}catch{return t}},O2=(i,t)=>{try{localStorage.setItem(i,t?"1":"0")}catch{}},nr=N2("kickademy.voice",!0),om=!0,am=!0;function vx(i,t){if(mn!==i){mn=i,hf=t,bl=mn.createGain(),bl.gain.value=0,bl.connect(hf),uf=mn.createGain(),uf.gain.value=1.05,uf.connect(hf),V2(),dA(),Sl();for(let e of["pointerup","keydown"])addEventListener(e,pA,{passive:!0})}}var dA=()=>im=im||fetch(rm+"voice.json?v=4").then(i=>i.ok?i.json():Promise.reject()).then(i=>ks=i).catch(()=>{im=null,ks=null}),G2=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],xx="floodlights",cA=[],An=null,gx=null,Dr="",sm=!1,lm=.3,uA=1,df=0,yx=!1,wx=i=>{xx=i},H2="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function V2(){An=new Audio,An.preload="auto",An.src=H2,gx=mn.createMediaElementSource(An),gx.connect(bl),An.addEventListener("ended",()=>{Dr&&(clearTimeout(df),df=setTimeout(Sl,1800))}),An.play().catch(()=>{})}var bx=()=>om&&!yx&&!document.hidden,pA=()=>{bx()&&An&&Dr&&An.paused&&!An.ended&&An.play().catch(()=>{})};async function Sl(){if(!(!mn||sm||!bx())){sm=!0;try{ff||(cA=[xx]),cA.length||(cA=G2.filter(n=>n!==ff).sort(()=>ho()-.5));let i=cA[0],t=await fetch(rm+i+".mp3?v=4");if(!t.ok)throw 0;let e=await t.blob();cA.shift(),ff=i,Dr&&URL.revokeObjectURL(Dr),Dr=URL.createObjectURL(new Blob([e],{type:"audio/mpeg"})),An.src=Dr,ca(!0),pA()}catch{clearTimeout(df),df=setTimeout(Sl,2e4)}finally{sm=!1}}}var ff="";function ca(i){bl&&bl.gain.setTargetAtTime(om?lm*uA:0,_l(),i?.05:.4)}function cm(i){lm=i,ca()}function _x(i){om=i,ca(!0),mn&&(i?Dr&&!An.ended?pA():Sl():An.pause())}function Mx(i){am=i,ca(!0),i||Tl()}function Sx(i){yx=i,mn&&(i?An.pause():Dr&&!An.ended?pA():Sl())}document.addEventListener("visibilitychange",()=>{An&&(document.hidden?(An.pause(),Tl()):Dr&&!An.ended?pA():Sl())});function Am(i){let t=ks&&ks[i];if(!t||!mn)return null;let e=wl.get(t);return e||(e=fetch(rm+"v/"+t+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>mn.decodeAudioData(n,s,r))),wl.set(t,e),e.catch(()=>wl.delete(t)),wl.size>90&&wl.delete(wl.keys().next().value)),e}var Ml=i=>!!(ks&&ks[i]);var Tx=[],hA=null,la=-1,AA=0,pf=0;function Tl(){if(AA++,hA){try{hA.stop()}catch{}hA=null}la=-1,uA=1,ca()}async function fA(i,t=2,e=1){if(!nr||!am||!mn||document.hidden)return!1;await dA(),i=[].concat(i);for(let s of i)Ml(s)||Tx.push(s);if(i=i.filter(Ml),!i.length||la>=0&&t<=la&&t<3)return!1;Tl();let n=AA;la=t;try{for(let s of i){let r=await Am(s);if(n!==AA)return!1;if(r&&(uA=.42,ca(),await new Promise(o=>{let a=mn.createBufferSource(),c=mn.createGain();c.gain.value=e,a.buffer=r,a.connect(c),c.connect(uf),a.onended=o,setTimeout(o,r.duration*1e3+400),hA=a,a.start(),window.__snd&&window.__snd.said.push(s)}),n!==AA))return!1}}catch{}return n===AA&&(hA=null,la=-1,uA=1,ca(),pf=mn?_l():0),!0}var Q2=i=>i.replace(/<[^>]*>/g,"").replace(/\s+/g," ").trim(),hm=(i,t,e=2)=>fA("t."+i+"."+Q2(t),e),W2={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},Af={};function mf(i){if(!ks)return null;let t=Af[i];if(!t||!t.length){t=[];for(let n=0;Ml((i.includes(".")?i:"c."+i)+"."+n);n++)t.push(n);t.sort(()=>ho()-.5),t.length>1&&t[0]===Af[i+"!"]&&t.push(t.shift()),Af[i]=t}if(!t.length)return null;let e=t.shift();return Af[i+"!"]=e,(i.includes(".")?i:"c."+i)+"."+e}function Fn(i,t=[]){let e=W2[i]||[2,1,0];if(!nr||!mn||!ks){mn&&dA();return}if(ho()>e[1]||e[0]<3&&_l()-pf<e[2])return;let n=[mf(i),...[].concat(t).map(s=>s&&(Ml(s)?s:mf(s)))].filter(Boolean);return fA(n,e[0])}var Ex=i=>dA().then(()=>{if(!nr)return;Object.keys(ks||{}).filter(e=>i.some(n=>e.startsWith("c."+n+".")||e.startsWith(n+"."))).slice(0,70).forEach((e,n)=>setTimeout(()=>Am(e),n*60))});function um(i,t,e,n){if(!i)return Fn("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],o=[];return t&&Ml("n."+t+".0")&&ho()<.75?o.push("n."+t):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&ho()<.6&&o.push("again"),ho()<.45&&o.push("emmagoal"),Fn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[e]||"goal",o)}function Cx(i){if(!mn||!nr||la>=0||_l()-pf<7.5)return;pf=_l()+ho()*4;let t=ho();if(i&&t<.3)return fA(mf("on."+i),0);fA(mf(t<.65?"talk":"emma"),0)}async function Aa(i,t=1,e={}){if(!mn||!am)return null;await dA();try{let n=await Am("x."+i);if(!n)return null;let s=mn.createBufferSource(),r=mn.createGain();return s.buffer=n,e.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=e.rate||1,r.gain.value=t,s.connect(r),r.connect(e.out||hf),s.start(_l()+(e.at||0)),{n:s,g:r}}catch{return null}}var fm=i=>Ml("x."+i),dm=(i="")=>`<button type="button" data-a="vox" class="${i}" aria-pressed="${nr}">Voices ${nr?"on":"off"}</button>`;function X2(i){nr=i,O2("kickademy.voice",i),i||Tl()}document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-a=vox]");t&&(X2(!nr),t.textContent="Voices "+(nr?"on":"off"),t.setAttribute("aria-pressed",nr))});var Y2=()=>({song:ff,playing:!!An&&!An.paused,time:An?An.currentTime:0,prio:la,lvl:lm,duck:uA,map:ks?Object.keys(ks).length:0});location.hash.startsWith("#test")&&(window.__snd={state:Y2,say:fA,call:Fn,goalCall:um,said:[],get missing(){return[...new Set(Tx)]}});var xm={};cd(xm,{crowd:()=>wf,music:()=>Pl,note:()=>q2,pause:()=>gm,setMusic:()=>bf,setSound:()=>yf,sfx:()=>vm,unlock:()=>xf});var Ke=null,Zi,El,ha,Bx=!0,gf,vf,pm=!1,mm="menu",Cl=()=>Ke.currentTime;function xf(){if(!Ke){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Ke=new i}catch{return}Zi=Ke.createGain(),Zi.gain.value=Bx?.8:0;let t=Ke.createDynamicsCompressor();Zi.connect(t),t.connect(Ke.destination),gf=Ke.createBuffer(1,Ke.sampleRate*3,Ke.sampleRate);let e=gf.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=Ke.createBufferSource();s.buffer=gf,s.loop=!0,ha=Ke.createBiquadFilter(),ha.type="bandpass",ha.frequency.value=620,ha.Q.value=.6,El=Ke.createGain(),El.gain.value=.05,s.connect(ha),ha.connect(El),El.connect(Zi),s.start(),cm(Rx[mm]||.2),vx(Ke,t),Aa("crowd",1,{loop:!0,out:vf=Ke.createGain()}).then(r=>{r&&(pm=!0,vf.connect(Zi),vf.gain.value=.05)})}Ke.state==="suspended"&&Ke.resume().catch(()=>{})}function yf(i){Bx=i,Mx(i),Zi&&Zi.gain.setTargetAtTime(i?.8:0,Cl(),.03)}function gm(i){Sx(i),Ke&&(i?Ke.suspend():Ke.resume()).catch(()=>{})}function wf(i){El&&(pm&&vf.gain.setTargetAtTime(.05+i*.55,Cl(),.3),El.gain.setTargetAtTime((.035+i*.26)*(pm?.35:1),Cl(),.25),ha.frequency.setTargetAtTime(560+i*500,Cl(),.3))}function si(i,t,e,n=1,s="bandpass",r,o=0){if(!Ke)return;let a=Ke.createBufferSource(),c=Ke.createBiquadFilter(),l=Ke.createGain(),A=Cl()+o;a.buffer=gf,c.type=s,c.frequency.setValueAtTime(e,A),r&&c.frequency.exponentialRampToValueAtTime(r,A+i),c.Q.value=n,l.gain.setValueAtTime(0,A),l.gain.linearRampToValueAtTime(t,A+.004),l.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(c),c.connect(l),l.connect(Zi),a.start(A,Math.random()*2),a.stop(A+i+.02)}function gi(i,t,e,n="sine",s,r=0){if(!Ke)return;let o=Ke.createOscillator(),a=Ke.createGain(),c=Cl()+r;o.type=n,o.frequency.setValueAtTime(i,c),s&&o.frequency.exponentialRampToValueAtTime(s,c+t),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(e,c+.005),a.gain.exponentialRampToValueAtTime(8e-4,c+t),o.connect(a),a.connect(Zi),o.start(c),o.stop(c+t+.02)}var vm={step(i){si(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)si(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){for(let i=0;i<3;i++){for(let t of[0,.45,.9,1.125,1.35])Aa("claps",.5,{at:i*1.8+t,out:Zi});Aa("hey",.55,{at:i*1.8+1.35,out:Zi})}},call(){Math.random()<.22&&Aa("pal"+(Math.random()*8|0),.5,{out:Zi})},kick(i=.7){gi(150,.13,.75*i+.2,"sine",48),si(.06,.5*i+.15,1900,.8)},pass(){gi(170,.08,.4,"sine",70),si(.04,.25,1500)},tap(){gi(190,.05,.13,"sine",110)},bounce(i=4){gi(125,.09,Math.min(.4,i*.06),"sine",60),si(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);gi(92,.16,t,"triangle",58),si(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);si(.5,t,3600,3),si(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){gi(830,.7,.4,"triangle"),gi(1370,.5,.22),si(.05,.5,2500)},net(){si(.42,.5,2600,.7,"bandpass",900)},save(){si(.1,.6,700,.8),gi(210,.1,.4,"sine",90)},tackle(){si(.22,.32,1200,.6,"bandpass",500)},skill(){si(.18,.2,1800,1.2,"bandpass",4200)},dive(){si(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)gi(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),gi(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){let i=fm("roar");i&&Aa("roar",1,{out:Zi}),si(2.8,i?.2:.75,760,.5,"bandpass",620),si(2.2,i?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(fm("ooh")){Aa("ooh",.6,{out:Zi});return}si(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>gi(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>gi(i,.35,.16,"triangle",i,.18*t))},ui(){gi(620,.06,.16,"triangle",900)},tick(){gi(1100,.05,.14,"square")}},Rx={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Pl(i){i!==mm&&(mm=i,cm(Rx[i]||.2))}function bf(i){_x(i)}var q2=i=>{let t=[392,494,587,784][i];gi(t,.32,.22,"triangle",t,0),gi(t*2,.2,.06,"sine",t*2,0)};var We=yt+Ju,Je=G+Zu,ua=[{id:"park",name:"Lakeside Ground",top:"#3f6fd1",mid:"#f2a66b",low:"#ffd9a0",key:"#ffe2b8",kp:2.7,sun:[-9,9,-8],hemi:["#cfe0ff","#5b7a48",.95],env:.75,grass:["#4c9a3c","#5aab47"],tiers:1,roof:0,ex:1.02,fog:"#e8b68e",seat:"#31508f"},{id:"city",name:"City Stadium",top:"#060a22",mid:"#101a48",low:"#24336f",key:"#f3f6ff",kp:2.9,sun:[7,14,-8],hemi:["#9fb4ff","#2c4a34",.72],env:.55,grass:["#2f8a3e","#3b9b49"],tiers:2,roof:1,ex:1.08,fog:"#182350",seat:"#24306e",night:1},{id:"winter",name:"Northern Arena",top:"#7fa3c9",mid:"#c3d6e8",low:"#f0f5fa",key:"#fff8ee",kp:2.3,sun:[8,12,-6],hemi:["#eaf3ff","#8fa3b0",1.15],env:.85,grass:["#3f8f55","#4b9d61"],tiers:2,roof:1,ex:1,fog:"#d6e4f0",seat:"#7a2331",snow:1}];function K2(i){let t=Math.min(44,Math.floor(2040/(Je*2+3))),e=(We*2+3)*t,n=(Je*2+3)*t,s=ia(e,n,r=>{r.save(),r.translate(e/2,n/2),r.scale(t,t);for(let a=0;a<18;a++)r.fillStyle=i.grass[a%2],r.fillRect(-We-2,-Je+a*Je/9,We*2+4,Je/9+.02);r.fillStyle=i.grass[1],r.fillRect(-We-2,-Je-2,We*2+4,2),r.fillRect(-We-2,Je,We*2+4,2);let o=sA(9);for(let a=0;a<5200;a++)r.fillStyle=o()<.5?"rgba(20,50,15,.10)":"rgba(230,255,180,.08)",r.fillRect(-We-1.5+o()*(We*2+3),-Je-1.5+o()*(Je*2+3),.03,.1+o()*.1);if(i.snow)for(let a=0;a<500;a++)r.fillStyle="rgba(255,255,255,.16)",r.beginPath(),r.arc((o()<.5?-1:1)*(We-.1+o()*1.4),-Je+o()*Je*2,.1+o()*.25,0,7),r.fill();r.strokeStyle="#ffffffe6",r.fillStyle="#ffffffe6",r.lineWidth=.09,r.strokeRect(-yt,-G,yt*2,G*2),r.beginPath(),r.moveTo(-yt,0),r.lineTo(yt,0),r.stroke(),r.beginPath(),r.arc(0,0,3.8,0,7),r.stroke(),r.beginPath(),r.arc(0,0,.14,0,7),r.fill();for(let a of[-1,1]){let c=(A,u)=>r.strokeRect(-A,a>0?G-u:-G,A*2,u);c(...na),c(...Uv),r.beginPath(),r.arc(0,a*(G-qp),.12,0,7),r.fill(),r.beginPath();let l=a>0?-Math.PI/2:Math.PI/2;r.arc(0,a*(G-na[1]),2,l-Math.PI/2,l+Math.PI/2),r.stroke();for(let A of[-1,1]){r.beginPath();let u=Math.atan2(-a,-A);r.arc(A*yt,a*G,.7,u-Math.PI/4,u+Math.PI/4),r.stroke()}}r.restore()});return s.anisotropy=8,s}function J2(i,t){let e=sA(21),n=ia(1024,512,(s,r,o)=>{s.fillStyle=t,s.fillRect(0,0,r,o);let a=8,c=26;for(let l=0;l<a;l++)for(let A=-1;A<r/c+1;A++){let u=A*c+l%2*13,h=l*o/a;if(s.fillStyle="rgba(0,0,0,.28)",s.fillRect(u,h+54,c,10),e()<.1)continue;let f=e()<.42?i[e()*i.length|0]:["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#ff8a2b","#e2263c","#2a315e"][e()*8|0],d=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521"][e()*5|0],g=e()<.24;s.fillStyle=f,s.beginPath(),s.roundRect(u+4,h+27+(g?-3:0),18,36,7),s.fill(),s.strokeStyle=g?d:f,s.lineWidth=5,s.lineCap="round",s.beginPath(),g&&(s.moveTo(u+6,h+32),s.lineTo(u+2,h+12),s.moveTo(u+20,h+32),s.lineTo(u+24,h+12)),s.stroke(),s.fillStyle=d,s.beginPath(),s.arc(u+13,h+19+(g?-3:0),7.4,0,7),s.fill(),s.fillStyle=["#17100c","#3a2215","#7a4522","#c98a3a","#1a2140"][e()*5|0],s.beginPath(),s.arc(u+13,h+16.5+(g?-3:0),7.6,Math.PI,0),s.fill()}});return n.wrapS=n.wrapT=Yr,n.anisotropy=4,n}function Ix(i,t,e){let n=ua[t]||ua[0],s={time:{value:0},hype:{value:.1}},r=D=>new Ys(D),o=[],a=D=>(i.add(D),o.push(D),D),c=(D,H,K={})=>{let ot=new Ee(D,H);return ot.receiveShadow=K.rs!==!1,ot.castShadow=!!K.cs,a(ot)};i.fog=new No(n.fog,55,170),a(new Ee(new Xs(150,32,20),new qe({side:bn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Mt(n.top)},b:{value:new Mt(n.mid)},c:{value:new Mt(n.low)},n:{value:n.night?1:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform vec3 a,b,c;uniform float n;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(c,b,smoothstep(0.,.22,y));k=mix(k,a,smoothstep(.15,.75,y));vec2 q=v.xz/(v.y+.35);k=mix(k,k+vec3(.10),(1.-n)*smoothstep(.55,.85,.5+.5*sin(q.x*5.+sin(q.y*4.)*1.7)*sin(q.y*6.+sin(q.x*3.)))*smoothstep(.05,.3,y));vec2 g=floor(v.xy*vec2(170.,170.)+v.z*50.);k+=n*step(.9965,h(g))*smoothstep(.15,.5,y)*.8;gl_FragColor=vec4(k,1.);}"}))).renderOrder=-9;let l=r({map:K2(n),roughness:.92,envMapIntensity:.35});l.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float fd=smoothstep(24.,4.,vViewPosition.z);float bl=nn(vW.xz*vec2(75.,26.))*.6+nn(vW.xz*vec2(150.,60.))*.4;diffuseColor.rgb*=1.+(bl-.5)*.55*fd+(nn(vW.xz*.8)-.5)*.12;`)},c(new jn(We*2+3,Je*2+3).rotateX(-Math.PI/2),l),c(new jn(200,200).rotateX(-Math.PI/2).translate(0,-.03,0),r({color:n.snow?"#93a5b8":"#39424f",roughness:1}));let A=Kv({add:a},c),u=Xv(["KICKADEMY","STADIUM LEAGUE","PLAY FAIR","ONE TEAM","KICKADEMY","WELL PLAYED"],[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#e8344a","#ffffff"],["#0f9db0","#ffffff"]]),h=D=>r({map:D,roughness:.42,emissive:"#ffffff",emissiveMap:D,emissiveIntensity:n.night?.4:.16}),f=[],d=(D,H,K,ot,Ct)=>{let Z=u.clone();Z.repeat.set(Ct,1),Z.needsUpdate=!0;let at=c(new jn(D,ta),h(Z));at.position.set(H,ta/2,K),at.rotation.y=ot;let ut=c(new fi(D,.07,.14),r({color:"#f4f7fb",roughness:.4}));return ut.position.set(H,ta+.02,K),ut.rotation.y=ot,[at,ut]};d(Je*2,We,0,-Math.PI/2,1.7),d(Je*2,-We,0,Math.PI/2,1.7);for(let D of[1,-1]){let H=d(We*2,0,D*Je,D>0?Math.PI:0,1.15);D<0&&f.push(...H)}{let D=[],H=[];for(let K of[-1,1])for(let ot of[-1,1]){let Ct=new is(.018,.018,1.05,6);Ct.translate(K*yt,.525,ot*G),D.push(Ct);let Z=new jn(.34,.24);Z.translate(.17,.92,0),Z.rotateY(ot>0?.5:-.5),Z.translate(K*yt,0,ot*G),H.push(Z)}c(Ci(D),r({color:"#ffffff",roughness:.5}),{cs:!0}),c(Ci(H),r({color:"#ffd23f",roughness:.8,side:Hn}),{cs:!0})}let g=J2(e.colors,n.seat),p=new Qo({map:g,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:n.night?.1:.04});p.onBeforeCompile=D=>{D.uniforms.uT=s.time,D.uniforms.uH=s.hype,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=.16*uH*abs(sin(uT*7.+position.x*.6+position.z*.5));`)};let m=[],w=[],x=[],y=[],E=(D,H,K,ot,Ct,Z,at)=>{let ut=at*.92,Bt=at*.62,_t=[];for(let Ut=0;Ut<at;Ut++){let ce=new jn(D,1.12,Math.ceil(D/3),1),we=ce.attributes.uv,oe=(at-1-Ut)%8/8;for(let ke=0;ke<we.count;ke++)we.setXY(ke,we.getX(ke)*D/21+Ut*.137,oe+we.getY(ke)/8);ce.translate(0,Ct+Ut*.62+.4,-Z-Ut*.92-.3),ce.rotateY(ot),ce.translate(H,0,K),w.push(ce);let rn=new fi(D,.12,.92);rn.translate(0,Ct+Ut*.62-.08,-Z-Ut*.92-.4),rn.rotateY(ot),rn.translate(H,0,K),m.push(rn)}let Zt=new fi(D,1.15,.25);Zt.translate(0,Ct-.45,-Z+.05),Zt.rotateY(ot),Zt.translate(H,0,K),m.push(Zt);let Ge=new fi(D,Bt+Ct+1.4,.3);return Ge.translate(0,(Bt+Ct+1.4)/2-.5,-Z-ut-.2),Ge.rotateY(ot),Ge.translate(H,0,K),m.push(Ge),[Z+ut,Ct+Bt]};for(let[D,H,K,ot]of[[Je*2+9,-We-1.2,0,Math.PI/2],[Je*2+9,We+1.2,0,-Math.PI/2],[We*2+6,0,Je+2.4,Math.PI]]){let[Ct,Z]=E(D,H,K,ot,1.75,2,8);if(n.tiers>1&&([Ct,Z]=E(D,H,K,ot,Z+1.7,Ct-1.4,9)),n.roof){let at=new fi(D+2,.35,8.5);at.rotateX(.1),at.translate(0,Z+3.6,-Ct+3.2),at.rotateY(ot),at.translate(H,0,K),x.push(at);for(let ut=-3;ut<=3;ut++){let Bt=new is(.12,.12,4,6);Bt.translate(ut*D/6.6,Z+1.7,-Ct-.05),Bt.rotateY(ot),Bt.translate(H,0,K),y.push(Bt)}}}c(Ci(w),p,{rs:!1}),c(Ci(m),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})),x.length&&(c(Ci(x),r({color:n.snow?"#f3f7fb":"#e8ecf6",roughness:.6})),c(Ci(y),r({color:"#8a93b5",roughness:.5,metalness:.5})));{w.length=m.length=0;let[D,H]=E(We*2+6,0,-Je-2.4,0,1.75,2,8);n.tiers>1&&E(We*2+6,0,-Je-2.4,0,H+1.7,D-1.4,9),f.push(c(Ci(w),p,{rs:!1}),c(Ci(m),r({color:n.night?"#2b3566":n.snow?"#a7b4c2":"#c9b79f",roughness:.85})))}let T=sA(5),v=[];for(let D of[-1,1])for(let H=0;H<2;H++)for(let K=0;K<46;K++)T()<.9&&v.push([D*(We+1.6+H*.8),.35+H*.42,-Je+.8+K*1.2+(T()-.5)*.4,-D*Math.PI/2]);for(let D=0;D<2;D++)for(let H=0;H<32;H++)T()<.92&&v.push([-We+.9+H*1.12,.35+D*.42,Je+2.5+D*.8,Math.PI]);let S=[];for(let D=0;D<2;D++){for(let K of[-1,1]){let ot=new fi(.8,.35+D*.42,Je*2+2);ot.translate(K*(We+1.6+D*.8),(.35+D*.42)/2,0),S.push(ot)}let H=new fi(We*2+2,.35+D*.42,.8);H.translate(0,(.35+D*.42)/2,Je+2.5+D*.8),S.push(H)}c(Ci(S),r({color:n.seat,roughness:.8}));let F=a(qv(s,240,v)),P=[],R=[];for(let[D,H]of[[We+13,Je+10],[-We-13,Je+10],[We+15,-4],[-We-15,-4]]){let K=n.tiers>1?21:15,ot=new is(.22,.34,K,10);ot.translate(D,K/2,H),P.push(ot);let Ct=Math.atan2(-D,-H*.5),Z=new fi(5,2.8,.4);Z.rotateX(.4),Z.rotateY(Ct),Z.translate(D,K+1,H),P.push(Z);for(let at=0;at<6;at++)for(let ut=0;ut<3;ut++){let Bt=new Zr(.33,12);Bt.translate((at-2.5)*.8,(ut-1)*.84,.22),Bt.rotateX(.4),Bt.rotateY(Ct),Bt.translate(D,K+1,H),R.push(Bt)}if(n.night){let at=new $a(new Go({map:e.glow,blending:yr,depthWrite:!1,fog:!1}));at.position.set(D*.98,K+1,H*.98),at.scale.setScalar(15),a(at)}}c(Ci(P),r({color:"#59628a",roughness:.5,metalness:.5})),c(Ci(R),new Cn({color:n.night?new Mt(4.5,4.4,4.1):new Mt("#f2f4f8")}),{rs:!1});let N=null;if(n.snow){let H=new Fe,K=new Float32Array(700*3);for(let ot=0;ot<700;ot++)K[ot*3]=(T()-.5)*34,K[ot*3+1]=T()*14,K[ot*3+2]=(T()-.5)*46;H.setAttribute("position",new he(K,3)),N=a(new xc(H,new qe({transparent:!0,depthWrite:!1,uniforms:{t:s.time},vertexShader:"uniform float t;void main(){vec3 q=position;q.y=mod(q.y-t*1.1,14.);q.x+=sin(t*.7+position.z)*.5;vec4 m=modelViewMatrix*vec4(q,1.);gl_PointSize=clamp(42./-m.z,1.,7.);gl_Position=projectionMatrix*m;}",fragmentShader:"void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.15,d)*.85);}"}))),N.frustumCulled=!1}let O=new qs(n.key,n.kp);O.castShadow=!0,O.shadow.mapSize.set(2048,2048),Object.assign(O.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:2,far:52}),O.shadow.normalBias=.03,O.shadow.bias=-4e-4,O.shadow.radius=3,a(O),a(O.target),a(new eo(...n.hemi));let B=new qs(n.night?"#8fb0ff":n.mid,.9);B.position.set(-8,6,14),a(B);let Q=[];F.traverse(D=>{D.isInstancedMesh&&Q.push([D,D.count])});let[J,q,rt]=n.sun;return{u:s,nets:A,key:O,near:f,place:n,crowdShare(D){for(let[H,K]of Q)H.count=Math.round(K*D)},hitNet(D,H,K,ot){let Ct=A.find(Z=>Z.k===D);Ct.u.hit.value.set(H,K,D*Ti),Ct.u.amp.value=ot,Ct.u.ht.value=0},update(D,H){s.time.value+=D;for(let K of A)K.u.ht.value+=D;O.position.set(H.x*.5+J,q+4,H.z+rt),O.target.position.set(H.x*.5,0,H.z),O.target.updateMatrixWorld()},dispose(){for(let D of o)i.remove(D),D.traverse&&D.traverse(H=>{H.geometry&&H.geometry.dispose();let K=H.material;if(K){for(let ot of["map","emissiveMap"])K[ot]&&K[ot]!==e.glow&&K[ot].dispose();K.dispose()}}),D.shadow&&D.shadow.map&&D.shadow.map.dispose()}}}var zn=208;function Dx(i,t){let e=new qr,n=new Jn(16,1,.1,20),s=new Map,r=[],o=document.createElement("canvas"),a=(o.width=o.height=zn,o.getContext("2d")),c=new qs("#fff3e0",3.3),l=new qs("#9fdcff",2.2),A=pi();c.position.set(1.6,2.8,4),l.position.set(-2.5,2.5,-2.5),e.add(c,l,new eo("#ffffff","#8fa0d8",1.1));let u=f=>{let d=a.createRadialGradient(zn/2,zn*.42,8,zn/2,zn*.5,zn*.78);d.addColorStop(0,"#ffffff"),d.addColorStop(.28,f[0]),d.addColorStop(1,f[1]),a.fillStyle=d,a.fillRect(0,0,zn,zn)};function h({look:f,full:d,bg:g}){e.environment=t();let p=new gl(f),m=i.getPixelRatio(),w=i.domElement;_n(A,.3,1,.1),d&&(A[M.AL+1]=A[M.AR+1]=.2),p.set(A,0,0,-.42),p.mat.userData.u.smile.value=.75,p.mat.userData.u.brow.value=.08,e.add(p.group),p.group.updateMatrixWorld(!0);let x=d?.93:1.36,y=d?1.16:.5;n.fov=2*Math.atan(y/2/5)*180/Math.PI,n.position.set(0,x+.12,5),n.lookAt(0,x,0),n.updateProjectionMatrix(),u(g||["#5b8cf0","#1b2f73"]);let E=i.getClearAlpha(),T=i.getClearColor(new Mt),v=i.shadowMap.enabled;return i.setRenderTarget(null),i.setViewport(0,0,zn/m,zn/m),i.setScissor(0,0,zn/m,zn/m),i.setScissorTest(!0),i.setClearColor(0,0),i.clear(),i.render(e,n),a.drawImage(w,0,w.height-zn,zn,zn,0,0,zn,zn),i.setScissorTest(!1),i.setViewport(0,0,w.width/m,w.height/m),i.setClearColor(T,E),p.group.removeFromParent(),p.mat.userData.u.kit.value?.dispose(),p.mat.dispose(),p.skel.dispose(),o.toDataURL("image/webp",.86)}return{img(f,d,g={}){f=String(f).replace(/[^\w]/g,"_");let p=s.get(f);return!p&&!r.some(m=>m.key===f)&&r.push({key:f,look:d,...g}),`<img class="pic ${g.cls||""}" data-face="${f}" alt="" ${p?`src="${p}"`:""}>`},step(){let f=r.shift();if(!f||i.domElement.height<zn||i.domElement.width<zn)return;let d="";try{d=h(f)}catch(g){console.error(g)}s.set(f.key,d);for(let g of document.querySelectorAll(`img[data-face="${f.key}"]`))g.src=d}}}var km={};cd(km,{DIVS:()=>As,FIRST:()=>po,JUNIORS:()=>ir,KITS:()=>Sn,MATES:()=>Fr,OPENS:()=>Df,POWERS:()=>go,SECOND:()=>mo,SLOTS:()=>Il,STARS:()=>vo,TIERS:()=>Bf,TOP:()=>Dl,clubKit:()=>_A,clubName:()=>zr,cupEleven:()=>da,cupFoes:()=>Fl,cupMights:()=>Bm,cupPaid:()=>Rm,cupRating:()=>Nf,cupRival:()=>Uf,eleven:()=>hs,finishRound:()=>Lm,fixtures:()=>zf,fresh:()=>Lf,gifts:()=>fa,grown:()=>xo,kitAgainst:()=>MA,latent:()=>Tm,lvl:()=>Ll,mate:()=>Ri,mights:()=>Im,moveK:()=>bA,moveOf:()=>wA,newSeason:()=>Ff,nextSeason:()=>Fm,nextStar:()=>yA,openGift:()=>Sm,ovr:()=>Ns,place:()=>Gf,powerOf:()=>yo,rating:()=>Of,reach:()=>If,rival:()=>kf,rivalMan:()=>Pm,sign:()=>zm,sound:()=>Em,starOwned:()=>xA,table:()=>ma,teamAI:()=>Dm,upCost:()=>Rf,upgrade:()=>Mm,worth:()=>pa,xi:()=>Cm});var uo=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],ym=null,mA=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},zx=()=>"kickademy.hero."+mA(),Lx={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},Us=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+mA())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function Lr(i){let t=fo(i),e=Us(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in Lx.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Lx[t][s])+(o>0?Math.min(2,o):0))}return n}function _f(i){let t=Lr(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var fo=(i="kian")=>{let t=ym;try{t=localStorage.getItem(zx())||ym}catch{}return uo.some(e=>e.id===t)?t:i},kx=i=>{if(uo.some(t=>t.id===i)){ym=i;try{localStorage.setItem(zx(),i),localStorage.setItem("kickademy.heroNew."+mA(),"1")}catch{}}},gA=i=>{let t=fo(i);return uo.find(e=>e.id===t)},Ux=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],Fx=()=>"kickademy.spend."+mA(),Mf=i=>{let t=Us(),e=t&&t.heroes[fo(i)];return e&&e.free>0?+e.free:0};function Z2(i,t){let e=Us(),n=fo(t),s=e&&e.heroes[n];if(!s||!(s.free>0)||!Ux.some(r=>r[0]===i)||!(s.skills[i]<(e.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(Fx())||"[]");r.push([n,i]),localStorage.setItem(Fx(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+mA(),JSON.stringify(e))}catch{return!1}return!0}function Nx(i,t){let e=Us();if(!e)return"";let n=fo(i),s=e.heroes[n];if(!s||!s.skills)return"";let r=e.max||8,o=Lr(i),a=Mf(i),c=e.next?Math.max(4,Math.min(100,Math.round((e.xp-e.from)/(e.next-e.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${e.next?`${e.next-e.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${Ux.map(([l,A])=>{let u=+s.skills[l]||0,h=o[l]-u;return`<div class="hg-row ${t===l?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${o[l]} of ${r+2}">${Array.from({length:r+2},(f,d)=>`<i class="${d<u?"on":d<u+h?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${l}" ${u>=r?"disabled":""} aria-label="Add a point to ${A}">${u>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-grow]");if(!t)return;let e=t.closest(".hgrow");Z2(t.dataset.grow,e.dataset.first||void 0)&&(e.innerHTML=Nx(e.dataset.first||void 0,t.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var j2='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function Ox(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=j2,document.head.append(n)}let e=fo(i);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${uo.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${i||""}">${Nx(i)}</div></div>`}var Bl={step:["STEP","Stepover","Quick feet over the ball, then past him"],spin:["SPIN","Roulette","A full turn with the ball, away from the defender"],drag:["DRAG","Drag back","Stop, roll it back and go the other way"],meg:["NUTMEG","Nutmeg","The ball goes through his legs, you go round him"],rain:["RAINBOW","Rainbow","Flick the ball over his head and run onto it"]},Gx=[["step",1],["spin",2],["drag",4],["meg",6],["rain",9]],$2=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Hx=()=>"kickademy.move."+$2(),wm=null,vA=i=>{let t=Us();return Math.max(1,Math.min(30,t&&t.level?t.level:1+Math.floor((i||0)/3)))},Vx=i=>Gx.filter(t=>t[1]<=i).map(t=>t[0]),Ef=i=>{let t=wm;try{t=localStorage.getItem(Hx())||wm}catch{}let e=Vx(i);return e.includes(t)?t:e[e.length-1]},Qx=(i,t)=>{if(!Vx(t).includes(i))return!1;wm=i;try{localStorage.setItem(Hx(),i)}catch{}return!0},Tf={shot:["rocket","Rocket shot"],dribble:["glue","Glue feet"],pass:["radar","Radar pass"],speed:["turbo","Turbo"]},Sf=6;function tT(i,t){let e=Lr(t),n=vA(i),s=[],r={};for(let o in Tf)e[o]>=Sf&&(s.push(Tf[o][0]),r[o]=.18);return{move:Ef(n),mv:Math.min(1,.15+.05*(n-1)+.05*Math.max(0,e.dribble-3)),powers:s,plus:r}}var Cf=(i,t,e)=>{let n=tT(t,e),s={...i,move:n.move,mv:n.mv,powers:n.powers};for(let r in n.plus)s[r]=(s[r]||0)+n.plus[r];return s},Wx=(i,t=3)=>{let e=Math.max(1,Math.min(t,Math.ceil(i*t+.001)));return"\u2605".repeat(e)+"<u>"+"\u2605".repeat(t-e)+"</u>"};function Xx(i,t){let e=vA(i),n=Ef(e),s=Lr(t),r=!!Us();return`<div class="mvs"><b>Your move</b><div class="mvl" role="group" aria-label="Your move">${Gx.map(([o,a])=>{let c=a>e;return`<button type="button" data-move="${o}" ${c?"disabled":""} aria-pressed="${o===n}"><b>${Bl[o][1]}</b><small>${c?r?"Level "+a:(a-1)*3+" wins":o===n?"On":"Use"}</small></button>`}).join("")}</div><p>${Bl[n][2]}.</p><b>Your powers</b><div class="mvl pw">${Object.keys(Tf).map(o=>`<span class="${s[o]>=Sf?"ok":""}"><b>${Tf[o][1]}</b><small>${s[o]>=Sf?"You have it!":{shot:"Shot",dribble:"Dribble",pass:"Pass",speed:"Speed"}[o]+" "+Math.floor(s[o])+" of "+Sf}</small></span>`).join("")}</div></div>`}var eT='.mvs{display:grid;gap:7px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.25 Nunito,sans-serif}.mvs>b{font:400 17px/1 "Lilita One",Lilita,sans-serif;color:#ffd23f}.mvs p{margin:0;font-size:13.5px}.mvl{display:flex;flex-wrap:wrap;gap:6px}.mvl button,.mvl span{flex:1 1 84px;min-height:46px;height:auto;width:auto;padding:6px 8px;border-radius:13px;border:2.5px solid transparent;background:#ffffff1c;color:#fff;box-shadow:none;display:grid;gap:2px;justify-items:start;text-align:left;touch-action:manipulation}.mvl b{font:400 15px/1.05 "Lilita One",Lilita,sans-serif;display:block}.mvl small{font:800 11.5px/1.1 Nunito,sans-serif;color:#dfe6ff}.mvl [aria-pressed=true]{border-color:#ffd23f;background:#7b4dff}.mvl button:disabled,.mvl span:not(.ok){opacity:.62}.mvl .ok{border-color:#12b76a;background:#12b76a44}#btns{width:206px!important}#sprint{right:120px;bottom:106px;width:82px;height:82px;background:#12b7a6;box-shadow:0 6px 0 #0a7468,inset 0 0 0 3px #ffffff40;font-size:16px;--en:1}#sprint:before{content:"";position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(#d6ff3a calc(var(--en)*360deg),#ffffff33 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px))}#sprint.low:before{background:conic-gradient(#ff5d4a calc(var(--en)*360deg),#ffffff33 0)}#sprint.on{background:#d6ff3a;color:#1a1f3c;text-shadow:none}.aiming #sprint,.setp #sprint{opacity:0;pointer-events:none}#skill{font-size:15px!important}#skill.long{font-size:13px!important}.def #skill{background:#ff8a1f!important;box-shadow:0 6px 0 #b1560a,inset 0 0 0 3px #ffffff40!important}';function Yx(){if(typeof document>"u"||document.getElementById("mvCss"))return;let i=document.createElement("style");i.id="mvCss",i.textContent=eT,document.head.append(i)}function qx(i,t){let e={hold:!1,u:0,get tap(){return performance.now()<this.u?1:0}},n=null,s=0;i.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),i.setPointerCapture(o.pointerId),n=o.pointerId,s=performance.now(),e.hold=!0,t&&t()});let r=o=>{o.pointerId===n&&(n=null,e.hold=!1,performance.now()-s<260&&(e.u=performance.now()+1500))};return i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),e}var Zx=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],cs=(i,t,e,n,s,r,o,a,c,l,A={})=>({id:i,name:t,role:e,cost:n,look:{head:s,skin:Zx[r],hair:o,hairColor:a,iris:A.iris||"#4a2c17",girl:c,freckles:A.freckles},sk:{shot:l[0],dribble:l[1],pass:l[2],speed:l[3],save:l[4]}}),Fr=[cs("sam","Sam","Defender",0,"kian",2,"short","#1b120c",0,[2,2,3,3,2]),cs("ines","Ines","Winger",0,"lina",1,"tail","#3a2215",1,[3,3,2,4,2]),cs("theo","Theo","Midfielder",0,"kofi",4,"curly","#17100c",0,[2,3,4,2,2]),cs("nora","Nora","Keeper",0,"ruby",0,"tail","#c98a3a",1,[1,1,2,2,4],{iris:"#3a6ea5"}),cs("kai","Kai","Winger",90,"mika",1,"mop","#17130f",0,[3,4,3,5,2]),cs("amara","Amara","Striker",110,"zuri",5,"puffs","#120c09",1,[5,3,3,4,1]),cs("leo","Leo","Keeper",120,"kian",1,"side","#7a4522",0,[2,2,3,2,6]),cs("yara","Yara","Midfielder",150,"lina",2,"curly","#2a1a10",1,[3,5,6,3,2]),cs("dex","Dex","Defender",160,"kofi",5,"flat","#0d0a08",0,[3,3,5,6,3]),cs("finn","Finn","Striker",220,"kian",0,"mop","#b0461c",0,[7,4,4,5,1],{freckles:1,iris:"#3f7d4a"}),cs("suki","Suki","Winger",260,"lina",0,"tail","#121015",1,[5,7,5,7,2]),cs("oba","Oba","Keeper",300,"kofi",4,"short","#120c09",0,[2,2,5,4,9])],Bf={r:{name:"Rising",c:["#39b7ff","#0b3a86"],base:30},s:{name:"Star",c:["#ffb52e","#8a2be2"],base:50},l:{name:"Legend",c:["#ffe36b","#e0246f"],base:80}},go={rocket:["Rocket shot","Shots fly much faster"],banana:["Banana kick","Harder, curlier shots"],sky:["Sky high","King of the headers"],radar:["Radar pass","Finds every friend"],turbo:["Turbo","Faster than everyone"],glue:["Glue feet","Very hard to tackle"],lock:["The lock","Wins the ball back"],cat:["Cat hands","Amazing saves"]},Mn=(i,t,e,n,s,r,o,a,c,l,A,u,h={})=>({id:i,name:t,nick:e,role:n,tier:s,power:r,cost:0,look:{head:o,skin:a,hair:c,hairColor:l,iris:h.iris||"#4a2c17",girl:A,freckles:h.freckles,band:h.band,boots:h.boots},sk:{shot:u[0],dribble:u[1],pass:u[2],speed:u[3],save:u[4]}}),vo=[Mn("nico","Nico","Lightning","Winger","r","turbo","kian+mika*.45","#f0c6a0","side","#c98a3a",0,[5,6,4,8,1],{iris:"#2f7fb8",boots:"#19e0c5"}),Mn("tara","Tara","The Lock","Defender","r","lock","lina+ruby*.4","#d9a27a","tail","#1b120c",1,[3,4,6,6,2],{iris:"#5b3a1e",boots:"#ffe600"}),Mn("jabari","Jabari","Skyscraper","Defender","r","sky","kofi+max*.35","#5a3420","flat","#0d0a08",0,[5,3,5,5,2],{boots:"#ff5a1f"}),Mn("emi","Emi","Radar","Midfielder","r","radar","mika+lina*.55","#f3cdaa","side","#17130f",1,[4,5,8,5,1],{iris:"#2b1a10",boots:"#ff2e88"}),Mn("luca","Luca","Banana","Midfielder","r","banana","max+kian*.5","#e8b48c","curly","#3a2215",0,[7,5,6,4,1],{iris:"#3f7d4a",boots:"#ffffff"}),Mn("sana","Sana","Glue","Winger","r","glue","lina+zuri*.3","#b87a4c","tail","#120c09",1,[5,8,5,6,1],{iris:"#6b4423",boots:"#7b4dff"}),Mn("omar","Omar","Cat Hands","Keeper","r","cat","kian+max*.55","#c98d5e","short","#0f0a08",0,[2,3,5,4,8],{iris:"#3f2412"}),Mn("ivy","Ivy","Rocket","Striker","r","rocket","ruby+lina*.35","#f7d3b8","tail","#b0461c",1,[8,5,4,5,1],{iris:"#3f7d4a",freckles:1,boots:"#b6ff2e"}),Mn("rex","Rex","Iron","Defender","s","lock","max+kofi*.45","#8a5532","flat","#17100c",0,[5,5,7,7,2],{iris:"#8a5a2b",boots:"#ff3b3b"}),Mn("maya","Maya","Hurricane","Winger","s","turbo","zuri+lina*.5","#8f5a37","puffs","#2b150c",1,[7,8,6,9,1],{iris:"#8a5a2b",boots:"#ffe600"}),Mn("kenji","Kenji","Wizard","Midfielder","s","glue","mika+kian*.25","#f0c49b","side","#cfd6e4",0,[6,9,8,6,1],{iris:"#4a6fa5",boots:"#19e0c5"}),Mn("zola","Zola","Cannon","Striker","s","rocket","zuri+ruby*.35","#6a3d25","curly","#5a2a12",1,[9,6,6,7,1],{boots:"#ff5a1f"}),Mn("theo2","Mateo","Maestro","Midfielder","s","radar","kian+max*.3","#dba57c","side","#2a1a10",0,[7,7,9,6,1],{iris:"#4a7a5c",boots:"#ffffff"}),Mn("freya","Freya","Snow Leopard","Keeper","s","cat","ruby+mika*.3","#fbdcc6","tail","#f0dca0",1,[2,4,6,5,9],{iris:"#3a86c8",band:"#ffffff"}),Mn("dami","Dami","Skyhook","Striker","s","sky","kofi+kian*.4","#4f2d1a","short","#0d0a08",0,[8,6,6,8,1],{boots:"#b6ff2e"}),Mn("leo9","Leon","The King","Striker","l","rocket","kian+kofi*.35","#a9704a","curly","#e8c56a",0,[10,8,7,9,1],{iris:"#c98a2b",boots:"#ffd23f"}),Mn("aria","Aria","Comet","Winger","l","turbo","lina+mika*.35","#f2c9a8","tail","#ff5fa2",1,[8,9,8,10,1],{iris:"#7b4dff",band:"#19e0ff",boots:"#ff2e88"}),Mn("atlas","Atlas","The Wall","Defender","l","lock","max+kofi*.7","#6b4027","flat","#e9eef7",0,[6,7,8,9,3],{iris:"#5aa7d6",boots:"#19e0ff"}),Mn("nova","Nova","The Brain","Midfielder","l","banana","zuri+mika*.45","#a86c45","puffs","#7b4dff",1,[9,9,10,8,1],{iris:"#19a3a0",boots:"#ffffff"}),Mn("blaze","Blaze","The Octopus","Keeper","l","cat","mika+max*.4","#efc39d","short","#ff4a1f",0,[3,5,8,7,10],{iris:"#d08a1f"})];Fr.push(...vo);var Rl=(i,t,e,n,s,r,o,a,c={})=>cs(i,t,e,0,n,s,r,o,a,e==="Defender"?[1,2,3,3,1]:e==="Midfielder"?[2,2,3,2,1]:[2,3,2,3,1],c),ir=[Rl("jo","Jo","Defender","max",1,"short","#3a2215",0),Rl("bea","Bea","Defender","zuri",3,"tail","#17100c",1),Rl("ali","Ali","Defender","kian",2,"side","#17100c",0),Rl("eve","Eve","Midfielder","ruby",0,"tail","#7a4522",1),Rl("ty","Ty","Midfielder","kofi",5,"flat","#0d0a08",0),Rl("ben","Ben","Winger","mika",1,"mop","#7a4522",0)],Il=[["Centre back","CB",38,76],["You","YOU",50,13],["Left wing","LW",15,22],["Holding midfield","CDM",50,58],["Right wing","RW",85,22],["Centre back","CB",62,76],["Left back","LB",13,67],["Right back","RB",87,67],["Midfield","CM",28,43],["Midfield","CM",72,43],["Keeper","GK",50,92]],Dl=5,Ll=(i,t)=>Math.max(1,Math.min(Dl,(i.lv||{})[t]||1)),xo=(i,t)=>{let e=Ll(i,t.id)-1;if(!e)return t;let n={};for(let s in t.sk)n[s]=s==="save"!=(t.role==="Keeper")&&s!=="pass"?t.sk[s]:Math.min(10,t.sk[s]+e*.6);return{...t,sk:n,level:e+1}},Rf=(i,t)=>{let e=Ll(i,t.id);return e>=Dl?0:(t.tier?Bf[t.tier].base:20)*[1,2,3,5][e-1]};function Mm(i,t){let e=Ri(t),n=e&&Rf(i,e);return!n||i.coins<n||!i.own.includes(t)&&!ir.includes(e)?!1:(i.coins-=n,i.lv={...i.lv,[t]:Ll(i,t)+1},!0)}var iT={Striker:[3,1,0,2],Winger:[1,2,1,3],Midfielder:[1,1,3,1],Defender:[0,1,2,3]},Ns=i=>{let t=[i.sk.shot,i.sk.dribble,i.sk.pass,i.sk.speed],e=iT[i.role],n=e?t.reduce((s,r,o)=>s+r*e[o],0)/e.reduce((s,r)=>s+r):i.sk.save*.8+i.sk.pass*.2;return Math.min(99,Math.round(35+n*6.4))},If=i=>{let t=Us();return Math.min(20,t&&t.level?t.level:1+Math.floor((i.won||0)/3))},xA=i=>vo.filter(t=>i.own.includes(t.id)).length,fa=i=>Math.max(0,If(i)-xA(i)),yA=i=>vo.find(t=>!i.own.includes(t.id));function Sm(i){if(!fa(i))return null;let t=yA(i);return t?(i.own.push(t.id),t):null}var sT={maya:"rain",aria:"rain",kenji:"meg",leo9:"rain",nova:"rain",sana:"meg",nico:"meg",kai:"meg",suki:"rain",zola:"spin",yara:"spin",emi:"drag",theo2:"drag",luca:"spin",ivy:"step",dami:"spin",finn:"meg",atlas:"spin",rex:"drag"},rT={Striker:"spin",Winger:"meg",Midfielder:"drag",Defender:"step"},wA=i=>i.role==="Keeper"?null:sT[i.id]||rT[i.role]||"step",bA=i=>Math.max(.1,Math.min(1,.12+.16*((i.level||1)-1)+({r:.06,s:.12,l:.2}[i.tier]||0)+.03*Math.max(0,i.sk.dribble-3))),jx={Striker:"rocket",Winger:"turbo",Midfielder:"radar",Defender:"lock",Keeper:"cat"},Df=3,yo=i=>i.power||((i.level||1)>=Df?jx[i.role]:null),Tm=i=>jx[i.role],$x=i=>.6+.15*((i.level||1)-1)+(i.tier?.4:0),t1={rocket:["shot",.35],banana:["shot",.25],turbo:["speed",.4],glue:["dribble",.4],radar:["pass",.35]},oT=["sam","ines","theo","ben","jo","bea","ali","eve","ty","nora"],Ri=i=>Fr.find(t=>t.id===i)||ir.find(t=>t.id===i),Em=i=>Array.isArray(i)&&i.length===10&&new Set(i).size===10&&i.every((t,e)=>{let n=Ri(t);return n&&n.role==="Keeper"==(e===9)});function Cm(i){if(Em(i.xi)&&i.xi.every(c=>i.own.includes(c)||ir.some(l=>l.id===c)))return i.xi;let[t,e,n,s]=i.squad,r=[t,e,n],o=oT.filter(c=>!r.includes(c)&&c!=="nora"),a=[...o,...ir.map(c=>c.id)];for(let c=3;c<9;c++)r.push(a.find(l=>!r.includes(l)));return r.push(s),i.xi=r,r}var Kx=()=>{let i=uo.find(t=>t.id===fo());return{id:i.id,name:i.name,you:!0,look:i.look}},Pf=(i,t)=>[i[0],t,...i.slice(1)],hs=(i,t)=>{if(t){let[e,n,s,r]=t.line,o=ir;return Pf([e,n,s,o[5],o[0],o[1],o[2],o[3],o[4],r],Kx())}return Pf(Cm(i).map(e=>xo(i,Ri(e))),Kx())},aT=[["Zee","kofi",5,"flat","#0d0a08",0],["Rio","kian",2,"short","#1b120c",0],["Ivy","lina",1,"tail","#7a4522",1],["Ash","mika",1,"side","#17130f",0],["Max","max",2,"short","#2a1a10",0],["Nia","zuri",4,"puffs","#120c09",1],["Jax","kian",0,"mop","#b0461c",0],["Bo","kofi",3,"curly","#17100c",0],["Lea","ruby",0,"tail","#c98a3a",1],["Sol","max",3,"curly","#0d0a08",0],["Kit","mika",0,"short","#7a4522",0],["Uma","lina",3,"puffs","#17100c",1],["Gus","max",0,"side","#c98a3a",0],["Tao","mika",1,"flat","#0d0a08",0],["Ada","zuri",5,"curly","#0d0a08",1],["Ned","kian",1,"mop","#3a2215",0]],Pm=(i,t)=>{let e=aT[(t*5+i*3)%16];return{name:e[0],look:{head:e[1],skin:Zx[e[2]],hair:e[3],hairColor:e[4],girl:e[5]}}},lT=i=>{let t={};if(i.lv&&typeof i.lv=="object")for(let[e,n]of Object.entries(i.lv))Ri(e)&&n>=1&&n<=Dl&&(t[e]=Math.floor(n));return{lv:t}},da=i=>{let t=uo.find(a=>a.id===i.hero)||uo[0];if(Em(i.xi)){let a=lT(i);return Pf(i.xi.map(c=>xo(a,Ri(c))),{...t,you:!0})}let[e,n,s,r]=i.squad.map(Ri),o=ir;return Pf([e,n,s,o[5],o[0],o[1],o[2],o[3],o[4],r],{...t,you:!0})},Sn=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"half"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#7b2ff7",b:"#ffffff",shorts:"#2b1160",socks:"#ffffff",style:"hoops"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"},{a:"#ffffff",b:"#19a3d6",shorts:"#19a3d6",socks:"#ffffff",style:"stripes",ink:"#16305c",outline:"#ffffff"},{a:"#ffcf1f",b:"#151515",shorts:"#151515",socks:"#ffcf1f",style:"bolt",ink:"#151515",outline:"#ffffff"}],po=["Lake","North","Maple","Storm","River","Golden","Silver","Thunder"],mo=["Foxes","Falcons","Bears","Wolves","Comets","Tigers","Rockets","United"],As=[{name:"Lakeside League",place:0,base:.4,coins:30},{name:"City League",place:1,base:2,coins:45},{name:"Northern Premier",place:2,base:3.3,coins:60}],cT=[["Harbour Hawks","Birch Bay","Parkdale Pumas","Union Rovers","Eastside Eels","High Park Hornets","Beaches Buccaneers"],["Metro Lions","Tower City","Danforth Dragons","King Street FC","Junction Giants","Queen West Queens","Capital Sharks"],["Northern Lights","Polar Kings","Icefield FC","Summit Stars","Glacier Town","Aurora Athletic","Frostbite FC"]],Lf=()=>({v:1,name:[2,0],kit:0,number:10,squad:["sam","ines","theo","nora"],xi:null,lv:{},own:["sam","ines","theo","nora"],coins:0,rev:0,cupWeek:"",div:0,cups:[0,0,0],played:0,won:0,season:null,sound:!0,music:!0,level:1,seen:!1});function Ff(i){return i.season={div:i.div,round:0,pts:Array(8).fill(0),gd:Array(8).fill(0),last:null},i.season}function zf(i){let t=[1,2,3,4,5,6,7],e=i%7,n=t.slice(e).concat(t.slice(0,e));return[[0,n[0]],[n[1],n[6]],[n[2],n[5]],[n[3],n[4]]]}var zr=(i,t,e=i.div)=>t?cT[e][t-1]:po[i.name[0]]+" "+mo[i.name[1]],bm=(i,t)=>As[i].base+(t-1)/6*1.5,_A=(i,t,e=i.div)=>{let n=Sn.length,s=i.kit,r=(t*3+e*2)%n;return(r===s||_m(Sn[r].a,Sn[s].a))&&(r=(r+1)%n),(r===s||_m(Sn[r].a,Sn[s].a))&&(r=(r+1)%n),Sn[r]},_m=(i,t)=>{let e=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),n=e(i),s=e(t);return Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2])<120};function kf(i,t){let e=bm(i.season.div,t),n=(s,r)=>s+(r-s)*Math.min(1,e/5);return{id:"club"+t,i:t,name:zr(i,t,i.season.div),stars:Math.max(1,Math.min(5,Math.round(e+.6))),sp:n(.76,.985),think:n(.88,.39),tackle:n(.16,.55),aim:n(.2,.63),gk:n(.36,.86),press:n(.5,1)}}var AT=[[5,4,1,1.2],[6,3,7,1.9],[1,6,5,2.6],[7,2,2,3.3],[4,1,4,4]];function Fl(i,t){let e=(i&&i.foes||[]).filter(n=>n&&n.squad&&n.squad.every(Ri)).slice(0,5).map(n=>({...n,real:!0,name:po[n.a]+" "+mo[n.b]}));for(let n=0;e.length<5;n++){let s=AT[n];e.push({id:"guest-"+(n+1),a:s[0],b:s[1],kit:s[2],s:s[3],name:po[s[0]]+" "+mo[s[1]]})}return e}var ys=(i,t,e)=>i+(t-i)*Math.max(0,Math.min(1,e));function Uf(i,t){if(!i.real){let l=i.s/5;return{id:i.id,cup:i,name:i.name,stars:Math.max(1,Math.round(i.s)),sp:ys(.78,.98,l),think:ys(.85,.4,l),tackle:ys(.18,.54,l),aim:ys(.22,.62,l),gk:ys(.4,.86,l),press:ys(.5,1,l)}}let e=da(i).filter(l=>!l.you),n=e[9],s=e.slice(0,9),r=i.skills||{},o=l=>(s.reduce((A,u)=>A+u.sk[l],0)+(+r[l]||3))/10,a=l=>(o(l)-2.2)/4.4,c=(a("shot")+a("dribble")+a("pass")+a("speed"))/4;return{id:i.id,cup:i,name:i.name,stars:Math.max(1,Math.min(5,Math.round(1+c*4))),sp:ys(.8,.985,a("speed")),think:ys(.8,.4,a("pass")),tackle:ys(.22,.52,a("dribble")),aim:ys(.26,.62,a("shot")),gk:Math.min(.92,ys(.4,.88,(n.sk.save-2)/7)+(n.power==="cat"?.04:0)),press:ys(.6,1,c)}}var Bm=i=>da(i).map(t=>{let e={};if(t.you)for(let n of["shot","dribble","pass","speed"])e[n]=.7*Jx(+(i.skills||{})[n]||3);else{for(let r in t.sk)e[r]=.7*Jx(t.sk[r]);let n=yo(t),s=t1[n];s&&(e[s[0]]+=s[1]*.7*$x(t)),e.power=n,e.move=wA(t),e.mv=bA(t)}return e}),Nf=i=>{let t=i.skills||{};return Math.round(da(i).reduce((e,n)=>e+(n.you?((+t.shot||3)+(+t.dribble||3)+(+t.pass||3)+(+t.speed||3))/4:pa(n)),0)/11*10)},MA=(i,t)=>{let e=Sn.length,n=0;for(;n++<e&&(t===i.kit||_m(Sn[t].a,Sn[i.kit].a));)t=(t+1)%e;return Sn[t]};function Rm(i,t,e,n){let s=(t?40:12)+e*5+(n&&t?20:0);return i.coins+=s,i.played++,t&&i.won++,s}var e1=i=>Math.max(-.15,Math.min(1,(i-3)/7)),Jx=e1,Im=(i,t)=>hs(i,t).map(e=>{if(e.you)return Cf(_f(),i.won);let n=Object.fromEntries(Object.entries(e.sk).map(([o,a])=>[o,e1(a)])),s=yo(e),r=t1[s];return r&&(n[r[0]]+=r[1]*$x(e)),n.power=s,n.move=wA(e),n.mv=bA(e),n});function Dm(i,t){let e=hs(i,t).filter(a=>!a.you),n=e[9],s=e.slice(0,9),r=a=>s.reduce((c,l)=>c+l.sk[a],0)/9,o=(a,c,l)=>a+(c-a)*Math.max(0,Math.min(1,(l-2)/6));return{sp:o(.88,.99,r("speed")),think:o(.5,.32,r("pass")),tackle:o(.4,.6,r("dribble")),aim:o(.55,.85,r("shot")),gk:Math.min(.98,o(.62,.94,n.sk.save)+(yo(n)==="cat"?.03+.01*(n.level||1):0)),press:.65}}var pa=i=>i.role==="Keeper"?i.sk.save:(i.sk.shot+i.sk.dribble+i.sk.pass+i.sk.speed)/4,Of=i=>{let t=Lr();return Math.round(hs(i).reduce((e,n)=>e+(n.you?(t.shot+t.dribble+t.pass+t.speed)/4:pa(n)),0)/11*10)};function Lm(i,t,e,n=Math.random){let s=i.season,r=[];for(let[l,A]of zf(s.round)){let u,h;if(!l)u=t,h=e;else{let f=(bm(s.div,l)-bm(s.div,A))*.5,d=g=>{let p=0;for(let m=0;m<6;m++)n()<Math.max(.05,Math.min(.6,.27+g*.1))&&p++;return p};u=d(f),h=d(-f)}s.gd[l]+=u-h,s.gd[A]+=h-u,u>h?s.pts[l]+=3:h>u?s.pts[A]+=3:(s.pts[l]++,s.pts[A]++),r.push([l,A,u,h])}s.last=r,s.round++;let o=t>e,a=(o?As[s.div].coins:Math.round(As[s.div].coins/3))+t*5;i.coins+=a,i.played++,o&&i.won++;let c={pay:a,won:o,end:s.round>=7};return c.end&&(c.place=ma(i).findIndex(l=>l.i===0)+1,c.up=c.place<=2&&s.div<2,c.place===1&&(i.cups[s.div]++,i.coins+=100,c.cup=!0)),c}var ma=i=>i.season.pts.map((t,e)=>({i:e,p:t,gd:i.season.gd[e]})).sort((t,e)=>e.p-t.p||e.gd-t.gd||t.i-e.i);function Fm(i){return ma(i).findIndex(e=>e.i===0)+1<=2&&i.div<2&&i.div++,Ff(i)}function zm(i,t){let e=Ri(t);return!e||i.own.includes(t)||i.coins<e.cost?!1:(i.coins-=e.cost,i.own.push(t),!0)}function Gf(i,t,e){let n=t<1?0:t-1,s=Ri(e),r=Cm(i);if(t===1||!s||!(i.own.includes(e)||ir.includes(s))||s.role==="Keeper"!=(n===9))return!1;let o=r.indexOf(e);o>=0&&(r[o]=r[n]),r[n]=e;let a=l=>Fr.slice(0,12).some(A=>A.id===l),c=r.filter(l=>a(l)&&Ri(l).role!=="Keeper").slice(0,3);for(let l of["sam","ines","theo"])c.length<3&&!c.includes(l)&&c.push(l);return i.squad=[...c,a(r[9])?r[9]:"nora"],!0}wx("floodlights");Yx();var{ss:hT,sat:rd,mix:Yn,angle:uT}=dl,{sin:Li,cos:To,abs:PA,min:$i,max:Fi,PI:_s,hypot:xi,atan2:e0,exp:Yf}=Math,It=i=>document.querySelector(i),Hs=location.hash.includes("test"),qt=vm,T1=(()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}})(),E1="kickademy.league."+T1,C1="kickademy.crewMatch."+(window.name||"me"),$t=null;if(location.hash.includes("crew"))try{let i=JSON.parse(localStorage.getItem(C1)||"null");i&&i.v===1&&!i.back&&i.line.length===4&&i.line.every(t=>t&&t.look)&&($t=i)}catch{}var X=Lf();if($t){for(let i of $t.line)Fr.push(i);X.squad=$t.line.map(i=>i.id),X.number=$t.number,X.seen=!0,X.sound=$t.sound,X.music=$t.music,X.level=1}else try{X={...X,...JSON.parse(localStorage.getItem(E1)||"{}")}}catch{}var BA=0,xn=null,n0=!1,Nl=!1,i0=()=>{if(!$t)try{localStorage.setItem(E1,JSON.stringify(X))}catch{}},Ii=()=>{X.rev=(X.rev||0)+1,i0(),clearTimeout(BA),BA=setTimeout(RA,700)},RA=()=>{if(clearTimeout(BA),BA=0,ri&&!n0&&!$t)try{ri.postMessage({type:"save",state:X,rev:X.rev})}catch{}};X.season||Ff(X);X.rev||(X.rev=X.played||0);var ri=null,Ql="";window.addEventListener("message",i=>{i.source!==parent||i.data!==($t?"rush-connect-v1":"kickademy-connect-v1")||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(ri=i.ports[0],ri.onmessage=t=>{let e=t.data;if(e&&e.type==="points"&&typeof e.text=="string"){Ql=e.text;let n=It("#board");n&&(n.textContent=e.text)}else e&&typeof e=="object"&&!$t&&P1(e)},FA(I?"Match":"Menu"))});var n1=i=>i&&typeof i=="object"&&Array.isArray(i.squad)&&i.squad.length===4&&i.squad.every(Ri)&&Array.isArray(i.name)&&i.season&&Array.isArray(i.season.pts);function i1(i){X={...Lf(),...i},i0(),Vt==="menu"&&(xa(),Xl(As[X.season.div].place),vn())}function P1(i){if(i.type==="club"){if(i.off){n0=!0,Vt==="menu"&&vn();return}let t=i.club;t&&!n1(t.state)?(X.rev=Fi(X.rev,t.rev)+1,i0(),RA()):t&&t.rev>X.rev&&!I?i1(t.state):(!t||t.rev<X.rev)&&RA(),xn=i.cup,fT(),Vt==="menu"&&vn()}if(i.type==="saved"&&i.state&&n1(i.state)&&!I&&i1(i.state),i.type==="cup"){xn=i.cup,Nl=!1;let t=It("#cupline");t&&(t.textContent=dT()),Vt==="menu"&&vn()}if(i.type==="clubError"){if(i.of==="cup"){Nl=!1;let t=It("#cupline");t&&(t.textContent="The cup result didn\u2019t save. Check the connection and play it again.")}i.of==="club"&&Vt==="menu"&&(Nl="error",vn())}}function fT(){let i=xn&&xn.last;i&&i.me&&X.cupWeek!==xn.week&&(X.cupWeek=xn.week,X.coins+=100,Ii(),setTimeout(()=>{Vt==="menu"&&ki('<h2 class="win">Cup winners!</h2><p>Your club won last week\u2019s Academy Cup. Here are 100 coins.</p><button class="big" data-a="shut">Thanks!</button>')},600))}var dT=()=>{let i=xn&&xn.table.find(t=>t.me);return i?`You are ${DA(i.place)} in this week\u2019s Academy Cup.`:"Saved in the Academy Cup."},FA=i=>{try{ri&&ri.postMessage({type:"where",place:i})}catch{}},s0=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e","#ff3b3b"],s1="#22c7b8",r1="#ff9d2e",B1=i=>i.hair==="tail",Co=()=>$t?$t.kit:Sn[X.kit],jf=()=>{if(!$t)return Cf(_f(),X.won);let i=e=>Math.max(-.15,Math.min(1,(e-3)/7)),t=$t.me;return{shot:i(t.shot),dribble:i(t.dribble),pass:i(t.pass),speed:i(t.speed),level:t.level,move:Ef(vA(Math.max(0,(t.level||1)-1)*3)),mv:Math.min(1,.15+.05*((t.level||1)-1))}},Re=null,R1=ie-1,o1=[4,9,11,6,7,5,3,2,8,14],pT=[5,10,11,6,7,4,3,2,8,16];function I1(i){let t=hs(X,$t)[i],e=i===R1,n=e?{a:s1,b:"#10142e",shorts:"#10142e",socks:s1,style:"plain"}:Co(),s=o1[i]===X.number?17:o1[i];return{...t.look,...n,band:B1(t.look)?e?"#ffffff":Co().b:null,boots:t.look.boots||s0[(i*3+X.kit)%8],gloves:e?"#ffffff":null,sleeves:e,number:t.you?X.number:e?1:s,name:$t&&t.you?$t.you:t.name,scale:t.you?1:.98+.006*i}}function D1(i,t){if(!i)return I1(t);let e=Re.cup&&Re.cup.real,n=Re.kit,s=t===R1,r={a:r1,b:"#10142e",shorts:"#10142e",socks:r1,style:"plain"},o=e?da(Re.cup)[t]:Pm(Re.i,t),a=o.look;return{...a,...s?r:n,band:B1(a)?n.b:null,boots:s0[(t*3+Re.i)%8],gloves:s?"#ffffff":null,sleeves:s,number:o.you?Re.cup.number:s?1:pT[t],name:o.name,scale:1+.005*(t%3)}}var r0=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Qm="kickademy.league.run",Sa="kickademy.league.quality",ar=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);t===null?localStorage.removeItem(i):localStorage.setItem(i,t)}catch{return null}},Nr=r0?[{pr:1.6,sh:1536},{pr:1.35,sh:1536},{pr:1.15,sh:1024},{pr:.95,sh:1024},{pr:.75,sh:512}]:[{pr:1.75,bloom:1,sh:2048},{pr:1.35,bloom:1,sh:2048},{pr:1.2,sh:2048},{pr:.95,sh:1024},{pr:.75,sh:1024}],a1=(()=>{let i=ar(Qm);ar(Qm,null);try{if(parent!==window){let t=parent.__leagueSeen;if(parent.__leagueSeen=1,t)return null}}catch{}return i})(),sn=Hs?0:Math.max(+ar(Sa)||0,+ar(Sa+".floor")||0,(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4?r0?1:2:0);a1!==null&&!Hs&&(sn=Math.min(4,Math.max(sn,+a1||0)+2),ar(Sa,String(sn)),ar(Sa+".floor",String(sn)));var L1=It("#c"),Ss=new Du({canvas:L1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Hs});Ss.toneMapping=qo;Ss.toneMappingExposure=1;Ss.shadowMap.enabled=!0;Ss.shadowMap.type=Xo;var Xn=new qr;Xn.fog=new No("#8a4f78",45,140);var nn=new Jn(50,1,.1,260),or,l1,en,on,oi,Ta,Ze=[],I=null,qf=null,Vt="load",Po=!1,Ol,Os,kl,Eo,us,bs,Mo;function mT(){let i=new qr,t=new Ee(new Xs(10,24,16),new qe({side:bn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Yv+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(t);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let o=new Ee(new jn(2.4,1.1),new Cn({color:new Mt(14,13,11.5),side:Hn}));o.position.set(s,5.2,r),o.lookAt(0,0,0),i.add(o)}let e=new Al(Ss),n=e.fromScene(i,.02).texture;return e.dispose(),n}function IA(){let i=innerWidth,t=innerHeight,e=Nr[sn];Ss.setPixelRatio($i(devicePixelRatio||1,e.pr)),Ss.setSize(i,t,!1),or&&(or.setPixelRatio($i(devicePixelRatio||1,e.pr)),or.setSize(i,t)),nn.aspect=i/t,nn.updateProjectionMatrix(),en&&en.crowdShare(sn<2?1:sn<4?.6:.4);for(let s of Ze)s.pl.detail(F1(s));let n=e.sh;en&&en.key.shadow.mapSize.x!==n&&(en.key.shadow.mapSize.set(n,n),en.key.shadow.map&&(en.key.shadow.map.dispose(),en.key.shadow.map=null))}var F1=i=>Vt==="menu"||Vt==="load"||i.pl.group&&gT(i)?sn<2:0,gT=i=>{let t=i.pl.group.position;return xi(t.x-nn.position.x,t.y-nn.position.y,t.z-nn.position.z)*nn.fov<430},c1=0;function vT(i){if(!((c1-=i)>0)){c1=.2;for(let t of Ze){let e=F1(t);t.dw!==e&&(t.dw=e,t.pl.detail(e))}}}function Wm(){zA.step(),Nr[sn].bloom&&or?or.render():Ss.render(Xn,nn)}var Um=null,Xm=-1;function Xl(i){Xm===i&&en||(en&&en.dispose(),Xm=i,Um=Um||ia(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(235,242,255,.8)"),e.addColorStop(.25,"rgba(200,215,255,.2)"),e.addColorStop(1,"rgba(200,215,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128)}),en=Ix(Xn,i,{colors:[Co().a,Co().b],glow:Um}),en.key.shadow.mapSize.x!==Nr[sn].sh&&en.key.shadow.mapSize.set(Nr[sn].sh,Nr[sn].sh),Xn.environmentIntensity=ua[i].env,Ss.toneMappingExposure=ua[i].ex,or&&IA())}var A1;async function xT(){let[i]=await Promise.all([fetch("../street-3v3/player.bin?v=2").then(s=>s.arrayBuffer()),fetch("lod.bin?v=1").then(s=>s.arrayBuffer()).then(s=>{A1=s}),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);Hv(i),Vv(A1,Ov),Xn.environment=mT(),Xn.environmentIntensity=.62,Xl(As[X.season.div].place),on=Jv(lt),Xn.add(on),oi=Zv(),Xn.add(oi),Ta=jv(),Xn.add(Ta);let t=(s,r,o,a=1)=>{let c=new Ee(new nl(s,r,40).rotateX(-_s/2),new Cn({color:o,transparent:!0,opacity:a,depthWrite:!1}));return c.renderOrder=2,c.visible=!1,Xn.add(c),c};Ol=t(.36,.46,"#d6ff3a"),Os=t(.3,.36,"#ffffff",.55),kl=t(.38,.5,"#ffd23f"),Eo=new Ee(new _c(.12,.2,4).rotateX(_s),new Cn({color:"#d6ff3a"})),Eo.visible=!1,Xn.add(Eo),us=new Vo(new Xs(.05,10,8),new Cn({color:"#fff",transparent:!0,opacity:.95}),23),us.frustumCulled=!1,us.visible=!1,Xn.add(us),bs=new Ni;let e=new Cn({color:"#ffd23f",side:Hn,transparent:!0,depthTest:!1});bs.add(new Ee(new nl(.21,.27,32),e),new Ee(new Zr(.055,16),e)),bs.visible=!1,bs.renderOrder=8,bs.children.forEach(s=>s.renderOrder=8),Xn.add(bs);let n=new gr(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let s=n.image.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"rgba(5,8,30,.75)"),r.addColorStop(1,"rgba(5,8,30,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),n.needsUpdate=!0}if(Mo=Array.from({length:4*ie+1},()=>{let s=new Ee(new jn(1,1).rotateX(-_s/2),new Cn({map:n,transparent:!0,depthWrite:!1}));return s.renderOrder=1,s.visible=!1,Xn.add(s),s}),Nr.some(s=>s.bloom)){let s=new fn(4,4,{type:Pn,samples:4});or=new tf(Ss,s),or.addPass(new ef(Xn,nn)),l1=new ml(new Ft(256,256),.34,.55,.92),or.addPass(l1),or.addPass(new nf)}IA(),addEventListener("resize",IA),yf(X.sound),bf(X.music),$t?Ma():Ur(),It("#load").remove(),Hs||requestAnimationFrame(Q1)}Ji.scene=Xn;Object.defineProperty(Ji,"sim",{get:()=>I});function o0(){for(let i of Ze)i.dispose();Ze=[],qf&&(qf.dispose(),qf=null)}var tn={p:new U(0,6,-14),t:new U,f:50,shake:0},Oe=new U,hn=new U,$f=new U,Ms=!0,Hf=i=>isFinite(i.x+i.y+i.z);function ya(i,t){if(!Hf(t.p)||!Hf(t.t)||!isFinite(t.f))return;(!Hf(tn.p)||!Hf(tn.t)||!isFinite(tn.f))&&(tn.p.copy(t.p),tn.t.copy(t.t),tn.f=t.f,tn.shake=0);let e=Ms?1:1-Yf(-i*(t.k||4.5));tn.p.lerp(t.p,e),tn.t.lerp(t.t,Ms?1:1-Yf(-i*(t.kt||t.k||6))),tn.f+=(t.f-tn.f)*e,Ms=!1,tn.shake*=Yf(-i*7),nn.position.copy(tn.p),tn.shake>.002&&nn.position.add($f.set((Math.random()-.5)*tn.shake,(Math.random()-.5)*tn.shake,0)),nn.lookAt(tn.t),PA(nn.fov-tn.f)>.01&&(nn.fov=tn.f,nn.updateProjectionMatrix())}var zi=()=>innerWidth/innerHeight<.8,va=()=>I.set&&I.set.direct?I.set:null;function h1(i){let t=i.team?-1:1,e=i.p,n=Et.on?Et.tx:0,s=e0(n*.4-i.x,t*G-i.z),r=Li(s),o=To(s),a=zi(),c=xi(i.x,t*G-i.z),l=i.x>.5?-1:1;return Oe.set(i.x-r*(a?3.6:3.3)+o*l*t*.95,a?1.95:1.7,i.z-o*(a?3.6:3.3)-r*l*t*.95),hn.set(Yn(i.x+r*2,n*.3,.62),a?.55:.8,Yn(i.z,t*G,.62)),{p:Oe,t:hn,f:(a?58:46)-Fi(0,c-8)*1.2,k:9}}var SA=null,_o=0;function u1(){let i=va();if(i&&(!i.team||i.kind==="penalty"))return SA=i,_o=1.1,h1(i);if(SA&&_o>0&&(I.ball.shot||_o<.75)&&I.phase!=="dead")return h1({...SA,p:SA.p});let t=I.ball,e=I.p[I.ctl],n=Yn(t.x,e.x,.35),s=Yn(t.z,e.z,.35)+t.vz*.1;return zi()?(Oe.set(n*.93,10.4,Fi(-G-6,s-9.2)),hn.set(n*.92,.3,s+3.4),{p:Oe,t:hn,f:60,k:4.2}):yT()}var a0=()=>!zi();function yT(){let i=I.ball,t=I.p[I.ctl],e=G-5,n=Fi(-e,$i(e,Yn(i.z,t.z,.3)+i.vz*.18)),s=Yn(i.x,t.x,.3);Oe.set(-yt-8.6+(s+yt)*.7,9.4,n*.985),hn.set(s*.92+.9-hT(yt*.62,yt,-s)*1.3,.2,n);let r=I.set||I.next;if(r&&r.kind==="corner"&&(I.set||r.cut)){let o=Math.sign(r.z),a=r.x<0;return Oe.z=hn.z=o*(G-1.2),a?(Oe.set(-yt-9.4,10.6,o*(G-1.2)),hn.x=-yt*.42):(Oe.x=-3,hn.x=yt*.52),{p:Oe,t:hn,f:a?44:38,k:3.6}}return{p:Oe,t:hn,f:W1()?33:39,k:3.6}}function f1(i,t){let e=e0(t*.5-i.x,G-i.z),n=Li(e),s=To(e),r=xi(i.x,G-i.z),o=zi(),a=Et.sideX;return Oe.set(i.x-n*(o?3.3:3)+s*a*.85,o?1.75:1.45,i.z-s*(o?3.3:3)-n*a*.85),hn.set(Yn(i.x+n*2,t*.35,.6),o?.5:.75,Yn(i.z,G,.6)),{p:Oe,t:hn,f:o?56:44,k:9}}var Ie={mx:0,mz:0,aim:!1},Et={on:!1,t:0,dx:0,dy:0,tx:0,ty:.5,pow:.35,sideX:1},gn={},EA=1,zl=null,z1=!1;function d1(){let i=I.p[I.ctl];if(I.phase!=="play"||I.ball.owner!==i||I.busy(i))return!1;let t=I.p[2*ie-1];return Et.on=!0,Et.t=0,Et.dx=Et.dy=0,Et.base=PA(Ie.mx)>.35?Math.sign(Ie.mx)*1.25:(t.x>i.x*.25?-1:1)*1.05,Et.sideX=i.x>0?1:-1,!0}function k1(){Et.tx=Lv(Et.base,Et.dx),Et.ty=Fi(.14,$i(2.7,.55-Et.dy/62)),Et.pow=$i(1,.3+Et.t*(I.set?.42:.95)),PA(Et.tx)>ne-.22&&PA(Et.tx)<ne+.25&&(Et.tx=Math.sign(Et.tx)*(ne-.24)),Et.ty>le-.24&&Et.ty<le+.22&&(Et.ty=le-.26)}function td(i=!0){if(!Et.on)return;let t=Et.t<.16;k1(),Et.on=!1;let e=I.p[I.ctl];i&&(t&&(Et.tx=Math.sign(Et.base)*1.62,Et.ty=.35+Math.random()*.7,Et.pow=.78),I.shoot(e,Et.tx,Et.ty,Et.pow)&&I.set&&(I.set.gone=!0))}var Bo=()=>I&&I.ball.owner===I.p[I.ctl];function wT(){let i=It("#stick"),t=It("#knob");for(let l of["pointerdown","pointerup","touchend","keydown"])addEventListener(l,()=>xf(),{passive:!0});It("#pad").addEventListener("pointerdown",l=>{zl===null&&(l.preventDefault(),zl=l.pointerId,It("#pad").setPointerCapture(zl),i.style.left=l.clientX+"px",i.style.top=l.clientY+"px",i.dataset.x=l.clientX,i.dataset.y=l.clientY,i.classList.add("on"))}),It("#pad").addEventListener("pointermove",l=>{if(l.pointerId!==zl)return;let A=l.clientX-i.dataset.x,u=l.clientY-i.dataset.y,h=xi(A,u),f=52;h>f&&(A*=f/h,u*=f/h),t.style.transform=`translate(${A}px,${u}px)`;let d=h<8?0:1;Ie.jx=A/f*d,Ie.jy=u/f*d});let e=l=>{l.pointerId===zl&&(zl=null,Ie.jx=Ie.jy=0,t.style.transform="",i.classList.remove("on"))};It("#pad").addEventListener("pointerup",e),It("#pad").addEventListener("pointercancel",e);let n=It("#shoot"),s=null,r,o;n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),n.setPointerCapture(l.pointerId),s=l.pointerId,r=l.clientX,o=l.clientY,n.classList.add("dn"),Ym()}),n.addEventListener("pointermove",l=>{l.pointerId===s&&Et.on&&(Et.dx=l.clientX-r,Et.dy=l.clientY-o)});let a=l=>{l.pointerId===s&&(s=null,n.classList.remove("dn"),td(l.type==="pointerup"))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),Jm=qx(It("#sprint"),()=>{I&&Vt==="play"&&(qt.tap(),Wl())}),It("#skill").addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),Km()});let c=It("#pass");c.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),c.setPointerCapture(l.pointerId),c.classList.add("dn"),qm()});for(let l of["pointerup","pointercancel"])c.addEventListener(l,()=>{c.classList.remove("dn"),ed(l==="pointerup")});It("#skip").addEventListener("click",()=>{Vt==="replay"?G1():Vt==="goal"&&(kr=99)}),addEventListener("keydown",l=>{l.repeat||(gn[l.code]=1,Vt==="play"&&I?(["Space","KeyJ"].includes(l.code)&&(l.preventDefault(),Ym()),l.code==="KeyK"&&qm(),l.code==="KeyL"&&Km(),(l.code==="Escape"||l.code==="KeyP")&&Hl(!Po)):l.code==="Space"&&It("#skip").click())}),addEventListener("keyup",l=>{gn[l.code]=0,l.code==="KeyK"&&ed(),["Space","KeyJ"].includes(l.code)&&td()}),document.addEventListener("visibilitychange",()=>{document.hidden&&BA&&RA(),gm(document.hidden),document.hidden&&Vt==="play"&&I&&Hl(!0)}),document.addEventListener("contextmenu",l=>l.preventDefault()),It("#pause").onclick=()=>Hl(!Po)}var Gl=()=>I&&I.phase==="play"&&I.set&&I.set.p.team===0?I.set:null;function Ym(){if(!(!I||Vt!=="play"||I.phase!=="play")){if(I.set){let i=Gl();i&&i.direct?i.t>.25&&!i.gone&&d1():i&&I.take("main",Ie.mx,Ie.mz)&&Wl();return}Bo()?d1():I.ask("shot")?(qt.tap(),Wl()):I.tackle(I.p[I.ctl],xi(I.ball.x-I.p[I.ctl].x,I.ball.z-I.p[I.ctl].z)>1.4)}}function qm(){if(!(!I||Vt!=="play"||I.phase!=="play")){if(Et.on&&(Et.on=!1),I.set){Gl()&&I.take("short",Ie.mx,Ie.mz)&&Wl();return}Bo()?Gs={t:0}:I.ask("pass")?Wl():I.switchTo()}}var Gs=null,bT=.22;function ed(i=!0){let t=Gs;Gs=null,!(!t||!i||!I||Vt!=="play"||!Bo())&&I.pass(I.p[I.ctl],Ie.mx,Ie.mz,t.t>bT?"high":"low")}var Wl=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch{}};function Km(){!I||Vt!=="play"||I.phase!=="play"||I.set||(Bo()?I.skill(I.p[I.ctl]):I.tackle(I.p[I.ctl],!0)&&Wl())}var Jm={hold:!1,tap:0},_T=()=>Vt==="play"&&(Jm.hold||Jm.tap>0||!!gn.ShiftLeft||!!gn.ShiftRight),U1=()=>a0()?.24:.12,N1=()=>Et.on&&Et.t>U1();function MT(){let i=Ie.jx||0,t=Ie.jy||0;(gn.ArrowLeft||gn.KeyA)&&(i-=1),(gn.ArrowRight||gn.KeyD)&&(i+=1),(gn.ArrowUp||gn.KeyW)&&(t-=1),(gn.ArrowDown||gn.KeyS)&&(t+=1),Et.on&&(gn.ArrowLeft||gn.ArrowRight||gn.ArrowUp||gn.ArrowDown||gn.KeyA||gn.KeyD||gn.KeyW||gn.KeyS)&&(Et.dx+=i*3,Et.dy+=t*3);let e=xi(i,t);e>1&&(i/=e,t/=e);let n=Vt==="play"&&va();n&&n.team&&n.kind==="penalty"?(Ie.mx=i,Ie.mz=t):a0()&&!N1()&&!(n&&!n.team)?(Ie.mx=-t,Ie.mz=i):(Ie.mx=-i,Ie.mz=-t),Ie.aim=Et.on,Ie.auto=z1,Ie.run=_T()}var nd=0,TA=null,kn=[],ST=230,ze=null,TT=19,l0=TT*7+4,wa=2*ie*(M.N+3)+7+2*l0,p1=new ln,Vf=new ln,Nm=new U;function ET(i){let t=kn.length>=ST?kn.shift():new Float32Array(wa+1),e=0;for(let n=0;n<2*ie;n++)t.set(Ze[n].pose,e),e+=M.N,t.set(Ze[n].at,e),e+=3;t[e++]=on.position.x,t[e++]=on.position.y,t[e++]=on.position.z,t[e++]=on.quaternion.x,t[e++]=on.quaternion.y,t[e++]=on.quaternion.z,t[e++]=on.quaternion.w;for(let n of[ie-1,2*ie-1]){let s=Ze[n].pl;t[e]=Ze[n].kw>0?1:0,t[e]&&(t[e+1]=s.group.position.x,t[e+2]=s.group.position.z,t[e+3]=s.group.rotation.y,s.bones.forEach((r,o)=>{r.position.toArray(t,e+4+o*7),r.quaternion.toArray(t,e+7+o*7)})),e+=l0}t[wa]=i,kn.push(t),nd++}function O1(){let i=0,t=kn.length-1,e=TA&&TA.by===I.scorer.id&&nd-TA.n<kn.length-8?TA:null;e&&(t=kn.length-1-(nd-e.n));let n=e?e.high?.75:1:2.35;for(;t>0&&i<n;)i+=kn[t][wa],t--;let s=I.scorer.id,r=kn[Math.min(kn.length-1,t+Math.max(1,(kn.length-t)*.35|0))],o=s*(M.N+3)+M.N,a=e?e.x:r[o],c=e?e.z:r[o+1],l=I.scorer.team?-1:1;ze={i:t,u:0,hi:e&&e.high?.45:0,x:a,z:c,g:l,side:a>0?-1:1,t:0,by:s},Vt="replay",Ms=!0;for(let A of Ze)A.pl.mat.userData.u.blink.value=0,A.pl.mat.userData.u.smile.value=.2;oi.clear(),Ro("replay"),en.u.hype.value=.8}var m1=pi();function CT(i){ze.t+=i;let t=1,e=on.position,n=xi(e.x-ze.x,e.z-ze.z),s=ze.t<2.6?.38:.5;for(ze.u+=i*s;ze.i<kn.length-1&&ze.u>=kn[ze.i+1][wa];)ze.u-=kn[ze.i+1][wa],ze.i++;if(ze.i>=kn.length-1||ze.t>6.4)return G1();let r=kn[ze.i],o=kn[ze.i+1],a=rd(ze.u/(o[wa]||.016)),c=0;for(let d=0;d<2*ie;d++){for(let g=0;g<M.N;g++)m1[g]=r[c+g]+(o[c+g]-r[c+g])*a;c+=M.N,Ze[d].pose.set(m1),Ze[d].pl.set(Ze[d].pose,Yn(r[c],o[c],a),Yn(r[c+1],o[c+1],a),r[c+2]+uT(r[c+2],o[c+2])*a),c+=3}e.set(Yn(r[c],o[c],a),Yn(r[c+1],o[c+1],a),Yn(r[c+2],o[c+2],a)),on.quaternion.set(r[c+3],r[c+4],r[c+5],r[c+6]).slerp(p1.set(o[c+3],o[c+4],o[c+5],o[c+6]),a);{let d=c+7;for(let g of[ie-1,2*ie-1]){if(r[d]&&o[d]){let p=Ze[g].pl;p.group.position.set(r[d+1],0,r[d+2]),p.group.rotation.set(0,r[d+3],0),p.tilt.position.set(0,0,0),p.tilt.rotation.set(0,0,0),p.bones.forEach((m,w)=>{let x=d+4+w*7;m.position.fromArray(r,x).lerp($f.fromArray(o,x),a),m.quaternion.fromArray(r,x+3).slerp(p1.fromArray(o,x+3),a)})}d+=l0}}let l=ze.x,A=ze.z,u=ze.g;(e.z-A)*u>2.2&&!ze.cut&&(G*u-e.z)*u<5.5&&(ze.cut=!0,Ms=!0),ze.cut?(Oe.set(ze.side*3,1.5,u*(G-3.9)),hn.set(Yn(0,e.x,.7),Yn(.8,e.y,.6),u*G),ya(i,{p:Oe,t:hn,f:zi()?62:44,k:7})):(Oe.set(l+ze.side*(zi()?2.5:3.1),(zi()?.62:.75)+ze.hi*1.3,A+u*1.5),hn.set(Yn(l,e.x,.55),(zi()?.62:.8)+ze.hi+(ze.hi?0:e.y*.2),Yn(A,e.z,.55)),ya(i,{p:Oe,t:hn,f:zi()?52:39,k:6}));let f=xi(o[c]-r[c],o[c+1]-r[c+1],o[c+2]-r[c+2])/(o[wa]||.016);oi.push(e.x,e.y,e.z,f>10?1:0)}function G1(){Vt==="replay"&&(ze=null,oi.clear(),kn.length=0,PT())}function PT(){let i=I.restart();Vt="play",Ms=!0,Ro(i?"play":"");for(let t of Ze)t.kw=0,t.on=null,t.H.fade=null,t.H.last=null}var kr=0,ji=.12,Kf=0,H1=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];function id(i){Ta.emit(0,0,0,130,()=>({x:(Math.random()-.5)*11,y:3.4+Math.random()*3,z:i+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:H1[Math.random()*6|0]}))}var Qf=(i,t,e,n="#cfd6ff")=>Ta.emit(0,0,0,e,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:t+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n})),Jf="",ga="",Zm=!1,BT=()=>I.score[0]-I.score[1];function RT(i){let t=i.p!==void 0&&I.p[i.p]&&I.p[i.p].team===0;switch(i.type){case"shot":Jf=i.style==="header"||i.style==="volley"?i.style:ga,ga="",t&&Fn("shot");break;case"pass":ga="";break;case"cross":ga="",t&&Fn("cross");break;case"out":Fn(i.kind==="corner"?i.team?"cornerthem":"corner":i.kind==="goalkick"?"goalkick":"throw");break;case"foul":Fn(i.kind==="penalty"?i.team?"penaltythem":"penalty":"foul");break;case"set":ga=i.kind==="penalty"?"penalty":I.set&&I.set.direct?"free":"",ga==="free"&&!i.team&&Fn("free");break;case"post":Fn("post");break;case"save":Fn("save");break;case"miss":Fn("miss");break;case"block":i.wall&&Fn("wall");break;case"tackle":case"steal":t&&i.won!==!1&&Fn("steal");break;case"skill":t&&Fn("skill");break;case"ten":Zm||(Zm=!0,Fn("last"));break;case"golden":Fn("golden");break;case"goal":um(!i.team,i.team?"":(e=>e===1?$t?"":hs(X,$t)[1].name:(hs(X,$t)[e]||{}).name)(i.by),Jf,I.score),Jf="";break;case"end":{let e=i.win?"win":BT()===0?"draw":"lose";setTimeout(()=>Fn(e,Math.random()<.5?["emma"]:[]),900);break}}}function IT(){for(let i of I.events){let t=I.ball;if(gt){if(t3(i),i.type==="goal"){qt.net(),qt.goal(),en.hitNet(i.team?-1:1,t.x,t.y,.55);continue}if(["ten","golden","end","whistle"].includes(i.type))continue}else RT(i);switch(i.type){case"whistle":qt.whistle();break;case"shot":{let e=I.p[i.p];TA={by:i.p,x:e.x,z:e.z,n:nd,high:i.style==="header"||i.style==="volley"}}qt.kick(i.pow),tn.shake=.05+.12*i.pow,ji=Fi(ji,.55),Qf(t.x,t.z,8),oi.clear(),oi.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),I.p[i.p].team===0&&ws({curl:"CURLER",chip:"CHIP",dip:"DIPPER",header:"HEADER!",volley:"VOLLEY!"}[i.style]||"POWER SHOT",i.kmh+" km/h");break;case"pass":qt.pass(),I.ball.target&&I.ball.target.team===0&&qt.call();break;case"throw":qt.pass();break;case"out":qt.whistle(),Et.on=!1,Gs=null,ws({throw:"THROW-IN",corner:"CORNER",goalkick:"GOAL KICK"}[i.kind],i.team?I.rv.name:$t?"Your crew":zr(X,0)),i.kind==="corner"&&(ji=Fi(ji,.5));break;case"foul":qt.whistle(),Et.on=!1,Gs=null,ws(i.kind==="penalty"?"PENALTY!":"FOUL!",i.team?I.rv.name:$t?"Your crew":zr(X,0)),i.direct&&(ji=Fi(ji,.7));break;case"set":i.kind==="penalty"?ws(i.team?"PICK A SIDE":"YOUR PENALTY",i.team?"Lean the stick for your keeper":"Hold Shoot, slide to a corner, let go"):I.set&&I.set.direct&&ws(i.team?"FREE KICK":"YOUR FREE KICK",i.team?I.rv.name:"Over the wall, or round it");break;case"cut":Ms=!0,oi.clear();break;case"cross":qt.kick(.5),ji=Fi(ji,.5),oi.clear(),oi.material.uniforms.c.value.set("#ffffff"),Qf(t.x,t.z,6),I.p[i.p].team===0&&ws(i.low?"LOW CROSS":"CROSS","");break;case"trap":qt.tap();break;case"bounce":qt.bounce(i.v);break;case"wall":qt.wall(i.v);break;case"fence":qt.fence(i.v);break;case"post":qt.post(),qt.ooh(),tn.shake=.12,ws("POST!","");break;case"dive":qt.dive();break;case"save":case"catch":qt.save(),i.type==="save"&&(qt.ooh(),Qf(t.x,t.z,6),ws(i.punch?"PUNCHED!":"SAVED!",""));break;case"miss":qt.ooh();break;case"block":qt.bounce(6),i.wall&&(qt.ooh(),ws("OFF THE WALL",""));break;case"slide":qt.tackle();{let e=I.p[i.p];Qf(e.x,e.z,12)}break;case"tackle":case"steal":i.won!==!1&&(qt.tackle(),I.p[i.p].team===0&&i.won!==!1&&ws("STOLEN!",""));break;case"skill":qt.skill();{let e=I.p[i.p];Ta.emit(0,0,0,14,()=>({x:e.x,y:.2+Math.random()*.5,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:H1[Math.random()*6|0]}))}break;case"ten":qt.tick();break;case"golden":qt.whistle(2),qt.chant(),ws("GOLDEN GOAL","next goal wins");break;case"goal":{qt.net(),qt.goal(),ji=1,tn.shake=.2,en.hitNet(i.team?-1:1,t.x,t.y,.55),id(i.team?-G+3:G-3),kr=0,Vt="goal",Pl("goal"),i.team||setTimeout(()=>qt.chant(),1500),Et.on=!1,It("#pop").classList.remove("go"),It("#gt").textContent=i.team?I.rv.name.toUpperCase()+" SCORE":i.by===1?"YOU SCORED!":hs(X,$t)[i.by].name.toUpperCase()+" SCORES",Ro("goal"),A0();break}case"end":qt.whistle(3),Pl("end"),Kf=0,Vt="end",Ro(""),Ms=!1,FA("Menu"),i.win?(setTimeout(()=>qt.win(),700),ji=1,id(0)):setTimeout(()=>qt.lose(),700);break}}I.events.length=0}function ws(i,t){let e=It("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}var Om=new U,DT=new Xt,LT=new U,FT=new ln;function zT(i){let t=I.ball;Om.copy(on.position),on.position.set(t.x,t.y,t.z);let e=t.x-Om.x,n=t.z-Om.z,s=xi(e,n);s>1e-5&&s<2&&(Nm.set(n/s,0,-e/s),Vf.setFromAxisAngle(Nm,s/lt),on.quaternion.premultiply(Vf)),t.curl&&(Vf.setFromAxisAngle(Nm.set(0,1,0),Math.sign(t.curl)*i*26),on.quaternion.premultiply(Vf));let r=xi(t.vx,t.vy,t.vz);oi.push(t.x,t.y,t.z,!t.owner&&r>9.5?rd((r-9)/5):0)}function kT(i){gt&&gt.spot?($f.set(0,0,0),kl.visible=!0,kl.position.set(gt.spot[0],.02,gt.spot[1]),kl.scale.setScalar(2.2+.25*Li(performance.now()/160))):kl.visible=!1;let t=I.p[I.ctl],e=Vt==="play";Ol.visible=Eo.visible=e,e&&(Ol.position.set(t.x,.015,t.z),Ol.scale.setScalar(1+.06*Li(performance.now()/160)),Eo.position.set(t.x,1.98+.05*Li(performance.now()/200),t.z),Eo.visible=!Et.on&&!(t.act&&t.act.type==="strike")),Os.visible=!1;let n=I.ball.target;if(e&&n&&n.team===0&&!I.ball.owner?(Os.visible=!0,Os.position.set(n.x,.014,n.z),Os.scale.setScalar(1.25+.15*Li(performance.now()/70)),n.go&&I.ball.air&&Os.position.set(n.go.bx,.014,n.go.bz)):Os.scale.setScalar(1),e&&(Bo()||Gl())&&!Et.on){let s=I.pick(Gl()?Gl().p:t,Ie.mx,Ie.mz);s&&(Os.visible=!0,Os.position.set(s.x,.014,s.z))}if(us.visible=bs.visible=Et.on&&Et.t>.1,us.visible){let s=I.path(t,Et.tx,Et.ty,Et.pow),r=s.style==="curl"?"#19e0ff":s.style==="chip"?"#b6ff2e":"#ffc02e";us.material.color.set(r),bs.children[0].material.color.set(r),s.pts.forEach((c,l)=>{let A=.55+.75*(1-l/22)+.18*Li(performance.now()/90-l*.7);us.setMatrixAt(l,DT.compose($f.set(c[0],c[1],c[2]),FT,LT.setScalar(l?A:.001)))}),us.instanceMatrix.needsUpdate=!0,bs.position.set(Et.tx,Et.ty,G-.02),bs.children[0].scale.setScalar(1+I.wobble(t,Et.tx,Et.pow)*2.6);let o=Math.round(PA(e0(Et.tx-t.x,G-t.z))*180/_s),a=Math.round(xi(Et.tx-t.x,G-t.z));It("#how").innerHTML=`<b style="color:${r}">${s.style==="curl"?"INSIDE OF THE FOOT":s.style==="chip"?"UNDER THE BALL":s.style==="dip"?"OVER THE WALL":"LACES"}</b><span>Shot angle ${o}\xB0 \xB7 ${a} m</span>`,It("#pw i").style.width=Et.pow*100+"%"}It("#aim").hidden=!us.visible,It("#btns").classList.toggle("aiming",us.visible)}function UT(){let i=0,t=(e,n,s,r)=>{let o=Mo[i++];o.visible=!0,o.position.set(e,.009,n);let a=Fi(0,1-s*1.6);o.scale.set(r,1,r),o.material.opacity=a};for(let e of Ze){let n=e.pl.group.position,s=e.pl.group.rotation.y,r=e.pose;for(let o of[M.L,M.R]){let a=r[o],c=r[o+2]+.03;t(n.x+a*To(s)+c*Li(s),n.z-a*Li(s)+c*To(s),r[o+1]-.085+r[M.ry],.42)}}for(I&&t(on.position.x,on.position.z,(on.position.y-lt)*.35,.42);i<Mo.length;i++)Mo[i].visible=!1}var g1=0,Wf=0,Xf=0,Gm=1,V1=1;function Q1(i){requestAnimationFrame(Q1);let t=$i(.5,(i-g1)/1e3||.016),e=$i(.05,t);if(g1=i,!document.hidden&&(c0(e),Wm(),(Vt==="play"||Vt==="menu")&&(Wf+=t,Xf++),Xf>=45||Wf>1.3)){let n=Wf/Xf;Wf=Xf=0,V1=n,Gm>0?Gm--:n>.0265&&sn<Nr.length-1&&(sn=Math.min(Nr.length-1,sn+(n>.045?2:1)),Gm=1,ar(Sa,String(sn)),IA())}}var W1=()=>{let i=I.p[I.ctl];return i.act&&i.act.first&&!i.act.hit&&i.act.kind==="shot"||I.ball.air&&I.ball.last&&I.ball.last.team===0&&G-i.z<10&&!!I.hint()},Ul=0,Hm=!1;function c0(i){if(vT(i),Vt==="menu")return HT(i);if(!I||Po)return;MT(),_o>0&&!va()&&(_o-=i,!I.ball.shot&&_o>.75&&(_o=.75),_o<=0&&(SA=null)),Gs&&(Gs.t+=i,Bo()?Gs.t>.55&&ed():Gs=null),va()&&!va().team&&Et.on?Hm=!0:Et.on&&(Hm=N1()),Et.on&&(Et.t+=i,k1(),Bo()?Et.t>(I.set?7:2.6)&&td():Et.on=!1);let t=I.p[I.ctl],e=I.p.find(o=>o.team===0&&o.act&&o.act.type==="strike"&&o.act.shot),n=Vt==="goal"?kr<.7?.45:1:Et.on&&Et.t>.12?.16:e&&e.act.t<gs[e.act.style]+.05&&e.act.pow>.5?.55:Vt==="play"&&W1()?.62:1;EA+=(n-EA)*$i(1,i*16);let s=i*EA;if(Vt!=="replay"){Ul+=s;let o=1/90,a=0;for(;Ul>=o&&a++<8;)I.step(o,Ie),Ul-=o;a>8&&(Ul=0);for(let c of I.p)Ze[c.id].update(c,s);if(zT(s),(Vt==="play"||Vt==="goal"&&kr<.75)&&ET(s),I.events.length&&IT(),gt&&(e3(s),!gt))return}if(Vt==="play")ya(i,Et.on&&Et.t>U1()&&!va()?f1(t,Et.tx):e&&e.act&&e.act.shot&&!e.act.first&&e.act.t<.62&&(!a0()||Hm)&&!va()?f1(e,e.act.shot.tx):u1());else if(Vt==="goal"){if(kr+=i,kr<.8)ya(i,{...u1(),k:3});else{I.cele||(I.cele=!0,I.celebrate());let o=I.scorer,a=.6+kr*.35,c=[Li(o.yaw),To(o.yaw)];Oe.set(o.x+Li(o.yaw+a)*3.4,1.5,o.z+To(o.yaw+a)*3.4),Oe.x=Fi(-yt+.4,$i(yt-.4,Oe.x)),Oe.z=Fi(-G+.5,$i(G-.5,Oe.z)),hn.set(o.x,.95,o.z),ya(i,{p:Oe,t:hn,f:zi()?56:40,k:kr<.86?60:5})}kr>2.9&&(I.cele=!1,O1())}else if(Vt==="replay")CT(i);else if(Vt==="end"){Kf+=i;let o=I.p[1],a=o.yaw+.4+Kf*.18;Oe.set(o.x+Li(a)*3.6,1.45,o.z+To(a)*3.6),Oe.x=Fi(-yt+.4,$i(yt-.4,Oe.x)),hn.set(o.x,zi()?.75:.95,o.z),ya(i,{p:Oe,t:hn,f:zi()?58:40,k:4}),Kf>1.5&&!od&&n3()}for(let o of Ze){let a=o.pl.group;a.visible=Vt==="end"||xi(a.position.x-nn.position.x,a.position.z-nn.position.z)>1.7||nn.position.y>4}Vt!=="replay"?kT(i):Ol.visible=Os.visible=Eo.visible=us.visible=bs.visible=!1,Vt==="play"&&OT(i),UT(),oi.draw(nn),Ta.update(Vt==="replay"?i*.4:s),ji=Fi(.12+(I.ball.z>5?.12:0),ji-i*.22),en.u.hype.value+=(ji-en.u.hype.value)*$i(1,i*6),wf(ji),Vt==="play"&&!Po&&!gt&&Cx(!$t&&I.ball.owner===I.p[1]?gA().name:""),Vt==="play"&&(Pl(I.golden||I.clock<=15?"hot":"play"),NT(s)),en.update(s,tn.t.lengthSq()?{x:I.ball.x,z:Fi(-G,$i(G,Yn(tn.t.z,I.ball.z,.5)))}:I.ball);let r=nn.position.z>-G+.1;for(let o of en.near)o.visible=r;A0()}var v1=0,Vm=9;function NT(i){let t=I.p[I.ctl],e=Math.floor(t.ph*2);e!==v1&&(v1=e,t.v>1.5&&qt.step(rd(t.v/5.5))),Vm-=i,Vm<0&&(Vm=9+Math.random()*9,(Math.random()<.65?qt.clap:qt.chant)())}var x1=0;function OT(i){if((x1-=i)>0)return;x1=.1;let t=It("#radar"),e=zi(),n=e?144:264,s=e?220:172;(t.width!==n||t.height!==s)&&(t.width=n,t.height=s);let r=t.getContext("2d"),o=8,a=(l,A)=>e?[n/2-l/yt*(n/2-o),s/2-A/G*(s/2-o)]:[n/2+A/G*(n/2-o),s/2-l/yt*(s/2-o)];r.clearRect(0,0,n,s),r.strokeStyle="#ffffff55",r.lineWidth=2,r.strokeRect(o,o,n-2*o,s-2*o),r.beginPath(),e?(r.moveTo(o,s/2),r.lineTo(n-o,s/2)):(r.moveTo(n/2,o),r.lineTo(n/2,s-o)),r.stroke();let c=(l,A,u,h)=>{let[f,d]=a(l.x,l.z);r.beginPath(),r.arc(f,d,A,0,7),r.fillStyle=u,r.fill(),h&&(r.lineWidth=3,r.strokeStyle=h,r.stroke())};for(let l of I.p)l.team&&c(l,6,Re.kit.a,"#0b102e");for(let l of I.p)l.team||c(l,l.id===I.ctl?8:6,Co().a,l.id===I.ctl?"#d6ff3a":"#ffffff");c(I.ball,5,"#ffffff","#0b102e")}var GT=(i,t)=>{let e=t?(Bl[i.pw&&i.pw.move]||["SKILL"])[0]:"SLIDE";It("#skill b").textContent=e,It("#skill").classList.toggle("long",e.length>5)},sd="",y1=null;function A0(){let i=Gl(),t=Bo()||!!i,e=Math.ceil(I.clock),n=I.p[I.ctl],s=Vt==="play"&&!t?y1=I.hint()||(I.want&&I.want.kind==="shot"||n.act&&n.act.first?y1:null):null,r=t&&!i&&I.wide(n,Ie.mz),o=!t&&I.ball.target===n,a=[I.score,e,t,s,r,o,i&&i.kind,!!I.set,I.golden,Math.ceil((I.p[I.ctl].skillCool||0)*4),Math.round((n.en??1)*24),!!n.sprint,!!n.tired,n.id].join();if(a===sd)return;sd=a,It("#s0").textContent=I.score[0],It("#s1").textContent=I.score[1],It("#clk").textContent=I.golden?"GOLD":(e/60|0)+":"+String(e%60).padStart(2,"0"),It("#clk").classList.toggle("hot",e<=10);let c=It("#btns");c.classList.toggle("def",!t&&!s),c.classList.toggle("hit",!!s),c.classList.toggle("wide",r),c.classList.toggle("setp",!!i),c.classList.toggle("dir",!!i&&!!i.direct),c.classList.toggle("off",!!(I.set&&I.set.direct&&I.set.team)),It("#shoot b").textContent=i?i.direct?"SHOOT":{throw:"THROW",corner:"CROSS",goalkick:"KICK",freekick:"KICK"}[i.kind]:t?"SHOOT":s||"TACKLE",It("#pass b").textContent=r?"CROSS":t||o?"PASS":"SWITCH",GT(n,t),It("#skill").style.setProperty("--cd",rd(t?(n.skillCool||0)/2.4:(n.cool||0)/1.15));let l=It("#sprint");l.style.setProperty("--en",n.en??1),l.classList.toggle("on",!!n.sprint),l.classList.toggle("low",!!n.tired||(n.en??1)<.28)}function Ro(i){document.body.dataset.ui=i,It("#hud").hidden=!i,It("#goal").hidden=i!=="goal",It("#skip").hidden=!(i==="goal"||i==="replay"),It("#rep").hidden=i!=="replay"}function Hl(i){Vt!=="play"&&i||(Po=i,Gs=null,i?(Et.on=!1,ki(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><button data-a="how">How to play</button><div class="row"><button data-a="mus">${X.music?"Music: on":"Music: off"}</button><button data-a="snd">${X.sound?"Sound: on":"Sound: off"}</button>${dm()}</div><button data-a="quit">Leave match</button>`)):ki(""))}var ki=i=>{let t=It("#sheet");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.hidden=!i},ba=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_a=(i,t,e=44)=>`<svg class="crest" width="${e}" height="${e}" viewBox="0 0 44 44" aria-hidden="true"><path d="M4 5h36v18c0 9-8 14-18 18C12 37 4 32 4 23z" fill="${i.a}" stroke="#fff" stroke-width="2.5"/><path d="M22 6.5h16.700V23c0 8-7 12.500-16.700 16.400z" fill="${i.b}"/><text x="22" y="28" text-anchor="middle" font-family="Lilita One" font-size="18" fill="#fff" stroke="#10142e" stroke-width="4" paint-order="stroke">${t}</text></svg>`,So=i=>i.split(" ").map(t=>t[0]).join("").slice(0,2),Di="home",rr=0;var w1=0,bo={x:0,z:2},Yl=i=>{Hs||ar(Qm,i?String(sn):null)};addEventListener("pagehide",()=>Yl(!1));document.addEventListener("visibilitychange",()=>Yl(!document.hidden&&!!I));L1.addEventListener("webglcontextlost",i=>{i.preventDefault(),Po=!0,sn=Math.min(Nr.length-1,sn+2),ar(Sa,String(sn)),Yl(!1),ki('<h2>The picture stopped</h2><p>Your phone needed a rest. The game will start again, a little lighter.</p><button class="big" data-a="reload">Start again</button>')});function Ur(i="home"){Yl(!1),Pl("menu"),o0(),I=null,Vt="menu",Ro(""),Po=!1,Ms=!0,ki(""),oi.clear(),Ol.visible=Os.visible=kl.visible=Eo.visible=us.visible=bs.visible=!1,It("#aim").hidden=!0,It("#coach").hidden=!0,document.body.classList.remove("drill"),gt=null,It("#pop").classList.remove("go"),Di=i,Xl(As[X.season.div].place),xa(),vn(),FA("Menu")}function xa(){for(let e of Ze)e.dispose();Ze=[],qf=null;let i=[1,2,4,3,9],t=[ie-1,0,5,6,7,8];Ze=[...i,...t].map((e,n)=>{let s=new yl({...I1(e),tex:n<5&&!r0?1:.5}),r=n<5,o=r?n:n-5;return s.sx=r?[0,-1.5,1.5,-.75,.75][o]:(o-2.5)*.78,s.sz=r?0:-.95,s.pl.detail(sn<2&&r),s})}function HT(i){w1+=i,Ze.forEach((s,r)=>{s.time+=i;let o=s.time;s.t.set(pi()),_n(s.t,o,1,.05*r),s.t[M.AL+1]=s.t[M.AR+1]=.22,s.t[M.AL+3]=s.t[M.AR+3]=.5,s.t[M.hyaw]=.12*Li(o*.5+r),$s(s.pose,s.pose,s.t,1-Yf(-i*10)),s.pl.mat.userData.u.smile.value=.6,s.pl.face(0,i),s.pl.set(s.pose,bo.x+s.sx,bo.z+s.sz,_s+(s.sx?-.1*s.sx:0))}),on.position.set(bo.x+.62,lt,bo.z-.35);let t=bo,e=zi(),n=Di==="home"||Di==="table";Oe.set(t.x+(e?0:1.7)+.25*Li(w1*.25),1.55,t.z-(e?7.6:5.7)),hn.set(t.x+(e?0:1.7),e?n?.1:-.55:.95,t.z),ya(i,{p:Oe,t:hn,f:e?54:36,k:4});{let s=0;for(let o of Ze){let a=Mo[s++];a.visible=!0,a.position.set(bo.x+o.sx,.009,bo.z+o.sz),a.scale.set(.8,1,.6),a.material.opacity=.6}let r=Mo[s++];for(r.visible=!0,r.position.set(on.position.x,.009,on.position.z),r.scale.set(.42,1,.42),r.material.opacity=.7;s<Mo.length;s++)Mo[s].visible=!1}oi.push(0,-9,0,0),oi.draw(nn),Ta.update(i),en.u.hype.value=.14,en.update(i,t);for(let s of en.near)s.visible=!1;wf(.09)}var VT=[["home","Match"],["team","Team"],["cards","Cards"],["cup","Cup"],["table","Table"],["club","Club"]],sr=(i,t)=>`<span class="sk"><em>${i}</em><i style="--v:${Math.min(1,t/10)}"></i></span>`,jm=i=>i.you?(t=>sr("SHO",t.shot)+sr("DRI",t.dribble)+sr("PAS",t.pass)+sr("SPD",t.speed))(Lr()):i.role==="Keeper"?sr("SAVE",i.sk.save)+sr("PAS",i.sk.pass):sr("SHO",i.sk.shot)+sr("DRI",i.sk.dribble)+sr("PAS",i.sk.pass)+sr("SPD",i.sk.speed),QT={Striker:"ST",Winger:"WNG",Midfielder:"MID",Defender:"DEF",Keeper:"GK"},$m=()=>!!Us();function Zf(i,t={}){let e=i.tier||"c",n=i.role==="Keeper",s=i.sk,r=n?[["SAV",s.save],["PAS",s.pass],["SPD",s.speed]]:[["SHO",s.shot],["DRI",s.dribble],["PAS",s.pass],["SPD",s.speed]],o=i.level||1,a=t.b?"button":"div";return`<${a} class="card3 t-${e} ${t.lock?"locked":""} ${t.price?"forsale":""} ${t.b?"":"full"}" ${t.b?`data-card="${i.id}" aria-label="${i.name}, ${i.role}, rating ${Ns(i)}${t.lock?", locked":""}"`:""}><span class="top"><b>${t.lock?"?":Ns(i)}</b><small>${QT[i.role]}</small></span><img src="cards/${i.id}.webp?v=1" alt="" width="320" height="373" loading="lazy"><span class="nm">${t.lock?"Level "+t.lock:i.name}</span>${t.b?t.price?`<em class="pr">${t.price}</em>`:t.lock?"":`<span class="pips">${b1(o)}</span>`:`<span class="nick">${i.nick||i.role}</span><span class="st">${r.map(([c,l])=>`<i><u>${c}</u><b>${Math.round(l*10)}</b></i>`).join("")}</span>${(c=>c?`<span class="pow"><b>${go[c][0]}</b>${go[c][1]}</span>`:`<span class="pow"><b>${go[Tm(i)][0]}</b>Opens at level ${Df}</span>`)(yo(i))}<span class="pips">${b1(o)}</span>`}</${a}>`}var t0=i=>i.you?WT(i):`<img class="pic t-${i.tier||"c"}" src="cards/${i.id}.webp?v=1" alt="" width="64" height="75" loading="lazy">`,b1=i=>Array.from({length:Dl},(t,e)=>`<s class="${e<i?"on":""}"></s>`).join(""),_1=(i,t)=>{let e=wA(i);if(!e)return"";let n=yo(i),s=t&&yo(t);return`<div class="mvline"><b>${Bl[e][1]}</b> <span class="st5">${Wx(bA(i),5)}</span><small>${t?s!==n?`Next level opens <b>${go[s][0]}</b>`:"Upgrade: the move works more often"+(n?" and "+go[n][0].toLowerCase()+" gets stronger":""):Bl[e][2]}</small></div>`};function CA(i,t={}){let e=Ri(i),n=xo(X,e),s=X.own.includes(i),r=vo.indexOf(e),o=s?Rf(X,e):0,a=hs(X).some(l=>l.id===i),c=o?xo({...X,lv:{...X.lv,[i]:Ll(X,i)+1}},e):null;ki(`<div class="cardbox ${t.fx||""}">${Zf(n)}<div class="acts">${t.fx==="reveal"?`<h2 class="win">${e.tier==="l"?"A legend!":"New player!"}</h2>`:""}${s?`${o?`<button class="big" data-up="${i}" ${X.coins<o?"disabled":""}>Upgrade \xB7 ${o} coins</button>${_1(n,c)}<p class="tip">${X.coins<o?`You have ${X.coins}. Win matches for more.`:`Rating ${Ns(n)} \u2192 ${Ns(c)}`}</p>`:`${_1(n)}<p class="tip"><b>Top level!</b> This card can\u2019t get any better.</p>`}${a?'<p class="tip">In your eleven.</p>':`<button data-into="${i}">Put in the team</button>`}`:e.cost?`<button class="big" data-sign="${i}" ${X.coins<e.cost?"disabled":""}>Sign \xB7 ${e.cost} coins</button><p class="tip">You have ${X.coins} coins.</p>`:`<p class="tip">${$m()?`A gift when you reach level ${r+1} in the app.`:`A gift after ${r*3} wins.`}</p>`}<button data-a="shut">Close</button></div></div>`)}function X1(){let i=yA(X);!i||!fa(X)||(ki(`<div class="pack t-${i.tier}"><button data-a="open" aria-label="Open the pack"><b>KICKADEMY</b><i></i><span>${Bf[i.tier].name.toUpperCase()}</span></button><p class="tip">Tap the pack</p></div>`),qt.skill())}function Y1(){let i=It(".pack");if(!i||i.classList.contains("tear"))return;i.classList.add("tear"),qt.whistle&&qt.tackle();let t=Sm(X);Ii(),setTimeout(()=>{!t||Vt!=="menu"||(qt.win(),qt.goal(),id(bo.z-3),vn(),CA(t.id,{fx:"reveal"}))},Hs?0:650)}var zA=Dx(Ss,()=>Xn.environment),h0=(i,t,e)=>({...i,...t,number:e||10,name:"",boots:i.boots||s0[(e||0)%8]}),WT=i=>{let t=i.role==="Keeper",e=Co();return zA.img("p"+i.id+(i.you?gA().id:"")+(t?"":X.kit),h0(i.look,t?{a:"#22c7b8",b:"#10142e",shorts:"#10142e",socks:"#22c7b8",style:"plain",gloves:"#ffffff",sleeves:!0}:e,i.you?X.number:7),{bg:t?["#22c7b8","#0a4a52"]:[e.a,"#10142e"]})};function q1(){if(X.season.round>=7)return null;let i=zf(X.season.round)[0][1];return kf(X,i)}function vn(){let i=It("#menu"),t=As[X.season.div],e=zr(X,0),n=Co(),s=q1(),r=ma(X).findIndex(l=>l.i===0)+1;i.hidden=!1;let o="";if(Di==="home"&&(o=s?`<p class="rd">${t.name} \xB7 Round ${X.season.round+1} of 7 \xB7 ${ua[t.place].name}</p><div class="vs"><div>${_a(n,So(e),58)}<b>${ba(e)}</b><small>Rating ${Of(X)}</small></div><i>VS</i><div>${_a(_A(X,s.i,X.season.div),So(s.name),58)}<b>${ba(s.name)}</b><small class="stars">${"\u2605".repeat(s.stars)}<u>${"\u2605".repeat(5-s.stars)}</u></small></div></div><div class="lv" role="group" aria-label="Level">${tA.map((l,A)=>`<button data-l="${A}" class="${X.level===A?"on":""}" aria-pressed="${X.level===A}">${l.name}</button>`).join("")}</div><div class="playrow"><button data-a="play" class="big">PLAY MATCH</button><button data-a="drill" class="alt">Practice</button></div>`:`<p class="rd">${t.name} \xB7 Season over</p><h2>${r===1?"Champions!":"You finished "+DA(r)}</h2><p>${r<=2&&X.season.div<2?"Up you go: the "+As[X.season.div+1].name+" and a new stadium are waiting.":X.season.div===2&&r===1?"The best club in the land. Can you do it again?":"Finish in the top two to go up. Train your player, sign someone new and try again."}</p><button data-a="season" class="big">${r<=2&&X.season.div<2?"GO UP":"NEW SEASON"}</button>`),Di==="team"){let l=hs(X),A=l[rr];o=`<div class="field">${l.map((u,h)=>{let f=Il[h];return`<button data-slot="${h}" style="left:${f[2]}%;top:${f[3]}%" class="${rr===h?"on":""} ${u.you?"you":""}" aria-pressed="${rr===h}" aria-label="${f[0]}: ${u.name}">${t0(u)}<b>${u.name}</b></button>`}).join("")}</div><div class="side"><div class="who"><div><b>${A.name}</b><small>${Il[rr][0]}</small></div><div class="sks">${jm(A)}</div></div>${rr===1?`<div class="mine">${Ox()}${Xx(X.won)}<p class="tip">Every board point is XP. Your coach\u2019s grades add more.</p></div>`:`<div class="bench">${[...Fr.filter(u=>X.own.includes(u.id)),...ir].map(u=>xo(X,u)).filter(u=>u.role==="Keeper"==(rr===10)&&u.id!==A.id).sort((u,h)=>pa(h)-pa(u)).map(u=>{let h=l.findIndex(f=>f.id===u.id);return`<button data-put="${u.id}">${t0(u)}<span><b>${u.name}</b><small>${u.role}${h>=0?" \xB7 on the pitch, swap":""}</small></span><span class="sks">${jm(u)}</span></button>`}).join("")||'<p class="tip">No other keeper yet. Win coins and sign one.</p>'}</div>`}</div>`}if(Di==="cards"){let l=fa(X),A=yA(X),u=Fr.filter(d=>X.own.includes(d.id)).map(d=>xo(X,d)).sort((d,g)=>Ns(g)-Ns(d)),h=Fr.filter(d=>d.cost&&!X.own.includes(d.id)),f=vo.filter(d=>!X.own.includes(d.id));o=`${l?`<button class="gift" data-a="gift"><i></i><span><b>${l>1?l+" new players":"A new player"} for you!</b><small>Tap to open the pack</small></span></button>`:A?`<p class="tip">Next gift: <b>${$m()?"level "+(xA(X)+1)+" in the app":"win "+xA(X)*3+" matches"}</b>. ${$m()?`You are level ${If(X)}. Every board point counts.`:`You have won ${X.won}.`}</p>`:'<p class="tip">You have every star. Now make them level 5!</p>'}<div class="cards">${u.map(d=>Zf(d,{b:1})).join("")}${h.map(d=>Zf(d,{b:1,price:d.cost})).join("")}${f.map(d=>Zf(d,{b:1,lock:vo.indexOf(d)+1})).join("")}</div>`}Di==="cup"&&(o=XT()),Di==="table"&&(o=`<p class="rd">${t.name} \xB7 top two go up</p><table><thead><tr><th></th><th>Club</th><th>GD</th><th>Pts</th></tr></thead><tbody>${ma(X).map((l,A)=>`<tr class="${l.i?"":"me"} ${A===1&&X.season.div<2?"cut":""}"><td>${A+1}</td><td>${_a(l.i?_A(X,l.i,X.season.div):n,So(zr(X,l.i,X.season.div)),24)} ${ba(zr(X,l.i,X.season.div))}</td><td>${l.gd>0?"+":""}${l.gd}</td><td><b>${l.p}</b></td></tr>`).join("")}</tbody></table>`),Di==="club"&&(o=`<div class="cl">${_a(n,So(e),70)}<div><b>${ba(e)}</b><small>${X.won} wins in ${X.played} \xB7 ${X.cups.reduce((l,A)=>l+A,0)} cups</small></div></div><div class="row"><button data-n="0" class="alt">${po[X.name[0]]} \u203A</button><button data-n="1" class="alt">${mo[X.name[1]]} \u203A</button></div><div class="sw">${Sn.map((l,A)=>`<button data-kit="${A}" class="${X.kit===A?"on":""}" aria-pressed="${X.kit===A}" aria-label="Kit ${A+1}">${zA.img("k"+A+gA().id+X.number,h0(gA().look,l,X.number),{full:!0,bg:["#8fa6e8","#2b3676"]})}</button>`).join("")}</div><div class="row"><button data-a="num" class="alt">Number ${X.number}</button><button data-a="mus" class="alt">${X.music?"Music on":"Music off"}</button><button data-a="snd" class="alt">${X.sound?"Sound on":"Sound off"}</button>${dm("alt")}</div>`);let a=i.querySelector(".panel")?.dataset.t===Di&&i.querySelector(".bench,.cards,.mine")?.scrollTop||0;i.innerHTML=`<header><h1><small>KICKADEMY</small>STADIUM <em>LEAGUE</em></h1><span class="coin" aria-label="${X.coins} coins">${X.coins}</span></header><div class="sp"></div><section class="panel" data-t="${Di}">${o}</section><nav>${VT.map(([l,A])=>`<button data-t="${l}" class="${Di===l?"on":""}" ${Di===l?'aria-current="page"':""}>${A}${l==="team"&&Mf()?'<i class="dot" aria-label="a skill point is waiting"></i>':""}${l==="cards"&&fa(X)?'<i class="dot" aria-label="a gift is waiting"></i>':""}</button>`).join("")}</nav>`;let c=i.querySelector(".bench,.cards,.mine");c&&(c.scrollTop=a)}var DA=i=>i+(["","st","nd","rd"][i]||"th");function XT(){if(n0)return'<h2>Academy Cup</h2><p class="tip">Here families meet each other\u2019s clubs every week. It opens in the family app, for approved players.</p>';if(!xn)return Nl==="error"?'<h2>Academy Cup</h2><p class="tip">The cup didn\u2019t load. Check the connection.</p><button data-a="cuptry" class="big">Try again</button>':ri?'<p class="tip">Loading the cup\u2026</p>':'<h2>Academy Cup</h2><p class="tip">Open the game from the Kickademy app to play the cup.</p>';let i=Fl(xn),t=xn.table.find(e=>e.me);return`<p class="rd">Academy Cup \xB7 this week \xB7 five matches${t?` \xB7 you are ${DA(t.place)}`:""}</p><div class="bench cupb">${i.map((e,n)=>{let s=xn.results[e.id],r=Uf(e,X);return`<button data-cup="${n}">${_a(Sn[e.kit],So(e.name),34)}<span><b>${ba(e.name)}</b><small>${e.real?"A club from your academy \xB7 rating "+Nf(e):"Guest club"}</small></span><small class="stars">${"\u2605".repeat(r.stars)}<u>${"\u2605".repeat(5-r.stars)}</u></small><em class="pr ${s?s[0]>s[1]?"w":"l":""}">${s?s[0]+"\u2013"+s[1]:"Play"}</em></button>`}).join("")}</div>${xn.table.length?`<table><tbody>${xn.table.slice(0,5).map(e=>`<tr class="${e.me?"me":""}"><td>${e.place}</td><td>${_a(Sn[e.kit],po[e.a][0]+mo[e.b][0],22)} ${po[e.a]} ${mo[e.b]}</td><td>${e.played} played</td><td><b>${e.pts}</b></td></tr>`).join("")}</tbody></table>`:'<p class="tip">No results yet this week. Be the first!</p>'}`}function K1(i){let t=Fl(xn)[i],e=da(t),n=xn.results[t.id],s=Sn[t.kit];ki(`<div class="meet"><div class="field">${e.map((r,o)=>`<span style="left:${Il[o][2]}%;top:${Il[o][3]}%" class="${r.you?"you":""}">${r.you?zA.img("m"+r.id+t.kit,h0(r.look,MA(X,t.kit),t.number),{bg:[s.a,"#10142e"]}):t0(r)}<b>${r.name}</b>${r.you?"":`<em>${Ns(r)}</em>`}</span>`).join("")}</div><div class="acts"><div class="mh">${_a(s,So(t.name),46)}<div><b>${ba(t.name)}</b><small>Rating ${Nf(t)} \xB7 you ${Of(X)}</small></div></div>${(r=>r?`<p class="tip">Watch out for <b>${r.name}</b>${r.power?": "+go[r.power][0].toLowerCase():""}.</p>`:"")(e.filter(r=>!r.you).sort((r,o)=>Ns(o)-Ns(r))[0])}<button class="big" data-meet="${i}">${n?"Play a friendly":"Play"}</button>${n?`<p class="tip">Your cup result: ${n[0]}\u2013${n[1]}</p>`:""}<button data-a="shut">Back</button></div></div>`)}var J1=null;function Ma(i=null){if(!Hs&&!jT())return f0(()=>Ma(i),$T());if(J1=i,Yl(!0),Re=$t?JT():i?Uf(i,X):q1(),!Re)return Ur();Re.i=Re.i||(i?1+i.kit%7:1),Re.kit=$t?KT():i?MA(X,i.kit):_A(X,Re.i,X.season.div),It("#menu").hidden=!0,o0(),ki(""),Ql="",Xl($t?$t.foe.place:i?1:As[X.season.div].place),I=new eA(Re,Math.random,i?1:X.level,jf()),I.clock=150,I.rv=Re,Object.assign(I.ai[0],Dm(X,$t)),i||(I.ai[0].sp*=tA[X.level].mate),Im(X,$t).forEach((e,n)=>I.p[n].pw=n===1?jf():e);for(let e=0;e<ie-1;e++)I.p[ie+e].trick={move:["step","spin","drag","meg","rain"][(e+(Re.i||0))%5],mv:.09*(Re.stars||1)};Re.cup&&Re.cup.real&&Bm(Re.cup).forEach((e,n)=>I.p[ie+n].pw=e),Ze=I.p.map(e=>new yl({...D1(e.team,e.i),tex:.5}));for(let e of I.p)_n(Ze[e.id].pose,0,e.id,.2);on.position.set(0,lt,0),kn.length=0,Ms=!0,Vt="play",od=!1,Ul=0,EA=1,sd="",Zm=!1,ga=Jf="",Ex(["kick","shot","goal","them","save","post","miss","steal","skill","cross","x"]),setTimeout(()=>{Vt==="play"&&!gt&&Fn("kick")},900),It("#n0").textContent=$t?"CREW":So(zr(X,0)),It("#n1").textContent=So(Re.name);let t=Re.kit;It("#hud").style.setProperty("--h",Co().a),It("#hud").style.setProperty("--r",t.a),Ro("play"),A0(),c0(1/60),FA("Match: "+Re.name),X.seen=!0,ws(Re.name.toUpperCase(),ua[Xm].name+" \xB7 Kick off!")}function YT(i){ki(`<h2>How to play</h2><ul><li><b>Move</b> Put your thumb on the left side and slide it.</li><li><b>Pass</b> Tap: along the ground, into your friend\u2019s run. Hold: a high ball over the defenders.</li><li><b>Shoot</b> Hold, slide to aim, let go. The ring shows how far off it can go: get free first and don\u2019t hold too long.</li><li><b>Cross</b> Run down the side and Pass turns into Cross. Tap for a head, hold for a low one.</li><li><b>Header, volley</b> When the big button turns green, press it before the ball arrives. Lean the stick to pick a side.</li><li><b>Ball out?</b> Throw-in, corner or goal kick. The big button sends it far, Pass plays it short.</li><li><b>Fouls</b> Sliding in from behind gives a free kick away. Close to goal you shoot it: aim high to go over the wall. For their penalty, lean the stick to pick your keeper\u2019s side.</li><li><b>Sprint</b> Hold SPRINT to run faster, or tap it for a short burst. The ring is your energy: let go and it fills up again.</li><li><b>Skill</b> Every player has a move: stepover, roulette, drag back, nutmeg or rainbow. Press it when a defender is close.</li><li><b>No ball?</b> The buttons turn into Tackle, Switch and Slide.</li></ul><button class="big" data-a="go">${i?"Let\u2019s play":"Back to the match"}</button>`)}var qT=(i,t)=>{let e=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),n=e(i),s=e(t);return xi(n[0]-s[0],n[1]-s[1],n[2]-s[2])<140};function KT(){let i=Sn.length,t=($t.i*3+1)%i,e=0;for(;qT(Sn[t].a,$t.kit.a)&&e++<i;)t=(t+1)%i;return Sn[t]}function JT(){let i=$i(1,$t.foe.s/5),t=(e,n)=>e+(n-e)*i;return{id:"crew"+$t.i,i:$t.i+1,name:$t.foe.n,stars:Math.max(1,Math.round($t.foe.s)),sp:t(.77,.985),think:t(.86,.4),tackle:t(.17,.54),aim:t(.22,.62),gk:t(.38,.85),press:t(.5,1)}}function Z1(i){try{localStorage.setItem(C1,JSON.stringify({v:1,i:$t.i,back:!0,score:i||null}))}catch{}}var M1=()=>{if(Hs){window.__left=!0;return}location.replace("../pitch-crew/index.html?v=27")};function ZT(){let[i,t]=I.score,e=i>t;if(Z1([i,t]),e&&ri){Ql="Saving board points\u2026";try{ri.postMessage({type:"win",ref:"stadium-"+($t.i+1)})}catch{}}ki(`<h2 class="${e?"win":""}">${e?$t.i===5?"City Cup winners!":"You win!":"So close!"}</h2><div class="fin"><b>${i}</b><i>\u2013</i><b>${t}</b></div><p>${e?`${ba($t.foe.n)} are out. Your team goes through.`:"Train a skill in the city or change your five, and come back."}</p><div class="stat"><span><b>${I.stats.shots}</b>shots</span><span><b>${I.stats.passes}</b>passes</span><span><b>${I.stats.steals}</b>steals</span></div>${e&&ri?`<p id="board" role="status">${Ql}</p>`:""}${e?'<button class="big" data-a="city">Go on</button>':'<button class="big" data-a="again">Play again</button><button data-a="city">Back to the city</button>'}`)}var u0="kickademy.stadiumDrill."+T1,gt=null,jT=()=>{try{return localStorage.getItem(u0)==="2"}catch{return!0}},$T=()=>{try{return localStorage.getItem(u0)==="1"?j1:0}catch{return 0}},vi=(i,t,e,n=0)=>{let s=I.p[i];return s.x=t,s.z=e,s.vx=s.vz=s.v=0,s.yaw=n,s.act=null,s.cool=0,s.go=null,s.run=0,s},wo=i=>{let t=I.ball,e=I.p[i];Object.assign(t,{x:e.x+Li(e.yaw)*.4,z:e.z+To(e.yaw)*.4,y:lt,vx:0,vy:0,vz:0,curl:0,owner:e,last:e,target:null,shot:null,air:!1,free:0,mouth:!1}),e.team||(I.ctl=i)},Ea=[{t:"Move",s:"Slide your thumb on the left. Run to the ring.",btn:null,set(){vi(1,0,-4),wo(1),gt.spot=[zi()?0:2.5,3.5]},check:()=>xi(I.p[1].x-gt.spot[0],I.p[1].z-gt.spot[1])<1.1},{t:"Pass",s:"Tap PASS. The ball goes to your friend\u2019s feet.",btn:"pass",set(){vi(1,0,0),vi(3,3,8,_s),wo(1)},on:i=>i.type==="trap"&&i.p===3},{t:"High pass",s:"Someone is in the way! Hold PASS, then let go.",btn:"pass",set(){vi(1,0,0),vi(3,0,11,_s),vi(ie+3,0,4.6,_s),wo(1)},on:i=>i.type==="trap"&&i.p===3&&gt.high,watch(){I.ball.y>1&&(gt.high=!0)}},{t:"Shoot",s:"Hold SHOOT, slide to a corner, then let go.",btn:"shoot",set(){vi(1,1.2,G-9.5),wo(1)},on:i=>i.type==="goal",near:i=>["save","catch","miss","post"].includes(i.type)&&++gt.tries>=2},{t:"Cross",s:"You are out wide, so PASS is now CROSS. Tap it!",btn:"pass",set(){vi(1,yt-4.4,G-8.2),vi(2,-2.2,G-8),wo(1)},on:i=>(i.type==="cross"&&(gt.sent=!0,gt.i++,LA()),!1)},{t:"Header",s:"Press the green button before the ball arrives.",btn:"shoot",keep:!0,back:4,on:i=>(i.type==="shot"&&(gt.shot=!0),gt.shot&&["goal","save","miss","catch","post"].includes(i.type))},{t:"Win the ball",s:"Run to him and press TACKLE.",btn:"shoot",set(){vi(1,0,.5),vi(ie+3,1.5,5.5,_s),wo(ie+3),I.ctl=1,I.drill.add(ie+3)},on:i=>["tackle","steal"].includes(i.type)&&I.p[i.p].team===0&&i.won!==!1},{t:"Sprint",s:"Hold SPRINT and run to the ring. Be fast!",btn:"sprint",set(){vi(1,0,-9),wo(1),I.p[1].en=1,gt.spot=[0,7]},check:()=>xi(I.p[1].x-gt.spot[0],I.p[1].z-gt.spot[1])<1.4&&gt.fast,watch(){I.p[1].sprint&&(gt.fast=!0)}},{t:"Skill",s:"Run at him, then tap the purple button to go past.",btn:"skill",set(){vi(1,0,0),vi(ie+3,0,4.6,_s),wo(1),I.p[1].skillCool=0},on:i=>i.type==="skill"&&I.p[i.p].team===0}],j1=7;function f0(i,t=0){Yl(!0),Re={...kf({...X,season:{...X.season,div:0}},1),sp:.45,think:2.5,tackle:0,aim:.1,gk:.12,press:.2,i:1},Re.kit=MA(X,(X.kit+1)%8),It("#menu").hidden=!0,o0(),ki(""),Xl($t?$t.foe.place:0),I=new eA(Re,Math.random,0,jf()),I.p[1].pw=jf(),I.rv=Re,Ze=I.p.map(e=>new yl({...D1(e.team,e.i),tex:.5})),on.position.set(0,lt,0),kn.length=0,Ms=!0,Vt="play",od=!1,Po=!1,Ul=0,EA=1,sd="",Ro("play"),document.body.classList.add("drill"),gt={i:t,then:i,tries:0,t:0},Vl(),FA("Practice")}function Vl(){let i=Ea[gt.i];if(i.keep)return gt.i=i.back,Vl();I.drill=new Set([1]),I.phase="play",I.pt=0,I.inNet=0,I.set=I.next=I.want=null,I.lost=!1,I.score=[0,0],Et.on=!1,Gs=null,Ie.jx=Ie.jy=0;for(let t of I.p)t.gk?vi(t.id,0,(t.team?1:-1)*(G-.8),t.team?_s:0):vi(t.id,(t.team?-1:1)*(yt-1.5),(t.id%ie-5)*2.2-6,t.team?_s:0);gt.high=gt.sent=gt.shot=gt.fast=!1,gt.spot=null,gt.t=0,gt.done=0,gt.lost=0,i.set(),Ms=!0,oi.clear(),LA()}function LA(i){let t=Ea[gt.i],e=It("#coach");e.hidden=!1,e.innerHTML=`<i>${Ea.map((n,s)=>`<u class="${s<gt.i?"ok":s===gt.i?"on":""}"></u>`).join("")}</i><b>${i||t.t}</b><span>${i?"":t.s}</span><button data-a="skipdrill">Skip</button>`,hm("maya",i||t.s,3);for(let n of["shoot","pass","skill","sprint"])It("#"+n).classList.toggle("glow",!i&&t.btn===n)}function t3(i){if(!gt||gt.done)return;let t=Ea[gt.i];t.on&&t.on(i)||t.near&&t.near(i)?(gt.done=1.3,qt.win(),LA(["Great!","Nice one!","That\u2019s it!","Super!"][gt.i%4]),id(I.p[I.ctl].z)):(i.type==="lost"||i.type==="catch"||i.type==="save"||i.type==="trap"&&I.p[i.p].team&&gt.i<6)&&(gt.lost=gt.lost||1.1)}function e3(i){let t=Ea[gt.i];if(gt.t+=i,gt.i>=j1&&!gt.done&&!gt.lost&&gt.t>1&&I.ball.owner!==I.p[1]&&(gt.lost=.8),t.watch&&t.watch(),!gt.done&&t.check&&t.check()&&(gt.done=1.1,qt.win(),LA("Great!")),gt.done){if((gt.done-=i)<=0){if(gt.i++,gt.tries=0,gt.i>=Ea.length)return $1(!0);Vl()}return}if(gt.lost){if((gt.lost-=i)<=0){LA("Try again"),gt.lost=0;let e=gt.i;setTimeout(()=>{gt&&gt.i===e&&!gt.done&&Vl()},Hs?0:500)}}else!t.keep&&gt.i&&gt.i<6&&!I.ball.owner&&gt.t>3&&xi(I.ball.vx,I.ball.vz)<.4&&!I.ball.target?gt.lost=.6:t.keep&&gt.t>7?gt.lost=.1:!t.keep&&gt.i>0&&gt.i<6&&I.ball.owner===I.p[1]&&I.p[1].z>G-3&&gt.i!==3&&Vl()}function $1(i){i?hm("maya","Practice is done. Time for a real match!",3):Tl();let t=gt.then;gt=null,document.body.classList.remove("drill"),It("#coach").hidden=!0;for(let e of["shoot","pass","skill","sprint"])It("#"+e).classList.remove("glow");try{localStorage.setItem(u0,"2")}catch{}t()}var od=!1;function n3(){if(od=!0,!Hs&&V1<.0185&&sn>0&&ar(Sa,String(sn-1)),$t)return ZT();let[i,t]=I.score,e=i>t,n=Re.cup,s=n&&!(xn&&xn.results[n.id]),r=n?{pay:Rm(X,e,i,s)}:Lm(X,i,t);if(Ii(),RA(),s&&ri){Nl=!0;try{ri.postMessage({type:"cup",foe:n.id,goals:i,against:t})}catch{}}if(e&&ri){Ql="Saving board points\u2026";try{ri.postMessage({type:"award"})}catch{}}let o=ma(X).findIndex(a=>a.i===0)+1;ki(`<h2 class="${e?"win":""}">${e?"You win!":"So close!"}</h2><div class="fin"><b>${i}</b><i>\u2013</i><b>${t}</b></div><p id="cupline">${n?s?"Saving your cup result\u2026":"A friendly: the first match of the week is the one that counts.":r.cup?"Champions! "+As[X.season.div].name+" is yours.":r.end?`The season is over. You finished ${DA(o)}.`:`You are ${DA(o)} in the ${As[X.season.div].name}.`}</p><div class="stat"><span><b>+${r.pay+(r.cup?100:0)}</b>coins</span><span><b>${I.stats.shots}</b>shots</span><span><b>${I.stats.passes}</b>passes</span><span><b>${I.stats.steals}</b>steals</span></div>${e&&ri?`<p id="board" role="status">${Ql}</p>`:""}${n?'<button class="big" data-a="cupgo">Back to the cup</button><button data-a="cupre">Play them again</button>':`<button class="big" data-a="${r.end?"quit":"again"}">${r.end?"Finish season":"Next match"}</button><button data-a="tbl">See the table</button>`}${fa(X)?'<button class="gift" data-a="gifts"><i></i><span><b>A new player is waiting!</b><small>Open your pack</small></span></button>':""}`)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t||t.disabled)return;let e=t.dataset,n=e.a;if(xf(),(t.closest("#menu")||t.closest("#sheet"))&&qt.ui(),e.l&&(X.level=+e.l,Ii(),vn()),e.t&&(Di=e.t,vn(),It("#menu nav .on").focus({preventScroll:!0})),e.slot!==void 0&&(rr=+e.slot,vn()),e.move&&Qx(e.move,vA(X.won))&&vn(),e.put&&Gf(X,rr,e.put)&&(Ii(),xa(),vn()),e.sign&&zm(X,e.sign)&&(Ii(),qt.win(),vn(),CA(e.sign,{fx:"reveal"})),e.card&&CA(e.card),e.up&&Mm(X,e.up)&&(Ii(),qt.win(),qt.skill(),vn(),CA(e.up,{fx:"boost"})),e.into){let s=Ri(e.into),r=hs(X),o=null;for(let a=0;a<11;a++){if(a===1||a===10!=(s.role==="Keeper"))continue;let c={Defender:[0,5,6,7],Midfielder:[3,8,9],Winger:[2,4],Striker:[2,4,9]}[s.role]||[10],l=pa(r[a])+(c.includes(a)?0:9);(!o||l<o[1])&&(o=[a,l])}o&&Gf(X,o[0],e.into)&&(Ii(),qt.win(),xa(),rr=o[0],ki(""),Di="team",vn())}if(e.hero&&(kx(e.hero),xa(),vn()),e.kit!==void 0&&(X.kit=+e.kit,Ii(),xa(),vn()),e.n&&(X.name[+e.n]=(X.name[+e.n]+1)%8,Ii(),vn()),n==="mus"&&(X.music=!X.music,Ii(),bf(X.music),Vt==="menu"?vn():Hl(!0)),n==="snd"&&(X.sound=!X.sound,Ii(),yf(X.sound),Vt==="menu"?vn():Hl(!0)),n==="num"&&(X.number=X.number%99+1,Ii(),t.textContent="Number "+X.number,clearTimeout(S1),S1=setTimeout(()=>{Vt==="menu"&&xa()},300)),n==="season"&&(Fm(X),Ii(),Ur()),(n==="play"||n==="again")&&Ma(),n==="go"&&Hl(!1),n==="how"&&YT(!1),n==="skipdrill"&&gt)return $1();if(n==="drill")return f0(()=>Ur());if(n==="city")return M1();if(n==="quit"){if(gt){document.body.classList.remove("drill"),It("#coach").hidden=!0,gt=null;for(let s of["shoot","pass","skill","sprint"])It("#"+s).classList.remove("glow")}if($t)return Z1(),M1();Ur()}if(n==="tbl"&&Ur("table"),n==="gifts"&&Ur("cards"),n==="shut"&&ki(""),n==="reload")return location.reload();if(n==="gift"&&X1(),n==="open"&&Y1(),n==="cupgo"&&Ur("cup"),n==="cupre"&&Ma(J1),n==="cuptry"&&ri&&(Nl=!1,ri.postMessage({type:"club"}),vn()),e.cup!==void 0){let s=Fl(xn)[+e.cup];s.real?K1(+e.cup):Ma(s)}e.meet!==void 0&&Ma(Fl(xn)[+e.meet])});var S1;addEventListener("kickademy:grow",()=>{if(qt.win(),Vt==="menu"){let i=It(".who .sks");i&&rr===1&&(i.innerHTML=jm(hs(X)[1])),Mf()||It("nav [data-t=team] .dot")?.remove()}});wT();xT().catch(i=>{console.error(i),It("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});Hs&&(window.__g={fromApp:P1,get cup(){return xn},setPlace:Xl,K:km,store:Ii,scene:Xn,get trail(){return oi},get sim(){return I},get mode(){return Vt},au:xm,get aim(){return Et},inp:Ie,keys:gn,tick:c0,draw:Wm,play:Ma,shootDown:Ym,endAim:td,passDown:qm,passUp:ed,ballAt(i){on.position.set(...i)},camAt(i,t,e){Vt="look",nn.position.set(...i),nn.fov=e,nn.updateProjectionMatrix(),nn.lookAt(...t),Wm()},skillDown:Km,setAuto(i){z1=i},setLv(i){sn=i,IA()},info:Ss.info,S:X,cam:nn,world:en,get players(){return Ze},toMenu:Ur,meet:K1,cardSheet:CA,openPack:Y1,giftSheet:X1,startReplay:O1,faces:zA,startDrill:f0,step0:Vl,STEPS:Ea,get drill(){return gt},C:tn});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
