(()=>{var Kv=Object.defineProperty;var Dp=(i,e)=>{for(var t in e)Kv(i,t,{get:e[t],enumerable:!0})};var mc=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Tf=null,jo=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Fp=()=>"kickademy.hero."+jo(),Ip={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},Yr=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+jo())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function Jo(i){let e=Ra(i),t=Yr(),n={level:t&&Number.isFinite(t.level)?t.level:1};for(let s in Ip.kian){let r=t&&t.heroes[e]&&t.heroes[e].skills?+t.heroes[e].skills[s]:NaN,a=t&&t.coach?+t.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Ip[e][s])+(a>0?Math.min(2,a):0))}return n}function gc(i){let e=Jo(i),t=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:t(e.shot),dribble:t(e.dribble),pass:t(e.pass),speed:t(e.speed),level:e.level}}var Ra=(i="kian")=>{let e=Tf;try{e=localStorage.getItem(Fp())||Tf}catch{}return mc.some(t=>t.id===e)?e:i},kp=i=>{if(mc.some(e=>e.id===i)){Tf=i;try{localStorage.setItem(Fp(),i),localStorage.setItem("kickademy.heroNew."+jo(),"1")}catch{}}},mr=i=>{let e=Ra(i);return mc.find(t=>t.id===e)},zp=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],Lp=()=>"kickademy.spend."+jo(),Zv=i=>{let e=Yr(),t=e&&e.heroes[Ra(i)];return t&&t.free>0?+t.free:0};function $v(i,e){let t=Yr(),n=Ra(e),s=t&&t.heroes[n];if(!s||!(s.free>0)||!zp.some(r=>r[0]===i)||!(s.skills[i]<(t.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(Lp())||"[]");r.push([n,i]),localStorage.setItem(Lp(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+jo(),JSON.stringify(t))}catch{return!1}return!0}function Up(i,e){let t=Yr();if(!t)return"";let n=Ra(i),s=t.heroes[n];if(!s||!s.skills)return"";let r=t.max||8,a=Jo(i),o=Zv(i),c=t.next?Math.max(4,Math.min(100,Math.round((t.xp-t.from)/(t.next-t.from)*100))):100;return`<div class="hg-top"><b>Level ${a.level}</b>${o?`<p class="hg-free"><b>${o}</b> skill point${o>1?"s":""}! Tap +</p>`:`<span>${t.next?`${t.next-t.xp} XP to level ${a.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${c}%"></i></div>${zp.map(([l,h])=>{let A=+s.skills[l]||0,f=a[l]-A;return`<div class="hg-row ${e===l?"up":""}"><b>${h}</b><span role="img" aria-label="${h} ${a[l]} of ${r+2}">${Array.from({length:r+2},(u,d)=>`<i class="${d<A?"on":d<A+f?"co":""}"></i>`).join("")}</span>${o?`<button type="button" data-grow="${l}" ${A>=r?"disabled":""} aria-label="Add a point to ${h}">${A>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let e=i.target.closest&&i.target.closest("[data-grow]");if(!e)return;let t=e.closest(".hgrow");$v(e.dataset.grow,t.dataset.first||void 0)&&(t.innerHTML=Up(t.dataset.first||void 0,e.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var eb='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function Np(i,e="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=eb,document.head.append(n)}let t=Ra(i);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${mc.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===t}"><img src="${e}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${i||""}">${Up(i)}</div></div>`}var bc={step:["STEP","Stepover","Quick feet over the ball, then past him"],spin:["SPIN","Roulette","A full turn with the ball, away from the defender"],drag:["DRAG","Drag back","Stop, roll it back and go the other way"],meg:["NUTMEG","Nutmeg","The ball goes through his legs, you go round him"],rain:["RAINBOW","Rainbow","Flick the ball over his head and run onto it"]},Op=[["step",1],["spin",2],["drag",4],["meg",6],["rain",9]],tb=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Gp=()=>"kickademy.move."+tb(),Ef=null,yc=i=>{let e=Yr();return Math.max(1,Math.min(30,e&&e.level?e.level:1+Math.floor((i||0)/3)))},Hp=i=>Op.filter(e=>e[1]<=i).map(e=>e[0]),Vp=i=>{let e=Ef;try{e=localStorage.getItem(Gp())||Ef}catch{}let t=Hp(i);return t.includes(e)?e:t[t.length-1]},Qp=(i,e)=>{if(!Hp(e).includes(i))return!1;Ef=i;try{localStorage.setItem(Gp(),i)}catch{}return!0},xc={shot:["rocket","Rocket shot"],dribble:["glue","Glue feet"],pass:["radar","Radar pass"],speed:["turbo","Turbo"]},vc=6;function nb(i,e){let t=Jo(e),n=yc(i),s=[],r={};for(let a in xc)t[a]>=vc&&(s.push(xc[a][0]),r[a]=.18);return{move:Vp(n),mv:Math.min(1,.15+.05*(n-1)+.05*Math.max(0,t.dribble-3)),powers:s,plus:r}}var Wp=(i,e,t)=>{let n=nb(e,t),s={...i,move:n.move,mv:n.mv,powers:n.powers};for(let r in n.plus)s[r]=(s[r]||0)+n.plus[r];return s};function qp(i,e){let t=yc(i),n=Vp(t),s=Jo(e),r=!!Yr();return`<div class="mvs"><b>Your move</b><div class="mvl" role="group" aria-label="Your move">${Op.map(([a,o])=>{let c=o>t;return`<button type="button" data-move="${a}" ${c?"disabled":""} aria-pressed="${a===n}"><b>${bc[a][1]}</b><small>${c?r?"Level "+o:(o-1)*3+" wins":a===n?"On":"Use"}</small></button>`}).join("")}</div><p>${bc[n][2]}.</p><b>Your powers</b><div class="mvl pw">${Object.keys(xc).map(a=>`<span class="${s[a]>=vc?"ok":""}"><b>${xc[a][1]}</b><small>${s[a]>=vc?"You have it!":{shot:"Shot",dribble:"Dribble",pass:"Pass",speed:"Speed"}[a]+" "+Math.floor(s[a])+" of "+vc}</small></span>`).join("")}</div></div>`}var ib='.mvs{display:grid;gap:7px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.25 Nunito,sans-serif}.mvs>b{font:400 17px/1 "Lilita One",Lilita,sans-serif;color:#ffd23f}.mvs p{margin:0;font-size:13.5px}.mvl{display:flex;flex-wrap:wrap;gap:6px}.mvl button,.mvl span{flex:1 1 84px;min-height:46px;height:auto;width:auto;padding:6px 8px;border-radius:13px;border:2.5px solid transparent;background:#ffffff1c;color:#fff;box-shadow:none;display:grid;gap:2px;justify-items:start;text-align:left;touch-action:manipulation}.mvl b{font:400 15px/1.05 "Lilita One",Lilita,sans-serif;display:block}.mvl small{font:800 11.5px/1.1 Nunito,sans-serif;color:#dfe6ff}.mvl [aria-pressed=true]{border-color:#ffd23f;background:#7b4dff}.mvl button:disabled,.mvl span:not(.ok){opacity:.62}.mvl .ok{border-color:#12b76a;background:#12b76a44}#btns{width:206px!important}#sprint{right:120px;bottom:106px;width:82px;height:82px;background:#12b7a6;box-shadow:0 6px 0 #0a7468,inset 0 0 0 3px #ffffff40;font-size:16px;--en:1}#sprint:before{content:"";position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(#d6ff3a calc(var(--en)*360deg),#ffffff33 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px))}#sprint.low:before{background:conic-gradient(#ff5d4a calc(var(--en)*360deg),#ffffff33 0)}#sprint.on{background:#d6ff3a;color:#1a1f3c;text-shadow:none}.aiming #sprint,.setp #sprint{opacity:0;pointer-events:none}#skill{font-size:15px!important}#skill.long{font-size:13px!important}.def #skill{background:#ff8a1f!important;box-shadow:0 6px 0 #b1560a,inset 0 0 0 3px #ffffff40!important}';function Xp(){if(typeof document>"u"||document.getElementById("mvCss"))return;let i=document.createElement("style");i.id="mvCss",i.textContent=ib,document.head.append(i)}function Yp(i,e){let t={hold:!1,u:0,get tap(){return performance.now()<this.u?1:0}},n=null,s=0;i.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),i.setPointerCapture(a.pointerId),n=a.pointerId,s=performance.now(),t.hold=!0,e&&e()});let r=a=>{a.pointerId===n&&(n=null,t.hold=!1,performance.now()-s<260&&(t.u=performance.now()+1500))};return i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),t}var Bm=0,ru=1,Rm=2;var sa=1,Dm=2,po=3,Bs=0,vn=1,Qt=2,er=0,mo=1,ps=2,au=3,ou=4,Im=5;var ra=100,Lm=101,Fm=102,km=103,zm=104,Um=200,Nm=201,Om=202,Gm=203,lu=204,cu=205,Hm=206,Vm=207,Qm=208,Wm=209,qm=210,Xm=211,Ym=212,jm=213,Jm=214,Jc=0,Kc=1,Zc=2,Za=3,$c=4,eh=5,th=6,nh=7,hu=0,Km=1,Zm=2,Rs=0,El=1,Cl=2,Pl=3,Bl=4,Rl=5,Dl=6,aa=7,Kf="attached",$m="detached",Au=300,oa=301,go=302,Mh=303,Sh=304,Vn=1e3,Ki=1001,ih=1002,zn=1003,e0=1004;var Il=1005;var Qn=1006,Th=1007;var di=1008;var ri=1009,fu=1010,uu=1011,vo=1012,Eh=1013,ms=1014,Hi=1015,Sn=1016,Ch=1017,Ph=1018,la=1020,du=35902,pu=35899,mu=1021,gu=1022,Si=1023,Ks=1026,tr=1027,Bh=1028,Rh=1029,Pr=1030,Dh=1031;var Ih=1033,Ll=33776,Fl=33777,kl=33778,zl=33779,Lh=35840,Fh=35841,kh=35842,zh=35843,Uh=36196,Nh=37492,Oh=37496,Gh=37488,Hh=37489,Ul=37490,Vh=37491,Qh=37808,Wh=37809,qh=37810,Xh=37811,Yh=37812,jh=37813,Jh=37814,Kh=37815,Zh=37816,$h=37817,eA=37818,tA=37819,nA=37820,iA=37821,sA=36492,rA=36494,aA=36495,oA=36283,lA=36284,Nl=36285,cA=36286;var hl=2300,sh=2301,Xc=2302,Zf=2303,$f=2400,eu=2401,tu=2402;var t0=3200;var hA=0,n0=1,nr="",Vt="srgb",Al="srgb-linear",fl="linear",_t="srgb";var Yc=7680;var i0=519,s0=512,r0=513,a0=514,vu=515,o0=516,l0=517,bu=518,xu=519,yu=35044;var wu="300 es",Zi=2e3,$a=2001;function rb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ab(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=eo("canvas");return i.style.display="block",i}var jp={},to=null;function ul(...i){let e="THREE."+i.shift();to?to("log",e,...i):console.log(e,...i)}function h0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=h0(i);let e="THREE."+i.shift();if(to)to("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=h0(i);let e="THREE."+i.shift();if(to)to("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ol(...i){let e=i.join(" ");e in jp||(jp[e]=!0,Ge(...i))}function A0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var f0={[Jc]:Jc,[Zc]:th,[$c]:$c,[Za]:eh,[Kc]:Kc,[th]:Zc,[nh]:nh,[eh]:Za},Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,ll=Math.PI/180,no=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function ob(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lb(i,e,t){return i!==e?(t-i)/(e-i):0}function cl(i,e,t){return(1-t)*i+t*e}function cb(i,e,t,n){return cl(i,e,1-Math.exp(-t*n))}function hb(i,e=1){return e-Math.abs(_u(i,e*2)-e)}function Ab(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ub(i,e){return i+Math.floor(Math.random()*(e-i+1))}function db(i,e){return i+Math.random()*(e-i)}function pb(i){return i*(.5-Math.random())}function mb(i){i!==void 0&&(Jp=i);let e=Jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gb(i){return i*ll}function vb(i){return i*no}function bb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),A=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),d=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*A,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*A,o*l);break;case"ZXZ":i.set(c*A,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*d,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*d,o*l);break;case"ZYZ":i.set(c*d,c*u,o*h,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function AA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,e){if(e.constructor===Float32Array)return i;let t=AA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tu(i,e){if(e.constructor===Float32Array)return i;let t=AA(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fA={DEG2RAD:ll,RAD2DEG:no,generateUUID:ir,clamp:gt,euclideanModulo:_u,mapLinear:ob,inverseLerp:lb,lerp:cl,damp:cb,pingpong:hb,smoothstep:Ab,smootherstep:fb,randInt:ub,randFloat:db,randFloatSpread:pb,seededRandom:mb,degToRad:gb,radToDeg:vb,isPowerOfTwo:bb,ceilPowerOfTwo:xb,floorPowerOfTwo:Mu,setQuaternionFromProperEuler:yb,normalize:Tu,denormalize:Su},Ru=class Ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var Ee=Ru,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],A=n[s+3],f=r[a+0],u=r[a+1],d=r[a+2],m=r[a+3];if(A!==m||c!==f||l!==u||h!==d){let g=c*f+l*u+h*d+A*m;g<0&&(f=-f,u=-u,d=-d,m=-m,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);p=Math.sin(p*y)/v,o=Math.sin(o*y)/v,c=c*p+f*o,l=l*p+u*o,h=h*p+d*o,A=A*p+m*o}else{c=c*p+f*o,l=l*p+u*o,h=h*p+d*o,A=A*p+m*o;let y=1/Math.sqrt(c*c+l*l+h*h+A*A);c*=y,l*=y,h*=y,A*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=A}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],A=r[a],f=r[a+1],u=r[a+2],d=r[a+3];return e[t]=o*d+h*A+c*u-l*f,e[t+1]=c*d+h*f+l*A-o*u,e[t+2]=l*d+h*u+o*f-c*A,e[t+3]=h*d-o*A-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),A=o(r/2),f=c(n/2),u=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=f*h*A+l*u*d,this._y=l*u*A-f*h*d,this._z=l*h*d+f*u*A,this._w=l*h*A-f*u*d;break;case"YXZ":this._x=f*h*A+l*u*d,this._y=l*u*A-f*h*d,this._z=l*h*d-f*u*A,this._w=l*h*A+f*u*d;break;case"ZXY":this._x=f*h*A-l*u*d,this._y=l*u*A+f*h*d,this._z=l*h*d+f*u*A,this._w=l*h*A-f*u*d;break;case"ZYX":this._x=f*h*A-l*u*d,this._y=l*u*A+f*h*d,this._z=l*h*d-f*u*A,this._w=l*h*A+f*u*d;break;case"YZX":this._x=f*h*A+l*u*d,this._y=l*u*A+f*h*d,this._z=l*h*d-f*u*A,this._w=l*h*A-f*u*d;break;case"XZY":this._x=f*h*A-l*u*d,this._y=l*u*A-f*h*d,this._z=l*h*d+f*u*A,this._w=l*h*A+f*u*d;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],A=t[10],f=n+o+A;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>A){let u=2*Math.sqrt(1+n-o-A);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>A){let u=2*Math.sqrt(1+o-n-A);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+A-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Du=class Du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),A=2*(r*n-a*t);return this.x=t+c*l+a*A-o*h,this.y=n+c*h+o*l-r*A,this.z=s+c*A+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cf.copy(this).projectOnVector(e),this.sub(Cf)}reflect(e){return this.sub(Cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Du.prototype.isVector3=!0;var U=Du,Cf=new U,Kp=new ln,Iu=class Iu{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],A=n[7],f=n[2],u=n[5],d=n[8],m=s[0],g=s[3],p=s[6],y=s[1],v=s[4],x=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*m+o*y+c*w,r[3]=a*g+o*v+c*M,r[6]=a*p+o*x+c*b,r[1]=l*m+h*y+A*w,r[4]=l*g+h*v+A*M,r[7]=l*p+h*x+A*b,r[2]=f*m+u*y+d*w,r[5]=f*g+u*v+d*M,r[8]=f*p+u*x+d*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],A=h*a-o*l,f=o*c-h*r,u=l*r-a*c,d=t*A+n*f+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return e[0]=A*m,e[1]=(s*l-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=f*m,e[4]=(h*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=u*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ol("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pf.makeScale(e,t)),this}rotate(e){return ol("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pf.makeRotation(-e)),this}translate(e,t){return ol("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Iu.prototype.isMatrix3=!0;var Ke=Iu,Pf=new Ke,Zp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wb(){let i={enabled:!0,workingColorSpace:Al,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ka(s.r),s.g=Ka(s.g),s.b=Ka(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===nr?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Al]:{primaries:e,whitePoint:n,transfer:fl,toXYZ:Zp,fromXYZ:$p,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Zp,fromXYZ:$p,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var ft=wb();function Js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ka(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Da,rh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Da===void 0&&(Da=eo("canvas")),Da.width=e.width,Da.height=e.height;let s=Da.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Js(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Js(t[n]/255)*255):t[n]=Js(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_b=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bf(s[a].image)):r.push(Bf(s[a]))}else r=Bf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Mb=0,Rf=new U,mn=class i extends Ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Qn,a=di,o=Si,c=ri,l=i.DEFAULT_ANISOTROPY,h=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=ir(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Au;mn.DEFAULT_ANISOTROPY=1;var Lu=class Lu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],A=c[8],f=c[1],u=c[5],d=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(A-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(A+m)<.1&&Math.abs(d+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(u+1)/2,w=(p+1)/2,M=(h+f)/4,b=(A+m)/4,E=(d+g)/4;return v>x&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=b/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-d)*(g-d)+(A-m)*(A-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(A-m)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lu.prototype.isVector4=!0;var bt=Lu,ah=class extends Ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ah{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _h=class _h{constructor(e,t,n,s,r,a,o,c,l,h,A,f,u,d,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,A,f,u,d,m,g)}set(e,t,n,s,r,a,o,c,l,h,A,f,u,d,m,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=A,p[14]=f,p[3]=u,p[7]=d,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _h().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ia.setFromMatrixColumn(e,0).length(),r=1/Ia.setFromMatrixColumn(e,1).length(),a=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*A,d=o*h,m=o*A;t[0]=c*h,t[4]=-c*A,t[8]=l,t[1]=u+d*l,t[5]=f-m*l,t[9]=-o*c,t[2]=m-f*l,t[6]=d+u*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,u=c*A,d=l*h,m=l*A;t[0]=f+m*o,t[4]=d*o-u,t[8]=a*l,t[1]=a*A,t[5]=a*h,t[9]=-o,t[2]=u*o-d,t[6]=m+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,u=c*A,d=l*h,m=l*A;t[0]=f-m*o,t[4]=-a*A,t[8]=d+u*o,t[1]=u+d*o,t[5]=a*h,t[9]=m-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,u=a*A,d=o*h,m=o*A;t[0]=c*h,t[4]=d*l-u,t[8]=f*l+m,t[1]=c*A,t[5]=m*l+f,t[9]=u*l-d,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,u=a*l,d=o*c,m=o*l;t[0]=c*h,t[4]=m-f*A,t[8]=d*A+u,t[1]=A,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*A+d,t[10]=f-m*A}else if(e.order==="XZY"){let f=a*c,u=a*l,d=o*c,m=o*l;t[0]=c*h,t[4]=-A,t[8]=l*h,t[1]=f*A+m,t[5]=a*h,t[9]=u*A-d,t[2]=d*A-u,t[6]=o*h,t[10]=m*A+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sb,e,Tb)}lookAt(e,t,n){let s=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),gr.crossVectors(n,Fi),gr.lengthSq()===0&&(Math.abs(n.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),gr.crossVectors(n,Fi)),gr.normalize(),wc.crossVectors(Fi,gr),s[0]=gr.x,s[4]=wc.x,s[8]=Fi.x,s[1]=gr.y,s[5]=wc.y,s[9]=Fi.y,s[2]=gr.z,s[6]=wc.z,s[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],A=n[5],f=n[9],u=n[13],d=n[2],m=n[6],g=n[10],p=n[14],y=n[3],v=n[7],x=n[11],w=n[15],M=s[0],b=s[4],E=s[8],D=s[12],B=s[1],P=s[5],F=s[9],N=s[13],R=s[2],H=s[6],V=s[10],L=s[14],Y=s[3],O=s[7],J=s[11],ne=s[15];return r[0]=a*M+o*B+c*R+l*Y,r[4]=a*b+o*P+c*H+l*O,r[8]=a*E+o*F+c*V+l*J,r[12]=a*D+o*N+c*L+l*ne,r[1]=h*M+A*B+f*R+u*Y,r[5]=h*b+A*P+f*H+u*O,r[9]=h*E+A*F+f*V+u*J,r[13]=h*D+A*N+f*L+u*ne,r[2]=d*M+m*B+g*R+p*Y,r[6]=d*b+m*P+g*H+p*O,r[10]=d*E+m*F+g*V+p*J,r[14]=d*D+m*N+g*L+p*ne,r[3]=y*M+v*B+x*R+w*Y,r[7]=y*b+v*P+x*H+w*O,r[11]=y*E+v*F+x*V+w*J,r[15]=y*D+v*N+x*L+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],A=e[6],f=e[10],u=e[14],d=e[3],m=e[7],g=e[11],p=e[15],y=c*u-l*f,v=o*u-l*A,x=o*f-c*A,w=a*u-l*h,M=a*f-c*h,b=a*A-o*h;return t*(m*y-g*v+p*x)-n*(d*y-g*w+p*M)+s*(d*v-m*w+p*b)-r*(d*x-m*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],A=e[9],f=e[10],u=e[11],d=e[12],m=e[13],g=e[14],p=e[15],y=t*o-n*a,v=t*c-s*a,x=t*l-r*a,w=n*c-s*o,M=n*l-r*o,b=s*l-r*c,E=h*m-A*d,D=h*g-f*d,B=h*p-u*d,P=A*g-f*m,F=A*p-u*m,N=f*p-u*g,R=y*N-v*F+x*P+w*B-M*D+b*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/R;return e[0]=(o*N-c*F+l*P)*H,e[1]=(s*F-n*N-r*P)*H,e[2]=(m*b-g*M+p*w)*H,e[3]=(f*M-A*b-u*w)*H,e[4]=(c*B-a*N-l*D)*H,e[5]=(t*N-s*B+r*D)*H,e[6]=(g*x-d*b-p*v)*H,e[7]=(h*b-f*x+u*v)*H,e[8]=(a*F-o*B+l*E)*H,e[9]=(n*B-t*F-r*E)*H,e[10]=(d*M-m*x+p*y)*H,e[11]=(A*x-h*M-u*y)*H,e[12]=(o*D-a*P-c*E)*H,e[13]=(t*P-n*D+s*E)*H,e[14]=(m*v-d*w-g*y)*H,e[15]=(h*w-A*v+f*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,A=o+o,f=r*l,u=r*h,d=r*A,m=a*h,g=a*A,p=o*A,y=c*l,v=c*h,x=c*A,w=n.x,M=n.y,b=n.z;return s[0]=(1-(m+p))*w,s[1]=(u+x)*w,s[2]=(d-v)*w,s[3]=0,s[4]=(u-x)*M,s[5]=(1-(f+p))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+v)*b,s[9]=(g-y)*b,s[10]=(1-(f+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ia.set(s[0],s[1],s[2]).length(),o=Ia.set(s[4],s[5],s[6]).length(),c=Ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cs.copy(this);let l=1/a,h=1/o,A=1/c;return cs.elements[0]*=l,cs.elements[1]*=l,cs.elements[2]*=l,cs.elements[4]*=h,cs.elements[5]*=h,cs.elements[6]*=h,cs.elements[8]*=A,cs.elements[9]*=A,cs.elements[10]*=A,t.setFromRotationMatrix(cs),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2*r/(t-e),A=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===Zi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===$a)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=A,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zi,c=!1){let l=this.elements,h=2/(t-e),A=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===Zi)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===$a)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=A,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_h.prototype.isMatrix4=!0;var qe=_h,Ia=new U,cs=new qe,Sb=new U(0,0,0),Tb=new U(1,1,1),gr=new U,wc=new U,Fi=new U,em=new qe,tm=new ln,us=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],A=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-A,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tm.setFromEuler(this),this.setFromQuaternion(tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var dl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Eb=0,nm=new U,La=new ln,Qs=new qe,_c=new U,Ko=new U,Cb=new U,Pb=new ln,im=new U(1,0,0),sm=new U(0,1,0),rm=new U(0,0,1),am={type:"added"},Bb={type:"removed"},Fa={type:"childadded",child:null},Df={type:"childremoved",child:null},Mn=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new us,n=new ln,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.multiply(La),this}rotateOnWorldAxis(e,t){return La.setFromAxisAngle(e,t),this.quaternion.premultiply(La),this}rotateX(e){return this.rotateOnAxis(im,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(im,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_c.copy(e):_c.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(Ko,_c,this.up):Qs.lookAt(_c,Ko,this.up),this.quaternion.setFromRotationMatrix(Qs),s&&(Qs.extractRotation(s.matrixWorld),La.setFromRotationMatrix(Qs),this.quaternion.premultiply(La.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bb),Df.child=e,this.dispatchEvent(Df),Df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,Cb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Pb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let A=c[l];r(e.shapes,A)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),A=a(e.shapes),f=a(e.skeletons),u=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),A.length>0&&(n.shapes=A),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new U(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rb={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],A=l.joints["thumb-tip"],f=h.position.distanceTo(A.position),u=.02,d=.005;l.inputState.pinching&&f>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function If(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=_u(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=If(a,r,e+1/3),this.g=If(a,r,e),this.b=If(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=u0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ft.workingToColorSpace(si.copy(this),e),Math.round(gt(si.r*255,0,255))*65536+Math.round(gt(si.g*255,0,255))*256+Math.round(gt(si.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(si.copy(this),t);let n=si.r,s=si.g,r=si.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let A=a-o;switch(l=h<=.5?A/(a+o):A/(2-a-o),a){case n:c=(s-r)/A+(s<r?6:0);break;case s:c=(r-n)/A+2;break;case r:c=(n-s)/A+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Vt){ft.workingToColorSpace(si.copy(this),e);let t=si.r,n=si.g,s=si.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Mc);let n=cl(vr.h,Mc.h,t),s=cl(vr.s,Mc.s,t),r=cl(vr.l,Mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Fe;Fe.NAMES=u0;var ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hs=new U,Ws=new U,Lf=new U,qs=new U,ka=new U,za=new U,om=new U,Ff=new U,kf=new U,zf=new U,Uf=new bt,Nf=new bt,Of=new bt,js=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hs.subVectors(e,t),s.cross(hs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hs.subVectors(s,t),Ws.subVectors(n,t),Lf.subVectors(e,t);let a=hs.dot(hs),o=hs.dot(Ws),c=hs.dot(Lf),l=Ws.dot(Ws),h=Ws.dot(Lf),A=a*l-o*o;if(A===0)return r.set(0,0,0),null;let f=1/A,u=(l*c-o*h)*f,d=(a*h-o*c)*f;return r.set(1-u-d,d,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,qs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qs.x),c.addScaledVector(a,qs.y),c.addScaledVector(o,qs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uf.setScalar(0),Nf.setScalar(0),Of.setScalar(0),Uf.fromBufferAttribute(e,t),Nf.fromBufferAttribute(e,n),Of.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uf,r.x),a.addScaledVector(Nf,r.y),a.addScaledVector(Of,r.z),a}static isFrontFacing(e,t,n,s){return hs.subVectors(n,t),Ws.subVectors(e,t),hs.cross(Ws).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hs.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),hs.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ka.subVectors(s,n),za.subVectors(r,n),Ff.subVectors(e,n);let c=ka.dot(Ff),l=za.dot(Ff);if(c<=0&&l<=0)return t.copy(n);kf.subVectors(e,s);let h=ka.dot(kf),A=za.dot(kf);if(h>=0&&A<=h)return t.copy(s);let f=c*A-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ka,a);zf.subVectors(e,r);let u=ka.dot(zf),d=za.dot(zf);if(d>=0&&u<=d)return t.copy(r);let m=u*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(za,o);let g=h*d-u*A;if(g<=0&&A-h>=0&&u-d>=0)return om.subVectors(r,s),o=(A-h)/(A-h+(u-d)),t.copy(s).addScaledVector(om,o);let p=1/(g+m+f);return a=m*p,o=f*p,t.copy(n).addScaledVector(ka,a).addScaledVector(za,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(As.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(As.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=As.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,As):As.fromBufferAttribute(r,a),As.applyMatrix4(e.matrixWorld),this.expandByPoint(As);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,As),As.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Tc.subVectors(this.max,Zo),Ua.subVectors(e.a,Zo),Na.subVectors(e.b,Zo),Oa.subVectors(e.c,Zo),br.subVectors(Na,Ua),xr.subVectors(Oa,Na),jr.subVectors(Ua,Oa);let t=[0,-br.z,br.y,0,-xr.z,xr.y,0,-jr.z,jr.y,br.z,0,-br.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-br.y,br.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!Gf(t,Ua,Na,Oa,Tc)||(t=[1,0,0,0,1,0,0,0,1],!Gf(t,Ua,Na,Oa,Tc))?!1:(Ec.crossVectors(br,xr),t=[Ec.x,Ec.y,Ec.z],Gf(t,Ua,Na,Oa,Tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,As).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(As).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xs=[new U,new U,new U,new U,new U,new U,new U,new U],As=new U,Sc=new ds,Ua=new U,Na=new U,Oa=new U,br=new U,xr=new U,jr=new U,Zo=new U,Tc=new U,Ec=new U,Jr=new U;function Gf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Jr.fromArray(i,r);let o=s.x*Math.abs(Jr.x)+s.y*Math.abs(Jr.y)+s.z*Math.abs(Jr.z),c=e.dot(Jr),l=t.dot(Jr),h=n.dot(Jr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var pn=new U,Cc=new Ee,Db=0,ht=class extends Ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?AA(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var pl=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ml=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ib=new ds,$o=new U,Hf=new U,_i=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ib.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Hf)),this.expandByPoint($o.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lb=0,Ji=new qe,Vf=new Mn,Ga=new U,ki=new ds,el=new ds,Fn=new U,Et=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rb(e)?ml:pl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,n){return Ji.makeTranslation(e,t,n),this.applyMatrix4(Ji),this}scale(e,t,n){return Ji.makeScale(e,t,n),this.applyMatrix4(Ji),this}lookAt(e){return Vf.lookAt(e),Vf.updateMatrix(),this.applyMatrix4(Vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ki.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];el.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(ki.min,el.min),ki.expandByPoint(Fn),Fn.addVectors(ki.max,el.max),ki.expandByPoint(Fn)):(ki.expandByPoint(el.min),ki.expandByPoint(el.max))}ki.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fn.fromBufferAttribute(o,l),c&&(Ga.fromBufferAttribute(e,l),Fn.add(Ga)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,c[D]=new U;let h=new U,A=new U,f=new U,u=new Ee,d=new Ee,m=new Ee,g=new U,p=new U;function y(D,B,P){l[D]=l[B]=l[P]=1,h.fromBufferAttribute(n,D),A.fromBufferAttribute(n,B),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,B),m.fromBufferAttribute(r,P),A.sub(h),f.sub(h),d.sub(u),m.sub(u);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(g.copy(A).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(F),p.copy(f).multiplyScalar(d.x).addScaledVector(A,-m.x).multiplyScalar(F),o[D].add(g),o[B].add(g),o[P].add(g),c[D].add(p),c[B].add(p),c[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,B=v.length;D<B;++D){let P=v[D],F=P.start,N=P.count;for(let R=F,H=F+N;R<H;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new U,w=new U,M=new U,b=new U;function E(D){M.fromBufferAttribute(s,D),b.copy(M);let B=o[D];x.copy(B),x.sub(M.multiplyScalar(M.dot(B))).normalize(),w.crossVectors(b,B);let F=w.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,F)}for(let D=0,B=n.count;D<B;++D)l[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,A=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let d=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),A.subVectors(s,r),h.cross(A),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,A=o.normalized,f=new l.constructor(c.length*h),u=0,d=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*h;for(let p=0;p<h;p++)f[d++]=l[u++]}return new ht(f,h,A)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,A=l.length;h<A;h++){let f=l[h],u=e(f,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let A=0,f=l.length;A<f;A++){let u=l[A];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],A=r[l];for(let f=0,u=A.length;f<u;f++)h.push(A[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let A=a[l];this.addGroup(A.start,A.count,A.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ir()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ui=new U,Mi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?AA(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}},Qf=new U,Fb=new U,kb=new Ke,fs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qf.subVectors(n,t).cross(Fb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kb.getNormalMatrix(e),s=this.coplanarPoint(Qf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zb=0,Zs=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=mo,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ta=class extends Zs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ha,tl=new U,Va=new U,Qa=new U,Wa=new Ee,nl=new Ee,d0=new qe,Pc=new U,il=new U,Bc=new U,cm=new Ee,Wf=new Ee,hm=new Ee,ro=class extends Mn{constructor(e=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Ha===void 0){Ha=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zi(t,5);Ha.setIndex([0,1,2,0,2,3]),Ha.setAttribute("position",new Mi(n,3,0,!1)),Ha.setAttribute("uv",new Mi(n,2,3,!1))}this.geometry=Ha,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Va.setFromMatrixScale(this.matrixWorld),d0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Va.multiplyScalar(-Qa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Rc(Pc.set(-.5,-.5,0),Qa,a,Va,s,r),Rc(il.set(.5,-.5,0),Qa,a,Va,s,r),Rc(Bc.set(.5,.5,0),Qa,a,Va,s,r),cm.set(0,0),Wf.set(1,0),hm.set(1,1);let o=e.ray.intersectTriangle(Pc,il,Bc,!1,tl);if(o===null&&(Rc(il.set(-.5,.5,0),Qa,a,Va,s,r),Wf.set(0,1),o=e.ray.intersectTriangle(Pc,Bc,il,!1,tl),o===null))return;let c=e.ray.origin.distanceTo(tl);c<e.near||c>e.far||t.push({distance:c,point:tl.clone(),uv:js.getInterpolation(tl,Pc,il,Bc,cm,Wf,hm,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Rc(i,e,t,n,s,r){Wa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(nl.x=r*Wa.x-s*Wa.y,nl.y=s*Wa.x+r*Wa.y):nl.copy(Wa),i.copy(e),i.x+=nl.x,i.y+=nl.y,i.applyMatrix4(d0)}var Ys=new U,qf=new U,Dc=new U,Ic=new U,gl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ys.copy(this.origin).addScaledVector(this.direction,t),Ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qf.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(qf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dc),o=Ic.dot(this.direction),c=-Ic.dot(Dc),l=Ic.lengthSq(),h=Math.abs(1-a*a),A,f,u,d;if(h>0)if(A=a*c-o,f=a*o-c,d=r*h,A>=0)if(f>=-d)if(f<=d){let m=1/h;A*=m,f*=m,u=A*(A+a*f+2*o)+f*(a*A+f+2*c)+l}else f=r,A=Math.max(0,-(a*f+o)),u=-A*A+f*(f+2*c)+l;else f=-r,A=Math.max(0,-(a*f+o)),u=-A*A+f*(f+2*c)+l;else f<=-d?(A=Math.max(0,-(-a*r+o)),f=A>0?-r:Math.min(Math.max(-r,-c),r),u=-A*A+f*(f+2*c)+l):f<=d?(A=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(A=Math.max(0,-(a*r+o)),f=A>0?r:Math.min(Math.max(-r,-c),r),u=-A*A+f*(f+2*c)+l);else f=a>0?-r:r,A=Math.max(0,-(a*f+o)),u=-A*A+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(qf).addScaledVector(Dc,f),u}intersectSphere(e,t){if(e.radius<0)return null;Ys.subVectors(e.center,this.origin);let n=Ys.dot(this.direction),s=Ys.dot(Ys)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),A>=0?(o=(e.min.z-f.z)*A,c=(e.max.z-f.z)*A):(o=(e.max.z-f.z)*A,c=(e.min.z-f.z)*A),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ys)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,A=e.x-a.x,f=e.y-a.y,u=e.z-a.z,d=t.x-a.x,m=t.y-a.y,g=t.z-a.z,p=n.x-a.x,y=n.y-a.y,v=n.z-a.z,x=Math.abs(c),w=Math.abs(l),M=Math.abs(h),b,E,D,B,P,F,N,R,H,V,L,Y;if(x>=w&&x>=M?(D=c,F=A,H=d,Y=p,c>=0?(b=l,E=h,B=f,P=u,N=m,R=g,V=y,L=v):(b=h,E=l,B=u,P=f,N=g,R=m,V=v,L=y)):w>=M?(D=l,F=f,H=m,Y=y,l>=0?(b=h,E=c,B=u,P=A,N=g,R=d,V=v,L=p):(b=c,E=h,B=A,P=u,N=d,R=g,V=p,L=v)):(D=h,F=u,H=g,Y=v,h>=0?(b=c,E=l,B=A,P=f,N=d,R=m,V=p,L=y):(b=l,E=c,B=f,P=A,N=m,R=d,V=y,L=p)),D===0)return null;let O=b/D,J=E/D,ne=1/D,be=B-O*F,Ie=P-J*F,K=N-O*H,le=R-J*H,ye=V-O*Y,Be=L-J*Y,me=ye*le-Be*K,Je=be*Be-Ie*ye,Kt=K*Ie-le*be;if(s){if(me<0||Je<0||Kt<0)return null}else if((me<0||Je<0||Kt<0)&&(me>0||Je>0||Kt>0))return null;let Ve=me+Je+Kt;if(Ve===0)return null;let vt=ne*(me*F+Je*H+Kt*Y);return(Ve>0?vt<0:vt>0)?null:this.at(vt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Am=new qe,Kr=new gl,Lc=new _i,fm=new U,Fc=new U,kc=new U,zc=new U,Xf=new U,Uc=new U,um=new U,Nc=new U,rt=class extends Mn{constructor(e=new Et,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Uc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],A=r[c];h!==0&&(Xf.fromBufferAttribute(A,e),a?Uc.addScaledVector(Xf,h):Uc.addScaledVector(Xf.sub(t),h))}t.add(Uc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Kr.copy(e.ray).recast(e.near),!(Lc.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Lc,fm)===null||Kr.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(Am.copy(r).invert(),Kr.copy(e.ray).applyMatrix4(Am),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){let g=f[d],p=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,w=v;x<w;x+=3){let M=o.getX(x),b=o.getX(x+1),E=o.getX(x+2);s=Oc(this,p,e,n,l,h,A,M,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let g=d,p=m;g<p;g+=3){let y=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=Oc(this,a,e,n,l,h,A,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=f.length;d<m;d++){let g=f[d],p=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,w=v;x<w;x+=3){let M=x,b=x+1,E=x+2;s=Oc(this,p,e,n,l,h,A,M,b,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let g=d,p=m;g<p;g+=3){let y=g,v=g+1,x=g+2;s=Oc(this,a,e,n,l,h,A,y,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ub(i,e,t,n,s,r,a,o){let c;if(e.side===vn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Bs,o),c===null)return null;Nc.copy(o),Nc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Nc);return l<t.near||l>t.far?null:{distance:l,point:Nc.clone(),object:i}}function Oc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Fc),i.getVertexPosition(c,kc),i.getVertexPosition(l,zc);let h=Ub(i,e,t,n,Fc,kc,zc,um);if(h){let A=new U;js.getBarycoord(um,Fc,kc,zc,A),s&&(h.uv=js.getInterpolatedAttribute(s,o,c,l,A,new Ee)),r&&(h.uv1=js.getInterpolatedAttribute(r,o,c,l,A,new Ee)),a&&(h.normal=js.getInterpolatedAttribute(a,o,c,l,A,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};js.getNormal(Fc,kc,zc,f.normal),h.face=f,h.barycoord=A}return h}var sl=new bt,dm=new bt,pm=new bt,Nb=new bt,mm=new qe,Gc=new U,Yf=new _i,gm=new qe,jf=new gl,vl=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kf,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ds),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yf.copy(this.boundingSphere),Yf.applyMatrix4(s),e.ray.intersectsSphere(Yf)!==!1&&(gm.copy(s).invert(),jf.copy(e.ray).applyMatrix4(gm),!(this.boundingBox!==null&&jf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$m?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dm.fromBufferAttribute(s.attributes.skinIndex,e),pm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(sl.copy(t),t.set(0,0,0,0)):(sl.set(t.x,t.y,t.z,1),t.set(0,0,0)),sl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pm.getComponent(r);if(a!==0){let o=dm.getComponent(r);mm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Nb.copy(sl).applyMatrix4(mm),a)}}return t.isVector4&&(t.w=sl.w),t.applyMatrix4(this.bindMatrixInverse)}},ao=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},oo=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=zn,h=zn,A,f){super(null,a,o,c,l,h,s,r,A,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vm=new qe,Ob=new qe,bl=class i{constructor(e=[],t=[]){this.uuid=ir(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ob;vm.multiplyMatrices(o,t[r]),vm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oo(t,e,e,Si,Hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new ao),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ui=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qa=new qe,bm=new qe,Hc=[],xm=new ds,Gb=new qe,rl=new rt,al=new _i,lo=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),xm.copy(e.boundingBox).applyMatrix4(qa),this.boundingBox.union(xm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qa),al.copy(e.boundingSphere).applyMatrix4(qa),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(n),e.ray.intersectsSphere(al)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qa),bm.multiplyMatrices(n,qa),rl.matrixWorld=bm,rl.raycast(e,Hc);for(let a=0,o=Hc.length;a<o;a++){let c=Hc[a];c.instanceId=r,c.object=this,t.push(c)}Hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Bh,Hi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zr=new _i,Hb=new Ee(.5,.5),Vc=new U,wr=class{constructor(e=new fs,t=new fs,n=new fs,s=new fs,r=new fs,a=new fs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],A=r[5],f=r[6],u=r[7],d=r[8],m=r[9],g=r[10],p=r[11],y=r[12],v=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-a,u-h,p-d,w-y).normalize(),s[1].setComponents(l+a,u+h,p+d,w+y).normalize(),s[2].setComponents(l+o,u+A,p+m,w+v).normalize(),s[3].setComponents(l-o,u-A,p-m,w-v).normalize(),n)s[4].setComponents(c,f,g,x).normalize(),s[5].setComponents(l-c,u-f,p-g,w-x).normalize();else if(s[4].setComponents(l-c,u-f,p-g,w-x).normalize(),t===Zi)s[5].setComponents(l+c,u+f,p+g,w+x).normalize();else if(t===$a)s[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=Hb.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vc.x=s.normal.x>0?e.max.x:e.min.x,Vc.y=s.normal.y>0?e.max.y:e.min.y,Vc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new qe,lh=class i{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ym.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wr),n[s].setFromProjectionMatrix(ym,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xl=class extends mn{constructor(e=[],t=oa,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends mn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends mn{constructor(e,t,n=ms,s,r,a,o=zn,c=zn,l,h=Ks,A=1){if(h!==Ks&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:A};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends $s{constructor(e,t=ms,n=oa,s,r,a=zn,o=zn,c,l=Ks){let h={width:e,height:e,depth:1},A=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wl=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cs=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],A=[],f=0,u=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(A,2));function d(m,g,p,y,v,x,w,M,b,E,D){let B=x/b,P=w/E,F=x/2,N=w/2,R=M/2,H=b+1,V=E+1,L=0,Y=0,O=new U;for(let J=0;J<V;J++){let ne=J*P-N;for(let be=0;be<H;be++){let Ie=be*B-F;O[m]=Ie*y,O[g]=ne*v,O[p]=R,l.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[p]=M>0?1:-1,h.push(O.x,O.y,O.z),A.push(be/b),A.push(1-J/E),L+=1}}for(let J=0;J<E;J++)for(let ne=0;ne<b;ne++){let be=f+ne+H*J,Ie=f+ne+H*(J+1),K=f+(ne+1)+H*(J+1),le=f+(ne+1)+H*J;c.push(be,Ie,le),c.push(Ie,K,le),Y+=6}o.addGroup(u,Y,D),u+=Y,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _r=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,h=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let A=0,f=3;A<=t;A++,f+=3){let u=n+A/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let A=1;A<=t;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ni=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],A=[],f=[],u=[],d=0,m=[],g=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new wt(A,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(u,2));function y(){let x=new U,w=new U,M=0,b=(t-e)/n;for(let E=0;E<=r;E++){let D=[],B=E/r,P=B*(t-e)+e;for(let F=0;F<=s;F++){let N=F/s,R=N*c+o,H=Math.sin(R),V=Math.cos(R);w.x=P*H,w.y=-B*n+g,w.z=P*V,A.push(w.x,w.y,w.z),x.set(H,b,V).normalize(),f.push(x.x,x.y,x.z),u.push(N,1-B),D.push(d++)}m.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let B=m[D][E],P=m[D+1][E],F=m[D+1][E+1],N=m[D][E+1];(e>0||D!==0)&&(h.push(B,P,N),M+=3),(t>0||D!==r-1)&&(h.push(P,F,N),M+=3)}l.addGroup(p,M,0),p+=M}function v(x){let w=d,M=new Ee,b=new U,E=0,D=x===!0?e:t,B=x===!0?1:-1;for(let F=1;F<=s;F++)A.push(0,g*B,0),f.push(0,B,0),u.push(.5,.5),d++;let P=d;for(let F=0;F<=s;F++){let R=F/s*c+o,H=Math.cos(R),V=Math.sin(R);b.x=D*V,b.y=g*B,b.z=D*H,A.push(b.x,b.y,b.z),f.push(0,B,0),M.x=H*.5+.5,M.y=V*.5*B+.5,u.push(M.x,M.y),d++}for(let F=0;F<s;F++){let N=w+F,R=P+F;x===!0?h.push(R,R+1,N):h.push(R+1,R,N),E+=3}l.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},co=class i extends Ni{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var en=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,A=e/o,f=t/c,u=[],d=[],m=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let v=0;v<l;v++){let x=v*A-r;d.push(x,-y,0),m.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let v=y+l*p,x=y+l*(p+1),w=y+1+l*(p+1),M=y+1+l*p;u.push(v,x,M),u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ho=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],A=e,f=(t-e)/s,u=new U,d=new Ee;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=A*Math.cos(p),u.y=A*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/t+1)/2,d.y=(u.y/t+1)/2,h.push(d.x,d.y)}A+=f}for(let m=0;m<s;m++){let g=m*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,x=y+n+1,w=y+n+2,M=y+1;o.push(v,x,M),o.push(x,w,M)}}this.setIndex(o),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oi=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],A=new U,f=new U,u=[],d=[],m=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=a+v*o,w=e*Math.cos(x),M=Math.sqrt(e*e-w*w),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let D=E/t,B=s+D*r;A.x=-M*Math.cos(B),A.y=w,A.z=M*Math.sin(B),d.push(A.x,A.y,A.z),f.copy(A).normalize(),m.push(f.x,f.y,f.z),g.push(D+b,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],x=h[p][y],w=h[p+1][y],M=h[p+1][y+1];(p!==0||a>0)&&u.push(v,x,M),(p!==n-1||c<Math.PI)&&u.push(x,w,M)}this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(m,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ca(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wm(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ai(i){let e={};for(let t=0;t<i.length;t++){let n=ca(i[t]);for(let s in n)e[s]=n[s]}return e}function wm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var sr={clone:ca,merge:ai},Qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qb,this.fragmentShader=Wb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=Vb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends Zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hA,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ch=class extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hh=class extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ah=class extends Mr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-n;break;case tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,c=2*n-t;break;case tu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,A=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-t)/(s-t),m=d*d,g=m*d,p=-f*g+2*f*m-f*d,y=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*d+1,v=(-1-u)*g+(1.5+u)*m+.5*d,x=u*g-u*m;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+y*a[l+w]+v*a[c+w]+x*a[A+w];return r}},fh=class extends Mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),A=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*A+a[c+f]*h;return r}},uh=class extends Mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends Mr{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,A=this.outTangents;if(!h||!A){let d=(n-t)/(s-t),m=1-d;for(let g=0;g!==o;++g)r[g]=a[l+g]*m+a[c+g]*d;return r}let f=o*2,u=e-1;for(let d=0;d!==o;++d){let m=a[l+d],g=a[c+d],p=u*f+d*2,y=A[p],v=A[p+1],x=e*f+d*2,w=h[x],M=h[x+1],b=Xb(n,t,y,w,s);r[d]=p0(b,m,v,M,g)}return r}};function p0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=p0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=qb(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Qc(e.settings)&&(n.settings={inTangents:Xa(e.settings.inTangents,Array),outTangents:Xa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hl:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break;case Zf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return Xc;case this.InterpolantFactoryMethodBezier:return Zf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Qc(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Qc(this.settings)&&(Mm(this.settings.inTangents,e),Mm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ab(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let A=o*n,f=A-n,u=A+n;for(let d=0;d!==n;++d){let m=t[A+d];if(m!==t[f+d]||m!==t[u+d]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let A=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[A+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gi.prototype.ValueTypeName="";Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=sh;var Sr=class extends Gi{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=hl;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};ph.prototype.ValueTypeName="color";var mh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};mh.prototype.ValueTypeName="number";var gh=class extends Mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},_l=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}};_l.prototype.ValueTypeName="quaternion";_l.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Gi{constructor(e,t,n){super(e,t,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=hl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}};vh.prototype.ValueTypeName="vector";var jc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,A){return l.push(h,A),this},this.removeHandler=function(h){let A=l.indexOf(h);return A!==-1&&l.splice(A,2),this},this.getHandler=function(h){for(let A=0,f=l.length;A<f;A+=2){let u=l[A],d=l[A+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new bh,fo=class{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=new WeakMap,xh=class extends fo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let A=Ya.get(a);A===void 0&&(A=[],Ya.set(a,A)),A.push({onLoad:t,onError:s})}return a}let o=eo("img");function c(){h(),t&&t(this);let A=Ya.get(this)||[];for(let f=0;f<A.length;f++){let u=A[f];u.onLoad&&u.onLoad(this)}Ya.delete(this),r.manager.itemEnd(e)}function l(A){h(),s&&s(A),jc.remove(`image:${e}`);let f=Ya.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onError&&d.onError(A)}Ya.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jc.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Er=class extends fo{constructor(e){super(e)}load(e,t,n,s){let r=new mn,a=new xh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ml=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cr=class extends Ml{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jf=new qe,Tm=new U,Em=new U,yh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tm),Em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===$a||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Jf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wc=new U,qc=new ln,Ss=new U,Sl=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wc,qc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wc,qc,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,qc,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yr=new U,Cm=new Ee,Pm=new Ee,Hn=class extends Sl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Pm),t.subVectors(Pm,Cm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var na=class extends Sl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends yh{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ia=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ja=-90,Ja=1,uo=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(ja,Ja,e,t);s.layers=this.layers,this.add(s);let r=new Hn(ja,Ja,e,t);r.layers=this.layers,this.add(r);let a=new Hn(ja,Ja,e,t);a.layers=this.layers,this.add(a);let o=new Hn(ja,Ja,e,t);o.layers=this.layers,this.add(o);let c=new Hn(ja,Ja,e,t);c.layers=this.layers,this.add(c);let l=new Hn(ja,Ja,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,A=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(A,f,u),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},wh=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yb(){this._document.hidden===!1&&this.reset()}var Cu="\\[\\]\\.:\\/",jb=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",Jb="[^"+Cu.replace("\\.","")+"]",Kb=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Zb=/(WCOD+)?/.source.replace("WCOD",Jb),$b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),tx=new RegExp("^"+Kb+Zb+$b+ex+"$"),nx=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jb,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=iu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sS=new Float32Array(1);var Fu=class Fu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fu.prototype.isMatrix2=!0;var su=Fu;function Bu(i,e,t,n){let s=ix(n);switch(t){case mu:return i*e;case Bh:return i*e/s.components*s.byteLength;case Rh:return i*e/s.components*s.byteLength;case Pr:return i*e*2/s.components*s.byteLength;case Dh:return i*e*2/s.components*s.byteLength;case gu:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Ih:return i*e*4/s.components*s.byteLength;case Ll:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fh:case zh:return Math.max(i,16)*Math.max(e,8)/4;case Lh:case kh:return Math.max(i,8)*Math.max(e,8)/2;case Uh:case Nh:case Gh:case Hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oh:case Ul:case Vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case eA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nA:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case iA:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sA:case rA:case aA:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oA:case lA:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nl:case cA:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case ri:case fu:return{byteLength:1,components:1};case vo:case uu:case Sn:return{byteLength:2,components:1};case Ch:case Ph:return{byteLength:2,components:4};case ms:case Eh:case Hi:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function U0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ux(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,A=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:A}}function n(o,c,l){let h=c.array,A=c.updateRanges;if(i.bindBuffer(l,o),A.length===0)i.bufferSubData(l,0,h);else{A.sort((u,d)=>u.start-d.start);let f=0;for(let u=1;u<A.length;u++){let d=A[f],m=A[u];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++f,A[f]=m)}A.length=f+1;for(let u=0,d=A.length;u<d;u++){let m=A[u];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xx=`#ifdef USE_AOMAP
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
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zx=`#define PI 3.141592653589793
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
} // validated`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,A1=`uniform sampler2D dfgLUT;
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
}`,f1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Iy=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,Uy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Oy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:vx,alphatest_pars_fragment:bx,aomap_fragment:xx,aomap_pars_fragment:yx,batching_pars_vertex:wx,batching_vertex:_x,begin_vertex:Mx,beginnormal_vertex:Sx,bsdfs:Tx,iridescence_fragment:Ex,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Dx,color_fragment:Ix,color_pars_fragment:Lx,color_pars_vertex:Fx,color_vertex:kx,common:zx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ox,emissivemap_fragment:Gx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Qx,envmap_fragment:Wx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Xx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:r1,envmap_vertex:jx,fog_vertex:Jx,fog_pars_vertex:Kx,fog_fragment:Zx,fog_pars_fragment:$x,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:h1,lights_physical_pars_fragment:A1,lights_fragment_begin:f1,lights_fragment_maps:u1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:b1,map_fragment:x1,map_pars_fragment:y1,map_particle_fragment:w1,map_particle_pars_fragment:_1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:S1,morphinstance_vertex:T1,morphcolor_vertex:E1,morphnormal_vertex:C1,morphtarget_pars_vertex:P1,morphtarget_vertex:B1,normal_fragment_begin:R1,normal_fragment_maps:D1,normal_pars_fragment:I1,normal_pars_vertex:L1,normal_vertex:F1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:z1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:O1,opaque_fragment:G1,packing:H1,premultiplied_alpha_fragment:V1,project_vertex:Q1,dithering_fragment:W1,dithering_pars_fragment:q1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:Z1,skinbase_vertex:$1,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:hy,uv_vertex:Ay,worldpos_vertex:fy,background_vert:uy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:vy,depth_vert:by,depth_frag:xy,distance_vert:yy,distance_frag:wy,equirect_vert:_y,equirect_frag:My,linedashed_vert:Sy,linedashed_frag:Ty,meshbasic_vert:Ey,meshbasic_frag:Cy,meshlambert_vert:Py,meshlambert_frag:By,meshmatcap_vert:Ry,meshmatcap_frag:Dy,meshnormal_vert:Iy,meshnormal_frag:Ly,meshphong_vert:Fy,meshphong_frag:ky,meshphysical_vert:zy,meshphysical_frag:Uy,meshtoon_vert:Ny,meshtoon_frag:Oy,points_vert:Gy,points_frag:Hy,shadow_vert:Vy,shadow_frag:Qy,sprite_vert:Wy,sprite_frag:qy},_e={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Is={basic:{uniforms:ai([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ai([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ai([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ai([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ai([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ai([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ai([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ai([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ai([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ai([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ai([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ai([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ai([_e.lights,_e.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Is.physical={uniforms:ai([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var uA={r:0,b:0,g:0},Xy=new qe,N0=new Ke;N0.set(-1,0,0,0,1,0,0,0,1);function Yy(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,c,l,h=null,A=0,f=null;function u(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let x=y.backgroundBlurriness>0;v=e.get(v,x)}return v}function d(y){let v=!1,x=u(y);x===null?g(a,o):x&&x.isColor&&(g(x,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let x=u(v);x&&x.isCubeTexture?(l===void 0&&(l=new rt(new Cs(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ca(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(N0),l.material.toneMapped=ft.getTransfer(x.colorSpace)!==_t,(h!==x||A!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,A=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new rt(new en(2,2),new Ut({name:"BackgroundMaterial",uniforms:ca(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||A!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,A=x.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(uA,Eu(i)),t.buffers.color.setClear(uA.r,uA.g,uA.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:d,addToRenderList:m,dispose:p}}function jy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,F,N,R,H){let V=!1,L=A(P,R,N,F);r!==L&&(r=L,l(r.object)),V=u(P,R,N,H),V&&d(P,R,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(P,F,N,R),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function A(P,F,N,R){let H=R.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let L=P.isInstancedMesh===!0?P.id:0,Y=V[L];Y===void 0&&(Y={},V[L]=Y);let O=Y[N.id];O===void 0&&(O={},Y[N.id]=O);let J=O[H];return J===void 0&&(J=f(c()),O[H]=J),J}function f(P){let F=[],N=[],R=[];for(let H=0;H<t;H++)F[H]=0,N[H]=0,R[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:R,object:P,attributes:{},index:null}}function u(P,F,N,R){let H=r.attributes,V=F.attributes,L=0,Y=N.getAttributes();for(let O in Y)if(Y[O].location>=0){let ne=H[O],be=V[O];if(be===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),ne===void 0||ne.attribute!==be||be&&ne.data!==be.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function d(P,F,N,R){let H={},V=F.attributes,L=0,Y=N.getAttributes();for(let O in Y)if(Y[O].location>=0){let ne=V[O];ne===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));let be={};be.attribute=ne,ne&&ne.data&&(be.data=ne.data),H[O]=be,L++}r.attributes=H,r.attributesNum=L,r.index=R}function m(){let P=r.newAttributes;for(let F=0,N=P.length;F<N;F++)P[F]=0}function g(P){p(P,0)}function p(P,F){let N=r.newAttributes,R=r.enabledAttributes,H=r.attributeDivisors;N[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),H[P]!==F&&(i.vertexAttribDivisor(P,F),H[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let N=0,R=F.length;N<R;N++)F[N]!==P[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function v(P,F,N,R,H,V,L){L===!0?i.vertexAttribIPointer(P,F,N,H,V):i.vertexAttribPointer(P,F,N,R,H,V)}function x(P,F,N,R){m();let H=R.attributes,V=N.getAttributes(),L=F.defaultAttributeValues;for(let Y in V){let O=V[Y];if(O.location>=0){let J=H[Y];if(J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ne=J.normalized,be=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;let K=Ie.buffer,le=Ie.type,ye=Ie.bytesPerElement,Be=le===i.INT||le===i.UNSIGNED_INT||J.gpuType===Eh;if(J.isInterleavedBufferAttribute){let me=J.data,Je=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Kt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ve=0;Ve<O.locationSize;Ve++)p(O.location+Ve,me.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ve=0;Ve<O.locationSize;Ve++)g(O.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ve=0;Ve<O.locationSize;Ve++)v(O.location+Ve,be/O.locationSize,le,ne,Je*ye,(Kt+be/O.locationSize*Ve)*ye,Be)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<O.locationSize;me++)p(O.location+me,J.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<O.locationSize;me++)g(O.location+me);i.bindBuffer(i.ARRAY_BUFFER,K);for(let me=0;me<O.locationSize;me++)v(O.location+me,be/O.locationSize,le,ne,be*ye,be/O.locationSize*me*ye,Be)}}else if(L!==void 0){let ne=L[Y];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(O.location,ne);break;case 3:i.vertexAttrib3fv(O.location,ne);break;case 4:i.vertexAttrib4fv(O.location,ne);break;default:i.vertexAttrib1fv(O.location,ne)}}}}y()}function w(){D();for(let P in n){let F=n[P];for(let N in F){let R=F[N];for(let H in R){let V=R[H];for(let L in V)h(V[L].object),delete V[L];delete R[H]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let N in F){let R=F[N];for(let H in R){let V=R[H];for(let L in V)h(V[L].object),delete V[L];delete R[H]}}delete n[P.id]}function b(P){for(let F in n){let N=n[F];for(let R in N){let H=N[R];if(H[P.id]===void 0)continue;let V=H[P.id];for(let L in V)h(V[L].object),delete V[L];delete H[P.id]}}}function E(P){for(let F in n){let N=n[F],R=P.isInstancedMesh===!0?P.id:0,H=N[R];if(H!==void 0){for(let V in H){let L=H[V];for(let Y in L)h(L[Y].object),delete L[Y];delete H[V]}delete N[R],Object.keys(N).length===0&&delete n[F]}}}function D(){B(),a=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function Jy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ky(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Si&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ri&&b!==Hi&&!E&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:A,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,maxSamples:w,samples:M}}function Zy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fs,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(A,f){let u=A.length!==0||f||n!==0||s;return s=f,n=A.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,f){t=h(A,f,0)},this.setState=function(A,f,u){let d=A.clippingPlanes,m=A.clipIntersection,g=A.clipShadows,p=i.get(A);if(!s||d===null||d.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,v=y*4,x=p.clippingState||null;c.value=x,x=h(d,f,v,u);for(let w=0;w!==v;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(A,f,u,d){let m=A!==null?A.length:0,g=null;if(m!==0){if(g=c.value,d!==!0||g===null){let p=u+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=u;v!==m;++v,x+=4)a.copy(A[v]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}var Hl=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:er});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Qn),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},g0=256,$y=3,ew=20,O0=256,G0=16,tw=3,nw=new U,iw=new Fe,Br=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new rt(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=nw}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let A=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,d=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(iw));let g=new uo(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=A,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=d,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Mu(e))}_fromTexture(e,t){e.mapping===oa||e.mapping===go?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=v0(e,!1,!1),n=Math.log2(e)-$y;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=v0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===oa||e.mapping===go?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sw(),this._integrationMaterial=rw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/G0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tw)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(O0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function v0(i,e,t){return new Hl(i,{minFilter:di,generateMipmaps:e,type:Sn,colorSpace:Al,depthBuffer:t})}function Vl(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:vn,blending:er,depthTest:!1,depthWrite:!1})}function sw(){return Vl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O0}u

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
	`)}function rw(){return Vl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G0}},`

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
	`)}function aw(){return Vl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ew}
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
	`)}function b0(){return Vl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(){return Vl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ow(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Mh||u===Sh)if(e.has(f)){let d=e.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let m=new Hl(d.height);return m.fromEquirectangularTexture(i,f),e.set(f,m),f.addEventListener("dispose",l),o(m.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===Mh||u===Sh,m=u===oa||u===go;if(d||m){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Br(i)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return d&&y&&y.height>0||m&&y&&c(y)?(n===null&&(n=new Br(i)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===Mh?f.mapping=oa:u===Sh&&(f.mapping=go),f}function c(f){let u=0,d=6;for(let m=0;m<d;m++)f[m]!==void 0&&u++;return u===d}function l(f){let u=f.target;u.removeEventListener("dispose",l);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function A(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:A}}function lw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ol("WebGLRenderer: "+n+" extension not supported."),s}}}function cw(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(d){let m=d.attributes;for(let g in m)e.update(m[g],i.ARRAY_BUFFER)}function A(d){let m=d.index,g=d.attributes.position,p=0;if(g===void 0)return;let y=m!==null?m.array.length:g.array.length/3-1,v=g.count>=65535?ml:pl,x=new v(Math.ceil(y/3)*6,1),w=x.array;if(m!==null){let b=m.array;p=m.version;for(let E=0,D=0;E<y;E+=3){let B=b[E+0],P=b[E+1],F=b[E+2];w[D++]=B,w[D++]=P,w[D++]=P,w[D++]=F,w[D++]=F,w[D++]=B}}else{p=g.version;for(let b=0,E=0;b<y;b+=3){let D=b+0,B=b+1,P=b+2;w[E++]=D,w[E++]=B,w[E++]=B,w[E++]=P,w[E++]=P,w[E++]=D}}x.version=p;let M=r.get(d);M&&e.remove(M),r.set(d,x)}function f(d){let m=r.get(d);if(m){let g=d.index;g!==null&&m.version<g.version&&A(d)}else A(d);return r.get(d)}function u(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function hw(i,e,t){let n;function s(A){n=A}let r,a;function o(A){r=A.type,a=A.bytesPerElement}function c(A,f){i.drawElements(n,f,r,A*a),t.update(f,n,1)}function l(A,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,A*a,u),t.update(f,n,u))}function h(A,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,A,0,u);let m=0;for(let g=0;g<u;g++)m+=f[g];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Aw(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fw(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,A=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==A){let D=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;u===!0&&(v=1),d===!0&&(v=2),m===!0&&(v=3);let x=o.attributes.position.count*v,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*w*4*A),b=new $r(M,x,w,A);b.type=Hi,b.needsUpdate=!0;let E=v*4;for(let B=0;B<A;B++){let P=g[B],F=p[B],N=y[B],R=x*w*4*B;for(let H=0;H<P.count;H++){let V=H*E;u===!0&&(s.fromBufferAttribute(P,H),M[R+V+0]=s.x,M[R+V+1]=s.y,M[R+V+2]=s.z,M[R+V+3]=0),d===!0&&(s.fromBufferAttribute(F,H),M[R+V+4]=s.x,M[R+V+5]=s.y,M[R+V+6]=s.z,M[R+V+7]=0),m===!0&&(s.fromBufferAttribute(N,H),M[R+V+8]=s.x,M[R+V+9]=s.y,M[R+V+10]=s.z,M[R+V+11]=N.itemSize===4?s.w:1)}}f={count:A,texture:b,size:new Ee(x,w)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let d=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uw(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,A=l.geometry,f=e.get(l,A);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var dw={[El]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[aa]:"NEUTRAL_TONE_MAPPING",[Rl]:"CUSTOM_TONE_MAPPING"};function pw(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Et;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let A=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rt(h,A),u=new na(-1,1,1,-1,0,1),d=null,m=null,g=!1,p,y=null,v=[],x=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),c!==null&&c.setSize(w,M);for(let b=0;b<v.length;b++){let E=v[b];E.setSize&&E.setSize(w,M)}},this.setEffects=function(w){v=w,x=v.length>0&&v[0].isRenderPass===!0;let M=a.width,b=a.height;v.length>0&&o===null&&(o=new cn(M,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(M,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(D=>D.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new $s(M,b),r===!0&&(l.format=tr,l.type=la)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let D=0;D<v.length;D++){let B=v[D];B.setSize&&B.setSize(M,b),E&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(w,M){if(g||w.toneMapping===Rs&&v.length===0)return!1;if(y=M,M!==null){let b=M.width,E=M.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return x===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Rs,!0},this.hasRenderPass=function(){return x},this.end=function(w,M){w.toneMapping=p,g=!0;let b=a,E=o;for(let D=0;D<v.length;D++){let B=v[D];B.enabled!==!1&&(B.render(w,E,b,M),B.needsSwap!==!1&&(b=E,E=E===o?c:o))}if(d!==w.outputColorSpace||m!==w.toneMapping){d=w.outputColorSpace,m=w.toneMapping,A.defines={},ft.getTransfer(d)===_t&&(A.defines.SRGB_TRANSFER="");let D=dw[m];D&&(A.defines[D]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=b.texture,w.setRenderTarget(y),w.render(f,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),A.dispose()}}var H0=new mn,V0=new $s(1,1),Q0=new yl(1),W0=new $r,q0=new oh,X0=new xl,y0=[],w0=[],_0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);function xo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=y0[s];if(r===void 0&&(r=new Float32Array(s),y0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mA(i,e){let t=w0[e];t===void 0&&(t=new Int32Array(e),w0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function vw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function bw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function xw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;S0.set(n),i.uniformMatrix2fv(this.addr,!1,S0),En(t,n)}}function yw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),En(t,n)}}function ww(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;_0.set(n),i.uniformMatrix4fv(this.addr,!1,_0),En(t,n)}}function _w(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Sw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Tw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Ew(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Pw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Bw(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function gA(i){return i.version===0&&(i.compareFunction=xu,i.needsUpdate=!0),i}function Rw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gA(V0):r=H0,t.setTexture2D(e||r,s)}function Dw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||q0,s)}function Iw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gA(Q0):r=X0,t.setTextureCube(e||r,s)}function Lw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||W0,s)}function Fw(i){switch(i){case 5126:return mw;case 35664:return gw;case 35665:return vw;case 35666:return bw;case 35674:return xw;case 35675:return yw;case 35676:return ww;case 5124:case 35670:return _w;case 35667:case 35671:return Mw;case 35668:case 35672:return Sw;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return Cw;case 36295:return Pw;case 36296:return Bw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Iw;case 36289:case 36303:case 36311:case 36292:return Lw}}function kw(i,e){i.uniform1fv(this.addr,e)}function zw(i,e){let t=xo(e,this.size,2);i.uniform2fv(this.addr,t)}function Uw(i,e){let t=xo(e,this.size,3);i.uniform3fv(this.addr,t)}function Nw(i,e){let t=xo(e,this.size,4);i.uniform4fv(this.addr,t)}function Ow(i,e){let t=xo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gw(i,e){let t=xo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hw(i,e){let t=xo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vw(i,e){i.uniform1iv(this.addr,e)}function Qw(i,e){i.uniform2iv(this.addr,e)}function Ww(i,e){i.uniform3iv(this.addr,e)}function qw(i,e){i.uniform4iv(this.addr,e)}function Xw(i,e){i.uniform1uiv(this.addr,e)}function Yw(i,e){i.uniform2uiv(this.addr,e)}function jw(i,e){i.uniform3uiv(this.addr,e)}function Jw(i,e){i.uniform4uiv(this.addr,e)}function Kw(i,e,t){let n=this.cache,s=e.length,r=mA(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gA(V0):a=H0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zw(i,e,t){let n=this.cache,s=e.length,r=mA(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||q0,r[a])}function $w(i,e,t){let n=this.cache,s=e.length,r=mA(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gA(Q0):a=X0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e_(i,e,t){let n=this.cache,s=e.length,r=mA(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||W0,r[a])}function t_(i){switch(i){case 5126:return kw;case 35664:return zw;case 35665:return Uw;case 35666:return Nw;case 35674:return Ow;case 35675:return Gw;case 35676:return Hw;case 5124:case 35670:return Vw;case 35667:case 35671:return Qw;case 35668:case 35672:return Ww;case 35669:case 35673:return qw;case 5125:return Xw;case 36294:return Yw;case 36295:return jw;case 36296:return Jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Kw;case 35679:case 36299:case 36307:return Zw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return e_}}var Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fw(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}},Ou=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function T0(i,e){i.seq.push(e),i.map[e.id]=e}function n_(i,e,t){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),a=ku.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){T0(t,l===void 0?new Uu(o,i,e):new Nu(o,i,e));break}else{let A=t.map[o];A===void 0&&(A=new Ou(o),T0(t,A)),t=A}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);n_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function E0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i_=37297,s_=0;function r_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var C0=new Ke;function a_(i){ft._getMatrix(C0,ft.workingColorSpace,i);let e=`mat3( ${C0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case fl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function P0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(e),o)}else return r}function o_(i,e){let t=a_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[El]:"Linear",[Cl]:"Reinhard",[Pl]:"Cineon",[Bl]:"ACESFilmic",[Dl]:"AgX",[aa]:"Neutral",[Rl]:"Custom"};function c_(i,e){let t=l_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dA=new U;function h_(){ft.getLuminanceCoefficients(dA);let i=dA.x.toFixed(4),e=dA.y.toFixed(4),t=dA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function f_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function u_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gl(i){return i!==""}function B0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(d_,p_)}function p_(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gu(t)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(i){return i.replace(m_,g_)}function g_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var v_={[sa]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function b_(i){return v_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[go]:"ENVMAP_MODE_REFRACTION"};function y_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Km]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function __(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function M_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=b_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y_(t),A=__(t),f=A_(t),u=f_(r),d=s.createProgram(),m,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Gl).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Gl).join(`
`),g.length>0&&(g+=`
`)):(m=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),g=[I0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?et.tonemapping_pars_fragment:"",t.toneMapping!==Rs?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gl).join(`
`)),a=Gu(a),a=B0(a,t),a=R0(a,t),o=Gu(o),o=B0(o,t),o=R0(o,t),a=D0(a),o=D0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+m+a,v=p+g+o,x=E0(s,s.VERTEX_SHADER,y),w=E0(s,s.FRAGMENT_SHADER,v);s.attachShader(d,x),s.attachShader(d,w),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(B){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",F=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(w)||"",R=P.trim(),H=F.trim(),V=N.trim(),L=!0,Y=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,w);else{let O=P0(s,x,"vertex"),J=P0(s,w,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+R+`
`+O+`
`+J)}else R!==""?Ge("WebGLProgram: Program Info Log:",R):(H===""||V==="")&&(Y=!1);Y&&(B.diagnostics={runnable:L,programLog:R,vertexShader:{log:H,prefix:m},fragmentShader:{log:V,prefix:g}})}s.deleteShader(x),s.deleteShader(w),b=new bo(s,d),E=u_(s,d)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(d,i_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=w,this}var S_=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vu(e),t.set(e,n)),n}},Vu=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function T_(i){return i===Pr||i===Ul||i===Nl}function E_(i,e,t,n,s,r){let a=new dl,o=new Hu,c=new Set,l=[],h=new Map,A=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,E,D,B,P,F){let N=B.fog,R=P.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,L=e.get(b.envMap||H,V),Y=f[b.type],O=n.precision;b.precision!==null&&(O=n.getMaxPrecision(b.precision),O!==b.precision&&Ge("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ne=J!==void 0?J.length:0,be=0;R.morphAttributes.position!==void 0&&(be=1),R.morphAttributes.normal!==void 0&&(be=2),R.morphAttributes.color!==void 0&&(be=3);let Ie,K,le,ye;if(Y){let we=Is[Y];Ie=we.vertexShader,K=we.fragmentShader}else{Ie=b.vertexShader,K=b.fragmentShader;let we=o.getVertexShaderStage(b),Rt=o.getFragmentShaderStage(b);o.update(b,we,Rt),le=we.id,ye=Rt.id}let Be=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Je=P.isInstancedMesh===!0,Kt=P.isBatchedMesh===!0,Ve=!!b.map,vt=!!b.matcap,Bt=!!L,ot=Bt&&L.isPMREMTexture===!0,yn=!!b.aoMap,Zt=!!b.lightMap,$n=!!b.bumpMap&&b.wireframe===!1,kt=!!b.normalMap,Li=!!b.displacementMap,on=!!b.emissiveMap,ei=!!b.metalnessMap,wi=!!b.roughnessMap,wn=b.anisotropy>0,z=b.clearcoat>0,Ai=b.diffuseRoughness>0,It=b.dispersion>0,Tt=b.retroreflectivity>0,de=b.iridescence>0,_n=b.sheen>0,Qe=b.transmission>0,Ze=wn&&!!b.anisotropyMap,C=z&&!!b.clearcoatMap,_=z&&!!b.clearcoatNormalMap,W=z&&!!b.clearcoatRoughnessMap,re=Ai&&!!b.diffuseRoughnessMap,ie=de&&!!b.iridescenceMap,he=de&&!!b.iridescenceThicknessMap,ge=_n&&!!b.sheenColorMap,$=_n&&!!b.sheenRoughnessMap,ee=!!b.specularMap,fe=!!b.specularColorMap,I=!!b.specularIntensityMap,te=Qe&&!!b.transmissionMap,Z=Qe&&!!b.thicknessMap,ue=!!b.gradientMap,ce=!!b.alphaMap,Ae=b.alphaTest>0,ze=!!b.alphaHash,lt=!!b.extensions,oe=Rs;b.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Oe=ot?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,st={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:Ie,fragmentShader:K,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:Kt,batchingColor:Kt&&P._colorsTexture!==null,instancing:Je,instancingColor:Je&&P.instanceColor!==null,instancingMorph:Je&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ve,matcap:vt,envMap:Bt,envMapMode:Bt&&L.mapping,envMapPMREM:ot,envMapMaxLod:ot?Oe.length-1:null,envMapSize:ot?Oe[0].width:null,aoMap:yn,lightMap:Zt,bumpMap:$n,normalMap:kt,displacementMap:Li,emissiveMap:on,normalMapObjectSpace:kt&&b.normalMapType===n0,normalMapTangentSpace:kt&&b.normalMapType===hA,packedNormalMap:kt&&b.normalMapType===hA&&T_(b.normalMap.format),metalnessMap:ei,roughnessMap:wi,anisotropy:wn,anisotropyMap:Ze,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:Ai,diffuseRoughnessMap:re,dispersion:It,retroreflection:Tt,iridescence:de,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:_n,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:ee,specularColorMap:fe,specularIntensityMap:I,transmission:Qe,transmissionMap:te,thicknessMap:Z,gradientMap:ue,opaque:b.transparent===!1&&b.blending===mo&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ae,alphaHash:ze,combine:b.combine,mapUv:Ve&&u(b.map.channel),aoMapUv:yn&&u(b.aoMap.channel),lightMapUv:Zt&&u(b.lightMap.channel),bumpMapUv:$n&&u(b.bumpMap.channel),normalMapUv:kt&&u(b.normalMap.channel),displacementMapUv:Li&&u(b.displacementMap.channel),emissiveMapUv:on&&u(b.emissiveMap.channel),metalnessMapUv:ei&&u(b.metalnessMap.channel),roughnessMapUv:wi&&u(b.roughnessMap.channel),anisotropyMapUv:Ze&&u(b.anisotropyMap.channel),clearcoatMapUv:C&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(b.sheenRoughnessMap.channel),specularMapUv:ee&&u(b.specularMap.channel),specularColorMapUv:fe&&u(b.specularColorMap.channel),specularIntensityMapUv:I&&u(b.specularIntensityMap.channel),transmissionMapUv:te&&u(b.transmissionMap.channel),thicknessMapUv:Z&&u(b.thicknessMap.channel),alphaMapUv:ce&&u(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(kt||wn),vertexNormals:!!R.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Ve||ce),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||R.attributes.normal===void 0&&kt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ve&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:on&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:lt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&b.extensions.multiDraw===!0||Kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)E.push(D),E.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(g(E,b),p(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function p(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let E=f[b.type],D;if(E){let B=Is[E];D=sr.clone(B.uniforms)}else D=b.uniforms;return D}function v(b,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new M_(i,E,b,s),l.push(D),h.set(E,D)),D}function x(b){if(--b.usedTimes===0){let E=l.indexOf(b);l[E]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:M}}function C_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function P_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function L0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function F0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,d,m,g,p){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:u,material:d,materialVariant:a(f),groupOrder:m,renderOrder:f.renderOrder,z:g,group:p},i[e]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=d,y.materialVariant=a(f),y.groupOrder=m,y.renderOrder=f.renderOrder,y.z=g,y.group=p),e++,y}function c(f,u,d,m,g,p,y){y.reversedDepth===!0&&(g=-g);let v=o(f,u,d,m,g,p);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):t.push(v)}function l(f,u,d,m,g,p){let y=o(f,u,d,m,g,p);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,u){t.length>1&&t.sort(f||P_),n.length>1&&n.sort(u||L0),s.length>1&&s.sort(u||L0)}function A(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:A,sort:h}}function B_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new F0,i.set(n,[a])):s>=r.length?(a=new F0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function D_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I_=0;function L_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F_(i){let e=new R_,t=D_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new qe,a=new qe;function o(l){let h=0,A=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,d=0,m=0,g=0,p=0,y=0,v=0,x=0,w=0,M=0,b=0,E=0,D=0,B=0;l.sort(L_);for(let F=0,N=l.length;F<N;F++){let R=l[F],H=R.color,V=R.intensity,L=R.distance,Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Pr?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=H.r*V,A+=H.g*V,f+=H.b*V;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],V);B++}else if(R.isSunLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[d]=ne,n.sunShadowMap[d]=Y;let be=J.getViewportCount();for(let Ie=0;Ie<be;Ie++)n.sunShadowMatrix[m+Ie]=J.getMatrix(Ie),n.sunShadowCascade[m+Ie]=J._cascadeData[Ie];m+=be,d++}n.sun[u]=O,u++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=O,g++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(H).multiplyScalar(V),O.distance=L,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[y]=O;let J=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[y]=J.matrix,R.castShadow){let ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[y]=ne,n.spotShadowMap[y]=Y,b++}y++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(H).multiplyScalar(V),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=O,v++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let J=R.shadow,ne=t.get(R);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(V),O.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[x]=O,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=A,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==v||P.hemiLength!==x||P.numSunShadows!==d||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==b||P.numSpotMaps!==E||P.numLightProbes!==B)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=p,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=B,P.sunLength=u,P.directionalLength=g,P.pointLength=p,P.spotLength=y,P.rectAreaLength=v,P.hemiLength=x,P.numSunShadows=d,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=b,P.numSpotMaps=E,P.numLightProbes=B,n.version=I_++)}function c(l,h){let A=0,f=0,u=0,d=0,m=0,g=0,p=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let x=l[y];if(x.isSunLight){let w=n.sun[A];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),A++}else if(x.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),f++}else if(x.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let w=n.rectArea[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function k0(i){let e=new F_(i),t=[],n=[],s=[];function r(A){h.camera=A,t.length=0,n.length=0,s.length=0}function a(A){A.isLightProbeGrid?s.push(A):t.push(A)}function o(A){n.push(A)}function c(){e.setup(t),s.sort((A,f)=>A.priority-f.priority||A.id-f.id)}function l(A){e.setupView(t,A)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function k_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new k0(i),e.set(s,[o])):r>=a.length?(o=new k0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,N_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],O_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],z0=new qe,Ol=new U,zu=new U;function G_(i,e,t){let n=new wr,s=new Ee,r=new Ee,a=new bt,o=new ch,c=new hh,l={},h=t.maxTextureSize,A={[Bs]:vn,[vn]:Bs,[Qt]:Qt},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:z_,fragmentShader:U_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new Et;d.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new rt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let p=this.type;this.render=function(M,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Dm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let D=i.getRenderTarget(),B=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(er),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==this.type;N&&b.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(H=>H.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,H=M.length;R<H;R++){let V=M[R],L=V.shadow;if(L===void 0){Ge("WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===po){if(V.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new cn(s.x,s.y,{format:Pr,type:Sn,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),L.map.texture.name=V.name+".shadowMap",L.map.depthTexture=new $s(s.x,s.y,Hi),L.map.depthTexture.name=V.name+".shadowMapDepth",L.map.depthTexture.format=Ks,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=zn,L.map.depthTexture.magFilter=zn}else V.isPointLight?(L.map=new Hl(s.x),L.map.depthTexture=new yl(s.x,ms)):(L.map=new cn(s.x,s.y),L.map.depthTexture=new $s(s.x,s.y,ms)),L.map.depthTexture.name=V.name+".shadowMap",L.map.depthTexture.format=Ks,this.type===sa?(L.map.depthTexture.compareFunction=O?bu:vu,L.map.depthTexture.minFilter=Qn,L.map.depthTexture.magFilter=Qn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=zn,L.map.depthTexture.magFilter=zn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let J=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();V.isPointLight!==!0&&L.updateMatrices(V,E);let ne=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:E.layers;for(let be=0;be<J;be++){let Ie=L.getCamera(be);if(V.isPointLight){let K=L.camera,le=L.matrix,ye=V.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),Ol.setFromMatrixPosition(V.matrixWorld),K.position.copy(Ol),zu.copy(K.position),zu.add(N_[be]),K.up.copy(O_[be]),K.lookAt(zu),K.updateMatrixWorld(),le.makeTranslation(-Ol.x,-Ol.y,-Ol.z),z0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L._frustum.setFromProjectionMatrix(z0,K.coordinateSystem,K.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,be),i.clear();else{be===0&&(i.setRenderTarget(L.map),i.clear());let K=L.getViewport(be);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=L.getFrustum(be),x(b,E,Ie,V,ne,this.type)}L.isPointLightShadow!==!0&&this.type===po&&y(L,E),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,B,P)};function y(M,b){let E=e.update(m);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new cn(s.x,s.y,{format:Pr,type:Sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,E,f,m,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,E,u,m,null)}function v(M,b,E,D){let B=null,P=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)B=P;else if(B=E.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let F=B.uuid,N=b.uuid,R=l[F];R===void 0&&(R={},l[F]=R);let H=R[N];H===void 0&&(H=B.clone(),R[N]=H,b.addEventListener("dispose",w)),B=H}if(B.visible=b.visible,B.wireframe=b.wireframe,D===po?B.side=b.shadowSide!==null?b.shadowSide:b.side:B.side=b.shadowSide!==null?b.shadowSide:A[b.side],B.alphaMap=b.alphaMap,B.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,B.map=b.map,B.clipShadows=b.clipShadows,B.clippingPlanes=b.clippingPlanes,B.clipIntersection=b.clipIntersection,B.displacementMap=b.displacementMap,B.displacementScale=b.displacementScale,B.displacementBias=b.displacementBias,B.wireframeLinewidth=b.wireframeLinewidth,B.linewidth=b.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let F=i.properties.get(B);F.light=E}return B}function x(M,b,E,D,B,P){if(M.visible===!1)return;if(M.layers.test(B)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===po)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let R=e.update(M),H=M.material;if(Array.isArray(H)){let V=R.groups;for(let L=0,Y=V.length;L<Y;L++){let O=V[L],J=H[O.materialIndex];if(J&&J.visible){let ne=v(M,J,D,P);M.onBeforeShadow(i,M,b,E,R,ne,O),i.renderBufferDirect(E,null,R,ne,M,O),M.onAfterShadow(i,M,b,E,R,ne,O)}}}else if(H.visible){let V=v(M,H,D,P);M.onBeforeShadow(i,M,b,E,R,V,null),i.renderBufferDirect(E,null,R,V,M,null),M.onAfterShadow(i,M,b,E,R,V,null)}}let N=M.children;for(let R=0,H=N.length;R<H;R++)x(N[R],b,E,D,B,P)}function w(M){M.target.removeEventListener("dispose",w);for(let E in l){let D=l[E],B=M.target.uuid;B in D&&(D[B].dispose(),delete D[B])}}}function H_(i,e){function t(){let I=!1,te=new bt,Z=null,ue=new bt(0,0,0,0);return{setMask:function(ce){Z!==ce&&!I&&(i.colorMask(ce,ce,ce,ce),Z=ce)},setLocked:function(ce){I=ce},setClear:function(ce,Ae,ze,lt,oe){oe===!0&&(ce*=lt,Ae*=lt,ze*=lt),te.set(ce,Ae,ze,lt),ue.equals(te)===!1&&(i.clearColor(ce,Ae,ze,lt),ue.copy(te))},reset:function(){I=!1,Z=null,ue.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,Z=null,ue=null,ce=null;return{setReversed:function(Ae){if(te!==Ae){let ze=e.get("EXT_clip_control");Ae?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),te=Ae;let lt=ce;ce=null,this.setClear(lt)}},getReversed:function(){return te},setTest:function(Ae){Ae?me(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Ae){Z!==Ae&&!I&&(i.depthMask(Ae),Z=Ae)},setFunc:function(Ae){if(te&&(Ae=f0[Ae]),ue!==Ae){switch(Ae){case Jc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Za:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case eh:i.depthFunc(i.GEQUAL);break;case th:i.depthFunc(i.GREATER);break;case nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ae}},setLocked:function(Ae){I=Ae},setClear:function(Ae){ce!==Ae&&(ce=Ae,te&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){I=!1,Z=null,ue=null,ce=null,te=!1}}}function s(){let I=!1,te=null,Z=null,ue=null,ce=null,Ae=null,ze=null,lt=null,oe=null;return{setTest:function(Oe){I||(Oe?me(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Oe){te!==Oe&&!I&&(i.stencilMask(Oe),te=Oe)},setFunc:function(Oe,st,we){(Z!==Oe||ue!==st||ce!==we)&&(i.stencilFunc(Oe,st,we),Z=Oe,ue=st,ce=we)},setOp:function(Oe,st,we){(Ae!==Oe||ze!==st||lt!==we)&&(i.stencilOp(Oe,st,we),Ae=Oe,ze=st,lt=we)},setLocked:function(Oe){I=Oe},setClear:function(Oe){oe!==Oe&&(i.clearStencil(Oe),oe=Oe)},reset:function(){I=!1,te=null,Z=null,ue=null,ce=null,Ae=null,ze=null,lt=null,oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},A={},f={},u=new WeakMap,d=[],m=null,g=!1,p=null,y=null,v=null,x=null,w=null,M=null,b=null,E=new Fe(0,0,0),D=0,B=!1,P=null,F=null,N=null,R=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=Y>=2);let J=null,ne={},be=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),K=new bt().fromArray(be),le=new bt().fromArray(Ie);function ye(I,te,Z,ue){let ce=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(I,Ae),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Z;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(te+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Ae}let Be={};Be[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(Za),$n(!1),kt(ru),me(i.CULL_FACE),yn(er);function me(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Je(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Kt(I,te){return f[I]!==te?(i.bindFramebuffer(I,te),f[I]=te,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ve(I,te){let Z=d,ue=!1;if(I){Z=u.get(te),Z===void 0&&(Z=[],u.set(te,Z));let ce=I.textures;if(Z.length!==ce.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,ze=ce.length;Ae<ze;Ae++)Z[Ae]=i.COLOR_ATTACHMENT0+Ae;Z.length=ce.length,ue=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Z)}function vt(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let Bt={[ra]:i.FUNC_ADD,[Lm]:i.FUNC_SUBTRACT,[Fm]:i.FUNC_REVERSE_SUBTRACT};Bt[km]=i.MIN,Bt[zm]=i.MAX;let ot={[Um]:i.ZERO,[Nm]:i.ONE,[Om]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[qm]:i.SRC_ALPHA_SATURATE,[Qm]:i.DST_COLOR,[Hm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Wm]:i.ONE_MINUS_DST_COLOR,[Vm]:i.ONE_MINUS_DST_ALPHA,[Xm]:i.CONSTANT_COLOR,[Ym]:i.ONE_MINUS_CONSTANT_COLOR,[jm]:i.CONSTANT_ALPHA,[Jm]:i.ONE_MINUS_CONSTANT_ALPHA};function yn(I,te,Z,ue,ce,Ae,ze,lt,oe,Oe){if(I===er){g===!0&&(Je(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),I!==Im){if(I!==p||Oe!==B){if((y!==ra||w!==ra)&&(i.blendEquation(i.FUNC_ADD),y=ra,w=ra),Oe)switch(I){case mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",I);break}else switch(I){case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",I);break}v=null,x=null,M=null,b=null,E.set(0,0,0),D=0,p=I,B=Oe}return}ce=ce||te,Ae=Ae||Z,ze=ze||ue,(te!==y||ce!==w)&&(i.blendEquationSeparate(Bt[te],Bt[ce]),y=te,w=ce),(Z!==v||ue!==x||Ae!==M||ze!==b)&&(i.blendFuncSeparate(ot[Z],ot[ue],ot[Ae],ot[ze]),v=Z,x=ue,M=Ae,b=ze),(lt.equals(E)===!1||oe!==D)&&(i.blendColor(lt.r,lt.g,lt.b,oe),E.copy(lt),D=oe),p=I,B=!1}function Zt(I,te){I.side===Qt?Je(i.CULL_FACE):me(i.CULL_FACE);let Z=I.side===vn;te&&(Z=!Z),$n(Z),I.blending===mo&&I.transparent===!1?yn(er):yn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),on(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function $n(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function kt(I){I!==Bm?(me(i.CULL_FACE),I!==F&&(I===ru?i.cullFace(i.BACK):I===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),F=I}function Li(I){I!==N&&(L&&i.lineWidth(I),N=I)}function on(I,te,Z){I?(me(i.POLYGON_OFFSET_FILL),(R!==te||H!==Z)&&(R=te,H=Z,a.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Je(i.POLYGON_OFFSET_FILL)}function ei(I){I?me(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function wi(I){I===void 0&&(I=i.TEXTURE0+V-1),J!==I&&(i.activeTexture(I),J=I)}function wn(I,te,Z){Z===void 0&&(J===null?Z=i.TEXTURE0+V-1:Z=J);let ue=ne[Z];ue===void 0&&(ue={type:void 0,texture:void 0},ne[Z]=ue),(ue.type!==I||ue.texture!==te)&&(J!==Z&&(i.activeTexture(Z),J=Z),i.bindTexture(I,te||Be[I]),ue.type=I,ue.texture=te)}function z(){let I=ne[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ai(){try{i.compressedTexImage2D(...arguments)}catch(I){je("WebGLState:",I)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(I){je("WebGLState:",I)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(I){je("WebGLState:",I)}}function de(){try{i.texSubImage3D(...arguments)}catch(I){je("WebGLState:",I)}}function _n(){try{i.compressedTexSubImage2D(...arguments)}catch(I){je("WebGLState:",I)}}function Qe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){je("WebGLState:",I)}}function Ze(){try{i.texStorage2D(...arguments)}catch(I){je("WebGLState:",I)}}function C(){try{i.texStorage3D(...arguments)}catch(I){je("WebGLState:",I)}}function _(){try{i.texImage2D(...arguments)}catch(I){je("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){je("WebGLState:",I)}}function re(I){return A[I]!==void 0?A[I]:i.getParameter(I)}function ie(I,te){A[I]!==te&&(i.pixelStorei(I,te),A[I]=te)}function he(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function ge(I){le.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function $(I,te){let Z=l.get(te);Z===void 0&&(Z=new WeakMap,l.set(te,Z));let ue=Z.get(I);ue===void 0&&(ue=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,ue,ue),Z.set(I,ue))}function ee(I,te,Z){let ce=l.get(te).get(I);c[ce]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,Z),c[ce]=Z)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},A={},J=null,ne={},f={},c={},u=new WeakMap,d=[],m=null,g=!1,p=null,y=null,v=null,x=null,w=null,M=null,b=null,E=new Fe(0,0,0),D=0,B=!1,P=null,F=null,N=null,R=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Je,bindFramebuffer:Kt,drawBuffers:Ve,useProgram:vt,setBlending:yn,setMaterial:Zt,setFlipSided:$n,setCullFace:kt,setLineWidth:Li,setPolygonOffset:on,setScissorTest:ei,activeTexture:wi,bindTexture:wn,unbindTexture:z,compressedTexImage2D:Ai,compressedTexImage3D:It,texImage2D:_,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:$,uniformBlockBinding:ee,texStorage2D:Ze,texStorage3D:C,texSubImage2D:Tt,texSubImage3D:de,compressedTexSubImage2D:_n,compressedTexSubImage3D:Qe,scissor:he,viewport:ge,reset:fe}}function V_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,A=new Set,f,u=new WeakMap,d=new Set,m=new FinalizationRegistry(C=>d.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,_){return g?new OffscreenCanvas(C,_):eo("canvas")}function y(C,_,W){let re=1,ie=Ze(C);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(re*ie.width),ge=Math.floor(re*ie.height);f===void 0&&(f=p(he,ge));let $=_?p(he,ge):f;return $.width=he,$.height=ge,$.getContext("2d").drawImage(C,0,0,he,ge),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ge+")."),$}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function v(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,_,W,re,ie,he=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),W===i.SHORT&&ge&&($=ge.R16_SNORM_EXT)),_===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),_===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),W===i.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),_===i.RGB&&(W===i.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),W===i.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let ee=he?fl:ft.getTransfer(ie);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=ee===_t?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),W===i.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(C,_){let W;return C?_===null||_===ms||_===la?W=i.DEPTH24_STENCIL8:_===Hi?W=i.DEPTH32F_STENCIL8:_===vo&&(W=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ms||_===la?W=i.DEPTH_COMPONENT24:_===Hi?W=i.DEPTH_COMPONENT32F:_===vo&&(W=i.DEPTH_COMPONENT16),W}function E(C,_){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==zn&&C.minFilter!==Qn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function D(C){let _=new WeakRef(C);n.get(C).__ref=_,d.add(_),m.register(C,_,_)}function B(C){let _=n.get(C).__ref;_!==void 0&&(d.delete(_),m.unregister(_))}function P(C){N(C.target)}function F(C){R(C.target)}function N(C){C.removeEventListener("dispose",P),B(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&A.delete(C)}function R(C){C.removeEventListener("dispose",F),B(C),Y(C)}function H(){for(let C of d){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):N(_))}d.clear(),A.clear()}function V(C){let _=n.get(C);if(_.__webglInit===void 0)return;let W=C.source,re=u.get(W);if(re){let ie=re[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&L(C),Object.keys(re).length===0&&u.delete(W)}n.remove(C)}function L(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let W=C.source,re=u.get(W);delete re[_.__cacheKey],a.memory.textures--}function Y(C){let _=n.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&N(W),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let he=0;he<_.__webglFramebuffer[ie].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[ie][he]);else i.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[ie]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=C.textures;for(let ie=0,he=re.length;ie<he;ie++){let ge=n.get(re[ie]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(re[ie])}n.remove(C)}let O=0;function J(){O=0}function ne(){return O}function be(C){O=C}function Ie(){let C=O;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function K(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function le(C,_){let W=n.get(C);if(C.isVideoTexture&&_n(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let re=C.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(W,C,_);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+_)}function ye(C,_){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Zt(W,C,_);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+_)}function Be(C,_){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Zt(W,C,_);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+_)}function me(C,_){let W=n.get(C);if(C.version>0&&W.__version!==C.version){$n(W,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+_)}let Je={[Vn]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[ih]:i.MIRRORED_REPEAT},Kt={[zn]:i.NEAREST,[e0]:i.NEAREST_MIPMAP_NEAREST,[Il]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},Ve={[s0]:i.NEVER,[xu]:i.ALWAYS,[r0]:i.LESS,[vu]:i.LEQUAL,[a0]:i.EQUAL,[bu]:i.GEQUAL,[o0]:i.GREATER,[l0]:i.NOTEQUAL};function vt(C,_){if(_.type===Hi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Qn||_.magFilter===Th||_.magFilter===Il||_.magFilter===di||_.minFilter===Qn||_.minFilter===Th||_.minFilter===Il||_.minFilter===di)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Je[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Je[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Je[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Kt[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Kt[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ve[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zn||_.minFilter!==Il&&_.minFilter!==di||_.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Bt(C,_){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",P),D(_));let re=_.source,ie=u.get(re);ie===void 0&&(ie={},u.set(re,ie));let he=K(_);if(he!==C.__cacheKey){ie[he]===void 0&&(ie[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[he].usedTimes++;let ge=ie[C.__cacheKey];ge!==void 0&&(ie[C.__cacheKey].usedTimes--,ge.usedTimes===0&&L(_)),C.__cacheKey=he,C.__webglTexture=ie[he].texture}return W}function ot(C,_,W){return Math.floor(Math.floor(C/W)/_)}function yn(C,_,W,re){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,W,re,_.data);else{he.sort((I,te)=>I.start-te.start);let ge=0;for(let I=1;I<he.length;I++){let te=he[ge],Z=he[I],ue=te.start+te.count,ce=ot(Z.start,_.width,4),Ae=ot(te.start,_.width,4);Z.start<=ue+1&&ce===Ae&&ot(Z.start+Z.count-1,_.width,4)===ce?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ge,he[ge]=Z)}he.length=ge+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let I=0,te=he.length;I<te;I++){let Z=he[I],ue=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),Ae=ue%_.width,ze=Math.floor(ue/_.width),lt=ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Ae,ze,lt,oe,W,re,_.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Zt(C,_,W){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);let ie=Bt(C,_),he=_.source;t.bindTexture(re,C.__webglTexture,i.TEXTURE0+W);let ge=n.get(he);if(he.version!==ge.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),Oe=_.colorSpace===nr?null:ft.getPrimaries(_.colorSpace),st=_.colorSpace===nr||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=y(_.image,!1,s.maxTextureSize);ee=Qe(_,ee);let fe=r.convert(_.format,_.colorSpace),I=r.convert(_.type),te=M(_.internalFormat,fe,I,_.normalized,_.colorSpace,_.isVideoTexture);vt(re,_);let Z,ue=_.mipmaps,ce=_.isVideoTexture!==!0,Ae=ge.__version===void 0||ie===!0,ze=he.dataReady,lt=E(_,ee);if(_.isDepthTexture)te=b(_.format===tr,_.type),Ae&&(ce?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,I,null));else if(_.isDataTexture)if(ue.length>0){ce&&Ae&&t.texStorage2D(i.TEXTURE_2D,lt,te,ue[0].width,ue[0].height);for(let oe=0,Oe=ue.length;oe<Oe;oe++)Z=ue[oe],ce?ze&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(i.TEXTURE_2D,oe,te,Z.width,Z.height,0,fe,I,Z.data);_.generateMipmaps=!1}else ce?(Ae&&t.texStorage2D(i.TEXTURE_2D,lt,te,ee.width,ee.height),ze&&yn(_,ee,fe,I)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,I,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ce&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,te,ue[0].width,ue[0].height,ee.depth);for(let oe=0,Oe=ue.length;oe<Oe;oe++)if(Z=ue[oe],_.format!==Si)if(fe!==null)if(ce){if(ze)if(_.layerUpdates.size>0){let st=Bu(Z.width,Z.height,_.format,_.type);for(let we of _.layerUpdates){let Rt=Z.data.subarray(we*st/Z.data.BYTES_PER_ELEMENT,(we+1)*st/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,we,Z.width,Z.height,1,fe,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,ee.depth,fe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,ee.depth,fe,I,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,te,Z.width,Z.height,ee.depth,0,fe,I,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ce&&Ae&&t.texStorage2D(i.TEXTURE_2D,lt,te,ue[0].width,ue[0].height);for(let oe=0,Oe=ue.length;oe<Oe;oe++)Z=ue[oe],_.format!==Si?fe!==null?ce?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,te,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ze&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(i.TEXTURE_2D,oe,te,Z.width,Z.height,0,fe,I,Z.data)}else if(_.isDataArrayTexture)if(ce){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,te,ee.width,ee.height,ee.depth),ze)if(_.layerUpdates.size>0){let oe=Bu(ee.width,ee.height,_.format,_.type);for(let Oe of _.layerUpdates){let st=ee.data.subarray(Oe*oe/ee.data.BYTES_PER_ELEMENT,(Oe+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,ee.width,ee.height,1,fe,I,st)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,I,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,I,ee.data);else if(_.isData3DTexture)ce?(Ae&&t.texStorage3D(i.TEXTURE_3D,lt,te,ee.width,ee.height,ee.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,I,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,I,ee.data);else if(_.isFramebufferTexture){if(Ae)if(ce)t.texStorage2D(i.TEXTURE_2D,lt,te,ee.width,ee.height);else{let oe=ee.width,Oe=ee.height;for(let st=0;st<lt;st++)t.texImage2D(i.TEXTURE_2D,st,te,oe,Oe,0,fe,I,null),oe>>=1,Oe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),A.add(_),oe.onpaint=Oe=>{let st=Oe.changedElements;for(let we of A)st.includes(we.image)&&(we.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let st=i.RGBA,we=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,we,Rt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&Ae){let oe=Ze(ue[0]);t.texStorage2D(i.TEXTURE_2D,lt,te,oe.width,oe.height)}for(let oe=0,Oe=ue.length;oe<Oe;oe++)Z=ue[oe],ce?ze&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,I,Z):t.texImage2D(i.TEXTURE_2D,oe,te,fe,I,Z);_.generateMipmaps=!1}else if(ce){if(Ae){let oe=Ze(ee);t.texStorage2D(i.TEXTURE_2D,lt,te,oe.width,oe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,I,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,fe,I,ee);v(_)&&_.mipmapsAutoUpdate===!0&&x(re),ge.__version=he.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function $n(C,_,W){if(_.image.length!==6)return;let re=Bt(C,_),ie=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let he=n.get(ie);if(ie.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+W);let ge=ft.getPrimaries(ft.workingColorSpace),$=_.colorSpace===nr?null:ft.getPrimaries(_.colorSpace),ee=_.colorSpace===nr||ge===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,te=[];for(let we=0;we<6;we++)!fe&&!I?te[we]=y(_.image[we],!0,s.maxCubemapSize):te[we]=I?_.image[we].image:_.image[we],te[we]=Qe(_,te[we]);let Z=te[0],ue=r.convert(_.format,_.colorSpace),ce=r.convert(_.type),Ae=M(_.internalFormat,ue,ce,_.normalized,_.colorSpace),ze=_.isVideoTexture!==!0,lt=he.__version===void 0||re===!0,oe=ie.dataReady,Oe=E(_,Z);vt(i.TEXTURE_CUBE_MAP,_);let st;if(_.isDepthTexture){if(Ae=b(_.format===tr,_.type),lt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,Z.width,Z.height,0,ue,ce,null)}else if(fe){ze&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ae,Z.width,Z.height);for(let we=0;we<6;we++){st=te[we].mipmaps;for(let Rt=0;Rt<st.length;Rt++){let In=st[Rt];_.format!==Si?ue!==null?ze?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,0,0,In.width,In.height,ue,In.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,Ae,In.width,In.height,0,In.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,0,0,In.width,In.height,ue,ce,In.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,Ae,In.width,In.height,0,ue,ce,In.data)}}}else{if(st=_.mipmaps,ze&&lt){st.length>0&&Oe++;let we=Ze(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Ae,we.width,we.height)}for(let we=0;we<6;we++)if(I){ze?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,te[we].width,te[we].height,ue,ce,te[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,te[we].width,te[we].height,0,ue,ce,te[we].data);for(let Rt=0;Rt<st.length;Rt++){let dr=st[Rt].image[we].image;ze?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,0,0,dr.width,dr.height,ue,ce,dr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,Ae,dr.width,dr.height,0,ue,ce,dr.data)}}else{ze?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ue,ce,te[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,ue,ce,te[we]);for(let Rt=0;Rt<st.length;Rt++){let In=st[Rt];ze?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,0,0,ue,ce,In.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,Ae,ue,ce,In.image[we])}}}v(_)&&_.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),he.__version=ie.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function kt(C,_,W,re,ie,he){let ge=r.convert(W.format,W.colorSpace),$=r.convert(W.type),ee=M(W.internalFormat,ge,$,W.normalized,W.colorSpace),fe=n.get(_),I=n.get(W);if(I.__renderTarget=_,!fe.__hasExternalTextures){let te=Math.max(1,_.width>>he),Z=Math.max(1,_.height>>he);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,Z,_.depth,0,ge,$,null):t.texImage2D(ie,he,ee,te,Z,0,ge,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),de(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ie,I.__webglTexture,0,Tt(_)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ie,I.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Li(C,_,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let re=_.depthTexture,ie=re&&re.isDepthTexture?re.type:null,he=b(_.stencilBuffer,ie),ge=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(_),he,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(_),he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,C)}else{let re=_.textures;for(let ie=0;ie<re.length;ie++){let he=re[ie],ge=r.convert(he.format,he.colorSpace),$=r.convert(he.type),ee=M(he.internalFormat,ge,$,he.normalized,he.colorSpace);de(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(_),ee,_.width,_.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(_),ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(C,_,W){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(_.depthTexture);ie.__renderTarget=_;let he=re?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),re?me(_.depthTexture,0):le(_.depthTexture,0);let ge=ie.__webglTexture,$=Tt(_),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=_.depthTexture.format===tr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ks)de(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,ge,0);else if(_.depthTexture.format===tr)de(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ee,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ei(C){let _=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=re}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)on(_.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?on(_.__webglFramebuffer[0],C,0):on(_.__webglFramebuffer,C,0);else if(W){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),Li(_.__webglDepthbuffer[re],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Li(_.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wi(C,_,W){let re=n.get(C);_!==void 0&&kt(re.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ei(C)}function wn(C){let _=C.texture,W=n.get(C),re=n.get(_);C.addEventListener("dispose",F),D(C);let ie=C.textures,he=C.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,a.memory.textures++),he){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let ee=0;ee<_.mipmaps.length;ee++)W.__webglFramebuffer[$][ee]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ge)for(let $=0,ee=ie.length;$<ee;$++){let fe=n.get(ie[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let ee=ie[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let fe=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),te=M(ee.internalFormat,fe,I,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),Z=Tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Li(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),vt(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)kt(W.__webglFramebuffer[$][ee],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else kt(W.__webglFramebuffer[$],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);v(_)?x(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,ee=ie.length;$<ee;$++){let fe=ie[$],I=n.get(fe),te=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),vt(te,fe),kt(W.__webglFramebuffer,C,fe,i.COLOR_ATTACHMENT0+$,te,0),v(fe)&&x(te)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),vt($,_),_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)kt(W.__webglFramebuffer[ee],C,_,i.COLOR_ATTACHMENT0,$,ee);else kt(W.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,$,0);v(_)?x($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ei(C)}function z(C){let _=C.textures;for(let W=0,re=_.length;W<re;W++){let ie=_[W];if(v(ie)&&ie.mipmapsAutoUpdate===!0){let he=w(C),ge=n.get(ie).__webglTexture;t.bindTexture(he,ge),x(he),t.unbindTexture()}}}let Ai=[];function It(C){if(C.samples>0){if(de(C)===!1){let _=C.textures,W=C.width,re=C.height,ie=i.COLOR_BUFFER_BIT,he=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(C),$=_.length>1;if($)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let I=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,re,0,0,W,re,ie,i.NEAREST),c===!0&&(Ai.length=0,Ai.push(i.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ai.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ai))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let I=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Tt(C){return Math.min(s.maxSamples,C.samples)}function de(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _n(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Qe(C,_){let W=C.colorSpace,re=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Al&&W!==nr&&(ft.getTransfer(W)===_t?(re!==Si||ie!==ri)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),_}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=be,this.setTexture2D=le,this.setTexture2DArray=ye,this.setTexture3D=Be,this.setTextureCube=me,this.rebindTextures=wi,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=ei,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=de,this.dispose=H}function Q_(i,e){function t(n,s=nr){let r,a=ft.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===uu)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Eh)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Si)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===Bh)return i.RED;if(n===Rh)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===Dh)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===Ll||n===Fl||n===kl||n===zl)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Fh||n===kh||n===zh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uh||n===Nh||n===Oh||n===Gh||n===Hh||n===Ul||n===Vh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uh||n===Nh)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gh)return r.COMPRESSED_R11_EAC;if(n===Hh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ul)return r.COMPRESSED_RG11_EAC;if(n===Vh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qh||n===Wh||n===qh||n===Xh||n===Yh||n===jh||n===Jh||n===Kh||n===Zh||n===$h||n===eA||n===tA||n===nA||n===iA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$h)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eA)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tA)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nA)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===iA)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sA||n===rA||n===aA)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sA)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oA||n===lA||n===Nl||n===cA)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:W_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Ts{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,A=null,f=null,u=null,d=null,m=typeof XRWebGLBinding<"u",g=new Qu,p={},y=t.getContextAttributes(),v=null,x=null,w=[],M=[],b=new Ee,E=null,D=null,B=new Hn;B.viewport=new bt;let P=new Hn;P.viewport=new bt;let F=[B,P],N=new wh,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=w[K];return le===void 0&&(le=new so,w[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=w[K];return le===void 0&&(le=new so,w[K]=le),le.getGripSpace()},this.getHand=function(K){let le=w[K];return le===void 0&&(le=new so,w[K]=le),le.getHandSpace()};function V(K){let le=M.indexOf(K.inputSource);if(le===-1)return;let ye=w[le];ye!==void 0&&(ye.update(K.inputSource,K.frame,l||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<w.length;K++){let le=M[K];le!==null&&(M[K]=null,w[K].disconnect(le))}R=null,H=null,g.reset();for(let K in p)delete p[K];if(e.setRenderTarget(v),u=null,f=null,A=null,s=null,x=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return A===null&&m&&(A=new XRWebGLBinding(s,t)),A},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Be=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?tr:Ks,Be=y.stencil?la:ms);let Je={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};A=this.getBinding(),f=A.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new cn(f.textureWidth,f.textureHeight,{format:Si,type:ri,depthTexture:new $s(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new cn(u.framebufferWidth,u.framebufferHeight,{format:Si,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let le=0;le<K.removed.length;le++){let ye=K.removed[le],Be=M.indexOf(ye);Be>=0&&(M[Be]=null,w[Be].disconnect(ye))}for(let le=0;le<K.added.length;le++){let ye=K.added[le],Be=M.indexOf(ye);if(Be===-1){for(let Je=0;Je<w.length;Je++)if(Je>=M.length){M.push(ye),Be=Je;break}else if(M[Je]===null){M[Je]=ye,Be=Je;break}if(Be===-1)break}let me=w[Be];me&&me.connect(ye)}}function O(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,ye=K.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),N.near=P.near=B.near=le,N.far=P.far=B.far=ye,(R!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,H=N.far),N.layers.mask=K.layers.mask|6,B.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Be=K.parent,me=N.cameras;O(N,Be);for(let Je=0;Je<me.length;Je++)O(me[Je],Be);N.projectionMatrix.copy(B.projectionMatrix),N.projectionMatrixInverse.copy(B.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),J(K,N,Be)};function J(K,le,ye){ye===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=no*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let ne=null;function be(K,le){if(h=le.getViewerPose(l||a),d=le,h!==null){let ye=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Be=!1;ye.length!==N.cameras.length&&(N.cameras.length=0,Be=!0);for(let Ve=0;Ve<ye.length;Ve++){let vt=ye[Ve],Bt=null;if(u!==null)Bt=u.getViewport(vt);else{let yn=A.getViewSubImage(f,vt);Bt=yn.viewport,Ve===0&&(e.setRenderTargetTextures(x,yn.colorTexture,yn.depthStencilTexture),e.setRenderTarget(x))}let ot=F[Ve];ot===void 0&&(ot=new Hn,ot.layers.enable(Ve),ot.viewport=new bt,F[Ve]=ot),ot.matrix.fromArray(vt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(vt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ve===0&&(N.matrix.copy(ot.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Be===!0&&N.cameras.push(ot)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){A=n.getBinding();let Ve=A.getDepthInformation(ye[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,s.renderState)}if(me&&me.includes("camera-access")&&m){e.state.unbindTexture(),A=n.getBinding();for(let Ve=0;Ve<ye.length;Ve++){let vt=ye[Ve].camera;if(vt){let Bt=p[vt];Bt||(Bt=new wl,p[vt]=Bt);let ot=A.getCameraImage(vt);Bt.sourceTexture=ot}}}}for(let ye=0;ye<w.length;ye++){let Be=M[ye],me=w[ye];Be!==null&&me!==void 0&&me.update(Be,le,l||a)}ne&&ne(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}let Ie=new U0;Ie.setAnimationLoop(be),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},X_=new qe,Y0=new Ke;Y0.set(-1,0,0,0,1,0,0,0,1);function Y_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Eu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),A(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Y0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function A(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={};function a(y,v){let x=v.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,v){let x=s[y.id];x===void 0&&(d(y),x=c(y),s[y.id]=x,y.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let v=i.createBuffer(),x=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,b=x.length;M<b;M++){let E=x[M];if(Array.isArray(E))for(let D=0,B=E.length;D<B;D++)h(E[D],M,D,w);else h(E,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,x,w){if(f(y,v,x,w)===!0){let M=y.__offset,b=y.value;if(Array.isArray(b)){let E=0;for(let D=0;D<b.length;D++){let B=b[D],P=m(B,!0);A(B,y.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else A(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function A(y,v,x){typeof y=="number"||typeof y=="boolean"?v[x]=y:y.isMatrix3?(v[x]=y.elements[0],v[x+1]=y.elements[1],v[x+2]=y.elements[2],v[x+3]=0,v[x+4]=y.elements[3],v[x+5]=y.elements[4],v[x+6]=y.elements[5],v[x+7]=0,v[x+8]=y.elements[6],v[x+9]=y.elements[7],v[x+10]=y.elements[8],v[x+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-x),x):y.toArray(v,x)}function f(y,v,x,w){let M=y.value,b=v+"_"+x;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let E=w[b],D=!1;for(let B=0;B<M.length;B++)u(M[B],E,B)===!0&&(D=!0);return D}return u(M,w,b)}function u(y,v,x){if(v[x]===void 0)return typeof y=="number"||typeof y=="boolean"?v[x]=y:ArrayBuffer.isView(y)?v[x]=y.slice():v[x]=y.clone(),!0;{let w=v[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return v[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let v=y.uniforms,x=0,w=16;for(let b=0,E=v.length;b<E;b++){let D=Array.isArray(v[b])?v[b]:[v[b]];for(let B=0,P=D.length;B<P;B++){let F=D[B],N=Array.isArray(F.value)?F.value:[F.value],R=Array.isArray(v[b])||Array.isArray(F.value),H=x;for(let L=0,Y=N.length;L<Y;L++){let O=N[L],J=m(O,R),ne=x%w,be=ne%J.boundary,Ie=ne+be;x+=be,Ie!==0&&w-Ie<J.storage&&(x+=w-Ie),L===0&&(H=x),x+=J.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((x-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let M=x%w;return M>0&&(x+=w-M),y.__size=x,y.__cache={},this}function m(y,v){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){let v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function K_(){return Ds===null&&(Ds=new oo(J_,16,16,Pr,Sn),Ds.name="DFG_LUT",Ds.minFilter=Qn,Ds.magFilter=Qn,Ds.wrapS=Ki,Ds.wrapT=Ki,Ds.generateMipmaps=!1,Ds.needsUpdate=!0),Ds}var pA=class{constructor(e={}){let{canvas:t=c0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ri}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=u,g=new Set([Ih,Dh,Rh]),p=new Set([ri,ms,vo,la,Ch,Ph]),y=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,M=null,b=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,P=!1,F=null,N=null,R=null,H=null;this._outputColorSpace=Vt;let V=0,L=0,Y=null,O=-1,J=null,ne=new bt,be=new bt,Ie=null,K=new Fe(0),le=0,ye=t.width,Be=t.height,me=1,Je=null,Kt=null,Ve=new bt(0,0,ye,Be),vt=new bt(0,0,ye,Be),Bt=!1,ot=new wr,yn=new lh,Zt=!1,$n=!1,kt=new qe,Li=new U,on=new bt,ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wi=!1;function wn(){return Y===null?me:1}let z=n;function Ai(T,k){return t.getContext(T,k)}let It,Tt,de,_n,Qe,Ze,C,_,W,re,ie,he,ge,$,ee,fe,I,te,Z,ue,ce,Ae,ze;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let k="webgl2";if(z=Ai(k,T),z===null)throw Ai(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(T){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),je("WebGLRenderer: "+T.message),T}function lt(){It=new lw(z),It.init(),ce=new Q_(z,It),Tt=new Ky(z,It,e,ce),de=new H_(z,It),Tt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),N=z.createFramebuffer(),R=z.createFramebuffer(),H=z.createFramebuffer(),_n=new Aw(z),Qe=new C_,Ze=new V_(z,It,de,Qe,Tt,ce,_n),C=new ow(B),_=new ux(z),Ae=new jy(z,_),W=new cw(z,_,_n,Ae),re=new uw(z,W,_,Ae,_n),te=new fw(z,Tt,Ze),ee=new Zy(Qe),ie=new E_(B,C,It,Tt,Ae,ee),he=new Y_(B,Qe),ge=new B_,$=new k_(It),I=new Yy(B,C,de,re,d,c),fe=new G_(B,re,Tt),ze=new j_(z,_n,Tt,de),Z=new Jy(z,It,_n),ue=new hw(z,It,_n),_n.programs=ie.programs,B.capabilities=Tt,B.extensions=It,B.properties=Qe,B.renderLists=ge,B.shadowMap=fe,B.state=de,B.info=_n}m!==ri&&(D=new pw(m,t.width,t.height,o,s,r));let oe=new Wu(B,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=It.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=It.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(ye,Be,!1))},this.getSize=function(T){return T.set(ye,Be)},this.setSize=function(T,k,j=!0){if(oe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Be=k,t.width=Math.floor(T*me),t.height=Math.floor(k*me),j===!0&&(t.style.width=T+"px",t.style.height=k+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ye*me,Be*me).floor()},this.setDrawingBufferSize=function(T,k,j){ye=T,Be=k,me=j,t.width=Math.floor(T*j),t.height=Math.floor(k*j),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(m===ri){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,k,j,Q){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,k,j,Q),de.viewport(ne.copy(Ve).multiplyScalar(wn()).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,k,j,Q){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,k,j,Q),de.scissor(be.copy(vt).multiplyScalar(wn()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(T){de.setScissorTest(Bt=T)},this.setOpaqueSort=function(T){Je=T},this.setTransparentSort=function(T){Kt=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,j=!0){let Q=0;if(T){let q=!1;if(Y!==null){let ve=Y.texture.format;q=g.has(ve)}if(q){let ve=Y.texture.type,Te=p.has(ve),pe=I.getClearColor(),Me=I.getClearAlpha(),Le=pe.r,$e=pe.g,pt=pe.b;Te?(y[0]=Le,y[1]=$e,y[2]=pt,y[3]=Me,z.clearBufferuiv(z.COLOR,0,y)):(v[0]=Le,v[1]=$e,v[2]=pt,v[3]=Me,z.clearBufferiv(z.COLOR,0,v))}else Q|=z.COLOR_BUFFER_BIT}k&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",we,!1),I.dispose(),ge.dispose(),$.dispose(),Ze.dispose(),Qe.dispose(),C.dispose(),re.dispose(),W.dispose(),Ae.dispose(),ze.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",wp),oe.removeEventListener("sessionend",_p),Wr.stop()};function Oe(T){T.preventDefault(),ul("WebGLRenderer: Context Lost."),P=!0}function st(){ul("WebGLRenderer: Context Restored."),P=!1;let T=_n.autoReset,k=fe.enabled,j=fe.autoUpdate,Q=fe.needsUpdate,q=fe.type;lt(),_n.autoReset=T,fe.enabled=k,fe.autoUpdate=j,fe.needsUpdate=Q,fe.type=q}function we(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){let k=T.target;k.removeEventListener("dispose",Rt),In(k)}function In(T){dr(T),Qe.remove(T)}function dr(T){let k=Qe.get(T).programs;k!==void 0&&(k.forEach(function(j){ie.releaseProgram(j)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,j,Q,q,ve){k===null&&(k=ei);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Yv(T,k,j,Q,q);de.setMaterial(Q,Te);let Me=j.index,Le=1;if(Q.wireframe===!0){if(Me=W.getWireframeAttribute(j),Me===void 0)return;Le=2}let $e=j.drawRange,pt=j.attributes.position,Ce=$e.start*Le,mt=($e.start+$e.count)*Le;ve!==null&&(Ce=Math.max(Ce,ve.start*Le),mt=Math.min(mt,(ve.start+ve.count)*Le)),Me!==null?(Ce=Math.max(Ce,0),mt=Math.min(mt,Me.count)):pt!=null&&(Ce=Math.max(Ce,0),mt=Math.min(mt,pt.count));let dn=mt-Ce;if(dn<0||dn===1/0)return;Ae.setup(q,Q,pe,j,Me);let zt,Lt=Z;if(Me!==null&&(zt=_.get(Me),Lt=ue,Lt.setIndex(zt)),q.isMesh)Q.wireframe===!0?(de.setLineWidth(Q.wireframeLinewidth*wn()),Lt.setMode(z.LINES)):Lt.setMode(z.TRIANGLES);else if(q.isLine){let ti=Q.linewidth;ti===void 0&&(ti=1),de.setLineWidth(ti*wn()),q.isLineSegments?Lt.setMode(z.LINES):q.isLineLoop?Lt.setMode(z.LINE_LOOP):Lt.setMode(z.LINE_STRIP)}else q.isPoints?Lt.setMode(z.POINTS):q.isSprite&&Lt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ti=q._multiDrawStarts,Pe=q._multiDrawCounts,fi=q._multiDrawCount,St=Me?_.get(Me).bytesPerElement:1,qr=Qe.get(Q).currentProgram.getUniforms();for(let ni=0;ni<fi;ni++)qr.setValue(z,"_gl_DrawID",ni),Lt.render(ti[ni]/St,Pe[ni])}else if(q.isInstancedMesh)Lt.renderInstances(Ce,dn,q.count);else if(j.isInstancedBufferGeometry){let ti=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pe=Math.min(j.instanceCount,ti);Lt.renderInstances(Ce,dn,Pe)}else Lt.render(Ce,dn)};function yp(T,k,j,Q){F!==null&&T.isNodeMaterial&&F.setObject(Q,T),Zt===!0&&ee.setState(T,j,!1),T.transparent===!0&&T.side===Qt&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Yo(T,k,Q),T.side=Bs,T.needsUpdate=!0,Yo(T,k,Q),T.side=Qt):Yo(T,k,Q)}this.compile=function(T,k,j=null){j===null&&(j=T),F!==null&&F.renderStart(T,k,j),M=$.get(j),M.init(k),E.push(M),j.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),T!==j&&T.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),$n=this.localClippingEnabled,Zt=ee.init(this.clippingPlanes,$n),Zt===!0&&ee.setGlobalState(this.clippingPlanes,k),F!==null&&fe.render(M.state.shadowsArray,j,k);let Q=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Te=0;Te<ve.length;Te++){let pe=ve[Te];yp(pe,j,k,q),Q.add(pe)}else yp(ve,j,k,q),Q.add(ve)}),M=E.pop(),F!==null&&F.renderEnd(),Q},this.compileAsync=function(T,k,j=null){let Q=this.compile(T,k,j);return new Promise(q=>{function ve(){if(Q.forEach(function(Te){let Me=Qe.get(Te).currentProgram;(Me===void 0||Me.isReady())&&Q.delete(Te)}),Q.size===0){q(T);return}setTimeout(ve,10)}It.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Mf=null;function qv(T){Mf&&Mf(T)}function wp(){Wr.stop()}function _p(){Wr.start()}let Wr=new U0;Wr.setAnimationLoop(qv),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(T){Mf=T,oe.setAnimationLoop(T),T===null?Wr.stop():Wr.start()},oe.addEventListener("sessionstart",wp),oe.addEventListener("sessionend",_p),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,k);let j=oe.enabled===!0&&oe.isPresenting===!0,Q=D!==null&&(Y===null||j)&&D.begin(B,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(B,T,k,Y),M=$.get(T,E.length),M.init(k),M.state.textureUnits=Ze.getTextureUnits(),E.push(M),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?yn.setFromArrayCamera(k):ot.setFromProjectionMatrix(kt,Zi,k.reversedDepth),$n=this.localClippingEnabled,Zt=ee.init(this.clippingPlanes,$n),w=ge.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=B.xr.getDepthSensingMesh();Te!==null&&Sf(Te,k,-1/0,B.sortObjects)}Sf(T,k,0,B.sortObjects),w.finish(),F!==null&&F.updateLights(M.state.lightsArray),B.sortObjects===!0&&w.sort(Je,Kt),wi=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,wi&&I.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(fe.render(q,T,k),Zt===!0&&ee.endShadows(),(Q&&D.hasRenderPass())===!1){let Te=w.opaque,pe=w.transmissive;if(M.setupLights(),k.isArrayCamera){let Me=k.cameras;if(pe.length>0)for(let Le=0,$e=Me.length;Le<$e;Le++){let pt=Me[Le];Sp(Te,pe,T,pt)}wi&&I.render(T);for(let Le=0,$e=Me.length;Le<$e;Le++){let pt=Me[Le];Mp(w,T,pt,pt.viewport)}}else pe.length>0&&Sp(Te,pe,T,k),wi&&I.render(T),Mp(w,T,k)}Y!==null&&L===0&&(Ze.updateMultisampleRenderTarget(Y),Ze.updateRenderTargetMipmap(Y)),Q&&D.end(B),T.isScene===!0&&T.onAfterRender(B,T,k),Ae.resetDefaultState(),O=-1,J=null,E.pop(),E.length>0?(M=E[E.length-1],Ze.setTextureUnits(M.state.textureUnits),Zt===!0&&ee.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,F!==null&&F.renderEnd()};function Sf(T,k,j,Q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Te=k.isArrayCamera?yn:ot;if(!T.frustumCulled||T.intersectsFrustum(Te)){Q&&on.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let pe=re.update(T),Me=T.material;Me.visible&&w.push(T,pe,Me,j,on.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=k.isArrayCamera?yn:ot;if(!T.frustumCulled||T.intersectsFrustum(Te)){let pe=re.update(T),Me=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),on.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),on.copy(pe.boundingSphere.center)),on.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(Me)){let Le=pe.groups;for(let $e=0,pt=Le.length;$e<pt;$e++){let Ce=Le[$e],mt=Me[Ce.materialIndex];mt&&mt.visible&&w.push(T,pe,mt,j,on.z,Ce,k)}}else Me.visible&&w.push(T,pe,Me,j,on.z,null,k)}}}let ve=T.children;for(let Te=0,pe=ve.length;Te<pe;Te++)Sf(ve[Te],k,j,Q)}function Mp(T,k,j,Q){let{opaque:q,transmissive:ve,transparent:Te}=T;M.setupLightsView(j),Zt===!0&&ee.setGlobalState(B.clippingPlanes,j),Q&&de.viewport(ne.copy(Q)),q.length>0&&dc(q,k,j),ve.length>0&&dc(ve,k,j),Te.length>0&&dc(Te,k,j),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Sp(T,k,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let Ce=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new cn(1,1,{generateMipmaps:!0,type:Ce?Sn:ri,minFilter:di,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ve=M.state.transmissionRenderTarget[Q.id],Te=Q.viewport||ne;ve.setSize(Te.z*B.transmissionResolutionScale,Te.w*B.transmissionResolutionScale);let pe=B.getRenderTarget(),Me=B.getActiveCubeFace(),Le=B.getActiveMipmapLevel();B.setRenderTarget(ve),B.getClearColor(K),le=B.getClearAlpha(),le<1&&B.setClearColor(16777215,.5),B.clear(),wi&&I.render(j);let $e=B.toneMapping;B.toneMapping=Rs;let pt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),Zt===!0&&ee.setGlobalState(B.clippingPlanes,Q),dc(T,j,Q),Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let mt=0,dn=k.length;mt<dn;mt++){let zt=k[mt],{object:Lt,geometry:ti,material:Pe,group:fi}=zt;if(Pe.side===Qt&&Lt.layers.test(Q.layers)){let St=Pe.side;Pe.side=vn,Pe.needsUpdate=!0,Tp(Lt,j,Q,ti,Pe,fi),Pe.side=St,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve))}B.setRenderTarget(pe,Me,Le),B.setClearColor(K,le),pt!==void 0&&(Q.viewport=pt),B.toneMapping=$e}function dc(T,k,j){let Q=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ve=T.length;q<ve;q++){let Te=T[q],{object:pe,geometry:Me,group:Le}=Te,$e=Te.material;$e.allowOverride===!0&&Q!==null&&($e=Q),pe.layers.test(j.layers)&&Tp(pe,k,j,Me,$e,Le)}}function Tp(T,k,j,Q,q,ve){F!==null&&q.isNodeMaterial&&F.setObject(T,q),T.onBeforeRender(B,k,j,Q,q,ve),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(B,k,j,Q,T,ve),q.transparent===!0&&q.side===Qt&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,B.renderBufferDirect(j,k,Q,q,T,ve),q.side=Bs,q.needsUpdate=!0,B.renderBufferDirect(j,k,Q,q,T,ve),q.side=Qt):B.renderBufferDirect(j,k,Q,q,T,ve),T.onAfterRender(B,k,j,Q,q,ve)}function Ep(T){let k=0;for(let j of T)j.texture!==null&&k++;return k}function Yo(T,k,j){k.isScene!==!0&&(k=ei);let Q=Qe.get(T),q=M.state.lights,ve=M.state.shadowsArray,Te=q.state.version,pe=ie.getParameters(T,q.state,ve,k,j,M.state.lightProbeGridArray),Me=ie.getProgramCacheKey(pe),Le=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=C.get(T.envMap||Q.environment,$e),Q.envMapRotation=Q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Le===void 0&&(T.addEventListener("dispose",Rt),Le=new Map,Q.programs=Le,Q.programVariants=new Map);let pt=Le.get(Me);if(pt!==void 0){if(Q.currentProgram===pt&&Q.lightsStateVersion===Te)return Pp(T,pe),pt}else pe.uniforms=ie.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,j,pe),T.onBeforeCompile(pe,B),pt=ie.acquireProgram(pe,Me),Le.set(Me,pt),Q.uniforms=pe.uniforms;let Ce=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=ee.uniform),Pp(T,pe),Q.needsLights=Jv(T),Q.lightsStateVersion=Te,Q.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.lightProbe.value=q.state.probe,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.numLightProbeGrids=Ep(M.state.lightProbeGridArray),Q.currentProgram=pt,Q.uniformsList=null,pt}function Xv(T,k,j,Q,q){let ve=Qe.get(T),Te=ve.currentProgram.id+","+Q+","+q,pe=ve.programVariants.get(Te);return pe===void 0?(pe=Yo(T,k,j),ve.programVariants.set(Te,pe)):(ve.currentProgram=pe,ve.uniformsList=null,ve.outputColorSpace=Q,ve.toneMapping=q),pe}function Cp(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=bo.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Pp(T,k){let j=Qe.get(T);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Yv(T,k,j,Q,q){k.isScene!==!0&&(k=ei),Ze.resetTextureUnits();let ve=k.fog,Te=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,pe=Y===null?B.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ft.workingColorSpace,Me=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Le=C.get(Q.envMap||Te,Me),$e=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ce=!!j.morphAttributes.position,mt=!!j.morphAttributes.normal,dn=!!j.morphAttributes.color,zt=Rs;Q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(zt=B.toneMapping);let Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ti=Lt!==void 0?Lt.length:0,Pe=Qe.get(Q),fi=M.state.lights;if(Zt===!0&&($n===!0||T!==J)){let Xt=T===J&&Q.id===O;ee.setState(Q,T,Xt)}let St=!1,qr=!1;Q.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==fi.state.version||q.isBatchedMesh&&Pe.batching===!1||!q.isBatchedMesh&&Pe.batching===!0||q.isBatchedMesh&&Pe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Pe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Pe.instancing===!1||!q.isInstancedMesh&&Pe.instancing===!0||q.isSkinnedMesh&&Pe.skinning===!1||!q.isSkinnedMesh&&Pe.skinning===!0||q.isInstancedMesh&&Pe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Pe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Pe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Pe.instancingMorph===!1&&q.morphTexture!==null||Pe.envMap!==Le||Q.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==$e||Pe.vertexTangents!==pt||Pe.morphTargets!==Ce||Pe.morphNormals!==mt||Pe.morphColors!==dn||Pe.morphTargetsCount!==ti||Pe.numLightProbeGrids!==Ep(M.state.lightProbeGridArray)?St=!0:(Pe.outputColorSpace!==pe||Pe.toneMapping!==zt)&&(qr=!0):(St=!0,Pe.__version=Q.version);let ni=Pe.currentProgram;(St===!0||qr===!0)&&(ni=qr===!0?Xv(Q,k,q,pe,zt):Yo(Q,k,q),F&&Q.isNodeMaterial&&F.onUpdateProgram(Q,ni,Pe));let pc=!1,pr=!1,Xr=!1,yt=ni.getUniforms(),Gn=Pe.uniforms;if(de.useProgram(ni.program)&&(pc=!0,pr=!0,Xr=!0),Q.id!==O&&(O=Q.id,pr=!0),pc||J!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(z,"projectionMatrix",T.projectionMatrix),yt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Ln=yt.map.cameraPosition;Ln!==void 0&&Ln.setValue(z,Li.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&yt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&yt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,pr=!0,Xr=!0)}if(Pe.needsLights&&(fi.state.sunShadowMap.length>0&&yt.setValue(z,"sunShadowMap",fi.state.sunShadowMap,Ze),fi.state.directionalShadowMap.length>0&&yt.setValue(z,"directionalShadowMap",fi.state.directionalShadowMap,Ze),fi.state.spotShadowMap.length>0&&yt.setValue(z,"spotShadowMap",fi.state.spotShadowMap,Ze),fi.state.pointShadowMap.length>0&&yt.setValue(z,"pointShadowMap",fi.state.pointShadowMap,Ze)),q.isSkinnedMesh){yt.setOptional(z,q,"bindMatrix"),yt.setOptional(z,q,"bindMatrixInverse");let Xt=q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),yt.setValue(z,"boneTexture",Xt.boneTexture,Ze))}q.isBatchedMesh&&(yt.setOptional(z,q,"batchingTexture"),yt.setValue(z,"batchingTexture",q._matricesTexture,Ze),yt.setOptional(z,q,"batchingIdTexture"),yt.setValue(z,"batchingIdTexture",q._indirectTexture,Ze),yt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue(z,"batchingColorTexture",q._colorsTexture,Ze));let ls=j.morphAttributes;if((ls.position!==void 0||ls.normal!==void 0||ls.color!==void 0)&&te.update(q,j,ni),(pr||Pe.receiveShadow!==q.receiveShadow)&&(Pe.receiveShadow=q.receiveShadow,yt.setValue(z,"receiveShadow",q.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(Gn.envMapIntensity.value=k.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=K_()),pr){if(yt.setValue(z,"toneMappingExposure",B.toneMappingExposure),Pe.needsLights&&jv(Gn,Xr),ve&&Q.fog===!0&&he.refreshFogUniforms(Gn,ve),he.refreshMaterialUniforms(Gn,Q,me,Be,M.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Xt=x,Ln=0;for(let Vs of M.state.lightProbeGridArray)Vs.texture!==null&&(Xt.textures[Ln]=Vs.texture,Xt.min[Ln]=Vs.boundingBox.min,Xt.max[Ln]=Vs.boundingBox.max,Xt.resolution[Ln]=Vs.resolution,Ln++);for(let Vs in Xt)Xt[Vs].length=Ln;Gn.probesSH.value=Xt.textures,Gn.probesMin.value=Xt.min,Gn.probesMax.value=Xt.max,Gn.probesResolution.value=Xt.resolution}bo.upload(z,Cp(Pe),Gn,Ze)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(bo.upload(z,Cp(Pe),Gn,Ze),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&yt.setValue(z,"center",q.center),yt.setValue(z,"modelViewMatrix",q.modelViewMatrix),yt.setValue(z,"normalMatrix",q.normalMatrix),yt.setValue(z,"modelMatrix",q.matrixWorld),Q.uniformsGroups!==void 0){let Xt=Q.uniformsGroups;for(let Ln=0,Vs=Xt.length;Ln<Vs;Ln++){let Rp=Xt[Ln];ze.update(Rp,ni),ze.bind(Rp,ni)}}return ni}function jv(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Jv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,k,j){let Q=Qe.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Qe.get(T.texture).__webglTexture=k,Qe.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let j=Qe.get(T);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,j=0){Y=T,V=k,L=j;let Q=null,q=!1,ve=!1;if(T){let pe=Qe.get(T);if(pe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(T.viewport),be.copy(T.scissor),Ie=T.scissorTest,de.viewport(ne),de.scissor(be),de.setScissorTest(Ie),O=-1;return}else if(pe.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(pe.__hasExternalTextures)Ze.rebindTextures(T,Qe.get(T.texture).__webglTexture,Qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(pe.__boundDepthTexture!==$e){if($e!==null&&Qe.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);let Le=Qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Le[k])?Q=Le[k][j]:Q=Le[k],q=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?Q=Qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Le)?Q=Le[j]:Q=Le,ne.copy(T.viewport),be.copy(T.scissor),Ie=T.scissorTest}else ne.copy(Ve).multiplyScalar(me).floor(),be.copy(vt).multiplyScalar(me).floor(),Ie=Bt;if(j!==0&&(Q=N),de.bindFramebuffer(z.FRAMEBUFFER,Q)&&de.drawBuffers(T,Q),de.viewport(ne),de.scissor(be),de.setScissorTest(Ie),q){let pe=Qe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,j)}else if(ve){let pe=k;for(let Me=0;Me<T.textures.length;Me++){let Le=Qe.get(T.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Le.__webglTexture,j,pe)}}else if(T!==null&&j!==0){let pe=Qe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,j)}O=-1};function Bp(T){let k=Qe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Tt.textureFormatReadable(T.format),k.__typeReadable=Tt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,j,Q,q,ve,Te,pe=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){de.bindFramebuffer(z.FRAMEBUFFER,Me);try{let Le=T.textures[pe],$e=Le.format,pt=Le.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Ce=Bp(Le);if(Ce.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Q&&j>=0&&j<=T.height-q&&z.readPixels(k,j,Q,q,ce.convert($e),ce.convert(pt),ve)}finally{let Le=Y!==null?Qe.get(Y).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,k,j,Q,q,ve,Te,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=T.width-Q&&j>=0&&j<=T.height-q){de.bindFramebuffer(z.FRAMEBUFFER,Me);let Le=T.textures[pe],$e=Le.format,pt=Le.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);let Ce=Bp(Le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,mt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(k,j,Q,q,ce.convert($e),ce.convert(pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let dn=Y!==null?Qe.get(Y).__webglFramebuffer:null;de.bindFramebuffer(z.FRAMEBUFFER,dn);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await A0(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(mt),z.deleteSync(zt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,j=0){let Q=Math.pow(2,-j),q=Math.floor(T.image.width*Q),ve=Math.floor(T.image.height*Q),Te=k!==null?k.x:0,pe=k!==null?k.y:0;Ze.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Te,pe,q,ve),de.unbindTexture()},this.copyTextureToTexture=function(T,k,j=null,Q=null,q=0,ve=0){let Te,pe,Me,Le,$e,pt,Ce,mt,dn,zt=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(j!==null)Te=j.max.x-j.min.x,pe=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,$e=j.min.y,pt=j.isBox3?j.min.z:0;else{let yt=Math.pow(2,-q);Te=Math.floor(zt.width*yt),pe=Math.floor(zt.height*yt),T.isDataArrayTexture?Me=zt.depth:T.isData3DTexture?Me=Math.floor(zt.depth*yt):Me=1,Le=0,$e=0,pt=0}Q!==null?(Ce=Q.x,mt=Q.y,dn=Q.z):(Ce=0,mt=0,dn=0);let Lt=ce.convert(k.format),ti=ce.convert(k.type),Pe;k.isData3DTexture?(Ze.setTexture3D(k,0),Pe=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ze.setTexture2DArray(k,0),Pe=z.TEXTURE_2D_ARRAY):(Ze.setTexture2D(k,0),Pe=z.TEXTURE_2D),de.activeTexture(z.TEXTURE0),de.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let fi=de.getParameter(z.UNPACK_ROW_LENGTH),St=de.getParameter(z.UNPACK_IMAGE_HEIGHT),qr=de.getParameter(z.UNPACK_SKIP_PIXELS),ni=de.getParameter(z.UNPACK_SKIP_ROWS),pc=de.getParameter(z.UNPACK_SKIP_IMAGES);de.pixelStorei(z.UNPACK_ROW_LENGTH,zt.width),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt.height),de.pixelStorei(z.UNPACK_SKIP_PIXELS,Le),de.pixelStorei(z.UNPACK_SKIP_ROWS,$e),de.pixelStorei(z.UNPACK_SKIP_IMAGES,pt);let pr=T.isDataArrayTexture||T.isData3DTexture,Xr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let yt=Qe.get(T),Gn=Qe.get(k),ls=Qe.get(yt.__renderTarget),Xt=Qe.get(Gn.__renderTarget);de.bindFramebuffer(z.READ_FRAMEBUFFER,ls.__webglFramebuffer),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ln=0;Ln<Me;Ln++)pr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(T).__webglTexture,q,pt+Ln),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(k).__webglTexture,ve,dn+Ln)),z.blitFramebuffer(Le,$e,Le+Te,$e+pe,Ce,mt,Ce+Te,mt+pe,z.DEPTH_BUFFER_BIT,z.NEAREST);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Qe.has(T)){let yt=Qe.get(T),Gn=Qe.get(k);de.bindFramebuffer(z.READ_FRAMEBUFFER,R),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let ls=0;ls<Me;ls++)pr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,q,pt+ls):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,q),Xr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gn.__webglTexture,ve,dn+ls):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gn.__webglTexture,ve),q!==0?z.blitFramebuffer(Le,$e,Le+Te,$e+pe,Ce,mt,Ce+Te,mt+pe,z.COLOR_BUFFER_BIT,z.NEAREST):Xr?z.copyTexSubImage3D(Pe,ve,Ce,mt,dn+ls,Le,$e,Te,pe):z.copyTexSubImage2D(Pe,ve,Ce,mt,Le,$e,Te,pe);de.bindFramebuffer(z.READ_FRAMEBUFFER,null),de.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xr?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Pe,ve,Ce,mt,dn,Te,pe,Me,Lt,ti,zt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,ve,Ce,mt,dn,Te,pe,Me,Lt,zt.data):z.texSubImage3D(Pe,ve,Ce,mt,dn,Te,pe,Me,Lt,ti,zt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Ce,mt,Te,pe,Lt,ti,zt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Ce,mt,zt.width,zt.height,Lt,zt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Ce,mt,Te,pe,Lt,ti,zt);de.pixelStorei(z.UNPACK_ROW_LENGTH,fi),de.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St),de.pixelStorei(z.UNPACK_SKIP_PIXELS,qr),de.pixelStorei(z.UNPACK_SKIP_ROWS,ni),de.pixelStorei(z.UNPACK_SKIP_IMAGES,pc),ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),de.unbindTexture()},this.initRenderTarget=function(T){Qe.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){V=0,L=0,Y=null,de.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Ti={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Gt=U,Vi=ln,$_=us,S={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Wt=.085,Ku=Ti.names,e2=["index","middle","ring","pinky"],Cn=i=>Ku.indexOf(i),_A=new Gt(1,0,0),j0=new Gt(0,1,0),lr=new Gt(0,0,1),gs=35*Math.PI/180,So={};for(let i in Ti.kinds){let e=Ku.map(t=>new Gt(...Ti.kinds[i].bones[t]));So[i]={rest:e,LEN:{th:e[Cn("thighL")].distanceTo(e[Cn("shinL")]),sh:e[Cn("shinL")].distanceTo(e[Cn("footL")]),ua:e[Cn("armL")].distanceTo(e[Cn("foreL")]),fa:e[Cn("foreL")].distanceTo(e[Cn("handL")])}}}var ql=i=>So[i],rr=new Gt,Ql=new Gt,t2=new Gt,vA=new Gt,qu=new Gt,hn=new Vi,oi=new Vi,_o=new Vi,bA=new $_,J0=new qe;function xA(i,e,t){vA.copy(e).negate(),qu.crossVectors(vA,t).normalize();let n=t2.crossVectors(qu,vA).normalize();return J0.makeBasis(qu,vA,n),i.setFromRotationMatrix(J0)}var tn=()=>{let i=new Float32Array(S.N);return i[S.L]=.095,i[S.R]=-.095,i[S.L+1]=i[S.R+1]=Wt,i};function Zu(i="M"){return Ku.map((e,t)=>{let n=new ao;return n.name=e,n.position.copy(So[i].rest[t]),n})}var Z0=(i="M")=>So[i].rest.map(e=>new qe().makeTranslation(-e.x,-e.y,-e.z)),Wl=new Vi,ar=new Vi,Xu=new Vi,Yu=new Vi,yo=new Gt,yA=new Gt,Rr=new Gt,wA=new Vi,ts=new Gt,or=new Gt;function $u(i,e,t="M"){let{rest:n,LEN:s}=So[t];Wl.setFromEuler(bA.set(e[S.ppitch],e[S.pyaw],e[S.proll],"YXZ")),ar.setFromEuler(bA.set(e[S.cpitch],e[S.cyaw],e[S.croll],"YXZ")),Xu.slerpQuaternions(Wl,ar,.5);let r=i[0];r.position.copy(n[0]).add(rr.set(e[S.px],e[S.py],e[S.pz])),r.quaternion.copy(Wl);let a=i[1];a.position.copy(n[1]).sub(n[0]).applyQuaternion(Wl).add(r.position),a.quaternion.copy(Xu);let o=i[2];o.position.copy(n[2]).sub(n[1]).applyQuaternion(Xu).add(a.position),o.quaternion.copy(ar),Yu.setFromEuler(bA.set(e[S.hpitch],e[S.hyaw],0,"YXZ"));let c=i[3];c.position.copy(n[3]).sub(n[2]).applyQuaternion(ar).add(o.position),c.quaternion.slerpQuaternions(ar,Yu,.45);let l=i[4];l.position.copy(n[4]).sub(n[3]).applyQuaternion(c.quaternion).add(c.position),l.quaternion.copy(Yu);for(let h=0;h<2;h++){let A=h?-1:1,f=h?S.R:S.L,u=h?"R":"L",d=h?Mo.R:Mo.L;yo.copy(n[d]).sub(n[0]).applyQuaternion(Wl).add(r.position),Rr.set(e[f],e[f+1],e[f+2]),ts.subVectors(Rr,yo);let m=ts.length(),g=(s.th+s.sh)*.9995;m>g&&(ts.multiplyScalar(g/m),Rr.copy(yo).add(ts),m=g),ts.divideScalar(m);let p=A*e[f+6];or.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(hn.setFromAxisAngle(j0,e[S.pyaw]*.6)),or.addScaledVector(ts,-or.dot(ts)),or.lengthSq()<.02&&or.set(0,ts.z>0?1:-1,0).addScaledVector(ts,-ts.y*(ts.z>0?1:-1)),or.normalize();let y=(s.th*s.th+m*m-s.sh*s.sh)/(2*m),v=Math.sqrt(Math.max(0,s.th*s.th-y*y));yA.copy(yo).addScaledVector(ts,y).addScaledVector(or,v);let x=i[d],w=i[d+1],M=i[d+2],b=i[d+3];x.position.copy(yo),xA(x.quaternion,rr.subVectors(yA,yo).normalize(),or),w.position.copy(yA),xA(w.quaternion,rr.subVectors(Rr,yA).normalize(),or),wA.setFromEuler(bA.set(e[f+3],A*e[f+4],A*e[f+5],"YXZ")),M.position.copy(Rr),M.quaternion.copy(wA),b.position.copy(n[d+3]).sub(n[d+2]).applyQuaternion(wA).add(Rr);let E=Rr.y<.24&&e[f+3]>0?Math.min(e[f+3],.75)*fA.smoothstep(.26-Rr.y,0,.08):0;b.quaternion.copy(wA).multiply(hn.setFromAxisAngle(_A,-E));let D=h?S.AR:S.AL,B=h?Mo.AR:Mo.AL,P=i[B],F=i[B+1],N=i[B+2],R=td[u],H=i[R.clav],V=$0[u],L=Math.max(0,Math.max(e[D+1],Math.abs(e[D]))-1.1);if(H.position.copy(n[R.clav]).sub(n[2]).applyQuaternion(ar).add(o.position),H.quaternion.copy(ar).multiply(hn.setFromAxisAngle(lr,A*Math.min(.32,L*.24))),P.position.copy(n[B]).sub(n[R.clav]).applyQuaternion(H.quaternion).add(H.position),oi.setFromAxisAngle(lr,A*e[D+1]).multiply(hn.setFromAxisAngle(_A,-e[D])).multiply(hn.setFromAxisAngle(j0,-A*e[D+2])),_o.copy(ar).multiply(oi),P.quaternion.copy(_o).multiply(V),rr.set(0,-s.ua,0).applyQuaternion(_o).add(P.position),F.position.copy(rr),oi.copy(_o).multiply(hn.setFromAxisAngle(_A,-e[D+3])),F.quaternion.copy(oi).multiply(V),N.position.set(0,-s.fa,0).applyQuaternion(oi).add(F.position),N.quaternion.copy(F.quaternion),e[S.hold]>.001){let Y=e[S.hold];Ql.set(e[S.hx]+A*e[S.spread],e[S.hy],e[S.hz]).sub(P.position);let O=Ql.length(),J=(s.ua+s.fa)*.995;O>J&&(Ql.multiplyScalar(J/O),O=J);let ne=Ql.clone().divideScalar(O),be=new Gt(A*.75,-.55,-.35).applyQuaternion(ar);be.addScaledVector(ne,-be.dot(ne)).normalize();let Ie=(s.ua**2+O*O-s.fa**2)/(2*O),K=Math.sqrt(Math.max(0,s.ua**2-Ie*Ie)),le=P.position.clone().addScaledVector(ne,Ie).addScaledVector(be,K),ye=P.position.clone().add(Ql),Be=be.clone().negate(),me=xA(new Vi,le.clone().sub(P.position).normalize(),Be).multiply(hn.setFromAxisAngle(lr,-A*gs)),Je=xA(new Vi,ye.clone().sub(le).normalize(),Be).multiply(hn.setFromAxisAngle(lr,-A*gs));P.quaternion.slerp(me,Y),rr.set(A*Math.sin(gs),-Math.cos(gs),0).applyQuaternion(P.quaternion),F.position.copy(P.position).addScaledVector(rr,s.ua),F.quaternion.slerp(Je,Y),rr.set(A*Math.sin(gs),-Math.cos(gs),0).applyQuaternion(F.quaternion),N.position.copy(F.position).addScaledVector(rr,s.fa),N.quaternion.copy(F.quaternion)}}ed(i,t,e[S.hold])}function ed(i,e="M",t=0){let{rest:n}=So[e];for(let s=0;s<2;s++){let r=s?-1:1,a=s?"R":"L",o=s?Mo.AR:Mo.AL,c=i[o+1],l=i[o+2],h=td[a];hn.copy(c.quaternion).invert().multiply(l.quaternion);let A=ju[a],f=hn.x*A.x+hn.y*A.y+hn.z*A.z;oi.set(A.x*f,A.y*f,A.z*f,hn.w),oi.lengthSq()<1e-6?oi.identity():oi.normalize(),oi.w<0&&oi.set(-oi.x,-oi.y,-oi.z,-oi.w),_o.identity().slerp(oi,.62),i[h.fore2].position.copy(n[h.fore2]).sub(n[o+1]).applyQuaternion(c.quaternion).add(c.position),i[h.fore2].quaternion.copy(c.quaternion).multiply(_o);let u=l.scale.x,d=K0.a*(1-t)+.12*t,m=K0.b*(1-t)+.16*t,g=.3,p=Math.min(1,Math.max(0,(d+m-.5)/2.4)),y=(v,x,w,M)=>{v.position.copy(n[x]).sub(n[M]).applyQuaternion(w.quaternion).multiplyScalar(u).add(w.position),v.scale.setScalar(u)};for(let v=0;v<4;v++){let x=h.f[v],w=i[x],M=i[x+1],b=i[x+2];y(w,x,l,o+2),w.quaternion.copy(l.quaternion).multiply(hn.setFromAxisAngle(lr,-r*(d*(1+.05*v)))).multiply(hn.setFromAxisAngle(_A,(v-1.5)*.03*p)),y(M,x+1,w,x),M.quaternion.copy(w.quaternion).multiply(hn.setFromAxisAngle(lr,-r*m*1.08)),y(b,x+2,M,x+1),b.quaternion.copy(M.quaternion).multiply(hn.setFromAxisAngle(lr,-r*m*.78))}{let v=h.thumb,x=i[v],w=i[v+1],M=i[v+2],b=Math.max(0,g-.25);y(x,v,l,o+2),x.quaternion.copy(l.quaternion).multiply(hn.setFromAxisAngle(ju[a],r*wo.a*b)).multiply(hn.setFromAxisAngle(lr,r*(wo.b+(wo.f-wo.b)*p))),y(w,v+1,x,v),w.quaternion.copy(x.quaternion).multiply(hn.setFromAxisAngle(Ju[a],r*(wo.c*b+.62*p))),y(M,v+2,w,v+1),M.quaternion.copy(w.quaternion).multiply(hn.setFromAxisAngle(Ju[a],r*(wo.e*b*.5+.55*p)))}}}var uE=new Gt,dE=new Gt,pE=new Gt,mE=new Gt,gE=new Gt,vE=new Gt,bE=new Gt,xE=new Gt,yE=new Vi,wE=new Vi,td={},$0={},ju={},Ju={};for(let i of"LR"){let e=i==="L"?1:-1;td[i]={clav:Cn("clav"+i),fore2:Cn("fore2"+i),f:e2.map(t=>Cn(t+"1"+i)),thumb:Cn("thumb1"+i)},$0[i]=new Vi().setFromAxisAngle(lr,-e*gs),Ju[i]=new Gt(e*Math.cos(gs),Math.sin(gs),0),ju[i]=new Gt(e*Math.sin(gs),-Math.cos(gs),0)}var K0={a:.62,b:.72},wo={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},Mo={L:Cn("thighL"),R:Cn("thighR"),AL:Cn("armL"),AR:Cn("armR")},eg=Cn("head"),_E=Cn("handL"),ME=Cn("handR");var cr={},sg={},ha={},tg=Promise.resolve(),nd=i=>Ti.names.indexOf(i);function rg(i){for(let[e,t]of Object.entries(Ti.meshes)){let n=new Et,s=new Int16Array(i,t.pos,t.n*3),r=new Float32Array(t.n*3);for(let o=0;o<r.length;o++)r[o]=s[o]/2e4;n.setAttribute("position",new ht(r,3)),n.setAttribute("normal",new Mi(new zi(new Int8Array(i,t.nrm,t.n*4),4),3,0,!0)),n.setAttribute("za",new ht(new Uint8Array(i,t.za,t.n*2),2)),n.setAttribute("skinIndex",new ht(new Uint8Array(i,t.si,t.n*4),4)),n.setAttribute("skinWeight",new ht(new Uint8Array(i,t.sw,t.n*4),4,!0)),t.uv!==void 0&&n.setAttribute("uv",new ht(new Uint16Array(i,t.uv,t.n*2),2,!0)),n.setIndex(new ht(new Uint16Array(i,t.idx,t.t*3),1)),n.boundingSphere=new _i(new U(0,.8,0),2.2),cr[e]=n;let a=Ti.lod[e];if(a)for(let o in a)sg[e+o]=new ht(new Uint16Array(i,a[o][0],a[o][1]*3),1)}return tg=Promise.all(Object.entries(Ti.tex).map(([e,[t,n]])=>{let s=ha[e]=new mn,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Vn,/^(nrm|hn)/.test(e)||(s.colorSpace=Vt),s.minFilter=di,new Promise(a=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,a()},r.onerror=()=>a(),r.src=URL.createObjectURL(new Blob([new Uint8Array(i,t,n)],{type:"image/webp"}))})})),tg}var n2=(i,e,t)=>{let n=sg[e+t];if(!n)return i;let s="_"+t;if(i[s])return i[s];let r=new Et;for(let a in i.attributes)r.setAttribute(a,i.attributes[a]);return r.setIndex(n),r.boundingSphere=i.boundingSphere,i[s]=r};var{exp:i2,abs:sd,atan2:s2,cos:r2,sin:a2,max:ag,min:o2,hypot:Yl}=Math,pi=(i,e,t)=>(t=o2(1,ag(0,(t-i)/(e-i))),t*t*(3-2*t)),Qi=(i,e)=>i2(-i*i/(e*e)),id={},og={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function l2(i,e,t,n){let s=Ti.kinds[i],[r,a,o]=s.eye,c=og[i],l=t[n],h=t[n+1],A=t[n+2],f=sd(l),u=l<0?-1:1,d=pi(-.03,.03,A-o+.06),m=l,g=h,p=A,y=pi(a-.16,a-.1,h);if(e.jaw){let v=y*pi(a-.02,a-.075,h)*pi(a-.135,a-.1,h);m+=u*v*e.jaw*.01*pi(0,.03,f)}if(e.wide&&(m+=l*y*e.wide*.07),e.chin){let v=Qi(h-(a-.112),.026)*Qi(l,.034)*pi(o-.06,o-.01,A);g-=v*e.chin*.008,p+=v*e.chin*.004}if(e.nose){let v=Qi(h-(a+c.ny),.018)*Qi(l,.02)*pi(o+.004,o+.018,A);m+=l*v*e.nose*.38,p+=v*e.nose*.004}if(e.tip){let v=Qi(h-(a+c.ny+.004),.012)*Qi(l,.013)*pi(o+.01,o+.024,A);g+=v*e.tip*.005}if(e.lips){let v=h-(a+c.my),x=Qi(v,.012)*Qi(l,.026)*pi(o-.01,o+.005,A);p+=x*e.lips*.004,g+=v*x*e.lips*.35}if(e.cheek){let v=Qi(h-(a-.03),.026)*Qi(f-.045,.022)*pi(o-.05,o-.01,A);m+=u*v*e.cheek*.005,p+=v*e.cheek*.004}if(e.eye){let v=f-r,x=h-a,w=Yl(v,x),M=Qi(w,.026)*pi(o-.03,o,A);m+=u*v*M*e.eye*.26,g+=x*M*e.eye*.3}t[n]=m,t[n+1]=g,t[n+2]=p}function MA(i,e,t){let n=i+JSON.stringify(t||0);if(id[n])return id[n];let s=cr[i].clone(),r=s.attributes.position=new ht(new Float32Array(cr[i].attributes.position.array),3),a=r.array,o=r.count;if(t)for(let c=0;c<o;c++)l2(e,t,a,c*3);if(i.startsWith("skin")||i.startsWith("brows")){let c=Ti.kinds[e],[l,h,A]=c.eye,f=c.r,u=og[e],d=new Float32Array(o*3),m=new Float32Array(o*3),g=.5,p=-.42;for(let y=0;y<o;y++){let v=y*3,x=a[v],w=a[v+1],M=a[v+2];if(w<h-.13||i[0]==="b"&&w>h+(e==="M"?.011:.0175))continue;let b=x<0?-1:1,E=sd(x),D=(E-l)/f,B=w-h,P=M-A,F=Yl(B,P),N=Yl(E-l,B,P)/f;if(N<1.7&&P>-.2*f&&sd(D)<1.25){let V=s2(B,P),L=ag(0,1-D*D*.62),Y=g*L+.02,O=V>p*L-.02?1-pi(Y+.05,Y+.62,V):0,J=V>Y-.4?1:0,ne=V-O*J*(Y-p*L)*pi(1.7,1.25,N);O*J>0&&(d[v+1]=F*a2(ne)-B,d[v+2]=F*r2(ne)-P+O*.0012)}let R=Qi(Yl(E-u.mx-.003,(w-h-u.my)*1.1),.017)*pi(A-.035,A-.005,M);m[v]=b*R*.0062,m[v+1]=R*.0075,m[v+2]=-R*.0028;let H=Qi(Yl(E-.04,w-h+.04),.022)*pi(A-.05,A-.01,M);m[v+1]+=H*.003,m[v+2]+=H*.0022}s.setAttribute("dB",new ht(d,3)),s.setAttribute("dS",new ht(m,3))}return id[n]=s}var ng="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",c2="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function Xl(i,e,t,n,s,r){let a=new gn({roughness:.6,metalness:0,envMapIntensity:.85,...t});return a.userData.u=i,a.onBeforeCompile=o=>{Object.assign(o.uniforms,i),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${ng} uniform float blink,smile,brow; uniform float eyeY; ${e==="skin"||e==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${n}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${ng} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",t.map?e==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+c2).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},a.customProgramCacheKey=()=>"hero-"+e+(t.map?1:0),a}var h2=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,A2=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,f2="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",u2="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",d2="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function p2(i){let t=i.tex||1,n=document.createElement("canvas");n.width=512*2*t,n.height=512*t;let s=n.getContext("2d");s.scale(t,t);for(let a=0;a<2;a++){if(s.save(),s.beginPath(),s.rect(a*512,0,512,512),s.clip(),s.translate(a*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let h=-2;h<=2;h++)s.fillRect(512/2+h*84-20,0,40,512);if(i.style==="hoops")for(let h=0;h<5;h++)s.fillRect(0,70+h*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(a?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(a?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[h,A]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(a?512-h:h,A);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let h=s.createLinearGradient(0,150,0,512);h.addColorStop(0,i.a),h.addColorStop(1,i.b),s.fillStyle=h,s.fillRect(0,0,512,512)}let o=String(i.number),c=i.ink||"#fff",l=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",a?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=l,s.strokeText(o,512/2,262),s.fillStyle=c,s.fillText(o,512/2,262),i.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=l,s.strokeText(o,512/2,235),s.fillStyle=c,s.fillText(o,512/2,235),s.save(),s.translate(338,150),s.fillStyle=c,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new $i(n);return r.colorSpace=Vt,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var ig={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},m2=i=>{let e=7;for(let t of String(i))e=(e*31+t.charCodeAt(0))%9973;return e};function g2(i){if(i.kind)return i;let e=i.girl?"F":"M",t=m2((i.name||"")+(i.head||"")+i.skin+i.hairColor+(i.name?"":i.number||"")),n={},[s,r]=(i.head||(e==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[t%(e==="F"?3:4)]).split("+"),a=ig[s]||{};if(r){let[h,A]=r.split("*"),f=ig[h]||{},u=+A||.5;for(let d of new Set([...Object.keys(a),...Object.keys(f)]))n[d]=(a[d]||0)*(1-u)+(f[d]||0)*u}else n={...a};let o=i.hair==="none"?"none":e==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[i.hair]||"long":{short:i.head==="kian"&&/e3ae85/i.test(i.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][t%6],side:"parted",mop:["long","curls"][t%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[i.hair]||"parted",c=new Fe(i.skin||"#d69c7c"),l=Math.max(c.r,c.g,c.b);return l>.56&&c.multiplyScalar(.56/l+(1-.56/l)*.25),{...i,skin:c,kind:e,hair:o,face:Object.keys(n).length?n:null,beard:i.beard??(e==="M"&&!!i.name&&!i.hero&&t%7===3),headS:1.08}}var v2={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},To=class{constructor(e){this.look=e;let t=g2(e),n=this.kind=t.kind,s=ql(n),r=(p,y)=>({value:new Fe(p||y)}),a=t.hair,o=t.face,c=this.u={cSkin:r(t.skin,"#d69c7c"),cA:r(t.a,"#ffffff"),cB:r(t.b,"#dddddd"),cShorts:r(t.shorts,"#ffffff"),cSock:r(t.socks,"#ffffff"),cBoot:r(t.boots,"#f4f7fb"),cSole:r(t.sole,"#f4f7fb"),cBand:r(t.band,"#ffffff"),cHair:r(t.hairColor,"#2a1a12"),cIris:r(t.iris,"#5b3a1e"),cGlove:r(t.gloves,"#ffffff"),gloved:{value:t.gloves?1:0},sleeves:{value:t.sleeves?1:0},bootK:{value:t.bootKind??-1},armX:{value:s.rest[nd("armL")].x},cuff:{value:n==="M"?.118:.103},arm0:{value:s.rest[nd("armL")]},hand0:{value:s.rest[nd("handL")]},eyeY:{value:Ti.kinds[n].eye[1]-(n==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:p2(t)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new Ee}};this.bones=Zu(n),this.group=new kn,this.tilt=new kn,this.group.add(this.tilt),this.skel=new bl(this.bones,Z0(n));for(let p of this.bones)this.tilt.add(p);let l=Xl(c,"skin",{map:ha["skin"+n],normalMap:ha["nrm"+n],normalScale:new Ee(.9,.9)},"transformed+=dB*blink+dS*smile;",h2),h=Xl(c,"cloth",{},"",A2),A=p=>Xl(c,"hair",{map:ha["hair"+p],normalMap:ha["hn"+p],side:p===2?Qt:Bs},"",f2),f=Xl(c,"brow",{map:ha.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",u2),u=Xl(c,"eye",{map:ha.eye},"",d2);this.mats=[l,h,f,u],this.parts=[];let d=(p,y,v,x)=>{let w=new vl(y,v);return w.bind(this.skel,new qe),w.frustumCulled=!1,w.castShadow=!!x,w.receiveShadow=!x,this.tilt.add(w),x||this.parts.push([w,y,p]),w};if(this.body=d("skin"+n,MA("skin"+n,n,o),l),this.eyes=d("eyes"+n,MA("eyes"+n,n,o),u),this.brows=d("brows"+n,MA("brows"+n,n,o),f),d("kit"+n,cr["kit"+n],h),a!=="none"){let p=A(v2[a]),y=`hair${n}_${a}`;this.mats.push(p),this.hair=d(y,cr[y],p)}if(t.beard){let p=A(1);this.mats.push(p),d("beardM",MA("beardM",n,o),p)}t.band&&d("",cr[`band${n}_${a}`]||cr[`band${n}_buzz`],h);let m=new $t({colorWrite:!1,depthWrite:!1});this.shadow=d("",cr["low"+n],m,!0),this.mats.push(m),this.mat=l;let g=l.dispose.bind(l);l.dispose=()=>{g();for(let p of this.mats)p!==l&&p.dispose()},this.headS=t.headS||1,this.pose=tn(),this.group.scale.setScalar(t.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(e){let t=e===0?0:e?2:1;if(t===this.lv)return;this.lv=t;let n=["far","mid",""][t];for(let[s,r,a]of this.parts)s.geometry=n&&a?n2(r,a,n):r;this.brows.visible=t>0,this.shadow.geometry=cr[(t?"low":"tiny")+this.kind]}set(e,t,n,s){this.pose=e,this.group.position.set(t,0,n),this.group.rotation.y=s,this.tilt.position.y=e[S.ry],this.tilt.rotation.set(e[S.rpitch],0,e[S.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),$u(this.bones,e,this.kind),this.bones[eg].scale.setScalar(this.headS)}face(e,t){this.nextBlink-=t;let n=this.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};var Co={};Dp(Co,{CONTACT:()=>ns,DIVE_AT:()=>Ad,KICKLEN:()=>Aa,angle:()=>nn,cheer:()=>vd,dive:()=>fd,holdBall:()=>ud,idle:()=>bn,key:()=>Mt,lerpPose:()=>Ls,mix:()=>se,poke:()=>jl,run:()=>cd,sat:()=>Un,slide:()=>pd,ss:()=>Re,stepover:()=>gd,strideRate:()=>hd,strike:()=>x2,stumble:()=>md,throwBall:()=>dd});var{sin:Ei,cos:ad,abs:od,min:ld,max:SA,PI:Wi,exp:BE,sign:RE,hypot:DE,atan2:IE}=Math,Eo=Wi*2,Un=i=>ld(1,SA(0,i)),Re=(i,e,t)=>(t=Un((t-i)/(e-i)),t*t*(3-2*t)),se=(i,e,t)=>i+(e-i)*t,rd=Wi/180,nn=(i,e)=>{let t=(e-i)%Eo;return t>Wi&&(t-=Eo),t<-Wi&&(t+=Eo),t},Ls=(i,e,t,n)=>{for(let s=0;s<S.N;s++)i[s]=e[s]+(t[s]-e[s])*n;return i};function Mt(i,e){if(e<=i[0][0])return i[0][1];let t=i.length;if(e>=i[t-1][0])return i[t-1][1];let n=0;for(;e>i[n+1][0];)n++;let[s,r]=i[n],[a,o]=i[n+1],c=a-s,l=(e-s)/c,h=n?(o-i[n-1][1])/(a-i[n-1][0])*c:0,A=n<t-2?(i[n+2][1]-r)/(i[n+2][0]-s)*c:0;return r+l*(h+l*(-3*r+3*o-2*h-A+l*(2*r-2*o+h+A)))}function bn(i,e,t=0,n=0){let s=Ei(e*2.1+t*3);i.set(tn());let r=.03+n*.05;i[S.py]=-.035-n*.13+s*.004,i[S.px]=Ei(e*.9+t)*.012,i[S.cpitch]=.05+n*.42+s*.012,i[S.ppitch]=n*.22,i[S.hpitch]=-n*.05,i[S.pz]=-n*.05;for(let[a,o]of[[S.L,1],[S.R,-1]])i[a]=o*(.105+r),i[a+1]=Wt,i[a+2]=o*.03,i[a+4]=.22,i[a+6]=.2;for(let a of[S.AL,S.AR])i[a]=.12+n*.55+s*.02,i[a+1]=.16+n*.42,i[a+3]=.35+n*.55,i[a+2]=.3;return i}var lg=[0,0],vs={y:0,d:0,t:0};function b2(i,e,t,n,s){if(i<e){let r=i/e;vs.d=se(t,-t,r);let a=Re(.62,1,r);vs.y=Wt+a*(.055+.045*s),vs.t=a*(.75+.25*s)-Re(.22,0,r)*(.28-.1*s)}else{let r=(i-e)/(1-e),a=r*r*(3-2*r)*.75+r*.25;vs.d=se(-t,t*(1+.12*s*(1-r)),a);let o=Ei(Wi*ld(1,r*1.18))*(1-r*.35);vs.y=Wt+.1*(1-Re(0,.25,r))*1+n*o,vs.t=se(1,-.28,Re(.1,.75,r))+s*.55*o*(1-r)}}function cd(i,e,t,n,s,r={}){let a=Re(1.2,5.2,e),o=.42+.17*e,c=se(.6,.36,Re(.5,5,e)),l=o*c,h=se(.07,.36,a);i.set(tn());let A=ad(Eo*2*s),f=r.low||0,u=0;for(let[m,g]of[[S.L,1],[S.R,-1]]){let p=(s+u++*.5)%1;b2(p,c,l,h,a);let y=se(.095,.052,a)+od(t)*.05;i[m]=g*y+t*vs.d,i[m+2]=n*vs.d+.02*a,i[m+1]=vs.y,i[m+3]=vs.t*n,i[m+4]=.1,i[m+6]=.06,lg[u-1]=vs.d/l}let d=lg[0];i[S.py]=-.04-.035*a+.024*a*-A*-1+.008*A-f*.08,i[S.pz]=-.02*a,i[S.pyaw]=-d*.17*a*n,i[S.ppitch]=.1*a,i[S.proll]=.05*a*Ei(Eo*s+.6),i[S.cpitch]=se(.05,.27,a)*SA(.25,n)+f*.25,i[S.cyaw]=d*.24*(.3+.7*a)*n,i[S.croll]=-i[S.proll]*.7,i[S.hpitch]=.02,i[S.hyaw]=0;for(let[m,g]of[[S.AL,-1],[S.AR,1]]){let p=g*d;i[m]=.12*a+p*se(.28,.92,a),i[m+1]=se(.14,.2,a)+(p<0?.1*a:0),i[m+3]=se(.35,1.55,a)+(p>0?.25*a:-.15*a),i[m+2]=.35*a+(p>0?.35*a:0)}return i}var hd=i=>i/(2*(.42+.17*i)),ns={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},Aa={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function x2(i,e,t){let n=ns[e.style],s=e.foot,r=s>0?S.L:S.R,a=s>0?S.R:S.L,o=s>0?S.AR:S.AL,c=s>0?S.AL:S.AR,l=t/n,h=e.pow??.8,A=Ei(e.dir),f=ad(e.dir),u=f,d=-A,m=(H,V)=>[e.bx+A*H+u*V,e.bz+f*H+d*V],g=e.style,p=g==="curl"?1:g==="pass"?1.25:0,y=m(-.03,-s*.21);i[a]=y[0],i[a+2]=y[1]-(e.slip||0),i[a+1]=Wt+.05*(1-Re(.1,.5,l))+(l>1.5?.05*Re(1.5,2,l)*h:0),i[a+3]=-.18*(1-Re(.2,.55,l))+.5*Re(1.35,2,l)*h,i[a+4]=-s*-e.dir*1+0,i[a+6]=.1;let v,x,w,M,b,E=0;g==="pass"?(v=Mt([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],l),x=Mt([[0,s*.06],[1,0],[2.9,s*.1]],l),w=Mt([[0,Wt],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Wt]],l),M=-.12,b=Re(.2,.8,l)*(1-Re(1.8,2.8,l))*78*rd):g==="curl"?(v=Mt([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],l),x=Mt([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],l),w=Mt([[0,Wt],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Wt]],l),M=Mt([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],l),b=Re(.3,.9,l)*(1-Re(1.3,2.4,l))*52*rd,E=-.18*Re(.6,1,l)*(1-Re(1.3,2,l))):g==="chip"?(v=Mt([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],l),x=0,w=Mt([[0,Wt],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Wt]],l),M=Mt([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],l),b=.12):(v=Mt([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],l),x=Mt([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],l),w=Mt([[0,Wt],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*h],[2.5,.38],[3.1,Wt]],l),M=Mt([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],l),b=Re(.4,.9,l)*(1-Re(1.2,2,l))*.24);let D=m(v,x);i[r]=D[0],i[r+2]=D[1],i[r+1]=SA(Wt*.8,w),i[r+3]=M,i[r+4]=b+s*e.dir,i[r+5]=E,i[r+6]=b*.62+.12*Re(.2,.6,l)*(1-Re(.9,1.2,l));let B=g==="pass"?.45:g==="chip"?.6:1,P=Mt([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],l)*B;i[S.pyaw]=e.dir*.8-s*-1*P*-1,i[S.cyaw]=e.dir*.7+s*Mt([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],l)*B*1;let F=y[0]*.62,N=y[1]*.55;i[S.px]=se(i[S.px],F,Re(0,.6,l)*(1-Re(2,3,l))),i[S.pz]=se(i[S.pz],N-.13*Re(.1,.6,l)*B+.12*Re(1,1.7,l)*B,Re(0,.6,l)*(1-Re(2.2,3,l))),i[S.py]=-.075-.03*Re(0,.7,l)*(1-Re(1,1.6,l))+.03*Re(1.1,1.8,l)*(1-Re(2,2.8,l))*h,i[S.ppitch]=Mt([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*B],[3,.03]],l),i[S.proll]=s*Mt([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],l)*B*(g==="curl"?1.35:1),i[S.cpitch]=Mt([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],l)*(e.h>.5?.4:1)-(e.h>.5?.1*Re(.6,1.2,l):0),i[S.croll]=s*Mt([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],l)*B*(g==="curl"?1.5:1),i[S.hyaw]=e.dir*.5*Re(1.2,1.9,l),i[S.hpitch]=.42*Re(.1,.5,l)*(1-Re(1.25,1.7,l));let R=B;return i[o]=Mt([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],l),i[o+1]=Mt([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],l)*R+(1-R)*.4,i[o+3]=Mt([[0,.6],[.5,.35],[1.7,1],[3,.5]],l),i[o+2]=0,i[c]=Mt([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],l)*R,i[c+1]=Mt([[0,.2],[1,.6],[1.7,.8],[3,.2]],l)*R,i[c+3]=.55,i[c+2]=0,i}var Ad=.34;function fd(i,e,t){let n=e.dir<0?-1:1,s=od(e.dir),r=Re(0,.16,t),a=Re(.12,.36,t),o=Re(.42,.66,t),c=Re(1.25,1.8,t),l=s*(72+14*o)*rd*a*(1-c);bn(i,t,0,.9*(1-c));let h=e.high*.62*Ei(Wi*Un((t-.12)/.62))*s+(1-s)*e.high*.35*Ei(Wi*Un((t-.1)/.6)),A=s*(1-c);i[S.rroll]=-n*l,i[S.ry]=h+A*se(0,.115,a)*1;let f=n>0?S.L:S.R,u=n>0?S.R:S.L;return i[S.py]=se(i[S.py],-.05,a*A)-.08*r*(1-a),i[f+1]=se(i[f+1],.16,a*A),i[f+2]=se(i[f+2],-.18,a*A),i[f+3]=se(0,.7,a*A),i[u+1]=se(i[u+1],.34,a*A),i[u]=se(i[u],n*-.12,a*A),i[u+2]=se(i[u+2],.1,a*A),i[u+3]=se(0,.5,a*A),i[S.cpitch]=se(i[S.cpitch],.12,a),i[S.croll]=-n*.22*a*A,i[S.hpitch]=0,i[S.hold]=Re(.06,.28,t)*(1-c),i[S.hx]=se(0,n*.05,s*a),i[S.hy]=se(.95+e.high*.75,1.72,s*a),i[S.hz]=se(.36,.2,a),i[S.spread]=.1,i}function ud(i,e=1){return i[S.hold]=e,i[S.hx]=0,i[S.hy]=1.02,i[S.hz]=.27,i[S.spread]=.105,i[S.cpitch]=SA(i[S.cpitch],.1),i}function dd(i,e){let t=e/.5;return bn(i,e),i[S.AR]=Mt([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),t),i[S.AR]=Mt([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],t),i[S.AR+3]=Mt([[0,1],[.45,1.3],[.68,.1],[1,.4]],t),i[S.AR+1]=.25,i[S.AL]=Mt([[0,.8],[.4,1.3],[.8,-.3],[1,0]],t),i[S.cyaw]=Mt([[0,0],[.45,-.55],[.75,.5],[1,0]],t),i[S.cpitch]=Mt([[0,.05],[.45,-.12],[.75,.32],[1,.05]],t),i[S.L+2]=.18,i[S.R+2]=-.16,i}function pd(i,e,t){let n=Re(0,.16,t),s=Re(.55,.95,t),r=n*(1-s),a=e.foot||1,o=a>0?S.L:S.R,c=a>0?S.R:S.L;return bn(i,t),i[S.py]=se(i[S.py],-.6,r),i[S.pz]=-.28*r,i[S.ppitch]=-.85*r,i[S.cpitch]=se(.05,-.52,r),i[S.hpitch]=.1,i[S.proll]=a*.25*r,i[o]=se(i[o],a*.04,r),i[o+1]=se(Wt,.13,r),i[o+2]=se(0,.52,r),i[o+3]=se(0,-.5,r),i[c]=se(i[c],-a*.12,r),i[c+1]=se(Wt,.1,r),i[c+2]=se(0,.1,r),i[c+3]=se(0,.5,r),i[c+6]=.9*r,i[S.AL]=se(.1,-.7,r),i[S.AR]=se(.1,-.7,r),i[S.AL+1]=i[S.AR+1]=se(.2,.85,r),i[S.AL+3]=i[S.AR+3]=.35,i}function jl(i,e,t){let n=Re(0,.1,t)*(1-Re(.22,.42,t)),s=e.foot>0?S.L:S.R;return i[s]=se(i[s],e.bx,n),i[s+2]=se(i[s+2],ld(.55,e.bz),n),i[s+1]=se(i[s+1],.12,n),i[s+3]=se(i[s+3],-.1,n),i[S.py]-=.1*n,i[S.pz]+=.1*n,i[S.cpitch]+=.2*n,i[S.AL+1]+=.5*n,i[S.AR+1]+=.5*n,i}function md(i,e){let t=Ei(Wi*Un(e/.75));return i[S.cpitch]+=.7*t,i[S.py]-=.1*t,i[S.AL]+=1.1*t,i[S.AR]+=.9*t,i[S.AL+1]+=.7*t,i[S.AR+1]+=.8*t,i[S.hpitch]+=.2*t,i}function gd(i,e,t){let n=Un(e/.42),s=Ei(Wi*n),r=t>0?S.L:S.R,a=-Wi*.75+n*Eo*.8;return i[r]=se(i[r],t*(.02+.22*ad(a+Wi*.5)),s),i[r+2]=se(i[r+2],.36+.17*Ei(a+Wi*.5),s),i[r+1]=se(i[r+1],.27,s),i[r+3]=se(i[r+3],.3,s),i[S.pyaw]+=-t*.35*s,i[S.cyaw]+=t*.45*s,i[S.croll]+=-t*.2*s,i[S.px]+=t*.06*s,i[S.py]-=.04*s,i[S.AL+1]+=.6*s,i[S.AR+1]+=.6*s,i}function vd(i,e,t,n=0){let s=t+n*.17;if(e==="jump"){let r=s*1.25%1,a=Ei(Wi*Un((r-.22)/.6));bn(i,t);let o=Re(0,.18,r)*(1-Re(.2,.3,r))+Re(.82,.9,r)*(1-Re(.92,1,r));i[S.ry]=.34*a,i[S.py]-=.13*o;for(let l of[S.L,S.R])i[l+3]=.8*a,i[l+1]=Wt+.05*a,i[l+2]=-.14*a;let c=Re(.12,.3,r)*(1-Re(.85,1,r));i[S.AL]=se(1.2,2.9,c),i[S.AR]=se(1.2,2.9,c),i[S.AL+1]=i[S.AR+1]=.32,i[S.AL+3]=i[S.AR+3]=se(1.3,.35,c),i[S.hpitch]=-.25*a,i[S.cpitch]=-.1*a}else if(e==="slide"){let r=Re(0,.3,t);bn(i,t),i[S.py]=se(-.035,-.4,r),i[S.ppitch]=-.22*r,i[S.cpitch]=-.42*r,i[S.hpitch]=-.35*r;for(let[o,c]of[[S.L,1],[S.R,-1]])i[o]=c*se(.1,.16,r),i[o+2]=se(0,-.38,r),i[o+1]=se(Wt,.07,r),i[o+3]=1.45*r,i[o+6]=.25;let a=Ei(t*9)*.08;i[S.AL]=i[S.AR]=se(.2,.55+a,r),i[S.AL+1]=i[S.AR+1]=se(.2,1.75+a,r),i[S.AL+3]=i[S.AR+3]=se(.4,.35,r)}else if(e==="pump"){bn(i,t);let r=od(Ei(s*5));i[S.py]-=.03*r,i[S.AR]=se(1.9,2.6,r),i[S.AR+1]=.2,i[S.AR+3]=se(1.7,1,r),i[S.AL]=.5,i[S.AL+3]=1.4,i[S.AL+1]=.3,i[S.cyaw]=-.25,i[S.hpitch]=-.15,i[S.croll]=.08*Ei(s*5)}else e==="sad"&&(bn(i,t),i[S.cpitch]=.22,i[S.hpitch]=.55,i[S.AL]=i[S.AR]=.5,i[S.AL+1]=i[S.AR+1]=.62,i[S.AL+3]=i[S.AR+3]=1.75,i[S.AL+2]=i[S.AR+2]=.9);return i}var Pn=208;function cg(i,e){let t=new Es,n=new Hn(16,1,.1,20),s=new Map,r=[],a=document.createElement("canvas"),o=(a.width=a.height=Pn,a.getContext("2d")),c=new Ps("#fff3e0",3.3),l=new Ps("#9fdcff",2.2),h=tn();c.position.set(1.6,2.8,4),l.position.set(-2.5,2.5,-2.5),t.add(c,l,new Cr("#ffffff","#8fa0d8",1.1));let A=u=>{let d=o.createRadialGradient(Pn/2,Pn*.42,8,Pn/2,Pn*.5,Pn*.78);d.addColorStop(0,"#ffffff"),d.addColorStop(.28,u[0]),d.addColorStop(1,u[1]),o.fillStyle=d,o.fillRect(0,0,Pn,Pn)};function f({look:u,full:d,bg:m}){t.environment=e();let g=new To(u),p=i.getPixelRatio(),y=i.domElement;bn(h,.3,1,.1),d&&(h[S.AL+1]=h[S.AR+1]=.2),g.set(h,0,0,-.42),g.mat.userData.u.smile.value=.75,g.mat.userData.u.brow.value=.08,t.add(g.group),g.group.updateMatrixWorld(!0);let v=d?.93:1.36,x=d?1.16:.5;n.fov=2*Math.atan(x/2/5)*180/Math.PI,n.position.set(0,v+.12,5),n.lookAt(0,v,0),n.updateProjectionMatrix(),A(m||["#5b8cf0","#1b2f73"]);let w=i.getClearAlpha(),M=i.getClearColor(new Fe),b=i.shadowMap.enabled;return i.setRenderTarget(null),i.setViewport(0,0,Pn/p,Pn/p),i.setScissor(0,0,Pn/p,Pn/p),i.setScissorTest(!0),i.setClearColor(0,0),i.clear(),i.render(t,n),o.drawImage(y,0,y.height-Pn,Pn,Pn,0,0,Pn,Pn),i.setScissorTest(!1),i.setViewport(0,0,y.width/p,y.height/p),i.setClearColor(M,w),g.group.removeFromParent(),g.mat.userData.u.kit.value?.dispose(),g.mat.dispose(),g.skel.dispose(),a.toDataURL("image/webp",.86)}return{img(u,d,m={}){u=String(u).replace(/[^\w]/g,"_");let g=s.get(u);return!g&&!r.some(p=>p.key===u)&&r.push({key:u,look:d,...m}),`<img class="pic ${m.cls||""}" data-face="${u}" alt="" ${g?`src="${g}"`:""}>`},step(){let u=r.shift();if(!u||i.domElement.height<Pn||i.domElement.width<Pn)return;let d="";try{d=f(u)}catch(m){console.error(m)}s.set(u.key,d);for(let m of document.querySelectorAll(`img[data-face="${u.key}"]`))m.src=d}}}var{sin:Wn,cos:qi,abs:ut,min:Ft,max:We,hypot:De,atan2:is,PI:Jl,sign:An,sqrt:y2,exp:fa}=Math,xe=8,G=14;var Xe=2.05,nt=2,Yt=4;var ae=.115,Bn=9.8,Fs=1.05,hg=.05,mi=1.15,fg=(i,e)=>{let t=Math.abs(e);return t<14?i:-Math.sign(e)*(t<112?Math.min(1.81,.45+(t-14)/33):Math.min(2.7,1.81+(t-112)/30))},Po=[{id:"rookies",name:"Park Rookies",stars:1,sp:.78,think:.85,tackle:.18,aim:.22,gk:.4,press:.5},{id:"alley",name:"Alley Cats",stars:2,sp:.85,think:.66,tackle:.28,aim:.34,gk:.55,press:.65},{id:"night",name:"Night Owls",stars:3,sp:.91,think:.54,tackle:.4,aim:.46,gk:.68,press:.8},{id:"volt",name:"Volt Squad",stars:4,sp:.96,think:.44,tackle:.52,aim:.58,gk:.8,press:.92},{id:"legends",name:"Street Legends",stars:5,sp:.99,think:.38,tackle:.56,aim:.64,gk:.86,press:1}],Kl=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],Ag={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},w2=[[0,-3.2],[3.6,2.6],[-3.6,2.6]];var _2={shot:0,dribble:0,pass:0,speed:0},TA=class{constructor(e,t=Math.random,n=1,s=null){this.rand=t;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},a=We(0,(r.shot+r.dribble+r.pass+r.speed)/4),o=Kl[n]||Kl[1],c={...e};this.level=n,c.sp*=o.sp*(1+.05*a),c.think*=o.think*(1-.12*a);for(let l of["tackle","aim","gk","press"])c[l]=Ft(.97,c[l]*o[l]);c.cut=o.cut,this.ai=[{...Ag,sp:Ag.sp*o.mate,cut:.6},c],this.score=[0,0],this.clock=this.mins||120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let l=0;l<2;l++)for(let h=0;h<Yt;h++)this.p.push({id:l*Yt+h,team:l,i:h,gk:h===Yt-1,x:0,z:0,vx:0,vz:0,yaw:l?Jl:0,ph:Math.random(),act:null,at:0,cool:0,think:t(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:ae,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(e,t={}){this.events.push({type:e,...t})}kickoff(e){let t=e?-1:1;this.phase="ready",this.pt=0,this.kick=e;for(let r of this.p){let a=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-a*(G-.8)):(r.x=a*w2[r.i][0]*(r.team===e?1:.55),r.z=r.i?-a*(r.team===e?.9:3.4):-a*(r.team===e?5:7)),r.yaw=r.team?Jl:0}let n=this.p[e*Yt+1];n.x=0,n.z=-t*.5;let s=this.ball;Object.assign(s,{mine:null,x:0,y:ae,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=e?this.nearest(0,0,0).id:1}nearest(e,t,n,s){let r=null,a=1e9;for(let o of this.p)if(o.team===e&&!o.gk&&o!==s){let c=De(o.x-t,o.z-n);c<a&&(a=c,r=o)}return r}fwd(e){return[Wn(e.yaw),qi(e.yaw)]}might(e){return e.team?_2:e.pw||this.pw}mine(e){return e.team===0&&e.id===this.ctl}busy(e){return e.act&&["strike","slide","dive","stumble","throw","hold"].includes(e.act.type)}aimAt(e,t,n,s){let r=e.team?-G:G,a=t-e.x,o=r-e.z,c=De(a,o);return{style:n>1.15&&s<.55&&c>3.5?"chip":ut(t)>.75&&s<.86?"curl":"laces",d:c}}shoot(e,t,n,s){if(this.ball.owner!==e||this.busy(e))return!1;let{style:r,d:a}=this.aimAt(e,t,n,s),o=e.team?-G:G,c=is(t-e.x,o-e.z),l=An(t-e.x)*(e.team?-1:1)||1,h=r==="curl"?-l:(ut(nn(e.yaw,c))>.5?-An(nn(e.yaw,c)):-1)||-1,A=c-h*(r==="curl"?.3:.16);return e.act={type:"strike",style:r,foot:h,pow:s,t:0,shot:{tx:t,ty:n,yaw:c,style:r,pow:s},face:A,hit:!1,h:Un(n/2),goal:o},this.stats.shots+=e.team?0:1,this.say("windup",{p:e.id}),!0}path(e,t,n,s,r=22){let{style:a}=this.aimAt(e,t,n,s),o=this.ball,c=e.team?-G:G,l=c-o.z,h=t-o.x,A=De(h,l),f=An(t-e.x)||1,u=this.might(e).shot,d=(1+.18*u)*(a==="chip"?se(8.5,11,s):a==="curl"?se(12,16.5,s):se(14,22,s)),m=A/d,g=a==="curl"?f*se(5,8.5,s)*(1+.35*u)*Ft(1,A/7):0,p=[];for(let y=0;y<=r;y++){let v=m*y/r;p.push([o.x+(h/m-g*m/2)*v+g*v*v/2,We(ae*.7,ae+((n-ae)/m+Bn*m/2)*v-Bn*v*v/2),o.z+l/m*v])}return{style:a,pts:p,foot:a==="curl"?-f:0}}pick(e,t,n){let s=null,r=-1e9,a=De(t,n)>.25,o=a?is(t,n):e.yaw;for(let c of this.p)if(c.team===e.team&&c!==e&&!c.gk){let l=c.x-e.x,h=c.z-e.z,A=De(l,h),u=-ut(nn(o,is(l,h)))*(a?3:1.8)-ut(A-6)*.05;for(let d of this.p)d.team!==e.team&&!d.gk&&this.lane(e,c,d)<.7&&(u-=.35);u>r&&(r=u,s=c)}return s}pass(e,t,n){if(this.ball.owner!==e||this.busy(e))return!1;let s=this.pick(e,t,n);return s?this.passTo(e,s):!1}meet(e,t,n,s){let r=n.x,a=n.z,o=9,c=.5;for(let l=0;l<4;l++){let h=De(r-e,a-t);if(s)c=We(.55,h/10.5),o=h/c;else{let f=se(5.2,7,Un(h/12));o=y2(f*f+4*h),c=(o-f)/2+.02}let A=Ft(.7,c)*.75;r=We(-xe+.7,Ft(xe-.7,n.x+n.vx*A)),a=We(-G+.9,Ft(G-.9,n.z+n.vz*A))}return{x:r,z:a,v:o,T:c}}lane(e,t,n){let s=t.x-e.x,r=t.z-e.z,a=s*s+r*r||1,o=Un(((n.x-e.x)*s+(n.z-e.z)*r)/a);return De(n.x-e.x-s*o,n.z-e.z-r*o)}passTo(e,t){let{x:n,z:s}=this.meet(e.x,e.z,t),r=De(n-e.x,s-e.z),a=is(n-e.x,s-e.z),o=9;for(let h of this.p)h.team!==e.team&&(o=Ft(o,this.lane(e,{x:n,z:s},h)));let c=nn(e.yaw,a),l=c>0?-1:1;return e.act={type:"strike",style:"pass",foot:l,pow:.4,t:0,pass:{q:t,x:n,z:s,loft:o<.95&&r>3},face:a-l*.35,hit:!1,h:0},e.team||this.stats.passes++,!0}fool(e,t){e&&!e.gk&&this.rand()<t&&(e.cool=We(e.cool,.55+.35*t),e.slow=.45+.3*t)}trick(e){return e.trick||e.pw||{}}energy(e,t,n){e.en===void 0&&(e.en=1);let s=We(0,this.might(e).speed),r=De(e.mx||0,e.mz||0)>.3,a=t&&r&&!e.tired&&!this.busy(e)&&!(e.act&&e.act.type==="stumble");return e.sprint=a,a?(e.en-=n/(3.6+2.2*s),e.en<=0&&(e.en=0,e.tired=!0,e.sprint=!1)):(e.en=Ft(1,e.en+n/(7-2.5*Ft(1,s))),e.en>.28&&(e.tired=!1)),a?this.ball.owner===e?1.24:1.32:1}past(e,t,n,s){let r=this.ball,a=t.x-e.x,o=t.z-e.z,c=De(a,o)||1,l=c+(n==="rain"?2.5:2),h=e.x+a/c*l,A=e.z+o/c*l;if(ut(h)>xe-.7||ut(A)>G-1.2)return!1;let f=this.rand()<(n==="rain"?.5:.54)+.46*s;return e.act={type:n,t:0,len:.46,C:.14,hit:!1,to:[h,A],o:t,ok:f,side:this.rand()<.5?1:-1},e.yaw+=nn(e.yaw,is(a,o))*.8,!0}release(e,t){let n=this.ball,s=t.type==="rain"?.98:.42,r=t.to[0]-n.x,a=t.to[1]-n.z;if(n.owner=null,n.last=e,n.target=e,n.passT=0,n.shot=null,n.curl=0,n.free=t.type==="rain"?.42:.2,n.vx=r/s*.94,n.vz=a/s*.94,n.vy=t.type==="rain"?(ae-n.y)/s+Bn*s/2:0,n.mine=t.ok?e:null,n.mineT=t.type==="rain"?1.3:.8,t.ok)e.burst=We(e.burst||0,1+.3*(this.trick(e).mv||0));else{let o=t.type==="rain"?.45:.4;n.vx*=o,n.vz*=o,n.vy*=.55,n.target=null,n.free=.05,e.cool=.35}t.ok&&(t.o.cool=We(t.o.cool,.75),this.busy(t.o)||(t.o.act={type:"stumble",t:0,len:.55}),this.say("beat",{p:e.id,kind:t.type}))}skill(e){if(this.ball.owner!==e||this.busy(e)||e.skillCool>0)return!1;let t=this.trick(e),n=t.move,s=t.mv||0,r=null,a=1e9;for(let u of this.p)if(u.team!==e.team){let d=De(u.x-e.x,u.z-e.z);d<a&&(a=d,r=u)}let[o,c]=this.fwd(e),l=r&&An((r.x-e.x)*c-(r.z-e.z)*o)||1,h=r&&((r.x-e.x)*o+(r.z-e.z)*c)/(a||1);if((n==="meg"||n==="rain")&&r&&!r.gk&&a>.55&&a<(n==="rain"?3:2.6)&&h>.55&&this.past(e,r,n,s))return e.safe=.35,e.skillCool=3-1.3*s,e.team||this.stats.skills++,this.say("skill",{p:e.id,kind:n}),!0;if(n==="drag")return this.fool(r,.25+.72*s),e.act={type:"drag",t:0,side:r?-l:1,yaw0:e.yaw,len:.5},e.safe=.65+.6*s,e.skillCool=1.9-.9*s,e.burst=1+.35*s,e.team||this.stats.skills++,this.say("skill",{p:e.id,kind:n}),!0;this.fool(r,.15+.8*s);let A=n==="step"?!1:n==="spin"?!0:De(e.vx,e.vz)>2.2&&this.rand()<.55;e.act={type:A?"spin":"step",t:0,side:-l,yaw0:e.yaw,len:A?.52:.42};let f=(this.mine(e)?this.might(e).dribble:0)+.35*s;return e.safe=.6+.5*f,e.skillCool=We(.6,1.85-.7*f-.45*s),e.burst=.95+.35*f,e.team||this.stats.skills++,this.say("skill",{p:e.id,kind:e.act.type}),!0}tackle(e,t){if(this.ball.owner===e||this.busy(e)||e.cool>0)return!1;let n=this.ball,s=De(n.x-e.x,n.z-e.z),r=is(n.x-e.x,n.z-e.z);if(e.yaw+=nn(e.yaw,r)*.8,s>1.25||t){e.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let a=7.2;e.vx=Wn(r)*a,e.vz=qi(r)*a,e.cool=1.15,this.say("slide",{p:e.id})}else e.act={type:"poke",t:0,foot:-1,len:.42,done:!1},e.cool=.55;return!0}switchTo(){let e=this.ball,t=this.p[this.ctl],n=this.nearest(0,e.x+e.vx*.25,e.z+e.vz*.25,t);n&&(this.ctl=n.id)}step(e,t){this.t+=e;let n=this.ball;if(this.phase==="ready")this.pt+=e,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=We(0,this.clock-e),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=e;let s=this.phase==="play";for(let r of this.p)r.cool=We(0,r.cool-e),r.safe=We(0,(r.safe||0)-e),r.skillCool=We(0,(r.skillCool||0)-e),r.burst=We(0,(r.burst||0)-e),r.slow&&(r.slow=We(0,r.slow-e)),r.act&&(r.act.t+=e,this.action(r,e));if(s){this.user(t,e);for(let r of this.p)r.gk?this.keeper(r,e):(r.id!==this.ctl||t.auto)&&this.think(r,e)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,e);this.apart(),this.moveBall(e),s&&this.contest(e)}finish(){this.phase="end",this.pt=0;let e=this.score[0]>this.score[1];this.say("end",{win:e});for(let t of this.p)t.act={type:"cheer",kind:t.team===0===e?t.i===1?"pump":"jump":"sad",t:0},t.vx=t.vz=0}user(e,t){let n=this.p[this.ctl],s=this.ball;if(!e.auto){let r=s.owner===n;n.mx=e.mx,n.mz=e.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(e.aim?.55:1);{let a=this.energy(n,!!e.run&&!e.aim,t);n.top*=n.burst>0?We(1,a/1.12):a}if(s.target===n&&!s.owner){let a=De(s.vx,s.vz)||1,o=s.vx/a,c=s.vz/a,l=We(.2,(n.x-s.x)*o+(n.z-s.z)*c),h=s.x+o*l-n.x,A=s.z+c*l-n.z,f=De(h,A),u=Ft(1,f/.5),d=h/(f||1)*u,m=A/(f||1)*u;(l<2.2||f<.35)&&(d+=e.mx*.35,m+=e.mz*.35),n.mx=d,n.mz=m;return}if(!r&&De(e.mx,e.mz)<.15&&!s.owner&&De(s.x-n.x,s.z-n.z)<5){let o=s.x+s.vx*.35,c=s.z+s.vz*.35,l=De(o-n.x,c-n.z);l>.25&&(n.mx=(o-n.x)/l,n.mz=(c-n.z)/l)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),a=this.p[this.ctl];this.swap=(this.swap||0)-t,r&&r!==a&&this.swap<0&&De(a.x-s.x,a.z-s.z)>De(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(e,t){let n=this.ai[e.team],s=this.ball,r=e.team?-1:1,a=s.owner,o=a&&a.team===e.team;e.think-=t,e.top=5.2*n.sp*(e.burst>0?1.2:1),e.en!==void 0&&this.energy(e,!1,t),e.team&&a&&a.sprint&&De(a.x-e.x,a.z-e.z)<6&&(e.top*=[1.04,1.12,1.19][this.level]??1.1);let c=(g,p,y=1,v=.25)=>{let x=g-e.x,w=p-e.z,M=De(x,w);if(M<v){e.mx=e.mz=0;return}let b=Ft(1,M/.9)*y;e.mx=x/M*b,e.mz=w/M*b};if(a===e){let g=r*G,p=De(e.x,g-e.z),y=null,v=9;for(let E of this.p)if(E.team!==e.team&&!E.gk){let D=De(E.x-e.x,E.z-e.z);(E.z-e.z)*r>-.6&&D<v&&(v=D,y=E)}let x=(e.x>0?1:-1)*Ft(1.6,ut(e.x)*.6)-e.x*.4,w=-e.x*.35+(e.i===1?.8:-.8)*r*.6,M=r*3;if(y&&v<2.6){let E=An(e.x-y.x)||(this.rand()<.5?1:-1),D=E>0?xe-e.x:xe+e.x;w+=(D<1.2?-E:E)*3.4*(2.8-v)/2}let b=De(w,M);if(e.mx=w/b,e.mz=M/b,e.top*=.9,e.think<0){e.think=n.think*(.6+this.rand()*.8);let E=y&&v<1.3,D=this.rand();if(p<8.6&&(D<.35+.4*(1-p/8.6)||p<4.2)){let B=this.p[(1-e.team)*Yt+Yt-1],P=An(-B.x||this.rand()-.5)||1,F=this.rand()<n.aim,N=F?P*se(.9,1.72,this.rand()):(this.rand()-.5)*4.9,R=F?se(.25,1.55,this.rand()):se(.2,2.7,this.rand());this.shoot(e,N,R,se(.5,.95,this.rand()));return}if(E&&D<.3+.3*n.press){if(this.rand()<.45&&this.skill(e)||this.pass(e,e.mx,e.mz))return}else if((D<.14||e.z*r>G-3&&ut(e.x)>4)&&this.pass(e,-e.x*.3,r))return}return}if(o||!a&&s.target&&s.target.team===e.team&&s.target!==e){let g=a||s.target,p=e.i,v=(e.i===0||e.i===3?0:(e.i===1?1:-1)*r)*3.9*xe/8+Wn(this.t*.7+e.id)*.8,x=g.z+r*(e.i===0?-3.6*G/14:e.i===3?-.6:2.9*G/14+Wn(this.t*.5+e.id*2)*1.1);x=We(-G+2,Ft(G-2.6,x)),e.i===0&&g.i!==0&&g.z*r<-4&&(v=-An(g.x)*3),De(v-g.x,x-g.z)<2.6&&(v+=An(v-g.x||1)*2.4);for(let w of this.p)w.team!==e.team&&this.lane(g,{x:v,z:x},w)<.7&&(v+=(v>w.x?1:-1)*1.1);c(We(-xe+1,Ft(xe-1,v)),x,.9);return}if(!a){let g=this.nearest(e.team,s.x,s.z),p=Ft(.8,De(s.x-e.x,s.z-e.z)/7);if(s.target===e){let y=De(s.vx,s.vz)||1,v=We(.2,((e.x-s.x)*s.vx+(e.z-s.z)*s.vz)/y);c(s.x+s.vx/y*v,s.z+s.vz/y*v,1,.12);return}if(g===e||e.team===0&&g.id===this.ctl&&this.nearest(0,s.x,s.z,g)===e&&!1){c(s.x+s.vx*p,s.z+s.vz*p,1,.1);return}}let l=a||s,h=this.nearest(e.team,l.x,l.z),A=e.team===1?h===e:h===e&&h.id!==this.ctl,f=-r*G;if(A){let g=De(l.x-e.x,l.z-e.z),p=.45+Ft(.8,g*.12);c(l.x+(a?a.vx*.22:0),l.z+(a?a.vz*.22:0)-r*(g>1.6?p:0),se(.72,1,n.press),.3),a&&g<1.35&&e.think<0&&(e.think=n.think*(1+this.rand()),this.rand()<n.tackle*(a&&this.mine(a)?1-.4*this.might(a).dribble:1)&&this.tackle(e,g>1.05&&this.rand()<.35));return}let u=this.p.filter(g=>g.team!==e.team&&!g.gk&&g!==a),d=u[e.i%We(1,u.length)]||l,m=e.i===0?.42:.3;c(se(d.x,0,m),se(d.z,f,m*.8),.88,.35)}keeper(e,t){let n=this.ball,s=e.team?-1:1,r=-s*G,a=this.ai[e.team];if(e.top=3.4,e.act){e.act.type==="hold"&&(e.mx=e.mz=0);return}let o=(n.z-r)*s,c=De(n.x,n.z-r),l=se(.55,1.7,Un(1-c/12));n.owner&&n.owner.team!==e.team&&c<4.4&&(l=2);let h=We(-Xe+.35,Ft(Xe-.35,n.x*l/We(1.2,o)*1.05)),A=r+s*l,f=h-e.x,u=A-e.z,d=De(f,u);if(e.mx=d>.06?f/We(d,.35):0,e.mz=d>.06?u/We(d,.35):0,e.face=is(n.x-e.x,n.z-e.z),!n.owner&&!n.shot&&!n.mine&&De(n.x-e.x,n.z-e.z)<2.4&&ut(n.x)<Xe+1.2&&o<2.6){let m=De(n.x-e.x,n.z-e.z)||1;e.top=4.6,e.mx=(n.x-e.x)/m,e.mz=(n.z-e.z)/m,m<.7&&n.y<1.3&&this.catchBall(e)}n.owner&&n.owner.team!==e.team&&!this.busy(n.owner)&&De(n.x-e.x,n.z-e.z)<.75&&e.cool<=0&&(e.cool=1,this.rand()<a.gk*.55&&!(n.owner.safe>0)&&this.catchBall(e))}catchBall(e){let t=this.ball;t.owner=e,t.shot=null,t.target=null,t.vx=t.vy=t.vz=0,e.act={type:"hold",t:0,len:.9},this.say("catch",{p:e.id})}action(e,t){let n=e.act,s=this.ball;if(n.type==="strike"){let r=ns[n.style],a=Aa[n.style];if(e.yaw+=nn(e.yaw,n.face)*(1-fa(-t*(n.t<r?17:2))),!n.hit&&s.owner!==e){e.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(e,n)),n.t>=a&&(e.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&De(s.x-e.x-Wn(e.yaw)*.25,s.z-e.z-qi(e.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let a=s.owner;if(!a||a.team!==e.team&&!(a.safe>0)){n.done=!0,a&&(a.cool=.7,a.act=a.act&&a.act.type==="strike"&&a.act.hit?a.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=e,s.target=null,s.shot=null;let o=n.type==="slide"?5.2:2.6;s.vx=Wn(e.yaw)*o+e.vx*.25,s.vz=qi(e.yaw)*o+e.vz*.25,s.vy=.5,!e.team&&a&&this.stats.steals++,this.say("tackle",{p:e.id,won:!!a})}}n.t>=n.len&&(e.act=null)}else if(n.type==="meg"||n.type==="rain"){if(!n.hit&&s.owner!==e){e.act=null;return}!n.hit&&n.t>=n.C&&(n.hit=!0,this.release(e,n)),n.t>=n.len&&(e.act=null)}else if(n.type==="spin"||n.type==="step"||n.type==="drag")(n.t>=n.len||s.owner!==e)&&(e.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=e.team?-1:1,a=null,o=-9;for(let c of this.p)if(c.team===e.team&&!c.gk){let l=9;for(let h of this.p)h.team!==e.team&&(l=Ft(l,De(h.x-c.x,h.z-c.z)));l-=ut(De(c.x-e.x,c.z-e.z)-7)*.2,l>o&&(o=l,a=c)}e.act={type:"throw",t:0,len:.5,q:a},e.face=is(a.x-e.x,a.z-e.z)}}else if(n.type==="throw"){if(e.yaw+=nn(e.yaw,e.face)*(1-fa(-t*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,a=De(r.x-e.x,r.z-e.z),o=We(.45,a/11.5);s.owner=null,s.free=.05,s.last=e,e.cool=.8,s.target=r,s.passT=0;for(let c of this.p)c.reads=this.rand()<this.ai[c.team].cut;s.x=e.x+Wn(e.yaw)*.4,s.z=e.z+qi(e.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*o*.7-s.x)/o,s.vz=(r.z+r.vz*o*.7-s.z)/o,s.vy=(.2-s.y)/o+Bn*o/2,s.curl=0,this.say("throw")}n.t>=n.len&&(e.act=null)}else n.type==="dive"?n.t>=1.75?e.act=null:n.move&&n.t>.1&&n.t<.62&&(e.x+=n.mx*t):n.type==="stumble"&&n.t>=n.len&&(e.act=null)}spot(e,t){let n=t.foot,s=n*(t.style==="pass"?.13:.1),r=We(0,ns[t.style]-t.t),a=(t.style==="pass"?.4:.38)+Ft(.5,r*se(t.style==="pass"?2.6:1.9,Ft(4,e.v||0),.35)),o=qi(e.yaw),c=Wn(e.yaw);return[e.x+s*o+a*c,e.z-s*c+a*o]}strikeBall(e,t){let n=this.ball;if(n.owner=null,n.last=e,e.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,t.pass){let u=t.pass,d=this.meet(n.x,n.z,u.q,u.loft),m=d.x-n.x,g=d.z-n.z,p=De(m,g)||1;n.target=u.q,n.passT=0;let y=1-.6*this.might(e).pass;for(let v of this.p)v.reads=this.rand()<this.ai[v.team].cut*(v.team?y:1);u.q.cool=0,n.vx=m/p*d.v,n.vz=g/p*d.v,n.vy=u.loft?Bn*d.T/2:0,n.y=ae,this.say("pass",{p:e.id});return}let s=t.shot,r=t.goal,a=r-n.z,o=s.tx-n.x,c=De(o,a),l=s.style==="chip"?se(8.5,11,s.pow):s.style==="curl"?se(12,16.5,s.pow):se(14,22,s.pow),h=this.might(e).shot,A=c/(l*(1+.18*h));n.y=ae,n.vz=a/A;let f=s.style==="curl"?-t.foot*(e.team?-1:1)*se(5,8.5,s.pow)*(1+.35*h)*Ft(1,c/7):0;n.curl=f,n.vx=o/A-f*A/2,n.vy=(s.ty-n.y)/A+Bn*A/2,n.shot={by:e.id,team:e.team,tx:s.tx,ty:s.ty,T:A,t:0,goal:r,style:s.style},this.say("shot",{p:e.id,style:s.style,pow:s.pow,kmh:Math.round(l*(1+.18*h)*4.2)}),this.plan(n.shot,c)}plan(e,t){let n=this.p[(1-e.team)*Yt+Yt-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=ut(e.tx)<Xe&&e.ty<nt,a=e.T*(1-ut(n.z-e.goal)/We(1,t)*1),c=e.tx*.9-n.x,l=We(0,ut(c)-.35),h=se(.2,.09,s.gk),A=h+.06+l/se(4.4,7.4,s.gk)+(e.ty>1.45?.08:0),f=r?Re(-.17,.09,a-A)*se(.62,.98,s.gk):0;e.team===0&&this.score[0]<this.score[1]&&(f*=.85);let u=this.might(this.p[e.by]).shot;f*=1-.3*u,r&&(f=We(f,(1-Re(.15,1,l))*se(.6,.92,s.gk)*(1-.18*u))),e.saved=this.rand()<f;let d=We(-1,Ft(1,c/1.5))*(n.team?-1:1),m=We(.02,a-Ad);e.keeper=n,e.when=a,e.dive={at:e.saved?m:We(m,h*.8),dir:ut(d)<.28?0:d,high:Un((e.ty-.35)/1.4),mx:We(0,ut(c)-1.15)*An(c)/.5*(e.saved?1:.55)}}reach(e,t){let n=this.ball,s=t.goal>0?-1:1,r=De(n.vx,n.vz)||1,a=We(.14,t.when-t.t-.28/r),o=n.x+n.vx*a+.5*n.curl*a*a,c=We(ae,n.y+n.vy*a-Bn/2*a*a),l=o-e.x,h=o,A=Ft(nt-.1,c);return t.saved||(ut(l)>.85?h=e.x+An(l)*We(.75,ut(l)*.8-.12):A=A>1?A-.45:A+.4),{D:We(.24,a),G:[h,A,e.z+s*.28],x0:e.x,z0:e.z,saved:t.saved}}move(e,t){let n=e.act,s=e.mx||0,r=e.mz||0,a=(e.top||5)*(e.slow>0?.45:1),o=De(s,r);o>1&&(s/=o,r/=o);let c=13;if(n){if(n.type==="strike"){let v=ns[n.style],x=n.style==="pass"?2.6:n.t<v?1.9:.9,w=[Wn(n.face),qi(n.face)];s=w[0],r=w[1],a=x,c=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))a=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))a=0,c=16;else if(n.type==="slide"){let v=fa(-t*2.6);e.vx*=v,e.vz*=v,c=0}else if(n.type==="poke")a*=.8;else if(n.type==="drag"){let v=n.yaw0+n.side*2.35*Re(.3,.85,n.t/n.len),x=n.t/n.len;a=x<.35?.4:4.6,c=x<.35?30:22,s=Wn(v),r=qi(v),e.yaw=v}else if((n.type==="meg"||n.type==="rain")&&n.o){let v=n.side*.9,x=n.to[0]-e.x,w=n.to[1]-e.z,M=De(x,w)||1,b=De(n.o.x-e.x,n.o.z-e.z)<1.5?1:0;s=x/M+w/M*v*b,r=w/M-x/M*v*b;let E=De(s,r)||1;s/=E,r/=E,a=5.6}else if(n.type==="spin"||n.type==="step"){a=n.type==="spin"?4.4:4;let v=qi(e.yaw0||n.yaw0),x=Wn(n.yaw0);o<.2&&(s=x,r=v),s+=v*n.side*.55,r-=x*n.side*.55;let w=De(s,r);s/=w,r/=w}}let l=s*a,h=r*a,A=l-e.vx,f=h-e.vz,u=De(A,f),d=c*t,m=e.vx,g=e.vz;u>d&&u>0?(e.vx+=A/u*d,e.vz+=f/u*d):c&&(e.vx=l,e.vz=h),e.x+=e.vx*t,e.z+=e.vz*t;let p=.32;if(e.gk&&(e.x=We(-3.2,Ft(3.2,e.x))),ut(e.x)>xe-p&&(e.x=An(e.x)*(xe-p),e.vx*=.2),ut(e.z)>G-p&&(e.z=An(e.z)*(G-p),e.vz*=.2),e.v=De(e.vx,e.vz),!n||n.type==="poke"||n.type==="stumble"||n.type==="meg"||n.type==="rain"){let v=e.yaw;e.gk?v=e.face??e.yaw:e.v>.5?v=is(e.vx,e.vz):this.ball.owner!==e&&(v=is(this.ball.x-e.x,this.ball.z-e.z));let x=nn(e.yaw,v);e.yaw+=x*(1-fa(-t*11))}else n.type==="spin"&&(e.yaw=n.yaw0+n.side*2*Jl*Re(0,1,n.t/n.len));let y=((e.vx-m)*qi(e.yaw)-(e.vz-g)*Wn(e.yaw))/We(t,.001);e.lean=se(e.lean,We(-1,Ft(1,y/13)),1-fa(-t*8))}apart(){let e=this.p;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let s=e[t],r=e[n],a=r.x-s.x,o=r.z-s.z,c=De(a,o)||.01,l=.58-c;if(l>0){let h=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=a/c*l*h,s.z-=o/c*l*h,r.x+=a/c*l*(1-h),r.z+=o/c*l*(1-h)}}}moveBall(e){let t=this.ball,n=t.owner;if(t.free=We(0,t.free-e),t.px=t.x,t.py=t.y,t.pz=t.z,n){let o,c,l=ae,h=n.act,[A,f]=this.fwd(n);if(h&&(h.type==="hold"||h.type==="throw")){if(o=n.x+A*.33,c=n.z+f*.33,l=1.02,h.type==="throw"){let y=h.t/.3;o=n.x+A*se(.3,-.05,y)+-qi(n.yaw)*.25*y,c=n.z+f*se(.3,-.05,y)+Wn(n.yaw)*.25*y,l=se(1.02,1.75,y)}}else if(h&&h.type==="strike")[o,c]=this.spot(n,h);else{let y=Un(n.v/5),v=(n.ph*2+.15)%1,x=.4+.1*y+.3*y*Wn(Jl*v)+(n.sprint?.16+.16*Wn(Jl*v):0),w=-.09;o=n.x+A*x+qi(n.yaw)*w,c=n.z+f*x-Wn(n.yaw)*w,h&&h.type==="spin"&&(o=n.x+A*.36,c=n.z+f*.36),h&&h.type==="step"&&(o=n.x+A*.38,c=n.z+f*.38)}let u=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(h&&h.type==="strike")&&c*u>G-ae*.5&&ut(t.x)<Xe-.2&&t.z*u>G-.6){t.owner=null,t.last=n,t.free=.5,t.shot=null,t.target=null,t.curl=0,t.y=ae,t.vx=(o-t.x)*2,t.vy=0,t.vz=u*5.5,this.say("pass",{p:n.id});return}let d=1-fa(-e*(h&&h.type==="strike"?34:19)),m=se(t.x,o,d),g=se(t.z,c,d),p=se(t.y,l,d);t.vx=(m-t.x)/e,t.vz=(g-t.z)/e,t.vy=0,t.x=We(-xe+ae,Ft(xe-ae,m)),t.z=We(-G+ae,Ft(G-ae,g)),t.y=p;return}if(t.target){t.passT=(t.passT||0)+e;let o=this.home??2.6,c=t.target,l=De(t.vx,t.vz),h=c.x+c.vx*.12-t.x,A=c.z+c.vz*.12-t.z,f=De(h,A);if(t.passT>2.2||l<.6)t.target=null;else if(l>1&&f>.3){let u=is(t.vx,t.vz),d=We(-o*e,Ft(o*e,nn(u,is(h,A))));t.vx=Wn(u+d)*l,t.vz=qi(u+d)*l}}let s=We(1,Math.ceil(De(t.vx,t.vy,t.vz)*e/.07)),r=e/s;for(let o=0;o<s;o++)this.sub(r);let a=t.shot;if(a){a.t+=e;let o=a.keeper;if(o&&!a.dove&&a.t>=a.dive.at&&(a.dove=!0,o.act={type:"dive",t:0,dir:a.dive.dir,high:a.dive.high,mx:a.dive.mx,move:!0,...this.reach(o,a)},o.vx=o.vz=0,this.say("dive")),o&&a.saved&&!a.met&&a.t>=a.when-.01){a.met=!0;let c=De(t.vx,t.vz)<13.5&&this.rand()<.6;this.say("save",{p:o.id,soft:c});let l=a.goal;c&&ut(a.dive.dir)<.5?this.catchBall(o):(t.last=o,t.vx=(An(t.x-o.x||a.tx)||1)*se(2,4.5,this.rand()),t.vz=-An(l)*se(3,6,this.rand()),t.vy=se(1.5,3.4,this.rand()),t.curl=0),t.shot=null,t.free=.12}else a.t>a.T+1.2&&(t.shot=null)}}sub(e){let t=this.ball;t.vy-=Bn*e,t.curl&&(t.vx+=t.curl*e);let n=t.z;if(t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.y<ae&&(t.y=ae,t.vy<-1.1?(this.say("bounce",{v:-t.vy}),t.vy*=-.6,t.vx*=.88,t.vz*=.88):t.vy=0,t.curl*=.4,t.landed=!0),t.y<=ae+.01){let s=De(t.vx,t.vz),r=We(0,s-2*e)/(s||1);t.vx*=r,t.vz*=r}if(this.inNet){let s=this.inNet*G;ut(t.z)>G+mi-ae&&(t.z=An(t.z)*(G+mi-ae),t.vz*=-.12,t.vx*=.5,t.vy*=.6),ut(t.x)>Xe-ae&&(t.x=An(t.x)*(Xe-ae),t.vx*=-.15),t.y>nt-.1&&(t.y=nt-.1,t.vy*=-.1),ut(t.z)<G+ae*1.5&&(t.z=this.inNet*(G+ae*1.5),t.vz*=-.2);let r=fa(-e*2.2);t.vx*=r,t.vz*=r;return}if(ut(t.x)>xe-ae){t.x=An(t.x)*(xe-ae);let s=t.y<Fs;t.vx*=-(s?.72:.35),t.vz*=s?.94:.7,t.curl=0,this.say(s?"wall":"fence",{v:De(t.vx,t.vz),x:t.x,y:t.y,z:t.z}),t.shot&&(t.shot=null)}if(t.mouth){let s=An(t.z);if(ut(t.z)<G-ae){t.mouth=!1;return}ut(t.x)>Xe-ae&&(t.x=An(t.x)*(Xe-ae),t.vx*=-.4),t.y>nt-ae&&(t.y=nt-ae,t.vy*=-.3),ut(t.z)>G+ae&&(t.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(t.z=s*(G-ae),t.vz*=-.5));return}if(ut(t.z)>G-ae){let s=An(t.z),r=ut(ut(t.x)-Xe)<ae+hg&&t.y<nt+ae,a=ut(t.y-nt)<ae+hg&&ut(t.x)<Xe;if(r||a){let c=De(t.vx,t.vy,t.vz);r?(t.vx=(ut(t.x)>Xe?1:-1)*An(t.x)*We(1.5,c*.4),t.vz=-s*ut(t.vz)*.6):(t.vy=(t.y>nt?1:-1)*We(1.5,c*.35),t.vz=-s*ut(t.vz)*.55),t.z=s*(G-ae),t.curl=0,t.shot=null,this.say("post",{v:c});return}if(ut(t.x)<Xe&&t.y<nt){t.mouth=!0;return}t.z=s*(G-ae);let o=t.y<Fs;t.vz*=-(o?.7:.35),t.vx*=o?.94:.7,t.curl=0,this.say(o?"wall":"fence",{v:De(t.vx,t.vz),x:t.x,y:t.y,z:t.z}),t.shot&&(this.say("miss",{team:t.shot.team}),t.shot=null)}}goal(e){let t=this.ball;this.score[e]++,this.inNet=e?-1:1,this.phase="goal",this.pt=0;let n=t.last;(!n||n.team!==e)&&(n=t.shot?this.p[t.shot.by]:this.nearest(e,t.x,t.z)),this.scorer=n;let s=t.shot;t.shot=null,this.say("goal",{team:e,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-e}celebrate(){for(let e of this.p)e.team===this.scorer.team?e.act={type:"cheer",kind:e===this.scorer?["slide","jump","pump"][this.score[e.team]%3]:"jump",t:0}:e.gk||(e.act={type:"cheer",kind:"sad",t:0}),e.vx=e.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(e){let t=this.ball;if(t.owner){let c=t.owner;if(!c.gk&&!(c.safe>0)&&!(c.act&&c.act.type==="strike")){for(let l of this.p)if(l.team!==c.team&&!l.gk&&!this.busy(l)&&l.cool<=0){let h=De(t.x-l.x,t.z-l.z),A=l.id===this.ctl;if(h<.55){if(l.near+=e*(A?2:this.ai[l.team].tackle*1.1),l.near>.42){l.near=0,c.cool=.55,c.act={type:"stumble",t:0,len:.6},t.owner=l,t.last=l,A&&this.stats.steals++,this.say("steal",{p:l.id});return}}else l.near=We(0,l.near-e)}}return}if(t.mine&&((t.mineT-=e)<0||t.owner)&&(t.mine=null),t.free>0||t.y>1.35)return;let n=De(t.vx,t.vz),s=null,r=.62;for(let c of this.p){if(c.gk||c.cool>0||this.busy(c)||t.mine&&t.mine!==c||t.shot&&t.shot.team===c.team||t.target&&t.target.team!==c.team&&!c.reads)continue;let l=De(t.x-c.x,t.z-c.z)-(t.target===c?.45:0);l<r&&(r=l,s=c)}if(!s)return;let a=s,o=De(t.vx-a.vx,t.vz-a.vz);if(t.shot||o>12.5&&t.target!==a){(a.blocked!==t.shot||!t.shot)&&(a.blocked=t.shot,a.cool=.25,this.rand()<.55&&(t.vx=t.vx*-.25+(this.rand()-.5)*3,t.vz*=-.3,t.vy=1.4,t.curl=0,t.shot=null,t.target=null,t.free=.1,this.say("block")));return}t.owner=a,t.last=a,t.target=null,t.curl=0,t.shot=null,this.say("trap",{p:a.id}),a.team===0?this.ctl=a.id:a.think=this.ai[1].think*(.5+this.rand())}};var{sin:gi,cos:bs,abs:it,min:Nn,max:ct,hypot:ke,atan2:Rn,PI:ug,sign:Ct,sqrt:M2,exp:Dr}=Math,xt=(i,e,t)=>ct(e,Nn(t,i)),S2=.3,EA=.32,CA=5.3,dg=1.5,pg=2.1,T2=1.28,E2=2.12,C2=1.02,PA=(i,e)=>{let t=Re(0,e*.6,i)*(1-Re(e*.62,e,i)),n=Re(e*.62,e,i),s=Re(e,e+.2,i);return[1.7-.05*t+.02*n-.62*s,.04-.2*t+.26*n+.1*s]},P2=1.15,BA=[7.4,5.8];var B2=3.6,bd=3.3,ua=[{line:0,x:.3},{line:2,x:0,run:0},{line:2,x:.86,run:1},{line:1,x:0},{line:2,x:-.86,run:1},{line:0,x:-.3},{line:0,x:.84},{line:0,x:-.84},{line:1,x:.48,run:2},{line:1,x:-.48,run:3}],xd=class extends TA{get cage(){return!1}constructor(...e){if(super(...e),!this.cage){let t=this.ai[1];t.sp*=1.025,t.think*=.88,t.aim=Nn(.97,t.aim*1.08)}this.home=.5,this.want=null,this.fid=0,this.aerial={headers:0,crosses:0,volleys:0,claims:0}}busy(e){return super.busy(e)||e.act&&(e.act.type==="header"||e.act.type==="claim"||e.act.type==="throwin"||e.act.type==="fall")}kickoff(e){if(super.kickoff(e),this.want=null,this.set=null,this.next=null,this.wall=null,!this.cage){for(let t of this.p)if(!t.gk&&!(t.team===e&&t.i===1)){let n=t.team?-1:1,s=ua[t.i],r=t.team===e;t.x=n*s.x*xe*(s.line===2?r?.72:.5:.7)+(t.i===1?n*1.2:0),t.z=-n*[G*.62,G*.32,r?1.2:4.2][s.line]-(t.i===3?n*1.6:0),r&&t.i===8&&(t.x=-n*2.6,t.z=-n*2.2)}}this.ball.air=!1;for(let t of this.p)t.go=null,t.run=0}might(e){return e.team&&e.pw?e.pw:super.might(e)}has(e,t){return!!e.pw&&(e.pw.power===t||!!e.pw.powers&&e.pw.powers.includes(t))}dir(e){return e.team?-1:1}toGoal(e){return ke(e.x,this.dir(e)*G-e.z)}wide(e,t=0){let n=this.dir(e),s=this.cage;return it(e.x)>xe*(s?.58:.46)&&e.z*n>G*(s?.4:.42)&&t*n>-.45}pick(e,t,n){let s=null,r=-1e9,a=ke(t,n)>.25,o=a?Rn(t,n):e.yaw,c=this.dir(e);for(let l of this.p)if(l.team===e.team&&l!==e&&!l.gk){let h=l.x-e.x,A=l.z-e.z,f=ke(h,A),d=-it(nn(o,Rn(h,A)))*(a?3.2:1.6)-it(f-7)*.04+(l.run>0?.35:0)+(a?0:A*c*.03);for(let m of this.p)m.team!==e.team&&!m.gk&&this.lane(e,l,m)<.7&&(d-=.3);d>r&&(r=d,s=l)}return s}meet(e,t,n,s){let r=ke(n.vx,n.vz),a=r>1.2?n.vx/r:0,o=r>1.2?n.vz/r:0,c=this.dir(n),l=o*c>.35,h=null,A=-1e9;for(let f=0;f<=(r>1.2?7:0);f+=.5){let u=n.x+a*f,d=n.z+o*f;if(f&&(it(u)>xe-.7||it(d)>G-1.6))break;let m=ke(u-e,d-t),g,p;if(s)p=ct(1.02,m/11.5),g=m/p;else{let x=se(7.2,10.2,Un(m/13));g=M2(x*x+4*m),p=(g-x)/2+.01}let y=f/(CA*.96),v=-it(y-p-(l?.12:0))*2.2+(l?f*.05:0);for(let x of this.p)if(x.team!==n.team){let w=ct(0,ke(x.x-u,x.z-d)-.5)/(x.gk?3.6:5)+.18;w<p+.05&&(v-=(p+.05-w)*1.5)}v>A&&(A=v,h={x:u,z:d,v:g,T:p})}return h}passTo(e,t,n="auto"){let s=this.meet(e.x,e.z,t,n==="high"),r=ke(s.x-e.x,s.z-e.z),a=Rn(s.x-e.x,s.z-e.z),o=9;for(let h of this.p)h.team!==e.team&&(o=Nn(o,this.lane(e,s,h)));let c=nn(e.yaw,a)>0?-1:1,l=n==="high"||n==="auto"&&o<.62&&r>4.5;return e.act={type:"strike",style:l?"chip":"pass",foot:c,pow:.4,t:0,pass:{q:t,x:s.x,z:s.z,loft:l},face:a-c*(l?.16:.35),hit:!1,h:0},e.team||this.stats.passes++,!0}pass(e,t,n,s){if(this.ball.owner!==e||this.busy(e))return!1;if(this.wide(e,n))return this.cross(e,s==="high");let r=this.pick(e,t,n);return r?this.passTo(e,r,s==="low"&&this.level===0?"auto":s):!1}spots(e,t){return[[e*1.3,t*(G-2.7)],[-e*1.7,t*(G-3.1)],[-e*.2,t*(G-6.2)],[e*.5,t*(G-4.4)]]}cross(e,t=!1){if(this.ball.owner!==e||this.busy(e))return!1;let n=this.dir(e),s=Ct(e.x),r=.28,a=null,o=-1e9;for(let h of this.p)if(h.team===e.team&&h!==e&&!h.gk&&h.z*n>1)for(let[A,f]of this.cage?this.spots(s,n).slice(0,3):h.i<8&&ua[h.i].run===void 0?[]:this.spots(s,n)){let u=ke(A-e.x,f-e.z),d=t?u/13:ct(.62,u/10.8),m=ke(A-h.x,f-h.z)/CA,g=ct(0,m-d-r),p=9;for(let v of this.p)v.team!==e.team&&!v.gk&&(p=Nn(p,ke(v.x-A,v.z-f)));let y=-g*5+Nn(p,2.5)*.22-it(f*n-(G-3))*.06+this.rand()*.25;y>o&&(o=y,a={q:h,x:A,z:f,T:d})}if(!a){let h=this.pick(e,-e.x,n);return h?this.passTo(e,h):!1}let c=Rn(a.x-e.x,a.z-e.z),l=nn(e.yaw,c)>0?-1:1;return e.act={type:"strike",style:t?"pass":"curl",foot:l,pow:.7,t:0,pass:{q:a.q,cross:!0,low:t,...a},face:c-l*(t?.35:.3),hit:!1,h:.5},e.team||(this.stats.passes++,this.aerial.crosses++,e.safe=ct(e.safe||0,[.5,.35,.15][this.level])),!0}fly(e,t){let n=this.ball;n.air=!t,n.fid=++this.fid,n.target=e,n.passT=0;for(let s of this.p)s.go=null,s.mind=null}wobble(e,t,n){let s=9;for(let o of this.p)o.team!==e.team&&!o.gk&&(s=Nn(s,ke(o.x-e.x,o.z-e.z)));let r=ke(t-e.x,this.dir(e)*G-e.z),a=it(nn(e.yaw,Rn(t-e.x,this.dir(e)*G-e.z)))/ug;return(.05+.02*ct(0,r-5)+.3*Un((1.7-s)/1.2)+.28*a+.55*ct(0,n-.9))*(1-.6*ct(0,this.might(e).shot))*(e.team?.8:[.55,.85,1.05][this.level])*(this.set&&this.set.direct?.6:1)}shoot(e,t,n,s){let r=this.wobble(e,t,s),a=()=>this.rand()+this.rand()-1;return super.shoot(e,t+a()*r*1.5,ct(.12,n+a()*r*.9),s)}path1(){let e=this.ball,t=[],n=e.x,s=e.y,r=e.z,a=e.vx,o=e.vy,c=e.vz,l=1/45;for(let h=1;h<=62;h++){if(o-=Bn*l,a+=(e.curl||0)*l,n+=a*l,s+=o*l,r+=c*l,s<ae&&(s=ae,o<-1.1?(o*=-.6,a*=.88,c*=.88):o=0),s<=ae+.01){let A=ke(a,c),f=ct(0,A-2*l)/(A||1);a*=f,c*=f}if(it(n)>(this.cage?xe-ae:xe+.2)||it(r)>G-(this.cage?ae:0))break;t.push([h*l,n,s,r])}return t}when(e,t,n){let s=this.ball;for(let[r,a,o,c]of t){let l=n.head&&o>=T2&&o<=E2?"header":n.foot&&o<=C2?"foot":null;if(!l)continue;let h=l==="header"?S2:ns.volley;if(r<h*.45)continue;let A=l==="header"?.2:.36,f=this.look(e,a,c,n),u=a-gi(f)*A,d=c-bs(f)*A;if(ke(u-e.x,d-e.z)<=.22+ct(0,r-.05)*CA*(e.team?this.ai[1].sp:1))return{type:l,t:r,x:a,y:o,z:c,bx:u,bz:d,yaw:f,C:h}}return null}look(e,t,n,s){let r=this.dir(e);return s.kind==="clear"?Rn(Ct(t)*.5||.3,r):Rn(-t,r*G-n)}kindFor(e){let t=this.dir(e);return this.toGoal(e)<11.5?"shot":"clear"}hint(){let e=this.p[this.ctl],t=this.ball;if(this.phase!=="play"||t.owner||t.shot||this.busy(e)||!this.F||!(t.target===e||t.air||t.last&&t.last.team===0))return null;let s=this.when(e,this.F,{head:!0,foot:!0,kind:this.kindFor(e)});return!s||s.t>1.15?null:s.type==="header"?"HEADER":s.y>.38?"VOLLEY":"SHOOT"}first(e,t,n,s=1){let r={first:!0,kind:n,q:s,t:ct(0,t.C-t.t),C:t.C,hit:!1,bx:t.x,by:t.y,bz:t.z,px:t.bx,pz:t.bz,face:t.yaw,fid:this.ball.fid};if(t.type==="header")e.act={...r,type:"header",len:t.C+.5,lift:xt(t.y-1.47,-.05,.62)};else{let a=(t.x-e.x)*bs(t.yaw)-(t.z-e.z)*gi(t.yaw),o=a>0?1:-1;e.act={...r,type:"strike",style:"volley",foot:o,pow:.8,rise:ct(0,t.y-ae),h:.4,shot:{yaw:t.yaw,pow:.8}}}e.go=null,this.say("windup",{p:e.id})}air(e){let t=this.ball;this.F=null;for(let r of this.p)r.go=null;if(t.owner||t.shot){t.owner&&(t.air=!1,this.want=null);return}this.want&&(this.want.t-=e)<0&&(this.want=null),t.air&&t.y<=ae+.02&&t.landed&&(t.air=!1);let n=this.F=this.path1(),s=this.p[this.ctl];for(let r of this.p){if(r.gk||this.busy(r)||r.cool>0&&t.last===r)continue;let a=this.dir(r),o=this.toGoal(r),c=ke(r.x,r.z+a*G),l=null,h=1;if(r===s&&!this.auto)this.want?l={head:!0,foot:!0,kind:this.want.kind==="shot"?this.kindFor(r):this.want.kind}:t.air&&t.target===r&&o<8.5&&(l={head:!0,kind:"shot",late:!0},h=.45);else if(t.air){if(r.mind===null||r.mind===void 0){let f=this.ai[r.team];r.mind=this.rand()<(r.team?(.1+.62*f.tackle)*[.6,.85,1.1][this.level]:.62)}r.mind&&(o<9&&(t.target===r||!t.target||t.target.team!==r.team)?l={head:!0,foot:r.team===1,kind:"shot"}:c<11&&t.last&&t.last.team!==r.team&&(l={head:!0,kind:"clear"}))}if(!l)continue;let A=this.when(r,n,l);A&&(r.go=A,A.t<=A.C+e&&this.first(r,A,l.kind,h))}}step(e,t){if(this.auto=!!t.auto,this.phase==="dead"?this.dead(e):this.set&&(this.waiting(e),this.clock+=e),this.drill&&this.phase==="play"&&(this.clock+=e),this.wall&&(this.wall.t-=this.set?0:e)<0&&(this.wall=null),this.phase==="play")this.air(e);else{this.F=null,this.want=null;for(let n of this.p)n.go=null}super.step(e,t)}ask(e){return this.phase!=="play"||this.ball.owner||(e==="shot"?!this.hint():this.ball.target!==this.p[this.ctl])?!1:(this.want={kind:e,t:1.3},!0)}user(e,t){super.user(e,t);let n=this.p[this.ctl];if(this.stick=[e.mx||0,e.mz||0],this.set&&this.set.direct){n.mx=n.mz=0;return}e.auto||this.chase(n,.2,e)}chase(e,t=0,n){let s=e.go;if(!s||this.busy(e))return;let r=s.bx-e.x,a=s.bz-e.z,o=ke(r,a),c=o/ct(.05,s.t-.06);e.top=xt(c*1.15,1.5,6.2),e.mx=o>.08?r/o:0,e.mz=o>.08?a/o:0,t&&o<.6&&(e.mx+=n.mx*t,e.mz+=n.mz*t)}think(e,t){let n=this.ball,s=n.owner,r=this.dir(e);if(this.set&&this.set.p===e)return;if(this.drill&&!this.drill.has(e.id)){e.mx=e.mz=0;return}if(e.run=ct(0,(e.run||0)-t),e.rest=ct(0,(e.rest||0)-t),s===e&&e.team&&!this.busy(e)&&this.wide(e,r)&&(e.hope=(e.hope||0)-t)<0&&(e.hope=.5,this.rand()<.34&&this.cross(e,this.rand()<.3)))return;if(this.set&&this.set.direct){let l=e.hold;if(e.mx=e.mz=0,l){let h=l[0]-e.x,A=l[1]-e.z,f=ke(h,A);f>.15&&(e.mx=h/f*Nn(1,f),e.mz=A/f*Nn(1,f),e.top=3)}return}if(this.set&&this.set.team!==e.team){this.shape(e,!0);return}if(super.think(e,t),s===e||this.busy(e))return;if(e.go)return this.chase(e);if(n.target===e||this.cage&&!(s&&s.team===e.team))return;let a=s?s.team===e.team:n.target?n.target.team===e.team:!1;if(!a&&this.nearest(e.team,(s||n).x,(s||n).z)===e||(this.cage||this.shape(e,!a),!a))return;let o=s||(n.target&&n.target.team===e.team?n.target:null);if(!o||o.team!==e.team||o===e)return;let c=(l,h,A)=>{let f=l-e.x,u=h-e.z,d=ke(f,u),m=d<.25?0:Nn(1,d/.9);e.mx=f/(d||1)*m,e.mz=u/(d||1)*m,e.top=A};if(o.act&&o.act.pass&&o.act.pass.cross&&o.act.pass.q===e)return c(o.act.pass.x,o.act.pass.z,CA*1.06);if(n.target!==e){if(it(o.x)>xe*.42&&o.z*r>G*(this.cage?.36:.4)&&(this.cage||ua[e.i].run!==void 0)&&(this.cage||it(ua[e.i].x)<.6||e.x*o.x<0)){let l=this.spots(Ct(o.x),r),h=this.cage?(e.i+o.i)%3:ua[e.i].run,A=l[h],f=s&&!s.act?1.3:0;return c(A[0]+gi(this.t*1.1+e.id)*.4,A[1]-r*f,5.2*this.ai[e.team].sp)}s&&!s.gk&&(this.cage?e.i:ua[e.i].line&&e.i!==3)&&!e.run&&!e.rest&&e.z*r<G-6&&(e.z-o.z)*r>-3&&this.rand()<t*(this.cage?.9:.45)&&(e.run=1.7,e.rest=3+this.rand()*2.5,e.lane=xt(e.x+(this.rand()-.5)*3,-xe+1.5,xe-1.5)),e.run>0&&(e.z*r>G-3.4?e.run=0:c(e.lane,e.z+r*4,5.2*this.ai[e.team].sp*1.09))}}tackle(e,t){if(!this.cage&&(e.team||this.auto||e.id!==this.ctl)&&this.inBox(e.x,e.z,e.team)){let n=this.ball;if(ke(n.x-e.x,n.z-e.z)>1.25&&this.rand()<.85)return!1;t=!1}return super.tackle(e,t)}post(e,t){let n=this.ball,s=n.owner,r=this.dir(e),a=this.ai[e.team],o=xt(n.z*r,-G,G),c=xt(n.x*r,-xe,xe),l=ua[e.i],h=s||n.target,A,f;if(t){let u=-G+xt((o+G)*.52,5.2,G*.92),d=xt(u+7,u+3.2,ct(u+3.2,o-1.5));if(A=l.x*xe*(l.line?.66:.62)+c*(l.line===2?.3:.42),f=l.line===0?u+(it(l.x)>.6&&c*l.x<0?.5:0):l.line===1?d+(l.x?.6:-1.2):ct(d+4,Nn(o-(e.i===1?-1.5:1.5),G*.45)),l.line<2){let m=null,g=l.line?3.6:4.8;for(let p of this.p)if(p.team!==e.team&&!p.gk&&p!==s){let y=p.x*r,v=p.z*r,x=ke(y-A,v-f);if(x<g&&v<o+9){let w=ke(e.x-p.x,e.z-p.z),M=!0;for(let b of this.p)if(b!==e&&b.team===e.team&&!b.gk&&ke(b.x-p.x,b.z-p.z)+.6<w){M=!1;break}M&&(g=x,m=p)}}if(m){let p=.5+.4*a.press;A=se(A,m.x*r*.9,p),f=se(f,(m.z*r+G)*.92-G,p)}}if(this.set){let m=A-n.x*r,g=f-o||-1,p=ke(m,g)||1;p<2.9&&(A=n.x*r+m/p*3,f=o+g/p*3)}}else{let u=it(l.x)>.6,d=c*l.x>0,m=it(c)>xe*.3;if(l.line===0?(A=u?l.x*xe*.92:l.x*xe*.9+c*.28,f=u?xt(o+(d||!m?-2.5:-6.5),-G+6,G-7):xt(o-11,-G+5.5,3)):l.line===1?(A=e.i===3?c*.45:l.x*xe*.8+c*.35,f=xt(o+(e.i===3?-5:d?1.5:-1),-G+8,G-6)):e.i===1?(A=c*.35+1.4*gi(this.t*.35),f=xt(o+8,-4,G-4.6)):(A=l.x*xe*(d||!m?1:.62),f=xt(o+(d?5.5:7),-6,G-(d?5.5:4))),h&&h!==e){let g=h.x*r,p=h.z*r,y=ke(A-g,f-p);if(y<4.2){let v=(4.2-y)/(y||1);A+=(A-g)*v,f+=(f-p)*v}for(let v of this.p)if(v.team!==e.team&&!v.gk&&this.lane(h,{x:A*r,z:f*r},v)<.8){A+=(A>v.x*r?1:-1)*1.3;break}}A+=gi(this.t*.8+e.id*2)*.5}return[xt(A,-xe+.8,xe-.8)*r,xt(f,-G+1.5,G-2.4)*r]}shape(e,t){let[n,s]=this.post(e,t),r=n-e.x,a=s-e.z,o=ke(r,a),c=o<.3?0:Nn(1,o/2.2),l=this.ball,h=o>7?1.04:1;e.mx=r/(o||1)*c,e.mz=a/(o||1)*c,e.top=5.2*this.ai[e.team].sp*(t?1.02:.98)*h}leave(e){if(this.cage||this.phase!=="play"||this.set)return;if(this.drill){this.lost||(this.lost=!0,this.say("lost"));return}let t=this.ball,n=t.last?t.last.team:0,s;if(!e)s={kind:"throw",team:1-n,x:Ct(t.x)*xe,z:xt(t.z,-G+1.2,G-1.2)};else{let r=t.z>0?1:0,a=Ct(t.z),o=Ct(t.x)||1;s=n===r?{kind:"corner",team:1-r,x:o*xe,z:a*G}:{kind:"goalkick",team:r,x:o*1.7,z:a*(G-1.8)}}t.shot&&this.say("miss",{team:t.shot.team}),t.shot=null,t.target=null,t.air=!1,t.curl=0,this.want=null,this.phase="dead",this.pt=0,this.next=s,this.count=this.count||{throw:0,corner:0,goalkick:0},this.count[s.kind]++;for(let r of this.p)r.go=null,r.run=0;this.say("out",{kind:s.kind,team:s.team})}inBox(e,t,n){let s=n?-1:1;return it(e)<BA[0]&&t*-s>G-BA[1]}judge(e,t){let n=this.ball,s=n.owner;if(this.cage||this.drill||t.judged||t.done||this.set||this.phase!=="play"||!s||s.gk||s.team===e.team)return!1;let r=t.type==="slide",a=ke(n.x-e.x-gi(e.yaw)*.25,n.z-e.z-bs(e.yaw)*.25);if(t.t<.05||t.t>(r?.5:.24)||a>(r?.95:.85))return!1;t.judged=!0;let o=bs(nn(e.yaw,s.yaw))>.35,c=s.safe>0&&ke(s.x-e.x,s.z-e.z)<.8,l=(c?r?.45:.05:r?o?.36:.04:o?.055:0)*(e.team?1.1:[.55,.8,1][this.level]);return this.rand()<l*(this.has(e,"lock")?.3:1)}foul(e,t){let n=this.ball,s=t.team,r=s?-1:1,a=this.inBox(t.x,t.z,e.team),o=a?0:xt(n.x,-xe+.6,xe-.6),c=a?r*(G-B2):xt(n.z,-G+2.4,G-2.4),l=ke(o,r*G-c),h=a||l<14.5&&c*r>2;n.owner=null,n.shot=null,n.target=null,n.air=!1,n.curl=0,n.vx*=.4,n.vz*=.4,this.want=null,t.act={type:"fall",t:0,len:1.45,side:this.rand()<.5?1:-1},t.near=0,this.phase="dead",this.pt=0,this.next={kind:a?"penalty":"freekick",team:s,x:o,z:c,direct:h,wait:1.55},this.count=this.count||{throw:0,corner:0,goalkick:0};let A=this.next.kind+(h&&!a?"!":"");this.count[A]=(this.count[A]||0)+1;for(let f of this.p)f.go=null,f.run=0;this.say("foul",{by:e.id,on:t.id,team:s,kind:this.next.kind,direct:h})}stage(e){let t=e.team?-1:1,n=t,s=this.ball,r=d=>m=>this.p[d*Yt+m],a=r(e.team),o=r(1-e.team),c=o(Yt-1),l=a(Yt-1),h=new Set([e.p,c,l]);s.x=e.x,s.z=e.z,s.y=ae,s.vx=s.vy=s.vz=0;let A=(d,m,g)=>{d.x=xt(m,-xe+.5,xe-.5),d.z=xt(g,-G+.4,G-.2),d.hold=[d.x,d.z],h.add(d)};l.x=0,l.z=-t*(G-3),l.hold=[l.x,l.z];let f=[2,4,8,9,3].map(a).filter(d=>d!==e.p),u=[0,5,3,6,7,8,9].map(o);if(e.kind==="penalty"){let d=G-BA[1]-.7;f.forEach((m,g)=>A(m,[-4.4,4.6,-1.5,1.9,.2][g],n*(d-(g>2?.9:0)))),u.slice(0,5).forEach((m,g)=>A(m,[-2.9,3.2,.4,5.9,-5.8][g],n*(d-g%2*.5))),A(c,0,n*(G-.28)),this.wall=null}else{let d=Ct(e.x)||1,m=n*G,g=d*Xe*.62,p=Rn(g-e.x,m-e.z),y=ke(e.x,m-e.z)<9.5?3:2,v=e.x+gi(p)*bd,x=e.z+bs(p)*bd,w=[2,3,4].slice(0,y).map(b=>u[b]);w.forEach((b,E)=>{let D=(E-(y-1)/2)*.56;A(b,v+bs(p)*D,x-gi(p)*D)}),this.wall={men:w,t:.9,x:v,z:x};let M=[[-d*4.2,G-3],[d*4.6,G-4.4],[-d*6.4,G-6],[d*6.8,G-6.6]];f.slice(0,4).forEach((b,E)=>A(b,M[E][0],n*M[E][1])),u.filter(b=>!w.includes(b)).forEach((b,E)=>{let D=f[E];D&&E<4&&A(b,D.x+d*.6,D.z+n*.6)}),A(c,-d*.55,n*(G-.65))}for(let d of this.p)if(!h.has(d)){let[m,g]=this.post(d,d.team!==e.team),p=m-e.x,y=g-e.z,v=ke(p,y)||1,x=e.kind==="penalty"&&this.inBox(m,g,1-e.team);A(d,v<3.2?e.x+p/v*3.4:m,x?n*(G-BA[1]-1.6):v<3.2?e.z+y/v*3.4:g)}for(let d of this.p)d.vx=d.vz=0,d.v=0,d.act=null,d.yaw=Rn(e.x-d.x,e.z-d.z)}line(e,t,n,s){let r=this.ball,a=this.dir(e)*G,o=this.wall,{style:c}=this.aimAt(e,t,n,s),l=ke(t-r.x,a-r.z),h=this.might(e).shot,A=(c==="chip"?se(8.5,11,s):c==="curl"?se(12,16.5,s):se(14,22,s))*(1+.18*h),f=l/A;if(!o||c==="chip"||n<1)return null;let u=!1;for(let p of o.men)this.lane({x:r.x,z:r.z},{x:t,z:a},p)<.55&&(u=!0);if(!u)return null;let d=bd/l,m=d*f,g=xt(2*(2.12-ae-(n-ae)*d)/(m*(f-m)),Bn,46);return{T:f,g,style:"laces"}}path(e,t,n,s,r=22){let a=this.set&&this.set.direct&&this.line(e,t,n,s);if(!a)return super.path(e,t,n,s,r);let o=this.ball,c=this.dir(e)*G,l=[];for(let h=0;h<=r;h++){let A=a.T*h/r;l.push([o.x+(t-o.x)*h/r,ct(ae*.7,ae+((n-ae)/a.T+a.g*a.T/2)*A-a.g*A*A/2),o.z+(c-o.z)*h/r])}return{style:"dip",pts:l,foot:0}}reach(e,t){let n=super.reach(e,t),s=this.ball;if(s.dip&&t.saved){let r=ke(s.vx,s.vz)||1,a=ct(.14,t.when-t.t-.28/r);n.G[1]=xt(s.y+s.vy*a-(Bn+s.dip)/2*a*a,ae,nt-.1)}return n}free(e,t,n){let s=this.ball,r=t.shot,a=n.kind==="freekick"?this.line(e,r.tx,r.ty,r.pow):null;super.strikeBall(e,t);let o=s.shot;if(o){if(s.last=e,a){let c=o.goal,l=a.T;s.curl=0,s.vx=(r.tx-s.x)/l,s.vz=(c-s.z)/l,s.dip=a.g-Bn,s.vy=(r.ty-s.y)/l+a.g*l/2,o.T=l}if(this.wall)for(let c of this.wall.men)c.cool=.7,c.act={type:"hop",t:-.06-this.rand()*.05,len:.62};if(n.kind==="freekick"&&o.saved&&this.rand()<.42*Un((it(r.tx)-1.1)/.8)*(1+.3*ct(0,this.might(e).shot))*(e.team?.8:[1.3,1,.8][this.level])&&(o.saved=!1,o.dive.mx*=.55,o.dive.at+=.08),n.kind==="penalty"&&it(r.tx)<Xe&&r.ty<nt){let c=o.keeper,l=this.ai[c.team].gk,h=it(r.tx)<.5?0:Ct(r.tx),A=this.guess,f;c.team===0&&!this.auto?f=A?A===h||!h?.72:.06:.25+.15*l:f=(this.rand()<.5||!h?.25+.55*l:.03)*(1-.25*ct(0,this.might(e).shot))*[.7,1,1.1][this.level],r.ty>1.45&&(f*=.55),it(r.tx)>Xe-.55&&(f*=.7);let u=o.saved;if(o.saved=this.rand()<f,o.saved&&!u)o.dive.at=ct(.02,o.when-.34),o.dive.mx/=.55;else if(!o.saved){let d=c.team===0&&A?A:this.rand()<.5?h||1:-(h||1);d!==h&&(o.dive.dir=d*(c.team?-1:1),o.dive.mx=d*2.2),o.dive.at=.05}}}}pickTaker(e){if(e.direct)return this.p[e.team*Yt+1];if(e.kind==="goalkick")return this.p[e.team*Yt+Yt-1];let t=null,n=1e9;for(let s of this.p)if(s.team===e.team&&!s.gk&&!(e.kind==="corner"&&s.i===0)){let r=ke(s.x-e.x,s.z-e.z);r<n&&(n=r,t=s)}return t}dead(e){let t=this.next,n=this.ball,s=t.team?-1:1,r=t.wait||.95;if(this.pt<r-.35)return;if(!t.p){let o=t.p=this.pickTaker(t),c=t.kind==="throw"?-Ct(t.x):t.kind==="corner"?-Ct(t.x)*.8:0,l=t.kind==="throw"?0:t.kind==="corner"?-Ct(t.z)*.35:s;t.face=t.direct?Rn(-t.x,s*G-t.z):Rn(c,l);let h=t.kind==="throw"?-.12:.38;t.px=t.x-gi(t.face)*(t.kind==="throw"?.12:h),t.pz=t.z-bs(t.face)*(t.kind==="throw"?0:h);for(let A of this.p)A.act&&A.act.type!=="stumble"&&A.act.type!=="fall"&&(A.act=null),A.cool=0}let a=t.p;if(t.kind==="corner"&&this.pt>.95&&!t.cut){t.cut=!0,this.say("cut"),n.x=t.x,n.z=t.z,n.y=ae,n.vx=n.vz=n.vy=0;let o=Ct(t.z),c=Ct(t.x),l=[[c*1.7,G-4.6],[-c*2.4,G-5],[-c*.3,G-8.8],[c*.9,G-6.6],[-c*3.6,G-7.6]],h=[],A=new Set([a]);for(let u of[1,2,4,9,8,5]){let d=this.p[t.team*Yt+u];if(d!==a&&h.length<5){let m=l[h.length];d.x=m[0],d.z=o*m[1],h.push(d),A.add(d)}}let f=0;for(let u of[0,5,3,6,7,8,9]){let d=this.p[(1-t.team)*Yt+u];if(A.add(d),f<5){let m=h[f++];d.x=m.x*.85+.3,d.z=m.z+o*.9}else f++===5?(d.x=c*xe*.42,d.z=o*(G-3.4)):(d.x=c*2.3,d.z=o*(G-1.2))}for(let u of this.p)if(u.gk)u.x=u.team===t.team?0:c*.4,u.z=u.team===t.team?-o*(G-3):o*(G-.9);else if(!A.has(u)){let[d,m]=this.post(u,u.team!==t.team);u.x=d,u.z=m}for(let u of this.p)u.vx=u.vz=0,u.yaw=Rn(t.x-u.x,t.z-u.z);a.x=t.px,a.z=t.pz}t.direct&&this.pt>r&&!t.cut&&(t.cut=!0,this.say("cut"),this.stage(t),a.x=t.px,a.z=t.pz),this.pt>r&&!t.down&&(t.down=!0,Object.assign(n,{x:t.x,y:ae,z:t.z,vx:0,vy:0,vz:0})),this.pt>r&&(ke(a.x-t.px,a.z-t.pz)<.2||this.pt>r+2.5)&&(a.x=t.px,a.z=t.pz,a.vx=a.vz=0,a.yaw=t.face,a.act=t.kind==="throw"?{type:"throwin",wait:!0,t:0,h:PA(0,.3)}:null,n.owner=a,n.last=a,n.free=0,n.y=ae,this.set={...t,t:0,due:a.team||this.auto?.7+this.rand()*.8:t.kind==="goalkick"?3.5:t.direct?9:6},this.guess=0,t.direct&&(a.team||this.auto)&&(this.set.due=t.kind==="penalty"?2.2:1.3),t.direct||(this.wall=null),this.next=null,this.phase="play",this.pt=0,!a.team&&!a.gk&&(this.ctl=a.id),this.say("set",{kind:t.kind,team:t.team}))}waiting(e){let t=this.set,n=t.p;if(t.t+=e,n.safe=.5,this.ball.owner!==n){this.set=null;return}t.kind==="penalty"&&n.team&&!this.auto&&this.stick&&it(this.stick[0])>.35&&(this.guess=Ct(this.stick[0])),!t.gone&&t.t>t.due&&this.take(t.kind==="freekick"?this.rand()<.5?"short":"main":t.kind==="goalkick"?this.rand()<.6?"short":"main":t.kind==="corner"&&this.rand()<.15?"short":"main")}take(e,t=0,n=0){let s=this.set;if(!s||s.gone||s.t<.12)return!1;let r=s.p,a=this.dir(r),o;if(s.direct&&e==="main"||s.direct&&s.t>s.due){let c=this.ai[r.team],l=this.p[(1-r.team)*Yt+Yt-1],h=this.rand()<.35+.6*c.aim,A=s.kind==="penalty"?this.rand()<.5?1:-1:l.x>0?-1:1;return o=s.kind==="freekick"&&this.rand()<.5?this.shoot(r,-A*(h?se(1.2,Xe-.4,this.rand()):this.rand()*Xe*1.2),h?se(1.2,1.7,this.rand()):se(1.1,2.8,this.rand()),se(.55,.8,this.rand())):this.shoot(r,A*(h?se(s.kind==="freekick"?1.6:1.1,Xe-.4,this.rand()):this.rand()*Xe*1.15),h?se(.35,1.5,this.rand()):se(.3,2.6,this.rand()),se(.5,.85,this.rand())),o&&(s.gone=!0),o}if(s.kind==="corner"&&e==="main")o=this.cross(r,!1);else{let c=ke(t,n)>.25,l=c||e==="short"?null:this.freest(r,a);if(l||(l=c?this.pick(r,t,n):this.freest(r,0)),!l)return!1;s.kind==="throw"?(r.act={type:"throwin",t:0,C:.3,len:.72,q:l,long:e==="main",h:PA(0,.3)},r.team||this.stats.passes++,o=!0):o=this.passTo(r,l,e==="main"?"high":"low")}return o&&(s.gone=!0),o}freest(e,t){let n=null,s=-1e9;for(let r of this.p)if(r.team===e.team&&r!==e&&!r.gk){let a=9;for(let l of this.p)l.team!==e.team&&(a=Nn(a,ke(l.x-r.x,l.z-r.z),this.lane(e,r,l)*1.6));let o=ke(r.x-e.x,r.z-e.z),c=Nn(a,4)+(t?xt((r.z-e.z)*t,-6,9)*.3:0)-(t?0:o*.12)-(o<2?2:0);c>s&&(s=c,n=r)}return n}letGo(e,t){let n=this.ball,s=t.q,r=t.h,[a,o]=this.fwd(e);n.owner=null,n.last=e,e.cool=.8,n.free=.12,n.x=e.x+a*r[1],n.z=e.z+o*r[1],n.y=r[0]+.05,n.curl=0,n.shot=null,n.landed=!1;let c=ke(s.x-n.x,s.z-n.z),l=xt(c/(t.long?9.5:8.2),.4,1.15),h=s.x+s.vx*l*.8,A=s.z+s.vz*l*.8,f=ke(h-n.x,A-n.z),u=Nn(1,10.5/f);h=n.x+(h-n.x)*u,A=n.z+(A-n.z)*u,n.vx=(xt(h,-xe+.6,xe-.6)-n.x)/l,n.vz=(xt(A,-G+1,G-1)-n.z)/l,n.vy=(.35-n.y)/l+Bn*l/2,n.target=s,n.passT=0,this.reads();for(let d of this.p)d.go=null,d.mind=null;n.air=!0,n.fid=++this.fid,this.set=null,this.say("throw")}keeper(e,t){if(this.set&&(this.set.p===e||this.set.direct)){let a=e.hold;if(e.mx=e.mz=0,e.face=Rn(this.ball.x-e.x,this.ball.z-e.z),a&&this.set.p!==e){let o=a[0]+gi(this.t*2.6)*.18-e.x;e.mx=xt(o*3,-1,1),e.top=1.6}return}let n=this.ball,s=this.dir(e),r=this.ai[e.team];if(n.air&&!n.owner&&!n.shot&&!e.act&&n.last&&n.last.team!==e.team&&this.F&&(e.come!==n.fid&&(e.come=n.fid,e.claim=this.rand()<.1+.52*r.gk),e.claim))for(let[a,o,c,l]of this.F){if(c<1.15||c>2.4||a<.2||it(o)>3.1||it(-s*G-l)>3.6)continue;let h=ke(o-e.x,l-e.z);if(h<=.3+ct(0,a-.12)*4.6){a<=EA+t?e.act={type:"claim",t:ct(0,EA-a),C:EA,len:EA+.55,bx:o,by:c,bz:l,px:o-gi(Rn(n.x-o,n.z-l))*.18,pz:l-bs(Rn(n.x-o,n.z-l))*.18,face:Rn(n.x-o,n.z-l),lift:xt(c-1.75,0,.5),hit:!1}:(e.top=4.6,e.mx=(o-e.x)/(h||1),e.mz=(l-e.z)/(h||1),e.face=Rn(n.x-e.x,n.z-e.z));return}}super.keeper(e,t)}spot(e,t){return t.first?[t.bx,t.bz]:super.spot(e,t)}action(e,t){let n=e.act,s=this.ball;if(n.type==="fall"||n.type==="hop"){n.type==="hop"&&(e.hop=n.t>0?.3*ct(0,gi(ug*Nn(1,n.t/n.len))):0),n.t>=n.len&&(e.act=null,e.hop=0);return}if((n.type==="poke"||n.type==="slide")&&this.judge(e,n)){n.done=!0,this.foul(e,s.owner);return}if(n.type==="throwin"){if(n.wait){n.h=PA(0,.3);return}n.h=PA(n.t,n.C),e.yaw+=nn(e.yaw,Rn(n.q.x-e.x,n.q.z-e.z))*(1-Dr(-t*12)),!n.hit&&n.t>=n.C&&(n.hit=!0,s.owner===e&&this.letGo(e,n)),n.t>=n.len&&(e.act=null);return}if(!n.first&&n.type!=="claim")return(n.type==="poke"||n.type==="slide")&&!s.owner&&s.free>0&&s.last&&s.last.team!==e.team&&n.t<n.len?void 0:super.action(e,t);if(n.face!==void 0&&(e.yaw+=nn(e.yaw,n.face)*(1-Dr(-t*(n.t<n.C?16:2)))),!n.hit&&n.t>=n.C){n.hit=!0;let r=ke(s.x-n.bx,s.y-n.by,s.z-n.bz);!s.owner&&!s.shot&&r<.55?n.type==="claim"?this.gather(e,n):this.duel(e,n):n.lost=!0}n.t>=(n.type==="strike"?Aa.volley:n.len)&&(e.act=null)}duel(e,t){let n=this.ball,s=o=>{let c=o.act&&o.act.q||1;return(.55+this.rand())*(o.team?.62+.62*this.ai[1].tackle:[1.5,1.25,1.05][this.level]*(1+.25*ct(0,this.might(o).shot))*(this.has(o,"sky")?1.6:1))*(c<1?.75:1)},r=e,a=s(e);for(let o of this.p){let c=o.act;if(o.team!==e.team&&c&&c.first&&!c.hit&&c.C-c.t<.13&&ke(c.bx-t.bx,c.bz-t.bz)<1){let l=s(o);l>a&&(a=l,r=o)}}if(r!==e){t.lost=!0;return}for(let o of this.p)o!==e&&o.act&&o.act.first&&!o.act.hit&&(o.act.hit=o.act.lost=!0);this.play(e,t)}play(e,t){let n=this.ball,s=this.dir(e),r=t.type==="header",a=this.ai[e.team],o=ct(0,this.might(e).shot);n.owner=null,n.last=e,n.curl=0,n.shot=null,n.target=null,n.air=!1,n.landed=!1,n.free=.1,e.cool=.4,this.want=null;let[c]=e===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];if(!e.team&&r&&this.aerial.headers++,!e.team&&!r&&t.rise>.27&&this.aerial.volleys++,t.kind==="shot"){let l=this.p[(1-e.team)*Yt+Yt-1],h=s*G,A=ke(n.x,h-n.z),f=it(c)>.35?Ct(c):Ct(n.x-l.x)*-1||1,u=e.team?.35+.6*a.aim:(t.q<1?.45:[.92,.82,.74][this.level]+.12*o)+(this.has(e,"sky")&&r?.12:0),d=()=>this.rand()+this.rand()-1,m=(r?.62+.075*A:.46+.06*A)*(1.35-u),g=f*se(.75,Xe-.42,u*(.6+.4*this.rand()))+d()*m*1.9,p=ct(.14,(r?this.rand()<.6?.45:1.35:.65)+d()*m*1.15),y=(r?se(11,14.5,u):se(16,22,u))*(1+.12*o),v=ct(.16,A/y);n.vx=(g-n.x)/v,n.vz=(h-n.z)/v,n.vy=(p-n.y)/v+Bn*v/2,n.shot={by:e.id,team:e.team,tx:g,ty:p,T:v,t:0,goal:h,style:r?"header":t.rise>.27?"volley":"laces"},e.team||this.stats.shots++,this.say("shot",{p:e.id,style:n.shot.style,pow:r?.45:.8,kmh:Math.round(y*4.2)}),this.plan(n.shot,A);let x=n.shot;it(g)<Xe&&p<nt&&x.dive&&!x.saved&&this.rand()<(.1+.46*this.ai[1-e.team].gk)*(1-.35*(t.q<1?0:u))*(1-.25*o)*(e.team?1:[.6,1,1.1][this.level])&&(x.saved=!0,x.dive.at=ct(.02,x.when-.34),x.dive.mx/=.55)}else if(t.kind==="pass"){let[l,h]=this.stick||[0,0],A=this.pick(e,l,h)||this.nearest(e.team,e.x,e.z,e),f=ke(A.x-n.x,A.z-n.z),u=xt(f/9.5,.3,1.1);n.vx=(A.x+A.vx*u*.8-n.x)/u,n.vz=(A.z+A.vz*u*.8-n.z)/u,n.vy=(ae-n.y)/u+Bn*u/2,n.target=A,n.passT=0,e.team||this.stats.passes++,this.reads(),this.say("pass",{p:e.id,head:r})}else{let l=t.face+(this.rand()-.5)*.7,h=se(7,10,this.rand());n.vx=gi(l)*h,n.vz=bs(l)*h,n.vy=se(2.6,4.4,this.rand()),n.air=!0,n.fid=++this.fid;for(let A of this.p)A.mind=null;this.reads(),this.say("pass",{p:e.id,head:r,clear:!0})}}reads(){for(let e of this.p)e.reads=this.rand()<this.ai[e.team].cut}gather(e,t){let n=this.ball,s=this.ai[e.team],r=9;for(let o of this.p)o.team!==e.team&&!o.gk&&(r=Nn(r,ke(o.x-e.x,o.z-e.z)));for(let o of this.p)o.act&&o.act.first&&!o.act.hit&&(o.act.hit=o.act.lost=!0);if(this.aerial.claims++,n.air=!1,this.rand()<.35+.5*s.gk-(r<.8?.35:0)){this.catchBall(e),e.act.from=t.by;return}n.last=e,n.target=null;let a=e.yaw+(this.rand()-.5)*1.1;n.vx=gi(a)*8,n.vz=bs(a)*8,n.vy=4.2,n.curl=0,n.free=.15,n.fid=++this.fid,this.say("save",{p:e.id,punch:!0})}strikeBall(e,t){let n=t.pass,s=this.ball,r=this.set;if(r&&r.p===e){this.set=null;for(let A of this.p)A.hold=null;if(r.direct&&t.shot)return this.free(e,t,r);this.wall=null}if(!n)return super.strikeBall(e,t);if(!n.cross){super.strikeBall(e,t),s.free=.12,n.loft&&this.fly(n.q,!1),s.landed=!1;return}s.owner=null,s.last=e,e.cool=.35,s.free=.2,s.shot=null,s.y=ae,s.landed=!1;let a=(1-.7*ct(0,this.might(e).pass))*(e.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),o=n.x+(this.rand()-.5)*a*1.6,c=n.z+(this.rand()-.5)*a*1.6,l=ke(o-s.x,c-s.z),h=n.low?l/13:ct(.62,l/10.8);s.curl=n.low?0:-Ct(s.x)*2.2*(l/9),s.vx=(o-s.x)/h-s.curl*h/2,s.vz=(c-s.z)/h,s.vy=n.low?.6:(1.66-ae)/h+Bn*h/2,this.fly(n.q,n.low),this.reads(),this.say("cross",{p:e.id,low:n.low})}move(e,t){let n=e.act,s=this.set,r=e.x,a=e.z;if(n&&n.type==="fall"){let u=Dr(-t*3.2);e.vx*=u,e.vz*=u,e.x=xt(e.x+e.vx*t,-xe+.32,xe-.32),e.z=xt(e.z+e.vz*t,-G+.32,G-.32),e.v=0,e.lean*=.9;return}if(n&&n.type==="hop"){e.vx=e.vz=e.v=0;return}if(s&&s.p===e&&!(n&&n.type==="strike")){e.vx=e.vz=0,e.v=0,e.x=s.px,e.z=s.pz,(!n||n.wait)&&(e.yaw+=nn(e.yaw,s.face)*(1-Dr(-t*10))),e.lean*=.9;return}if(this.phase==="dead"&&this.next&&this.next.p&&this.next.direct&&!n)e.mx=e.mz=0;else if(this.phase==="dead"&&this.next&&this.next.p&&!n){let u=this.next;if(u.p===e){let d=u.px-e.x,m=u.pz-e.z,g=ke(d,m),p=Nn(6.6,g*4+.4),y=1-Dr(-t*9);e.vx+=(d/(g||1)*p-e.vx)*y,e.vz+=(m/(g||1)*p-e.vz)*y,e.x+=e.vx*t,e.z+=e.vz*t,e.v=ke(e.vx,e.vz),e.yaw+=nn(e.yaw,e.v>.8?Rn(e.vx,e.vz):u.face)*(1-Dr(-t*11));return}if(!e.gk&&u.kind!=="corner")this.shape(e,e.team!==u.team);else if(e.gk){let d=this.dir(e),m=-e.x,g=-d*(G-1.2)-e.z,p=ke(m,g);e.top=3,e.mx=p>.2?m/p:0,e.mz=p>.2?g/p:0}}if(!n||!(n.first||n.type==="claim")){if(super.move(e,t),it(r)>xe-.32&&(e.x=Ct(r)*ct(xe-.32,it(r)-3*t)),it(a)>G-.32&&(e.z=Ct(a)*ct(G-.32,it(a)-3*t)),s&&e.team!==s.team){let u=e.x-s.x,d=e.z-s.z,m=ke(u,d)||1,g=2.4-m;if(g>0){let p=Nn(g,4*t);e.x=xt(e.x+u/m*p,-xe+.32,xe-.32),e.z=xt(e.z+d/m*p,-G+.32,G-.32)}}return}let o=n.t<n.C&&!n.hit,c=e.vx,l=e.vz,h,A;if(o){let u=ct(.035,n.C-n.t);h=(n.px-e.x)/u,A=(n.pz-e.z)/u;let d=ke(h,A),m=6.4;d>m&&(h*=m/d,A*=m/d)}else{let u=n.type==="claim"?.2:1.1;h=gi(n.face)*u,A=bs(n.face)*u}let f=1-Dr(-t*(o?26:6));e.vx+=(h-e.vx)*f,e.vz+=(A-e.vz)*f,e.x=xt(e.x+e.vx*t,-xe+.32,xe-.32),e.z=xt(e.z+e.vz*t,-G+.32,G-.32),e.v=ke(e.vx,e.vz),e.lean*=Dr(-t*6)}contest(e){if(this.set)return;{let o=this.ball.owner;if(o&&!o.gk&&!(o.safe>0))for(let c of this.p)c.team!==o.team&&this.has(c,"lock")&&ke(c.x-o.x,c.z-o.z)<.8&&!this.busy(c)&&(c.near+=e*.9)}let t=this.ball,n=t.owner,s=t.y,r=t.shot;if(super.contest(e),r&&!t.shot&&!t.owner)for(let o of this.p)o.blocked===r&&(t.last=o);let a=t.owner;if(!(!a||a===n)&&(s>.45&&!a.gk&&(t.drop={y:s,v:0}),t.air=!1,a===this.p[this.ctl]&&!this.auto&&this.want)){let o=this.want.kind;this.want=null;let[c,l]=this.stick||[0,0];if(o==="pass")this.pass(a,c,l,"low");else{let h=this.p[Yt+Yt-1],A=it(c)>.35?Ct(c):-Ct(h.x-a.x*.25)||1;this.shoot(a,A*1.75,.35+this.rand()*.7,.8)}}}moveBall(e){let t=this.ball,n=this.set,s=t.shot,r=s&&s.met;if(n&&t.owner===n.p&&!(n.p.act&&n.p.act.type==="strike")){let o=n.p.act;if(t.px=t.x,t.py=t.y,t.pz=t.z,o&&o.type==="throwin"){let[c,l]=this.fwd(n.p);t.x=n.p.x+c*o.h[1],t.z=n.p.z+l*o.h[1],t.y=o.h[0]+.05}else t.x=n.x,t.z=n.z,t.y=ae;t.vx=t.vy=t.vz=0;return}if(t.owner||(t.drop=null),super.moveBall(e),s&&!r&&s.met&&!t.owner&&it(t.x)>1.1&&this.rand()<.5){let o=Ct(s.goal),c=Ct(t.x);t.vx=c*se(6,8.5,this.rand()),t.vz=o*se(1.2,2.4,this.rand()),t.vy=se(1.2,2.6,this.rand())}let a=t.drop;a&&(a.v-=Bn*e,a.y+=a.v*e,a.y<=ae?t.drop=null:t.y=a.y)}sub(e){let t=this.ball;{let a=ke(t.vx,t.vy,t.vz);if(!(a<48)){let o=a>0&&a<1e9?48/a:0;t.vx=t.vx*o||0,t.vy=t.vy*o||0,t.vz=t.vz*o||0}}if(this.inNet||this.cage)return super.sub(e);t.dip&&t.shot?t.vy-=t.dip*e:t.dip=0,t.vy-=Bn*e,t.curl&&(t.vx+=t.curl*e),t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let n=it(t.z),s=it(t.x),r=Ct(t.z);if(this.wall&&t.shot)for(let a of this.wall.men){let o=a.hop||0;if(ke(t.x-a.x,t.z-a.z)<.34&&t.y<1.58+o&&t.y>o-.06){t.vx=t.vx*-.2+(this.rand()-.5)*4,t.vz*=-.28,t.vy=se(1,3,this.rand()),t.curl=0,t.dip=0,t.shot=null,t.last=a,t.free=.1,this.wall=null,this.say("block",{wall:!0});break}}if(t.y<ae&&(t.y=ae,t.vy<-1.1?(this.say("bounce",{v:-t.vy}),t.vy*=-.6,t.vx*=.88,t.vz*=.88):t.vy=0,t.curl*=.4,t.landed=!0),t.y<=ae+.01){let a=ke(t.vx,t.vz),o=ct(0,a-(this.phase==="dead"?3.2:2)*e)/(a||1);t.vx*=o,t.vz*=o}if(t.mouth){if(n<G-ae){t.mouth=!1;return}s>Xe-ae&&(t.x=Ct(t.x)*(Xe-ae),t.vx*=-.4),t.y>nt-ae&&(t.y=nt-ae,t.vy*=-.3),n>G+ae&&(t.mouth=!1,this.phase==="play"?this.goal(r>0?0:1):(t.z=r*(G-ae),t.vz*=-.5));return}if(n>G-ae&&n<G+ae&&t.vz*r>0){let a=it(s-Xe)<ae+.05&&t.y<nt+ae,o=it(t.y-nt)<ae+.05&&s<Xe;if(a||o){let c=ke(t.vx,t.vy,t.vz);a?(t.vx=(s>Xe?1:-1)*Ct(t.x)*ct(1.5,c*.4),t.vz=-r*it(t.vz)*.6):(t.vy=(t.y>nt?1:-1)*ct(1.5,c*.35),t.vz=-r*it(t.vz)*.55),t.z=r*(G-ae),t.curl=0,t.shot=null,this.say("post",{v:c});return}if(s<Xe&&t.y<nt){t.mouth=!0;return}}n>G&&n<G+P2+ae&&s<Xe+ae&&t.y<nt+ae&&(t.y>nt-.35?(t.y=nt+ae,t.vy=it(t.vy)*.2,t.vz+=r*.6*e*20):s>Xe-.25&&(t.x=Ct(t.x)*(Xe+ae),t.vx=Ct(t.x)*it(t.vx)*.3)),n>G+ae?this.leave(!0):s>xe+ae&&this.leave(!1),it(t.x)>xe+dg-ae&&(t.x=Ct(t.x)*(xe+dg-ae),it(t.vx)>2&&this.say(t.y<1.05?"wall":"fence",{v:ke(t.vx,t.vz),x:t.x,y:t.y,z:t.z}),t.vx*=-.4,t.vz*=.7),it(t.z)>G+pg-ae&&(t.z=Ct(t.z)*(G+pg-ae),it(t.vz)>2&&this.say(t.y<1.05?"wall":"fence",{v:ke(t.vx,t.vz),x:t.x,y:t.y,z:t.z}),t.vz*=-.4,t.vx*=.7)}},RA=class extends xd{get cage(){return!0}};var Bo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},R2=new na(-1,1,1,-1,0,1),yd=class extends Et{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},D2=new yd,Ir=class{constructor(e){this._mesh=new rt(D2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,R2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var DA=class extends Xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sr.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zl=class extends Xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},IA=class extends Xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var LA=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new DA(Bo),this.copyPass.material.blending=er,this.timer=new Tl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zl!==void 0&&(a instanceof Zl?n=!0:a instanceof IA&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var FA=class extends Xi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var mg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ro=class i extends Xi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let A=new cn(r,a,{type:Sn,depthBuffer:!1});A.texture.name="UnrealBloomPass.h"+h,A.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(A);let f=new cn(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=mg;this.highPassUniforms=sr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sr.clone(Bo.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new $t,this._fsQuad=new Ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Ut({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ro.BlurDirectionX=new Ee(1,0);Ro.BlurDirectionY=new Ee(0,1);var $l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var kA=class extends Xi{constructor(){super(),this.isOutputPass=!0,this.uniforms=sr.clone($l.uniforms),this.material=new Ao({name:$l.name,uniforms:this.uniforms,vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader}),this._fsQuad=new Ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===El?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Do(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Et;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let A=i[h],f=0,u=0;if(t!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in A.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(A.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in A.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(A.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(A.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=A.index.count;else if(A.attributes.position!==void 0)d=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,A=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let d=0;d<u.count;++d)A.push(u.getX(d)+h);h+=i[f].attributes.position.count}c.setIndex(A)}for(let h in r){let A=gg(r[h]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,A)}for(let h in a){let A=a[h][0].length;if(A!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<A;++f){let u=[];for(let m=0;m<a[h].length;++m)u.push(a[h][m][f]);let d=gg(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}}return c}function gg(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ht(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let A=c/t;for(let f=0,u=h.count;f<u;f++)for(let d=0;d<t;d++){let m=h.getComponent(f,d);o.setComponent(f+A,d,m)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var da=(i,e,t,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new $i(s);return n&&(r.colorSpace=Vt),r.anisotropy=8,r};function wd(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vg=()=>da(128,128,i=>{i.clearRect(0,0,128,128),i.strokeStyle="#dfe8f5",i.lineWidth=5,i.beginPath();for(let e of[-64,0,64,128])i.moveTo(e,0),i.lineTo(e+128,128),i.moveTo(e+128,0),i.lineTo(e,128);i.stroke()}),I2=()=>da(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});var bg="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function xg(i,e){let t=r=>new gn(r),n=[],s=I2();s.wrapS=s.wrapT=Vn;for(let r of[1,-1]){let a=[];for(let d of[-Xe,Xe]){let m=new Ni(.06,.06,nt,14);m.translate(d,nt/2,0),a.push(m);let g=new Ni(.03,.03,mi,8);g.rotateX(Math.PI/2),g.translate(d,.03,r*mi/2),a.push(g);let p=new Ni(.03,.03,nt,8);p.translate(d,nt/2,r*mi),a.push(p)}let o=new Ni(.06,.06,Xe*2+.12,14);o.rotateZ(Math.PI/2),o.translate(0,nt,0),a.push(o);let c=e(Do(a),t({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});c.position.z=r*G;let l={hit:{value:new U(0,1,0)},amp:{value:0},ht:{value:9}},h=(d,m,g,p)=>{let y=new en(d,m,Math.ceil(d*6),Math.ceil(m*6)),v=y.attributes.uv;for(let x=0;x<v.count;x++)v.setXY(x,v.getX(x)*d/.13,v.getY(x)*m/.13);return y},A=Do([h(Xe*2,nt).translate(0,nt/2,r*mi),h(mi,nt).rotateY(Math.PI/2).translate(Xe,nt/2,r*mi/2),h(mi,nt).rotateY(Math.PI/2).translate(-Xe,nt/2,r*mi/2),h(Xe*2,mi).rotateX(Math.PI/2).translate(0,nt,r*mi/2)]),f=new $t({map:s,transparent:!0,side:Qt,opacity:.72,depthWrite:!1});f.onBeforeCompile=d=>{Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let u=new rt(A,f);u.position.z=r*G,u.renderOrder=4,i.add(u),n.push({k:r,u:l})}return n}function yg(i){let e=(1+Math.sqrt(5))/2,t=new gn({roughness:.32,envMapIntensity:1});t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new rt(new Oi(i,32,22),t);return n.castShadow=!0,n}function wg(){let e=new Et,t=new Float32Array(156),n=new Float32Array(52),s=[];for(let A=0;A<25;A++)s.push(A*2,A*2+1,A*2+2,A*2+1,A*2+3,A*2+2);e.setIndex(s),e.setAttribute("position",new ht(t,3)),e.setAttribute("al",new ht(n,1)),e.setAttribute("sd",new ht(new Float32Array(52).map((A,f)=>f%2?1:-1),1));let r=new Ut({transparent:!0,depthWrite:!1,side:Qt,blending:ps,uniforms:{c:{value:new Fe("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),a=new rt(e,r);a.frustumCulled=!1,a.renderOrder=5;let o=[],c=new U,l=new U,h=new U;return a.push=(A,f,u,d)=>{for(let m of o)m[3]*=.95;if(o.length&&Math.hypot(o[0][0]-A,o[0][1]-f,o[0][2]-u)<.06){o[0][3]=Math.max(o[0][3],d*.5);return}o.unshift([A,f,u,d]),o.length>26&&o.pop()},a.clear=()=>{o.length=0},a.draw=A=>{for(let f=0;f<26;f++){let u=o[Math.min(f,o.length-1)]||[0,-9,0,0],d=o[Math.min(f+1,o.length-1)]||u;c.set(u[0]-d[0],u[1]-d[1],u[2]-d[2]),h.set(u[0],u[1],u[2]).sub(A.position),h.cross(c),h.lengthSq()>1e-7&&c.lengthSq()>1e-5?(h.normalize(),f&&h.dot(l)<0&&h.negate(),l.copy(h)):f||l.set(1,0,0);let m=1-f/25,g=.115*Math.pow(m,.7);t.set([u[0]+l.x*g,u[1]+l.y*g,u[2]+l.z*g,u[0]-l.x*g,u[1]-l.y*g,u[2]-l.z*g],f*6),n[f*2]=n[f*2+1]=f<o.length?u[3]*m*.75:0}e.attributes.position.needsUpdate=!0,e.attributes.al.needsUpdate=!0},a}function _g(i=420){let e=new ia,t=new en(1,1);e.index=t.index,e.attributes.position=t.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),a=Array.from({length:i},()=>({l:0})),o=0;e.setAttribute("iP",new Ui(n,3)),e.setAttribute("iC",new Ui(s,4)),e.setAttribute("iS",new Ui(r,3));let c=new Ut({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),l=new rt(e,c);l.frustumCulled=!1,l.renderOrder=6;let h=new Fe;return l.emit=(A,f,u,d,m)=>{for(let g=0;g<d;g++){let p=a[o];Object.assign(p,{x:A,y:f,z:u,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},m(g)),p.L=p.l,h.set(p.c),p.cr=h.r,p.cg=h.g,p.cb=h.b,o=(o+1)%i}},l.update=A=>{for(let f=0;f<i;f++){let u=a[f];if(u.l<=0){s[f*4+3]=0;continue}u.l-=A;let d=Math.exp(-A*u.d);u.vx*=d,u.vz*=d,u.vy=u.vy*d-u.g*A,u.x+=u.vx*A,u.y=Math.max(.02,u.y+u.vy*A),u.z+=u.vz*A,u.r+=u.w*A,n[f*3]=u.x,n[f*3+1]=u.y,n[f*3+2]=u.z,s[f*4]=u.cr,s[f*4+1]=u.cg,s[f*4+2]=u.cb,s[f*4+3]=Math.min(1,u.l/u.L*2)*(u.a||1),r[f*3]=u.s*(u.grow?1+u.grow*(1-u.l/u.L):1),r[f*3+1]=u.r,r[f*3+2]=u.q}for(let f of["iP","iC","iS"])e.attributes[f].needsUpdate=!0},e.instanceCount=i,l}var zA=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),v=0;v<p.length;++v){var x=p.charCodeAt(v);y[v]=x>96?x-97:x>64?x-39:x+4}for(var w=0,v=0;v<p.length;++v)y[w++]=y[v]<60?n[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,w)}function c(p,y,v,x,w,M,b){var E=p.exports.sbrk,D=x+3&-4,B=E(D*w),P=E(M.length),F=new Uint8Array(p.exports.memory.buffer);F.set(M,P);var N=y(B,x,w,P,M.length);if(N==0&&b&&b(B,D,w),v.set(F.subarray(B,B+x*w)),E(B-E(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},A=[],f=0;function u(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(v){var x=v.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function d(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(v),w=A.length;w<p;++w)A[w]=u(x);for(var w=p;w<A.length;++w)A[w].object.postMessage({});A.length=p,URL.revokeObjectURL(x)}function m(p,y,v,x,w){for(var M=A[0],b=1;b<A.length;++b)A[b].pending<M.pending&&(M=A[b]);return new Promise(function(E,D){var B=new Uint8Array(v),P=++f;M.pending+=p,M.requests[P]={resolve:E,reject:D},M.object.postMessage({id:P,count:p,size:y,source:B,mode:x,filter:w},[B.buffer])})}function g(p){var y=p.data;self.ready.then(function(v){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);c(v,v.exports[y.mode],x,y.count,y.size,y.source,v.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:y.id,count:y.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){d(p)},decodeVertexBuffer:function(p,y,v,x,w){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,v,x,r.exports[l[w]])},decodeIndexBuffer:function(p,y,v,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,v,x)},decodeIndexSequence:function(p,y,v,x){c(r,r.exports.meshopt_decodeIndexSequence,p,y,v,x)},decodeGltfBuffer:function(p,y,v,x,w,M){c(r,r.exports[h[w]],p,y,v,x,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,v,x,w){return A.length>0?m(p,y,v,h[x],l[w]):a.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[h[x]],M,p,y,v,r.exports[l[w]]),M})}}})();async function Mg(i,e){let t=await fetch(i),n=+t.headers.get("content-length")||0,s;if(t.body&&e){let c=t.body.getReader(),l=[],h=0;for(;;){let{done:f,value:u}=await c.read();if(f)break;l.push(u),h+=u.length,e(h,n)}s=new Uint8Array(h);let A=0;for(let f of l)s.set(f,A),A+=f.length}else s=new Uint8Array(await t.arrayBuffer());await zA.ready;let r=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(s.subarray(4,4+r))),o=4+r;return a.data=s,a.base=o,a}function Sg(i,e){let n=new Uint8Array(e.n*24),s=new Uint32Array(e.i3);zA.decodeVertexBuffer(n,e.n,24,i.data.subarray(i.base+e.o,i.base+e.o+e.vl)),zA.decodeIndexBuffer(new Uint8Array(s.buffer),e.i3,4,i.data.subarray(i.base+e.o+e.vl,i.base+e.o+e.vl+e.il));let r=new Et,a=new Float32Array(e.n*2),o=new DataView(n.buffer),c=new Int16Array(n.buffer);for(let p=0;p<e.n;p++)a[p*2]=o.getUint16(p*24+12,!0)*e.us,a[p*2+1]=o.getUint16(p*24+14,!0)*e.us;let l=new zi(c,24/2),h=new zi(new Int8Array(n.buffer),24),A=new zi(n,24);r.setAttribute("position",new Mi(l,3,0)),r.setAttribute("layer",new Mi(l,1,3));let f=new Int8Array(e.n*4),u=new Uint8Array(e.n*4),d=new Uint8Array(e.n*4),m=new Int16Array(e.n*4);for(let p=0;p<e.n;p++)for(let y=0;y<4;y++)m[p*4+y]=c[p*12+y],f[p*4+y]=o.getInt8(p*24+8+y),u[p*4+y]=n[p*24+16+y],d[p*4+y]=n[p*24+20+y];let g=new zi(m,4);return r.setAttribute("position",new Mi(g,3,0)),r.setAttribute("layer",new Mi(g,1,3)),r.setAttribute("normal",new Mi(new zi(f,4),3,0,!0)),r.setAttribute("uv",new ht(a,2)),r.setAttribute("tint",new ht(u,4,!0)),r.setAttribute("amb",new ht(d,4,!0)),r.setIndex(new ht(e.n<65535?new Uint16Array(s):s,1)),r.boundingSphere=new _i(new U,e.r/e.sc),r}var Tg=i=>{i.data=null};var pa={value:0},Cd=()=>window.BASE||"";{let i=et;i.lights_pars_begin=`uniform float shadeU;
#ifndef SUNK
#define SUNK 1.
#endif
`+i.lights_pars_begin;let e="getDirectionalLightInfo( directionalLight, directLight );";i.lights_fragment_begin.includes(e)||console.error("light chunk"),i.lights_fragment_begin=i.lights_fragment_begin.replace(e,e+`
 directLight.color*=SUNK*(1.-shadeU);`)}var Pd={stone:1,rough:1,brick:1,plaster:1,cobble:1,pave:1,slabs:1,roof:1,window:0,shutter:0,door:0,shopA:0,inside:0,clay:1,wood:1,copper:1,forest:1,grass:1,clock:0,wing:0,winB:0,sand:1,mural:0,clad:1,seat:0,trainA:0,trainB:0,stadA:0,sedum:1,gtile:1,shoji:0,pdoor:0,moss:1,lwin:0,steel:1,conc:1,hwood:1,seam:1,seatb:0,hmural:0,hfloor:0,snow:1,cliff:1,ice:0,fstone:1,psnow:1,ptile:1,bmetal:1,slate:1,lead:0,cdoor:0,cwing:0,rooms:0,rooms2:0,bdoor:0,rwin:0,cwin:0,view:0,lap:1,bark:1,cstone:1,wdoor:0,cwins:0,ddoor:0,cend:0,corr:1,rroof:1,nwing:0,seatw:0},L2={pave:"cobble"},F2={plain:.55,window:.25,winB:.25,shopA:.4,inside:.5,door:.45,shutter:.6,metal:.35,screen:.12,copper:.5,clock:.4,lamp:.4,trainA:.2,trainB:.2,stadA:.12,clad:.45,seat:.5,gtile:.5,shoji:.6,pdoor:.5,lwin:.2,steel:.5,hwood:.28,seam:.4,seatb:.45,hfloor:.6,snow:.72,ice:.1,psnow:.8,ptile:.25,bmetal:.4,slate:.55,lead:.2,cdoor:.5,rooms:.2,rooms2:.2,bdoor:.6,rwin:.4,cwin:.35,view:.3,lap:.6,wdoor:.5,cwins:.2,ddoor:.3,cend:.5,corr:.5,rroof:.5,seatw:.45},k2={metal:.7,copper:.25,steel:.25,seam:.35,bmetal:.2},z2={lamp:2.2,inside:.5,shopA:.34,screen:.02,window:.06,trainA:.45,trainB:.3,stadA:.35,shoji:.85,lwin:.55,lead:.75,rooms:.6,rooms2:.6,rwin:.45,cwin:.5,view:.75,wdoor:1.1,cwins:.9,ddoor:.5,nwing:1.3},Eg=i=>new Promise(e=>{let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=Cd()+"t/"+i+".webp?v="+(window.VER||1)});async function Cg(i,e,t,n,s){let r=i.length,a=new Uint8Array(e*e*4*r).fill(255),o=new Uint8Array(t*t*4*r),c=document.createElement("canvas"),l=c.getContext("2d",{willReadFrequently:!0});for(let f=0;f<o.length;f+=4)o[f]=128,o[f+1]=128,o[f+2]=255,o[f+3]=255;let h=(f,u,d,m)=>{c.width=c.height=d,l.setTransform(1,0,0,-1,0,d),l.imageSmoothingQuality="high",l.drawImage(f,0,0,d,d),u.set(l.getImageData(0,0,d,d).data,d*d*4*m)};await Promise.all(i.map(async(f,u)=>{if(!(f in Pd))return;let d=L2[f]||f,[m,g]=await Promise.all([Eg(d),Pd[f]?Eg(d+"_n"):null]);m&&h(m,a,e,u),g&&h(g,o,t,u),s?.()}));let A=(f,u,d)=>{let m=new $r(f,u,u,r);return m.format=Si,m.type=ri,d&&(m.colorSpace=Vt),m.wrapS=m.wrapT=Vn,m.minFilter=di,m.magFilter=Qn,m.generateMipmaps=!0,m.anisotropy=n,m.needsUpdate=!0,m};return c.width=1,{A:A(a,e,!0),N:A(o,t,!1)}}var _d="attribute float layer;attribute vec4 tint;attribute vec4 amb;varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;",Md="vT=tint.rgb*tint.rgb;vBk=vec4(amb.rgb*amb.rgb*1.6,tint.a);vU=uv;vL=layer;vW=(modelMatrix*vec4(position,1.)).xyz;",Sd=`varying vec3 vT;varying vec4 vBk;varying vec2 vU;varying vec3 vW;flat varying float vL;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float sunk;`,Td=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",et.lights_fragment_begin.replace("vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );","vec3 irradiance = vBk.rgb*3.14159;").replace("#if ( NUM_HEMI_LIGHTS > 0 )","#if 0")).replace("#include <lights_fragment_maps>",et.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","").replace(/radiance \+= getIBLRadiance\(([^;]*)\);/g,"radiance += getIBLRadiance($1)*min(1.,dot(vBk.rgb,vec3(.42)));"))},ec=16,Pg=`uniform vec4 wR[${ec}],wC[${ec}];vec3 wetL(vec2 P,float rough){vec3 w=vec3(0.);for(int i=0;i<${ec};i++){vec4 r=wR[i],c=wC[i];vec2 d=P-r.xy;float a=dot(d,r.zw),b=dot(d,vec2(-r.w,r.z)),wb=(.09+.016*c.w)*rough,la=(.7+.20*c.w)*rough;w+=c.rgb*(exp(-b*b/(wb*wb))*exp(-abs(a)/la)+.10*exp(-b*b/(wb*wb*14.))*exp(-abs(a)/(la*1.6)));}return w;}`;function Bg(i){let e=[],t=[];for(let n=0;n<ec;n++)e.push(new bt(0,0,0,1)),t.push(new bt(0,0,0,9));return{y:i,wR:{value:e},wC:{value:t}}}function Rg(i,e,t,n,s){for(let r of i){let a=t.y-r.y;if(a<=0)continue;r.k=((r.k||0)+1)%8;let o=e.map(c=>{let l=c[0]-t.x,h=c[2]-t.z,A=Math.hypot(l,h)+.01,f=U2(.05,c[1]-r.y),u=a/(a+f),d=(l*s.x+h*s.z)/A;return{q:c,dx:l,dz:h,d:A,t:u,s:(c[3]+c[4]+c[5])/(6+A)*(d>.1?1:.05)}}).sort((c,l)=>l.s-c.s);for(let c=0;c<ec;c++){let l=o[c];if(!l){r.wC.value[c].set(0,0,0,9);continue}let h=Math.hypot(l.d,a+l.q[1]-r.y),A=t.x+l.dx*l.t,f=t.z+l.dz*l.t,u=Math.min(1,h/3),d=l.q.v??1;if(n&&r.k===c%8){let g=1;for(let p=1;p<9;p++){let y=p/9;if(n.solid(A+(l.q[0]-A)*y,r.y+(l.q[1]-r.y)*y,f+(l.q[2]-f)*y)){g=0;break}}l.q.v=d=d+(g-d)*.5}r.wR.value[c].set(A,f,l.dx/l.d,l.dz/l.d);let m=d*u*Math.max(0,1-l.d/95);r.wC.value[c].set(l.q[3]*m,l.q[4]*m,l.q[5]*m,h)}}}var U2=Math.max;function Dg(i,e,t,n,s){let r=i.length,a=(m,g)=>i.map(p=>(m[p]??g).toFixed(3)).join(","),o=m=>{let g=new gn({roughness:1,metalness:0});return g.onBeforeCompile=p=>{Object.assign(p.uniforms,{tA:{value:e.A},tN:{value:e.N},tS:{value:t},rect:{value:new bt(n[0],n[1],1/n[2],1/n[3])}}),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
`+_d).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Md),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray tA,tN;uniform sampler2D tS;uniform vec4 rect;
${Sd}
const int FOR=${i.indexOf("forest")};const int CLI=${i.indexOf("cliff")};const float RO[${r}]=float[${r}](${a(F2,.88)});const float ME[${r}]=float[${r}](${a(k2,0)});const float GL[${r}]=float[${r}](${a(z2,0)});const float NO[${r}]=float[${r}](${i.map(y=>Pd[y]?"1.":"0.").join(",")});
#define SUNK (sunk*${(s.mk||1).toFixed(2)})`).replace("#include <map_fragment>",`int li=int(vL+.5);vec4 tq=texture(tA,vec3(vU,float(li)));{vec2 q=vec2(vW.x+vW.y*.31,vW.z+vW.y*.7);float k=n2(q*.21)*.6+n2(q*.9)*.4;diffuseColor.rgb=vT*tq.rgb*(NO[li]>.5?.80+.40*k:1.);if(li==FOR){float f=n2(vW.xz*.035)*.55+n2(vW.xz*.13)*.45;diffuseColor.rgb*=mix(vec3(.50,.62,.55),vec3(1.45,1.35,.95),smoothstep(.25,.75,f));}if(li==CLI){float up=inverseTransformDirection(normalize(vNormal),viewMatrix).y,s=smoothstep(.50,.66,up+(n2(vW.xz*.55+vW.y*.4)-.5)*.34+(n2(vW.xz*2.3)-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.93),s);}}
sunk=${m?"texture2D(tS,vec2((vW.x-rect.x)*rect.z,1.-(vW.z-rect.y)*rect.w)).r":"vBk.a"};`).replace("#include <roughnessmap_fragment>","float roughnessFactor=RO[li];").replace("#include <metalnessmap_fragment>","float metalnessFactor=ME[li];").replace("#include <normal_fragment_maps>",s.nrm?"if(NO[li]>.5){vec3 mn=texture(tN,vec3(vU,float(li))).xyz*2.-1.;vec3 p1=dFdx(vViewPosition),p2=dFdy(vViewPosition);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q1=cross(p2,normal),q0=cross(normal,p1);vec3 TT=q1*u1.x+q0*u2.x,BB=q1*u1.y+q0*u2.y;float d=max(dot(TT,TT),dot(BB,BB));if(d>0.){float k=inversesqrt(d);normal=normalize(-TT*(k*mn.x)-BB*(k*mn.y)+normal*mn.z);}}":"").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=GL[li]*diffuseColor.rgb*(diffuseColor.r>8.*diffuseColor.g?.42:1.);"),m&&s.wet&&(Object.assign(p.uniforms,{wR:s.wet.wR,wC:s.wet.wC}),p.fragmentShader=p.fragmentShader.replace("void main() {",Pg+`
void main() {`).replace("#include <emissivemap_fragment>","").replace("totalEmissiveRadiance+=GL[li]","float pu=smoothstep(.50,.62,n2(vW.xz*.23)*.62+n2(vW.xz*.9)*.38);vec2 jt=(texture(tN,vec3(vU,float(li))).xy*2.-1.)*(1.-pu)*.55+(vec2(n2(vW.xz*3.1),n2(vW.xz*3.1+9.))-.5)*.10;totalEmissiveRadiance+=wetL(vW.xz+jt,mix(1.25,.62,pu))*mix(.16,.42,pu)*(.55+.45*dot(tq.rgb,vec3(.6)));roughnessFactor=mix(.42,.04,pu);totalEmissiveRadiance+=GL[li]")),Td(p)},g.customProgramCacheKey=()=>"city"+m+s.nrm+(s.wet?"w":"")+(s.mk||""),g},c,l=new Promise(m=>c=m),h=new Er().load(Cd()+"t/"+(s.leaf||"leaf")+".webp?v="+(window.VER||1),()=>c(),void 0,()=>c());h.colorSpace=Vt,h.anisotropy=4;let A=new gn({map:h,alphaTest:.45,side:Qt,roughness:.75});A.onBeforeCompile=m=>{m.uniforms.tm=pa,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`+_d).replace("#include <begin_vertex>",`#include <begin_vertex>
${Md}`).replace("#include <project_vertex>","vec4 mvPosition=vec4(vW,1.);{float w=sin(tm*1.3+vW.x*.35+vW.z*.27)*.5+sin(tm*2.9+vW.x*1.7+vW.y*1.3)*.5;mvPosition.xz+=w*.035*vec2(1.,.6);}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
`+Sd+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=.35+.65*vBk.a;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*${s.leaf?"vec3(.10,.11,.13)":"vec3(.95,1.,.45)*.30"}*vBk.a;
#include <opaque_fragment>`),Td(m)},A.customProgramCacheKey=()=>"leaf"+(s.leaf||"")+(s.mk||"");let f=new gn({color:"#a9d6ea",roughness:.03,metalness:.25,transparent:!0,opacity:.3,envMapIntensity:1.9,depthWrite:!1,side:Qt}),u=new Er().load(Cd()+"t/mesh.webp?v="+(window.VER||1));u.wrapS=u.wrapT=Vn,u.colorSpace=Vt,u.anisotropy=8;let d=new gn({map:u,transparent:!0,depthWrite:!1,roughness:.6});return d.onBeforeCompile=m=>{m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+_d).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Md),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
`+Sd+`
#define SUNK (sunk*`+(s.mk||1).toFixed(2)+")").replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=vT;sunk=vBk.a;`),Td(m)},d.customProgramCacheKey=()=>"mesh"+(s.mk||""),{solid:o(0),ground:o(1),leaf:A,glass:f,mesh:d,all:[h,u],ready:l}}var Ed=null;function Bd(){if(Ed)return Ed;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createImageData(i,i),s=new Float32Array(i*i),r=3,a=()=>(r=r*16807%2147483647)/2147483647,o=Array.from({length:26},()=>{let l=2+Math.floor(a()*13),h=a()*6.283;return[Math.round(Math.cos(h)*l),Math.round(Math.sin(h)*l),a()*6.283,1/(l+1)]});for(let l=0;l<i;l++)for(let h=0;h<i;h++){let A=0;for(let[f,u,d,m]of o)A+=m*Math.sin((f*h+u*l)/i*6.2832+d);s[l*i+h]=A}for(let l=0;l<i;l++)for(let h=0;h<i;h++){let A=(g,p)=>s[(p+i)%i*i+(g+i)%i],f=(A(h-1,l)-A(h+1,l))*2.2,u=(A(h,l-1)-A(h,l+1))*2.2,d=Math.hypot(f,u,1),m=(l*i+h)*4;n.data[m]=f/d*127+128,n.data[m+1]=u/d*127+128,n.data[m+2]=127/d+128,n.data[m+3]=255}t.putImageData(n,0,0);let c=new $i(e);return c.wrapS=c.wrapT=Vn,c.anisotropy=8,Ed=c,c.keep=1,c}function Ig(i,e,t){let n=Bd(),s=new gn({color:t?"#06202e":"#0b4c62",roughness:.1,metalness:0,envMapIntensity:1.5});s.customProgramCacheKey=()=>"water"+(t?1:0)+(e?1:0),s.onBeforeCompile=a=>{t&&(Object.assign(a.uniforms,{wR:t.wR,wC:t.wC}),a.fragmentShader=a.fragmentShader.replace("void main() {",Pg+`
void main() {`).replace("#include <emissivemap_fragment>","{vec3 nn=texture2D(nm,vW.xz*.11+vec2(-.02,.045)*tm).xyz*2.-1.,n3=texture2D(nm,vW.xz*.31+vec2(.03,-.02)*tm).xyz*2.-1.;totalEmissiveRadiance+=wetL(vW.xz+nn.xy*1.5+n3.xy*.5,1.15)*(.30+.55*smoothstep(-.15,.35,nn.x+n3.y));}")),Object.assign(a.uniforms,{tm:pa,nm:{value:n}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float tm;uniform sampler2D nm;`).replace("#include <normal_fragment_maps>","{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.055+vec2(.0,.022)*tm).xyz*2.-1.,b=texture2D(nm,p*.019+vec2(.004,.010)*tm).xyz*2.-1.,c=texture2D(nm,p*.17+vec2(-.02,.045)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=.30/(1.+ds*.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}").replace("#include <map_fragment>",`{float e=${e?"smoothstep(4.5,.0,min(abs(vW.x+27.2),abs(vW.x+59.8)))*step(vW.z,70.)":"0."};diffuseColor.rgb=mix(diffuseColor.rgb,${t?"vec3(.012,.09,.11)":"vec3(.05,.36,.38)"},.35+.45*e);}`)};let r=new rt(new en(2400,2400).rotateX(-Math.PI/2),s);return r.position.set(0,i,-100),r}var{sin:PC,cos:BC,abs:RC,min:Lg,max:Fg,hypot:DC,atan2:IC,PI:N2,random:LC,floor:FC}=Math,O2=(i,e,t)=>(t=Lg(1,Fg(0,(t-i)/(e-i))),t*t*(3-2*t));function G2(i){let e=new gn({color:"#ffffff",roughness:.07,metalness:0,envMapIntensity:i?.75:1,transparent:!0,depthWrite:!1});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,{tm:pa,nm:{value:Bd()}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float dep;varying float vD;varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vD=dep;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vD;uniform float tm;uniform sampler2D nm;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float cau(vec2 p){float a=abs(nn(p*1.3+vec2(tm*.35,tm*.22))-.5),b=abs(nn(p*1.7+vec2(-tm*.28,tm*.31)+7.)-.5);return pow(1.-min(1.,(a+b)*2.6),3.);}`).replace("#include <normal_fragment_maps>",`{vec2 p=vW.xz;vec3 a=texture2D(nm,p*.07+vec2(-.012,.020)*tm).xyz*2.-1.,b=texture2D(nm,p*.023+vec2(-.006,.008)*tm).xyz*2.-1.,c=texture2D(nm,p*.21+vec2(-.03,.04)*tm).xyz*2.-1.;float ds=length(vViewPosition),k=${i?".16":".30"}/(1.+ds*.012);k=min(k,abs(normalize(cameraPosition-vW).y)*.62+.012);vec3 q=normalize(vec3((a.xy+b.xy*1.2+c.xy*.6*exp(-ds*.03))*k,1.));normal=normalize((viewMatrix*vec4(q.x,q.z,q.y,0.)).xyz);}`).replace("#include <map_fragment>",i?"{vec3 c=vec3(.03,.50,.66);c+=cau(vW.xz*.9)*vec3(.35,.45,.42);diffuseColor=vec4(c,.46);}":`{float d=vD;if(d<-.06)discard;vec2 p=vW.xz;float n=nn(p*.35),sh=exp(-max(d,0.)*.75);vec3 c=mix(vec3(.004,.085,.20),vec3(.012,.30,.42),exp(-max(d-1.,0.)*.42));c=mix(c,vec3(.07,.56,.55),exp(-max(d-.3,0.)*1.05));c*=.86+.28*nn(p*.045+tm*.01);c+=cau(p*.55)*vec3(.40,.44,.34)*sh*smoothstep(.05,.5,d);
   float ph=d*1.15+tm*.16+n*.42,w=fract(ph),li=smoothstep(.0,.05,w)*smoothstep(.30,.05,w),lace=smoothstep(.40,.62,nn(p*2.6+vec2(tm*.2,-tm*.15))*.6+nn(p*6.1)*.4+li*.25);float fo=li*lace*smoothstep(1.9,.5,d)+smoothstep(.20,.02,d+.10*sin(tm*.9+n*5.))*(.45+.55*lace);fo=clamp(fo,0.,1.);float al=mix(.985,.30,exp(-max(d,0.)*.85));al=mix(al*smoothstep(-.06,.10,d),.95,fo);c=mix(c,vec3(.93,.96,.96),fo);diffuseColor=vec4(c,al);}`)},e.customProgramCacheKey=()=>"aqua"+(i?1:0),e}function kg(i){let e=new kn,t=G2(0),n=i.w*i.h,s=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n*3),o=[];for(let u=0;u<i.h;u++)for(let d=0;d<i.w;d++){let m=u*i.w+d;s[m*3]=i.x0+d*i.s,s[m*3+1]=i.y,s[m*3+2]=i.z0+u*i.s,a[m*3+1]=1;let g=Lg(d,u,i.w-1-d,i.h-1-u)*i.s;if(r[m]=i.d[m]/20,r[m]>4&&(r[m]=r[m]+(9-r[m])*O2(14,0,g)),d&&u){let p=m-i.w-1,y=m-i.w,v=m-1;Fg(i.d[p],i.d[y],i.d[v],i.d[m])>-8&&o.push(p,v,y,y,v,m)}}let c=new Et;c.setAttribute("position",new ht(s,3)),c.setAttribute("normal",new ht(a,3)),c.setAttribute("dep",new ht(r,1)),c.setIndex(o);let l=new rt(c,t);l.renderOrder=3,e.add(l);let h=i.x0+(i.w-1)*i.s,A=i.z0+(i.h-1)*i.s,f=2600;for(let[u,d,m,g]of[[h,-f,f,f],[i.x0,-f,h,i.z0],[i.x0,A,h,f],[-f,-f,i.x0,f]]){let p=new en(m-u,g-d).rotateX(-N2/2).translate((u+m)/2,i.y,(d+g)/2);p.setAttribute("dep",new ht(new Float32Array(4).fill(9),1));let y=new rt(p,t);y.renderOrder=3,e.add(y)}return e}window.BASE??(window.BASE="../city/");window.VER??(window.VER=11);var{PI:H2,sin:OC,cos:GC,min:HC,max:VC,abs:QC}=Math,Rd=i=>window.BASE+i+"?v="+window.VER,V2=matchMedia("(pointer:coarse)").matches||/[#&]phone/.test(location.hash),Q2=new Er,zg=(i,e=1)=>new Promise(t=>Q2.load(Rd("t/"+i+".webp"),n=>{e&&(n.colorSpace=Vt),n.wrapS=n.wrapT=Vn,n.anisotropy=8,t(n)},void 0,()=>t(null)));function tc(i,e){let t=new U(...i.sun).normalize(),n={m:{value:null},on:{value:0},s:{value:t},off:{value:i.off},hz:{value:new Fe().setRGB(...i.hz)},mo:{value:new Fe().setRGB(...i.mo||[1,.9,.7])},k:{value:i.k||1}},s=new Ut({side:vn,depthWrite:!1,fog:!1,uniforms:n,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 p;uniform sampler2D m;uniform vec3 s,hz,mo;uniform float off,on,k;void main(){vec3 d=normalize(p);float e=asin(clamp(d.y,-1.,1.))*57.29578;vec2 u=vec2(fract(atan(d.x,-d.z)*.1591549+off),clamp((e+2.7)/64.7,.004,.996));vec3 c=on>.5?textureGrad(m,u,vec2(.0005,0.),vec2(0.,.002)).rgb:hz;c=mix(hz,c,smoothstep(-1.,9.,e));${i.stars?"{vec3 g=d*220.,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453);c+=step(.9945,h)*smoothstep(.42,.0,length(f))*vec3(.9,.95,1.)*(.4+1.8*fract(h*917.))*smoothstep(-.02,.05,d.y);vec3 b=normalize(vec3(.3,.8,.5));float mw=exp(-pow(dot(d,b)*3.2,2.));c+=mw*vec3(.020,.022,.040);}":""}float q=max(dot(d,s),0.);c+=mo*(pow(q,900.)*6.+pow(q,24.)*.18);gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,toneMapped:!1}),r=new rt(new Oi(1,40,24),s);return r.frustumCulled=!1,r.renderOrder=-9,r.onBeforeRender=(a,o,c)=>{},e?(n.m.value=e,n.on.value=1,r):i.sky==="none"?(setTimeout(()=>r.userData.done?.(),0),r):(zg(i.sky||"sky").then(a=>{a&&(tc.last=a,n.m.value=a,n.on.value=1,r.userData.done?.())}),r)}function Ug(i,e){let t=new Es,n=tc(e,tc.last);n.scale.setScalar(50),t.add(n);let s=new rt(new _r(60,24).rotateX(-H2/2),new $t({color:e.gnd||"#6f7a3c"}));s.position.y=-3,t.add(s);let r=new Br(i),a=r.fromScene(t,.015,.1,120);return r.dispose(),n.geometry.dispose(),n.material.dispose(),a}function W2(i,e,t="#ffffff"){let n=i.length,s=new ia,r=new en(.867,1.04).translate(0,.52,0);s.index=r.index;for(let u of["position","uv","normal"])s.setAttribute(u,r.attributes[u]);let a=new Float32Array(n*3),o=new Float32Array(n*4),c=17,l=()=>(c=c*16807%2147483647)/2147483647,h=i.slice();for(let u=n-1;u>0;u--){let d=l()*(u+1)|0;[h[u],h[d]]=[h[d],h[u]]}h.forEach((u,d)=>{a.set([u[0],u[1],u[2]],d*3),o.set([l()*24|0,l(),.94+l()*.16,u[3]],d*4)}),s.setAttribute("iP",new Ui(a,3)),s.setAttribute("iS",new Ui(o,4)),s.instanceCount=n;let A=new $t({color:t,alphaTest:.42,side:Qt});A.onBeforeCompile=u=>{Object.assign(u.uniforms,{uT:e.time,uH:e.hype}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 iP;attribute vec4 iS;uniform float uT,uH;`).replace("#include <uv_vertex>",`#include <uv_vertex>
float up=step(.30+.85*iS.y,uH*1.15+.20*sin(uT*(.5+iS.y*.5)+iS.y*50.));{float c=mod(iS.x,12.),w=floor(iS.x/12.);vMapUv=vec2((c+uv.x)/12.,1.-(w*2.+up+1.-uv.y)/4.);}`).replace("#include <begin_vertex>","vec2 dv=normalize(cameraPosition.xz-iP.xz);vec3 transformed=vec3(position.x*dv.y*iS.z,position.y*iS.z,-position.x*dv.x*iS.z);transformed+=iP;transformed.y+=up*(.20+.13*abs(sin(uT*(5.+iS.y*2.)+iS.y*40.)))+(1.-up)*.012*sin(uT*2.+iS.y*60.);")};let f=new rt(s,A);return f.frustumCulled=!1,zg("fans").then(u=>{u&&(u.wrapS=u.wrapT=Ki,u.anisotropy=4,A.map=u,A.needsUpdate=!0,f.visible=!0)}),f.visible=!1,f.userData.n=n,f}async function Ng(i,e,t,n=0){let s=i,[r,a]=await Promise.all([Mg(Rd(i+".bin")),new Promise((m,g)=>{let p=new Image;p.onload=()=>m(p),p.onerror=g,p.src=Rd("t/sun-"+i+".webp")})]),o=!V2&&n<2,c=await Cg(r.lay,o?768:512,o?512:256,o?8:4),l=new mn(a);l.generateMipmaps=!0,l.minFilter=di,l.needsUpdate=!0;let h=r.marks.lights?[Bg(r.marks.wety??0)]:null,A=Dg(r.lay,c,l,r.sun,{nrm:n<4,leaf:e.leaf,mk:e.mk,wet:h&&h[0]}),f=new kn,u=[];await A.ready;for(let m of r.m){let g=A[{detail:"solid",far:"solid"}[m.b]||m.b],p=new rt(Sg(r,m),g);p.position.set(...m.ce),p.scale.setScalar(m.sc),p.updateMatrix(),p.matrixAutoUpdate=!1,p.receiveShadow=m.b==="ground",(m.b==="glass"||m.b==="mesh")&&(p.renderOrder=m.b==="mesh"?4:5),m.b==="detail"&&u.push(p),f.add(p)}if(Tg(r),r.marks.sea)f.add(kg(r.marks.sea));else if(r.marks.water!==void 0){let m=Ig(r.marks.water,0);e.wcol&&m.material.color.set(e.wcol),e.wenv&&(m.material.envMapIntensity=e.wenv),f.add(m)}if(r.marks.beam?.length){let m=[],g=[];for(let[v,x,w,M,b,E,D,B,P]of r.marks.beam){let F=[M-v,b-x,E-w],N=Math.hypot(F[0],F[2])||1,R=-F[2]/N,H=F[0]/N;for(let[V,L,Y]of[[R,0,H],[F[0]/N*.8,0,F[2]/N*.8]]){let O=[v-V*D,x,w-Y*D],J=[v+V*D,x,w+Y*D],ne=[M+V*B,b,E+Y*B],be=[M-V*B,b,E-Y*B],Ie=[v,x,w],K=[M,b,E];for(let[le,ye]of[[[O,Ie,K,be],[0,P,0,0]],[[Ie,J,ne,K],[P,0,0,0]]])for(let Be of[0,1,2,0,2,3])m.push(...le[Be]),g.push(ye[Be],ye[Be],ye[Be])}}let p=new Et;p.setAttribute("position",new wt(m,3)),p.setAttribute("color",new wt(g,3));let y=new rt(p,new $t({vertexColors:!0,color:e.beam||"#dfeaff",blending:ps,transparent:!0,depthWrite:!1,side:Qt,fog:!1}));y.renderOrder=7,f.add(y)}let d=null;return r.marks.seats?.length&&t&&(d=W2(r.marks.seats,t,e.fan),f.add(d)),{G:f,J:r,sm:l,det:u,fan:d,wet:h&&((m,g)=>Rg(h,r.marks.lights,m,null,g)),own:[c.A,c.N,l,...A.all]}}var Dd={sky:"sky3",sun:[.88,.34,.36],off:.262-Math.atan2(.88,-.36)/(Math.PI*2),hz:[.8,.38,.32],mo:[1,.55,.28],k:.92,mk:.35,leaf:"leaf",gnd:"#3a3a52",fan:"#f0dcd4"};function q2(){let e=xe*2*88+160,t=G*2*88+160,n=wd(31);return da(e,t,s=>{s.fillStyle="#1f4a8c",s.fillRect(0,0,e,t),s.save(),s.translate(e/2,t/2),s.scale(88,88);let r="#d8602a";s.fillStyle="#235aa6",s.fillRect(-xe,-G,xe*2,G*2),s.fillStyle=r,s.beginPath(),s.arc(0,0,2.6,0,7),s.fill();for(let a of[1,-1])s.fillRect(-4.6,a>0?G-3.9:-G,9.2,3.9);s.strokeStyle=s.fillStyle="#f2efe6",s.lineWidth=.09,s.strokeRect(-xe+.05,-G+.05,xe*2-.1,G*2-.1),s.beginPath(),s.moveTo(-xe,0),s.lineTo(xe,0),s.stroke(),s.beginPath(),s.arc(0,0,2.6,0,7),s.stroke(),s.beginPath(),s.arc(0,0,.13,0,7),s.fill();for(let a of[1,-1]){let o=c=>a*(G-c);s.strokeRect(-4.6,Math.min(o(0),o(3.9)),9.2,3.9),s.strokeRect(-2.6,Math.min(o(0),o(1.5)),5.2,1.5),s.beginPath(),s.arc(0,o(2.7),.11,0,7),s.fill(),s.beginPath(),s.arc(0,o(3.9),1.5,a>0?Math.PI:0,a>0?0:Math.PI),s.stroke();for(let c of[1,-1]){s.beginPath();let l=Math.atan2(-a,-c);s.arc(c*xe,a*G,.6,l-Math.PI/4,l+Math.PI/4),s.stroke()}}s.restore();for(let a=0;a<5200;a++){let o=n()*e,c=n()*t,l=.6+n()*n()*9;s.fillStyle=n()<.55?`rgba(20,28,48,${.04+n()*.09})`:`rgba(214,196,170,${.03+n()*.1})`,s.beginPath(),s.ellipse(o,c,l*(1+n()*2),l*.6,n()*3,0,7),s.fill()}for(let a=0;a<260;a++){let o=n()*e,c=n()*t,l=n()*7,h=20+n()*110;s.strokeStyle=n()<.5?"rgba(20,26,44,.12)":"rgba(230,214,190,.10)",s.lineWidth=.6+n()*1.6,s.beginPath(),s.moveTo(o,c),s.quadraticCurveTo(o+Math.cos(l)*h*.5+n()*14,c+Math.sin(l)*h*.5,o+Math.cos(l)*h,c+Math.sin(l)*h),s.stroke()}})}function X2(){let t=wd(9),n=2048/14,s=da(2048,154,r=>{let a={o:"#e2682a",t:"#2a9486",c:"#eadfc4",n:"#1d3f78",y:"#eaa62c"};r.fillStyle=a.n,r.fillRect(0,0,2048,154);let o=(A,f,u,d)=>{for(let m of[-2048,0,2048])r.fillStyle=d,r.beginPath(),r.arc(A*n+m,f*n,u*n,0,7),r.fill()},c=(A,f,u)=>{for(let d of[-2048,0,2048])r.fillStyle=u,r.beginPath(),r.moveTo(A*n+d,154),r.bezierCurveTo((A+.5)*n+d,154*.4,(f-.9)*n+d,154*.7,f*n+d,0),r.lineTo((f+.9)*n+d,0),r.bezierCurveTo((f+.1)*n+d,154*.7,(A+1.6)*n+d,154*.4,(A+1)*n+d,154),r.fill()};r.fillStyle=a.o,r.fillRect(4.6*n,0,3.6*n,154),r.fillStyle=a.t,r.fillRect(8.2*n,0,2.2*n,154),o(1.9,1.25,1.75,a.t),o(1.9,1.25,1.25,a.y),o(1.9,1.25,.72,a.n),o(1.9,1.25,.34,a.o),c(4.9,6.4,a.c),c(6,7.5,a.n),o(9.4,0,.86,a.o),o(9.4,0,.46,a.c),o(12.3,1.2,1.3,a.o),o(12.3,1.2,.9,a.c),o(12.3,1.2,.52,a.t),o(11,.3,.2,a.y),o(4.2,.34,.24,a.c);let l=11,h=34;for(let A=0;A*l<154;A++)for(let f=-1;f*h<2048;f++){let u=f*h+A%2*h/2,d=A*l;r.fillStyle=t()<.5?`rgba(0,0,0,${t()*.13})`:`rgba(255,240,220,${t()*.09})`,r.fillRect(u,d,h,l)}r.strokeStyle="rgba(30,22,24,.36)",r.lineWidth=1.5;for(let A=0;A*l<154;A++){r.beginPath(),r.moveTo(0,A*l+.5),r.lineTo(2048,A*l+.5),r.stroke();for(let f=-1;f*h<2048;f++){let u=f*h+A%2*h/2;r.beginPath(),r.moveTo(u,A*l),r.lineTo(u,A*l+l),r.stroke()}}});return s.wrapS=Vn,s.anisotropy=8,s}function Og(i,e={}){let t={time:{value:0},hype:{value:.1}},n=L=>new gn(L),s=(L,Y,O={})=>{let J=new rt(L,Y);return J.receiveShadow=O.rs!==!1,J.castShadow=!!O.cs,i.add(J),J},r=new U;i.fog=new ea("#7a4a68",70,520);let a=tc(Dd);i.add(a),a.userData.done=()=>{e.r&&(i.environment=Ug(e.r,Dd).texture,i.environmentIntensity=.95)};let o=q2();o.anisotropy=8;let c=n({map:o,roughness:.5,metalness:0,envMapIntensity:.9});c.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>","float fd=smoothstep(26.,6.,length(vViewPosition));float gr=nn(vW.xz*150.);float wt=nn(vW.xz*.55)*.6+nn(vW.xz*1.7)*.4;diffuseColor.rgb*=(1.+(gr-.5)*.22*fd)*(.86+.28*nn(vW.xz*.9));float roughnessFactor=mix(.34,.78,smoothstep(.28,.62,wt))+(gr-.5)*.18*fd;")};let l=80/88,h=s(new en(xe*2+l*2,G*2+l*2).rotateX(-Math.PI/2),c),A=X2(),f=vg();f.wrapS=f.wrapT=Vn;let u="#6a6c74",d=(L,Y)=>{let O=f.clone();return O.repeat.set(L,Y),O.needsUpdate=!0,new gn({map:O,color:"#b8b4ba",transparent:!0,alphaTest:.02,opacity:.7,roughness:.45,metalness:.7,depthWrite:!1})},m=(L,Y,O,J,ne=0)=>{let be=A.clone();be.repeat.set(L/14,1),be.offset.x=ne,be.needsUpdate=!0;let Ie=s(new en(L,Fs),n({map:be,roughness:.8,emissive:"#ffffff",emissiveMap:be,emissiveIntensity:.1}));Ie.position.set(Y,Fs/2,O),Ie.rotation.y=J;let K=s(new Cs(L,.1,.22),n({color:"#cbbfae",roughness:.8}));K.position.set(Y,Fs+.03,O),K.rotation.y=J;let le=s(new en(L,3),d(L*2.6,3*2.6),{rs:!1});return le.position.set(Y,Fs+1.55,O),le.rotation.y=J,le.renderOrder=3,[Ie,K,le]},g=[m(G*2,xe,0,-Math.PI/2),m(G*2,-xe,0,Math.PI/2,.3)],p=xe-Xe,y=[];for(let L of[1,-1])for(let Y of[1,-1]){let O=m(p,Y*(Xe+p/2),L*G,L>0?Math.PI:0,Y*L>0?.02:.5);L<0&&y.push(...O)}for(let L of[1,-1]){let Y=s(new en(Xe*2,4-nt+.05),d(Xe*2*2.6,5.2),{rs:!1});Y.position.set(0,nt+1.05,L*G),Y.rotation.y=L>0?Math.PI:0,L<0&&y.push(Y)}let v=[],x=[],w=n({color:u,roughness:.4,metalness:.75}),M=(L,Y,O)=>{let J=new Ni(.06,.06,4.2,8);J.translate(L,2.1,Y);let ne=new Oi(.09,8,6);ne.translate(L,4.24,Y),O.push(J,ne)},b=(L,Y,O,J,ne,be,Ie)=>{let K=new Ni(.04,.04,Y,8);L==="x"?K.rotateZ(Math.PI/2):K.rotateX(Math.PI/2),K.translate(J,ne,be),Ie.push(K)};for(let L of[-xe-.06,xe+.06]){let Y=L<0?x:v;for(let O=-G;O<=G+.01;O+=4)M(L,O,Y);for(let O of[Fs+.12,2.6,4.12])b("z",G*2,0,L,O,0,Y)}for(let L of[-xe/2-.9,xe/2+.9])M(L,G+.08,v);for(let L of[Fs+.12,4.12])L>2&&b("x",xe*2,0,0,L,G+.06,v);s(Do(v),w,{cs:!0});let E=[...g[1],s(Do(x),w,{cs:!0})],D=xg(i,s),B=new U(.52,.8,.3),P=new Ps("#ffd2a4",2.7);P.castShadow=!0,P.shadow.mapSize.set(e.shadow||2048,e.shadow||2048),Object.assign(P.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:2,far:40}),P.shadow.normalBias=.03,P.shadow.bias=-4e-4,P.shadow.radius=3,i.add(P,P.target);let F=new Ps("#b8b0ff",.9);F.position.set(-9,8,-6),i.add(F,new Cr("#c8a8d8","#3c4a70",.95));let N=null,R=1,H=Ng("pl_roof",Dd,t,e.q||0).then(L=>{N=L,i.add(L.G),V.crowdShare(R);let Y=e.glow;for(let O of L.J.marks.glow||[]){let J=new ro(new ta({map:Y,color:O[4],blending:ps,depthWrite:!1,fog:!1,opacity:O[5]}));J.position.set(O[0],O[1],O[2]),J.scale.setScalar(O[3]),i.add(J)}}).catch(L=>console.warn("ground",L)),V={u:t,nets:D,key:P,near:y,left:E,ready:Promise.race([H,new Promise(L=>setTimeout(L,2e4))]),crowdShare(L){if(R=L,N){N.fan&&(N.fan.geometry.instanceCount=Math.round(N.fan.userData.n*L));for(let Y of N.det)Y.visible=L>.5}},hitNet(L,Y,O,J){let ne=D.find(be=>be.k===L);ne.u.hit.value.set(Y,O,L*mi),ne.u.amp.value=J,ne.u.ht.value=0},update(L,Y){t.time.value+=L,pa.value=t.time.value;for(let O of D)O.u.ht.value+=L;P.target.position.set(Y.x*.5,0,Y.z),P.position.copy(P.target.position).addScaledVector(B,20),P.target.updateMatrixWorld()}};return V}var{sin:eP,cos:tP,abs:nP,min:Y2,max:j2,PI:Gg,exp:iP,sign:sP,hypot:rP,atan2:aP}=Math,oP=Gg*2,li=i=>Y2(1,j2(0,i)),Ue=(i,e,t)=>(t=li((t-i)/(e-i)),t*t*(3-2*t)),Pt=(i,e,t)=>i+(e-i)*t,lP=Gg/180;var Hg=(i,e,t,n)=>{for(let s=0;s<S.N;s++)i[s]=e[s]+(t[s]-e[s])*n;return i};var Vg={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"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"},firm:{q0:-1,n:141,d:"CAB9/xgAcv+tA4/+Lv6PBcn/7AFZBu3/1gG8/o8Aef+y/gEAk/xDAz382g9+AkYGMv6jAt8AKvjmB3//JgN++loMAAAAAAAAAAAAAAAAAAAAAC0LM+dQ8QcAfP8YAGb/ugOx/iv+oAWj/9sBUwbR/9wBlf5zACX/aP4EAIn8XwNT/GMQNwTZByr+vAIdATL47wdx//QCdvpoDAAAAAAAAAAAAAAAAAAAAAAeC2vnUPEHAHr/GAB1/9QD2P40/scFg//IAVAGtP/jAW/+MwCo/tr9CgCI/HoDbvznD/0FSQkf/v4CaAFA+NsHdf/BAmn6cQwAAAAAAAAAAAAAAAAAAAAADwuh51LxBwB3/xkAhP/sA9b+Lv7yBVX/0AHVBpj/6QFK/oMAgf6b/RcAkvyPA4/8+g7lBtcJFv5QA8ABTvjAB4H/gwJd+nEMAAAAAAAAAAAAAAAAAAAAAAIL1edY8QcAcv8aAIz/DATG/jX+GQYu/8YB5wZ8//ABJf7KAIb+aP0pAKL8nAO4/AkOKwfiCRT+nAMNAln4rgeA/0gCU/psDAAAAAAAAAAAAAAAAAAAAAD0CgjoYfEHAG7/GwCe/y4Exv4f/i0GJP+hAXAGXv/3Afv9zACK/ir9QQCz/KAD6vwIDQYHoQkZ/tEDMgJh+KIHZ/8/Ak76bQwAAAAAAAAAAAAAAAAAAAAA5go86G3xBwBo/xsAmv9UBMf+EP5IBhv/hQGOBj3//gHO/fYAlv4C/VwAxfyaAyL9TgybBjIJJ/4QBFcCZ/iYB07/NQJM+m4MAAAAAAAAAAAAAAAAAAAAANcKcuh88QcAYf8cAHz/XwTP/vz9awYI/2QBqgYa/wUCof2AAf3+D/16ANr8igNi/UML5gWHCED+VASFAmr4lAc//x4CUfpnDAAAAAAAAAAAAAAAAAAAAADICqjokPEGAFf/HABs/3wE4/78/ZcG4P5EAcAG9v4LAnH93gFQ/wz9nwD1/HIDqv1YChkFuQdl/qIEzQJn+JwHMP/uAV76ZAwAAAAAAAAAAAAAAAAAAAAAuQrd6KbxBgBN/x0AWP+gBMz+0/29Bsz+IQG+BtX+EAJD/VICwf8J/ccAGP1UA/z9WAk+BNIGlf7jBAMDW/ifBx7/5wF5+moMAAAAAAAAAAAAAAAAAAAAAKoKEOnA8QYAQ/8fAG//4gTS/pP93Qa1/vgAyQa6/hMCF/2kAhkA9/ztAEL9MgNX/hsI+wKSBdL+GAVBA0b4mwcI/+gBoPp0DAAAAAAAAAAAAAAAAAAAAACbCkPp3fEGADv/HwBl/+sEzf7z/AQHmv7YAM0Gpf4XAvD8xAII/z38DAFw/Q4Ds/5NB6YC6QQe/0EFewMp+KIHCf8ZAs76hwwAAAAAAAAAAAAAAAAAAAAAjAp66f3xBgA0/yEAkf80Bd/+mfwvB2v+pgDmBpP+GwLF/PECmP7Y+x8Bov3qAhb/EQbvAekDev95BdEDDfipB/7+FwL6+qMMAAAAAAAAAAAAAAAAAAAAAHsKtOkg8gYAK/8hAK3/RwXx/kH8WwdN/mIA4QZ//iECk/wRA3D+o/ssAdj9xQJ4//UEgAEMA+L/tQUbBPX3qQfw/iICH/vHDAAAAAAAAAAAAAAAAAAAAABmCvPpRfIGACL/IACC/xEF4/4j/IsHOP4zAPsGaf4pAl78VgMG/kn7OQEP/qIC1//gAxsBMAJOAPwFaATh96gH1/4WAj37+AwAAAAAAAAAAAAAAAAAAAAATgo36mzyBgAX/yMA+v+nBQ3/tPuqBxf+AQDaBlb+MAIp/KoDXf2n+k0BSf6DAkMAqQIAAZsBswAlBroEzfeiB7z+LQJX+zsNAAAAAAAAAAAAAAAAAAAAADoKdOqU8gYAC/8jAOz/qQUD/2r7zAcc/sX/5QZA/jgC+PskBAP9S/prAYH+ZgKmALMBTwCoAAwBWAbtBLT3kQeX/lwCb/uUDQAAAAAAAAAAAAAAAAAAAAAmCrTqvvIHAPz+JADy/8sF9P4j+90HF/6U/7oGKP5DAr37cAQl/SH6lAG1/k4C/QDMAAgACQBWAXwGLgWU94kHY/59Aob7+g0AAAAAAAAAAAAAAAAAAAAADgr56ujyBwDs/iUAFAD1BeD+2Pr7Bwn+Yv/jBhL+UAJ/++IE9vzL+b8B4/47AkIBOwCn/3v/jgGgBnoFcPeXB0b+kgKd+10OAAAAAAAAAAAAAAAAAAAAAPMJQesS8wgA2v4mADEADgbP/rv6HQjv/Tn/1Qb//WACQPuDBZ38bPnmAQn/LAJtATUAwf7j/rEBvgboBUv3rgcr/oICt/u8DgAAAAAAAAAAAAAAAAAAAADXCY3rO/MJAMf+JgA3ABAGvf6J+g0I8f3//qYG7/1zAgL7WQYA/OP4BQIn/yECdgFjAO3+o/69AZEGRAYj98QH9P2iAtT7FA8AAAAAAAAAAAAAAAAAAAAAuAng62TzCQCy/iYARQAVBqH+LvoFCAP+6/7RBuP9igLM+kIHTvtF+BkCN/8aAlcB/wCZ/87+sgFNBn0G8vbgB+T99QLz+2QPAAAAAAAAAAAAAAAAAAAAAJgJNuyM8woAn/4lAFgAAAab/i76AAgp/sL+hAbh/aICqPqVCKz5EvckAjL/FAIRAZkBdAHO/5MBGwayBrT28AfX/SsDD/ymDwAAAAAAAAAAAAAAAAAAAAB4CZLssvMKAJD+JACiAN4Fo/41+vcHSP6o/r0G6/24ApX6iQpR91/1LQIa/w8CuQD3AWsA2f9nAdkFAAdk9vQH4f1bAyP82A8AAAAAAAAAAAAAAAAAAAAAVgnz7NfzDACA/iQA0gDbBW/+Ofr3B3v+jP6TBgL+ygKY+uoMC/TO8j4C/f4IAl8AwwESAbkANgGMBT4HAPbuBxX+rwMw/AIQAAAAAAAAAAAAAAAAAAAAADUJUu368w0AcP4jANoAyQU0/rf6CAjR/oX+dwYg/uACrPoRDs/vKO9gAuP+AQIFAMkBTAFMAQoBbQWJB4r10QdO/vEDNvw3EAAAAAAAAAAAAAAAAAAAAAATCa3tHPQPAGT+IwDTALMF//3r+voHGf94/l0GRP4GA836xw497nDtlgLL/v0Bq/+2AaMBzwHqAAsF7gcD9bEHmf5gBDn8ehAAAAAAAAAAAAAAAAAAAAAA8QgK7jz0EABh/iEAogB6Ba39Wvv3Bzj/XP4kBnD+OgP/+uYPL/B67t8CtP77AU//ywF7AogC1gC2BJ4IbvSNB/j+jwQ6/M8QAAAAAAAAAAAAAAAAAAAAAM0Iae5a9BIAZP4gAFUASQVL/db7/Ada/2X+Fgaj/m8DSvsIEYjz9fA4A5n+/AHx/uIB6QL+As0AYQReCczzXQdx/8EEN/w/EQAAAAAAAAAAAAAAAAAAAACrCMjuePQTAGn+IAAyAD8FFP1i/PQHhv9C/toF2v6XA6/7lRGu9n3zmAN4/vwBlP7jAecCPAPJAPoDGAog8zAH3v/6BDL85REAAAAAAAAAAAAAAAAAAAAAiwgm75b0FABz/iAA6P8nBdj8//zeB6D/TP7RBRr/rgMp/IkR3flR9vgDVf7+ATf+7gH0AnMDyACQA+UKb/IBByoAHQUs/M8SAAAAAAAAAAAAAAAAAAAAAG0Ig++z9BUAg/4hAND/RgWY/KT9rQfk/zH+0AVf/7QDr/zQEDD8cvhOBDH+AwLa/SAC+wKkA8gAEgN7C77x2wZLAGcFKfzqEwAAAAAAAAAAAAAAAAAAAABOCOPv0fQWAJ3+IQB5/z8FSvww/n8HBAAK/rsFpP+qAz/9gQ8r/lb6lgQL/hACd/19AkcD+gPJAIECJwwX8ckGcAChBS38FxUAAAAAAAAAAAAAAAAAAAAALQhK8PD0GAC//iAAU/8mBQz8wP53B+j/4v3FBeD/kAPN/aMNw//V+8wE4f0oAhH9IQNGAxYEzAAGAvsMg/DZBroArgU6/C4WAAAAAAAAAAAAAAAAAAAAAAoIu/AR9RkA5/4gABz/BAXK+zj/NAcAAKz98QUVAGsDXf6tC9cA2/zxBLT9SwKr/CoEcwNSBNMARAFkDQfw9wbXAAsGUPweFwAAAAAAAAAAAAAAAAAAAADmBzfxNPUbABP/HwAZ/9UEgPud/9sGGABr/Q8GRQBBA/D+dwm5Aaz9BQWB/XoCTPy0BZUDggThAGkAuw2p7wgH3QCIBmv8+BcAAAAAAAAAAAAAAAAAAAAAwAe88Vn1HQBA/x0AF/+VBC/7DACIBi0AIv0yBnEAFgOH/24HRQI+/g4FRf2uAvn7wwfjA9UE9gC1/ygObO8HB9MAFQeD/MgYAAAAAAAAAAAAAAAAAAAAAJkHS/KB9R4AbP8cABn/VAQD+0YAIQZXALH8cgaZAOsCHwBVBbACof4OBf/85AK1+2kKogVBBg8B8P57DlHv6wbRAMkHkfxuGQAAAAAAAAAAAAAAAAAAAAB0B+HyrPUfAJP/GgA0/x8E5/qgANAFeABk/JMGvgDCArgAQwMRA+7+CAWz/CEDb/siDK8KAwojAVD+5g5b79EG6gBgCI782RkAAAAAAAAAAAAAAAAAAAAATgd+89r1IACy/xgAPP/FA8z66ABvBY0A/vugBuMAmwJWAS4BbAMh//gEbPxxAxH75gzDC08LKgGd/WQPie+9BvoA+Qh7/C4aAAAAAAAAAAAAAAAAAAAAACgHHfQM9iAAyf8WAF//eAPE+moBGwWkAKf7sgYLAXoC+AEm/6kDRv/bBDH80AOl+mENMQ3uDB4BOf0DENjvvAblAIwJYvx9GgAAAAAAAAAAAAAAAAAAAAAEB7v0QPYhANn/EwCk/x8DrPrOAdoEqgBa+9QGMwFiApoCN/0bBF3/rQT++z4ENfpLDZ0OlA7/AN38qRBG8MMG8AAICkn8oxoAAAAAAAAAAAAAAAAAAAAA4QZV9Xf2IgDg/xEA8//bAo76lQFFBP4AEfv/BlkBUgIzA4r7gARZ/2sE0/uzBMf5ywx3EGYQzwDf+9gQzPDOBgIB5Qoz/KAaAAAAAAAAAAAAAAAAAAAAAL8G7fWx9iMA3v8PAB0AiQJf+i8BogNdAdH6GQd2AUgCugPE+eUEUv8SBKr7KgVh+XMNBBMRE48AvvoEEWbx5wYRAboLGvx7GgAAAAAAAAAAAAAAAAAAAACdBov27fYkANT/CwAPAN0BRPoJAQsDhgGO+jYHiAE/AicEQ/gtBUv/pgOA+6UFAPljDWcVgRU+APj5mBEF8v0G6wApDPP7MhoAAAAAAAAAAAAAAAAAAAAAewY09yv3JADC/wgAEQBSAT36oQEDA18BKvoDB5EBMwJ5BM/2UgVj/zcDWPsiBrD4Pg1vF8UX2v82+owSmvIWB58AEwy6+8YZAAAAAAAAAAAAAAAAAAAAAFwG3/dq9yQApv8FAAMA6gA5+lMBUgJ/AeP5PgeTASACtASb9XoFef/eAjn7mgZ3+KMMNBnEGWb/hfkrExLzQQdDAFAMbvs6GQAAAAAAAAAAAAAAAAAAAAA/BoT4qvclAIH/AwDu/38AIvo9AdsBmwGu+R8HhwEDAtgE8PTBBWv/tgIg+wcHWPgADQ4cCB3m/kj5thNb82oH+/9TDBD7ZBgAAAAAAAAAAAAAAAAAAAAAIgYl+ev3JgBS/wEA8f8qAPP5BgE/AbQBUPkgB2wB2wHkBEr1+wUe/88CCvtlB1H4xgvdHdMeZP4L+TIUbvOWB7D/JAye+lcXAAAAAAAAAAAAAAAAAAAAAAYGwvks+CYAGf///+n/wf/f+fQA3AC4Afj4dwc/AaoB2wRc9jAGn/4gA/j6rAdi+F8KVB8fIOr9M/mOFErzsQc//8gLF/pcFgAAAAAAAAAAAAAAAAAAAADrBV76bvgoAN3+/P/u/0r/m/m0AFUAzgGd+PQGBAF/AcME8fdKBhj+iwPr+tcHjfgjCTIfDiCH/VD5uxTx8sQHpv5sC3j5bBUAAAAAAAAAAAAAAAAAAAAA0wX3+q/4KACh/vr/GgD1/n75gADj/9sBX/jPBsEAbwGgBMT+sAWR/eUD1/riB9n41QehHpYfQv2f+bcUZvLhB//94grC+IAUAAAAAAAAAAAAAAAAAAAAAMYFi/vw+CUAYP73/4MAtv4Y+igAbP/yAR/4+QZ4AHEBXARb/xYEMP0TBLP6xQdR+aQGwh6hHyb98/lhFLDxDwhc/TMK/PeGEwAAAAAAAAAAAAAAAAAAAADJBRH8MfkdACH+9P/QAFv+WvsLAJT/2QHR9z4HLAB4Af4DX/+cA9H8DwR/+nkH8/m/BcEdzR46/cH6sRPk8EIIIv0VCTX3bhIAAAAAAAAAAAAAAAAAAAAA1QWK/HH5GADu/fD/+QCz/SH8lP/l/9QBcvdaB+H/fgGgA3D/bQNh/OcDRPoAB7L6LwXiGzcdi/1Z+6ESIvB4CB39CAiG9kARAAAAAAAAAAAAAAAAAAAAAOYF/vyy+RQAx/3t/54AEv3N/D7/LQDYARL3TQeU/4ABRQOe/00DJPyuAwH6VwaG+8EEYxnMGiH+H/xlEZPvrQjQ/BcHA/YTEAAAAAAAAAAAAAAAAAAAAAD8BW/98vkQAKj96//j/5v8cv3b/kkA/wHK9lwHTv+BAewC1v8LAyj8cgPC+YAFefxrBF4WqRf5/tX8ChBT78EITfxmBrT18Q4AAAAAAAAAAAAAAAAAAAAAEwbY/TP6DQCK/ej/mv8m/Af+h/6tAC8Cq/ZWBw//gQGUAvf/0AIF/DgDk/mIBKH9AQRDE/4TAgDK/bsObO+KCCb8uQWV9dgNAAAAAAAAAAAAAAAAAAAAACcGOv51+goAcP3m/xH/zvu3/v/91AB7Aor2QwfV/oMBSAIMAJcC3PsCA4b5igMN/04BQxC4DyABh/5vDdbvFAjB+z8FmvX1DAAAAAAAAAAAAAAAAAAAAAA6BpX+t/oIAFr95f9u/7D74/6J/QABrwKA9nkHnP6DAfgBGQBgApb71gKo+a8CvwDc/bgNrAs0AmH/NwyD8KAHU/usBLH1NQwAAAAAAAAAAAAAAAAAAAAAUAbu/vv6BABL/eX/m/+s+4j/HP06AdcCaPZ4B2X+gwGpAScAKQI7+7sCAfolAowCM/uODNIHKQNYAPcKXvFTB/v6DATJ9YkLAAAAAAAAAAAAAAAAAAAAAGcGRP9B+wQASv3m/6n/7/t//7r8bgEIA172YAcz/oIBYwEvAB8C7vq4ApP6/AEnBI/17QkuBfkDWgGTCVfyPQeu+nAD1fX9CgAAAAAAAAAAAAAAAAAAAAB7BpD/ifsCAFP95/9P/xn81v9D/LgBKANm9lcHAf6CAR0BLAAPAoj6ygJD+xoCXgVY9eEKzAGeBG0CLQhg80EHjPrJAsr1kgoAAAAAAAAAAAAAAAAAAAAAjwbb/9P7BABb/en/V/9X/Jb/4PvbAUADiPZFB839gQHUAC8AOQI0+ucC7vteAksGevdNC87+FAWeA8AGdvQTB1z6FAKj9SMKAAAAAAAAAAAAAAAAAAAAAKUGIwAg/AMAYv3q/4X/h/yz/1b72AFXA6L2Vgef/YEBkAA0ADUC7PkBA4j8qwL/BgT4zAlP/VAFsgQ+BZ71twYc+oQBY/WiCQAAAAAAAAAAAAAAAAAAAAC9BmUAcfwEAGv97P+d/8L8Zf/V+gcCXwO/9j4Hdf2DAVIAUgAPAr75EgMl/esCcwd8+KoHGf1IBfEFvAPu9ksGH/oBARP1GgkAAAAAAAAAAAAAAAAAAAAA1gajAMT8AAB0/ev/sv/G/P7/TPoRAlUD8vYEB0n9iQEPAJMA7AGe+RwDyv0TA6sH2viZBQT9/gTpBiUCgvj+BQX6iQC99JQIAAAAAAAAAAAAAAAAAAAAAPUG4wAc/f7/gv3r/73/qPxwAKr5JQJVAzP3ugYf/ZIBxv/NAHgBSfkkA3b+JgOoB5r5PAap+4AEsgd3AHX6zAX7+TsAavQXCAAAAAAAAAAAAAAAAAAAAAAYByYBd/0AAJL96/99/6X8KwAq+VYCJgNk948G/fybAYD/CwHeAPj4LgMj/ywDcgfs+q8HT/rkA28I4P7W/LAFKfrD/yH0ogcAAAAAAAAAAAAAAAAAAAAAOQdmAdb9//+h/ev/k/+r/FIAhPh8Ah8DlvdTBt/8pwE3/34BZACi+EIDvv8rAyEHofyMCK/5QQP1CC79ov+jBUn6pf/q8zUHAAAAAAAAAAAAAAAAAAAAAFwHpgE5/v//sv3r/5D/r/xKAMD3YgJPA5L3GAbE/LYB6/74Abv/N/hkAz0AJgO7BjP+bQfW+aoCHwl++8sCswUt+uX/yvPYBgAAAAAAAAAAAAAAAAAAAACEB+kBn/7//8X96/9o/7z8UgDc9lACfQOl98QFrvzJAaD+fQLU/q33lQOjAB0DTQY5AGIEGPopAjAJB/o0BhoGGfpHAMDzpwYAAAAAAAAAAAAAAAAAAAAArgctAgr//v/a/e3/Af/+/G8ABvYmArcDv/ehBZv83gFb/kED3/0o99MD9QAPA9sF4QEBASX6xgEYCan4wgm9BgL6tQDL84MGAAAAAAAAAAAAAAAAAAAAANsHbwJ3//3/7f3u//b+Qv26ACn1FQLxA5n3iQWM/PQBE/7mA/P8m/YgBDsB+QJqBaADp/7t+X8BKwmG910NhwcX+ioB5PNmBgAAAAAAAAAAAAAAAAAAAAALCLMC5//+//798P/o/on9hQCW9OUBCARj918Fg/wIAtH9lgTT+/T1egR7AdoC7gQLBWn9a/lSASQJivbwEGoI/flYAQP0mQYAAAAAAAAAAAAAAAAAAAAAOwj2AloA/v8N/vP/If/8/WgA5PP/AfYDDPcoBX78GQKR/WIFxPo99eIEsAGxAm0ESQby/f74NwGOCb71YxRVCRj6dgEb9PkGAAAAAAAAAAAAAAAAAAAAAG4INgPOAPz/GP72/3b/iP6oALHzRwKmA3X28AR4/CcCUf1sBor5VfRSBdMBfQLsA6gGav9B+SIBBArb9J4XSgpu+hkBI/ReBwAAAAAAAAAAAAAAAAAAAACjCHUDQwH6/xz++v+5/wj//QCw804C2wNH9o0Ec/wxAhX9iwej+JTzwQXiAUECcgPTBhj+ZPkIARkKY/OJGj4La/ooART07AcAAAAAAAAAAAAAAAAAAAAA2gizA7kB+f8d/v3/LgCI/xQBp/PiAZcE5/UpBHf8NwLW/MMIr/e+8iUG6AEJAgED3QP4+6L54ADECaPxEh05DNn5vAHq85cIAAAAAAAAAAAAAAAAAAAAABAJ7wMtAvf/Gv4AAH0A8P9cAfrzlgERBZL1twOI/DcCnPwCCqn21fF1BuUB1wGfAhwCvv1u+qkAaAkY8DIfXA1t+doBqfM+CQAAAAAAAAAAAAAAAAAAAABECScEoAL3/xH+AgDrAD8AdwFR9GQBagWC9TYDpfwwAmn8Ugv09HDwqQbYAa0BWQK1ALn+MvtqACwJyu7mIKEOHfnaAVXz0AkAAAAAAAAAAAAAAAAAAAAAdQlbBA8D9/8N/gMAFwFoAGoB8PQTAaIFYvWgAsz8KwI4/F8MNfMW77wGwwGQAR8CCgDT/9z7MgC4CL7tLSL9D9D4oAH08iQKAAAAAAAAAAAAAAAAAAAAAKMJjQR7A/f/Ev4DACQBcQCAAXT11gDVBTn1QQL7/C8CCfxJDXjxxe2qBqYBgwHsAaX/YACi/BQAgQj67AYjXxHG+JIBjPIJCgAAAAAAAAAAAAAAAAAAAADOCbwE4QP2/xz+BABOAW4AlQHq9b4ACQYe9esBL/05AuD7Bg538AjtegaGAYEBxwGc/8AAEv0eAIIIf+xyI54SKvnEASHycwkAAAAAAAAAAAAAAAAAAAAA9QnmBEIE9/8o/gMARwFmAF8BSPamADcGJPW1AWf9SALD+ykOc/Be7TMGaQGDAaQBtP84AT/9VgC1CHPseiOxE8X5LgK38YgIAAAAAAAAAAAAAAAAAAAAABYKDQWcBPn/OP4DAGcBYgAyAc/2sAAnBhf1kwGh/V4CqvvPDkTwGe3iBU8BgwGAAaf/kwFF/bYAIAnj7CsjpxS1+msCV/FzBwAAAAAAAAAAAAAAAAAAAAA0CjMF7gT5/0v+AwCBAWwAKQFO96AAKQYp9YwB3v12Apr70A7U8MztkgU3AYIBXAGT/9wBPv0uAbEJnu2UIl0VjPvGAhHxkQYAAAAAAAAAAAAAAAAAAAAAUQpYBTgF+v9f/gMAowFYAPwA6fdiACsGMPWZASH+kAKN+/UOdPGK7ksFJAGAATwBhv8fAjH9qAEeCpvuwiGmFRb8EAP98CQGAAAAAAAAAAAAAAAAAAAAAGwKewV4Bfn/dP4DAIsBUwATAaP4bQAKBqD1xwFo/qwCiPtgD8byxO8RBRYBfwEbAY3/ZwI0/RMCvAqg770gfxXG/C8DLPEkBgAAAAAAAAAAAAAAAAAAAACCCp0FrwX7/4r+AgBxAUMA4gBa+WYA/wW29dABsf7IAo77YA8Y9fLx5AQMAYAB+wCG/5sCOv1kAksLqfCCH+kUTf1qA6PxZQYAAAAAAAAAAAAAAAAAAAAAlgq+BdwF+/+g/gIAXgE+AN8A7PktAM8F1fXaAff+4gKe+2QPzPdu9MAEAwGAAdsAcf+qAkf9mwKrCxfyDh7vE4T9jQNV8uUGAAAAAAAAAAAAAAAAAAAAAKgK3wX/Bfv/tf4CAE8BNgDUAFv6x/+eBer1zAE9//gCtPtaD5j6A/ehBP8AgQG3AHX/wQJa/cAC1AvF81kcuhJ3/bcDKvOlBwAAAAAAAAAAAAAAAAAAAAC4Cv8FFwb6/8r+AgA6ATsA8AC++rv/cgUj9rYBg/8MA8/7Zg9Z/aH5gAT7AIIBlABt/78Cbv3aAikMbvVgGnARwP3oAwj0lQgAAAAAAAAAAAAAAAAAAAAAxwoeBiUG+v/d/gIATQE9APgABftP/0sFHPaYAcb/GAPw+/QOef+9+1kE9wCDAXQAav+xAnr97ALvC1j3IRggELL9IwTc9JAJAAAAAAAAAAAAAAAAAAAAANYKOwYpBvr/7/4CAFYBLAAAAVH7Sv8oBTz2gAEIABsDG/xGDjoBhP0rBPUAgwFPAG7/nwKF/fIC3Asa+ZoVyw4U/mMEnfWSCgAAAAAAAAAAAAAAAAAAAADkCloGIgb5//7+AQBrAR4AJAGV+1r/CwVu9mYBTQAXA0j8pw3RAib/9AP3AIMBKQB2/4ECj/3pArELwfrJEnUNkP6uBEv2mQsAAAAAAAAAAAAAAAAAAAAA7wp7BhIG+v8L/wEATAEFAOgAvvuS/+4Eq/ZRAZYADgN1/OAM1AN4ALQD+gCDAQEAfv9aAp391QKIC0/8rw8aDET/AwXr9nYMAAAAAAAAAAAAAAAAAAAAAPkKnAb4Bfn/Fv8BAHIB/v8aAd77af/FBNv2NAHbAAADovzJC1EEOwFpA/oAhAHc/3j/SAKd/bcC3Qq2/VUM2gqO/1EFgvdQDQAAAAAAAAAAAAAAAAAAAAAEC7sG1QX4/yD/AQBPAQAAOgEi/If/oAQK9x0BIAHvAtH8AwsTBU0CFAP3AIQBtv9l/04Ctf2SAoAK3v7DCMIJDwCrBRP4LQ4AAAAAAAAAAAAAAAAAAAAAEQvZBqkF9/8o/wEAJwEJAGgBWfyA/34ESfcXAWUB3QL9/LoJ7ATEArgC9ACEAZD/Zf/rAZr9aAIECvj/BwXTCGEAEAad+AUPAAAAAAAAAAAAAAAAAAAAABwL9wZ2Bfj/Lv8BAAMBHQBSAZD8pv9XBJT3EAGrAccCMP2/CR4FcwNXAvQAhgFs/4D/gwGE/TkCrQkfATMBIAjeAHUGH/nMDwAAAAAAAAAAAAAAAAAAAAAkCxcHPAX3/zH/AgDjADgAZAHO/M3/LgTA9wEB7QGtAm79/wcMBDsD9QHyAIYBSf+N/0cBgP0FAloJQwJf/Z0HUwHcBpX5hRAAAAAAAAAAAAAAAAAAAAAAKgs1B/sE9/80/wMA2QBeAG8BEf3g/w8E8PfqACgCkAKz/fwGjQNhA5QB8ACGASb/mv/kAHL9zAH7CFUDtPkYB7EBTwf6+TIRAAAAAAAAAAAAAAAAAAAAADALUwe2BPf/N/8EAKsAhQBxAVX9HwD7Ayn44ABgAnQC+v0RBuMCcwM4AfAAhwEB/53/igBX/ZABpAhxBGr2rAY8AswHTvrPEQAAAAAAAAAAAAAAAAAAAAA0C3IHbAT3/zr/BQBlAK4AYAGg/UUA2gOF+NkAkQJZAkH+aQUiAnoD4wDvAIgB3v6B/0gAQ/1UAfEHiwWx85sGpwI1CI36XBIAAAAAAAAAAAAAAAAAAAAANguSBx8E+P89/wUALADXAEkB2v11AMADqvjEALoCPgKI/qwEOAFYA5kA7gCJAbv+g////yj9GgH9BocGpPHIBh0DnQi5+tQSAAAAAAAAAAAAAAAAAAAAADkLswfPA/j/Pv8GAOz/BgE8ARb+rACmAwL5wgDYAiQC0/4FBFkAPwNcAO0AigGW/rL/rf8L/eQA4QViBz7w+AafA/4Iz/omEwAAAAAAAAAAAAAAAAAAAAA6C9UHfwP4/z//CAC1/zwBOQFR/rcAkANO+bMA6QIMAiH/YwOj/ygDLADqAIsBcv7I/1D/8fyxAIgEDwhf7w8HBgROCdL6PxMAAAAAAAAAAAAAAAAAAAAAPAv1By4D+f8+/wkAh/9iARsBhP7uAIQDpvm5AO0C8wFw/78CT/8sAwoA5gCKAU3+0P8W/9n8gQBMA5UI4O4RB6MEkQnC+i8TAAAAAAAAAAAAAAAAAAAAAD0LFAjfAvr/Pv8KAET/nQHqAMf+JQFvA/r5twDmAtwBwf/nAeL+EQP4/+IAigEs/tz/xP66/FcAFwL2CJ7uGwcqBboJpvoaEwAAAAAAAAAAAAAAAAAAAAA8CzIIkQL6/z//DADH/usB0wAF/20BZwNG+rMA0gLGARIAFwH9/iMD9P/cAIoBCf74/3f+l/w0ANwAGAl+7ksHpAXpCYL6FBMAAAAAAAAAAAAAAAAAAAAAPAtSCEYC+/8//wwAvf4EAqkAQP+gAV0DofrDALQCsAFaAEoAMv8ZA/n/1ACLAeP9EgA0/oX8GwCk/woJbu6PB/EFBwpa+hkTAAAAAAAAAAAAAAAAAAAAAD0Ldgj+Afz/Qv8NAN3+AwJ1AIT/qwFIA+v6wwCMAp4BoQBh/3P/9gIFAMkAjgG3/SsA2v1y/AwAev7hCGDu0gcKBgUKLPoSEwAAAAAAAAAAAAAAAAAAAABAC5wIuQH8/0X/DQAj/wsCkwDR/9YBSAMu+8sAWwKOAegAiv6e/6ECGAC4AJABjf02AHb9avwEAIP9iAhP7hUIMgYOCvr5ABMAAAAAAAAAAAAAAAAAAAAARgvDCHkB/P9I/w0AOv8RAnsANwACAkYDdvvJACMCgQEzAcj9nv9EAjIApwCTAWb9SgAN/Vv8AQC1/BoINe5XCEUGBQrE+ekSAAAAAAAAAAAAAAAAAAAAAEoL6Qg+Af3/Sv8OACb/MQJSAKIANQJLA7f74ADmAXYBgAH5/NH/4gFSAJUAlgFB/XsAbvwn/AEAEPyVBw/ugwhLBvoJkPnREgAAAAAAAAAAAAAAAAAAAABMCw8JCAH+/0v/DgAw/zYCKwAJAVcCTAMJ/OsApQFvAckBQPwWAGsBdwCEAJkBG/2ZAAb8DPwEAIP7CQfX7Y4IKQbhCWT5xxIAAAAAAAAAAAAAAAAAAAAATws2CdYAAABK/w4ASf9FAvj/bQF0Ak8DaPzrAGUBawENAoL7RQDnAJkAdACeAfH85gCc++z7CgAX+3AGiu2HCO4FwglF+cYSAAAAAAAAAAAAAAAAAAAAAFILYAmpAAAASP8OAH//NgLe/8wBXAJCA9r86QAoAWkBRgLP+moAZwC3AGYAowHJ/AwBWPva+xYAnfroBS3tdQh2BYoJMfm+EgAAAAAAAAAAAAAAAAAAAABUC40JgQACAET/DwB1/0cCrf8uAo4CQAMj/f4A8ABnAXECLPoPABoAzgBZAKkBofxLARr7xfsoAIz6SAXG7EwIWwViCSb5gxIAAAAAAAAAAAAAAAAAAAAAVQu4CV0AAgA+/w4Aiv9AApX/hQKEAjcDc/0cAboAZQGJAtP53/+t/90ATQCvAXv8lAHl+qr7PQBK+qoEYOw4CBEFJgkl+SwSAAAAAAAAAAAAAAAAAAAAAFcL5Qk+AAMAN/8OAKD/OwJ7/+kCsAIkA4v9SgGLAGABjwIA+qn/Wf/hAEYAuAFT/PIBnPqJ+1EAP/oOBAPsMQjcBOIILPngEQAAAAAAAAAAAAAAAAAAAABXCxMKJAAEAC7/DgDc/x4Caf9GA6wCBwPr/VcBYQBYAYQCZPqV/wT/0wA/AMEBKfwyApf6dvtkABn6iAOz6xYIbgSCCD75mBEAAAAAAAAAAAAAAAAAAAAAVgtDCg0ABAAk/w0A9/8HAl7/ogPPAtsCH/5jAT4ATQFqAsz6Lv/J/rMAOQDLAfz7dAJ0+k/7dwAo+hMDcOvrBxsEEwha+UcRAAAAAAAAAAAAAAAAAAAAAFULdgr6/wQAG/8NAO//+QFn/+MDzwKzAvr9bQElAEEBRgIY+5D+u/6IADMA1QHQ+8sCS/oq+4wAHvqcAjfrsweqA6MHfPnsEAAAAAAAAAAAAAAAAAAAAABSC6wK6v8EABb/DADJ/+UBV/8kBMoCgAIE/nABFwA5ASAC8vvZ/a3+XAAuAOMBpvtJA/z57fqkABn6OwIE63gHNwMeB6D5fhAAAAAAAAAAAAAAAAAAAAAATgvkCt7/BQAV/wwAmP/JAT//YATIAkcCbf5eARMANgH8AVv9if29/jYAJwD2AX77HwSo+an6vQAn+ukB0+o5B9UChAbC+fEPAAAAAAAAAAAAAAAAAAAAAEoLHgvV/wMAF/8MAHL/zwGB/4wE4AIFAmv+YAESADcB1gEZ/tD9xf4dAB0ADAJf+0QFBflM+tgAdfqlAaHq4AacAtsF3vlBDwAAAAAAAAAAAAAAAAAAAABIC1YL0P8CABn/CwBw/8cBmP+kBNUCuwGR/mABDgA5AakBh/7l/bj+EAAOACYCSvu7BmD4yPn3ALD6bgFz6oQGTgIlBfP5bw4AAAAAAAAAAAAAAAAAAAAARwuPC8z/AAAd/wsAfP+3Aef/wwSzAnABlv5pAQcAOwF1Adj+h/2C/hAA+f9CAkH7Gwiw9zH5GgHS+kYBTupABu4BbQT9+XUNAAAAAAAAAAAAAAAAAAAAAEkLyQvL/wAAIf8KAID/pQH//7kEugIuAZP+egH//z4BPwHu/qP9Z/4bAN//XAJI+y4KqPZU+D8BLvsKATrq/gXQAcoD+PlmDAAAAAAAAAAAAAAAAAAAAABLCwIMzf///yT/CgB5/4UBEQC0BKYCAwFT/4cB/P8+AQcBEP+C/VL+MgDB/3gCWPuDDIP1SvdiAYb7yQBF6r0FoQFEA935VwsAAAAAAAAAAAAAAAAAAAAATAs6DND/AAAo/wkAgf9mAfn/swR/AuUA7/5OAfj/PgHPAEP/eP0y/lEAoP+YAmz7vA1P9Cv2gQHC+4cAeOqaBWYBzwKm+UgKAAAAAAAAAAAAAAAAAAAAAE4LcQzU////K/8IAJX/UQEvAJgEbgLJAJL+lAHw/z8BmQA6/4n9/v1yAHr/vAKD+8sOkPNd9Z8BBfxFANfqkAVOAWYCT/k6CQAAAAAAAAAAAAAAAAAAAABTC6cM2v/9/y3/CAC3/zYBbQCGBFgCswCb/qAB5/9AAWUAO/+B/dv9iwBW/+ECn/sYD/bzgvW+AUz8DgBc648FOgEMAtX4NAgAAAAAAAAAAAAAAAAAAAAAWgvcDOD//f8v/wcA6P8VAYUAYAQpArIALf+jAeL/QAExAC3/fP3B/ZcANv8HA8L7DA9i9YP24QGO/M3//OuJBQ0BzwE5+EoHAAAAAAAAAAAAAAAAAAAAAF8LEA3n//z/L/8GAB0A8gCTAEMECQKyAFP/ggHd/0AB/v8x/3n9qf2VABn/JwPr+zEP2/d1+AUC7fyi/6zseQXnAJgBgveIBgAAAAAAAAAAAAAAAAAAAABjC0QN7f/8/y//BQBaAM4AoAA0BNcBwwBd/4IB1/9AAcv/Pf+A/ZH9iAD7/kEDHPwxD7763vomAkX9ff9j7VwFtQB9Ab321gUAAAAAAAAAAAAAAAAAAAAAZwt3DfP//P8v/wUAigCwAJwAJgTAAc4Ag/9tAdL/QQGa/0b/if2F/XkA3P5TA1X81w1B/vD9PgKz/W7/Fe49BZUAXQEE9lAFAAAAAAAAAAAAAAAAAAAAAGsLqg33//z/Lf8EAMAAowC5ABEEkgHbAHP/cwHM/0IBav9M/439df1uALz+XAOV/PINHACo/0wC/v1f/6ruOAVAAEMBc/UVBQAAAAAAAAAAAAAAAAAAAABvC9oN+//7/yv/BADZAJYA0wATBI0B+wD//gsByP9DAUP/UP+Z/WT9aQCg/l0D0vxpDZ0BIAFTAl/+Qf8A700FDABJAST1AgUAAAAAAAAAAAAAAAAAAAAAcgsCDv3/"}};var{sin:Xg,cos:K2,max:Ld,min:Z2,PI:Yg}=Math,Id=Yg/180,Fd={};for(let[i,e]of Object.entries(Vg)){let t=atob(e.d),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);Fd[i]={q0:e.q0,n:e.n,d:new Int16Array(n.buffer)}}var Qg=44,$2={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function UA(i,e,t,n){let s=Ld(0,Z2(e.n-1.001,(t-e.q0)*60)),r=s|0,a=s-r,o=r*Qg,c=o+Qg,l=e.d,h=f=>(l[o+f]+(l[c+f]-l[o+f])*a)/4e3,A=n>0;for(let f=0;f<41;f++)i[f]=0;for(let f=0;f<11;f++)i[f]=h(f);for(let f=0;f<7;f++)i[(A?S.L:S.R)+f]=h(11+f),i[(A?S.R:S.L)+f]=h(18+f);for(let f=0;f<4;f++)i[(A?S.AL:S.AR)+f]=h(25+f),i[(A?S.AR:S.AL)+f]=h(29+f);if(!A)for(let f of[S.px,S.pyaw,S.proll,S.cyaw,S.croll,S.hyaw,S.L,S.R])i[f]=-i[f];return[h(41)*n,h(42),h(43)*n]}function Wg(i,e){let t=tn(),n=UA(t,i,0,e),s=e>0?S.R:S.L,r=K2(n[2]),a=Xg(n[2]);return[-(n[0]+r*t[s]+a*t[s+2]),-(n[1]-a*t[s]+r*t[s+2])]}var qg=tn();function jg(i,e,t){let n=UA(t,i.c,e,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&e<-.12){let s=1-Ue(-.4,-.12,e),r=UA(qg,i.run,e,i.s);Hg(t,t,qg,s),n[0]=Pt(n[0],r[0]+i.ro[0],s),n[1]=Pt(n[1],r[1]+i.ro[1],s),n[2]=Pt(n[2],r[2],s)}return n}function Jg(i,e){let t=$2[i],n=Fd[t.clip],s={type:i,W:t,c:n,s:e,run:t.run&&Fd[t.run]},r=tn(),a=UA(r,n,0,e),o=e>0?S.R:S.L;return s.fix={y:t.h-r[o+1],pitch:t.pitch*Id-r[o+3],yaw:t.yaw*Id-(r[o+4]+(e>0?-1:1)*a[2]),roll:t.roll*Id-r[o+5]*.6,knee:t.knee},s.o=Wg(n,e),s.run&&(s.ro=Wg(s.run,e)),s}function Kg(i,e,t){let{W:n,s}=i,r=i.fix,a=s>0?S.R:S.L,o=s>0?S.L:S.R,c=Ue(-.13,-.015,t)*(1-Ue(.05+(n.hold||0),.34+(n.hold||0),t)),l=Ue(-.075,-.005,t)*(1-Ue(0,.09,t)),h=Ue(-.13,-.015,t)*(1-Ue(.1,.46,t)),A=Ue(.01,.2,t)*(1-Ue(.34,.62,t));e[a+1]+=r.y*l+n.rise*A,e[a+3]+=r.pitch*h,e[a+4]+=r.yaw*c,e[a+5]=Pt(e[a+5],n.roll*Yg/180,c),e[a+6]+=r.knee*Ue(-.16,-.02,t)*(1-Ue(.1,.36,t)),e[a]+=s*n.across*A,e[a+1]=Ld(e[a+1],Wt*.95+Ld(0,Xg(e[a+3]))*.105),i.type==="outside"&&(e[S.cyaw]+=s*.16*A,e[S.proll]+=0),i.type==="chip"&&(e[S.cpitch]-=.14*Ue(-.1,.02,t)*(1-Ue(.2,.5,t)),e[a+3]-=.5*Ue(0,.1,t)*(1-Ue(.3,.5,t)))}var{sin:Xn,cos:OA,abs:kd,min:Ci,max:Yn,PI:ks,atan2:eM,hypot:vP,sign:Ud}=Math,Lr=U,sc=ln,tM=new Lr(1,0,0),ev=new Lr(0,1,0),nM=new Lr(0,0,1),Zg=35*ks/180,qn=ql("M").rest,ic=1.17,Io=Object.fromEntries(Ti.names.map((i,e)=>[i,e])),Lo=Wt*ic,GA=new qe,jn=i=>new sc().setFromAxisAngle(tM,i),ma=i=>new sc().setFromAxisAngle(ev,i),xs=i=>new sc().setFromAxisAngle(nM,i),At=(i,e,t)=>new Lr(i,e,t);function NA(i,e){let t=i.clone().negate().normalize(),n=new Lr().crossVectors(t,e).normalize(),s=new Lr().crossVectors(n,t);return GA.makeBasis(n,t,s),new sc().setFromRotationMatrix(GA)}function nc(i,e){let t=i.length;if(e<=i[0][0])return i[0][1];if(e>=i[t-1][0])return i[t-1][1];let n=0;for(;e>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=t-1)return s(t-2);let m=s(d-1),g=s(d);return m*g<=0?0:2*m*g/(m+g)},a=i[n+1][0]-i[n][0],o=(e-i[n][0])/a,c=i[n][1],l=i[n+1][1],h=r(n)*a,A=r(n+1)*a,f=o*o,u=f*o;return c*(2*u-3*f+1)+h*(u-2*f+o)+l*(3*f-2*u)+A*(u-f)}function $g(i,e,t,n,s,r){let a=e.clone().sub(i),o=a.length(),c=(n+s)*.998,l=1;o>c&&(r&&(l=Ci(r,o/c)),o=Ci(o,c*l)),n*=l,s*=l,a.normalize();let h=(o*o+n*n-s*s)/(2*o),A=Math.sqrt(Yn(0,n*n-h*h)),f=t.clone().addScaledVector(a,-t.dot(a));return f.lengthSq()<1e-4&&f.set(0,0,1).addScaledVector(a,-a.z),f.normalize(),{mid:i.clone().addScaledVector(a,h).addScaledVector(f,A),end:i.clone().addScaledVector(a,o),p:f}}function iM(i,e){let t=i.P,n=t.bones;qn=ql(t.kind||"M").rest,i.keeperSet||(t.set(tn(),0,0,0),i.keeperSet=1),t.group.position.set(0,0,0),t.group.rotation.set(0,0,0),t.tilt.position.set(0,0,0),t.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=e,a=s.clone().slerp(r,.5),o=(m,g,p,y)=>{n[m].position.copy(qn[m]).sub(qn[g]).applyQuaternion(p).add(n[g].position),n[m].quaternion.copy(y)};n[0].position.copy(e.hip).divideScalar(ic),n[0].quaternion.copy(s),o(1,0,s,a),o(2,1,a,r);let c=n[2].position.clone().add(At(0,.36,0).applyQuaternion(r)),l=e.look.clone().divideScalar(ic).sub(c).normalize(),h=At(0,1,0).applyQuaternion(r).lerp(ev,.35).normalize(),A=new Lr().crossVectors(h,l).normalize(),f=new Lr().crossVectors(l,A);GA.makeBasis(A,f,l);let u=new sc().setFromRotationMatrix(GA),d=r.angleTo(u);d>1.05&&(u=r.clone().slerp(u,1.05/d)),e.nod&&u.multiply(jn(e.nod)),o(3,2,r,r.clone().slerp(u,.45)),o(4,3,n[3].quaternion,u);for(let m of["L","R"]){let g=m==="L"?1:-1,p=Io["arm"+m],y=e.hands[m],v=qn[p].clone().sub(qn[2]).applyQuaternion(r).add(n[2].position),x=y.p.clone().divideScalar(ic),w=x.clone().sub(v).normalize(),M=Ue(.4,.52,x.distanceTo(v));v.addScaledVector(w,.045*M),x.addScaledVector(w,-.055);let b=$g(v,x,y.pole,qn[Io["fore"+m]].distanceTo(qn[p]),qn[Io["hand"+m]].distanceTo(qn[Io["fore"+m]]),1.07),E=b.p.clone().negate(),D=xs(-g*Zg);n[p].position.copy(v),n[p].quaternion.copy(NA(b.mid.clone().sub(v),E)).multiply(D),n[p+1].position.copy(b.mid),n[p+1].quaternion.copy(NA(b.end.clone().sub(b.mid),E)).multiply(D),n[p+2].position.copy(b.end),n[p+2].quaternion.copy(n[p+1].quaternion),n[p+2].scale.setScalar(1.26);let B=e.feet[m],P=Io["thigh"+m],F=qn[P].clone().sub(qn[0]).applyQuaternion(s).add(n[0].position),N=$g(F,B.p.clone().divideScalar(ic),B.pole,qn[P].distanceTo(qn[P+1]),qn[P+1].distanceTo(qn[P+2]));N.mid.y<.075&&(N.mid.y=.075),N.end.y<.06&&(N.end.y=.06),n[P].position.copy(F),n[P].quaternion.copy(NA(N.mid.clone().sub(F),N.p)),n[P+1].position.copy(N.mid);let R=NA(N.end.clone().sub(N.mid),N.p);n[P+1].quaternion.copy(R);let H=B.q.clone().slerp(R.clone().multiply(jn(B.toe??.55)),B.free||0);n[P+2].position.copy(N.end),n[P+2].quaternion.copy(H),o(P+3,P+2,H,H),!B.free&&B.heel>0&&n[P+3].quaternion.multiply(jn(-Ci(B.heel,.7)));let V=Io["clav"+m];n[V].position.copy(qn[V]).sub(qn[2]).applyQuaternion(r).add(n[2].position),n[V].quaternion.copy(r).slerp(n[p].quaternion.clone().multiply(xs(g*Zg)),.12*M)}ed(n,t.kind||"M",1)}function VA(i){let{x:e,z:t,time:n,ball:s}=i,r=i.crouch||0,a=i.hop||0,o=Xn(ks*li(a/.8)),c=Ue(.72,1,a),l=(1-Ue(0,.3,a))*(i.calm??1),h=n*4.4,A=Xn(h)*l,f={feet:{},hands:{}},u=.24+.07*c+.05*r,d=.8-.075*c-.1*r+.012*OA(h*2)*l;f.hip=At(e+.045*A,d+.075*o,t-.1-.03*c);let m=.42+.1*c+.12*r;f.pq=xs(-.035*A).multiply(jn(.34+.08*c+.1*r)),f.cq=xs(.03*A).multiply(jn(m)),f.look=s||At(e,1,t+9);for(let[g,p]of[["L",1],["R",-1]]){let y=Yn(0,-p*A-.25)*.05*l,v=.16+.18*c+y*5;f.feet[g]={p:At(e+p*(u+0),Lo+Xn(v)*.115+y+.06*o,t),q:ma(p*.26).multiply(jn(v)),heel:v,pole:At(p*.32,0,1),free:0},f.hands[g]={p:At(e+.03*A+p*(.33+.05*c),.8+.02*Xn(h+p)*l-.03*c+.05*o,t+.42),pole:At(p*.75,-.65,-.25)}}return f}var zd=(i,e,t)=>({p:i.p.clone().lerp(e.p,t),q:i.q.clone().slerp(e.q,t),pole:i.pole.clone().lerp(e.pole,t),free:Pt(i.free||0,e.free||0,t),heel:Pt(i.heel||0,e.heel||0,t),toe:e.toe??i.toe});function sM(i){let{x:e,z:t,time:n,t:s,D:r,G:a,ball:o}=i,c=Ud(a.x-e)||1,l=s/r,h=Yn(0,s-r),A=kd(a.x-e),f=Yn(.16,Ci(2.35,a.y)),u=c>0?"L":"R",d=c>0?"R":"L",m={feet:{},hands:{}},g=VA({...i,hop:1,crouch:.25}),p=Yn(.32,Ci(1.62,eM(A-.12,f-.52))),y=.99,v=At(a.x-c*y*Xn(p),Yn(.24,f-y*OA(p)),a.z-.16),x=v.y,w=Ci(.42,.1+.17*A),M=.72,b=kd(v.x-g.hip.x)*1.45/r,E=l<=0?0:l<M?1.0069*l*l:.522+1.707*(l-M),D=Ci(.6,b*.17),B=Pt(g.hip.x,v.x,Ci(1,E))+c*D*(1-Math.exp(-h/.17)),P=g.hip.y,F=.185,N=l<1?nc([[0,P],[.3,Ci(P,.66)-.03*(1-x)],[M,Pt(.58,x,.6)],[1,x]],l):0,R=l<1?0:(x-Pt(.58,x,.6))/(r*.28)*.16,H=x+R*h-4.9*h*h,V=(R+Math.sqrt(Yn(0,R*R+19.6*Yn(0,x-F))))/9.8;l>=1&&(N=h<V?Yn(F,H):F+.035*Xn(ks*li((h-V)/.22))*li(x-.2)),m.hip=At(B,N,Pt(g.hip.z,v.z,Ue(.05,1,l))+.05*Ue(0,.4,h));let L=Ue(0,V+.05,h),Y=Ue(V+.05,V+.55,h),O=1.5,J=p+(O-p)*L,ne=nc([[0,0],[.18,.09],[.42,.36],[M,.73],[1,1]],l),be=nc([[0,0],[.18,.2],[.42,.54],[M,.86],[1,1.03]],l),Ie=c*(.42*Ue(.05,.5,l)*(1-.45*Ue(.6,1,l))+.3*L),K=Xn(ks*li(l))*0;m.pq=xs(-c*(l<1?p*ne:Pt(p,O+.03,L))).multiply(ma(Ie*.8)).multiply(jn(Pt(.42,.1,Ue(.25,.9,l))+.1*L+.1*Y)),m.cq=xs(-c*(l<1?p*be:Pt(p*1.03,O-.1,L)-.16*Y)).multiply(ma(Ie)).multiply(jn(Pt(.52,-.04,Ue(.25,.95,l))+.12*L+.16*Y));let le=(wn,...z)=>At(...z).applyQuaternion(wn).add(m.hip),ye=(wn,...z)=>At(...z).applyQuaternion(wn),Be=e+c*Pt(.31,.31+w,Ue(0,.24,l)),me=nc([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],l),Je=Xn(ks*li(l/.24))*.05,Kt={p:At(Be+c*Xn(me)*.03,Lo+Xn(Ci(me,1.3))*.135+Je,t+.04*Ue(0,.3,l)+(1-OA(me))*.1),q:ma(c*Pt(.26,.72,Ue(0,.24,l))).multiply(jn(me)),heel:me,pole:At(c*.75,.1,1),free:0},Ve={p:le(m.pq,c*.07,-.86+.05*li(h/.3)+.1*Y,-.13-.1*Y),q:m.pq.clone(),pole:ye(m.pq,c*.15,0,1),free:1,toe:.85};m.feet[u]=zd(Kt,Ve,Ue(.76,1.02,l));let vt=nc([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],l),Bt={p:At(e-c*.31+c*.03*Ue(.3,.6,l),Lo+Xn(Ci(vt,1.3))*.135,t+(1-OA(vt))*.1),q:ma(-c*.2+c*.35*Ue(.1,.5,l)).multiply(jn(vt)),heel:vt,pole:At(-c*.1+c*.35*Ue(.1,.5,l),.05,1),free:0},ot=Ue(.62,1.05,l)*(1-.55*Ue(V*.4,V+.12,h)),yn={p:le(m.pq,-c*(.13+.1*ot-.1*L),-.8+.4*ot+.12*Y,-.1+.24*ot+.16*L),q:m.pq.clone(),pole:ye(m.pq,-c*(.55-.35*L),.35,1),free:1,toe:.75};m.feet[d]=zd(Bt,yn,Ue(.5,.86,l));let Zt=Ue(.22,.97,l),$n=Ue(.3,1,l),kt=Xn(ks*li(l/.42))*.1,Li=ye(m.pq,1,0,0),on=le(m.cq,0,y,.16),ei=l<1?a.clone().add(At(m.hip.x-v.x,m.hip.y-v.y,m.hip.z-v.z).multiplyScalar(1-Ue(.75,1,l))):on.clone(),wi=Ue(0,.12,h);l>=1&&ei.copy(a).add(At(m.hip.x-v.x,m.hip.y-v.y,0)).lerp(on,wi);for(let[wn,z,Ai]of[[u,c,Zt],[d,-c,$n]]){let It=g.hands[wn].p.clone().sub(g.hip).applyQuaternion(xs(-c*p*be*.7)).add(m.hip);It.y-=kt,It.z-=kt*.4;let Tt=ei.clone().addScaledVector(Li,z*.095).addScaledVector(ye(m.cq,0,1,0),z===c?.02:-.02);if(i.held)Tt.copy(ei).addScaledVector(Li,z*.12).lerp(le(m.cq,z*.12,.34,.36),Ue(.03,.4,h));else{let de=le(m.cq,z*.1,z===c?.88:.8,z===c?.2:.3);de.y=Yn(z===c?.1:.13,de.y),Tt.lerp(de,Y)}Tt.y=Yn(.105,Tt.y),m.hands[wn]={p:It.lerp(Tt,Ai).addScaledVector(ye(m.cq,-z*.25*(z===c?0:1),.25,1),.24*Xn(ks*Ai)),pole:At(z*.6,-.6,-.35).lerp(ye(m.cq,z*.55,-.2,-.75),Zt)}}return m.look=l<1?a.clone().lerp(o||a,.6):i.held?a.clone().lerp(At(m.hip.x,1,t+8),Ue(.3,.6,h)):(o||a).clone(),m.nod=i.sad?.35*Y:0,l>=1&&m.look.distanceTo(m.hip)>12&&m.look.copy(a),m}function rM(i){let{x:e,z:t,t:n,D:s,G:r,time:a}=i,o=n/s,c=VA({...i,hop:1,crouch:.1}),l=Ue(.15,1,o),h=Yn(.14,Ci(2.6,r.y)),A=Yn(-.9,Ci(.9,r.x-e)),f=Ud(A)||1,u=1-Ue(.35,.95,h),d=Ue(1.45,2,h),m={feet:{},hands:{}},g=Yn(0,r.z-t-.5)*.85*l,p=i.held?0:Ue(.35,.9,n-s),y=Ue(.05,.8,o)*A*.72,v=d*Yn(0,h-1.86)*Xn(ks*li((n-s*.45)/(s*1.1+.12))),x=Xn(ks*li(o/.55))*.07*d;m.hip=At(c.hip.x+y,Pt(Pt(c.hip.y,.88,d*l),.47,u*l)-x+v,c.hip.z+.08*u*l+.06*d*l+g);let w=-A*.22*l;m.pq=xs(w*.6).multiply(jn(Pt(Pt(.42,.12,d*l),.55,u*l))),m.cq=xs(w).multiply(jn(Pt(Pt(.52,-.05,d*l),1.02,u*l)));for(let[M,b]of[["L",1],["R",-1]]){let E=b===f,D=E?Ue(.02,.34,o):Ue(.34,.72,o),B=Xn(ks*li(E?o/.34:(o-.34)/.38))*.05,P=u*l*(E?0:1),F=Pt(.34,.15,l)+.9*P+.8*d*li(v*6),N=d*li(v*5)*(E?1:0);m.feet[M]={p:At(e+b*Pt(.31,.23,l)+y*D,Lo+Xn(Ci(F,1.3))*.13+B+v+.22*N,t-.34*P+.08*N+g),q:ma(b*.24).multiply(jn(F)),heel:F,pole:At(b*Pt(.32,.5,u*l),-.6*P,1),free:li(v*6)*.8,toe:.6};let R=(...L)=>At(...L).applyQuaternion(m.cq).add(m.hip),H=m.hip.clone().add(At(b*.31,.02,.5)),V=At(r.x+b*(i.held?.12:.1),h,r.z-.02);V.y=Yn(.11,V.y),i.held&&V.lerp(R(b*.12,.34,.36),Ue(.03,.35,n-s)),m.hands[M]={p:c.hands[M].p.clone().add(At(y,0,0)).lerp(V,l).lerp(H,p),pole:At(b*Pt(.7,.45,d),-.65,-.25)}}return m.look=i.held?At(m.hip.x,1,t+8):i.ball?At(i.ball.x,i.ball.y,Yn(i.ball.z,t+1.1)):r.clone(),m}function HA(i,e,t){if(t<=0)return i;if(t>=1)return e;let n={hip:i.hip.clone().lerp(e.hip,t),pq:i.pq.clone().slerp(e.pq,t),cq:i.cq.clone().slerp(e.cq,t),look:i.look.clone().lerp(e.look,t),nod:Pt(i.nod||0,e.nod||0,t),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(e.hands[s].p,t),pole:i.hands[s].pole.clone().lerp(e.hands[s].pole,t)},n.feet[s]=zd(i.feet[s],e.feet[s],t);return n}function aM(i,e,t){let n=Ud(e.go?.G.x-e.x)||1,s=i.hip,r=Pt(s.x,e.upX??s.x,.4),a=s.z+.05,o={hip:At(r-n*.12,.45,a),pq:xs(-n*.42).multiply(jn(.62)),cq:xs(-n*.34).multiply(jn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[c,l]of[["L",1],["R",-1]]){let h=l===n;o.hands[c]={p:At(r+n*(h?.5:.12),.11,a+(h?.34:.46)),pole:At(l*.6,.2,-.4)},o.feet[c]=h?{p:At(r-n*.1,Lo+.1,a-.42),q:jn(1.2),heel:1.2,pole:At(n*.4,-.5,1),free:0}:{p:At(r-n*.42,Lo,a+.02),q:ma(-n*.3).multiply(jn(.1)),heel:.1,pole:At(-n*.5,.2,1),free:0}}return HA(HA(i,o,Ue(0,.52,t)),VA({...e,x:e.upX??s.x,z:e.upZ??e.z,hop:0}),Ue(.44,1,t))}function tv(i,e){let t=e.q===void 0?0:e.q<0?li((e.q+.3)/.3):1,n={...e,hop:t},s=VA(n);if(e.go&&e.go.t>0){let o={...e,...e.go},c=kd(o.G.x-e.x),l=e.go.dive??c>(o.G.y<.6?.55:.72)?sM(o):rM(o);s=HA(s,l,Ue(0,.07,o.t)),e.up>0&&(s=aM(s,e,e.up))}let r=i.last,a=r?e.time-r.time:9;if(a>0&&a<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:e.time}),i.last={time:e.time,hip:s.hip.clone()},i.fade){let o=Ue(0,.13,e.time-i.fade.at);o>=1||e.time<i.fade.at?i.fade=null:s=HA(i.fade.from,s,o)}if(e.grab&&e.go&&!e.held)for(let[o,c]of[["L",1],["R",-1]])s.hands[o].p.lerp(e.grab.p.clone().addScaledVector(At(1,0,0).applyQuaternion(s.cq),c*.1),e.grab.w);iM(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(At(0,0,.05).applyQuaternion(s.cq))}var{ss:He,mix:vi,angle:nv}=Co,{sin:ga,cos:iv,max:ss,min:Pi,PI:hr,exp:oM,atan2:lM}=Math,Bi={scene:null},sv=new U(0,1,0),Fr=class{constructor(e){this.pl=new To(e),Bi.scene.add(this.pl.group),this.pose=tn(),this.t=tn(),this.b=tn(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(e,t){this.time+=t;let n=this.t,s=e.act,r=e.v,a=iv(e.yaw),o=ga(e.yaw),c=e.vx*o+e.vz*a,l=e.vx*a-e.vz*o,h=ss(r,.01);e.ph=(e.ph+hd(r)*t*(r>.15?1:0))%1;let A=null,f=0,u=He(.25,1.1,r),d=e.gk?1:Bi.sim&&Bi.sim.ball.owner&&Bi.sim.ball.owner.team!==e.team?.35:.08;bn(n,this.time,e.id,d*(e.gk?.9:.8)),u>0&&(cd(this.b,r,l/h,c/h,e.ph,{low:e.gk?.8:0}),Ls(n,n,this.b,u)),n[S.croll]-=e.lean*.2*u,n[S.proll]-=e.lean*.13*u,n[S.px]+=e.lean*.05*u;let m=30;if(this.sp=(this.sp||0)+((e.sprint?1:0)-(this.sp||0))*Pi(1,t*7),this.sp>.02&&(n[S.cpitch]+=.13*this.sp*u,n[S.ppitch]+=.05*this.sp*u,n[S.hpitch]-=.12*this.sp*u,n[S.AL+3]+=.25*this.sp*u,n[S.AR+3]+=.25*this.sp*u),!s&&Bi.sim){let v=Bi.sim.ball,x=nv(e.yaw,lM(v.x-e.x,v.z-e.z));n[S.hyaw]+=ss(-1,Pi(1,x))*.7,v.owner===e&&(n[S.hpitch]+=.16*u)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let v=ns[s.style],x=Aa[s.style],w=s.t<v?(s.t-v)*1.25:s.t-v,M=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=Jg({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=Bi.sim.spot(e,s));let b=this.K,E=jg(b,w,this.b),D=E[0]-b.s*b.W.side,B=E[1]+b.W.fwd-.02,P=iv(M),F=ga(M);if(Kg(b,this.b,w),s.rise>.06){let N=He(-.2,-.01,w)*(1-He(.05,.32,w)),R=b.s>0?S.R:S.L,H=this.b;H[R+1]+=Pi(.8,s.rise)*N,H[S.croll]+=(b.s>0?1:-1)*.42*Pi(1,s.rise/.6)*N,H[S.proll]+=(b.s>0?1:-1)*.3*Pi(1,s.rise/.6)*N,H[S.cpitch]-=.16*N,H[R+6]+=.35*N}f=He(0,Pi(.1,v*.55),s.t)*(1-He(x-.24,x,s.t)),Ls(n,n,this.b,f),A=[this.hit[0]+P*D+F*B,this.hit[1]-F*D+P*B,M+E[2]],m=90;break}case"header":{let v=s.C,x=s.t,w=He(v*.3,v,x)*(1-He(v+.04,v+.34,x)),M=He(v*.25,v*.8,x)*(1-He(v*.86,v*1.12,x)),b=He(v*.84,v*1.1,x)*(1-He(v+.12,v+.42,x)),E=He(0,v*.22,x)*(1-He(v*.28,v*.55,x))+He(v+.28,v+.36,x)*(1-He(v+.38,s.len,x)),D=ss(0,s.lift),B=Pi(1,D/.25);f=He(0,.08,x)*(1-He(s.len-.14,s.len,x));let P=this.b;bn(P,this.time,e.id,.1),P[S.ry]=D*w,P[S.py]-=.13*E*(.4+.6*B)+ss(0,-s.lift)*w,P[S.cpitch]+=-.42*M+.62*b,P[S.ppitch]+=.16*M-.18*b,P[S.hpitch]+=-.34*M+.34*b,P[S.pz]+=-.05*M+.05*b;let F=w*B;P[S.L+2]+=-.3*F*(1-.5*b),P[S.R+2]+=-.14*F+.26*b*B,P[S.L+1]+=.2*F,P[S.R+1]+=.1*F,P[S.L+3]=1.05*F,P[S.R+3]=.75*F;for(let[N,R]of[[S.AL,1],[S.AR,-1]])P[N]=vi(P[N],.95-1.5*b,ss(M,b)*.9),P[N+1]=vi(P[N+1],.95,ss(w,M)*.9),P[N+3]=vi(P[N+3],1.25,ss(w,M));Ls(n,n,P,f),m=70;break}case"hop":{let v=s.t>0?ga(hr*Pi(1,s.t/s.len)):0;bn(n,this.time,e.id,.05),n[S.ry]=.3*v,n[S.L+3]=n[S.R+3]=.8*v,n[S.AL]=n[S.AR]=.75,n[S.AL+1]=n[S.AR+1]=-.12,n[S.AL+3]=n[S.AR+3]=1.1,n[S.hpitch]-=.12*v,m=45;break}case"fall":{let v=s.t,x=He(.04,.36,v),w=He(s.len-.52,s.len-.06,v),M=x*(1-w),b=He(.05,.24,v)*(1-He(.55,.9,v));bn(n,this.time,e.id,0),n[S.rpitch]=1.42*M,n[S.ry]=.14*M+.1*ga(hr*Pi(1,v/.36)),n[S.rroll]=s.side*.55*He(.4,.75,v)*(1-w),n[S.AL]=vi(n[S.AL],2.1,ss(b,M*.6)),n[S.AR]=vi(n[S.AR],2.2,ss(b,M*.6)),n[S.AL+1]=vi(n[S.AL+1],.55,M),n[S.AR+1]=vi(n[S.AR+1],.45,M),n[S.AL+3]=n[S.AR+3]=vi(.5,.9,M),n[S.L+2]-=.16*M,n[S.R+2]+=.1*M,n[S.L+1]+=.1*M,n[S.R+1]+=.05*M,n[S.L+3]=.9*M,n[S.R+3]=.7*M,n[S.hpitch]=-.45*M,n[S.py]-=.16*ga(hr*w),m=40;break}case"throwin":{let v=s.wait?0:s.t,x=s.C||.3,w=s.wait?0:He(0,x*.6,v)*(1-He(x*.66,x,v)),M=s.wait?0:He(x*.66,x+.06,v)*(1-He(x+.2,s.len||.72,v)),b=He(0,.2,this.hands=Pi(1,(this.hands||0)+t))*(s.wait?1:1-He(x+.15,s.len,v));bn(n,this.time,e.id,.05),n[S.hold]=b,n[S.hx]=0,n[S.hy]=s.h[0],n[S.hz]=s.h[1],n[S.spread]=.105,n[S.cpitch]+=-.36*w+.5*M,n[S.ppitch]+=.14*w-.1*M,n[S.hpitch]+=.2*w-.25*M,n[S.L+2]+=.2,n[S.R+2]-=.2,n[S.R+3]+=.55*ss(w,M),n[S.R+1]+=.05*ss(w,M),m=60;break}case"claim":{let v=s.C,x=s.t,w=He(v*.25,v,x)*(1-He(v+.06,v+.36,x)),M=He(v*.15,v*.85,x)*(1-He(s.len-.2,s.len,x)),b=He(0,v*.2,x)*(1-He(v*.25,v*.5,x));bn(n,this.time,e.id,.35*(1-M)),n[S.ry]=s.lift*w,n[S.py]-=.12*b,n[S.hold]=M,n[S.hx]=0,n[S.hy]=vi(1.25,s.by-s.lift*w,M),n[S.hz]=.24,n[S.spread]=.1,n[S.hpitch]=-.35*M,n[S.L+2]+=.2*w,n[S.L+1]+=.3*w,n[S.L+3]=.3*w,m=60;break}case"trap":jl(n,{foot:-1,bx:-.05,bz:.34},.15),n[S.hpitch]+=.18,m=40;break;case"head":{let v=Pi(1,s.t/s.len),x=Math.sin(hr*v);n[S.py]+=.34*x,n[S.cpitch]+=(v<.42?-.34*He(0,.4,v):-.34+.95*He(.42,.58,v))*(1-He(.75,1,v)),n[S.AL]+=.9*x,n[S.AR]+=.9*x,m=50;break}case"poke":jl(n,{foot:-1,bx:-.06,bz:.55},s.t),m=45;break;case"slide":Ls(n,n,pd(this.b,s,s.t),1),m=40;break;case"stumble":md(n,s.t);break;case"dive":fd(n,{dir:s.dir,high:s.high},s.t),m=60;break;case"hold":ud(n,He(0,.12,s.t));break;case"throw":Ls(n,n,dd(this.b,s.t),He(0,.08,s.t)),m=45;break;case"step":gd(n,s.t,s.side),m=50;break;case"drag":{let v=s.t/s.len,x=He(.02,.18,v)*(1-He(.36,.55,v));n[S.R+1]+=.17*x,n[S.R+2]=vi(n[S.R+2],.34-.22*He(.12,.4,v),x),n[S.R+3]=vi(n[S.R+3],-.25,x),n[S.py]-=.07*x,n[S.cpitch]+=.16*x,n[S.hpitch]+=.22*x,n[S.AL+1]+=.7*x,n[S.AR+1]+=.7*x,m=45;break}case"meg":jl(n,{foot:-1,bx:-.04,bz:.5},s.t),m=50;break;case"rain":{let v=s.t/s.len,x=He(0,.22,v)*(1-He(.45,.9,v)),w=He(.18,.4,v)*(1-He(.5,.8,v));n[S.cpitch]+=.42*x,n[S.hpitch]-=.25*x,n[S.ry]=.12*w,n[S.R+1]+=.42*w,n[S.R+2]-=.34*w,n[S.R+3]+=1*w,n[S.L+2]+=.1*x,n[S.AL+1]+=.9*x,n[S.AR+1]+=.9*x,n[S.AL]-=.5*x,n[S.AR]-=.5*x,m=50;break}case"spin":n[S.cpitch]+=.12,n[S.py]-=.05,n[S.AL+1]+=.6,n[S.AR+1]+=.6;break;case"look":n[S.hyaw]+=1.05*ga(s.t/s.len*hr*2),n[S.cyaw!==void 0?S.cyaw:S.hyaw]+=.12*ga(s.t/s.len*hr*2);break;case"call":{let v=He(0,.18,s.t)*(1-He(s.len-.2,s.len,s.t));n[S.AR]=vi(n[S.AR],2.7,v),n[S.AR+3]=vi(n[S.AR+3],.25,v),m=45;break}case"cheer":vd(n,s.kind,s.t,e.id),m=s.kind==="slide"?14:35;break}Ls(this.pose,this.pose,n,1-oM(-t*m));let g=this.pl.mat.userData.u,p=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;g.smile.value+=(p-g.smile.value)*Pi(1,t*8),g.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-g.brow.value)*Pi(1,t*10),this.pl.face(0,t);let y=this.at;y[0]=e.x,y[1]=e.z,y[2]=e.yaw,A&&(y[0]=vi(e.x,A[0],f),y[1]=vi(e.z,A[1],f),y[2]=e.yaw+nv(e.yaw,A[2])*f),this.pl.set(this.pose,y[0],y[1],y[2]),e.gk&&this.save(e,t)}save(e,t){let n=Bi.sim.ball.shot,s=e.act&&e.act.type==="dive"?e.act:null,r=!s&&!e.act&&n&&n.keeper===e&&!n.met,a=s||r,o=this.pl.bones,c=1.17;if((a&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=a,this.kw=ss(0,Pi(1,this.kw+t*(a?13:-7))),a){let l=e.team?-1:1,h=-l*G,A=(v,x,w)=>new U(v*l*c,x*c,(w-h)*l*c),f=Bi.sim.ball,u={x:(s?s.x0:e.x)*l*c,z:((s?s.z0:e.z)-h)*l*c,time:this.time,q:s?1:n.t-n.dive.at,ball:A(f.x,f.y,f.z)};if(s){let v=A(...s.G);u.go={t:s.t,D:s.D,G:v},s.saved&&Bi.sim.ball.shot&&(u.grab={p:u.ball.clone().setZ(v.z),w:He(s.D-.1,s.D,s.t)*(1-He(s.D+.02,s.D+.12,s.t))}),u.up=He(1.02,1.72,s.t),u.upX=e.x*l*c,u.upZ=u.z}let d=o.map(v=>[v.position.clone(),v.quaternion.clone()]),m=this.pl.group,g=this.pl.tilt;m.updateMatrix(),g.updateMatrix();let p=new qe().makeRotationY(e.team?hr:0).setPosition(0,0,h).invert().multiply(m.matrix).multiply(g.matrix),y=new ln().setFromAxisAngle(sv,-(e.team?hr:0)).multiply(m.quaternion).multiply(g.quaternion);tv(this.H,u),this.solved=o.map(v=>[v.position.clone(),v.quaternion.clone()]),this.frame=[0,h,e.team?hr:0],this.mixBones(d,p,y)}else if(this.kw>0&&this.solved){let l=o.map(g=>[g.position.clone(),g.quaternion.clone()]),h=this.pl.group,A=this.pl.tilt;h.updateMatrix(),A.updateMatrix();let[f,u,d]=this.frame,m=new qe().makeRotationY(d).setPosition(f,0,u).invert().multiply(h.matrix).multiply(A.matrix);this.mixBones(l,m,new ln().setFromAxisAngle(sv,-d).multiply(h.quaternion).multiply(A.quaternion))}}mixBones(e,t,n){let s=He(0,1,this.kw),[r,a,o]=this.frame,c=this.pl.group;c.position.set(r,0,a),c.rotation.set(0,o,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((l,h)=>{let A=e[h][1].premultiply(n);l.position.copy(e[h][0].applyMatrix4(t).multiplyScalar(1/c.scale.x)).lerp(this.solved[h][0],s),l.quaternion.copy(A).slerp(this.solved[h][1],s)})}dispose(){Bi.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var Gd="../sound/",sn=null,WA=null,kr=null,qA=null,ys=null,Nd=null,Fo=new Map,ba=()=>sn.currentTime,zr=Math.random,cM=(i,e)=>{try{let t=localStorage.getItem(i);return t===null?e:t==="1"}catch{return e}},hM=(i,e)=>{try{localStorage.setItem(i,e?"1":"0")}catch{}},Ns=cM("kickademy.voice",!0),Hd=!0,Vd=!0;function av(i,e){if(sn!==i){sn=i,WA=e,kr=sn.createGain(),kr.gain.value=0,kr.connect(WA),qA=sn.createGain(),qA.gain.value=1.05,qA.connect(WA),uM(),lc(),Ur();for(let t of["pointerup","keydown"])addEventListener(t,Uo,{passive:!0})}}var lc=()=>Nd=Nd||fetch(Gd+"voice.json?v=5").then(i=>i.ok?i.json():Promise.reject()).then(i=>ys=i).catch(()=>{Nd=null,ys=null}),AM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],ov="floodlights",ko=[],jt=null,rv=null,zs="",XA=!1,Qd=.3,oc=1,zo=0,lv=!1,bi="",cv=(i,e)=>{ov=i,bi=e?i:"",e&&sn&&Us&&Us!==i&&(clearTimeout(zo),kr&&kr.gain.setTargetAtTime(0,ba(),.12),zo=setTimeout(Ur,XA?900:380))},fM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function uM(){jt=new Audio,jt.preload="auto",jt.src=fM,rv=sn.createMediaElementSource(jt),rv.connect(kr),jt.addEventListener("ended",()=>{zs&&(clearTimeout(zo),zo=setTimeout(Ur,bi?60:1800))}),jt.play().catch(()=>{})}var Od=()=>Hd&&!lv&&!document.hidden,Uo=()=>{Od()&&jt&&zs&&jt.paused&&!jt.ended&&jt.play().catch(()=>{})};async function Ur(){if(!sn||XA||!Od())return;if(bi&&bi===Us&&zs){jt.currentTime=0,Nr(!0),Uo();return}XA=!0;let i=bi;try{bi?ko=[bi]:Us||(ko=[ov]),ko.length||(ko=AM.filter(s=>s!==Us).sort(()=>zr()-.5));let e=ko[0],t=await fetch(Gd+e+".mp3?v=5");if(!t.ok)throw 0;let n=await t.blob();ko.shift(),Us=e,zs&&URL.revokeObjectURL(zs),zs=URL.createObjectURL(new Blob([n],{type:"audio/mpeg"})),jt.src=zs,Nr(!0),Uo()}catch{clearTimeout(zo),zo=setTimeout(Ur,2e4)}finally{XA=!1,bi&&bi!==i&&Od()&&Ur()}}var Us="";function Nr(i){kr&&kr.gain.setTargetAtTime(Hd?Qd*oc:0,ba(),i?.05:.4)}function Wd(i){Qd=i,Nr()}function hv(i){Hd=i,Nr(!0),sn&&(i?zs&&!jt.ended&&!(bi&&bi!==Us)?Uo():Ur():jt.pause())}function Av(i){Vd=i,Nr(!0),i||KA()}function fv(i){lv=i,sn&&(i?jt.pause():zs&&!jt.ended&&!(bi&&bi!==Us)?Uo():Ur())}document.addEventListener("visibilitychange",()=>{jt&&(document.hidden?(jt.pause(),KA()):zs&&!jt.ended&&!(bi&&bi!==Us)?Uo():Ur())});function qd(i){let e=ys&&ys[i];if(!e||!sn)return null;let t=Fo.get(e);return t||(t=fetch(Gd+"v/"+e+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>sn.decodeAudioData(n,s,r))),Fo.set(e,t),t.catch(()=>Fo.delete(e)),Fo.size>90&&Fo.delete(Fo.keys().next().value)),t}var No=i=>!!(ys&&ys[i]);var uv=[],ac=null,va=-1,rc=0,YA=0;function KA(){if(rc++,ac){try{ac.stop()}catch{}ac=null}va=-1,oc=1,Nr()}async function jA(i,e=2,t=1){if(!Ns||!Vd||!sn||document.hidden)return!1;await lc(),i=[].concat(i);for(let s of i)No(s)||uv.push(s);if(i=i.filter(No),!i.length||va>=0&&e<=va&&e<3)return!1;KA();let n=rc;va=e;try{for(let s of i){let r=await qd(s);if(n!==rc)return!1;if(r&&(oc=.42,Nr(),await new Promise(a=>{let o=sn.createBufferSource(),c=sn.createGain();c.gain.value=t,o.buffer=r,o.connect(c),c.connect(qA),o.onended=a,setTimeout(a,r.duration*1e3+400),ac=o,o.start(),window.__snd&&window.__snd.said.push(s)}),n!==rc))return!1}}catch{}return n===rc&&(ac=null,va=-1,oc=1,Nr(),YA=sn?ba():0),!0}var dM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},QA={};function JA(i){if(!ys)return null;let e=QA[i];if(!e||!e.length){e=[];for(let n=0;No((i.includes(".")?i:"c."+i)+"."+n);n++)e.push(n);e.sort(()=>zr()-.5),e.length>1&&e[0]===QA[i+"!"]&&e.push(e.shift()),QA[i]=e}if(!e.length)return null;let t=e.shift();return QA[i+"!"]=t,(i.includes(".")?i:"c."+i)+"."+t}function Dn(i,e=[]){let t=dM[i]||[2,1,0];if(!Ns||!sn||!ys){sn&&lc();return}if(zr()>t[1]||t[0]<3&&ba()-YA<t[2])return;let n=[JA(i),...[].concat(e).map(s=>s&&(No(s)?s:JA(s)))].filter(Boolean);return jA(n,t[0])}var dv=i=>lc().then(()=>{if(!Ns)return;Object.keys(ys||{}).filter(t=>i.some(n=>t.startsWith("c."+n+".")||t.startsWith(n+"."))).slice(0,70).forEach((t,n)=>setTimeout(()=>qd(t),n*60))});function Xd(i,e,t,n){if(!i)return Dn("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],a=[];return e&&No("n."+e+".0")&&zr()<.75?a.push("n."+e):s===r?a.push("level"):s===r+1?a.push("lead"):s>2&&s-r>1&&zr()<.6&&a.push("again"),zr()<.45&&a.push("emmagoal"),Dn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[t]||"goal",a)}function pv(i){if(!sn||!Ns||va>=0||ba()-YA<7.5)return;YA=ba()+zr()*4;let e=zr();if(i&&e<.3)return jA(JA("on."+i),0);jA(JA(e<.65?"talk":"emma"),0)}async function xa(i,e=1,t={}){if(!sn||!Vd)return null;await lc();try{let n=await qd("x."+i);if(!n)return null;let s=sn.createBufferSource(),r=sn.createGain();return s.buffer=n,t.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=t.rate||1,r.gain.value=e,s.connect(r),r.connect(t.out||WA),s.start(ba()+(t.at||0)),{n:s,g:r}}catch{return null}}var Yd=i=>No("x."+i),mv=(i="")=>`<button type="button" data-a="vox" class="${i}" aria-pressed="${Ns}">Voices ${Ns?"on":"off"}</button>`;function pM(i){Ns=i,hM("kickademy.voice",i),i||KA()}document.addEventListener("click",i=>{let e=i.target.closest&&i.target.closest("[data-a=vox]");e&&(pM(!Ns),e.textContent="Voices "+(Ns?"on":"off"),e.setAttribute("aria-pressed",Ns))});var mM=()=>({song:Us,playing:!!jt&&!jt.paused,time:jt?jt.currentTime:0,prio:va,lvl:Qd,duck:oc,map:ys?Object.keys(ys).length:0});location.hash.startsWith("#test")&&(window.__snd={state:mM,say:jA,call:Dn,goalCall:Xd,said:[],get missing(){return[...new Set(uv)]}});var $d={};Dp($d,{crowd:()=>nf,music:()=>Ho,note:()=>gM,pause:()=>Kd,setMusic:()=>sf,setSound:()=>tf,sfx:()=>Zd,unlock:()=>ef});var Nt=null,Ri,Oo,ya,vv=!0,ZA,$A,jd=!1,Jd="menu",Go=()=>Nt.currentTime;function ef(){if(!Nt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Nt=new i}catch{return}Ri=Nt.createGain(),Ri.gain.value=vv?.8:0;let e=Nt.createDynamicsCompressor();Ri.connect(e),e.connect(Nt.destination),ZA=Nt.createBuffer(1,Nt.sampleRate*3,Nt.sampleRate);let t=ZA.getChannelData(0),n=0;for(let r=0;r<t.length;r++){let a=Math.random()*2-1;n=.97*n+.03*a,t[r]=a*.35+n*3}let s=Nt.createBufferSource();s.buffer=ZA,s.loop=!0,ya=Nt.createBiquadFilter(),ya.type="bandpass",ya.frequency.value=620,ya.Q.value=.6,Oo=Nt.createGain(),Oo.gain.value=.05,s.connect(ya),ya.connect(Oo),Oo.connect(Ri),s.start(),Wd(bv[Jd]||.2),av(Nt,e),xa("crowd",1,{loop:!0,out:$A=Nt.createGain()}).then(r=>{r&&(jd=!0,$A.connect(Ri),$A.gain.value=.05)})}Nt.state==="suspended"&&Nt.resume().catch(()=>{})}function tf(i){vv=i,Av(i),Ri&&Ri.gain.setTargetAtTime(i?.8:0,Go(),.03)}function Kd(i){fv(i),Nt&&(i?Nt.suspend():Nt.resume()).catch(()=>{})}function nf(i){Oo&&(jd&&$A.gain.setTargetAtTime(.05+i*.55,Go(),.3),Oo.gain.setTargetAtTime((.035+i*.26)*(jd?.35:1),Go(),.25),ya.frequency.setTargetAtTime(560+i*500,Go(),.3))}function Jn(i,e,t,n=1,s="bandpass",r,a=0){if(!Nt)return;let o=Nt.createBufferSource(),c=Nt.createBiquadFilter(),l=Nt.createGain(),h=Go()+a;o.buffer=ZA,c.type=s,c.frequency.setValueAtTime(t,h),r&&c.frequency.exponentialRampToValueAtTime(r,h+i),c.Q.value=n,l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.004),l.gain.exponentialRampToValueAtTime(8e-4,h+i),o.connect(c),c.connect(l),l.connect(Ri),o.start(h,Math.random()*2),o.stop(h+i+.02)}function ci(i,e,t,n="sine",s,r=0){if(!Nt)return;let a=Nt.createOscillator(),o=Nt.createGain(),c=Go()+r;a.type=n,a.frequency.setValueAtTime(i,c),s&&a.frequency.exponentialRampToValueAtTime(s,c+e),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(t,c+.005),o.gain.exponentialRampToValueAtTime(8e-4,c+e),a.connect(o),o.connect(Ri),a.start(c),a.stop(c+e+.02)}var Zd={step(i){Jn(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let e=0;e<5;e++)Jn(.05,.11,1500+e*170,1.4,"bandpass",900,[0,.29,.58][i]+e*.008)},chant(){for(let i=0;i<3;i++){for(let e of[0,.45,.9,1.125,1.35])xa("claps",.5,{at:i*1.8+e,out:Ri});xa("hey",.55,{at:i*1.8+1.35,out:Ri})}},call(){Math.random()<.22&&xa("pal"+(Math.random()*8|0),.5,{out:Ri})},kick(i=.7){ci(150,.13,.75*i+.2,"sine",48),Jn(.06,.5*i+.15,1900,.8)},pass(){ci(170,.08,.4,"sine",70),Jn(.04,.25,1500)},tap(){ci(190,.05,.13,"sine",110)},bounce(i=4){ci(125,.09,Math.min(.4,i*.06),"sine",60),Jn(.03,Math.min(.2,i*.03),900)},wall(i=8){let e=Math.min(.6,i*.045);ci(92,.16,e,"triangle",58),Jn(.12,e*.7,380,.8)},fence(i=6){let e=Math.min(.35,i*.04);Jn(.5,e,3600,3),Jn(.35,e*.6,2300,5,"bandpass",1900,.03)},post(){ci(830,.7,.4,"triangle"),ci(1370,.5,.22),Jn(.05,.5,2500)},net(){Jn(.42,.5,2600,.7,"bandpass",900)},save(){Jn(.1,.6,700,.8),ci(210,.1,.4,"sine",90)},tackle(){Jn(.22,.32,1200,.6,"bandpass",500)},skill(){Jn(.18,.2,1800,1.2,"bandpass",4200)},dive(){Jn(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let e=0;e<i;e++)ci(2350,e===i-1&&i>1?.55:.22,.16,"square",2290,e*.3),ci(2480,e===i-1&&i>1?.55:.22,.12,"square",2410,e*.3)},goal(){let i=Yd("roar");i&&xa("roar",1,{out:Ri}),Jn(2.8,i?.2:.75,760,.5,"bandpass",620),Jn(2.2,i?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(Yd("ooh")){xa("ooh",.6,{out:Ri});return}Jn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,e)=>ci(i,.28,.22,"triangle",i,.12*e))},lose(){[440,392,330].forEach((i,e)=>ci(i,.35,.16,"triangle",i,.18*e))},ui(){ci(620,.06,.16,"triangle",900)},tick(){ci(1100,.05,.14,"square")}},bv={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Ho(i){i!==Jd&&(Jd=i,Wd(bv[i]||.2))}function sf(i){hv(i)}var gM=i=>{let e=[392,494,587,784][i];ci(e,.32,.22,"triangle",e,0),ci(e*2,.2,.06,"sine",e*2,0)};Xp();cv("cage");var{ss:HP,sat:fc,mix:Zn,angle:vM}=Co,{sin:Ii,cos:Gr,abs:Ac,min:Di,max:_s,PI:Hr,hypot:Hs,atan2:Rv,exp:hf}=Math,Ye=i=>document.querySelector(i),yf=location.hash.includes("test"),dt=Zd,Dv="kickademy.street3v3."+(window.name||"me"),Ne={open:1,stars:{},wins:0,skin:1,hair:0,hairColor:0,kit:0,number:10,name:"",sound:!0,music:!0,level:0};try{Ne={...Ne,...JSON.parse(localStorage.getItem(Dv)||"{}")}}catch{}var Ma=()=>{try{localStorage.setItem(Dv,JSON.stringify(Ne))}catch{}},Ea=null,df="";window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(Ea=i.ports[0],Ea.onmessage=e=>{let t=e.data;if(t&&t.type==="points"&&typeof t.text=="string"){df=t.text;let n=Ye("#board");n&&(n.textContent=t.text)}},wf(X?"Match":"Menu"))});var wf=i=>{try{Ea&&Ea.postMessage({type:"where",place:i})}catch{}},bM=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],xM=["short","side","curly","flat","tail","none"],yM=["#17100c","#3a2215","#7a4522","#c98a3a","#e8c56a","#b03a24","#2f6fe0"],uc=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#ffffff",b:"#ff3d8b",shorts:"#ff3d8b",socks:"#ffffff",style:"hoops",ink:"#1b1f3a",outline:"#ffffff"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"}],hp=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e","#ff3b3b"],Ap=[{a:"#8a93a6",b:"#ffffff",shorts:"#3a4152",socks:"#8a93a6",style:"half"},{a:"#ff8a1f",b:"#2a1608",shorts:"#2a1608",socks:"#ff8a1f",style:"stripes"},{a:"#4a2bd0",b:"#c9b8ff",shorts:"#1d0f5c",socks:"#c9b8ff",style:"chev"},{a:"#ffe11a",b:"#101114",shorts:"#101114",socks:"#ffe11a",style:"bolt",ink:"#101114",outline:"#ffffff"},{a:"#15161c",b:"#e6b53c",shorts:"#15161c",socks:"#15161c",style:"sash",ink:"#ffe9a8"}],fp=[["Zee","Mia","Omid","Sam"],["Kai","Rex","Lou","Bo"],["Tom","Milo","Sky","Jax"],["Luna","Ash","Nox","Ray"],["Volt","Dash","Zap","Amp"],["King","Ace","Duke","Rio"]],wM=[[4,"curly",0,0],[1,"tail",5,1],[2,"side",0,0],[3,"short",1,0]],_M=[[1,"short",3,0],[5,"flat",0,0],[3,"tail",0,1],[2,"curly",1,0]],ji=xM[Ne.hair]==="tail"?"ruby":"kian",Qo=()=>({...mr(ji).look,...uc[Ne.kit],boots:hp[Ne.kit],number:Ne.number,name:Ne.name||mr(ji).name,band:MM(),scale:1}),MM=()=>mr(ji).look.hair==="tail"?uc[Ne.kit].b:null;function SM(i,e,t){let n=e===3,s=i?Ap[t]:uc[Ne.kit];if(!i&&e===1)return Qo();let r=(i?_M:wM)[i?(e+t)%4:e],a=n?{a:i?"#c93a7b":"#22c7b8",b:"#10142e",shorts:"#10142e",socks:i?"#c93a7b":"#22c7b8",style:"plain"}:s;return{skin:bM[r[0]],hair:r[1],hairColor:yM[r[2]],girl:r[3],...a,boots:hp[(e*3+t+i)%8],band:r[1]==="tail"?s.b:null,gloves:n?"#ffffff":null,sleeves:n,number:n?1:[4,10,7][e]+(i?1:0),name:fp[i?t+1:0][e],scale:i?1+.012*t:.99+.02*(e%2)}}var TM=Ye("#c"),os=new pA({canvas:TM,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:yf});os.toneMapping=aa;os.toneMappingExposure=1;os.shadowMap.enabled=!0;os.shadowMap.type=sa;var Kn=new Es;Kn.fog=new ea("#8a4f78",45,140);var qt=new Hn(50,1,.1,260),up=[{pr:1.75,bloom:1},{pr:1.35,bloom:1},{pr:1.2,bloom:0},{pr:.95,bloom:0},{pr:.75,bloom:0}],Ms=yf?0:(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4?2:0,fr,xv,un,Jt,yi,Ca,xn=[],X=null,tt=null,at="load",Pa=!1,Wo,ws,Vr,Yi,rs,pf;function EM(){let i=new Es,e=new rt(new Oi(10,24,16),new Ut({side:vn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bg+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(e);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let a=new rt(new en(2.4,1.1),new $t({color:new Fe(14,13,11.5),side:Qt}));a.position.set(s,5.2,r),a.lookAt(0,0,0),i.add(a)}let t=new Br(os),n=t.fromScene(i,.02).texture;return t.dispose(),n}function mf(){let i=innerWidth,e=innerHeight,t=up[Ms];os.setPixelRatio(Di(devicePixelRatio||1,t.pr)),os.setSize(i,e,!1),fr&&(fr.setPixelRatio(Di(devicePixelRatio||1,t.pr)),fr.setSize(i,e)),qt.aspect=i/e,qt.updateProjectionMatrix(),un&&un.crowdShare(Ms<2?1:Ms<4?.6:.4);for(let s of xn)s.pl.detail(Ms<2);let n=Ms<3?2048:1024;un&&un.key.shadow.mapSize.x!==n&&(un.key.shadow.mapSize.set(n,n),un.key.shadow.map&&(un.key.shadow.map.dispose(),un.key.shadow.map=null))}var Iv=cg(os,()=>Kn.environment);function Lv(){Iv.step(),up[Ms].bloom&&fr?fr.render():os.render(Kn,qt)}async function CM(){let[i]=await Promise.all([fetch("people.bin?v=1").then(r=>r.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await rg(i),Kn.environment=EM(),Kn.environmentIntensity=.62,un=Og(Kn,{r:os,q:Ms,glow:da(128,128,r=>{let a=r.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,244,214,.8)"),a.addColorStop(.25,"rgba(255,226,180,.2)"),a.addColorStop(1,"rgba(255,210,160,0)"),r.fillStyle=a,r.fillRect(0,0,128,128)})}),qt.far=900,qt.updateProjectionMatrix(),Jt=yg(ae),Kn.add(Jt),yi=wg(),Kn.add(yi),Ca=_g(),Kn.add(Ca);let e=(r,a,o,c=1)=>{let l=new rt(new ho(r,a,40).rotateX(-Hr/2),new $t({color:o,transparent:!0,opacity:c,depthWrite:!1}));return l.renderOrder=2,l.visible=!1,Kn.add(l),l};Wo=e(.36,.46,"#d6ff3a"),ws=e(.3,.36,"#ffffff",.55),Vr=new rt(new co(.12,.2,4).rotateX(Hr),new $t({color:"#d6ff3a"})),Vr.visible=!1,Kn.add(Vr),Yi=new lo(new Oi(.05,10,8),new $t({color:"#fff",transparent:!0,opacity:.95}),23),Yi.frustumCulled=!1,Yi.visible=!1,Kn.add(Yi),rs=new kn;let t=new $t({color:"#ffd23f",side:Qt,transparent:!0,depthTest:!1});rs.add(new rt(new ho(.21,.27,32),t),new rt(new _r(.055,16),t)),rs.visible=!1,rs.renderOrder=8,rs.children.forEach(r=>r.renderOrder=8),Kn.add(rs);let n=new $i(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let r=n.image.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(5,8,30,.75)"),a.addColorStop(1,"rgba(5,8,30,0)"),r.fillStyle=a,r.fillRect(0,0,64,64),n.needsUpdate=!0}pf=Array.from({length:17},()=>{let r=new rt(new en(1,1).rotateX(-Hr/2),new $t({map:n,transparent:!0,depthWrite:!1}));return r.renderOrder=1,r.visible=!1,Kn.add(r),r});let s=new cn(4,4,{type:Sn,samples:4});fr=new LA(os,s),fr.addPass(new FA(Kn,qt)),xv=new Ro(new Ee(256,256),.34,.55,.92),fr.addPass(xv),fr.addPass(new kA),mf(),addEventListener("resize",mf),tf(Ne.sound),sf(Ne.music),bp(),await un.ready,Ye("#load").remove(),yf||requestAnimationFrame(Qv)}Bi.scene=Kn;Object.defineProperty(Bi,"sim",{get:()=>X});function Fv(){for(let i of xn)i.dispose();xn=[],tt&&(tt.dispose(),tt=null)}var Ht={p:new U(0,6,-14),t:new U,f:50,shake:0},rn=new U,hi=new U,dp=new U,ur=!0,rf=i=>isFinite(i.x+i.y+i.z);function Sa(i,e){if(!rf(e.p)||!rf(e.t)||!isFinite(e.f))return;(!rf(Ht.p)||!rf(Ht.t)||!isFinite(Ht.f))&&(Ht.p.copy(e.p),Ht.t.copy(e.t),Ht.f=e.f,Ht.shake=0);let t=ur?1:1-hf(-i*(e.k||4.5));Ht.p.lerp(e.p,t),Ht.t.lerp(e.t,ur?1:1-hf(-i*(e.kt||e.k||6))),Ht.f+=(e.f-Ht.f)*t,ur=!1,Ht.shake*=hf(-i*7),qt.position.copy(Ht.p),Ht.shake>.002&&qt.position.add(dp.set((Math.random()-.5)*Ht.shake,(Math.random()-.5)*Ht.shake,0)),qt.lookAt(Ht.t),Ac(qt.fov-Ht.f)>.01&&(qt.fov=Ht.f,qt.updateProjectionMatrix())}var as=()=>innerWidth/innerHeight<.8;function yv(){let i=X.ball,e=X.p[X.ctl],t=Zn(i.x,e.x,.35),n=Zn(i.z,e.z,.35)+i.vz*.1;return as()?(rn.set(t*.82,7.3,_s(-G-5.4,n-6.9)),hi.set(t*.8,.3,n+2.3),{p:rn,t:hi,f:58,k:4.2}):PM()}var pp=()=>!as();function PM(){let i=X.ball,e=X.p[X.ctl],t=G-5,n=_s(-t,Di(t,Zn(i.z,e.z,.3)+i.vz*.16)),s=Zn(i.x,e.x,.3);return rn.set(-xe-6.4+s*.26,6.9,n*.97),hi.set(s*.46+1.2,.85,n),{p:rn,t:hi,f:35,k:3.6}}function wv(i,e){let t=Rv(e*.5-i.x,G-i.z),n=Ii(t),s=Gr(t),r=Hs(i.x,G-i.z),a=as(),o=Se.sideX;return rn.set(i.x-n*(a?3.3:3)+s*o*.85,a?1.75:1.45,i.z-s*(a?3.3:3)-n*o*.85),hi.set(Zn(i.x+n*2,e*.35,.6),a?.5:.75,Zn(i.z,G,.6)),{p:rn,t:hi,f:a?56:44,k:9}}var an={mx:0,mz:0,aim:!1},Se={on:!1,t:0,dx:0,dy:0,tx:0,ty:.5,pow:.35,sideX:1},fn={},Af=1,Vo=null,kv=!1;function BM(){let i=X.p[X.ctl];if(X.phase!=="play"||X.ball.owner!==i||X.busy(i))return!1;let e=X.p[7];return Se.on=!0,Se.t=0,Se.dx=Se.dy=0,Se.base=Ac(an.mx)>.35?Math.sign(an.mx)*1.25:(e.x>i.x*.25?-1:1)*1.05,Se.sideX=i.x>0?1:-1,!0}function zv(){Se.tx=fg(Se.base,Se.dx),Se.ty=_s(.14,Di(2.7,.55-Se.dy/62)),Se.pow=Di(1,.3+Se.t*.95),Ac(Se.tx)>Xe-.22&&Ac(Se.tx)<Xe+.25&&(Se.tx=Math.sign(Se.tx)*(Xe-.24)),Se.ty>nt-.24&&Se.ty<nt+.22&&(Se.ty=nt-.26)}function gf(i=!0){if(!Se.on)return;let e=Se.t<.16;zv(),Se.on=!1;let t=X.p[X.ctl];i&&(e&&(Se.tx=Math.sign(Se.base)*1.62,Se.ty=.35+Math.random()*.7,Se.pow=.78),X.shoot(t,Se.tx,Se.ty,Se.pow))}var Qr=()=>X&&X.ball.owner===X.p[X.ctl];function RM(){let i=Ye("#stick"),e=Ye("#knob");for(let l of["pointerdown","pointerup","touchend","keydown"])addEventListener(l,()=>ef(),{passive:!0});Ye("#pad").addEventListener("pointerdown",l=>{Vo===null&&(l.preventDefault(),Vo=l.pointerId,Ye("#pad").setPointerCapture(Vo),i.style.left=l.clientX+"px",i.style.top=l.clientY+"px",i.dataset.x=l.clientX,i.dataset.y=l.clientY,i.classList.add("on"))}),Ye("#pad").addEventListener("pointermove",l=>{if(l.pointerId!==Vo)return;let h=l.clientX-i.dataset.x,A=l.clientY-i.dataset.y,f=Hs(h,A),u=52;f>u&&(h*=u/f,A*=u/f),e.style.transform=`translate(${h}px,${A}px)`;let d=f<8?0:1;an.jx=h/u*d,an.jy=A/u*d});let t=l=>{l.pointerId===Vo&&(Vo=null,an.jx=an.jy=0,e.style.transform="",i.classList.remove("on"))};Ye("#pad").addEventListener("pointerup",t),Ye("#pad").addEventListener("pointercancel",t);let n=Ye("#shoot"),s=null,r,a;n.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),n.setPointerCapture(l.pointerId),s=l.pointerId,r=l.clientX,a=l.clientY,n.classList.add("dn"),ip()}),n.addEventListener("pointermove",l=>{l.pointerId===s&&Se.on&&(Se.dx=l.clientX-r,Se.dy=l.clientY-a)});let o=l=>{l.pointerId===s&&(s=null,n.classList.remove("dn"),gf(l.type==="pointerup"))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),ap=Yp(Ye("#sprint"),()=>{X&&at==="play"&&(dt.tap(),_f())}),Ye("#skill").addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),rp()});let c=Ye("#pass");c.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),c.setPointerCapture(l.pointerId),c.classList.add("dn"),sp()});for(let l of["pointerup","pointercancel"])c.addEventListener(l,()=>{c.classList.remove("dn"),vf(l==="pointerup")});Ye("#skip").addEventListener("click",()=>{at==="replay"?Gv():at==="goal"&&(Ar=99)}),addEventListener("keydown",l=>{l.repeat||(fn[l.code]=1,at==="play"&&X?(["Space","KeyJ"].includes(l.code)&&(l.preventDefault(),ip()),l.code==="KeyK"&&sp(),l.code==="KeyL"&&rp(),(l.code==="Escape"||l.code==="KeyP")&&qo(!Pa)):l.code==="Space"&&Ye("#skip").click())}),addEventListener("keyup",l=>{fn[l.code]=0,l.code==="KeyK"&&vf(),["Space","KeyJ"].includes(l.code)&&gf()}),document.addEventListener("visibilitychange",()=>{Kd(document.hidden),document.hidden&&at==="play"&&X&&qo(!0)}),document.addEventListener("contextmenu",l=>l.preventDefault()),Ye("#pause").onclick=()=>qo(!Pa)}function ip(){!X||at!=="play"||X.phase!=="play"||(Qr()?BM():X.ask("shot")?(dt.tap(),_f()):X.tackle(X.p[X.ctl],Hs(X.ball.x-X.p[X.ctl].x,X.ball.z-X.p[X.ctl].z)>1.4))}function sp(){!X||at!=="play"||X.phase!=="play"||(Se.on&&(Se.on=!1),Qr()?Or={t:0}:X.ask("pass")?_f():X.switchTo())}var Or=null,DM=.22;function vf(i=!0){let e=Or;Or=null,!(!e||!i||!X||at!=="play"||!Qr())&&X.pass(X.p[X.ctl],an.mx,an.mz,e.t>DM?"high":"low")}var _f=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch{}};function rp(){!X||at!=="play"||X.phase!=="play"||(Qr()?X.skill(X.p[X.ctl]):X.tackle(X.p[X.ctl],!0)&&_f())}var ap={hold:!1,tap:0},IM=()=>at==="play"&&(ap.hold||ap.tap>0||!!fn.ShiftLeft||!!fn.ShiftRight),Uv=()=>pp()?.24:.12,Nv=()=>Se.on&&Se.t>Uv();function LM(){let i=an.jx||0,e=an.jy||0;(fn.ArrowLeft||fn.KeyA)&&(i-=1),(fn.ArrowRight||fn.KeyD)&&(i+=1),(fn.ArrowUp||fn.KeyW)&&(e-=1),(fn.ArrowDown||fn.KeyS)&&(e+=1),Se.on&&(fn.ArrowLeft||fn.ArrowRight||fn.ArrowUp||fn.ArrowDown||fn.KeyA||fn.KeyD||fn.KeyW||fn.KeyS)&&(Se.dx+=i*3,Se.dy+=e*3);let t=Hs(i,e);t>1&&(i/=t,e/=t),pp()&&!Nv()?(an.mx=-e,an.mz=i):(an.mx=-i,an.mz=-e),an.aim=Se.on,an.auto=kv,an.run=IM()}var bf=0,cc=null,On=[],FM=230,Dt=null,kM=19,mp=kM*7+4,Ta=8*(S.N+3)+7+2*mp,_v=new ln,af=new ln,ep=new U;function zM(i){let e=On.length>=FM?On.shift():new Float32Array(Ta+1),t=0;for(let n=0;n<8;n++)e.set(xn[n].pose,t),t+=S.N,e.set(xn[n].at,t),t+=3;e[t++]=Jt.position.x,e[t++]=Jt.position.y,e[t++]=Jt.position.z,e[t++]=Jt.quaternion.x,e[t++]=Jt.quaternion.y,e[t++]=Jt.quaternion.z,e[t++]=Jt.quaternion.w;for(let n of[3,7]){let s=xn[n].pl;e[t]=xn[n].kw>0?1:0,e[t]&&(e[t+1]=s.group.position.x,e[t+2]=s.group.position.z,e[t+3]=s.group.rotation.y,s.bones.forEach((r,a)=>{r.position.toArray(e,t+4+a*7),r.quaternion.toArray(e,t+7+a*7)})),t+=mp}e[Ta]=i,On.push(e),bf++}function Ov(){let i=0,e=On.length-1,t=cc&&cc.by===X.scorer.id&&bf-cc.n<On.length-8?cc:null;t&&(e=On.length-1-(bf-t.n));let n=t?t.high?.75:1:2.35;for(;e>0&&i<n;)i+=On[e][Ta],e--;let s=X.scorer.id,r=On[Math.min(On.length-1,e+Math.max(1,(On.length-e)*.35|0))],a=s*(S.N+3)+S.N,o=t?t.x:r[a],c=t?t.z:r[a+1],l=X.scorer.team?-1:1;Dt={i:e,u:0,hi:t&&t.high?.45:0,x:o,z:c,g:l,side:o>0?-1:1,t:0,by:s},at="replay",ur=!0;for(let h of xn)h.pl.mat.userData.u.blink.value=0,h.pl.mat.userData.u.smile.value=.2;yi.clear(),Ba("replay"),un.u.hype.value=.8}var Mv=tn();function UM(i){Dt.t+=i;let e=1,t=Jt.position,n=Hs(t.x-Dt.x,t.z-Dt.z),s=Dt.t<2.6?.38:.5;for(Dt.u+=i*s;Dt.i<On.length-1&&Dt.u>=On[Dt.i+1][Ta];)Dt.u-=On[Dt.i+1][Ta],Dt.i++;if(Dt.i>=On.length-1||Dt.t>6.4)return Gv();let r=On[Dt.i],a=On[Dt.i+1],o=fc(Dt.u/(a[Ta]||.016)),c=0;for(let d=0;d<8;d++){for(let m=0;m<S.N;m++)Mv[m]=r[c+m]+(a[c+m]-r[c+m])*o;c+=S.N,xn[d].pose.set(Mv),xn[d].pl.set(xn[d].pose,Zn(r[c],a[c],o),Zn(r[c+1],a[c+1],o),r[c+2]+vM(r[c+2],a[c+2])*o),c+=3}t.set(Zn(r[c],a[c],o),Zn(r[c+1],a[c+1],o),Zn(r[c+2],a[c+2],o)),Jt.quaternion.set(r[c+3],r[c+4],r[c+5],r[c+6]).slerp(_v.set(a[c+3],a[c+4],a[c+5],a[c+6]),o);{let d=c+7;for(let m of[3,7]){if(r[d]&&a[d]){let g=xn[m].pl;g.group.position.set(r[d+1],0,r[d+2]),g.group.rotation.set(0,r[d+3],0),g.tilt.position.set(0,0,0),g.tilt.rotation.set(0,0,0),g.bones.forEach((p,y)=>{let v=d+4+y*7;p.position.fromArray(r,v).lerp(dp.fromArray(a,v),o),p.quaternion.fromArray(r,v+3).slerp(_v.fromArray(a,v+3),o)})}d+=mp}}let l=Dt.x,h=Dt.z,A=Dt.g;(t.z-h)*A>2.2&&!Dt.cut&&(G*A-t.z)*A<5.5&&(Dt.cut=!0,ur=!0),Dt.cut?(rn.set(Dt.side*3,1.5,A*(G-3.9)),hi.set(Zn(0,t.x,.7),Zn(.8,t.y,.6),A*G),Sa(i,{p:rn,t:hi,f:as()?62:44,k:7})):(rn.set(l+Dt.side*(as()?2.5:3.1),(as()?.62:.75)+Dt.hi*1.3,h+A*1.5),hi.set(Zn(l,t.x,.55),(as()?.62:.8)+Dt.hi+(Dt.hi?0:t.y*.2),Zn(h,t.z,.55)),Sa(i,{p:rn,t:hi,f:as()?52:39,k:6}));let u=Hs(a[c]-r[c],a[c+1]-r[c+1],a[c+2]-r[c+2])/(a[Ta]||.016);yi.push(t.x,t.y,t.z,u>10?1:0)}function Gv(){at==="replay"&&(Dt=null,yi.clear(),On.length=0,NM())}function NM(){let i=X.restart();at="play",ur=!0,Ba(i?"play":"");for(let e of xn)e.kw=0,e.on=null,e.H.fade=null,e.H.last=null}var Ar=0,Gs=.12,ff=0,Hv=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];function Sv(i){Ca.emit(0,0,0,130,()=>({x:(Math.random()-.5)*11,y:3.4+Math.random()*3,z:i+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:Hv[Math.random()*6|0]}))}var of=(i,e,t,n="#cfd6ff")=>Ca.emit(0,0,0,t,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:e+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n})),uf="",wa="",op=!1,OM=()=>X.score[0]-X.score[1];function GM(i){let e=i.p!==void 0&&X.p[i.p]&&X.p[i.p].team===0;switch(i.type){case"shot":uf=i.style==="header"||i.style==="volley"?i.style:wa,wa="",e&&Dn("shot");break;case"pass":wa="";break;case"cross":wa="",e&&Dn("cross");break;case"out":Dn(i.kind==="corner"?i.team?"cornerthem":"corner":i.kind==="goalkick"?"goalkick":"throw");break;case"foul":Dn(i.kind==="penalty"?i.team?"penaltythem":"penalty":"foul");break;case"set":wa=i.kind==="penalty"?"penalty":X.set&&X.set.direct?"free":"",wa==="free"&&!i.team&&Dn("free");break;case"post":Dn("post");break;case"save":Dn("save");break;case"miss":Dn("miss");break;case"block":i.wall&&Dn("wall");break;case"tackle":case"steal":e&&i.won!==!1&&Dn("steal");break;case"skill":e&&Dn("skill");break;case"ten":op||(op=!0,Dn("last"));break;case"golden":Dn("golden");break;case"goal":Xd(!i.team,i.team?"":(t=>t===1?mr(ji).name:fp[0][t])(i.by),uf,X.score),uf="";break;case"end":{let t=i.win?"win":OM()===0?"draw":"lose";setTimeout(()=>Dn(t,Math.random()<.5?["emma"]:[]),900);break}}}function HM(){for(let i of X.events){let e=X.ball;switch(GM(i),i.type){case"whistle":dt.whistle();break;case"shot":{let t=X.p[i.p];cc={by:i.p,x:t.x,z:t.z,n:bf,high:i.style==="header"||i.style==="volley"}}dt.kick(i.pow),Ht.shake=.05+.12*i.pow,Gs=_s(Gs,.55),of(e.x,e.z,8),yi.clear(),yi.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),X.p[i.p].team===0&&_a({curl:"CURLER",chip:"CHIP",header:"HEADER!",volley:"VOLLEY!"}[i.style]||"POWER SHOT",i.kmh+" km/h");break;case"pass":dt.pass(),X.ball.target&&X.ball.target.team===0&&dt.call();break;case"throw":dt.pass();break;case"cross":dt.kick(.5),Gs=_s(Gs,.5),yi.clear(),yi.material.uniforms.c.value.set("#ffffff"),of(e.x,e.z,6),X.p[i.p].team===0&&_a(i.low?"LOW CROSS":"CROSS","");break;case"trap":dt.tap();break;case"bounce":dt.bounce(i.v);break;case"wall":dt.wall(i.v);break;case"fence":dt.fence(i.v);break;case"post":dt.post(),dt.ooh(),Ht.shake=.12,_a("POST!","");break;case"dive":dt.dive();break;case"save":case"catch":dt.save(),i.type==="save"&&(dt.ooh(),of(e.x,e.z,6),_a(i.punch?"PUNCHED!":"SAVED!",""));break;case"miss":dt.ooh();break;case"block":dt.bounce(6);break;case"slide":dt.tackle();{let t=X.p[i.p];of(t.x,t.z,12)}break;case"tackle":case"steal":i.won!==!1&&(dt.tackle(),X.p[i.p].team===0&&i.won!==!1&&_a("STOLEN!",""));break;case"skill":dt.skill();{let t=X.p[i.p];Ca.emit(0,0,0,14,()=>({x:t.x,y:.2+Math.random()*.5,z:t.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:Hv[Math.random()*6|0]}))}break;case"ten":dt.tick();break;case"golden":dt.whistle(2),dt.chant(),_a("GOLDEN GOAL","next goal wins");break;case"goal":{dt.net(),dt.goal(),Gs=1,Ht.shake=.2,un.hitNet(i.team?-1:1,e.x,e.y,.55),Sv(i.team?-G+3:G-3),Ar=0,at="goal",Ho("goal"),i.team||setTimeout(()=>dt.chant(),1500),Se.on=!1,Ye("#pop").classList.remove("go"),Ye("#gt").textContent=i.team?X.rv.name.toUpperCase()+" SCORE":i.by===1?"YOU SCORED!":fp[0][i.by].toUpperCase()+" SCORES",Ba("goal"),vp();break}case"end":dt.whistle(3),Ho("end"),ff=0,at="end",Ba(""),ur=!1,wf("Menu"),i.win?(setTimeout(()=>dt.win(),700),Gs=1,Sv(0)):setTimeout(()=>dt.lose(),700);break}}X.events.length=0}function _a(i,e){let t=Ye("#pop");t.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}var tp=new U,VM=new qe,QM=new U,WM=new ln;function qM(i){let e=X.ball;tp.copy(Jt.position),Jt.position.set(e.x,e.y,e.z);let t=e.x-tp.x,n=e.z-tp.z,s=Hs(t,n);s>1e-5&&s<2&&(ep.set(n/s,0,-t/s),af.setFromAxisAngle(ep,s/ae),Jt.quaternion.premultiply(af)),e.curl&&(af.setFromAxisAngle(ep.set(0,1,0),Math.sign(e.curl)*i*26),Jt.quaternion.premultiply(af));let r=Hs(e.vx,e.vy,e.vz);yi.push(e.x,e.y,e.z,!e.owner&&r>9.5?fc((r-9)/5):0)}function XM(i){let e=X.p[X.ctl],t=at==="play";Wo.visible=Vr.visible=t,t&&(Wo.position.set(e.x,.015,e.z),Wo.scale.setScalar(1+.06*Ii(performance.now()/160)),Vr.position.set(e.x,1.98+.05*Ii(performance.now()/200),e.z),Vr.visible=!Se.on&&!(e.act&&e.act.type==="strike")),ws.visible=!1;let n=X.ball.target;if(t&&n&&n.team===0&&!X.ball.owner?(ws.visible=!0,ws.position.set(n.x,.014,n.z),ws.scale.setScalar(1.25+.15*Ii(performance.now()/70)),n.go&&X.ball.air&&ws.position.set(n.go.bx,.014,n.go.bz)):ws.scale.setScalar(1),t&&Qr()&&!Se.on){let s=X.pick(e,an.mx,an.mz);s&&(ws.visible=!0,ws.position.set(s.x,.014,s.z))}if(Yi.visible=rs.visible=Se.on&&Se.t>.1,Yi.visible){let s=X.path(e,Se.tx,Se.ty,Se.pow),r=s.style==="curl"?"#19e0ff":s.style==="chip"?"#b6ff2e":"#ffc02e";Yi.material.color.set(r),rs.children[0].material.color.set(r),s.pts.forEach((c,l)=>{let h=.55+.75*(1-l/22)+.18*Ii(performance.now()/90-l*.7);Yi.setMatrixAt(l,VM.compose(dp.set(c[0],c[1],c[2]),WM,QM.setScalar(l?h:.001)))}),Yi.instanceMatrix.needsUpdate=!0,rs.position.set(Se.tx,Se.ty,G-.02),rs.children[0].scale.setScalar(1+X.wobble(e,Se.tx,Se.pow)*2.6);let a=Math.round(Ac(Rv(Se.tx-e.x,G-e.z))*180/Hr),o=Math.round(Hs(Se.tx-e.x,G-e.z));Ye("#how").innerHTML=`<b style="color:${r}">${s.style==="curl"?"INSIDE OF THE FOOT":s.style==="chip"?"UNDER THE BALL":"LACES"}</b><span>Shot angle ${a}\xB0 \xB7 ${o} m</span>`,Ye("#pw i").style.width=Se.pow*100+"%"}Ye("#aim").hidden=!Yi.visible,Ye("#btns").classList.toggle("aiming",Yi.visible)}function Vv(){let i=0,e=(t,n,s,r)=>{let a=pf[i++];a.visible=!0,a.position.set(t,.009,n);let o=_s(0,1-s*1.6);a.scale.set(r,1,r),a.material.opacity=o};for(let t of xn){let n=t.pl.group.position,s=t.pl.group.rotation.y,r=t.pose;for(let a of[S.L,S.R]){let o=r[a],c=r[a+2]+.03;e(n.x+o*Gr(s)+c*Ii(s),n.z-o*Ii(s)+c*Gr(s),r[a+1]-.085+r[S.ry],.42)}}for(X&&e(Jt.position.x,Jt.position.z,(Jt.position.y-ae)*.35,.42);i<17;i++)pf[i].visible=!1}var Tv=0,lf=0,cf=0;function Qv(i){requestAnimationFrame(Qv);let e=Di(.5,(i-Tv)/1e3||.016),t=Di(.05,e);if(Tv=i,!document.hidden&&(gp(t),Lv(),lf+=e,cf++,cf>=70||lf>1.6)){let n=lf/cf;lf=cf=0,n>.0265&&Ms<up.length-1&&at!=="load"&&(Ms++,mf())}}var YM=()=>{let i=X.p[X.ctl];return i.act&&i.act.first&&!i.act.hit&&i.act.kind==="shot"||X.ball.air&&X.ball.last&&X.ball.last.team===0&&G-i.z<8&&!!X.hint()},hc=0,Ev=!1;function gp(i){if(at==="menu")return $M(i);if(!X||Pa)return;LM(),Or&&(Or.t+=i,Qr()?Or.t>.55&&vf():Or=null),Se.on&&(Ev=Nv()),Se.on&&(Se.t+=i,zv(),Qr()?Se.t>2.6&&gf():Se.on=!1);let e=X.p[X.ctl],t=X.p.find(c=>c.team===0&&c.act&&c.act.type==="strike"&&c.act.shot),n=at==="goal"?Ar<.7?.45:1:Se.on&&Se.t>.12?.16:t&&t.act.t<ns[t.act.style]+.05&&t.act.pow>.5?.55:at==="play"&&YM()?.62:1;Af+=(n-Af)*Di(1,i*16);let s=i*Af;if(at!=="replay"){hc+=s;let c=1/90,l=0;for(;hc>=c&&l++<8;)X.step(c,an),hc-=c;l>8&&(hc=0);for(let h of X.p)xn[h.id].update(h,s);qM(s),(at==="play"||at==="goal"&&Ar<.75)&&zM(s),X.events.length&&HM()}if(at==="play")Sa(i,Se.on&&Se.t>Uv()?wv(e,Se.tx):t&&t.act&&t.act.shot&&!t.act.first&&t.act.t<.62&&(!pp()||Ev)?wv(t,t.act.shot.tx):yv());else if(at==="goal"){if(Ar+=i,Ar<.8)Sa(i,{...yv(),k:3});else{X.cele||(X.cele=!0,X.celebrate());let c=X.scorer,l=.6+Ar*.35,h=[Ii(c.yaw),Gr(c.yaw)];rn.set(c.x+Ii(c.yaw+l)*3.4,1.5,c.z+Gr(c.yaw+l)*3.4),rn.x=_s(-xe+.4,Di(xe-.4,rn.x)),rn.z=_s(-G+.5,Di(G-.5,rn.z)),hi.set(c.x,.95,c.z),Sa(i,{p:rn,t:hi,f:as()?56:40,k:Ar<.86?60:5})}Ar>2.9&&(X.cele=!1,Ov())}else if(at==="replay")UM(i);else if(at==="end"){ff+=i;let c=X.p[1],l=c.yaw+.4+ff*.18;rn.set(c.x+Ii(l)*3.6,1.45,c.z+Gr(l)*3.6),rn.x=_s(-xe+.4,Di(xe-.4,rn.x)),hi.set(c.x,as()?.75:.95,c.z),Sa(i,{p:rn,t:hi,f:as()?58:40,k:4}),ff>1.5&&!xp&&eS()}at!=="replay"?XM(i):Wo.visible=ws.visible=Vr.visible=Yi.visible=rs.visible=!1,Vv(),yi.draw(qt),Ca.update(at==="replay"?i*.4:s),Gs=_s(.12+(X.ball.z>5?.12:0),Gs-i*.22),un.u.hype.value+=(Gs-un.u.hype.value)*Di(1,i*6),nf(Gs),at==="play"&&!Pa&&pv(X.ball.owner===X.p[1]?mr(ji).name:""),at==="play"&&(Ho(X.golden||X.clock<=15?"hot":"play"),jM(s)),un.update(s,Ht.t.lengthSq()?{x:X.ball.x,z:_s(-G,Di(G,Zn(Ht.t.z,X.ball.z,.5)))}:X.ball);let r=qt.position.z>-G+.1;for(let c of un.near)c.visible=r;let a=qt.position.x>-xe+.1;for(let c of un.left)c.visible=a;let o=a||qt.position.y<6?.1:5.5;qt.near!==o&&(qt.near=o,qt.updateProjectionMatrix());for(let c of xn){let l=c.pl.group;l.visible=at==="end"||Hs(l.position.x-qt.position.x,l.position.z-qt.position.z)>1.7||qt.position.y>4}vp()}var Cv=0,np=9;function jM(i){let e=X.p[X.ctl],t=Math.floor(e.ph*2);t!==Cv&&(Cv=t,e.v>1.5&&dt.step(fc(e.v/5.5))),np-=i,np<0&&(np=9+Math.random()*9,(Math.random()<.65?dt.clap:dt.chant)())}var JM=(i,e)=>{let t=e?(bc[i.pw&&i.pw.move]||["SKILL"])[0]:"SLIDE";Ye("#skill b").textContent=t,Ye("#skill").classList.toggle("long",t.length>5)},lp="",Pv=null;function vp(){let i=Qr(),e=Math.ceil(X.clock),t=X.p[X.ctl],n=at==="play"&&!i?Pv=X.hint()||(X.want&&X.want.kind==="shot"||t.act&&t.act.first?Pv:null):null,s=i&&X.wide(t,an.mz),r=!i&&X.ball.target===t,a=[X.score,e,i,n,s,r,X.golden,Math.ceil((X.p[X.ctl].skillCool||0)*4),Math.round((t.en??1)*24),!!t.sprint,!!t.tired,t.id].join();if(a===lp)return;lp=a,Ye("#s0").textContent=X.score[0],Ye("#s1").textContent=X.score[1],Ye("#clk").textContent=X.golden?"GOLD":(e/60|0)+":"+String(e%60).padStart(2,"0"),Ye("#clk").classList.toggle("hot",e<=10);let o=Ye("#btns");o.classList.toggle("def",!i&&!n),o.classList.toggle("hit",!!n),o.classList.toggle("wide",s),Ye("#shoot b").textContent=i?"SHOOT":n||"TACKLE",Ye("#pass b").textContent=s?"CROSS":i||r?"PASS":"SWITCH",JM(t,i),Ye("#skill").style.setProperty("--cd",fc(i?(t.skillCool||0)/2.4:(t.cool||0)/1.15));let c=Ye("#sprint");c.style.setProperty("--en",t.en??1),c.classList.toggle("on",!!t.sprint),c.classList.toggle("low",!!t.tired||(t.en??1)<.28)}function Ba(i){document.body.dataset.ui=i,Ye("#hud").hidden=!i,Ye("#goal").hidden=i!=="goal",Ye("#skip").hidden=!(i==="goal"||i==="replay"),Ye("#rep").hidden=i!=="replay"}function qo(i){at!=="play"&&i||(Pa=i,Or=null,i?(Se.on=!1,Xo(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><button data-a="how">How to play</button><div class="row"><button data-a="mus">${Ne.music?"Music: on":"Music: off"}</button><button data-a="snd">${Ne.sound?"Sound: on":"Sound: off"}</button>${mv()}</div><button data-a="quit">Leave match</button>`)):Xo(""))}var Xo=i=>{let e=Ye("#sheet");e.innerHTML=i?`<div class="card">${i}</div>`:"",e.hidden=!i},KM=i=>'<i class="st">'+"\u2605".repeat(i)+"<u>"+"\u2605".repeat(5-i)+"</u></i>";function bp(){Ho("menu"),Fv(),X=null,at="menu",Ba(""),Pa=!1,ur=!0,Xo(""),yi.clear(),Wo.visible=ws.visible=Vr.visible=Yi.visible=rs.visible=!1,Ye("#aim").hidden=!0,Ye("#pop").classList.remove("go"),tt=new Fr(Qo()),tt.pl.group.rotation.y=Hr,Os(),wf("Menu")}var xf="play",xi=null,ZM={id:1,x:0,z:2,vx:0,vz:0,v:0,yaw:Hr,ph:0,lean:0,act:null};function Os(){xi===null&&(xi=Di(Ne.open,5)-1);let i=Ye("#menu");i.hidden=!1;let e=i.querySelector(".rs")?.scrollTop||0,t=i.querySelector(".rs .sw")?.scrollLeft||0;if(i.innerHTML=`<header><h1><small>KICKADEMY</small>STREET <em>3v3</em></h1><span class="ics"><button class="ic ${Ne.music?"":"off"}" data-a="mus" aria-label="Music ${Ne.music?"on":"off"}">\u266B</button><button class="ic" data-a="snd" aria-label="Sound ${Ne.sound?"on":"off"}">${Ne.sound?"\u{1F50A}":"\u{1F507}"}</button></span></header><div class="sp"></div>`+(xf==="play"?`<section><div class="lv" role="group" aria-label="Level">${Kl.map((n,s)=>`<button data-l="${s}" class="${Ne.level===s?"on":""}" aria-pressed="${Ne.level===s}">${n.name}</button>`).join("")}</div><div class="rv">${Po.map((n,s)=>{let r=s>=Ne.open,a=Ap[s];return`<button data-r="${s}" class="${s===xi?"on":""} ${r?"lock":""}" ${r?"disabled":""} style="--a:${a.a};--b:${a.b}"><span class="kit"></span><b>${n.name}</b>${r?'<i class="st">\u{1F512}</i>':KM(n.stars)}${Ne.stars[n.id]?"<s>\u2714</s>":""}</button>`}).join("")}</div><div class="row"><button data-a="room" class="alt">${mr(ji).name} \xB7 Lv ${gc(ji).level}</button><button data-a="play" class="big">PLAY</button></div></section>`:`<section class="room"><div class="rs"><label>Your player</label>${Np(ji,"")}${qp(Ne.wins,ji)}<label>Kit</label><div class="sw">${uc.map((n,s)=>`<button data-k="kit" data-v="${s}" class="${Ne.kit===s?"on":""}" aria-label="Kit ${s+1}">${Iv.img("k"+s+mr(ji).id+Ne.number,{...Qo(),...n,boots:hp[s],number:Ne.number},{full:!0,bg:["#8fa6e8","#2b3676"]})}</button>`).join("")}</div></div><div class="row"><button data-a="num" class="alt">Number ${Ne.number}</button><button data-a="done" class="big">DONE</button></div></section>`),e||t){let n=i.querySelector(".rs");if(n){n.scrollTop=e;let s=n.querySelector(".sw");s&&(s.scrollLeft=t)}}}function $M(i){if(!tt)return;let e=ZM;tt.time+=i;let t=tt.time,n=t%9;tt.t.set(tn()),bn(tt.t,t,1,.05);let s=.62,r=t%s/s,a=Math.floor(t/s)%2?1:-1,o=a>0?S.L:S.R,c=Ii(Hr*fc((r+.22)%1/.44))*((r+.22)%1<.44?1:0);tt.t[o+1]=.085+.26*c,tt.t[o+2]=.03+.26*c,tt.t[o+3]=-.12*c,tt.t[o]*=1-.35*c,tt.t[S.py]-=.02,tt.t[S.px]-=a*.035*c,tt.t[S.cpitch]=.14,tt.t[S.hpitch]=.22-.2*r*(1-r)*4,tt.t[S.AL+1]=tt.t[S.AR+1]=.55+.1*c,tt.t[S.AL+3]=tt.t[S.AR+3]=.8,tt.t[S.AL]=.15+.2*c*a,tt.t[S.AR]=.15-.2*c*a,Ls(tt.pose,tt.pose,tt.t,1-hf(-i*26)),tt.pl.mat.userData.u.smile.value=.75,tt.pl.face(0,i),tt.pl.set(tt.pose,e.x,e.z,Hr+.25+Ii(t*.4)*.3);let l=tt.pl.group.rotation.y,h=.4,A=.34+.62*4*r*(1-r),f=Zn(a,-a,r)*.06;Jt.position.set(e.x+Ii(l)*h+Gr(l)*f,A+.07,e.z+Gr(l)*h-Ii(l)*f),Jt.rotation.x+=i*5;let u=as(),d=xf==="room";rn.set(e.x+(u?0:.9),1.25,e.z-(u?d?6.2:4.9:4.6)),hi.set(e.x+(u?0:.9),u?d?-.62:.42:.75,e.z),Sa(i,{p:rn,t:hi,f:u?50:34,k:4}),Vv();let m=pf[2];m.visible=!0,m.position.set(Jt.position.x,.009,Jt.position.z),m.scale.set(.35,1,.35),m.material.opacity=.6,yi.push(0,-9,0,0),yi.draw(qt),Ca.update(i),un.u.hype.value=.12,un.update(i,e);for(let g of un.near)g.visible=!0;nf(.08)}function cp(){Ye("#menu").hidden=!0,Fv(),Xo(""),df="",X=new RA(Po[xi],Math.random,Ne.level,gc(ji)),X.p[1].pw=Wp(gc(ji),Ne.wins,ji),X.rv=Po[xi];for(let i of X.p)!i.gk&&i.id!==1&&(i.trick=i.team?{move:["step","drag","spin","meg"][(i.i+xi)%4],mv:.04*xi}:{move:i.i?"spin":"meg",mv:Math.min(.7,.1+.03*Ne.wins)});xn=X.p.map(i=>new Fr(SM(i.team,i.i,xi)));for(let i of xn)i.pl.detail(Ms<2);for(let i of X.p)bn(xn[i.id].pose,0,i.id,.2);Jt.position.set(0,ae,0),On.length=0,ur=!0,at="play",xp=!1,hc=0,Af=1,lp="",op=!1,wa=uf="",dv(["kick","shot","goal","them","save","post","miss","steal","skill","x"]),setTimeout(()=>{at==="play"&&Dn("kick3")},900),Ye("#n0").textContent=(Ne.name||"YOU").toUpperCase().slice(0,8),Ye("#n1").textContent=X.rv.name.toUpperCase(),Ye("#hud").style.setProperty("--h",uc[Ne.kit].a),Ye("#hud").style.setProperty("--r",Ap[xi].a),Ba("play"),vp(),gp(1/60),wf("Match: "+X.rv.name),Ne.seen?_a(X.rv.name.toUpperCase(),Kl[Ne.level].name+" \xB7 Kick off!"):(Ne.seen=!0,Ma(),Pa=!0,Wv(!0))}function Wv(i){Xo(`<h2>How to play</h2><ul><li><b>Move</b> Put your thumb on the left side and slide it.</li><li><b>Shoot</b> Hold, slide to aim, let go. Time slows down while you aim.</li><li><b>Your foot</b> Aim at a corner to curl it with the inside of the foot. Hold longer for a laces power shot. Aim high with a short hold to chip.</li><li><b>Pass</b> Tap: along the ground, into your friend\u2019s run. Hold: a high ball over the defenders.</li><li><b>Cross</b> Out wide near their goal, Pass turns into Cross. Tap for a head, hold for a low one.</li><li><b>Header, volley</b> When the big button turns green, press it before the ball arrives.</li><li><b>Sprint</b> Hold SPRINT to run faster, or tap it for a short burst. The ring is your energy: let go and it fills up again.</li><li><b>Skill</b> Every player has a move: stepover, roulette, drag back, nutmeg or rainbow. Press it when a defender is close.</li><li><b>No ball?</b> The buttons turn into Tackle, Switch and Slide.</li></ul><button class="big" data-a="go">${i?"Let\u2019s play":"Back to the match"}</button>`)}var xp=!1;function eS(){xp=!0;let i=X.score[0]>X.score[1],e=X.rv,t=!1;if(i&&(Ne.wins++,Ne.stars[e.id]=(Ne.stars[e.id]||0)+1,xi+1>=Ne.open&&Ne.open<Po.length&&(Ne.open=xi+2,t=!0),Ma(),Ea)){df="Saving board points\u2026";try{Ea.postMessage({type:"award"})}catch{}}Xo(`<h2 class="${i?"win":""}">${i?"You win!":"So close!"}</h2><div class="fin"><b>${X.score[0]}</b><i>\u2013</i><b>${X.score[1]}</b></div><p>${i?t?`${Po[xi+1].name} are waiting for you now.`:"The court is yours.":"Shake hands and go again. Aim for the corners."}</p><div class="stat"><span><b>${X.stats.shots}</b>shots</span><span><b>${X.stats.passes}</b>passes</span><span><b>${X.stats.skills}</b>skills</span><span><b>${X.stats.steals}</b>steals</span></div>${i&&Ea?`<p id="board" role="status">${df}</p>`:""}<button class="big" data-a="${t?"next":"again"}">${t?"Next rival":"Play again"}</button><button data-a="quit">Menu</button>`)}document.addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset.a;if(ef(),(t||e.dataset.r||e.dataset.k)&&dt.ui(),e.dataset.l&&(Ne.level=+e.dataset.l,Ma(),dt.ui(),Os()),e.dataset.move&&Qp(e.dataset.move,yc(Ne.wins))&&Os(),t==="mus"&&(Ne.music=!Ne.music,Ma(),sf(Ne.music),at==="menu"?Os():qo(!0)),e.dataset.r&&(xi=+e.dataset.r,Os()),e.dataset.hero){kp(e.dataset.hero),dt.ui();let n=tt.time;tt.dispose(),tt=new Fr(Qo()),tt.time=n,Os()}if(e.dataset.k){Ne[e.dataset.k]=+e.dataset.v,Ma();let n=tt.time;tt.dispose(),tt=new Fr(Qo()),tt.time=n,Os()}(t==="play"||t==="again")&&cp(),t==="next"&&(xi++,cp()),t==="room"&&(xf="room",Os()),t==="done"&&(xf="play",Os()),t==="num"&&(Ne.number=Ne.number%99+1,Ma(),clearTimeout(Bv),e.textContent="Number "+Ne.number,Bv=setTimeout(()=>{if(at==="menu"){let n=tt.time;tt.dispose(),tt=new Fr(Qo()),tt.time=n}},250)),t==="snd"&&(Ne.sound=!Ne.sound,Ma(),tf(Ne.sound),at==="menu"?Os():qo(!0)),t==="go"&&qo(!1),t==="how"&&Wv(!1),t==="quit"&&bp()});var Bv;RM();CM().catch(i=>{console.error(i),Ye("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});yf&&(window.__g={scene:Kn,get trail(){return yi},get sim(){return X},get mode(){return at},au:$d,get aim(){return Se},inp:an,keys:fn,tick:gp,draw:Lv,play:cp,shootDown:ip,endAim:gf,passDown:sp,passUp:vf,skillDown:rp,setAuto(i){kv=i},setLv(i){Ms=i,mf()},set pick(i){xi=i},info:os.info,S:Ne,cam:qt,world:un,get players(){return xn},toMenu:bp,startReplay:Ov,C:Ht});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
