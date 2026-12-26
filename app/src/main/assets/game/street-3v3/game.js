(()=>{var zv=Object.defineProperty;var Ip=(i,t)=>{for(var e in t)zv(i,e,{get:t[e],enumerable:!0})};var mc=[{id:"kian",name:"Kian",role:"Finisher",look:{head:"kian",skin:"#e3ae85",hair:"short",hairColor:"#2b1b12",iris:"#5a3518",girl:0}},{id:"zuri",name:"Zuri",role:"Rocket",look:{head:"zuri",skin:"#6a3d25",hair:"puffs",hairColor:"#15100e",iris:"#3f2412",girl:1}},{id:"mika",name:"Mika",role:"Wizard",look:{head:"mika",skin:"#eebf96",hair:"side",hairColor:"#17130f",iris:"#3a2414",girl:0}},{id:"ruby",name:"Ruby",role:"Playmaker",look:{head:"ruby",skin:"#f5cdb0",hair:"tail",hairColor:"#a8481c",iris:"#3f7d4a",girl:1,freckles:1}}],Lu=null,Fa=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Fp=()=>"kickademy.hero."+Fa(),Dp={kian:{shot:5,dribble:3,pass:2,speed:3},zuri:{shot:3,dribble:3,pass:2,speed:5},mika:{shot:2,dribble:5,pass:3,speed:3},ruby:{shot:3,dribble:2,pass:5,speed:3}},kr=()=>{try{let i=JSON.parse(localStorage.getItem("kickademy.growth."+Fa())||"null");return i&&typeof i=="object"&&i.heroes?i:null}catch{return null}};function za(i){let t=_o(i),e=kr(),n={level:e&&Number.isFinite(e.level)?e.level:1};for(let s in Dp.kian){let r=e&&e.heroes[t]&&e.heroes[t].skills?+e.heroes[t].skills[s]:NaN,o=e&&e.coach?+e.coach[s]:0;n[s]=Math.min(10,Math.max(1,Number.isFinite(r)?r:Dp[t][s])+(o>0?Math.min(2,o):0))}return n}function gc(i){let t=za(i),e=n=>Math.max(-.15,Math.min(1,(n-3)/7));return{shot:e(t.shot),dribble:e(t.dribble),pass:e(t.pass),speed:e(t.speed),level:t.level}}var _o=(i="kian")=>{let t=Lu;try{t=localStorage.getItem(Fp())||Lu}catch{}return mc.some(e=>e.id===t)?t:i},zp=i=>{if(mc.some(t=>t.id===i)){Lu=i;try{localStorage.setItem(Fp(),i),localStorage.setItem("kickademy.heroNew."+Fa(),"1")}catch{}}},Ar=i=>{let t=_o(i);return mc.find(e=>e.id===t)},Up=[["shot","Shot"],["dribble","Dribble"],["pass","Pass"],["speed","Speed"]],Lp=()=>"kickademy.spend."+Fa(),Uv=i=>{let t=kr(),e=t&&t.heroes[_o(i)];return e&&e.free>0?+e.free:0};function Nv(i,t){let e=kr(),n=_o(t),s=e&&e.heroes[n];if(!s||!(s.free>0)||!Up.some(r=>r[0]===i)||!(s.skills[i]<(e.max||8)))return!1;s.free--,s.skills[i]++;try{let r=JSON.parse(localStorage.getItem(Lp())||"[]");r.push([n,i]),localStorage.setItem(Lp(),JSON.stringify(r)),localStorage.setItem("kickademy.growth."+Fa(),JSON.stringify(e))}catch{return!1}return!0}function Np(i,t){let e=kr();if(!e)return"";let n=_o(i),s=e.heroes[n];if(!s||!s.skills)return"";let r=e.max||8,o=za(i),a=Uv(i),l=e.next?Math.max(4,Math.min(100,Math.round((e.xp-e.from)/(e.next-e.from)*100))):100;return`<div class="hg-top"><b>Level ${o.level}</b>${a?`<p class="hg-free"><b>${a}</b> skill point${a>1?"s":""}! Tap +</p>`:`<span>${e.next?`${e.next-e.xp} XP to level ${o.level+1}`:"Top level!"}</span>`}</div><div class="hg-bar"><i style="width:${l}%"></i></div>${Up.map(([c,A])=>{let f=+s.skills[c]||0,u=o[c]-f;return`<div class="hg-row ${t===c?"up":""}"><b>${A}</b><span role="img" aria-label="${A} ${o[c]} of ${r+2}">${Array.from({length:r+2},(h,d)=>`<i class="${d<f?"on":d<f+u?"co":""}"></i>`).join("")}</span>${a?`<button type="button" data-grow="${c}" ${f>=r?"disabled":""} aria-label="Add a point to ${A}">${f>=r?"Max":"+"}</button>`:""}</div>`}).join("")}`}typeof document<"u"&&document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-grow]");if(!t)return;let e=t.closest(".hgrow");Nv(t.dataset.grow,e.dataset.first||void 0)&&(e.innerHTML=Np(e.dataset.first||void 0,t.dataset.grow),dispatchEvent(new Event("kickademy:grow")))});var kv='.heroes{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heroes button{padding:0 0 6px;border:3px solid transparent;border-radius:16px;overflow:hidden;background:#ffffff1c;color:#fff;font:400 15px/1.15 "Lilita One","Lilita",sans-serif;min-height:0;height:auto;width:auto;display:block;text-align:center;touch-action:manipulation;box-shadow:none}.heroes img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;margin-bottom:4px}.heroes small{display:block;font:700 11px/1.1 Nunito,sans-serif;opacity:.85}.heroes button[aria-pressed=true]{border-color:#ffd23f;background:#ffd23f;color:#1b1f3a}@media(max-height:480px){.heroes{gap:6px}.heroes img{aspect-ratio:1.7;object-position:50% 34%;margin-bottom:2px}.heroes button{font-size:13px;padding-bottom:4px}.heroes small{display:none}}.hpick{display:grid;gap:8px;min-width:0}.hgrow{display:grid;gap:5px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.2 Nunito,sans-serif}.hgrow:empty{display:none}.hgrow p{margin:0}.hg-top{display:flex;justify-content:space-between;align-items:center;gap:8px}.hg-top>b{font:400 18px/1 "Lilita One","Lilita",sans-serif;color:#ffd23f}.hg-bar{height:9px;border-radius:6px;background:#0006;overflow:hidden}.hg-bar i{display:block;height:100%;border-radius:6px;background:#ffd23f}.hgrow .hg-free{background:#ffd23f;color:#1b1f3a;border-radius:10px;padding:4px 10px;font-size:14px;line-height:1.2}.hg-row{display:flex;align-items:center;gap:8px;min-height:22px}.hg-row>b{width:58px;flex:none;font:400 15px/1 "Lilita One","Lilita",sans-serif}.hg-row>span{flex:1;display:flex;gap:3px}.hg-row>span i{flex:1;height:9px;border-radius:5px;background:#ffffff30}.hg-row>span i.on{background:#ffd23f}.hg-row>span i.co{background:#7cf2c0}.hgrow .hg-row button{flex:none;width:46px;min-width:0;height:44px;min-height:0;padding:0;margin:0;border:0;border-radius:13px;background:#ffd23f;color:#1b1f3a;font:400 24px/1 "Lilita One","Lilita",sans-serif;box-shadow:0 3px 0 #b98a10;touch-action:manipulation}.hgrow .hg-row button[disabled]{background:#ffffff30;color:#fff;box-shadow:none;font-size:14px}@media(max-height:480px){.hgrow{grid-template-columns:1fr 1fr;gap:4px 12px;padding:8px 10px}.hg-top,.hg-bar{grid-column:1/-1}.hg-bar{height:7px}.hgrow .hg-row button{height:40px}.hg-row{display:grid;grid-template-columns:1fr auto;gap:3px 8px;align-items:center}.hg-row>b{width:auto;font-size:14px;align-self:end}.hg-row>span{gap:2px;grid-column:1;align-self:start;width:100%}.hg-row>span i{height:7px}.hgrow .hg-row button{grid-column:2;grid-row:1/3}}@media (prefers-reduced-motion:no-preference){.hg-row.up{animation:hgup .6s}@keyframes hgup{35%{transform:scale(1.05);filter:brightness(1.5)}}}';function kp(i,t="../street-3v3/"){if(!document.getElementById("heroCss")){let n=document.createElement("style");n.id="heroCss",n.textContent=kv,document.head.append(n)}let e=_o(i);return`<div class="hpick"><div class="heroes" role="group" aria-label="Choose your player">${mc.map(n=>`<button type="button" data-hero="${n.id}" aria-pressed="${n.id===e}"><img src="${t}hero-${n.id}.webp" alt="" width="160" height="160">${n.name}<small>${n.role}</small></button>`).join("")}</div><div class="hgrow" data-first="${i||""}">${Np(i)}</div></div>`}var xc={step:["STEP","Stepover","Quick feet over the ball, then past him"],spin:["SPIN","Roulette","A full turn with the ball, away from the defender"],drag:["DRAG","Drag back","Stop, roll it back and go the other way"],meg:["NUTMEG","Nutmeg","The ball goes through his legs, you go round him"],rain:["RAINBOW","Rainbow","Flick the ball over his head and run onto it"]},Op=[["step",1],["spin",2],["drag",4],["meg",6],["rain",9]],Ov=()=>{try{return localStorage.getItem("kickademy.player")||"me"}catch{return"me"}},Gp=()=>"kickademy.move."+Ov(),Fu=null,wc=i=>{let t=kr();return Math.max(1,Math.min(30,t&&t.level?t.level:1+Math.floor((i||0)/3)))},Hp=i=>Op.filter(t=>t[1]<=i).map(t=>t[0]),Vp=i=>{let t=Fu;try{t=localStorage.getItem(Gp())||Fu}catch{}let e=Hp(i);return e.includes(t)?t:e[e.length-1]},Qp=(i,t)=>{if(!Hp(t).includes(i))return!1;Fu=i;try{localStorage.setItem(Gp(),i)}catch{}return!0},yc={shot:["rocket","Rocket shot"],dribble:["glue","Glue feet"],pass:["radar","Radar pass"],speed:["turbo","Turbo"]},vc=6;function Gv(i,t){let e=za(t),n=wc(i),s=[],r={};for(let o in yc)e[o]>=vc&&(s.push(yc[o][0]),r[o]=.18);return{move:Vp(n),mv:Math.min(1,.15+.05*(n-1)+.05*Math.max(0,e.dribble-3)),powers:s,plus:r}}var Wp=(i,t,e)=>{let n=Gv(t,e),s={...i,move:n.move,mv:n.mv,powers:n.powers};for(let r in n.plus)s[r]=(s[r]||0)+n.plus[r];return s};function Xp(i,t){let e=wc(i),n=Vp(e),s=za(t),r=!!kr();return`<div class="mvs"><b>Your move</b><div class="mvl" role="group" aria-label="Your move">${Op.map(([o,a])=>{let l=a>e;return`<button type="button" data-move="${o}" ${l?"disabled":""} aria-pressed="${o===n}"><b>${xc[o][1]}</b><small>${l?r?"Level "+a:(a-1)*3+" wins":o===n?"On":"Use"}</small></button>`}).join("")}</div><p>${xc[n][2]}.</p><b>Your powers</b><div class="mvl pw">${Object.keys(yc).map(o=>`<span class="${s[o]>=vc?"ok":""}"><b>${yc[o][1]}</b><small>${s[o]>=vc?"You have it!":{shot:"Shot",dribble:"Dribble",pass:"Pass",speed:"Speed"}[o]+" "+Math.floor(s[o])+" of "+vc}</small></span>`).join("")}</div></div>`}var Hv='.mvs{display:grid;gap:7px;padding:10px 12px;border-radius:16px;background:#0b102e66;color:#fff;text-align:left;font:800 13px/1.25 Nunito,sans-serif}.mvs>b{font:400 17px/1 "Lilita One",Lilita,sans-serif;color:#ffd23f}.mvs p{margin:0;font-size:13.5px}.mvl{display:flex;flex-wrap:wrap;gap:6px}.mvl button,.mvl span{flex:1 1 84px;min-height:46px;height:auto;width:auto;padding:6px 8px;border-radius:13px;border:2.5px solid transparent;background:#ffffff1c;color:#fff;box-shadow:none;display:grid;gap:2px;justify-items:start;text-align:left;touch-action:manipulation}.mvl b{font:400 15px/1.05 "Lilita One",Lilita,sans-serif;display:block}.mvl small{font:800 11.5px/1.1 Nunito,sans-serif;color:#dfe6ff}.mvl [aria-pressed=true]{border-color:#ffd23f;background:#7b4dff}.mvl button:disabled,.mvl span:not(.ok){opacity:.62}.mvl .ok{border-color:#12b76a;background:#12b76a44}#btns{width:206px!important}#sprint{right:120px;bottom:106px;width:82px;height:82px;background:#12b7a6;box-shadow:0 6px 0 #0a7468,inset 0 0 0 3px #ffffff40;font-size:16px;--en:1}#sprint:before{content:"";position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(#d6ff3a calc(var(--en)*360deg),#ffffff33 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(closest-side,#0000 calc(100% - 6px),#000 calc(100% - 5px))}#sprint.low:before{background:conic-gradient(#ff5d4a calc(var(--en)*360deg),#ffffff33 0)}#sprint.on{background:#d6ff3a;color:#1a1f3c;text-shadow:none}.aiming #sprint,.setp #sprint{opacity:0;pointer-events:none}#skill{font-size:15px!important}#skill.long{font-size:13px!important}.def #skill{background:#ff8a1f!important;box-shadow:0 6px 0 #b1560a,inset 0 0 0 3px #ffffff40!important}';function Yp(){if(typeof document>"u"||document.getElementById("mvCss"))return;let i=document.createElement("style");i.id="mvCss",i.textContent=Hv,document.head.append(i)}function qp(i,t){let e={hold:!1,u:0,get tap(){return performance.now()<this.u?1:0}},n=null,s=0;i.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),i.setPointerCapture(o.pointerId),n=o.pointerId,s=performance.now(),e.hold=!0,t&&t()});let r=o=>{o.pointerId===n&&(n=null,e.hold=!1,performance.now()-s<260&&(e.u=performance.now()+1500))};return i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),e}var Im=0,gf=1,Dm=2;var qr=1,Lm=2,ea=3,_s=0,xn=1,Dn=2,qs=0,na=1,br=2,vf=3,xf=4,Fm=5;var Jr=100,zm=101,Um=102,Nm=103,km=104,Om=200,Gm=201,Hm=202,Vm=203,yf=204,wf=205,Qm=206,Wm=207,Xm=208,Ym=209,qm=210,Jm=211,Km=212,Zm=213,jm=214,Jc=0,Kc=1,Zc=2,Ho=3,jc=4,$c=5,tA=6,eA=7,PA=0,$m=1,t0=2,bs=0,Sl=1,El=2,Tl=3,Cl=4,Bl=5,Pl=6,Kr=7,cf="attached",e0="detached",_f=300,Zr=301,ia=302,RA=303,IA=304,Vs=1e3,gs=1001,nA=1002,In=1003,n0=1004;var Rl=1005;var Ai=1006,DA=1007;var os=1008;var yi=1009,bf=1010,Mf=1011,sa=1012,LA=1013,as=1014,Di=1015,yn=1016,FA=1017,zA=1018,jr=1020,Sf=35902,Ef=35899,Tf=1021,Cf=1022,Yi=1023,Qs=1026,Js=1027,UA=1028,NA=1029,Mr=1030,kA=1031;var OA=1033,Il=33776,Dl=33777,Ll=33778,Fl=33779,GA=35840,HA=35841,VA=35842,QA=35843,WA=36196,XA=37492,YA=37496,qA=37488,JA=37489,zl=37490,KA=37491,ZA=37808,jA=37809,$A=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,Ah=37821,hh=36492,uh=36494,fh=36495,dh=36283,ph=36284,Ul=36285,mh=36286;var ja=2300,iA=2301,Yc=2302,Af=2303,hf=2400,uf=2401,ff=2402;var i0=3200;var Nl=0,s0=1,Ks="",Rn="srgb",$a="srgb-linear",tl="linear",ye="srgb";var qc=7680;var r0=519,o0=512,a0=513,l0=514,Bf=515,c0=516,A0=517,Pf=518,Rf=519,If=35044;var Df="300 es",Hi=2e3,Vo=2001;function Qv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function el(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=el("canvas");return i.style.display="block",i}var Jp={},Qo=null;function nl(...i){let t="THREE."+i.shift();Qo?Qo("log",t,...i):console.log(t,...i)}function u0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=u0(i);let t="THREE."+i.shift();if(Qo)Qo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=u0(i);let t="THREE."+i.shift();if(Qo)Qo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ya(...i){let t=i.join(" ");t in Jp||(Jp[t]=!0,Gt(...i))}function f0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var d0={[Jc]:Jc,[Zc]:tA,[jc]:jc,[Ho]:$c,[Kc]:Kc,[tA]:Zc,[eA]:eA,[$c]:Ho},vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kp=1234567,qa=Math.PI/180,Wo=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Lf(i,t){return(i%t+t)%t}function Xv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yv(i,t,e){return i!==t?(e-i)/(t-i):0}function Ja(i,t,e){return(1-e)*i+e*t}function qv(i,t,e,n){return Ja(i,t,1-Math.exp(-e*n))}function Jv(i,t=1){return t-Math.abs(Lf(i,t*2)-t)}function Kv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $v(i,t){return i+Math.random()*(t-i)}function tx(i){return i*(.5-Math.random())}function ex(i){i!==void 0&&(Kp=i);let t=Kp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nx(i){return i*qa}function ix(i){return i*Wo}function sx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ox(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),A=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),h=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*A,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*A,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*A,a*c);break;case"XZX":i.set(a*A,l*d,l*h,a*c);break;case"YXY":i.set(l*h,a*A,l*d,a*c);break;case"ZYZ":i.set(l*d,l*h,a*A,a*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,t){if(t.constructor===Float32Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uf(i,t){if(t.constructor===Float32Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vh={DEG2RAD:qa,RAD2DEG:Wo,generateUUID:Zs,clamp:he,euclideanModulo:Lf,mapLinear:Xv,inverseLerp:Yv,lerp:Ja,damp:qv,pingpong:Jv,smoothstep:Kv,smootherstep:Zv,randInt:jv,randFloat:$v,randFloatSpread:tx,seededRandom:ex,degToRad:nx,radToDeg:ix,isPowerOfTwo:sx,ceilPowerOfTwo:rx,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:ox,normalize:Uf,denormalize:zf},Vf=class Vf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vf.prototype.isVector2=!0;var bt=Vf,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],A=n[s+2],f=n[s+3],u=r[o+0],h=r[o+1],d=r[o+2],g=r[o+3];if(f!==g||l!==u||c!==h||A!==d){let m=l*u+c*h+A*d+f*g;m<0&&(u=-u,h=-h,d=-d,g=-g,m=-m);let p=1-a;if(m<.9995){let w=Math.acos(m),v=Math.sin(w);p=Math.sin(p*w)/v,a=Math.sin(a*w)/v,l=l*p+u*a,c=c*p+h*a,A=A*p+d*a,f=f*p+g*a}else{l=l*p+u*a,c=c*p+h*a,A=A*p+d*a,f=f*p+g*a;let w=1/Math.sqrt(l*l+c*c+A*A+f*f);l*=w,c*=w,A*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=A,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],A=n[s+3],f=r[o],u=r[o+1],h=r[o+2],d=r[o+3];return t[e]=a*d+A*f+l*h-c*u,t[e+1]=l*d+A*u+c*f-a*h,t[e+2]=c*d+A*h+a*u-l*f,t[e+3]=A*d-a*f-l*u-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),A=a(s/2),f=a(r/2),u=l(n/2),h=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*A*f+c*h*d,this._y=c*h*f-u*A*d,this._z=c*A*d+u*h*f,this._w=c*A*f-u*h*d;break;case"YXZ":this._x=u*A*f+c*h*d,this._y=c*h*f-u*A*d,this._z=c*A*d-u*h*f,this._w=c*A*f+u*h*d;break;case"ZXY":this._x=u*A*f-c*h*d,this._y=c*h*f+u*A*d,this._z=c*A*d+u*h*f,this._w=c*A*f-u*h*d;break;case"ZYX":this._x=u*A*f-c*h*d,this._y=c*h*f+u*A*d,this._z=c*A*d-u*h*f,this._w=c*A*f+u*h*d;break;case"YZX":this._x=u*A*f+c*h*d,this._y=c*h*f+u*A*d,this._z=c*A*d-u*h*f,this._w=c*A*f-u*h*d;break;case"XZY":this._x=u*A*f-c*h*d,this._y=c*h*f-u*A*d,this._z=c*A*d+u*h*f,this._w=c*A*f+u*h*d;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],A=e[6],f=e[10],u=n+a+f;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(A-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(A-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+A)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+A)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,A=e._w;return this._x=n*A+o*a+s*c-r*l,this._y=s*A+o*l+r*a-n*c,this._z=r*A+o*c+n*l-s*a,this._w=o*A-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),A=Math.sin(c);l=Math.sin(l*c)/A,e=Math.sin(e*c)/A,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qf=class Qf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),A=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*A,this.y=n+l*A+a*c-r*f,this.z=s+l*f+r*A-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qf.prototype.isVector3=!0;var D=Qf,zu=new D,Zp=new nn,Wf=class Wf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let A=this.elements;return A[0]=t,A[1]=s,A[2]=a,A[3]=e,A[4]=r,A[5]=l,A[6]=n,A[7]=o,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],A=n[4],f=n[7],u=n[2],h=n[5],d=n[8],g=s[0],m=s[3],p=s[6],w=s[1],v=s[4],y=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*g+a*w+l*M,r[3]=o*m+a*v+l*S,r[6]=o*p+a*y+l*x,r[1]=c*g+A*w+f*M,r[4]=c*m+A*v+f*S,r[7]=c*p+A*y+f*x,r[2]=u*g+h*w+d*M,r[5]=u*m+h*v+d*S,r[8]=u*p+h*y+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8];return e*o*A-e*a*c-n*r*A+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8],f=A*o-a*c,u=a*l-A*r,h=c*r-o*l,d=e*f+n*u+s*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=f*g,t[1]=(s*c-A*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(A*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return Ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return Ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wf.prototype.isMatrix3=!0;var Zt=Wf,Uu=new Zt,jp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ax(){let i={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ks?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$a]:{primaries:t,whitePoint:n,transfer:tl,toXYZ:jp,fromXYZ:$p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:jp,fromXYZ:$p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var Ae=ax();function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,sA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=el("canvas")),bo.width=t.width,bo.height=t.height;let s=bo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=el("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lx=0,Xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nu(s[o].image)):r.push(Nu(s[o]))}else r=Nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var cx=0,ku=new D,kn=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gs,s=gs,r=Ai,o=os,a=Yi,l=yi,c=i.DEFAULT_ANISOTROPY,A=Ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Zs(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case nA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case nA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=_f;kn.DEFAULT_ANISOTROPY=1;var Xf=class Xf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],A=l[4],f=l[8],u=l[1],h=l[5],d=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(A-u)<.01&&Math.abs(f-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(A+u)<.1&&Math.abs(f+g)<.1&&Math.abs(d+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(h+1)/2,M=(p+1)/2,S=(A+u)/4,x=(f+g)/4,T=(d+m)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=T/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-d)*(m-d)+(f-g)*(f-g)+(u-A)*(u-A));return Math.abs(w)<.001&&(w=1),this.x=(m-d)/w,this.y=(f-g)/w,this.z=(u-A)/w,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xf.prototype.isVector4=!0;var Pe=Xf,rA=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends rA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},il=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oA=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var BA=class BA{constructor(t,e,n,s,r,o,a,l,c,A,f,u,h,d,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,A,f,u,h,d,g,m)}set(t,e,n,s,r,o,a,l,c,A,f,u,h,d,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=A,p[10]=f,p[14]=u,p[3]=h,p[7]=d,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new BA().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),A=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*A,h=o*f,d=a*A,g=a*f;e[0]=l*A,e[4]=-l*f,e[8]=c,e[1]=h+d*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=d+h*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*A,h=l*f,d=c*A,g=c*f;e[0]=u+g*a,e[4]=d*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*A,e[9]=-a,e[2]=h*a-d,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*A,h=l*f,d=c*A,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*A,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*A,h=o*f,d=a*A,g=a*f;e[0]=l*A,e[4]=d*c-h,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=h*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,h=o*c,d=a*l,g=a*c;e[0]=l*A,e[4]=g-u*f,e[8]=d*f+h,e[1]=f,e[5]=o*A,e[9]=-a*A,e[2]=-c*A,e[6]=h*f+d,e[10]=u-g*f}else if(t.order==="XZY"){let u=o*l,h=o*c,d=a*l,g=a*c;e[0]=l*A,e[4]=-f,e[8]=c*A,e[1]=u*f+g,e[5]=o*A,e[9]=h*f-d,e[2]=d*f-h,e[6]=a*A,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,hx)}lookAt(t,e,n){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),hr.crossVectors(n,Pi),hr.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),hr.crossVectors(n,Pi)),hr.normalize(),_c.crossVectors(Pi,hr),s[0]=hr.x,s[4]=_c.x,s[8]=Pi.x,s[1]=hr.y,s[5]=_c.y,s[9]=Pi.y,s[2]=hr.z,s[6]=_c.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],A=n[1],f=n[5],u=n[9],h=n[13],d=n[2],g=n[6],m=n[10],p=n[14],w=n[3],v=n[7],y=n[11],M=n[15],S=s[0],x=s[4],T=s[8],L=s[12],P=s[1],B=s[5],U=s[9],O=s[13],R=s[2],G=s[6],X=s[10],Q=s[14],$=s[3],Y=s[7],it=s[11],k=s[15];return r[0]=o*S+a*P+l*R+c*$,r[4]=o*x+a*B+l*G+c*Y,r[8]=o*T+a*U+l*X+c*it,r[12]=o*L+a*O+l*Q+c*k,r[1]=A*S+f*P+u*R+h*$,r[5]=A*x+f*B+u*G+h*Y,r[9]=A*T+f*U+u*X+h*it,r[13]=A*L+f*O+u*Q+h*k,r[2]=d*S+g*P+m*R+p*$,r[6]=d*x+g*B+m*G+p*Y,r[10]=d*T+g*U+m*X+p*it,r[14]=d*L+g*O+m*Q+p*k,r[3]=w*S+v*P+y*R+M*$,r[7]=w*x+v*B+y*G+M*Y,r[11]=w*T+v*U+y*X+M*it,r[15]=w*L+v*O+y*Q+M*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],A=t[2],f=t[6],u=t[10],h=t[14],d=t[3],g=t[7],m=t[11],p=t[15],w=l*h-c*u,v=a*h-c*f,y=a*u-l*f,M=o*h-c*A,S=o*u-l*A,x=o*f-a*A;return e*(g*w-m*v+p*y)-n*(d*w-m*M+p*S)+s*(d*v-g*M+p*x)-r*(d*y-g*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],A=t[10];return e*(o*A-a*c)-n*(r*A-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],A=t[8],f=t[9],u=t[10],h=t[11],d=t[12],g=t[13],m=t[14],p=t[15],w=e*a-n*o,v=e*l-s*o,y=e*c-r*o,M=n*l-s*a,S=n*c-r*a,x=s*c-r*l,T=A*g-f*d,L=A*m-u*d,P=A*p-h*d,B=f*m-u*g,U=f*p-h*g,O=u*p-h*m,R=w*O-v*U+y*B+M*P-S*L+x*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return t[0]=(a*O-l*U+c*B)*G,t[1]=(s*U-n*O-r*B)*G,t[2]=(g*x-m*S+p*M)*G,t[3]=(u*S-f*x-h*M)*G,t[4]=(l*P-o*O-c*L)*G,t[5]=(e*O-s*P+r*L)*G,t[6]=(m*y-d*x-p*v)*G,t[7]=(A*x-u*y+h*v)*G,t[8]=(o*U-a*P+c*T)*G,t[9]=(n*P-e*U-r*T)*G,t[10]=(d*S-g*y+p*w)*G,t[11]=(f*y-A*S-h*w)*G,t[12]=(a*L-o*B-l*T)*G,t[13]=(e*B-n*L+s*T)*G,t[14]=(g*v-d*M-m*w)*G,t[15]=(A*M-f*v+u*w)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,A=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,A*a+n,A*l-s*o,0,c*l-s*a,A*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,A=o+o,f=a+a,u=r*c,h=r*A,d=r*f,g=o*A,m=o*f,p=a*f,w=l*c,v=l*A,y=l*f,M=n.x,S=n.y,x=n.z;return s[0]=(1-(g+p))*M,s[1]=(h+y)*M,s[2]=(d-v)*M,s[3]=0,s[4]=(h-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(d+v)*x,s[9]=(m-w)*x,s[10]=(1-(u+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),l=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),es.copy(this);let c=1/o,A=1/a,f=1/l;return es.elements[0]*=c,es.elements[1]*=c,es.elements[2]*=c,es.elements[4]*=A,es.elements[5]*=A,es.elements[6]*=A,es.elements[8]*=f,es.elements[9]*=f,es.elements[10]*=f,e.setFromRotationMatrix(es),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hi,l=!1){let c=this.elements,A=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),d,g;if(l)d=r/(o-r),g=o*r/(o-r);else if(a===Hi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hi,l=!1){let c=this.elements,A=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),h=-(n+s)/(n-s),d,g;if(l)d=1/(o-r),g=o/(o-r);else if(a===Hi)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Vo)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};BA.prototype.isMatrix4=!0;var Ht=BA,Mo=new D,es=new Ht,Ax=new D(0,0,0),hx=new D(1,1,1),hr=new D,_c=new D,Pi=new D,tm=new Ht,em=new nn,Vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],A=s[9],f=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-A,h),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return em.setFromEuler(this),this.setFromQuaternion(em,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ux=0,nm=new D,So=new nn,zs=new Ht,bc=new D,Ua=new D,fx=new D,dx=new nn,im=new D(1,0,0),sm=new D(0,1,0),rm=new D(0,0,1),om={type:"added"},px={type:"removed"},Eo={type:"childadded",child:null},Ou={type:"childremoved",child:null},hn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Vi,n=new nn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Zt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(im,t)}rotateY(t){return this.rotateOnAxis(sm,t)}rotateZ(t){return this.rotateOnAxis(rm,t)}translateOnAxis(t,e){return nm.copy(t).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(im,t)}translateY(t){return this.translateOnAxis(sm,t)}translateZ(t){return this.translateOnAxis(rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(Ua,bc,this.up):zs.lookAt(bc,Ua,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),So.setFromRotationMatrix(zs),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(om),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(px),Ou.child=t,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(om),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,t,fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,dx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),A=o(t.images),f=o(t.shapes),u=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),A.length>0&&(n.images=A),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let A=a[c];delete A.metadata,l.push(A)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new D(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let A=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=A.position.distanceTo(f.position),h=.02,d=.005;c.inputState.pinching&&u>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Gu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Lf(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gu(o,r,t+1/3),this.g=Gu(o,r,t),this.b=Gu(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=p0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ae.workingToColorSpace(ti.copy(this),t),Math.round(he(ti.r*255,0,255))*65536+Math.round(he(ti.g*255,0,255))*256+Math.round(he(ti.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ti.copy(this),e);let n=ti.r,s=ti.g,r=ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,A=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=A<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=A,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Rn){Ae.workingToColorSpace(ti.copy(this),t);let e=ti.r,n=ti.g,s=ti.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ur),this.setHSL(ur.h+t,ur.s+e,ur.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ur),t.getHSL(Mc);let n=Ja(ur.h,Mc.h,e),s=Ja(ur.s,Mc.s,e),r=Ja(ur.l,Mc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new It;It.NAMES=p0;var rl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ns=new D,Us=new D,Hu=new D,Ns=new D,To=new D,Co=new D,am=new D,Vu=new D,Qu=new D,Wu=new D,Xu=new Pe,Yu=new Pe,qu=new Pe,Gs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ns.subVectors(t,e),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ns.subVectors(s,e),Us.subVectors(n,e),Hu.subVectors(t,e);let o=ns.dot(ns),a=ns.dot(Us),l=ns.dot(Hu),c=Us.dot(Us),A=Us.dot(Hu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,h=(c*l-a*A)*u,d=(o*A-a*l)*u;return r.set(1-h-d,d,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ns.x),l.addScaledVector(o,Ns.y),l.addScaledVector(a,Ns.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xu.setScalar(0),Yu.setScalar(0),qu.setScalar(0),Xu.fromBufferAttribute(t,e),Yu.fromBufferAttribute(t,n),qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(Yu,r.y),o.addScaledVector(qu,r.z),o}static isFrontFacing(t,e,n,s){return ns.subVectors(n,e),Us.subVectors(t,e),ns.cross(Us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),ns.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,n),Co.subVectors(r,n),Vu.subVectors(t,n);let l=To.dot(Vu),c=Co.dot(Vu);if(l<=0&&c<=0)return e.copy(n);Qu.subVectors(t,s);let A=To.dot(Qu),f=Co.dot(Qu);if(A>=0&&f<=A)return e.copy(s);let u=l*f-A*c;if(u<=0&&l>=0&&A<=0&&l-A>0)return o=l/(l-A),e.copy(n).addScaledVector(To,o);Wu.subVectors(t,r);let h=To.dot(Wu),d=Co.dot(Wu);if(d>=0&&h<=d)return e.copy(r);let g=h*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Co,a);let m=A*d-h*f;if(m<=0&&f-A>=0&&h-d>=0)return am.subVectors(r,s),a=(f-A)/(f-A+(h-d)),e.copy(s).addScaledVector(am,a);let p=1/(m+g+u);return o=g*p,a=u*p,e.copy(n).addScaledVector(To,o).addScaledVector(Co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Na),Ec.subVectors(this.max,Na),Bo.subVectors(t.a,Na),Po.subVectors(t.b,Na),Ro.subVectors(t.c,Na),fr.subVectors(Po,Bo),dr.subVectors(Ro,Po),Or.subVectors(Bo,Ro);let e=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Or.z,Or.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Or.z,0,-Or.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Or.y,Or.x,0];return!Ju(e,Bo,Po,Ro,Ec)||(e=[1,0,0,0,1,0,0,0,1],!Ju(e,Bo,Po,Ro,Ec))?!1:(Tc.crossVectors(fr,dr),e=[Tc.x,Tc.y,Tc.z],Ju(e,Bo,Po,Ro,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new D,new D,new D,new D,new D,new D,new D,new D],is=new D,Sc=new rs,Bo=new D,Po=new D,Ro=new D,fr=new D,dr=new D,Or=new D,Na=new D,Ec=new D,Tc=new D,Gr=new D;function Ju(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gr.fromArray(i,r);let a=s.x*Math.abs(Gr.x)+s.y*Math.abs(Gr.y)+s.z*Math.abs(Gr.z),l=t.dot(Gr),c=e.dot(Gr),A=n.dot(Gr);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>a)return!1}return!0}var An=new D,Cc=new bt,gx=0,xe=class extends vs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uf(t,this.array)}};var ol=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var al=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},vx=new rs,ka=new D,Ku=new D,Qi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ka,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(Ku)),this.expandByPoint(ka.copy(t.center).sub(Ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xx=0,Gi=new Ht,Zu=new hn,Io=new D,Ri=new rs,Oa=new rs,Pn=new D,ke=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qv(t)?al:ol)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return Zu.lookAt(t),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oa.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(Ri.min,Oa.min),Ri.expandByPoint(Pn),Pn.addVectors(Ri.max,Oa.max),Ri.expandByPoint(Pn)):(Ri.expandByPoint(Oa.min),Ri.expandByPoint(Oa.max))}Ri.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,A=a.count;c<A;c++)Pn.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(t,c),Pn.add(Io)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;let A=new D,f=new D,u=new D,h=new bt,d=new bt,g=new bt,m=new D,p=new D;function w(L,P,B){c[L]=c[P]=c[B]=1,A.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,B),h.fromBufferAttribute(r,L),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,B),f.sub(A),u.sub(A),d.sub(h),g.sub(h);let U=1/(d.x*g.y-g.x*d.y);isFinite(U)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(U),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(U),a[L].add(m),a[P].add(m),a[B].add(m),l[L].add(p),l[P].add(p),l[B].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,P=v.length;L<P;++L){let B=v[L],U=B.start,O=B.count;for(let R=U,G=U+O;R<G;R+=3)w(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new D,M=new D,S=new D,x=new D;function T(L){S.fromBufferAttribute(s,L),x.copy(S);let P=a[L];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(x,P);let U=M.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,P=n.count;L<P;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,A=new D,f=new D;if(t)for(let u=0,h=t.count;u<h;u+=3){let d=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(A),l.add(A),c.add(A),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),A.subVectors(o,r),f.subVectors(s,r),A.cross(f),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,l){let c=a.array,A=a.itemSize,f=a.normalized,u=new c.constructor(l.length*A),h=0,d=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*A;for(let p=0;p<A;p++)u[d++]=c[h++]}return new xe(u,A,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let A=0,f=c.length;A<f;A++){let u=c[A],h=t(u,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let f=0,u=c.length;f<u;f++){let h=c[f];A.push(h.toJSON(t.data))}A.length>0&&(s[l]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let A=s[c];this.setAttribute(c,A.clone(e))}let r=t.morphAttributes;for(let c in r){let A=[],f=r[c];for(let u=0,h=f.length;u<h;u++)A.push(f[u].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,A=o.length;c<A;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ci=new D,gr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uf(t,this.data.array)}},ju=new D,yx=new D,wx=new Zt,ss=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ju.subVectors(n,e).cross(yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ju),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wx.getNormalMatrix(t),s=this.coplanarPoint(ju).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_x=0,xs=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=na,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yf,this.blendDst=wf,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qc,this.stencilZFail=qc,this.stencilZPass=qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ss().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qo=class extends xs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Do,Ga=new D,Lo=new D,Fo=new D,zo=new bt,Ha=new bt,m0=new Ht,Bc=new D,Va=new D,Pc=new D,cm=new bt,$u=new bt,Am=new bt,ll=class extends hn{constructor(t=new qo){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new gr(n,3,0,!1)),Do.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=Do,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),m0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Fo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Rc(Bc.set(-.5,-.5,0),Fo,o,Lo,s,r),Rc(Va.set(.5,-.5,0),Fo,o,Lo,s,r),Rc(Pc.set(.5,.5,0),Fo,o,Lo,s,r),cm.set(0,0),$u.set(1,0),Am.set(1,1);let a=t.ray.intersectTriangle(Bc,Va,Pc,!1,Ga);if(a===null&&(Rc(Va.set(-.5,.5,0),Fo,o,Lo,s,r),$u.set(0,1),a=t.ray.intersectTriangle(Bc,Pc,Va,!1,Ga),a===null))return;let l=t.ray.origin.distanceTo(Ga);l<t.near||l>t.far||e.push({distance:l,point:Ga.clone(),uv:Gs.getInterpolation(Ga,Bc,Va,Pc,cm,$u,Am,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Rc(i,t,e,n,s,r){zo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ha.x=r*zo.x-s*zo.y,Ha.y=s*zo.x+r*zo.y):Ha.copy(zo),i.copy(t),i.x+=Ha.x,i.y+=Ha.y,i.applyMatrix4(m0)}var Os=new D,tf=new D,Ic=new D,Dc=new D,cl=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tf.copy(t).add(e).multiplyScalar(.5),Ic.copy(e).sub(t).normalize(),Dc.copy(this.origin).sub(tf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ic),a=Dc.dot(this.direction),l=-Dc.dot(Ic),c=Dc.lengthSq(),A=Math.abs(1-o*o),f,u,h,d;if(A>0)if(f=o*l-a,u=o*a-l,d=r*A,f>=0)if(u>=-d)if(u<=d){let g=1/A;f*=g,u*=g,h=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tf).addScaledVector(Ic,u),h}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let n=Os.dot(this.direction),s=Os.dot(Os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),A>=0?(r=(t.min.y-u.y)*A,o=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,o=(t.min.y-u.y)*A),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,A=a.z,f=t.x-o.x,u=t.y-o.y,h=t.z-o.z,d=e.x-o.x,g=e.y-o.y,m=e.z-o.z,p=n.x-o.x,w=n.y-o.y,v=n.z-o.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(A),x,T,L,P,B,U,O,R,G,X,Q,$;if(y>=M&&y>=S?(L=l,U=f,G=d,$=p,l>=0?(x=c,T=A,P=u,B=h,O=g,R=m,X=w,Q=v):(x=A,T=c,P=h,B=u,O=m,R=g,X=v,Q=w)):M>=S?(L=c,U=u,G=g,$=w,c>=0?(x=A,T=l,P=h,B=f,O=m,R=d,X=v,Q=p):(x=l,T=A,P=f,B=h,O=d,R=m,X=p,Q=v)):(L=A,U=h,G=m,$=v,A>=0?(x=l,T=c,P=f,B=u,O=d,R=g,X=p,Q=w):(x=c,T=l,P=u,B=f,O=g,R=d,X=w,Q=p)),L===0)return null;let Y=x/L,it=T/L,k=1/L,tt=P-Y*U,ut=B-it*U,q=O-Y*G,at=R-it*G,dt=X-Y*$,Ct=Q-it*$,At=dt*at-Ct*q,Kt=tt*Ct-ut*dt,qe=q*ut-at*tt;if(s){if(At<0||Kt<0||qe<0)return null}else if((At<0||Kt<0||qe<0)&&(At>0||Kt>0||qe>0))return null;let Qt=At+Kt+qe;if(Qt===0)return null;let me=k*(At*U+Kt*G+qe*$);return(Qt>0?me<0:me>0)?null:this.at(me/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=PA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hm=new Ht,Hr=new cl,Lc=new Qi,um=new D,Fc=new D,zc=new D,Uc=new D,ef=new D,Nc=new D,fm=new D,kc=new D,Me=class extends hn{constructor(t=new ke,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Nc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let A=a[l],f=r[l];A!==0&&(ef.fromBufferAttribute(f,t),o?Nc.addScaledVector(ef,A):Nc.addScaledVector(ef.sub(e),A))}e.add(Nc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Hr.copy(t.ray).recast(t.near),!(Lc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Lc,um)===null||Hr.origin.distanceToSquared(um)>(t.far-t.near)**2))&&(hm.copy(r).invert(),Hr.copy(t.ray).applyMatrix4(hm),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=u.length;d<g;d++){let m=u[d],p=o[m.materialIndex],w=Math.max(m.start,h.start),v=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=w,M=v;y<M;y+=3){let S=a.getX(y),x=a.getX(y+1),T=a.getX(y+2);s=Oc(this,p,t,n,c,A,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=d,p=g;m<p;m+=3){let w=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Oc(this,o,t,n,c,A,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=u.length;d<g;d++){let m=u[d],p=o[m.materialIndex],w=Math.max(m.start,h.start),v=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=w,M=v;y<M;y+=3){let S=y,x=y+1,T=y+2;s=Oc(this,p,t,n,c,A,f,S,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=d,p=g;m<p;m+=3){let w=m,v=m+1,y=m+2;s=Oc(this,o,t,n,c,A,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bx(i,t,e,n,s,r,o,a){let l;if(t.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===_s,a),l===null)return null;kc.copy(a),kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);return c<e.near||c>e.far?null:{distance:c,point:kc.clone(),object:i}}function Oc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fc),i.getVertexPosition(l,zc),i.getVertexPosition(c,Uc);let A=bx(i,t,e,n,Fc,zc,Uc,fm);if(A){let f=new D;Gs.getBarycoord(fm,Fc,zc,Uc,f),s&&(A.uv=Gs.getInterpolatedAttribute(s,a,l,c,f,new bt)),r&&(A.uv1=Gs.getInterpolatedAttribute(r,a,l,c,f,new bt)),o&&(A.normal=Gs.getInterpolatedAttribute(o,a,l,c,f,new D),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Gs.getNormal(Fc,zc,Uc,u.normal),A.face=u,A.barycoord=f}return A}var Qa=new Pe,dm=new Pe,pm=new Pe,Mx=new Pe,mm=new Ht,Gc=new D,nf=new Qi,gm=new Ht,sf=new cl,Al=class extends Me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new rs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nf.copy(this.boundingSphere),nf.applyMatrix4(s),t.ray.intersectsSphere(nf)!==!1&&(gm.copy(s).invert(),sf.copy(t.ray).applyMatrix4(gm),!(this.boundingBox!==null&&sf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===e0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;dm.fromBufferAttribute(s.attributes.skinIndex,t),pm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Qa.copy(e),e.set(0,0,0,0)):(Qa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pm.getComponent(r);if(o!==0){let a=dm.getComponent(r);mm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Mx.copy(Qa).applyMatrix4(mm),o)}}return e.isVector4&&(e.w=Qa.w),e.applyMatrix4(this.bindMatrixInverse)}},Jo=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ko=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=In,A=In,f,u){super(null,o,a,l,c,A,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vm=new Ht,Sx=new Ht,hl=class i{constructor(t=[],e=[]){this.uuid=Zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Sx;vm.multiplyMatrices(a,e[r]),vm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ko(e,t,t,Yi,Di);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Gt("Skeleton: No bone found with UUID:",r),o=new Jo),this.bones.push(o),this.boneInverses.push(new Ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},vi=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new Ht,xm=new Ht,Hc=[],ym=new rs,Ex=new Ht,Wa=new Me,Xa=new Qi,vr=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ex)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),ym.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Xa.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),t.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Uo),xm.multiplyMatrices(n,Uo),Wa.matrixWorld=xm,Wa.raycast(t,Hc);for(let o=0,a=Hc.length;o<a;o++){let l=Hc[o];l.instanceId=r,l.object=this,e.push(l)}Hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ko(new Float32Array(s*this.count),s,this.count,UA,Di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vr=new Qi,Tx=new bt(.5,.5),Vc=new D,xr=class{constructor(t=new ss,e=new ss,n=new ss,s=new ss,r=new ss,o=new ss){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],A=r[4],f=r[5],u=r[6],h=r[7],d=r[8],g=r[9],m=r[10],p=r[11],w=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,h-A,p-d,M-w).normalize(),s[1].setComponents(c+o,h+A,p+d,M+w).normalize(),s[2].setComponents(c+a,h+f,p+g,M+v).normalize(),s[3].setComponents(c-a,h-f,p-g,M-v).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,h-u,p-m,M-y).normalize();else if(s[4].setComponents(c-l,h-u,p-m,M-y).normalize(),e===Hi)s[5].setComponents(c+l,h+u,p+m,M+y).normalize();else if(e===Vo)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);let e=Tx.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vc.x=s.normal.x>0?t.max.x:t.min.x,Vc.y=s.normal.y>0?t.max.y:t.min.y,Vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wm=new Ht,aA=class i{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xr),n[s].setFromProjectionMatrix(wm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ul=class extends kn{constructor(t=[],e=Zr,n,s,r,o,a,l,c,A){super(t,e,n,s,r,o,a,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ws=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xs=class extends kn{constructor(t,e,n=as,s,r,o,a=In,l=In,c,A=Qs,f=1){if(A!==Qs&&A!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,A,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fl=class extends Xs{constructor(t,e=as,n=Zr,s,r,o=In,a=In,l,c=Qs){let A={width:t,height:t,depth:1},f=[A,A,A,A,A,A];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dl=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],A=[],f=[],u=0,h=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(A,3)),this.setAttribute("uv",new be(f,2));function d(g,m,p,w,v,y,M,S,x,T,L){let P=y/x,B=M/T,U=y/2,O=M/2,R=S/2,G=x+1,X=T+1,Q=0,$=0,Y=new D;for(let it=0;it<X;it++){let k=it*B-O;for(let tt=0;tt<G;tt++){let ut=tt*P-U;Y[g]=ut*w,Y[m]=k*v,Y[p]=R,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[p]=S>0?1:-1,A.push(Y.x,Y.y,Y.z),f.push(tt/x),f.push(1-it/T),Q+=1}}for(let it=0;it<T;it++)for(let k=0;k<x;k++){let tt=u+k+G*it,ut=u+k+G*(it+1),q=u+(k+1)+G*(it+1),at=u+(k+1)+G*it;l.push(tt,ut,at),l.push(ut,q,at),$+=6}a.addGroup(h,$,L),h+=$,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wr=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,A=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let h=n+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),A.x=(o[u]/t+1)/2,A.y=(o[u+1]/t+1)/2,l.push(A.x,A.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let A=[],f=[],u=[],h=[],d=0,g=[],m=n/2,p=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(A),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(h,2));function w(){let y=new D,M=new D,S=0,x=(e-t)/n;for(let T=0;T<=r;T++){let L=[],P=T/r,B=P*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,R=O*l+a,G=Math.sin(R),X=Math.cos(R);M.x=B*G,M.y=-P*n+m,M.z=B*X,f.push(M.x,M.y,M.z),y.set(G,x,X).normalize(),u.push(y.x,y.y,y.z),h.push(O,1-P),L.push(d++)}g.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let P=g[L][T],B=g[L+1][T],U=g[L+1][T+1],O=g[L][T+1];(t>0||L!==0)&&(A.push(P,B,O),S+=3),(e>0||L!==r-1)&&(A.push(B,U,O),S+=3)}c.addGroup(p,S,0),p+=S}function v(y){let M=d,S=new bt,x=new D,T=0,L=y===!0?t:e,P=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*P,0),u.push(0,P,0),h.push(.5,.5),d++;let B=d;for(let U=0;U<=s;U++){let R=U/s*l+a,G=Math.cos(R),X=Math.sin(R);x.x=L*X,x.y=m*P,x.z=L*G,f.push(x.x,x.y,x.z),u.push(0,P,0),S.x=G*.5+.5,S.y=X*.5*P+.5,h.push(S.x,S.y),d++}for(let U=0;U<s;U++){let O=M+U,R=B+U;y===!0?A.push(R,R+1,O):A.push(R+1,R,O),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class i extends xi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let A=n[s],u=n[s+1]-A,h=(o-A)/u;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Ht;for(let h=0;h<=t;h++){let d=h/t;s[h]=this.getTangentAt(d,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,A=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);A<=c&&(c=A,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(he(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(he(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],h*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ml=class extends Xi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let A=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*A-h*f+this.aX,c=u*f+h*A+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lA=class extends ml{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,A,f){let u=(o-r)/c-(a-r)/(c+A)+(a-o)/A,h=(a-o)/A-(l-o)/(A+f)+(l-a)/f;u*=A,h*=A,s(o,a,u,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _m=new D,bm=new D,rf=new Nf,of=new Nf,af=new Nf,Zo=class extends Xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,A;this.closed||a>0?c=s[(a-1)%r]:(bm.subVectors(s[0],s[1]).add(s[0]),c=bm);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?A=s[(a+2)%r]:(_m.subVectors(s[r-1],s[r-2]).add(s[r-1]),A=_m),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(A),h);g<1e-4&&(g=1),d<1e-4&&(d=g),m<1e-4&&(m=g),rf.initNonuniformCatmullRom(c.x,f.x,u.x,A.x,d,g,m),of.initNonuniformCatmullRom(c.y,f.y,u.y,A.y,d,g,m),af.initNonuniformCatmullRom(c.z,f.z,u.z,A.z,d,g,m)}else this.curveType==="catmullrom"&&(rf.initCatmullRom(c.x,f.x,u.x,A.x,this.tension),of.initCatmullRom(c.y,f.y,u.y,A.y,this.tension),af.initCatmullRom(c.z,f.z,u.z,A.z,this.tension));return n.set(rf.calc(l),of.calc(l),af.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Cx(i,t){let e=1-i;return e*e*t}function Bx(i,t){return 2*(1-i)*i*t}function Px(i,t){return i*i*t}function Ka(i,t,e,n){return Cx(i,t)+Bx(i,e)+Px(i,n)}function Rx(i,t){let e=1-i;return e*e*e*t}function Ix(i,t){let e=1-i;return 3*e*e*i*t}function Dx(i,t){return 3*(1-i)*i*i*t}function Lx(i,t){return i*i*i*t}function Za(i,t,e,n,s){return Rx(i,t)+Ix(i,e)+Dx(i,n)+Lx(i,s)}var cA=class extends Xi{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Za(t,s.x,r.x,o.x,a.x),Za(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},AA=class extends Xi{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Za(t,s.x,r.x,o.x,a.x),Za(t,s.y,r.y,o.y,a.y),Za(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hA=class extends Xi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uA=class extends Xi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fA=class extends Xi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ka(t,s.x,r.x,o.x),Ka(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Xi{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ka(t,s.x,r.x,o.x),Ka(t,s.y,r.y,o.y),Ka(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dA=class extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],A=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Mm(a,l.x,c.x,A.x,f.x),Mm(a,l.y,c.y,A.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Fx=Object.freeze({__proto__:null,ArcCurve:lA,CatmullRomCurve3:Zo,CubicBezierCurve:cA,CubicBezierCurve3:AA,EllipseCurve:ml,LineCurve:hA,LineCurve3:uA,QuadraticBezierCurve:fA,QuadraticBezierCurve3:gl,SplineCurve:dA});var ei=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,A=l+1,f=t/a,u=e/l,h=[],d=[],g=[],m=[];for(let p=0;p<A;p++){let w=p*u-o;for(let v=0;v<c;v++){let y=v*f-r;d.push(y,-w,0),g.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let v=w+c*p,y=w+c*(p+1),M=w+1+c*(p+1),S=w+1+c*p;h.push(v,y,S),h.push(y,M,S)}this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},jo=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],A=[],f=t,u=(e-t)/s,h=new D,d=new bt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,A.push(d.x,d.y)}f+=u}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let w=p+m,v=w,y=w+n+1,M=w+n+2,S=w+1;a.push(v,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ys=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,A=[],f=new D,u=new D,h=[],d=[],g=[],m=[];for(let p=0;p<=n;p++){let w=[],v=p/n,y=o+v*a,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let L=T/e,P=s+L*r;f.x=-S*Math.cos(P),f.y=M,f.z=S*Math.sin(P),d.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(L+x,1-v),w.push(c++)}A.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let v=A[p][w+1],y=A[p][w],M=A[p+1][w],S=A[p+1][w+1];(p!==0||o>0)&&h.push(v,y,S),(p!==n-1||l<Math.PI)&&h.push(y,M,S)}this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vl=class i extends ke{constructor(t=new gl(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new bt,A=new D,f=[],u=[],h=[],d=[];g(),this.setIndex(d),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(h,2));function g(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),w(),p()}function m(v){A=t.getPointAt(v/e,A);let y=o.normals[v],M=o.binormals[v];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,T=Math.sin(x),L=-Math.cos(x);l.x=L*y.x+T*M.x,l.y=L*y.y+T*M.y,l.z=L*y.z+T*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=A.x+n*l.x,a.y=A.y+n*l.y,a.z=A.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),x=(s+1)*v+y,T=(s+1)*(v-1)+y;d.push(M,S,T),d.push(S,x,T)}}function w(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function $r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sm(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=$r(i[e]);for(let s in n)t[s]=n[s]}return t}function Sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var js={clone:$r,merge:ni},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ws=class extends xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xl=class extends xs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=PA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pA=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mA=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function No(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gA=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hf,endingEnd:hf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:r=t,a=2*e-n;break;case ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uf:o=t,l=2*n-e;break;case ff:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,A=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*A,this._offsetNext=o*A}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,h=this._weightNext,d=(n-e)/(s-e),g=d*d,m=g*d,p=-u*m+2*u*g-u*d,w=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*d+1,v=(-1-h)*m+(1.5+h)*g+.5*d,y=h*m-h*g;for(let M=0;M!==a;++M)r[M]=p*o[A+M]+w*o[c+M]+v*o[l+M]+y*o[f+M];return r}},vA=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=(n-e)/(s-e),f=1-A;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*A;return r}},xA=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yA=class extends yr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,A=this.inTangents,f=this.outTangents;if(!A||!f){let d=(n-e)/(s-e),g=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*d;return r}let u=a*2,h=t-1;for(let d=0;d!==a;++d){let g=o[c+d],m=o[l+d],p=h*u+d*2,w=f[p],v=f[p+1],y=t*u+d*2,M=A[y],S=A[y+1],x=Ox(n,e,w,M,s);r[d]=g0(x,g,v,S,m)}return r}};function g0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ox(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=g0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=kx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qc(t.settings)&&(n.settings={inTangents:No(t.settings.inTangents,Array),outTangents:No(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yA(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ja:e=this.InterpolantFactoryMethodDiscrete;break;case iA:e=this.InterpolantFactoryMethodLinear;break;case Yc:e=this.InterpolantFactoryMethodSmooth;break;case Af:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return iA;case this.InterpolantFactoryMethodSmooth:return Yc;case this.InterpolantFactoryMethodBezier:return Af}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qc(this.settings)&&(Em(this.settings.inTangents,t),Em(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qc(this.settings)&&(Tm(this.settings.inTangents,t),Tm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],A=t[a+1];if(c!==A&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,h=f+n;for(let d=0;d!==n;++d){let g=e[f+d];if(g!==e[u+d]||g!==e[h+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let h=0;h!==n;++h)e[u+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Em(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=iA;var wr=class extends Ii{constructor(t,e,n){super(t,e,n)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=ja;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var wA=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};wA.prototype.ValueTypeName="color";var _A=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};_A.prototype.ValueTypeName="number";var bA=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let A=c+a;c!==A;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},yl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bA(this.times,this.values,this.getValueSize(),t)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Ii{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=ja;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var MA=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};MA.prototype.ValueTypeName="vector";var SA=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){a++,r===!1&&s.onStart!==void 0&&s.onStart(A,o,a),r=!0},this.itemEnd=function(A){o++,s.onProgress!==void 0&&s.onProgress(A,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,f){return c.push(A,f),this},this.removeHandler=function(A){let f=c.indexOf(A);return f!==-1&&c.splice(f,2),this},this.getHandler=function(A){for(let f=0,u=c.length;f<u;f+=2){let h=c[f],d=c[f+1];if(h.global&&(h.lastIndex=0),h.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},v0=new SA,EA=class{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};EA.DEFAULT_MATERIAL_NAME="__DEFAULT";var wl=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lf=new Ht,Cm=new D,Bm=new D,TA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cm),Bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wc=new D,Xc=new nn,ms=new D,_l=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wc,Xc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,ms.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wc,Xc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wc,Xc,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pr=new D,Pm=new bt,Rm=new bt,Nn=class extends _l{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pr.x,pr.y).multiplyScalar(-t/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-t/pr.z)}getViewSize(t,e){return this.getViewBounds(t,Pm,Rm),e.subVectors(Rm,Pm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends _l{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=A*this.view.offsetY,l=a-A*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},df=class extends TA{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bl=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ko=-90,Oo=1,ta=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ko,Oo,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ko,Oo,t,e);r.layers=this.layers,this.add(r);let o=new Nn(ko,Oo,t,e);o.layers=this.layers,this.add(o);let a=new Nn(ko,Oo,t,e);a.layers=this.layers,this.add(a);let l=new Nn(ko,Oo,t,e);l.layers=this.layers,this.add(l);let c=new Nn(ko,Oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,A]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(f,u,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},CA=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ml=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Gx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gx(){this._document.hidden===!1&&this.reset()}var Of="\\[\\]\\.:\\/",Hx=new RegExp("["+Of+"]","g"),Gf="[^"+Of+"]",Vx="[^"+Of.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",Gf),Wx=/(WCOD+)?/.source.replace("WCOD",Vx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),qx=new RegExp("^"+Qx+Wx+Xx+Yx+"$"),Jx=["material","materials","bones","map"],pf=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=qx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=pf;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GS=new Float32Array(1);var Yf=class Yf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yf.prototype.isMatrix2=!0;var mf=Yf;function Hf(i,t,e,n){let s=Kx(n);switch(e){case Tf:return i*t;case UA:return i*t/s.components*s.byteLength;case NA:return i*t/s.components*s.byteLength;case Mr:return i*t*2/s.components*s.byteLength;case kA:return i*t*2/s.components*s.byteLength;case Cf:return i*t*3/s.components*s.byteLength;case Yi:return i*t*4/s.components*s.byteLength;case OA:return i*t*4/s.components*s.byteLength;case Il:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case HA:case QA:return Math.max(i,16)*Math.max(t,8)/4;case GA:case VA:return Math.max(i,8)*Math.max(t,8)/2;case WA:case XA:case qA:case JA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case YA:case zl:case KA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ZA:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jA:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $A:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hh:case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kx(i){switch(i){case yi:case bf:return{byteLength:1,components:1};case sa:case Mf:case yn:return{byteLength:2,components:1};case FA:case zA:return{byteLength:2,components:4};case as:case LA:case Di:return{byteLength:4,components:1};case Sf:case Ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function O0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e1(i){let t=new WeakMap;function e(a,l){let c=a.array,A=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,A),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let A=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,A);else{f.sort((h,d)=>h.start-d.start);let u=0;for(let h=1;h<f.length;h++){let d=f[u],g=f[h];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++u,f[u]=g)}f.length=u+1;for(let h=0,d=f.length;h<d;h++){let g=f[h];i.bufferSubData(c,g.start*A.BYTES_PER_ELEMENT,A,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let A=t.get(a);(!A||A.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l1=`#ifdef USE_AOMAP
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
#endif`,c1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p1=`#ifdef USE_IRIDESCENCE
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
#endif`,m1=`#ifdef USE_BUMPMAP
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S1=`#define PI 3.141592653589793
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
} // validated`,E1=`vec3 transformedNormal = objectNormal;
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
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R1="gl_FragColor = linearToOutputTexel( gl_FragColor );",I1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H1=`#ifdef USE_GRADIENTMAP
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
}`,V1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y1=`#ifdef USE_ENVMAP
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j1=`PhysicalMaterial material;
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
#endif`,$1=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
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
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,Gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nw=`uniform sampler2D t2D;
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sw=`uniform float backgroundBlurriness;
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
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ow=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aw=`#include <common>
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
}`,lw=`#if DEPTH_PACKING == 3200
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
}`,cw=`#define DISTANCE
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
}`,Aw=`#define DISTANCE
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`uniform float scale;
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
}`,dw=`uniform vec3 diffuse;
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
}`,pw=`#include <common>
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
}`,mw=`uniform vec3 diffuse;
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
}`,gw=`#define LAMBERT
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
}`,vw=`#define LAMBERT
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
}`,xw=`#define MATCAP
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
}`,yw=`#define MATCAP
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
}`,ww=`#define NORMAL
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
}`,_w=`#define NORMAL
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
}`,bw=`#define PHONG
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
}`,Mw=`#define PHONG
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
}`,Sw=`#define STANDARD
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
}`,Ew=`#define STANDARD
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
}`,Tw=`#define TOON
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
}`,Cw=`#define TOON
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
}`,Bw=`uniform float size;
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
}`,Pw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,Iw=`uniform vec3 color;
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
}`,Dw=`uniform float rotation;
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
}`,Lw=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:l1,aomap_pars_fragment:c1,batching_pars_vertex:A1,batching_vertex:h1,begin_vertex:u1,beginnormal_vertex:f1,bsdfs:d1,iridescence_fragment:p1,bumpmap_pars_fragment:m1,clipping_planes_fragment:g1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:x1,clipping_planes_vertex:y1,color_fragment:w1,color_pars_fragment:_1,color_pars_vertex:b1,color_vertex:M1,common:S1,defaultnormal_vertex:E1,displacementmap_pars_vertex:T1,displacementmap_vertex:C1,emissivemap_fragment:B1,emissivemap_pars_fragment:P1,colorspace_fragment:R1,colorspace_pars_fragment:I1,envmap_fragment:D1,envmap_common_pars_fragment:L1,envmap_pars_fragment:F1,envmap_pars_vertex:z1,envmap_physical_pars_fragment:Y1,envmap_vertex:U1,fog_vertex:N1,fog_pars_vertex:k1,fog_fragment:O1,fog_pars_fragment:G1,gradientmap_pars_fragment:H1,lightmap_pars_fragment:V1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:W1,lights_pars_begin:X1,lights_toon_fragment:q1,lights_toon_pars_fragment:J1,lights_phong_fragment:K1,lights_phong_pars_fragment:Z1,lights_physical_fragment:j1,lights_physical_pars_fragment:$1,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ay,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:Ay,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:vy,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:wy,normal_pars_vertex:_y,normal_vertex:by,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Cy,opaque_fragment:By,packing:Py,premultiplied_alpha_fragment:Ry,project_vertex:Iy,dithering_fragment:Dy,dithering_pars_fragment:Ly,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Uy,shadowmap_pars_vertex:Ny,shadowmap_vertex:ky,shadowmask_pars_fragment:Oy,skinbase_vertex:Gy,skinning_pars_vertex:Hy,skinning_vertex:Vy,skinnormal_vertex:Qy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:Yy,tonemapping_pars_fragment:qy,transmission_fragment:Jy,transmission_pars_fragment:Ky,uv_pars_fragment:Zy,uv_pars_vertex:jy,uv_vertex:$y,worldpos_vertex:tw,background_vert:ew,background_frag:nw,backgroundCube_vert:iw,backgroundCube_frag:sw,cube_vert:rw,cube_frag:ow,depth_vert:aw,depth_frag:lw,distance_vert:cw,distance_frag:Aw,equirect_vert:hw,equirect_frag:uw,linedashed_vert:fw,linedashed_frag:dw,meshbasic_vert:pw,meshbasic_frag:mw,meshlambert_vert:gw,meshlambert_frag:vw,meshmatcap_vert:xw,meshmatcap_frag:yw,meshnormal_vert:ww,meshnormal_frag:_w,meshphong_vert:bw,meshphong_frag:Mw,meshphysical_vert:Sw,meshphysical_frag:Ew,meshtoon_vert:Tw,meshtoon_frag:Cw,points_vert:Bw,points_frag:Pw,shadow_vert:Rw,shadow_frag:Iw,sprite_vert:Dw,sprite_frag:Lw},St={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ss={basic:{uniforms:ni([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ni([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ni([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ni([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ni([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new It(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ni([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ni([St.points,St.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ni([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ni([St.common,St.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ni([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ni([St.sprite,St.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ni([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ni([St.lights,St.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ss.physical={uniforms:ni([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var xh={r:0,b:0,g:0},Fw=new Ht,G0=new Zt;G0.set(-1,0,0,0,1,0,0,0,1);function zw(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,A=null,f=0,u=null;function h(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let y=w.backgroundBlurriness>0;v=t.get(v,y)}return v}function d(w){let v=!1,y=h(w);y===null?m(o,a):y&&y.isColor&&(m(y,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let y=h(v);y&&y.isCubeTexture?(c===void 0&&(c=new Me(new Wi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:$r(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fw.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(G0),c.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ye,(A!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new ei(2,2),new Oe({name:"BackgroundMaterial",uniforms:$r(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(A!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,v){w.getRGB(xh,kf(i)),e.buffers.color.setClear(xh.r,xh.g,xh.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:d,addToRenderList:g,dispose:p}}function Uw(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,U,O,R,G){let X=!1,Q=f(B,R,O,U);r!==Q&&(r=Q,c(r.object)),X=h(B,R,O,G),X&&d(B,R,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(B,U,O,R),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function A(B){return i.deleteVertexArray(B)}function f(B,U,O,R){let G=R.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let Q=B.isInstancedMesh===!0?B.id:0,$=X[Q];$===void 0&&($={},X[Q]=$);let Y=$[O.id];Y===void 0&&(Y={},$[O.id]=Y);let it=Y[G];return it===void 0&&(it=u(l()),Y[G]=it),it}function u(B){let U=[],O=[],R=[];for(let G=0;G<e;G++)U[G]=0,O[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:R,object:B,attributes:{},index:null}}function h(B,U,O,R){let G=r.attributes,X=U.attributes,Q=0,$=O.getAttributes();for(let Y in $)if($[Y].location>=0){let k=G[Y],tt=X[Y];if(tt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor)),k===void 0||k.attribute!==tt||tt&&k.data!==tt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==R}function d(B,U,O,R){let G={},X=U.attributes,Q=0,$=O.getAttributes();for(let Y in $)if($[Y].location>=0){let k=X[Y];k===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(k=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(k=B.instanceColor));let tt={};tt.attribute=k,k&&k.data&&(tt.data=k.data),G[Y]=tt,Q++}r.attributes=G,r.attributesNum=Q,r.index=R}function g(){let B=r.newAttributes;for(let U=0,O=B.length;U<O;U++)B[U]=0}function m(B){p(B,0)}function p(B,U){let O=r.newAttributes,R=r.enabledAttributes,G=r.attributeDivisors;O[B]=1,R[B]===0&&(i.enableVertexAttribArray(B),R[B]=1),G[B]!==U&&(i.vertexAttribDivisor(B,U),G[B]=U)}function w(){let B=r.newAttributes,U=r.enabledAttributes;for(let O=0,R=U.length;O<R;O++)U[O]!==B[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function v(B,U,O,R,G,X,Q){Q===!0?i.vertexAttribIPointer(B,U,O,G,X):i.vertexAttribPointer(B,U,O,R,G,X)}function y(B,U,O,R){g();let G=R.attributes,X=O.getAttributes(),Q=U.defaultAttributeValues;for(let $ in X){let Y=X[$];if(Y.location>=0){let it=G[$];if(it===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(it=B.instanceColor)),it!==void 0){let k=it.normalized,tt=it.itemSize,ut=t.get(it);if(ut===void 0)continue;let q=ut.buffer,at=ut.type,dt=ut.bytesPerElement,Ct=at===i.INT||at===i.UNSIGNED_INT||it.gpuType===LA;if(it.isInterleavedBufferAttribute){let At=it.data,Kt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,qe=it.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Qt=0;Qt<Y.locationSize;Qt++)p(Y.location+Qt,At.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Qt=0;Qt<Y.locationSize;Qt++)m(Y.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Qt=0;Qt<Y.locationSize;Qt++)v(Y.location+Qt,tt/Y.locationSize,at,k,Kt*dt,(qe+tt/Y.locationSize*Qt)*dt,Ct)}else{if(it.isInstancedBufferAttribute){for(let At=0;At<Y.locationSize;At++)p(Y.location+At,it.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<Y.locationSize;At++)m(Y.location+At);i.bindBuffer(i.ARRAY_BUFFER,q);for(let At=0;At<Y.locationSize;At++)v(Y.location+At,tt/Y.locationSize,at,k,tt*dt,tt/Y.locationSize*At*dt,Ct)}}else if(Q!==void 0){let k=Q[$];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(Y.location,k);break;case 3:i.vertexAttrib3fv(Y.location,k);break;case 4:i.vertexAttrib4fv(Y.location,k);break;default:i.vertexAttrib1fv(Y.location,k)}}}}w()}function M(){L();for(let B in n){let U=n[B];for(let O in U){let R=U[O];for(let G in R){let X=R[G];for(let Q in X)A(X[Q].object),delete X[Q];delete R[G]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let U=n[B.id];for(let O in U){let R=U[O];for(let G in R){let X=R[G];for(let Q in X)A(X[Q].object),delete X[Q];delete R[G]}}delete n[B.id]}function x(B){for(let U in n){let O=n[U];for(let R in O){let G=O[R];if(G[B.id]===void 0)continue;let X=G[B.id];for(let Q in X)A(X[Q].object),delete X[Q];delete G[B.id]}}}function T(B){for(let U in n){let O=n[U],R=B.isInstancedMesh===!0?B.id:0,G=O[R];if(G!==void 0){for(let X in G){let Q=G[X];for(let $ in Q)A(Q[$].object),delete Q[$];delete G[X]}delete O[R],Object.keys(O).length===0&&delete n[U]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function Nw(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,A){A!==0&&(i.drawArraysInstanced(n,l,c,A),e.update(c,n,A))}function a(l,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,A);let u=0;for(let h=0;h<A;h++)u+=c[h];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kw(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yi&&x!==Di&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=l(c);A!==c&&(Gt("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:y,maxSamples:M,samples:S}}function Ow(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ss,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let h=f.length!==0||u||n!==0||s;return s=u,n=f.length,h},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=A(f,u,0)},this.setState=function(f,u,h){let d=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?A(null):c();else{let w=r?0:n,v=w*4,y=p.clippingState||null;l.value=y,y=A(d,u,v,h);for(let M=0;M!==v;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(f,u,h,d){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,d!==!0||m===null){let p=h+g*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=h;v!==g;++v,y+=4)o.copy(f[v]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var Gl=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ul(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:qs});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Ai),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},x0=256,Gw=3,Hw=20,H0=256,V0=16,Vw=3,Qw=new D,Ww=new It,oa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new Me(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,d=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Ww));let m=new ta(n,s,A);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=d,t.background=g,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(x0,Ff(t))}_fromTexture(t,e){t.mapping===Zr||t.mapping===ia?this._setSize(t.image.length===0?x0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=y0(t,!1,!1),n=Math.log2(t)-Gw;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=y0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zr||t.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xw(),this._integrationMaterial=Yw());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/V0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Vw)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(H0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function y0(i,t,e){return new Gl(i,{minFilter:os,generateMipmaps:t,type:yn,colorSpace:$a,depthBuffer:e})}function Hl(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:xn,blending:qs,depthTest:!1,depthWrite:!1})}function Xw(){return Hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H0}u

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
	`)}function Yw(){return Hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function qw(){return Hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hw}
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
	`)}function w0(){return Hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _0(){return Hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jw(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===RA||h===IA)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let g=new Gl(d.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",c),a(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let h=u.mapping,d=h===RA||h===IA,g=h===Zr||h===ia;if(d||g){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new oa(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return d&&w&&w.height>0||g&&w&&l(w)?(n===null&&(n=new oa(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",A),m.texture):null}}}return u}function a(u,h){return h===RA?u.mapping=Zr:h===IA&&(u.mapping=ia),u}function l(u){let h=0,d=6;for(let g=0;g<d;g++)u[g]!==void 0&&h++;return h===d}function c(u){let h=u.target;h.removeEventListener("dispose",c);let d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function A(u){let h=u.target;h.removeEventListener("dispose",A);let d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Kw(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ya("WebGLRenderer: "+n+" extension not supported."),s}}}function Zw(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function A(d){let g=d.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function f(d){let g=d.index,m=d.attributes.position,p=0;if(m===void 0)return;let w=g!==null?g.array.length:m.array.length/3-1,v=m.count>=65535?al:ol,y=new v(Math.ceil(w/3)*6,1),M=y.array;if(g!==null){let x=g.array;p=g.version;for(let T=0,L=0;T<w;T+=3){let P=x[T+0],B=x[T+1],U=x[T+2];M[L++]=P,M[L++]=B,M[L++]=B,M[L++]=U,M[L++]=U,M[L++]=P}}else{p=m.version;for(let x=0,T=0;x<w;x+=3){let L=x+0,P=x+1,B=x+2;M[T++]=L,M[T++]=P,M[T++]=P,M[T++]=B,M[T++]=B,M[T++]=L}}y.version=p;let S=r.get(d);S&&t.remove(S),r.set(d,y)}function u(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&f(d)}else f(d);return r.get(d)}function h(){for(let d in s){let g=s[d].deref();g!==void 0&&l(g)}}return{get:c,update:A,getWireframeAttribute:u,dispose:h}}function jw(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,f*o,h),e.update(u,n,h))}function A(f,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,h);let g=0;for(let m=0;m<h;m++)g+=u[m];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function $w(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=A!==void 0?A.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;h===!0&&(v=1),d===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*f),x=new il(S,y,M,f);x.type=Di,x.needsUpdate=!0;let T=v*4;for(let P=0;P<f;P++){let B=m[P],U=p[P],O=w[P],R=y*M*4*P;for(let G=0;G<B.count;G++){let X=G*T;h===!0&&(s.fromBufferAttribute(B,G),S[R+X+0]=s.x,S[R+X+1]=s.y,S[R+X+2]=s.z,S[R+X+3]=0),d===!0&&(s.fromBufferAttribute(U,G),S[R+X+4]=s.x,S[R+X+5]=s.y,S[R+X+6]=s.z,S[R+X+7]=0),g===!0&&(s.fromBufferAttribute(O,G),S[R+X+8]=s.x,S[R+X+9]=s.y,S[R+X+10]=s.z,S[R+X+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new bt(y,M)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n,s){let r=new WeakMap;function o(c){let A=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==A&&(h.update(),r.set(h,A))}return u}function a(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:o,dispose:a}}var n_={[Sl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Pl]:"AGX_TONE_MAPPING",[Kr]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function i_(i,t,e,n,s,r){let o=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,A=new ke;A.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(A,f),h=new Yr(-1,1,1,-1,0,1),d=null,g=null,m=!1,p,w=null,v=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let x=0;x<v.length;x++){let T=v[x];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){v=M,y=v.length>0&&v[0].isRenderPass===!0;let S=o.width,x=o.height;v.length>0&&a===null&&(a=new sn(S,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(S,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&v.some(L=>L.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Xs(S,x),r===!0&&(c.format=Js,c.type=jr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let L=0;L<v.length;L++){let P=v[L];P.setSize&&P.setSize(S,x),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,S){if(m||M.toneMapping===bs&&v.length===0)return!1;if(w=S,S!==null){let x=S.width,T=S.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return y===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=bs,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=p,m=!0;let x=o,T=a;for(let L=0;L<v.length;L++){let P=v[L];P.enabled!==!1&&(P.render(M,T,x,S),P.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(d!==M.outputColorSpace||g!==M.toneMapping){d=M.outputColorSpace,g=M.toneMapping,f.defines={},Ae.getTransfer(d)===ye&&(f.defines.SRGB_TRANSFER="");let L=n_[g];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(w),M.render(u,h),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),A.dispose(),f.dispose()}}var Q0=new kn,W0=new Xs(1,1),X0=new fl(1),Y0=new il,q0=new oA,J0=new ul,b0=[],M0=[],S0=new Float32Array(16),E0=new Float32Array(9),T0=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _h(i,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(wn(e,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),_n(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(wn(e,n))return;E0.set(n),i.uniformMatrix3fv(this.addr,!1,E0),_n(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(wn(e,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),_n(e,n)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function bh(i){return i.version===0&&(i.compareFunction=Rf,i.needsUpdate=!0),i}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bh(W0):r=Q0,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bh(X0):r=J0,e.setTextureCube(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Y0,s)}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return A_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return __}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function E_(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function T_(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P_(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function k_(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bh(W0):o=Q0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O_(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bh(X0):o=J0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Y0,r[o])}function V_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return E_;case 35666:return T_;case 35674:return C_;case 35675:return B_;case 35676:return P_;case 5124:case 35670:return R_;case 35667:case 35671:return I_;case 35668:case 35672:return D_;case 35669:case 35673:return L_;case 5125:return F_;case 36294:return z_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var Kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},Zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},jf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function C0(i,t){i.seq.push(t),i.map[t.id]=t}function Q_(i,t,e){let n=i.name,s=n.length;for(qf.lastIndex=0;;){let r=qf.exec(n),o=qf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){C0(e,c===void 0?new Kf(a,i,t):new Zf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new jf(a),C0(e,f)),e=f}}}var ra=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Q_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function B0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,X_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var P0=new Zt;function q_(i){Ae._getMatrix(P0,Ae.workingColorSpace,i);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case tl:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function R0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),a)}else return r}function J_(i,t){let e=q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Sl]:"Linear",[El]:"Reinhard",[Tl]:"Cineon",[Cl]:"ACESFilmic",[Pl]:"AgX",[Kr]:"Neutral",[Bl]:"Custom"};function Z_(i,t){let e=K_[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yh=new D;function j_(){Ae.getLuminanceCoefficients(yh);let i=yh.x.toFixed(4),t=yh.y.toFixed(4),e=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function tb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ol(i){return i!==""}function I0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function D0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(i){return i.replace(nb,ib)}function ib(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $f(e)}var sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(sb,rb)}function rb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ob={[qr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function ab(i){return ob[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lb={[ia]:"ENVMAP_MODE_REFRACTION"};function cb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ab={[PA]:"ENVMAP_BLENDING_MULTIPLY",[$m]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function hb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ab[i.combine]||"ENVMAP_BLENDING_NONE"}function ub(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ab(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=cb(e),f=hb(e),u=$_(e),h=tb(r),d=s.createProgram(),g,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ol).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ol).join(`
`),m.length>0&&(m+=`
`)):(g=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),m=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?ae.tonemapping_pars_fragment:"",e.toneMapping!==bs?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ol).join(`
`)),o=$f(o),o=I0(o,e),o=D0(o,e),a=$f(a),a=I0(a,e),a=D0(a,e),o=L0(o),a=L0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=p+g+o,v=p+m+a,y=B0(s,s.VERTEX_SHADER,w),M=B0(s,s.FRAGMENT_SHADER,v);s.attachShader(d,y),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(M)||"",R=B.trim(),G=U.trim(),X=O.trim(),Q=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,M);else{let Y=R0(s,y,"vertex"),it=R0(s,M,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+Y+`
`+it)}else R!==""?Gt("WebGLProgram: Program Info Log:",R):(G===""||X==="")&&($=!1);$&&(P.diagnostics={runnable:Q,programLog:R,vertexShader:{log:G,prefix:g},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(M),x=new ra(s,d),T=eb(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,W_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=M,this}var fb=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ed(t),e.set(t,n)),n}},ed=class{constructor(t){this.id=fb++,this.code=t,this.usedTimes=0}};function db(i){return i===Mr||i===zl||i===Ul}function pb(i,t,e,n,s,r){let o=new sl,a=new td,l=new Set,c=[],A=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,T,L,P,B,U){let O=P.fog,R=B.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=t.get(x.envMap||G,X),$=u[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let it=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,k=it!==void 0?it.length:0,tt=0;R.morphAttributes.position!==void 0&&(tt=1),R.morphAttributes.normal!==void 0&&(tt=2),R.morphAttributes.color!==void 0&&(tt=3);let ut,q,at,dt;if($){let Mt=Ss[$];ut=Mt.vertexShader,q=Mt.fragmentShader}else{ut=x.vertexShader,q=x.fragmentShader;let Mt=a.getVertexShaderStage(x),Be=a.getFragmentShaderStage(x);a.update(x,Mt,Be),at=Mt.id,dt=Be.id}let Ct=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Kt=B.isInstancedMesh===!0,qe=B.isBatchedMesh===!0,Qt=!!x.map,me=!!x.matcap,Ce=!!Q,re=Ce&&Q.isPMREMTexture===!0,mn=!!x.aoMap,Je=!!x.lightMap,Jn=!!x.bumpMap&&x.wireframe===!1,Fe=!!x.normalMap,Bi=!!x.displacementMap,en=!!x.emissiveMap,Kn=!!x.metalnessMap,mi=!!x.roughnessMap,gn=x.anisotropy>0,z=x.clearcoat>0,ai=x.diffuseRoughness>0,Ie=x.dispersion>0,Se=x.retroreflectivity>0,xt=x.iridescence>0,vn=x.sheen>0,Wt=x.transmission>0,jt=gn&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,lt=ai&&!!x.diffuseRoughnessMap,st=xt&&!!x.iridescenceMap,pt=xt&&!!x.iridescenceThicknessMap,wt=vn&&!!x.sheenColorMap,j=vn&&!!x.sheenRoughnessMap,et=!!x.specularMap,gt=!!x.specularColorMap,I=!!x.specularIntensityMap,nt=Wt&&!!x.transmissionMap,Z=Wt&&!!x.thicknessMap,vt=!!x.gradientMap,ft=!!x.alphaMap,mt=x.alphaTest>0,Ut=!!x.alphaHash,oe=!!x.extensions,ht=bs;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Ot=re?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,ie={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:q,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:qe,batchingColor:qe&&B._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&B.instanceColor!==null,instancingMorph:Kt&&B.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qt,matcap:me,envMap:Ce,envMapMode:Ce&&Q.mapping,envMapPMREM:re,envMapMaxLod:re?Ot.length-1:null,envMapSize:re?Ot[0].width:null,aoMap:mn,lightMap:Je,bumpMap:Jn,normalMap:Fe,displacementMap:Bi,emissiveMap:en,normalMapObjectSpace:Fe&&x.normalMapType===s0,normalMapTangentSpace:Fe&&x.normalMapType===Nl,packedNormalMap:Fe&&x.normalMapType===Nl&&db(x.normalMap.format),metalnessMap:Kn,roughnessMap:mi,anisotropy:gn,anisotropyMap:jt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:ai,diffuseRoughnessMap:lt,dispersion:Ie,retroreflection:Se,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:vn,sheenColorMap:wt,sheenRoughnessMap:j,specularMap:et,specularColorMap:gt,specularIntensityMap:I,transmission:Wt,transmissionMap:nt,thicknessMap:Z,gradientMap:vt,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:Ut,combine:x.combine,mapUv:Qt&&h(x.map.channel),aoMapUv:mn&&h(x.aoMap.channel),lightMapUv:Je&&h(x.lightMap.channel),bumpMapUv:Jn&&h(x.bumpMap.channel),normalMapUv:Fe&&h(x.normalMap.channel),displacementMapUv:Bi&&h(x.displacementMap.channel),emissiveMapUv:en&&h(x.emissiveMap.channel),metalnessMapUv:Kn&&h(x.metalnessMap.channel),roughnessMapUv:mi&&h(x.roughnessMap.channel),anisotropyMapUv:jt&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(x.sheenRoughnessMap.channel),specularMapUv:et&&h(x.specularMap.channel),specularColorMapUv:gt&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:nt&&h(x.transmissionMap.channel),thicknessMapUv:Z&&h(x.thicknessMap.channel),alphaMapUv:ft&&h(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Fe||gn),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!R.attributes.uv&&(Qt||ft),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:At,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Qt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:en&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function g(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)T.push(L),T.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function w(x){let T=u[x.type],L;if(T){let P=Ss[T];L=js.clone(P.uniforms)}else L=x.uniforms;return L}function v(x,T){let L=A.get(T);return L!==void 0?++L.usedTimes:(L=new ub(i,T,x,s),c.push(L),A.set(T,L)),L}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),A.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:w,acquireProgram:v,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function mb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function U0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,d,g,m,p){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:h,material:d,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},i[t]=w):(w.id=u.id,w.object=u,w.geometry=h,w.material=d,w.materialVariant=o(u),w.groupOrder=g,w.renderOrder=u.renderOrder,w.z=m,w.group=p),t++,w}function l(u,h,d,g,m,p,w){w.reversedDepth===!0&&(m=-m);let v=a(u,h,d,g,m,p);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):e.push(v)}function c(u,h,d,g,m,p){let w=a(u,h,d,g,m,p);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function A(u,h){e.length>1&&e.sort(u||gb),n.length>1&&n.sort(h||z0),s.length>1&&s.sort(h||z0)}function f(){for(let u=t,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:A}}function vb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new U0,i.set(n,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function yb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wb=0;function _b(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bb(i){let t=new xb,e=yb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ht,o=new Ht;function a(c){let A=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,d=0,g=0,m=0,p=0,w=0,v=0,y=0,M=0,S=0,x=0,T=0,L=0,P=0;c.sort(_b);for(let U=0,O=c.length;U<O;U++){let R=c[U],G=R.color,X=R.intensity,Q=R.distance,$=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Mr?$=R.shadow.map.texture:$=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)A+=G.r*X,f+=G.g*X,u+=G.b*X;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],X);P++}else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[d]=k,n.sunShadowMap[d]=$;let tt=it.getViewportCount();for(let ut=0;ut<tt;ut++)n.sunShadowMatrix[g+ut]=it.getMatrix(ut),n.sunShadowCascade[g+ut]=it._cascadeData[ut];g+=tt,d++}n.sun[h]=Y,h++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(G).multiplyScalar(X),Y.distance=Q,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[w]=Y;let it=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,it.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[w]=it.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,n.spotShadow[w]=k,n.spotShadowMap[w]=$,x++}w++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(G).multiplyScalar(X),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=Y,v++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let it=R.shadow,k=e.get(R);k.shadowIntensity=it.intensity,k.shadowBias=it.bias,k.shadowNormalBias=it.normalBias,k.shadowRadius=it.radius,k.shadowMapSize=it.mapSize,k.shadowCameraNear=it.camera.near,k.shadowCameraFar=it.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=Y,p++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(X),Y.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[y]=Y,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=f,n.ambient[2]=u;let B=n.hash;(B.sunLength!==h||B.directionalLength!==m||B.pointLength!==p||B.spotLength!==w||B.rectAreaLength!==v||B.hemiLength!==y||B.numSunShadows!==d||B.numDirectionalShadows!==M||B.numPointShadows!==S||B.numSpotShadows!==x||B.numSpotMaps!==T||B.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=m,n.spot.length=w,n.rectArea.length=v,n.point.length=p,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,B.sunLength=h,B.directionalLength=m,B.pointLength=p,B.spotLength=w,B.rectAreaLength=v,B.hemiLength=y,B.numSunShadows=d,B.numDirectionalShadows=M,B.numPointShadows=S,B.numSpotShadows=x,B.numSpotMaps=T,B.numLightProbes=P,n.version=wb++)}function l(c,A){let f=0,u=0,h=0,d=0,g=0,m=0,p=A.matrixWorldInverse;for(let w=0,v=c.length;w<v;w++){let y=c[w];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function N0(i){let t=new bb(i),e=[],n=[],s=[];function r(f){A.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Mb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new N0(i),t.set(s,[a])):r>=o.length?(a=new N0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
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
}`,Tb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Cb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],k0=new Ht,kl=new D,Jf=new D;function Bb(i,t,e){let n=new xr,s=new bt,r=new bt,o=new Pe,a=new pA,l=new mA,c={},A=e.maxTextureSize,f={[_s]:xn,[xn]:_s,[Dn]:Dn},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Sb,fragmentShader:Eb}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let d=new ke;d.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Me(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let p=this.type;this.render=function(S,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Lm&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=S.length;R<G;R++){let X=S[R],Q=X.shadow;if(Q===void 0){Gt("WebGLShadowMap:",X,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let $=Q.getFrameExtents();s.multiply($),r.copy(Q.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/$.x),s.x=r.x*$.x,Q.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/$.y),s.y=r.y*$.y,Q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=Y,Q.map===null||O===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===ea){if(X.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new sn(s.x,s.y,{format:Mr,type:yn,minFilter:Ai,magFilter:Ai,generateMipmaps:!1}),Q.map.texture.name=X.name+".shadowMap",Q.map.depthTexture=new Xs(s.x,s.y,Di),Q.map.depthTexture.name=X.name+".shadowMapDepth",Q.map.depthTexture.format=Qs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=In,Q.map.depthTexture.magFilter=In}else X.isPointLight?(Q.map=new Gl(s.x),Q.map.depthTexture=new fl(s.x,as)):(Q.map=new sn(s.x,s.y),Q.map.depthTexture=new Xs(s.x,s.y,as)),Q.map.depthTexture.name=X.name+".shadowMap",Q.map.depthTexture.format=Qs,this.type===qr?(Q.map.depthTexture.compareFunction=Y?Pf:Bf,Q.map.depthTexture.minFilter=Ai,Q.map.depthTexture.magFilter=Ai):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=In,Q.map.depthTexture.magFilter=In);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let it=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();X.isPointLight!==!0&&Q.updateMatrices(X,T);let k=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let tt=0;tt<it;tt++){let ut=Q.getCamera(tt);if(X.isPointLight){let q=Q.camera,at=Q.matrix,dt=X.distance||q.far;dt!==q.far&&(q.far=dt,q.updateProjectionMatrix()),kl.setFromMatrixPosition(X.matrixWorld),q.position.copy(kl),Jf.copy(q.position),Jf.add(Tb[tt]),q.up.copy(Cb[tt]),q.lookAt(Jf),q.updateMatrixWorld(),at.makeTranslation(-kl.x,-kl.y,-kl.z),k0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(k0,q.coordinateSystem,q.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(Q.map),i.clear());let q=Q.getViewport(tt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(o)}n=Q.getFrustum(tt),y(x,T,ut,X,k,this.type)}Q.isPointLightShadow!==!0&&this.type===ea&&w(Q,T),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,B)};function w(S,x){let T=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(s.x,s.y,{format:Mr,type:yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,g,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,h,g,null)}function v(S,x,T,L){let P=null,B=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)P=B;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=P.uuid,O=x.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let G=R[O];G===void 0&&(G=P.clone(),R[O]=G,x.addEventListener("dispose",M)),P=G}if(P.visible=x.visible,P.wireframe=x.wireframe,L===ea?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=i.properties.get(P);U.light=T}return P}function y(S,x,T,L,P,B){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===ea)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let R=t.update(S),G=S.material;if(Array.isArray(G)){let X=R.groups;for(let Q=0,$=X.length;Q<$;Q++){let Y=X[Q],it=G[Y.materialIndex];if(it&&it.visible){let k=v(S,it,L,B);S.onBeforeShadow(i,S,x,T,R,k,Y),i.renderBufferDirect(T,null,R,k,S,Y),S.onAfterShadow(i,S,x,T,R,k,Y)}}}else if(G.visible){let X=v(S,G,L,B);S.onBeforeShadow(i,S,x,T,R,X,null),i.renderBufferDirect(T,null,R,X,S,null),S.onAfterShadow(i,S,x,T,R,X,null)}}let O=S.children;for(let R=0,G=O.length;R<G;R++)y(O[R],x,T,L,P,B)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let L=c[T],P=S.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function Pb(i,t){function e(){let I=!1,nt=new Pe,Z=null,vt=new Pe(0,0,0,0);return{setMask:function(ft){Z!==ft&&!I&&(i.colorMask(ft,ft,ft,ft),Z=ft)},setLocked:function(ft){I=ft},setClear:function(ft,mt,Ut,oe,ht){ht===!0&&(ft*=oe,mt*=oe,Ut*=oe),nt.set(ft,mt,Ut,oe),vt.equals(nt)===!1&&(i.clearColor(ft,mt,Ut,oe),vt.copy(nt))},reset:function(){I=!1,Z=null,vt.set(-1,0,0,0)}}}function n(){let I=!1,nt=!1,Z=null,vt=null,ft=null;return{setReversed:function(mt){if(nt!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),nt=mt;let oe=ft;ft=null,this.setClear(oe)}},getReversed:function(){return nt},setTest:function(mt){mt?At(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!I&&(i.depthMask(mt),Z=mt)},setFunc:function(mt){if(nt&&(mt=d0[mt]),vt!==mt){switch(mt){case Jc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Ho:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case $c:i.depthFunc(i.GEQUAL);break;case tA:i.depthFunc(i.GREATER);break;case eA:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=mt}},setLocked:function(mt){I=mt},setClear:function(mt){ft!==mt&&(ft=mt,nt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){I=!1,Z=null,vt=null,ft=null,nt=!1}}}function s(){let I=!1,nt=null,Z=null,vt=null,ft=null,mt=null,Ut=null,oe=null,ht=null;return{setTest:function(Ot){I||(Ot?At(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Ot){nt!==Ot&&!I&&(i.stencilMask(Ot),nt=Ot)},setFunc:function(Ot,ie,Mt){(Z!==Ot||vt!==ie||ft!==Mt)&&(i.stencilFunc(Ot,ie,Mt),Z=Ot,vt=ie,ft=Mt)},setOp:function(Ot,ie,Mt){(mt!==Ot||Ut!==ie||oe!==Mt)&&(i.stencilOp(Ot,ie,Mt),mt=Ot,Ut=ie,oe=Mt)},setLocked:function(Ot){I=Ot},setClear:function(Ot){ht!==Ot&&(i.clearStencil(Ot),ht=Ot)},reset:function(){I=!1,nt=null,Z=null,vt=null,ft=null,mt=null,Ut=null,oe=null,ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,A={},f={},u={},h=new WeakMap,d=[],g=null,m=!1,p=null,w=null,v=null,y=null,M=null,S=null,x=null,T=new It(0,0,0),L=0,P=!1,B=null,U=null,O=null,R=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Q=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Q=$>=2);let it=null,k={},tt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),q=new Pe().fromArray(tt),at=new Pe().fromArray(ut);function dt(I,nt,Z,vt){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Z;Ut++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(nt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let Ct={};Ct[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),At(i.DEPTH_TEST),o.setFunc(Ho),Jn(!1),Fe(gf),At(i.CULL_FACE),mn(qs);function At(I){A[I]!==!0&&(i.enable(I),A[I]=!0)}function Kt(I){A[I]!==!1&&(i.disable(I),A[I]=!1)}function qe(I,nt){return u[I]!==nt?(i.bindFramebuffer(I,nt),u[I]=nt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Qt(I,nt){let Z=d,vt=!1;if(I){Z=h.get(nt),Z===void 0&&(Z=[],h.set(nt,Z));let ft=I.textures;if(Z.length!==ft.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=ft.length;mt<Ut;mt++)Z[mt]=i.COLOR_ATTACHMENT0+mt;Z.length=ft.length,vt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,vt=!0);vt&&i.drawBuffers(Z)}function me(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let Ce={[Jr]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[Um]:i.FUNC_REVERSE_SUBTRACT};Ce[Nm]=i.MIN,Ce[km]=i.MAX;let re={[Om]:i.ZERO,[Gm]:i.ONE,[Hm]:i.SRC_COLOR,[yf]:i.SRC_ALPHA,[qm]:i.SRC_ALPHA_SATURATE,[Xm]:i.DST_COLOR,[Qm]:i.DST_ALPHA,[Vm]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[Ym]:i.ONE_MINUS_DST_COLOR,[Wm]:i.ONE_MINUS_DST_ALPHA,[Jm]:i.CONSTANT_COLOR,[Km]:i.ONE_MINUS_CONSTANT_COLOR,[Zm]:i.CONSTANT_ALPHA,[jm]:i.ONE_MINUS_CONSTANT_ALPHA};function mn(I,nt,Z,vt,ft,mt,Ut,oe,ht,Ot){if(I===qs){m===!0&&(Kt(i.BLEND),m=!1);return}if(m===!1&&(At(i.BLEND),m=!0),I!==Fm){if(I!==p||Ot!==P){if((w!==Jr||M!==Jr)&&(i.blendEquation(i.FUNC_ADD),w=Jr,M=Jr),Ot)switch(I){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}v=null,y=null,S=null,x=null,T.set(0,0,0),L=0,p=I,P=Ot}return}ft=ft||nt,mt=mt||Z,Ut=Ut||vt,(nt!==w||ft!==M)&&(i.blendEquationSeparate(Ce[nt],Ce[ft]),w=nt,M=ft),(Z!==v||vt!==y||mt!==S||Ut!==x)&&(i.blendFuncSeparate(re[Z],re[vt],re[mt],re[Ut]),v=Z,y=vt,S=mt,x=Ut),(oe.equals(T)===!1||ht!==L)&&(i.blendColor(oe.r,oe.g,oe.b,ht),T.copy(oe),L=ht),p=I,P=!1}function Je(I,nt){I.side===Dn?Kt(i.CULL_FACE):At(i.CULL_FACE);let Z=I.side===xn;nt&&(Z=!Z),Jn(Z),I.blending===na&&I.transparent===!1?mn(qs):mn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let vt=I.stencilWrite;a.setTest(vt),vt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),en(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jn(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function Fe(I){I!==Im?(At(i.CULL_FACE),I!==U&&(I===gf?i.cullFace(i.BACK):I===Dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),U=I}function Bi(I){I!==O&&(Q&&i.lineWidth(I),O=I)}function en(I,nt,Z){I?(At(i.POLYGON_OFFSET_FILL),(R!==nt||G!==Z)&&(R=nt,G=Z,o.getReversed()&&(nt=-nt,Z=-Z),i.polygonOffset(nt,Z))):Kt(i.POLYGON_OFFSET_FILL)}function Kn(I){I?At(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function mi(I){I===void 0&&(I=i.TEXTURE0+X-1),it!==I&&(i.activeTexture(I),it=I)}function gn(I,nt,Z){Z===void 0&&(it===null?Z=i.TEXTURE0+X-1:Z=it);let vt=k[Z];vt===void 0&&(vt={type:void 0,texture:void 0},k[Z]=vt),(vt.type!==I||vt.texture!==nt)&&(it!==Z&&(i.activeTexture(Z),it=Z),i.bindTexture(I,nt||Ct[I]),vt.type=I,vt.texture=nt)}function z(){let I=k[it];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ai(){try{i.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function Se(){try{i.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function vn(){try{i.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function jt(){try{i.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function C(){try{i.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function V(){try{i.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function lt(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function st(I,nt){f[I]!==nt&&(i.pixelStorei(I,nt),f[I]=nt)}function pt(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function wt(I){at.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),at.copy(I))}function j(I,nt){let Z=c.get(nt);Z===void 0&&(Z=new WeakMap,c.set(nt,Z));let vt=Z.get(I);vt===void 0&&(vt=i.getUniformBlockIndex(nt,I.name),i.uniformBlockBinding(nt,vt,vt),Z.set(I,vt))}function et(I,nt,Z){let ft=c.get(nt).get(I);l[ft]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,Z),l[ft]=Z)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},f={},it=null,k={},u={},l={},h=new WeakMap,d=[],g=null,m=!1,p=null,w=null,v=null,y=null,M=null,S=null,x=null,T=new It(0,0,0),L=0,P=!1,B=null,U=null,O=null,R=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:At,disable:Kt,bindFramebuffer:qe,drawBuffers:Qt,useProgram:me,setBlending:mn,setMaterial:Je,setFlipSided:Jn,setCullFace:Fe,setLineWidth:Bi,setPolygonOffset:en,setScissorTest:Kn,activeTexture:mi,bindTexture:gn,unbindTexture:z,compressedTexImage2D:ai,compressedTexImage3D:Ie,texImage2D:b,texImage3D:V,pixelStorei:st,getParameter:lt,updateUBOMapping:j,uniformBlockBinding:et,texStorage2D:jt,texStorage3D:C,texSubImage2D:Se,texSubImage3D:xt,compressedTexSubImage2D:vn,compressedTexSubImage3D:Wt,scissor:pt,viewport:wt,reset:gt}}function Rb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,A=new WeakMap,f=new Set,u,h=new WeakMap,d=new Set,g=new FinalizationRegistry(C=>d.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,b){return m?new OffscreenCanvas(C,b):el("canvas")}function w(C,b,V){let lt=1,st=jt(C);if((st.width>V||st.height>V)&&(lt=V/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(lt*st.width),wt=Math.floor(lt*st.height);u===void 0&&(u=p(pt,wt));let j=b?p(pt,wt):u;return j.width=pt,j.height=wt,j.getContext("2d").drawImage(C,0,0,pt,wt),Gt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+wt+")."),j}else return"data"in C&&Gt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function v(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,V,lt,st,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&wt&&(j=wt.R16_EXT),V===i.SHORT&&wt&&(j=wt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&wt&&(j=wt.RG16_EXT),V===i.SHORT&&wt&&(j=wt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&wt&&(j=wt.RGB16_EXT),V===i.SHORT&&wt&&(j=wt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let et=pt?tl:Ae.getTransfer(st);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=et===ye?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&wt&&(j=wt.RGBA16_EXT),V===i.SHORT&&wt&&(j=wt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,b){let V;return C?b===null||b===as||b===jr?V=i.DEPTH24_STENCIL8:b===Di?V=i.DEPTH32F_STENCIL8:b===sa&&(V=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===as||b===jr?V=i.DEPTH_COMPONENT24:b===Di?V=i.DEPTH_COMPONENT32F:b===sa&&(V=i.DEPTH_COMPONENT16),V}function T(C,b){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==Ai?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){let b=new WeakRef(C);n.get(C).__ref=b,d.add(b),g.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(d.delete(b),g.unregister(b))}function B(C){O(C.target)}function U(C){R(C.target)}function O(C){C.removeEventListener("dispose",B),P(C),X(C),C.isVideoTexture&&A.delete(C),C.isHTMLTexture&&f.delete(C)}function R(C){C.removeEventListener("dispose",U),P(C),$(C)}function G(){for(let C of d){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):O(b))}d.clear(),f.clear()}function X(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,lt=h.get(V);if(lt){let st=lt[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&Q(C),Object.keys(lt).length===0&&h.delete(V)}n.remove(C)}function Q(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,lt=h.get(V);delete lt[b.__cacheKey],o.memory.textures--}function $(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&O(V),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let pt=0;pt<b.__webglFramebuffer[st].length;pt++)i.deleteFramebuffer(b.__webglFramebuffer[st][pt]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let lt=C.textures;for(let st=0,pt=lt.length;st<pt;st++){let wt=n.get(lt[st]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(lt[st])}n.remove(C)}let Y=0;function it(){Y=0}function k(){return Y}function tt(C){Y=C}function ut(){let C=Y;return C>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function q(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function at(C,b){let V=n.get(C);if(C.isVideoTexture&&vn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let lt=C.image;if(lt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function dt(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Je(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Ct(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Je(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function At(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Jn(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Kt={[Vs]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[nA]:i.MIRRORED_REPEAT},qe={[In]:i.NEAREST,[n0]:i.NEAREST_MIPMAP_NEAREST,[Rl]:i.NEAREST_MIPMAP_LINEAR,[Ai]:i.LINEAR,[DA]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Qt={[o0]:i.NEVER,[Rf]:i.ALWAYS,[a0]:i.LESS,[Bf]:i.LEQUAL,[l0]:i.EQUAL,[Pf]:i.GEQUAL,[c0]:i.GREATER,[A0]:i.NOTEQUAL};function me(C,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ai||b.magFilter===DA||b.magFilter===Rl||b.magFilter===os||b.minFilter===Ai||b.minFilter===DA||b.minFilter===Rl||b.minFilter===os)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Kt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Kt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Kt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,qe[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,qe[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In||b.minFilter!==Rl&&b.minFilter!==os||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",B),L(b));let lt=b.source,st=h.get(lt);st===void 0&&(st={},h.set(lt,st));let pt=q(b);if(pt!==C.__cacheKey){st[pt]===void 0&&(st[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[pt].usedTimes++;let wt=st[C.__cacheKey];wt!==void 0&&(st[C.__cacheKey].usedTimes--,wt.usedTimes===0&&Q(b)),C.__cacheKey=pt,C.__webglTexture=st[pt].texture}return V}function re(C,b,V){return Math.floor(Math.floor(C/V)/b)}function mn(C,b,V,lt){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,lt,b.data);else{pt.sort((I,nt)=>I.start-nt.start);let wt=0;for(let I=1;I<pt.length;I++){let nt=pt[wt],Z=pt[I],vt=nt.start+nt.count,ft=re(Z.start,b.width,4),mt=re(nt.start,b.width,4);Z.start<=vt+1&&ft===mt&&re(Z.start+Z.count-1,b.width,4)===ft?nt.count=Math.max(nt.count,Z.start+Z.count-nt.start):(++wt,pt[wt]=Z)}pt.length=wt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,nt=pt.length;I<nt;I++){let Z=pt[I],vt=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),mt=vt%b.width,Ut=Math.floor(vt/b.width),oe=ft,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,mt,Ut,oe,ht,V,lt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Je(C,b,V){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let st=Ce(C,b),pt=b.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+V);let wt=n.get(pt);if(pt.version!==wt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ht=Ae.getPrimaries(Ae.workingColorSpace),Ot=b.colorSpace===Ks?null:Ae.getPrimaries(b.colorSpace),ie=b.colorSpace===Ks||ht===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let et=w(b.image,!1,s.maxTextureSize);et=Wt(b,et);let gt=r.convert(b.format,b.colorSpace),I=r.convert(b.type),nt=S(b.internalFormat,gt,I,b.normalized,b.colorSpace,b.isVideoTexture);me(lt,b);let Z,vt=b.mipmaps,ft=b.isVideoTexture!==!0,mt=wt.__version===void 0||st===!0,Ut=pt.dataReady,oe=T(b,et);if(b.isDepthTexture)nt=x(b.format===Js,b.type),mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,gt,I,null));else if(b.isDataTexture)if(vt.length>0){ft&&mt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,vt[0].width,vt[0].height);for(let ht=0,Ot=vt.length;ht<Ot;ht++)Z=vt[ht],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Z.width,Z.height,gt,I,Z.data):e.texImage2D(i.TEXTURE_2D,ht,nt,Z.width,Z.height,0,gt,I,Z.data);b.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,et.width,et.height),Ut&&mn(b,et,gt,I)):e.texImage2D(i.TEXTURE_2D,0,nt,et.width,et.height,0,gt,I,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,nt,vt[0].width,vt[0].height,et.depth);for(let ht=0,Ot=vt.length;ht<Ot;ht++)if(Z=vt[ht],b.format!==Yi)if(gt!==null)if(ft){if(Ut)if(b.layerUpdates.size>0){let ie=Hf(Z.width,Z.height,b.format,b.type);for(let Mt of b.layerUpdates){let Be=Z.data.subarray(Mt*ie/Z.data.BYTES_PER_ELEMENT,(Mt+1)*ie/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Mt,Z.width,Z.height,1,gt,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Z.width,Z.height,et.depth,gt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,nt,Z.width,Z.height,et.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Z.width,Z.height,et.depth,gt,I,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,nt,Z.width,Z.height,et.depth,0,gt,I,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(i.TEXTURE_2D,oe,nt,vt[0].width,vt[0].height);for(let ht=0,Ot=vt.length;ht<Ot;ht++)Z=vt[ht],b.format!==Yi?gt!==null?ft?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Z.width,Z.height,gt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,nt,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Z.width,Z.height,gt,I,Z.data):e.texImage2D(i.TEXTURE_2D,ht,nt,Z.width,Z.height,0,gt,I,Z.data)}else if(b.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,nt,et.width,et.height,et.depth),Ut)if(b.layerUpdates.size>0){let ht=Hf(et.width,et.height,b.format,b.type);for(let Ot of b.layerUpdates){let ie=et.data.subarray(Ot*ht/et.data.BYTES_PER_ELEMENT,(Ot+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,et.width,et.height,1,gt,I,ie)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,I,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,gt,I,et.data);else if(b.isData3DTexture)ft?(mt&&e.texStorage3D(i.TEXTURE_3D,oe,nt,et.width,et.height,et.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,I,et.data)):e.texImage3D(i.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,gt,I,et.data);else if(b.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(i.TEXTURE_2D,oe,nt,et.width,et.height);else{let ht=et.width,Ot=et.height;for(let ie=0;ie<oe;ie++)e.texImage2D(i.TEXTURE_2D,ie,nt,ht,Ot,0,gt,I,null),ht>>=1,Ot>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),et.parentNode!==ht){ht.appendChild(et),f.add(b),ht.onpaint=Ot=>{let ie=Ot.changedElements;for(let Mt of f)ie.includes(Mt.image)&&(Mt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let ie=i.RGBA,Mt=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Mt,Be,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(ft&&mt){let ht=jt(vt[0]);e.texStorage2D(i.TEXTURE_2D,oe,nt,ht.width,ht.height)}for(let ht=0,Ot=vt.length;ht<Ot;ht++)Z=vt[ht],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,gt,I,Z):e.texImage2D(i.TEXTURE_2D,ht,nt,gt,I,Z);b.generateMipmaps=!1}else if(ft){if(mt){let ht=jt(et);e.texStorage2D(i.TEXTURE_2D,oe,nt,ht.width,ht.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,I,et)}else e.texImage2D(i.TEXTURE_2D,0,nt,gt,I,et);v(b)&&b.mipmapsAutoUpdate===!0&&y(lt),wt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Jn(C,b,V){if(b.image.length!==6)return;let lt=Ce(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let pt=n.get(st);if(st.version!==pt.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);let wt=Ae.getPrimaries(Ae.workingColorSpace),j=b.colorSpace===Ks?null:Ae.getPrimaries(b.colorSpace),et=b.colorSpace===Ks||wt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let Mt=0;Mt<6;Mt++)!gt&&!I?nt[Mt]=w(b.image[Mt],!0,s.maxCubemapSize):nt[Mt]=I?b.image[Mt].image:b.image[Mt],nt[Mt]=Wt(b,nt[Mt]);let Z=nt[0],vt=r.convert(b.format,b.colorSpace),ft=r.convert(b.type),mt=S(b.internalFormat,vt,ft,b.normalized,b.colorSpace),Ut=b.isVideoTexture!==!0,oe=pt.__version===void 0||lt===!0,ht=st.dataReady,Ot=T(b,Z);me(i.TEXTURE_CUBE_MAP,b);let ie;if(b.isDepthTexture){if(mt=x(b.format===Js,b.type),oe)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,Z.width,Z.height,0,vt,ft,null)}else if(gt){Ut&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,mt,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){ie=nt[Mt].mipmaps;for(let Be=0;Be<ie.length;Be++){let Cn=ie[Be];b.format!==Yi?vt!==null?Ut?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be,0,0,Cn.width,Cn.height,vt,Cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be,mt,Cn.width,Cn.height,0,Cn.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be,0,0,Cn.width,Cn.height,vt,ft,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be,mt,Cn.width,Cn.height,0,vt,ft,Cn.data)}}}else{if(ie=b.mipmaps,Ut&&oe){ie.length>0&&Ot++;let Mt=jt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,mt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(I){Ut?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt[Mt].width,nt[Mt].height,vt,ft,nt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,nt[Mt].width,nt[Mt].height,0,vt,ft,nt[Mt].data);for(let Be=0;Be<ie.length;Be++){let lr=ie[Be].image[Mt].image;Ut?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be+1,0,0,lr.width,lr.height,vt,ft,lr.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be+1,mt,lr.width,lr.height,0,vt,ft,lr.data)}}else{Ut?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,vt,ft,nt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,mt,vt,ft,nt[Mt]);for(let Be=0;Be<ie.length;Be++){let Cn=ie[Be];Ut?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be+1,0,0,vt,ft,Cn.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Be+1,mt,vt,ft,Cn.image[Mt])}}}v(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),pt.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Fe(C,b,V,lt,st,pt){let wt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),et=S(V.internalFormat,wt,j,V.normalized,V.colorSpace),gt=n.get(b),I=n.get(V);if(I.__renderTarget=b,!gt.__hasExternalTextures){let nt=Math.max(1,b.width>>pt),Z=Math.max(1,b.height>>pt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,et,nt,Z,b.depth,0,wt,j,null):e.texImage2D(st,pt,et,nt,Z,0,wt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,I.__webglTexture,0,Se(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,I.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bi(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let lt=b.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,pt=x(b.stencilBuffer,st),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(b),pt,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(b),pt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let lt=b.textures;for(let st=0;st<lt.length;st++){let pt=lt[st],wt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),et=S(pt.internalFormat,wt,j,pt.normalized,pt.colorSpace);xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(b),et,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(b),et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function en(C,b,V){let lt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(b.depthTexture);st.__renderTarget=b;let pt=lt?b.depthTexture.image[0]:b.depthTexture.image;(!st.__webglTexture||pt.width!==b.width||pt.height!==b.height)&&(pt.width=b.width,pt.height=b.height,b.depthTexture.needsUpdate=!0),lt?At(b.depthTexture,0):at(b.depthTexture,0);let wt=st.__webglTexture,j=Se(b),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,gt=b.depthTexture.format===Js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qs)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,wt,0);else if(b.depthTexture.format===Js)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,wt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=lt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)en(b.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?en(b.__webglFramebuffer[0],C,0):en(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),Bi(b.__webglDepthbuffer[lt],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Bi(b.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mi(C,b,V){let lt=n.get(C);b!==void 0&&Fe(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Kn(C)}function gn(C){let b=C.texture,V=n.get(C),lt=n.get(b);C.addEventListener("dispose",U),L(C);let st=C.textures,pt=C.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,o.memory.textures++),pt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let et=0;et<b.mipmaps.length;et++)V.__webglFramebuffer[j][et]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(wt)for(let j=0,et=st.length;j<et;j++){let gt=n.get(st[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<st.length;j++){let et=st[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let gt=r.convert(et.format,et.colorSpace),I=r.convert(et.type),nt=S(et.internalFormat,gt,I,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),Z=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,nt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Bi(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Fe(V.__webglFramebuffer[j][et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,et);else Fe(V.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let j=0,et=st.length;j<et;j++){let gt=st[j],I=n.get(gt),nt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,I.__webglTexture),me(nt,gt),Fe(V.__webglFramebuffer,C,gt,i.COLOR_ATTACHMENT0+j,nt,0),v(gt)&&y(nt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),me(j,b),b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)Fe(V.__webglFramebuffer[et],C,b,i.COLOR_ATTACHMENT0,j,et);else Fe(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);v(b)?y(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Kn(C)}function z(C){let b=C.textures;for(let V=0,lt=b.length;V<lt;V++){let st=b[V];if(v(st)&&st.mipmapsAutoUpdate===!0){let pt=M(C),wt=n.get(st).__webglTexture;e.bindTexture(pt,wt),y(pt),e.unbindTexture()}}}let ai=[];function Ie(C){if(C.samples>0){if(xt(C)===!1){let b=C.textures,V=C.width,lt=C.height,st=i.COLOR_BUFFER_BIT,pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),j=b.length>1;if(j)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let I=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,V,lt,0,0,V,lt,st,i.NEAREST),l===!0&&(ai.length=0,ai.push(i.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ai.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ai))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);let I=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function vn(C){let b=o.render.frame;A.get(C)!==b&&(A.set(C,b),C.update())}function Wt(C,b){let V=C.colorSpace,lt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==$a&&V!==Ks&&(Ae.getTransfer(V)===ye?(lt!==Yi||st!==yi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",V)),b}function jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=it,this.getTextureUnits=k,this.setTextureUnits=tt,this.setTexture2D=at,this.setTexture2DArray=dt,this.setTexture3D=Ct,this.setTextureCube=At,this.rebindTextures=mi,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=xt,this.dispose=G}function Ib(i,t){function e(n,s=Ks){let r,o=Ae.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===FA)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return i.BYTE;if(n===Mf)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===LA)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Tf)return i.ALPHA;if(n===Cf)return i.RGB;if(n===Yi)return i.RGBA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===UA)return i.RED;if(n===NA)return i.RED_INTEGER;if(n===Mr)return i.RG;if(n===kA)return i.RG_INTEGER;if(n===OA)return i.RGBA_INTEGER;if(n===Il||n===Dl||n===Ll||n===Fl)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===GA||n===HA||n===VA||n===QA)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===GA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===HA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===VA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===QA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===WA||n===XA||n===YA||n===qA||n===JA||n===zl||n===KA)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===WA||n===XA)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===YA)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qA)return r.COMPRESSED_R11_EAC;if(n===JA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zl)return r.COMPRESSED_RG11_EAC;if(n===KA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ZA||n===jA||n===$A||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ZA)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jA)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$A)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===uh||n===fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hh)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===ph||n===Ul||n===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:Db,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,A=null,f=null,u=null,h=null,d=null,g=typeof XRWebGLBinding<"u",m=new nd,p={},w=e.getContextAttributes(),v=null,y=null,M=[],S=[],x=new bt,T=null,L=null,P=new Nn;P.viewport=new Pe;let B=new Nn;B.viewport=new Pe;let U=[P,B],O=new CA,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=M[q];return at===void 0&&(at=new Yo,M[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=M[q];return at===void 0&&(at=new Yo,M[q]=at),at.getGripSpace()},this.getHand=function(q){let at=M[q];return at===void 0&&(at=new Yo,M[q]=at),at.getHandSpace()};function X(q){let at=S.indexOf(q.inputSource);if(at===-1)return;let dt=M[at];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",$);for(let q=0;q<M.length;q++){let at=S[q];at!==null&&(S[q]=null,M[q].disconnect(at))}R=null,G=null,m.reset();for(let q in p)delete p[q];if(t.setRenderTarget(v),h=null,u=null,f=null,s=null,y=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ct=null,At=null;w.depth&&(At=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=w.stencil?Js:Qs,Ct=w.stencil?jr:as);let Kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new sn(u.textureWidth,u.textureHeight,{format:Yi,type:yi,depthTexture:new Xs(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let dt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new sn(h.framebufferWidth,h.framebufferHeight,{format:Yi,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(q){for(let at=0;at<q.removed.length;at++){let dt=q.removed[at],Ct=S.indexOf(dt);Ct>=0&&(S[Ct]=null,M[Ct].disconnect(dt))}for(let at=0;at<q.added.length;at++){let dt=q.added[at],Ct=S.indexOf(dt);if(Ct===-1){for(let Kt=0;Kt<M.length;Kt++)if(Kt>=S.length){S.push(dt),Ct=Kt;break}else if(S[Kt]===null){S[Kt]=dt,Ct=Kt;break}if(Ct===-1)break}let At=M[Ct];At&&At.connect(dt)}}function Y(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,dt=q.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),O.near=B.near=P.near=at,O.far=B.far=P.far=dt,(R!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,G=O.far),O.layers.mask=q.layers.mask|6,P.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Ct=q.parent,At=O.cameras;Y(O,Ct);for(let Kt=0;Kt<At.length;Kt++)Y(At[Kt],Ct);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),it(q,O,Ct)};function it(q,at,dt){dt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(q){return p[q]};let k=null;function tt(q,at){if(A=at.getViewerPose(c||o),d=at,A!==null){let dt=A.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Ct=!1;dt.length!==O.cameras.length&&(O.cameras.length=0,Ct=!0);for(let Qt=0;Qt<dt.length;Qt++){let me=dt[Qt],Ce=null;if(h!==null)Ce=h.getViewport(me);else{let mn=f.getViewSubImage(u,me);Ce=mn.viewport,Qt===0&&(t.setRenderTargetTextures(y,mn.colorTexture,mn.depthStencilTexture),t.setRenderTarget(y))}let re=U[Qt];re===void 0&&(re=new Nn,re.layers.enable(Qt),re.viewport=new Pe,U[Qt]=re),re.matrix.fromArray(me.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(me.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Qt===0&&(O.matrix.copy(re.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ct===!0&&O.cameras.push(re)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Qt=f.getDepthInformation(dt[0]);Qt&&Qt.isValid&&Qt.texture&&m.init(Qt,s.renderState)}if(At&&At.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Qt=0;Qt<dt.length;Qt++){let me=dt[Qt].camera;if(me){let Ce=p[me];Ce||(Ce=new dl,p[me]=Ce);let re=f.getCameraImage(me);Ce.sourceTexture=re}}}}for(let dt=0;dt<M.length;dt++){let Ct=S[dt],At=M[dt];Ct!==null&&At!==void 0&&At.update(Ct,at,c||o)}k&&k(q,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),d=null}let ut=new O0;ut.setAnimationLoop(tt),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}},Fb=new Ht,K0=new Zt;K0.set(-1,0,0,0,1,0,0,0,1);function zb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),A(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),d(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,y=w.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(K0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function A(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,w){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ub(i,t,e,n){let s={},r={};function o(w,v){let y=v.program;n.uniformBlockBinding(w,y,s[w.id])}function a(w,v){let y=s[w.id];y===void 0&&(d(w),y=l(w),s[w.id]=y,w.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(w,M);let S=t.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let v=i.createBuffer(),y=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(w){let v=s[w.id],y=w.uniforms,M=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=y.length;S<x;S++){let T=y[S];if(Array.isArray(T))for(let L=0,P=T.length;L<P;L++)A(T[L],S,L,M);else A(T,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(w,v,y,M){if(u(w,v,y,M)===!0){let S=w.__offset,x=w.value;if(Array.isArray(x)){let T=0;for(let L=0;L<x.length;L++){let P=x[L],B=g(P,!0);f(P,w.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function f(w,v,y){typeof w=="number"||typeof w=="boolean"?v[y]=w:w.isMatrix3?(v[y]=w.elements[0],v[y+1]=w.elements[1],v[y+2]=w.elements[2],v[y+3]=0,v[y+4]=w.elements[3],v[y+5]=w.elements[4],v[y+6]=w.elements[5],v[y+7]=0,v[y+8]=w.elements[6],v[y+9]=w.elements[7],v[y+10]=w.elements[8],v[y+11]=0):ArrayBuffer.isView(w)?v.set(w.subarray(0,v.length-y),y):w.toArray(v,y)}function u(w,v,y,M){let S=w.value,x=v+"_"+y;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let T=M[x],L=!1;for(let P=0;P<S.length;P++)h(S[P],T,P)===!0&&(L=!0);return L}return h(S,M,x)}function h(w,v,y){if(v[y]===void 0)return typeof w=="number"||typeof w=="boolean"?v[y]=w:ArrayBuffer.isView(w)?v[y]=w.slice():v[y]=w.clone(),!0;{let M=v[y];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return v[y]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(M.equals(w)===!1)return M.copy(w),!0}}return!1}function d(w){let v=w.uniforms,y=0,M=16;for(let x=0,T=v.length;x<T;x++){let L=Array.isArray(v[x])?v[x]:[v[x]];for(let P=0,B=L.length;P<B;P++){let U=L[P],O=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(v[x])||Array.isArray(U.value),G=y;for(let Q=0,$=O.length;Q<$;Q++){let Y=O[Q],it=g(Y,R),k=y%M,tt=k%it.boundary,ut=k+tt;y+=tt,ut!==0&&M-ut<it.storage&&(y+=M-ut),Q===0&&(G=y),y+=it.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let S=y%M;return S>0&&(y+=M-S),w.__size=y,w.__cache={},this}function g(w,v){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=16,y.storage=48):w.isMatrix4?(y.boundary=16,y.storage=64):w.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(y.boundary=16,y.storage=w.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",w),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(w){let v=w.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:p}}var Nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function kb(){return Ms===null&&(Ms=new Ko(Nb,16,16,Mr,yn),Ms.name="DFG_LUT",Ms.minFilter=Ai,Ms.magFilter=Ai,Ms.wrapS=gs,Ms.wrapT=gs,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var wh=class{constructor(t={}){let{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:h=yi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=h,m=new Set([OA,kA,NA]),p=new Set([yi,as,sa,jr,FA,zA]),w=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,x=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,U=null,O=null,R=null,G=null;this._outputColorSpace=Rn;let X=0,Q=0,$=null,Y=-1,it=null,k=new Pe,tt=new Pe,ut=null,q=new It(0),at=0,dt=e.width,Ct=e.height,At=1,Kt=null,qe=null,Qt=new Pe(0,0,dt,Ct),me=new Pe(0,0,dt,Ct),Ce=!1,re=new xr,mn=new aA,Je=!1,Jn=!1,Fe=new Ht,Bi=new D,en=new Pe,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mi=!1;function gn(){return $===null?At:1}let z=n;function ai(E,F){return e.getContext(E,F)}let Ie,Se,xt,vn,Wt,jt,C,b,V,lt,st,pt,wt,j,et,gt,I,nt,Z,vt,ft,mt,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let F="webgl2";if(z=ai(F,E),z===null)throw ai(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(E){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),qt("WebGLRenderer: "+E.message),E}function oe(){Ie=new Kw(z),Ie.init(),ft=new Ib(z,Ie),Se=new kw(z,Ie,t,ft),xt=new Pb(z,Ie),Se.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),R=z.createFramebuffer(),G=z.createFramebuffer(),vn=new $w(z),Wt=new mb,jt=new Rb(z,Ie,xt,Wt,Se,ft,vn),C=new Jw(P),b=new e1(z),mt=new Uw(z,b),V=new Zw(z,b,vn,mt),lt=new e_(z,V,b,mt,vn),nt=new t_(z,Se,jt),et=new Ow(Wt),st=new pb(P,C,Ie,Se,mt,et),pt=new zb(P,Wt),wt=new vb,j=new Mb(Ie),I=new zw(P,C,xt,lt,d,l),gt=new Bb(P,lt,Se),Ut=new Ub(z,vn,Se,xt),Z=new Nw(z,Ie,vn),vt=new jw(z,Ie,vn),vn.programs=st.programs,P.capabilities=Se,P.extensions=Ie,P.properties=Wt,P.renderLists=wt,P.shadowMap=gt,P.state=xt,P.info=vn}g!==yi&&(L=new i_(g,e.width,e.height,a,s,r));let ht=new id(P,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E!==void 0&&(At=E,this.setSize(dt,Ct,!1))},this.getSize=function(E){return E.set(dt,Ct)},this.setSize=function(E,F,K=!0){if(ht.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=E,Ct=F,e.width=Math.floor(E*At),e.height=Math.floor(F*At),K===!0&&(e.style.width=E+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(dt*At,Ct*At).floor()},this.setDrawingBufferSize=function(E,F,K){dt=E,Ct=F,At=K,e.width=Math.floor(E*K),e.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(g===yi){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(Qt)},this.setViewport=function(E,F,K,H){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,F,K,H),xt.viewport(k.copy(Qt).multiplyScalar(gn()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,F,K,H){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,F,K,H),xt.scissor(tt.copy(me).multiplyScalar(gn()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){xt.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){Kt=E},this.setTransparentSort=function(E){qe=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let H=0;if(E){let W=!1;if($!==null){let _t=$.texture.format;W=m.has(_t)}if(W){let _t=$.texture.type,Bt=p.has(_t),yt=I.getClearColor(),Et=I.getClearAlpha(),Ft=yt.r,$t=yt.g,de=yt.b;Bt?(w[0]=Ft,w[1]=$t,w[2]=de,w[3]=Et,z.clearBufferuiv(z.COLOR,0,w)):(v[0]=Ft,v[1]=$t,v[2]=de,v[3]=Et,z.clearBufferiv(z.COLOR,0,v))}else H|=z.COLOR_BUFFER_BIT}F&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I.dispose(),wt.dispose(),j.dispose(),jt.dispose(),Wt.dispose(),C.dispose(),lt.dispose(),V.dispose(),mt.dispose(),Ut.dispose(),st.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",_p),ht.removeEventListener("sessionend",bp),zr.stop()};function Ot(E){E.preventDefault(),nl("WebGLRenderer: Context Lost."),B=!0}function ie(){nl("WebGLRenderer: Context Restored."),B=!1;let E=vn.autoReset,F=gt.enabled,K=gt.autoUpdate,H=gt.needsUpdate,W=gt.type;oe(),vn.autoReset=E,gt.enabled=F,gt.autoUpdate=K,gt.needsUpdate=H,gt.type=W}function Mt(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Be(E){let F=E.target;F.removeEventListener("dispose",Be),Cn(F)}function Cn(E){lr(E),Wt.remove(E)}function lr(E){let F=Wt.get(E).programs;F!==void 0&&(F.forEach(function(K){st.releaseProgram(K)}),E.isShaderMaterial&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,H,W,_t){F===null&&(F=Kn);let Bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=Dv(E,F,K,H,W);xt.setMaterial(H,Bt);let Et=K.index,Ft=1;if(H.wireframe===!0){if(Et=V.getWireframeAttribute(K),Et===void 0)return;Ft=2}let $t=K.drawRange,de=K.attributes.position,Pt=$t.start*Ft,pe=($t.start+$t.count)*Ft;_t!==null&&(Pt=Math.max(Pt,_t.start*Ft),pe=Math.min(pe,(_t.start+_t.count)*Ft)),Et!==null?(Pt=Math.max(Pt,0),pe=Math.min(pe,Et.count)):de!=null&&(Pt=Math.max(Pt,0),pe=Math.min(pe,de.count));let cn=pe-Pt;if(cn<0||cn===1/0)return;mt.setup(W,H,yt,K,Et);let ze,De=Z;if(Et!==null&&(ze=b.get(Et),De=vt,De.setIndex(ze)),W.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*gn()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(W.isLine){let Zn=H.linewidth;Zn===void 0&&(Zn=1),xt.setLineWidth(Zn*gn()),W.isLineSegments?De.setMode(z.LINES):W.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else W.isPoints?De.setMode(z.POINTS):W.isSprite&&De.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))De.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zn=W._multiDrawStarts,Rt=W._multiDrawCounts,li=W._multiDrawCount,_e=Et?b.get(Et).bytesPerElement:1,Ur=Wt.get(H).currentProgram.getUniforms();for(let jn=0;jn<li;jn++)Ur.setValue(z,"_gl_DrawID",jn),De.render(Zn[jn]/_e,Rt[jn])}else if(W.isInstancedMesh)De.renderInstances(Pt,cn,W.count);else if(K.isInstancedBufferGeometry){let Zn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,Zn);De.renderInstances(Pt,cn,Rt)}else De.render(Pt,cn)};function wp(E,F,K,H){U!==null&&E.isNodeMaterial&&U.setObject(H,E),Je===!0&&et.setState(E,K,!1),E.transparent===!0&&E.side===Dn&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,La(E,F,H),E.side=_s,E.needsUpdate=!0,La(E,F,H),E.side=Dn):La(E,F,H)}this.compile=function(E,F,K=null){K===null&&(K=E),U!==null&&U.renderStart(E,F,K),S=j.get(K),S.init(F),T.push(S),K.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Jn=this.localClippingEnabled,Je=et.init(this.clippingPlanes,Jn),Je===!0&&et.setGlobalState(this.clippingPlanes,F),U!==null&&gt.render(S.state.shadowsArray,K,F);let H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _t=W.material;if(_t)if(Array.isArray(_t))for(let Bt=0;Bt<_t.length;Bt++){let yt=_t[Bt];wp(yt,K,F,W),H.add(yt)}else wp(_t,K,F,W),H.add(_t)}),S=T.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(E,F,K=null){let H=this.compile(E,F,K);return new Promise(W=>{function _t(){if(H.forEach(function(Bt){let Et=Wt.get(Bt).currentProgram;(Et===void 0||Et.isReady())&&H.delete(Bt)}),H.size===0){W(E);return}setTimeout(_t,10)}Ie.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Iu=null;function Rv(E){Iu&&Iu(E)}function _p(){zr.stop()}function bp(){zr.start()}let zr=new O0;zr.setAnimationLoop(Rv),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(E){Iu=E,ht.setAnimationLoop(E),E===null?zr.stop():zr.start()},ht.addEventListener("sessionstart",_p),ht.addEventListener("sessionend",bp),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(E,F);let K=ht.enabled===!0&&ht.isPresenting===!0,H=L!==null&&($===null||K)&&L.begin(P,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(F),F=ht.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,F,$),S=j.get(E,T.length),S.init(F),S.state.textureUnits=jt.getTextureUnits(),T.push(S),Fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?mn.setFromArrayCamera(F):re.setFromProjectionMatrix(Fe,Hi,F.reversedDepth),Jn=this.localClippingEnabled,Je=et.init(this.clippingPlanes,Jn),M=wt.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&Du(Bt,F,-1/0,P.sortObjects)}Du(E,F,0,P.sortObjects),M.finish(),U!==null&&U.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(Kt,qe),mi=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,mi&&I.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Je===!0&&et.beginShadows();let W=S.state.shadowsArray;if(gt.render(W,E,F),Je===!0&&et.endShadows(),(H&&L.hasRenderPass())===!1){let Bt=M.opaque,yt=M.transmissive;if(S.setupLights(),F.isArrayCamera){let Et=F.cameras;if(yt.length>0)for(let Ft=0,$t=Et.length;Ft<$t;Ft++){let de=Et[Ft];Sp(Bt,yt,E,de)}mi&&I.render(E);for(let Ft=0,$t=Et.length;Ft<$t;Ft++){let de=Et[Ft];Mp(M,E,de,de.viewport)}}else yt.length>0&&Sp(Bt,yt,E,F),mi&&I.render(E),Mp(M,E,F)}$!==null&&Q===0&&(jt.updateMultisampleRenderTarget($),jt.updateRenderTargetMipmap($)),H&&L.end(P),E.isScene===!0&&E.onAfterRender(P,E,F),mt.resetDefaultState(),Y=-1,it=null,T.pop(),T.length>0?(S=T[T.length-1],jt.setTextureUnits(S.state.textureUnits),Je===!0&&et.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function Du(E,F,K,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Bt=F.isArrayCamera?mn:re;if(!E.frustumCulled||E.intersectsFrustum(Bt)){H&&en.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Fe);let yt=lt.update(E),Et=E.material;Et.visible&&M.push(E,yt,Et,K,en.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=F.isArrayCamera?mn:re;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let yt=lt.update(E),Et=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),en.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),en.copy(yt.boundingSphere.center)),en.applyMatrix4(E.matrixWorld).applyMatrix4(Fe)),Array.isArray(Et)){let Ft=yt.groups;for(let $t=0,de=Ft.length;$t<de;$t++){let Pt=Ft[$t],pe=Et[Pt.materialIndex];pe&&pe.visible&&M.push(E,yt,pe,K,en.z,Pt,F)}}else Et.visible&&M.push(E,yt,Et,K,en.z,null,F)}}}let _t=E.children;for(let Bt=0,yt=_t.length;Bt<yt;Bt++)Du(_t[Bt],F,K,H)}function Mp(E,F,K,H){let{opaque:W,transmissive:_t,transparent:Bt}=E;S.setupLightsView(K),Je===!0&&et.setGlobalState(P.clippingPlanes,K),H&&xt.viewport(k.copy(H)),W.length>0&&dc(W,F,K),_t.length>0&&dc(_t,F,K),Bt.length>0&&dc(Bt,F,K),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Sp(E,F,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Pt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new sn(1,1,{generateMipmaps:!0,type:Pt?yn:yi,minFilter:os,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let _t=S.state.transmissionRenderTarget[H.id],Bt=H.viewport||k;_t.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let yt=P.getRenderTarget(),Et=P.getActiveCubeFace(),Ft=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor(q),at=P.getClearAlpha(),at<1&&P.setClearColor(16777215,.5),P.clear(),mi&&I.render(K);let $t=P.toneMapping;P.toneMapping=bs;let de=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Je===!0&&et.setGlobalState(P.clippingPlanes,H),dc(E,K,H),jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let pe=0,cn=F.length;pe<cn;pe++){let ze=F[pe],{object:De,geometry:Zn,material:Rt,group:li}=ze;if(Rt.side===Dn&&De.layers.test(H.layers)){let _e=Rt.side;Rt.side=xn,Rt.needsUpdate=!0,Ep(De,K,H,Zn,Rt,li),Rt.side=_e,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t))}P.setRenderTarget(yt,Et,Ft),P.setClearColor(q,at),de!==void 0&&(H.viewport=de),P.toneMapping=$t}function dc(E,F,K){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,_t=E.length;W<_t;W++){let Bt=E[W],{object:yt,geometry:Et,group:Ft}=Bt,$t=Bt.material;$t.allowOverride===!0&&H!==null&&($t=H),yt.layers.test(K.layers)&&Ep(yt,F,K,Et,$t,Ft)}}function Ep(E,F,K,H,W,_t){U!==null&&W.isNodeMaterial&&U.setObject(E,W),E.onBeforeRender(P,F,K,H,W,_t),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(P,F,K,H,E,_t),W.transparent===!0&&W.side===Dn&&W.forceSinglePass===!1?(W.side=xn,W.needsUpdate=!0,P.renderBufferDirect(K,F,H,W,E,_t),W.side=_s,W.needsUpdate=!0,P.renderBufferDirect(K,F,H,W,E,_t),W.side=Dn):P.renderBufferDirect(K,F,H,W,E,_t),E.onAfterRender(P,F,K,H,W,_t)}function Tp(E){let F=0;for(let K of E)K.texture!==null&&F++;return F}function La(E,F,K){F.isScene!==!0&&(F=Kn);let H=Wt.get(E),W=S.state.lights,_t=S.state.shadowsArray,Bt=W.state.version,yt=st.getParameters(E,W.state,_t,F,K,S.state.lightProbeGridArray),Et=st.getProgramCacheKey(yt),Ft=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=C.get(E.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Be),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let de=Ft.get(Et);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===Bt)return Bp(E,yt),de}else yt.uniforms=st.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,K,yt),E.onBeforeCompile(yt,P),de=st.acquireProgram(yt,Et),Ft.set(Et,de),H.uniforms=yt.uniforms;let Pt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=et.uniform),Bp(E,yt),H.needsLights=Fv(E),H.lightsStateVersion=Bt,H.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Tp(S.state.lightProbeGridArray),H.currentProgram=de,H.uniformsList=null,de}function Iv(E,F,K,H,W){let _t=Wt.get(E),Bt=_t.currentProgram.id+","+H+","+W,yt=_t.programVariants.get(Bt);return yt===void 0?(yt=La(E,F,K),_t.programVariants.set(Bt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=W),yt}function Cp(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Bp(E,F){let K=Wt.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Dv(E,F,K,H,W){F.isScene!==!0&&(F=Kn),jt.resetTextureUnits();let _t=F.fog,Bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,yt=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ae.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=C.get(H.envMap||Bt,Et),$t=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!K.morphAttributes.position,pe=!!K.morphAttributes.normal,cn=!!K.morphAttributes.color,ze=bs;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ze=P.toneMapping);let De=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Zn=De!==void 0?De.length:0,Rt=Wt.get(H),li=S.state.lights;if(Je===!0&&(Jn===!0||E!==it)){let Qe=E===it&&H.id===Y;et.setState(H,E,Qe)}let _e=!1,Ur=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==li.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Ft||H.fog===!0&&Rt.fog!==_t||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==$t||Rt.vertexTangents!==de||Rt.morphTargets!==Pt||Rt.morphNormals!==pe||Rt.morphColors!==cn||Rt.morphTargetsCount!==Zn||Rt.numLightProbeGrids!==Tp(S.state.lightProbeGridArray)?_e=!0:(Rt.outputColorSpace!==yt||Rt.toneMapping!==ze)&&(Ur=!0):(_e=!0,Rt.__version=H.version);let jn=Rt.currentProgram;(_e===!0||Ur===!0)&&(jn=Ur===!0?Iv(H,F,W,yt,ze):La(H,F,W),U&&H.isNodeMaterial&&U.onUpdateProgram(H,jn,Rt));let pc=!1,cr=!1,Nr=!1,ve=jn.getUniforms(),Un=Rt.uniforms;if(xt.useProgram(jn.program)&&(pc=!0,cr=!0,Nr=!0),H.id!==Y&&(Y=H.id,cr=!0),pc||it!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",E.projectionMatrix),ve.setValue(z,"viewMatrix",E.matrixWorldInverse);let Bn=ve.map.cameraPosition;Bn!==void 0&&Bn.setValue(z,Bi.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,cr=!0,Nr=!0)}if(Rt.needsLights&&(li.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",li.state.sunShadowMap,jt),li.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",li.state.directionalShadowMap,jt),li.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",li.state.spotShadowMap,jt),li.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",li.state.pointShadowMap,jt)),W.isSkinnedMesh){ve.setOptional(z,W,"bindMatrix"),ve.setOptional(z,W,"bindMatrixInverse");let Qe=W.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ve.setValue(z,"boneTexture",Qe.boneTexture,jt))}W.isBatchedMesh&&(ve.setOptional(z,W,"batchingTexture"),ve.setValue(z,"batchingTexture",W._matricesTexture,jt),ve.setOptional(z,W,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",W._indirectTexture,jt),ve.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",W._colorsTexture,jt));let ts=K.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&nt.update(W,K,jn),(cr||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,ve.setValue(z,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Un.envMapIntensity.value=F.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=kb()),cr){if(ve.setValue(z,"toneMappingExposure",P.toneMappingExposure),Rt.needsLights&&Lv(Un,Nr),_t&&H.fog===!0&&pt.refreshFogUniforms(Un,_t),pt.refreshMaterialUniforms(Un,H,At,Ct,S.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Qe=y,Bn=0;for(let Fs of S.state.lightProbeGridArray)Fs.texture!==null&&(Qe.textures[Bn]=Fs.texture,Qe.min[Bn]=Fs.boundingBox.min,Qe.max[Bn]=Fs.boundingBox.max,Qe.resolution[Bn]=Fs.resolution,Bn++);for(let Fs in Qe)Qe[Fs].length=Bn;Un.probesSH.value=Qe.textures,Un.probesMin.value=Qe.min,Un.probesMax.value=Qe.max,Un.probesResolution.value=Qe.resolution}ra.upload(z,Cp(Rt),Un,jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ra.upload(z,Cp(Rt),Un,jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(z,"center",W.center),ve.setValue(z,"modelViewMatrix",W.modelViewMatrix),ve.setValue(z,"normalMatrix",W.normalMatrix),ve.setValue(z,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Qe=H.uniformsGroups;for(let Bn=0,Fs=Qe.length;Bn<Fs;Bn++){let Rp=Qe[Bn];Ut.update(Rp,jn),Ut.bind(Rp,jn)}}return jn}function Lv(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Fv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,F,K){let H=Wt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=F,Wt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let K=Wt.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){$=E,X=F,Q=K;let H=null,W=!1,_t=!1;if(E){let yt=Wt.get(E);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(z.FRAMEBUFFER,yt.__webglFramebuffer),k.copy(E.viewport),tt.copy(E.scissor),ut=E.scissorTest,xt.viewport(k),xt.scissor(tt),xt.setScissorTest(ut),Y=-1;return}else if(yt.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(yt.__hasExternalTextures)jt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(yt.__boundDepthTexture!==$t){if($t!==null&&Wt.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);let Ft=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?H=Ft[F][K]:H=Ft[F],W=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?H=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[K]:H=Ft,k.copy(E.viewport),tt.copy(E.scissor),ut=E.scissorTest}else k.copy(Qt).multiplyScalar(At).floor(),tt.copy(me).multiplyScalar(At).floor(),ut=Ce;if(K!==0&&(H=O),xt.bindFramebuffer(z.FRAMEBUFFER,H)&&xt.drawBuffers(E,H),xt.viewport(k),xt.scissor(tt),xt.setScissorTest(ut),W){let yt=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,K)}else if(_t){let yt=F;for(let Et=0;Et<E.textures.length;Et++){let Ft=Wt.get(E.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,Ft.__webglTexture,K,yt)}}else if(E!==null&&K!==0){let yt=Wt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,K)}Y=-1};function Pp(E){let F=Wt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Se.textureFormatReadable(E.format),F.__typeReadable=Se.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,H,W,_t,Bt,yt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Et=Et[Bt],Array.isArray(Et)&&(Et=Et[0])),Et){xt.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Ft=E.textures[yt],$t=Ft.format,de=Ft.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Pt=Pp(Ft);if(Pt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&K>=0&&K<=E.height-W&&z.readPixels(F,K,H,W,ft.convert($t),ft.convert(de),_t)}finally{let Ft=$!==null?Wt.get($).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,H,W,_t,Bt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Et=Et[Bt],Array.isArray(Et)&&(Et=Et[0])),Et)if(F>=0&&F<=E.width-H&&K>=0&&K<=E.height-W){xt.bindFramebuffer(z.FRAMEBUFFER,Et);let Ft=E.textures[yt],$t=Ft.format,de=Ft.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+yt);let Pt=Pp(Ft);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(F,K,H,W,ft.convert($t),ft.convert(de),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let cn=$!==null?Wt.get($).__webglFramebuffer:null;xt.bindFramebuffer(z.FRAMEBUFFER,cn);let ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await f0(z,ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pe),z.deleteSync(ze),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){let H=Math.pow(2,-K),W=Math.floor(E.image.width*H),_t=Math.floor(E.image.height*H),Bt=F!==null?F.x:0,yt=F!==null?F.y:0;jt.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Bt,yt,W,_t),xt.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,H=null,W=0,_t=0){let Bt,yt,Et,Ft,$t,de,Pt,pe,cn,ze=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(K!==null)Bt=K.max.x-K.min.x,yt=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,$t=K.min.y,de=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-W);Bt=Math.floor(ze.width*ve),yt=Math.floor(ze.height*ve),E.isDataArrayTexture?Et=ze.depth:E.isData3DTexture?Et=Math.floor(ze.depth*ve):Et=1,Ft=0,$t=0,de=0}H!==null?(Pt=H.x,pe=H.y,cn=H.z):(Pt=0,pe=0,cn=0);let De=ft.convert(F.format),Zn=ft.convert(F.type),Rt;F.isData3DTexture?(jt.setTexture3D(F,0),Rt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(jt.setTexture2DArray(F,0),Rt=z.TEXTURE_2D_ARRAY):(jt.setTexture2D(F,0),Rt=z.TEXTURE_2D),xt.activeTexture(z.TEXTURE0),xt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),xt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let li=xt.getParameter(z.UNPACK_ROW_LENGTH),_e=xt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ur=xt.getParameter(z.UNPACK_SKIP_PIXELS),jn=xt.getParameter(z.UNPACK_SKIP_ROWS),pc=xt.getParameter(z.UNPACK_SKIP_IMAGES);xt.pixelStorei(z.UNPACK_ROW_LENGTH,ze.width),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze.height),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),xt.pixelStorei(z.UNPACK_SKIP_ROWS,$t),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let cr=E.isDataArrayTexture||E.isData3DTexture,Nr=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ve=Wt.get(E),Un=Wt.get(F),ts=Wt.get(ve.__renderTarget),Qe=Wt.get(Un.__renderTarget);xt.bindFramebuffer(z.READ_FRAMEBUFFER,ts.__webglFramebuffer),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Bn=0;Bn<Et;Bn++)cr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,W,de+Bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(F).__webglTexture,_t,cn+Bn)),z.blitFramebuffer(Ft,$t,Ft+Bt,$t+yt,Pt,pe,Pt+Bt,pe+yt,z.DEPTH_BUFFER_BIT,z.NEAREST);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Wt.has(E)){let ve=Wt.get(E),Un=Wt.get(F);xt.bindFramebuffer(z.READ_FRAMEBUFFER,R),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let ts=0;ts<Et;ts++)cr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,W,de+ts):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,W),Nr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Un.__webglTexture,_t,cn+ts):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Un.__webglTexture,_t),W!==0?z.blitFramebuffer(Ft,$t,Ft+Bt,$t+yt,Pt,pe,Pt+Bt,pe+yt,z.COLOR_BUFFER_BIT,z.NEAREST):Nr?z.copyTexSubImage3D(Rt,_t,Pt,pe,cn+ts,Ft,$t,Bt,yt):z.copyTexSubImage2D(Rt,_t,Pt,pe,Ft,$t,Bt,yt);xt.bindFramebuffer(z.READ_FRAMEBUFFER,null),xt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Nr?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Rt,_t,Pt,pe,cn,Bt,yt,Et,De,Zn,ze.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,_t,Pt,pe,cn,Bt,yt,Et,De,ze.data):z.texSubImage3D(Rt,_t,Pt,pe,cn,Bt,yt,Et,De,Zn,ze):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Pt,pe,Bt,yt,De,Zn,ze.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Pt,pe,ze.width,ze.height,De,ze.data):z.texSubImage2D(z.TEXTURE_2D,_t,Pt,pe,Bt,yt,De,Zn,ze);xt.pixelStorei(z.UNPACK_ROW_LENGTH,li),xt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e),xt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ur),xt.pixelStorei(z.UNPACK_SKIP_ROWS,jn),xt.pixelStorei(z.UNPACK_SKIP_IMAGES,pc),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),xt.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){X=0,Q=0,$=null,xt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var On={names:["hips","spine","chest","neck","head","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","toeL","thighR","shinR","footR","toeR","clavL","fore2L","index1L","index2L","index3L","middle1L","middle2L","middle3L","ring1L","ring2L","ring3L","pinky1L","pinky2L","pinky3L","thumb1L","thumb2L","thumb3L","clavR","fore2R","index1R","index2R","index3R","middle1R","middle2R","middle3R","ring1R","ring2R","ring3R","pinky1R","pinky2R","pinky3R","thumb1R","thumb2R","thumb3R","beltL1","beltL2","beltL3","beltR1","beltR2","beltR3","bandL1","bandL2","bandL3","bandR1","bandR2","bandR3"],kinds:{M:{eye:[.0308,1.3825,.0897],r:.0137,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}},F:{eye:[.0319,1.3782,.097],r:.0153,bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[-0,1.22,.00485],head:[-0,1.2798,.0323],armL:[.126,1.16,-.01],foreL:[.25563,.97487,-.01],handL:[.37608,.80285,-.01],armR:[-.126,1.16,-.01],foreR:[-.25563,.97487,-.01],handR:[-.37608,.80285,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.31826,.88542,-.01],index1L:[.41947,.73775,.02381],index2L:[.43568,.71459,.02522],index3L:[.44955,.69479,.02643],middle1L:[.42035,.73997,98e-5],middle2L:[.43901,.71334,.00131],middle3L:[.45401,.6919,.00157],ring1L:[.41724,.74372,-.02098],ring2L:[.43515,.71813,-.02192],ring3L:[.44928,.69796,-.02266],pinky1L:[.41072,.75011,-.03916],pinky2L:[.42645,.72766,-.04163],pinky3L:[.44003,.70826,-.04376],thumb1L:[.36709,.80004,.0167],thumb2L:[.36952,.77074,.02928],thumb3L:[.37197,.74156,.04169],clavR:[-.024,1.16,0],fore2R:[-.31826,.88542,-.01],index1R:[-.41947,.73775,.02381],index2R:[-.43568,.71459,.02522],index3R:[-.44955,.69479,.02643],middle1R:[-.42035,.73997,98e-5],middle2R:[-.43901,.71334,.00131],middle3R:[-.45401,.6919,.00157],ring1R:[-.41724,.74372,-.02098],ring2R:[-.43515,.71813,-.02192],ring3R:[-.44928,.69796,-.02266],pinky1R:[-.41072,.75011,-.03916],pinky2R:[-.42645,.72766,-.04163],pinky3R:[-.44003,.70826,-.04376],thumb1R:[-.36709,.80004,.0167],thumb2R:[-.36952,.77074,.02928],thumb3R:[-.37197,.74156,.04169],beltL1:[-0,1.2798,.0323],beltL2:[-0,1.2798,.0323],beltL3:[-0,1.2798,.0323],beltR1:[-0,1.2798,.0323],beltR2:[-0,1.2798,.0323],beltR3:[-0,1.2798,.0323],bandL1:[-0,1.2798,.0323],bandL2:[-0,1.2798,.0323],bandL3:[-0,1.2798,.0323],bandR1:[-0,1.2798,.0323],bandR2:[-0,1.2798,.0323],bandR3:[-0,1.2798,.0323]}},C:{bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.225,-.008],head:[0,1.3,0],armL:[.146,1.172,-.006],foreL:[.28079,.9795,-.006],handL:[.40411,.80338,-.006],armR:[-.146,1.172,-.006],foreR:[-.28079,.9795,-.006],handR:[-.40411,.80338,-.006],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.40411,.80338,-.006],fore2L:[.40411,.80338,-.006],index1L:[.40411,.80338,-.006],index2L:[.40411,.80338,-.006],index3L:[.40411,.80338,-.006],middle1L:[.40411,.80338,-.006],middle2L:[.40411,.80338,-.006],middle3L:[.40411,.80338,-.006],ring1L:[.40411,.80338,-.006],ring2L:[.40411,.80338,-.006],ring3L:[.40411,.80338,-.006],pinky1L:[.40411,.80338,-.006],pinky2L:[.40411,.80338,-.006],pinky3L:[.40411,.80338,-.006],thumb1L:[.40411,.80338,-.006],thumb2L:[.40411,.80338,-.006],thumb3L:[.40411,.80338,-.006],clavR:[-.40411,.80338,-.006],fore2R:[-.40411,.80338,-.006],index1R:[-.40411,.80338,-.006],index2R:[-.40411,.80338,-.006],index3R:[-.40411,.80338,-.006],middle1R:[-.40411,.80338,-.006],middle2R:[-.40411,.80338,-.006],middle3R:[-.40411,.80338,-.006],ring1R:[-.40411,.80338,-.006],ring2R:[-.40411,.80338,-.006],ring3R:[-.40411,.80338,-.006],pinky1R:[-.40411,.80338,-.006],pinky2R:[-.40411,.80338,-.006],pinky3R:[-.40411,.80338,-.006],thumb1R:[-.40411,.80338,-.006],thumb2R:[-.40411,.80338,-.006],thumb3R:[-.40411,.80338,-.006],beltL1:[0,1.3,0],beltL2:[0,1.3,0],beltL3:[0,1.3,0],beltR1:[0,1.3,0],beltR2:[0,1.3,0],beltR3:[0,1.3,0],bandL1:[0,1.3,0],bandL2:[0,1.3,0],bandL3:[0,1.3,0],bandR1:[0,1.3,0],bandR2:[0,1.3,0],bandR3:[0,1.3,0]}}},meshes:{kitM:{n:13574,t:27072,pos:0,nrm:81444,za:135740,si:162888,sw:217184,idx:271480},skinM:{n:5085,t:8423,pos:480096,nrm:510608,za:530948,si:541120,sw:561460,idx:581800,uv:632340},eyesM:{n:556,t:768,pos:691532,nrm:694868,za:697092,si:698204,sw:700428,idx:702652,uv:707260},browsM:{n:646,t:984,pos:711620,nrm:715496,za:718080,si:719372,sw:721956,idx:724540,uv:730444},hairM_parted:{n:757,t:1301,pos:736052,nrm:740596,za:743624,si:745140,sw:748168,idx:751196,uv:759004},bandM_parted:{n:280,t:480,pos:772308,nrm:773988,za:775108,si:775668,sw:776788,idx:777908},hairM_buzz:{n:466,t:830,pos:780788,nrm:783584,za:785448,si:786380,sw:788244,idx:790108,uv:795088},bandM_buzz:{n:280,t:480,pos:804448,nrm:806128,za:807248,si:807808,sw:808928,idx:810048},hairM_long:{n:3080,t:2906,pos:812928,nrm:831408,za:843728,si:849888,sw:862208,idx:874528,uv:891964},bandM_long:{n:280,t:480,pos:915676,nrm:917356,za:918476,si:919036,sw:920156,idx:921276},hairM_knot:{n:3153,t:2952,pos:924156,nrm:943076,za:955688,si:961996,sw:974608,idx:987220,uv:1004932},bandM_knot:{n:280,t:480,pos:1028796,nrm:1030476,za:1031596,si:1032156,sw:1033276,idx:1034396},hairM_spikes:{n:1218,t:2330,pos:1037276,nrm:1044584,za:1049456,si:1051892,sw:1056764,idx:1061636,uv:1075616},bandM_spikes:{n:280,t:480,pos:1091948,nrm:1093628,za:1094748,si:1095308,sw:1096428,idx:1097548},hairM_curls:{n:2200,t:4430,pos:1100428,nrm:1113628,za:1122428,si:1126828,sw:1135628,idx:1144428,uv:1171008},bandM_curls:{n:280,t:480,pos:1191324,nrm:1193004,za:1194124,si:1194684,sw:1195804,idx:1196924},beardM:{n:596,t:1034,pos:1199804,nrm:1203380,za:1205764,si:1206956,sw:1209340,idx:1211724,uv:1217928},lowM:{n:1528,t:2599,pos:1224252,nrm:1233420,za:1239532,si:1242588,sw:1248700,idx:1254812},tinyM:{n:584,t:900,pos:1270408,nrm:1273912,za:1276248,si:1277416,sw:1279752,idx:1282088},kitF:{n:13574,t:27072,pos:1287488,nrm:1368932,za:1423228,si:1450376,sw:1504672,idx:1558968},skinF:{n:5073,t:8447,pos:1767720,nrm:1798160,za:1818452,si:1828600,sw:1848892,idx:1869184,uv:1919868},eyesF:{n:556,t:768,pos:1978884,nrm:1982220,za:1984444,si:1985556,sw:1987780,idx:1990004,uv:1994612},browsF:{n:912,t:1480,pos:1998944,nrm:2004416,za:2008064,si:2009888,sw:2013536,idx:2017184,uv:2026064},hairF_buns:{n:3502,t:3284,pos:2032684,nrm:2053696,za:2067704,si:2074708,sw:2088716,idx:2102724,uv:2122428},bandF_buns:{n:280,t:480,pos:2147708,nrm:2149388,za:2150508,si:2151068,sw:2152188,idx:2153308},hairF_long:{n:3080,t:2906,pos:2156188,nrm:2174668,za:2186988,si:2193148,sw:2205468,idx:2217788,uv:2235224},bandF_long:{n:280,t:480,pos:2258940,nrm:2260620,za:2261740,si:2262300,sw:2263420,idx:2264540},hairF_buzz:{n:466,t:830,pos:2267420,nrm:2270216,za:2272080,si:2273012,sw:2274876,idx:2276740,uv:2281720},bandF_buzz:{n:280,t:480,pos:2291080,nrm:2292760,za:2293880,si:2294440,sw:2295560,idx:2296680},hairF_parted:{n:757,t:1301,pos:2299560,nrm:2304104,za:2307132,si:2308648,sw:2311676,idx:2314704,uv:2322512},bandF_parted:{n:280,t:480,pos:2335844,nrm:2337524,za:2338644,si:2339204,sw:2340324,idx:2341444},hairF_knot:{n:3153,t:2952,pos:2344324,nrm:2363244,za:2375856,si:2382164,sw:2394776,idx:2407388,uv:2425100},bandF_knot:{n:280,t:480,pos:2448964,nrm:2450644,za:2451764,si:2452324,sw:2453444,idx:2454564},hairF_spikes:{n:1218,t:2330,pos:2457444,nrm:2464752,za:2469624,si:2472060,sw:2476932,idx:2481804,uv:2495784},bandF_spikes:{n:280,t:480,pos:2512120,nrm:2513800,za:2514920,si:2515480,sw:2516600,idx:2517720},hairF_curls:{n:2221,t:4430,pos:2520600,nrm:2533928,za:2542812,si:2547256,sw:2556140,idx:2565024,uv:2591604},bandF_curls:{n:280,t:480,pos:2611988,nrm:2613668,za:2614788,si:2615348,sw:2616468,idx:2617588},lowF:{n:1524,t:2599,pos:2620468,nrm:2629612,za:2635708,si:2638756,sw:2644852,idx:2650948},tinyF:{n:578,t:900,pos:2666544,nrm:2670012,za:2672324,si:2673480,sw:2675792,idx:2678104},crowd:{n:322,t:617,pos:2915640,nrm:2917572,za:2918860,si:2919504,sw:2920792,idx:2922080}},tex:{skinM:[2683504,26438],skinF:[2709944,25190],nrmM:[2735136,50494],nrmF:[2785632,37482],eye:[2823116,2374],hair1:[2825492,10012],hn1:[2835504,29722],hair2:[2865228,12256],hn2:[2877484,38154]},lod:{kitM:{mid:[433912,6110],far:[470572,1587]},skinM:{mid:[652680,5183],far:[683780,1292]},eyesM:{mid:[709484,296],far:[711260,60]},browsM:{mid:[733028,414],far:[735512,90]},hairM_parted:{mid:[762032,1301],far:[769840,411]},hairM_buzz:{mid:[796952,830],far:[801932,419]},hairM_long:{mid:[904284,1493],far:[913244,405]},hairM_knot:{mid:[1017544,1465],far:[1026336,410]},hairM_spikes:{mid:[1080488,1490],far:[1089428,420]},hairM_curls:{mid:[1179808,1500],far:[1188808,419]},beardM:{mid:[1220312,499],far:[1223308,157]},kitF:{mid:[1721400,6122],far:[1758132,1598]},skinF:{mid:[1940160,5176],far:[1971216,1278]},eyesF:{mid:[1996836,292],far:[1998588,59]},browsF:{mid:[2029712,407],far:[2032156,88]},hairF_buns:{mid:[2136436,1463],far:[2145216,415]},hairF_long:{mid:[2247544,1493],far:[2256504,406]},hairF_buzz:{mid:[2283584,830],far:[2288564,419]},hairF_parted:{mid:[2325540,1301],far:[2333348,416]},hairF_knot:{mid:[2437712,1463],far:[2446492,412]},hairF_spikes:{mid:[2500656,1493],far:[2509616,417]},hairF_curls:{mid:[2600488,1497],far:[2609472,419]}},bones:{hips:[0,.8,0],spine:[0,.92,0],chest:[0,1.05,0],neck:[0,1.22,-.00821],head:[0,1.29237,.01369],armL:[.164,1.168,-.01],foreL:[.29592,.9796,-.01],handL:[.41752,.80593,-.01],armR:[-.164,1.168,-.01],foreR:[-.29592,.9796,-.01],handR:[-.41752,.80593,-.01],thighL:[.082,.775,0],shinL:[.085,.425,.004],footL:[.086,.085,-.012],toeL:[.092,.03,.085],thighR:[-.082,.775,0],shinR:[-.085,.425,.004],footR:[-.086,.085,-.012],toeR:[-.092,.03,.085],clavL:[.024,1.16,0],fore2L:[.35915,.88929,-.01],index1L:[.47561,.71955,.02456],index2L:[.49208,.69603,.02599],index3L:[.50617,.6759,.02722],middle1L:[.47613,.72247,.00208],middle2L:[.4951,.69538,.00241],middle3L:[.51033,.67364,.00267],ring1L:[.47268,.72691,-.02208],ring2L:[.49088,.70093,-.02303],ring3L:[.50518,.6805,-.02378],pinky1L:[.46583,.73402,-.04157],pinky2L:[.48176,.71127,-.04407],pinky3L:[.49557,.69155,-.04624],thumb1L:[.41663,.76719,.02582],thumb2L:[.41993,.735,.03871],thumb3L:[.4229,.70609,.05028],clavR:[-.024,1.16,0],fore2R:[-.35915,.88929,-.01],index1R:[-.47561,.71955,.02456],index2R:[-.49208,.69603,.02599],index3R:[-.50617,.6759,.02722],middle1R:[-.47613,.72247,.00208],middle2R:[-.4951,.69538,.00241],middle3R:[-.51033,.67364,.00267],ring1R:[-.47268,.72691,-.02208],ring2R:[-.49088,.70093,-.02303],ring3R:[-.50518,.6805,-.02378],pinky1R:[-.46583,.73402,-.04157],pinky2R:[-.48176,.71127,-.04407],pinky3R:[-.49557,.69155,-.04624],thumb1R:[-.41663,.76719,.02582],thumb2R:[-.41993,.735,.03871],thumb3R:[-.4229,.70609,.05028],beltL1:[0,1.29237,.01369],beltL2:[0,1.29237,.01369],beltL3:[0,1.29237,.01369],beltR1:[0,1.29237,.01369],beltR2:[0,1.29237,.01369],beltR3:[0,1.29237,.01369],bandL1:[0,1.29237,.01369],bandL2:[0,1.29237,.01369],bandL3:[0,1.29237,.01369],bandR1:[0,1.29237,.01369],bandR2:[0,1.29237,.01369],bandR3:[0,1.29237,.01369]}};var Ge=D,Li=nn,Gb=Vi,_={px:0,py:1,pz:2,pyaw:3,ppitch:4,proll:5,cyaw:6,cpitch:7,croll:8,hyaw:9,hpitch:10,L:11,R:18,AL:25,AR:29,ry:33,rroll:34,rpitch:35,hold:36,hx:37,hy:38,hz:39,spread:40,N:41},Ve=.085,cd=On.names,Hb=["index","middle","ring","pinky"],bn=i=>cd.indexOf(i),Bh=new Ge(1,0,0),Z0=new Ge(0,1,0),nr=new Ge(0,0,1),ls=35*Math.PI/180,ua={};for(let i in On.kinds){let t=cd.map(e=>new Ge(...On.kinds[i].bones[e]));ua[i]={rest:t,LEN:{th:t[bn("thighL")].distanceTo(t[bn("shinL")]),sh:t[bn("shinL")].distanceTo(t[bn("footL")]),ua:t[bn("armL")].distanceTo(t[bn("foreL")]),fa:t[bn("foreL")].distanceTo(t[bn("handL")])}}}var Wl=i=>ua[i],$s=new Ge,Vl=new Ge,Vb=new Ge,Mh=new Ge,sd=new Ge,rn=new Li,ii=new Li,Aa=new Li,Sh=new Gb,j0=new Ht;function Eh(i,t,e){Mh.copy(t).negate(),sd.crossVectors(Mh,e).normalize();let n=Vb.crossVectors(sd,Mh).normalize();return j0.makeBasis(sd,Mh,n),i.setFromRotationMatrix(j0)}var We=()=>{let i=new Float32Array(_.N);return i[_.L]=.095,i[_.R]=-.095,i[_.L+1]=i[_.R+1]=Ve,i};function Ph(i="M"){return cd.map((t,e)=>{let n=new Jo;return n.name=t,n.position.copy(ua[i].rest[e]),n})}var tg=(i="M")=>ua[i].rest.map(t=>new Ht().makeTranslation(-t.x,-t.y,-t.z)),Ql=new Li,tr=new Li,rd=new Li,od=new Li,la=new Ge,Th=new Ge,Sr=new Ge,Ch=new Li,qi=new Ge,er=new Ge;function Rh(i,t,e="M"){let{rest:n,LEN:s}=ua[e];Ql.setFromEuler(Sh.set(t[_.ppitch],t[_.pyaw],t[_.proll],"YXZ")),tr.setFromEuler(Sh.set(t[_.cpitch],t[_.cyaw],t[_.croll],"YXZ")),rd.slerpQuaternions(Ql,tr,.5);let r=i[0];r.position.copy(n[0]).add($s.set(t[_.px],t[_.py],t[_.pz])),r.quaternion.copy(Ql);let o=i[1];o.position.copy(n[1]).sub(n[0]).applyQuaternion(Ql).add(r.position),o.quaternion.copy(rd);let a=i[2];a.position.copy(n[2]).sub(n[1]).applyQuaternion(rd).add(o.position),a.quaternion.copy(tr),od.setFromEuler(Sh.set(t[_.hpitch],t[_.hyaw],0,"YXZ"));let l=i[3];l.position.copy(n[3]).sub(n[2]).applyQuaternion(tr).add(a.position),l.quaternion.slerpQuaternions(tr,od,.45);let c=i[4];c.position.copy(n[4]).sub(n[3]).applyQuaternion(l.quaternion).add(l.position),c.quaternion.copy(od);for(let A=0;A<2;A++){let f=A?-1:1,u=A?_.R:_.L,h=A?"R":"L",d=A?ha.R:ha.L;la.copy(n[d]).sub(n[0]).applyQuaternion(Ql).add(r.position),Sr.set(t[u],t[u+1],t[u+2]),qi.subVectors(Sr,la);let g=qi.length(),m=(s.th+s.sh)*.9995;g>m&&(qi.multiplyScalar(m/g),Sr.copy(la).add(qi),g=m),qi.divideScalar(g);let p=f*t[u+6];er.set(Math.sin(p),0,Math.cos(p)).applyQuaternion(rn.setFromAxisAngle(Z0,t[_.pyaw]*.6)),er.addScaledVector(qi,-er.dot(qi)),er.lengthSq()<.02&&er.set(0,qi.z>0?1:-1,0).addScaledVector(qi,-qi.y*(qi.z>0?1:-1)),er.normalize();let w=(s.th*s.th+g*g-s.sh*s.sh)/(2*g),v=Math.sqrt(Math.max(0,s.th*s.th-w*w));Th.copy(la).addScaledVector(qi,w).addScaledVector(er,v);let y=i[d],M=i[d+1],S=i[d+2],x=i[d+3];y.position.copy(la),Eh(y.quaternion,$s.subVectors(Th,la).normalize(),er),M.position.copy(Th),Eh(M.quaternion,$s.subVectors(Sr,Th).normalize(),er),Ch.setFromEuler(Sh.set(t[u+3],f*t[u+4],f*t[u+5],"YXZ")),S.position.copy(Sr),S.quaternion.copy(Ch),x.position.copy(n[d+3]).sub(n[d+2]).applyQuaternion(Ch).add(Sr);let T=Sr.y<.24&&t[u+3]>0?Math.min(t[u+3],.75)*vh.smoothstep(.26-Sr.y,0,.08):0;x.quaternion.copy(Ch).multiply(rn.setFromAxisAngle(Bh,-T));let L=A?_.AR:_.AL,P=A?ha.AR:ha.AL,B=i[P],U=i[P+1],O=i[P+2],R=hd[h],G=i[R.clav],X=eg[h],Q=Math.max(0,Math.max(t[L+1],Math.abs(t[L]))-1.1);if(G.position.copy(n[R.clav]).sub(n[2]).applyQuaternion(tr).add(a.position),G.quaternion.copy(tr).multiply(rn.setFromAxisAngle(nr,f*Math.min(.32,Q*.24))),B.position.copy(n[P]).sub(n[R.clav]).applyQuaternion(G.quaternion).add(G.position),ii.setFromAxisAngle(nr,f*t[L+1]).multiply(rn.setFromAxisAngle(Bh,-t[L])).multiply(rn.setFromAxisAngle(Z0,-f*t[L+2])),Aa.copy(tr).multiply(ii),B.quaternion.copy(Aa).multiply(X),$s.set(0,-s.ua,0).applyQuaternion(Aa).add(B.position),U.position.copy($s),ii.copy(Aa).multiply(rn.setFromAxisAngle(Bh,-t[L+3])),U.quaternion.copy(ii).multiply(X),O.position.set(0,-s.fa,0).applyQuaternion(ii).add(U.position),O.quaternion.copy(U.quaternion),t[_.hold]>.001){let $=t[_.hold];Vl.set(t[_.hx]+f*t[_.spread],t[_.hy],t[_.hz]).sub(B.position);let Y=Vl.length(),it=(s.ua+s.fa)*.995;Y>it&&(Vl.multiplyScalar(it/Y),Y=it);let k=Vl.clone().divideScalar(Y),tt=new Ge(f*.75,-.55,-.35).applyQuaternion(tr);tt.addScaledVector(k,-tt.dot(k)).normalize();let ut=(s.ua**2+Y*Y-s.fa**2)/(2*Y),q=Math.sqrt(Math.max(0,s.ua**2-ut*ut)),at=B.position.clone().addScaledVector(k,ut).addScaledVector(tt,q),dt=B.position.clone().add(Vl),Ct=tt.clone().negate(),At=Eh(new Li,at.clone().sub(B.position).normalize(),Ct).multiply(rn.setFromAxisAngle(nr,-f*ls)),Kt=Eh(new Li,dt.clone().sub(at).normalize(),Ct).multiply(rn.setFromAxisAngle(nr,-f*ls));B.quaternion.slerp(At,$),$s.set(f*Math.sin(ls),-Math.cos(ls),0).applyQuaternion(B.quaternion),U.position.copy(B.position).addScaledVector($s,s.ua),U.quaternion.slerp(Kt,$),$s.set(f*Math.sin(ls),-Math.cos(ls),0).applyQuaternion(U.quaternion),O.position.copy(U.position).addScaledVector($s,s.fa),O.quaternion.copy(U.quaternion)}}Ad(i,e,t[_.hold])}function Ad(i,t="M",e=0){let{rest:n}=ua[t];for(let s=0;s<2;s++){let r=s?-1:1,o=s?"R":"L",a=s?ha.AR:ha.AL,l=i[a+1],c=i[a+2],A=hd[o];rn.copy(l.quaternion).invert().multiply(c.quaternion);let f=ad[o],u=rn.x*f.x+rn.y*f.y+rn.z*f.z;ii.set(f.x*u,f.y*u,f.z*u,rn.w),ii.lengthSq()<1e-6?ii.identity():ii.normalize(),ii.w<0&&ii.set(-ii.x,-ii.y,-ii.z,-ii.w),Aa.identity().slerp(ii,.62),i[A.fore2].position.copy(n[A.fore2]).sub(n[a+1]).applyQuaternion(l.quaternion).add(l.position),i[A.fore2].quaternion.copy(l.quaternion).multiply(Aa);let h=c.scale.x,d=$0.a*(1-e)+.12*e,g=$0.b*(1-e)+.16*e,m=.3,p=Math.min(1,Math.max(0,(d+g-.5)/2.4)),w=(v,y,M,S)=>{v.position.copy(n[y]).sub(n[S]).applyQuaternion(M.quaternion).multiplyScalar(h).add(M.position),v.scale.setScalar(h)};for(let v=0;v<4;v++){let y=A.f[v],M=i[y],S=i[y+1],x=i[y+2];w(M,y,c,a+2),M.quaternion.copy(c.quaternion).multiply(rn.setFromAxisAngle(nr,-r*(d*(1+.05*v)))).multiply(rn.setFromAxisAngle(Bh,(v-1.5)*.03*p)),w(S,y+1,M,y),S.quaternion.copy(M.quaternion).multiply(rn.setFromAxisAngle(nr,-r*g*1.08)),w(x,y+2,S,y+1),x.quaternion.copy(S.quaternion).multiply(rn.setFromAxisAngle(nr,-r*g*.78))}{let v=A.thumb,y=i[v],M=i[v+1],S=i[v+2],x=Math.max(0,m-.25);w(y,v,c,a+2),y.quaternion.copy(c.quaternion).multiply(rn.setFromAxisAngle(ad[o],r*ca.a*x)).multiply(rn.setFromAxisAngle(nr,r*(ca.b+(ca.f-ca.b)*p))),w(M,v+1,y,v),M.quaternion.copy(y.quaternion).multiply(rn.setFromAxisAngle(ld[o],r*(ca.c*x+.62*p))),w(S,v+2,M,v+1),S.quaternion.copy(M.quaternion).multiply(rn.setFromAxisAngle(ld[o],r*(ca.e*x*.5+.55*p)))}}}var WE=new Ge,XE=new Ge,YE=new Ge,qE=new Ge,JE=new Ge,KE=new Ge,ZE=new Ge,jE=new Ge,$E=new Li,tT=new Li,hd={},eg={},ad={},ld={};for(let i of"LR"){let t=i==="L"?1:-1;hd[i]={clav:bn("clav"+i),fore2:bn("fore2"+i),f:Hb.map(e=>bn(e+"1"+i)),thumb:bn("thumb1"+i)},eg[i]=new Li().setFromAxisAngle(nr,-t*ls),ld[i]=new Ge(t*Math.cos(ls),Math.sin(ls),0),ad[i]=new Ge(t*Math.sin(ls),-Math.cos(ls),0)}var $0={a:.62,b:.72},ca={a:.8,b:.55,f:.34,c:.55,d:.2,e:.9},ha={L:bn("thighL"),R:bn("thighR"),AL:bn("armL"),AR:bn("armR")},ng=bn("head"),eT=bn("handL"),nT=bn("handR");var Es={},og={},eo={},ig=Promise.resolve(),ud=i=>On.names.indexOf(i);function ag(i){for(let[t,e]of Object.entries(On.meshes)){let n=new ke,s=new Int16Array(i,e.pos,e.n*3),r=new Float32Array(e.n*3);for(let a=0;a<r.length;a++)r[a]=s[a]/2e4;n.setAttribute("position",new xe(r,3)),n.setAttribute("normal",new gr(new Qr(new Int8Array(i,e.nrm,e.n*4),4),3,0,!0)),n.setAttribute("za",new xe(new Uint8Array(i,e.za,e.n*2),2)),n.setAttribute("skinIndex",new xe(new Uint8Array(i,e.si,e.n*4),4)),n.setAttribute("skinWeight",new xe(new Uint8Array(i,e.sw,e.n*4),4,!0)),e.uv!==void 0&&n.setAttribute("uv",new xe(new Uint16Array(i,e.uv,e.n*2),2,!0)),n.setIndex(new xe(new Uint16Array(i,e.idx,e.t*3),1)),n.boundingSphere=new Qi(new D(0,.8,0),2.2),Es[t]=n;let o=On.lod[t];if(o)for(let a in o)og[t+a]=new xe(new Uint16Array(i,o[a][0],o[a][1]*3),1)}return ig=Promise.all(Object.entries(On.tex).map(([t,[e,n]])=>{let s=eo[t]=new kn,r=new Image;return s.flipY=!1,s.anisotropy=4,s.wrapS=s.wrapT=Vs,/^(nrm|hn)/.test(t)||(s.colorSpace=Rn),s.minFilter=os,new Promise(o=>{r.onload=()=>{s.image=r,s.needsUpdate=!0,o()},r.onerror=()=>o(),r.src=URL.createObjectURL(new Blob([new Uint8Array(i,e,n)],{type:"image/webp"}))})})),ig}var Qb=(i,t,e)=>{let n=og[t+e];if(!n)return i;let s="_"+e;if(i[s])return i[s];let r=new ke;for(let o in i.attributes)r.setAttribute(o,i.attributes[o]);return r.setIndex(n),r.boundingSphere=i.boundingSphere,i[s]=r};var lg=i=>Es[i],{exp:Wb,abs:dd,atan2:Xb,cos:Yb,sin:qb,max:cg,min:Jb,hypot:Yl}=Math,hi=(i,t,e)=>(e=Jb(1,cg(0,(e-i)/(t-i))),e*e*(3-2*e)),Fi=(i,t)=>Wb(-i*i/(t*t)),fd={},Ag={M:{my:-.0735,mx:.0215,ny:-.04},F:{my:-.069,mx:.0195,ny:-.037}};function Kb(i,t,e,n){let s=On.kinds[i],[r,o,a]=s.eye,l=Ag[i],c=e[n],A=e[n+1],f=e[n+2],u=dd(c),h=c<0?-1:1,d=hi(-.03,.03,f-a+.06),g=c,m=A,p=f,w=hi(o-.16,o-.1,A);if(t.jaw){let v=w*hi(o-.02,o-.075,A)*hi(o-.135,o-.1,A);g+=h*v*t.jaw*.01*hi(0,.03,u)}if(t.wide&&(g+=c*w*t.wide*.07),t.chin){let v=Fi(A-(o-.112),.026)*Fi(c,.034)*hi(a-.06,a-.01,f);m-=v*t.chin*.008,p+=v*t.chin*.004}if(t.nose){let v=Fi(A-(o+l.ny),.018)*Fi(c,.02)*hi(a+.004,a+.018,f);g+=c*v*t.nose*.38,p+=v*t.nose*.004}if(t.tip){let v=Fi(A-(o+l.ny+.004),.012)*Fi(c,.013)*hi(a+.01,a+.024,f);m+=v*t.tip*.005}if(t.lips){let v=A-(o+l.my),y=Fi(v,.012)*Fi(c,.026)*hi(a-.01,a+.005,f);p+=y*t.lips*.004,m+=v*y*t.lips*.35}if(t.cheek){let v=Fi(A-(o-.03),.026)*Fi(u-.045,.022)*hi(a-.05,a-.01,f);g+=h*v*t.cheek*.005,p+=v*t.cheek*.004}if(t.eye){let v=u-r,y=A-o,M=Yl(v,y),S=Fi(M,.026)*hi(a-.03,a,f);g+=h*v*S*t.eye*.26,m+=y*S*t.eye*.3}e[n]=g,e[n+1]=m,e[n+2]=p}function Ih(i,t,e){let n=i+JSON.stringify(e||0);if(fd[n])return fd[n];let s=Es[i].clone(),r=s.attributes.position=new xe(new Float32Array(Es[i].attributes.position.array),3),o=r.array,a=r.count;if(e)for(let l=0;l<a;l++)Kb(t,e,o,l*3);if(i.startsWith("skin")||i.startsWith("brows")){let l=On.kinds[t],[c,A,f]=l.eye,u=l.r,h=Ag[t],d=new Float32Array(a*3),g=new Float32Array(a*3),m=.5,p=-.42;for(let w=0;w<a;w++){let v=w*3,y=o[v],M=o[v+1],S=o[v+2];if(M<A-.13||i[0]==="b"&&M>A+(t==="M"?.011:.0175))continue;let x=y<0?-1:1,T=dd(y),L=(T-c)/u,P=M-A,B=S-f,U=Yl(P,B),O=Yl(T-c,P,B)/u;if(O<1.7&&B>-.2*u&&dd(L)<1.25){let X=Xb(P,B),Q=cg(0,1-L*L*.62),$=m*Q+.02,Y=X>p*Q-.02?1-hi($+.05,$+.62,X):0,it=X>$-.4?1:0,k=X-Y*it*($-p*Q)*hi(1.7,1.25,O);Y*it>0&&(d[v+1]=U*qb(k)-P,d[v+2]=U*Yb(k)-B+Y*.0012)}let R=Fi(Yl(T-h.mx-.003,(M-A-h.my)*1.1),.017)*hi(f-.035,f-.005,S);g[v]=x*R*.0062,g[v+1]=R*.0075,g[v+2]=-R*.0028;let G=Fi(Yl(T-.04,M-A+.04),.022)*hi(f-.05,f-.01,S);g[v+1]+=G*.003,g[v+2]+=G*.0022}s.setAttribute("dB",new xe(d,3)),s.setAttribute("dS",new xe(g,3))}return fd[n]=s}var sg="varying vec3 vRest; varying vec3 vRestN; varying vec2 vZA;",Zb="float aoV=vZA.y; reflectedLight.indirectDiffuse*=aoV; reflectedLight.indirectSpecular*=aoV*aoV; reflectedLight.directDiffuse*=mix(1.,aoV,.55); float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.)*saturate(normal.y*.5+.6); reflectedLight.indirectSpecular+=rimC*rim*rimP*aoV*(.30+.70*diffuseColor.rgb);";function Xl(i,t,e,n,s,r){let o=new ws({roughness:.6,metalness:0,envMapIntensity:.85,...e});return o.userData.u=i,o.onBeforeCompile=a=>{Object.assign(a.uniforms,i),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 za; ${sg} uniform float blink,smile,brow; uniform float eyeY; ${t==="skin"||t==="brow"?"attribute vec3 dB,dS;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest=position;vRestN=normal;vZA=vec2(za.x,za.y/255.);if(za.x>3.5&&za.x<4.5)transformed.y=min(transformed.y,.090);${n}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${sg} uniform float eyeY; uniform vec3 cSkin,cA,cB,cShorts,cSock,cBoot,cSole,cBand,cHair,cIris,cGlove,rimC,arm0,hand0; uniform float rimP,glow,gloved,sleeves,bootK,armX,cuff; uniform vec2 look; uniform sampler2D kit; float gRough;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}`).replace("#include <map_fragment>",e.map?t==="eye"?"vec4 tx0=texture2D(map,vMapUv-vec2(look.x,-look.y)*7.);":"vec4 tx0=texture2D(map,vMapUv);":"").replace("#include <color_fragment>",s).replace("#include <roughnessmap_fragment>","float roughnessFactor=gRough;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Zb).replace("#include <opaque_fragment>",`outgoingLight+=glow*diffuseColor.rgb;
#include <opaque_fragment>
 gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(2.5));`)},o.customProgramCacheKey=()=>"hero-"+t+(e.map?1:0),o}var jb=`gRough=.52; vec3 k0=tx0.rgb/.337; diffuseColor.rgb=cSkin*mix(vec3(dot(k0,vec3(.3,.5,.2))),k0,.75); float ax=abs(vRest.x);
 if(ax>armX-.02&&vRest.y<1.2){ float al=dot(vec3(ax,vRest.y,vRest.z)-hand0,vec3(.5736,-.8192,0.)); if(sleeves>.5&&al<-.012){diffuseColor.rgb=al>-.035?cB:cA;gRough=.74;}
  if(gloved>.5&&al>-.030){ vec3 c=mix(cGlove,cB,smoothstep(.0,.0015,.007-abs(al+.012))); c=mix(c,cA,smoothstep(.001,.0,length(vec2(al-.052,vRest.z-hand0.z))-.016)); diffuseColor.rgb=c; gRough=.62; } }`,$b=`#define sst smoothstep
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
 if(!gl_FrontFacing) c*=.6; diffuseColor.rgb=c;`,tM="gRough=.46; vec3 g=tx0.rgb/.216; diffuseColor.rgb=cHair*mix(vec3(1.),g,.9)+cHair*.12;",eM="gRough=.6; vec3 g=tx0.rgb/.216; float up=smoothstep(eyeY+.0165,eyeY+.0185,vRest.y); diffuseColor.rgb=mix(vec3(.018,.012,.011),cHair*mix(vec3(1.),g,.9)*.8+cHair*.05,up);",nM="gRough=.12; vec3 e=tx0.rgb; float s0=max(e.r,max(e.g,e.b))-min(e.r,min(e.g,e.b)); float l0=dot(e,vec3(.3,.5,.2)); float ir=(1.-smoothstep(.12,.24,l0)); vec3 col=cIris*(l0*13.+.10); vec3 pu=vec3(.012); diffuseColor.rgb=mix(e*vec3(1.75,2.05,2.1),mix(pu,col,smoothstep(.010,.035,s0)),ir);";function iM(i){let e=i.tex||1,n=document.createElement("canvas");n.width=512*2*e,n.height=512*e;let s=n.getContext("2d");s.scale(e,e);for(let o=0;o<2;o++){if(s.save(),s.beginPath(),s.rect(o*512,0,512,512),s.clip(),s.translate(o*512,0),s.fillStyle=i.a,s.fillRect(0,0,512,512),s.fillStyle=i.b,i.style==="stripes")for(let A=-2;A<=2;A++)s.fillRect(512/2+A*84-20,0,40,512);if(i.style==="hoops")for(let A=0;A<5;A++)s.fillRect(0,70+A*104,512,46);if(i.style==="sash"&&(s.save(),s.translate(512/2,512/2),s.rotate(o?.72:-.72),s.fillRect(-512,-42,512*2,84),s.restore()),i.style==="half"&&s.fillRect(o?0:512/2,0,512/2,512),i.style==="chev"&&(s.lineWidth=40,s.strokeStyle=i.b,s.beginPath(),s.moveTo(60,130),s.lineTo(512/2,250),s.lineTo(452,130),s.stroke()),i.style==="bolt"){s.globalAlpha=.9,s.beginPath();for(let[A,f]of[[330,0],[180,250],[260,250],[190,512],[380,200],[290,200],[400,0]])s.lineTo(o?512-A:A,f);s.fill(),s.globalAlpha=1}if(i.style==="fade"){let A=s.createLinearGradient(0,150,0,512);A.addColorStop(0,i.a),A.addColorStop(1,i.b),s.fillStyle=A,s.fillRect(0,0,512,512)}let a=String(i.number),l=i.ink||"#fff",c=i.outline||"rgba(0,0,0,.55)";s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",o?(s.font="400 232px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=20,s.strokeStyle=c,s.strokeText(a,512/2,262),s.fillStyle=l,s.fillText(a,512/2,262),i.name&&(s.font="400 48px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=9,s.strokeText(i.name.toUpperCase().slice(0,9),512/2,112),s.fillText(i.name.toUpperCase().slice(0,9),512/2,112))):(s.font="400 84px Lilita One, Lilita, Arial Black, sans-serif",s.lineWidth=12,s.strokeStyle=c,s.strokeText(a,512/2,235),s.fillStyle=l,s.fillText(a,512/2,235),s.save(),s.translate(338,150),s.fillStyle=l,s.beginPath(),s.moveTo(-24,-26),s.lineTo(24,-26),s.lineTo(24,6),s.quadraticCurveTo(20,26,0,34),s.quadraticCurveTo(-20,26,-24,6),s.fill(),s.fillStyle=i.a,s.font="400 38px Lilita One, Lilita, Arial Black",s.fillText("K",0,2),s.restore()),s.restore()}let r=new Ws(n);return r.colorSpace=Rn,r.anisotropy=4,r.addEventListener("dispose",()=>{n.width=n.height=1}),r}var rg={kian:{jaw:-.3,eye:.3,chin:-.2},mika:{wide:.3,eye:.1,nose:-.2,chin:-.4},kofi:{nose:.7,lips:.7,jaw:.3,eye:.2},max:{jaw:.9,wide:.4,chin:.5,nose:.4},zuri:{eye:.6,lips:.7,nose:.5,cheek:.3},ruby:{eye:.5,nose:-.4,tip:.7,cheek:.5},lina:{eye:.4,wide:.2,nose:-.2,lips:.2}},sM=i=>{let t=7;for(let e of String(i))t=(t*31+e.charCodeAt(0))%9973;return t};function rM(i){if(i.kind)return i;let t=i.girl?"F":"M",e=sM((i.name||"")+(i.head||"")+i.skin+i.hairColor+(i.name?"":i.number||"")),n={},[s,r]=(i.head||(t==="F"?["zuri","ruby","lina"]:["kian","mika","kofi","max"])[e%(t==="F"?3:4)]).split("+"),o=rg[s]||{};if(r){let[A,f]=r.split("*"),u=rg[A]||{},h=+f||.5;for(let d of new Set([...Object.keys(o),...Object.keys(u)]))n[d]=(o[d]||0)*(1-h)+(u[d]||0)*h}else n={...o};let a=i.hair==="none"?"none":t==="F"?{short:"parted",side:"long",mop:"long",tail:"knot",puffs:"buns",curly:"curls",flat:"buzz"}[i.hair]||"long":{short:i.head==="kian"&&/e3ae85/i.test(i.skin)?"spikes":["parted","buzz","parted","curls","spikes","long"][e%6],side:"parted",mop:["long","curls"][e%2],tail:"knot",puffs:"curls",curly:"curls",flat:"buzz"}[i.hair]||"parted",l=new It(i.skin||"#d69c7c"),c=Math.max(l.r,l.g,l.b);return c>.56&&l.multiplyScalar(.56/c+(1-.56/c)*.25),{...i,skin:l,kind:t,hair:a,face:Object.keys(n).length?n:null,beard:i.beard??(t==="M"&&!!i.name&&!i.hero&&e%7===3),headS:1.08}}var oM={parted:1,buzz:1,spikes:1,curls:1,long:2,buns:2,knot:2},fa=class{constructor(t){this.look=t;let e=rM(t),n=this.kind=e.kind,s=Wl(n),r=(p,w)=>({value:new It(p||w)}),o=e.hair,a=e.face,l=this.u={cSkin:r(e.skin,"#d69c7c"),cA:r(e.a,"#ffffff"),cB:r(e.b,"#dddddd"),cShorts:r(e.shorts,"#ffffff"),cSock:r(e.socks,"#ffffff"),cBoot:r(e.boots,"#f4f7fb"),cSole:r(e.sole,"#f4f7fb"),cBand:r(e.band,"#ffffff"),cHair:r(e.hairColor,"#2a1a12"),cIris:r(e.iris,"#5b3a1e"),cGlove:r(e.gloves,"#ffffff"),gloved:{value:e.gloves?1:0},sleeves:{value:e.sleeves?1:0},bootK:{value:e.bootKind??-1},armX:{value:s.rest[ud("armL")].x},cuff:{value:n==="M"?.118:.103},arm0:{value:s.rest[ud("armL")]},hand0:{value:s.rest[ud("handL")]},eyeY:{value:On.kinds[n].eye[1]-(n==="M"?.0065:0)},rimC:r("#9cc8ff"),rimP:{value:.55},glow:{value:0},kit:{value:iM(e)},blink:{value:0},smile:{value:.15},brow:{value:0},look:{value:new bt}};this.bones=Ph(n),this.group=new gi,this.tilt=new gi,this.group.add(this.tilt),this.skel=new hl(this.bones,tg(n));for(let p of this.bones)this.tilt.add(p);let c=Xl(l,"skin",{map:eo["skin"+n],normalMap:eo["nrm"+n],normalScale:new bt(.9,.9)},"transformed+=dB*blink+dS*smile;",jb),A=Xl(l,"cloth",{},"",$b),f=p=>Xl(l,"hair",{map:eo["hair"+p],normalMap:eo["hn"+p],side:p===2?Dn:_s},"",tM),u=Xl(l,"brow",{map:eo.hair1},"transformed+=dB*blink;transformed.y+=brow*.006*(1.-smoothstep(.0,.05,abs(position.x)))-brow*.002+smile*.0012*step(eyeY+.017,position.y);",eM),h=Xl(l,"eye",{map:eo.eye},"",nM);this.mats=[c,A,u,h],this.parts=[];let d=(p,w,v,y)=>{let M=new Al(w,v);return M.bind(this.skel,new Ht),M.frustumCulled=!1,M.castShadow=!!y,M.receiveShadow=!y,this.tilt.add(M),y||this.parts.push([M,w,p]),M};if(this.body=d("skin"+n,Ih("skin"+n,n,a),c),this.eyes=d("eyes"+n,Ih("eyes"+n,n,a),h),this.brows=d("brows"+n,Ih("brows"+n,n,a),u),d("kit"+n,Es["kit"+n],A),o!=="none"){let p=f(oM[o]),w=`hair${n}_${o}`;this.mats.push(p),this.hair=d(w,Es[w],p)}if(e.beard){let p=f(1);this.mats.push(p),d("beardM",Ih("beardM",n,a),p)}e.band&&d("",Es[`band${n}_${o}`]||Es[`band${n}_buzz`],A);let g=new un({colorWrite:!1,depthWrite:!1});this.shadow=d("",Es["low"+n],g,!0),this.mats.push(g),this.mat=c;let m=c.dispose.bind(c);c.dispose=()=>{m();for(let p of this.mats)p!==c&&p.dispose()},this.headS=e.headS||1,this.pose=We(),this.group.scale.setScalar(e.scale||1),this.nextBlink=1+Math.random()*3,this.lv=2}detail(t){let e=t===0?0:t?2:1;if(e===this.lv)return;this.lv=e;let n=["far","mid",""][e];for(let[s,r,o]of this.parts)s.geometry=n&&o?Qb(r,o,n):r;this.brows.visible=e>0,this.shadow.geometry=Es[(e?"low":"tiny")+this.kind]}set(t,e,n,s){this.pose=t,this.group.position.set(e,0,n),this.group.rotation.y=s,this.tilt.position.y=t[_.ry],this.tilt.rotation.set(t[_.rpitch],0,t[_.rroll]),this.bones[7].scale.setScalar(1),this.bones[10].scale.setScalar(1),Rh(this.bones,t,this.kind),this.bones[ng].scale.setScalar(this.headS)}face(t,e){this.nextBlink-=e;let n=this.u;this.nextBlink<0&&(n.blink.value=Math.sin(Math.min(1,-this.nextBlink/.16)*Math.PI),this.nextBlink<-.16&&(this.nextBlink=1.5+Math.random()*4,n.blink.value=0))}};var pa={};Ip(pa,{CONTACT:()=>Ji,DIVE_AT:()=>wd,KICKLEN:()=>no,angle:()=>Ke,cheer:()=>Cd,dive:()=>_d,holdBall:()=>bd,idle:()=>fn,key:()=>we,lerpPose:()=>Ts,mix:()=>rt,poke:()=>ql,run:()=>xd,sat:()=>Ln,slide:()=>Sd,ss:()=>Dt,stepover:()=>Td,strideRate:()=>yd,strike:()=>lM,stumble:()=>Ed,throwBall:()=>Md});var{sin:wi,cos:md,abs:gd,min:vd,max:Dh,PI:zi,exp:lT,sign:cT,hypot:AT,atan2:hT}=Math,da=zi*2,Ln=i=>vd(1,Dh(0,i)),Dt=(i,t,e)=>(e=Ln((e-i)/(t-i)),e*e*(3-2*e)),rt=(i,t,e)=>i+(t-i)*e,pd=zi/180,Ke=(i,t)=>{let e=(t-i)%da;return e>zi&&(e-=da),e<-zi&&(e+=da),e},Ts=(i,t,e,n)=>{for(let s=0;s<_.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};function we(i,t){if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let[s,r]=i[n],[o,a]=i[n+1],l=o-s,c=(t-s)/l,A=n?(a-i[n-1][1])/(o-i[n-1][0])*l:0,f=n<e-2?(i[n+2][1]-r)/(i[n+2][0]-s)*l:0;return r+c*(A+c*(-3*r+3*a-2*A-f+c*(2*r-2*a+A+f)))}function fn(i,t,e=0,n=0){let s=wi(t*2.1+e*3);i.set(We());let r=.03+n*.05;i[_.py]=-.035-n*.13+s*.004,i[_.px]=wi(t*.9+e)*.012,i[_.cpitch]=.05+n*.42+s*.012,i[_.ppitch]=n*.22,i[_.hpitch]=-n*.05,i[_.pz]=-n*.05;for(let[o,a]of[[_.L,1],[_.R,-1]])i[o]=a*(.105+r),i[o+1]=Ve,i[o+2]=a*.03,i[o+4]=.22,i[o+6]=.2;for(let o of[_.AL,_.AR])i[o]=.12+n*.55+s*.02,i[o+1]=.16+n*.42,i[o+3]=.35+n*.55,i[o+2]=.3;return i}var hg=[0,0],cs={y:0,d:0,t:0};function aM(i,t,e,n,s){if(i<t){let r=i/t;cs.d=rt(e,-e,r);let o=Dt(.62,1,r);cs.y=Ve+o*(.055+.045*s),cs.t=o*(.75+.25*s)-Dt(.22,0,r)*(.28-.1*s)}else{let r=(i-t)/(1-t),o=r*r*(3-2*r)*.75+r*.25;cs.d=rt(-e,e*(1+.12*s*(1-r)),o);let a=wi(zi*vd(1,r*1.18))*(1-r*.35);cs.y=Ve+.1*(1-Dt(0,.25,r))*1+n*a,cs.t=rt(1,-.28,Dt(.1,.75,r))+s*.55*a*(1-r)}}function xd(i,t,e,n,s,r={}){let o=Dt(1.2,5.2,t),a=.42+.17*t,l=rt(.6,.36,Dt(.5,5,t)),c=a*l,A=rt(.07,.36,o);i.set(We());let f=md(da*2*s),u=r.low||0,h=0;for(let[g,m]of[[_.L,1],[_.R,-1]]){let p=(s+h++*.5)%1;aM(p,l,c,A,o);let w=rt(.095,.052,o)+gd(e)*.05;i[g]=m*w+e*cs.d,i[g+2]=n*cs.d+.02*o,i[g+1]=cs.y,i[g+3]=cs.t*n,i[g+4]=.1,i[g+6]=.06,hg[h-1]=cs.d/c}let d=hg[0];i[_.py]=-.04-.035*o+.024*o*-f*-1+.008*f-u*.08,i[_.pz]=-.02*o,i[_.pyaw]=-d*.17*o*n,i[_.ppitch]=.1*o,i[_.proll]=.05*o*wi(da*s+.6),i[_.cpitch]=rt(.05,.27,o)*Dh(.25,n)+u*.25,i[_.cyaw]=d*.24*(.3+.7*o)*n,i[_.croll]=-i[_.proll]*.7,i[_.hpitch]=.02,i[_.hyaw]=0;for(let[g,m]of[[_.AL,-1],[_.AR,1]]){let p=m*d;i[g]=.12*o+p*rt(.28,.92,o),i[g+1]=rt(.14,.2,o)+(p<0?.1*o:0),i[g+3]=rt(.35,1.55,o)+(p>0?.25*o:-.15*o),i[g+2]=.35*o+(p>0?.35*o:0)}return i}var yd=i=>i/(2*(.42+.17*i)),Ji={laces:.24,curl:.25,pass:.16,chip:.2,volley:.24},no={laces:.78,curl:.8,pass:.46,chip:.6,volley:.8};function lM(i,t,e){let n=Ji[t.style],s=t.foot,r=s>0?_.L:_.R,o=s>0?_.R:_.L,a=s>0?_.AR:_.AL,l=s>0?_.AL:_.AR,c=e/n,A=t.pow??.8,f=wi(t.dir),u=md(t.dir),h=u,d=-f,g=(G,X)=>[t.bx+f*G+h*X,t.bz+u*G+d*X],m=t.style,p=m==="curl"?1:m==="pass"?1.25:0,w=g(-.03,-s*.21);i[o]=w[0],i[o+2]=w[1]-(t.slip||0),i[o+1]=Ve+.05*(1-Dt(.1,.5,c))+(c>1.5?.05*Dt(1.5,2,c)*A:0),i[o+3]=-.18*(1-Dt(.2,.55,c))+.5*Dt(1.35,2,c)*A,i[o+4]=-s*-t.dir*1+0,i[o+6]=.1;let v,y,M,S,x,T=0;m==="pass"?(v=we([[0,-.18],[.55,-.42],[1,-.1],[1.5,.24],[2.2,.34],[2.9,.05]],c),y=we([[0,s*.06],[1,0],[2.9,s*.1]],c),M=we([[0,Ve],[.55,.2],[1,.125],[1.5,.17],[2.2,.24],[2.9,Ve]],c),S=-.12,x=Dt(.2,.8,c)*(1-Dt(1.8,2.8,c))*78*pd):m==="curl"?(v=we([[0,-.2],[.55,-.62],[.82,-.38],[1,-.11],[1.35,.3],[1.9,.5],[2.6,.38],[3.2,.05]],c),y=we([[0,s*.08],[.55,s*.24],[1,s*.015],[1.35,-s*.16],[1.9,-s*.34],[2.6,-s*.22],[3.2,s*.1]],c),M=we([[0,Ve],[.55,.4],[.82,.24],[1,.135],[1.35,.33],[1.9,.62],[2.6,.35],[3.2,Ve]],c),S=we([[0,0],[.55,.7],[1,.12],[1.9,-.1],[3.2,0]],c),x=Dt(.3,.9,c)*(1-Dt(1.3,2.4,c))*52*pd,T=-.18*Dt(.6,1,c)*(1-Dt(1.3,2,c))):m==="chip"?(v=we([[0,-.2],[.55,-.5],[1,-.1],[1.35,.1],[1.9,.16],[2.8,.05]],c),y=0,M=we([[0,Ve],[.55,.32],[1,.1],[1.35,.26],[1.9,.34],[2.8,Ve]],c),S=we([[0,0],[.55,.6],[1,.05],[1.35,-.55],[2.8,0]],c),x=.12):(v=we([[0,-.2],[.5,-.66],[.8,-.44],[1,-.115],[1.3,.36],[1.75,.62],[2.5,.42],[3.1,.05]],c),y=we([[0,s*.08],[.5,s*.16],[1,s*.01],[1.75,-s*.14],[3.1,s*.1]],c),M=we([[0,Ve],[.5,.5],[.8,.3],[1,.165],[1.3,.4],[1.75,.74+.12*A],[2.5,.38],[3.1,Ve]],c),S=we([[0,0],[.5,1.25],[.85,1.05],[1,.88],[1.3,.8],[1.75,.35],[3.1,0]],c),x=Dt(.4,.9,c)*(1-Dt(1.2,2,c))*.24);let L=g(v,y);i[r]=L[0],i[r+2]=L[1],i[r+1]=Dh(Ve*.8,M),i[r+3]=S,i[r+4]=x+s*t.dir,i[r+5]=T,i[r+6]=x*.62+.12*Dt(.2,.6,c)*(1-Dt(.9,1.2,c));let P=m==="pass"?.45:m==="chip"?.6:1,B=we([[0,0],[.5,-.62],[1,.08],[1.6,.55],[3,0]],c)*P;i[_.pyaw]=t.dir*.8-s*-1*B*-1,i[_.cyaw]=t.dir*.7+s*we([[0,0],[.5,.42],[1,-.05],[1.6,-.42],[3,0]],c)*P*1;let U=w[0]*.62,O=w[1]*.55;i[_.px]=rt(i[_.px],U,Dt(0,.6,c)*(1-Dt(2,3,c))),i[_.pz]=rt(i[_.pz],O-.13*Dt(.1,.6,c)*P+.12*Dt(1,1.7,c)*P,Dt(0,.6,c)*(1-Dt(2.2,3,c))),i[_.py]=-.075-.03*Dt(0,.7,c)*(1-Dt(1,1.6,c))+.03*Dt(1.1,1.8,c)*(1-Dt(2,2.8,c))*A,i[_.ppitch]=we([[0,.08],[.5,.16],[1,-.1],[1.7,-.26*P],[3,.03]],c),i[_.proll]=s*we([[0,0],[.6,.16],[1,.22],[1.8,.14],[3,0]],c)*P*(m==="curl"?1.35:1),i[_.cpitch]=we([[0,.12],[.5,.05],[1,.26],[1.7,.2],[3,.08]],c)*(t.h>.5?.4:1)-(t.h>.5?.1*Dt(.6,1.2,c):0),i[_.croll]=s*we([[0,0],[.6,.14],[1,.24],[1.8,.12],[3,0]],c)*P*(m==="curl"?1.5:1),i[_.hyaw]=t.dir*.5*Dt(1.2,1.9,c),i[_.hpitch]=.42*Dt(.1,.5,c)*(1-Dt(1.25,1.7,c));let R=P;return i[a]=we([[0,.2],[.5,.35],[1,.25],[1.7,.5],[3,.2]],c),i[a+1]=we([[0,.3],[.5,1.35],[1,1.05],[1.7,.45],[3,.2]],c)*R+(1-R)*.4,i[a+3]=we([[0,.6],[.5,.35],[1.7,1],[3,.5]],c),i[a+2]=0,i[l]=we([[0,.1],[.5,.55],[1,-.5],[1.7,-1],[3,.1]],c)*R,i[l+1]=we([[0,.2],[1,.6],[1.7,.8],[3,.2]],c)*R,i[l+3]=.55,i[l+2]=0,i}var wd=.34;function _d(i,t,e){let n=t.dir<0?-1:1,s=gd(t.dir),r=Dt(0,.16,e),o=Dt(.12,.36,e),a=Dt(.42,.66,e),l=Dt(1.25,1.8,e),c=s*(72+14*a)*pd*o*(1-l);fn(i,e,0,.9*(1-l));let A=t.high*.62*wi(zi*Ln((e-.12)/.62))*s+(1-s)*t.high*.35*wi(zi*Ln((e-.1)/.6)),f=s*(1-l);i[_.rroll]=-n*c,i[_.ry]=A+f*rt(0,.115,o)*1;let u=n>0?_.L:_.R,h=n>0?_.R:_.L;return i[_.py]=rt(i[_.py],-.05,o*f)-.08*r*(1-o),i[u+1]=rt(i[u+1],.16,o*f),i[u+2]=rt(i[u+2],-.18,o*f),i[u+3]=rt(0,.7,o*f),i[h+1]=rt(i[h+1],.34,o*f),i[h]=rt(i[h],n*-.12,o*f),i[h+2]=rt(i[h+2],.1,o*f),i[h+3]=rt(0,.5,o*f),i[_.cpitch]=rt(i[_.cpitch],.12,o),i[_.croll]=-n*.22*o*f,i[_.hpitch]=0,i[_.hold]=Dt(.06,.28,e)*(1-l),i[_.hx]=rt(0,n*.05,s*o),i[_.hy]=rt(.95+t.high*.75,1.72,s*o),i[_.hz]=rt(.36,.2,o),i[_.spread]=.1,i}function bd(i,t=1){return i[_.hold]=t,i[_.hx]=0,i[_.hy]=1.02,i[_.hz]=.27,i[_.spread]=.105,i[_.cpitch]=Dh(i[_.cpitch],.1),i}function Md(i,t){let e=t/.5;return fn(i,t),i[_.AR]=we([[0,.6],[.4,-2.2],[.55,-3],[.75,1.4],[1,.6]].map(n=>[n[0],n[1]]),e),i[_.AR]=we([[0,1.2],[.45,2.75],[.7,1.5],[1,.3]],e),i[_.AR+3]=we([[0,1],[.45,1.3],[.68,.1],[1,.4]],e),i[_.AR+1]=.25,i[_.AL]=we([[0,.8],[.4,1.3],[.8,-.3],[1,0]],e),i[_.cyaw]=we([[0,0],[.45,-.55],[.75,.5],[1,0]],e),i[_.cpitch]=we([[0,.05],[.45,-.12],[.75,.32],[1,.05]],e),i[_.L+2]=.18,i[_.R+2]=-.16,i}function Sd(i,t,e){let n=Dt(0,.16,e),s=Dt(.55,.95,e),r=n*(1-s),o=t.foot||1,a=o>0?_.L:_.R,l=o>0?_.R:_.L;return fn(i,e),i[_.py]=rt(i[_.py],-.6,r),i[_.pz]=-.28*r,i[_.ppitch]=-.85*r,i[_.cpitch]=rt(.05,-.52,r),i[_.hpitch]=.1,i[_.proll]=o*.25*r,i[a]=rt(i[a],o*.04,r),i[a+1]=rt(Ve,.13,r),i[a+2]=rt(0,.52,r),i[a+3]=rt(0,-.5,r),i[l]=rt(i[l],-o*.12,r),i[l+1]=rt(Ve,.1,r),i[l+2]=rt(0,.1,r),i[l+3]=rt(0,.5,r),i[l+6]=.9*r,i[_.AL]=rt(.1,-.7,r),i[_.AR]=rt(.1,-.7,r),i[_.AL+1]=i[_.AR+1]=rt(.2,.85,r),i[_.AL+3]=i[_.AR+3]=.35,i}function ql(i,t,e){let n=Dt(0,.1,e)*(1-Dt(.22,.42,e)),s=t.foot>0?_.L:_.R;return i[s]=rt(i[s],t.bx,n),i[s+2]=rt(i[s+2],vd(.55,t.bz),n),i[s+1]=rt(i[s+1],.12,n),i[s+3]=rt(i[s+3],-.1,n),i[_.py]-=.1*n,i[_.pz]+=.1*n,i[_.cpitch]+=.2*n,i[_.AL+1]+=.5*n,i[_.AR+1]+=.5*n,i}function Ed(i,t){let e=wi(zi*Ln(t/.75));return i[_.cpitch]+=.7*e,i[_.py]-=.1*e,i[_.AL]+=1.1*e,i[_.AR]+=.9*e,i[_.AL+1]+=.7*e,i[_.AR+1]+=.8*e,i[_.hpitch]+=.2*e,i}function Td(i,t,e){let n=Ln(t/.42),s=wi(zi*n),r=e>0?_.L:_.R,o=-zi*.75+n*da*.8;return i[r]=rt(i[r],e*(.02+.22*md(o+zi*.5)),s),i[r+2]=rt(i[r+2],.36+.17*wi(o+zi*.5),s),i[r+1]=rt(i[r+1],.27,s),i[r+3]=rt(i[r+3],.3,s),i[_.pyaw]+=-e*.35*s,i[_.cyaw]+=e*.45*s,i[_.croll]+=-e*.2*s,i[_.px]+=e*.06*s,i[_.py]-=.04*s,i[_.AL+1]+=.6*s,i[_.AR+1]+=.6*s,i}function Cd(i,t,e,n=0){let s=e+n*.17;if(t==="jump"){let r=s*1.25%1,o=wi(zi*Ln((r-.22)/.6));fn(i,e);let a=Dt(0,.18,r)*(1-Dt(.2,.3,r))+Dt(.82,.9,r)*(1-Dt(.92,1,r));i[_.ry]=.34*o,i[_.py]-=.13*a;for(let c of[_.L,_.R])i[c+3]=.8*o,i[c+1]=Ve+.05*o,i[c+2]=-.14*o;let l=Dt(.12,.3,r)*(1-Dt(.85,1,r));i[_.AL]=rt(1.2,2.9,l),i[_.AR]=rt(1.2,2.9,l),i[_.AL+1]=i[_.AR+1]=.32,i[_.AL+3]=i[_.AR+3]=rt(1.3,.35,l),i[_.hpitch]=-.25*o,i[_.cpitch]=-.1*o}else if(t==="slide"){let r=Dt(0,.3,e);fn(i,e),i[_.py]=rt(-.035,-.4,r),i[_.ppitch]=-.22*r,i[_.cpitch]=-.42*r,i[_.hpitch]=-.35*r;for(let[a,l]of[[_.L,1],[_.R,-1]])i[a]=l*rt(.1,.16,r),i[a+2]=rt(0,-.38,r),i[a+1]=rt(Ve,.07,r),i[a+3]=1.45*r,i[a+6]=.25;let o=wi(e*9)*.08;i[_.AL]=i[_.AR]=rt(.2,.55+o,r),i[_.AL+1]=i[_.AR+1]=rt(.2,1.75+o,r),i[_.AL+3]=i[_.AR+3]=rt(.4,.35,r)}else if(t==="pump"){fn(i,e);let r=gd(wi(s*5));i[_.py]-=.03*r,i[_.AR]=rt(1.9,2.6,r),i[_.AR+1]=.2,i[_.AR+3]=rt(1.7,1,r),i[_.AL]=.5,i[_.AL+3]=1.4,i[_.AL+1]=.3,i[_.cyaw]=-.25,i[_.hpitch]=-.15,i[_.croll]=.08*wi(s*5)}else t==="sad"&&(fn(i,e),i[_.cpitch]=.22,i[_.hpitch]=.55,i[_.AL]=i[_.AR]=.5,i[_.AL+1]=i[_.AR+1]=.62,i[_.AL+3]=i[_.AR+3]=1.75,i[_.AL+2]=i[_.AR+2]=.9);return i}var Mn=208;function ug(i,t){let e=new mr,n=new Nn(16,1,.1,20),s=new Map,r=[],o=document.createElement("canvas"),a=(o.width=o.height=Mn,o.getContext("2d")),l=new Ys("#fff3e0",3.3),c=new Ys("#9fdcff",2.2),A=We();l.position.set(1.6,2.8,4),c.position.set(-2.5,2.5,-2.5),e.add(l,c,new Xr("#ffffff","#8fa0d8",1.1));let f=h=>{let d=a.createRadialGradient(Mn/2,Mn*.42,8,Mn/2,Mn*.5,Mn*.78);d.addColorStop(0,"#ffffff"),d.addColorStop(.28,h[0]),d.addColorStop(1,h[1]),a.fillStyle=d,a.fillRect(0,0,Mn,Mn)};function u({look:h,full:d,bg:g}){e.environment=t();let m=new fa(h),p=i.getPixelRatio(),w=i.domElement;fn(A,.3,1,.1),d&&(A[_.AL+1]=A[_.AR+1]=.2),m.set(A,0,0,-.42),m.mat.userData.u.smile.value=.75,m.mat.userData.u.brow.value=.08,e.add(m.group),m.group.updateMatrixWorld(!0);let v=d?.93:1.36,y=d?1.16:.5;n.fov=2*Math.atan(y/2/5)*180/Math.PI,n.position.set(0,v+.12,5),n.lookAt(0,v,0),n.updateProjectionMatrix(),f(g||["#5b8cf0","#1b2f73"]);let M=i.getClearAlpha(),S=i.getClearColor(new It),x=i.shadowMap.enabled;return i.setRenderTarget(null),i.setViewport(0,0,Mn/p,Mn/p),i.setScissor(0,0,Mn/p,Mn/p),i.setScissorTest(!0),i.setClearColor(0,0),i.clear(),i.render(e,n),a.drawImage(w,0,w.height-Mn,Mn,Mn,0,0,Mn,Mn),i.setScissorTest(!1),i.setViewport(0,0,w.width/p,w.height/p),i.setClearColor(S,M),m.group.removeFromParent(),m.mat.userData.u.kit.value?.dispose(),m.mat.dispose(),m.skel.dispose(),o.toDataURL("image/webp",.86)}return{img(h,d,g={}){h=String(h).replace(/[^\w]/g,"_");let m=s.get(h);return!m&&!r.some(p=>p.key===h)&&r.push({key:h,look:d,...g}),`<img class="pic ${g.cls||""}" data-face="${h}" alt="" ${m?`src="${m}"`:""}>`},step(){let h=r.shift();if(!h||i.domElement.height<Mn||i.domElement.width<Mn)return;let d="";try{d=u(h)}catch(g){console.error(g)}s.set(h.key,d);for(let g of document.querySelectorAll(`img[data-face="${h.key}"]`))g.src=d}}}var{sin:Gn,cos:Ui,abs:ue,min:Le,max:Xt,hypot:Lt,atan2:Ki,PI:Jl,sign:on,sqrt:cM,exp:io}=Math,ot=8,N=14;var Jt=2.05,ne=2,Xe=4;var ct=.115,Sn=9.8,so=1.05,fg=.05,_i=1.15,pg=(i,t)=>{let e=Math.abs(t);return e<14?i:-Math.sign(t)*(e<112?Math.min(1.81,.45+(e-14)/33):Math.min(2.7,1.81+(e-112)/30))},ma=[{id:"rookies",name:"Park Rookies",stars:1,sp:.78,think:.85,tackle:.18,aim:.22,gk:.4,press:.5},{id:"alley",name:"Alley Cats",stars:2,sp:.85,think:.66,tackle:.28,aim:.34,gk:.55,press:.65},{id:"night",name:"Night Owls",stars:3,sp:.91,think:.54,tackle:.4,aim:.46,gk:.68,press:.8},{id:"volt",name:"Volt Squad",stars:4,sp:.96,think:.44,tackle:.52,aim:.58,gk:.8,press:.92},{id:"legends",name:"Street Legends",stars:5,sp:.99,think:.38,tackle:.56,aim:.64,gk:.86,press:1}],Kl=[{id:"easy",name:"Easy",sp:.92,think:1.35,tackle:.6,aim:.7,gk:.8,press:.8,cut:.25,mate:1.04},{id:"medium",name:"Medium",sp:1,think:1,tackle:1,aim:1,gk:1,press:1,cut:.5,mate:1},{id:"hard",name:"Hard",sp:1.07,think:.72,tackle:1.3,aim:1.25,gk:1.12,press:1.2,cut:.8,mate:.98}],dg={sp:.95,think:.4,tackle:.5,aim:.7,gk:.86,press:.6},AM=[[0,-3.2],[3.6,2.6],[-3.6,2.6]];var hM={shot:0,dribble:0,pass:0,speed:0},Lh=class{constructor(t,e=Math.random,n=1,s=null){this.rand=e;let r=this.pw={shot:0,dribble:0,pass:0,speed:0,...s},o=Xt(0,(r.shot+r.dribble+r.pass+r.speed)/4),a=Kl[n]||Kl[1],l={...t};this.level=n,l.sp*=a.sp*(1+.05*o),l.think*=a.think*(1-.12*o);for(let c of["tackle","aim","gk","press"])l[c]=Le(.97,l[c]*a[c]);l.cut=a.cut,this.ai=[{...dg,sp:dg.sp*a.mate,cut:.6},l],this.score=[0,0],this.clock=this.mins||120,this.golden=!1,this.events=[],this.t=0,this.stats={shots:0,passes:0,skills:0,steals:0},this.p=[];for(let c=0;c<2;c++)for(let A=0;A<Xe;A++)this.p.push({id:c*Xe+A,team:c,i:A,gk:A===Xe-1,x:0,z:0,vx:0,vz:0,yaw:c?Jl:0,ph:Math.random(),act:null,at:0,cool:0,think:e(),tx:0,tz:0,lean:0,near:0,v:0});this.ball={x:0,y:ct,z:0,vx:0,vy:0,vz:0,curl:0,owner:null,last:null,free:0,shot:null},this.ctl=1,this.kickoff(0)}say(t,e={}){this.events.push({type:t,...e})}kickoff(t){let e=t?-1:1;this.phase="ready",this.pt=0,this.kick=t;for(let r of this.p){let o=r.team?-1:1;r.vx=r.vz=0,r.act=null,r.cool=0,r.near=0,r.gk?(r.x=0,r.z=-o*(N-.8)):(r.x=o*AM[r.i][0]*(r.team===t?1:.55),r.z=r.i?-o*(r.team===t?.9:3.4):-o*(r.team===t?5:7)),r.yaw=r.team?Jl:0}let n=this.p[t*Xe+1];n.x=0,n.z=-e*.5;let s=this.ball;Object.assign(s,{mine:null,x:0,y:ct,z:0,vx:0,vy:0,vz:0,curl:0,owner:n,shot:null,free:0,last:n,target:null,mouth:!1}),this.ctl=t?this.nearest(0,0,0).id:1}nearest(t,e,n,s){let r=null,o=1e9;for(let a of this.p)if(a.team===t&&!a.gk&&a!==s){let l=Lt(a.x-e,a.z-n);l<o&&(o=l,r=a)}return r}fwd(t){return[Gn(t.yaw),Ui(t.yaw)]}might(t){return t.team?hM:t.pw||this.pw}mine(t){return t.team===0&&t.id===this.ctl}busy(t){return t.act&&["strike","slide","dive","stumble","throw","hold"].includes(t.act.type)}aimAt(t,e,n,s){let r=t.team?-N:N,o=e-t.x,a=r-t.z,l=Lt(o,a);return{style:n>1.15&&s<.55&&l>3.5?"chip":ue(e)>.75&&s<.86?"curl":"laces",d:l}}shoot(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;let{style:r,d:o}=this.aimAt(t,e,n,s),a=t.team?-N:N,l=Ki(e-t.x,a-t.z),c=on(e-t.x)*(t.team?-1:1)||1,A=r==="curl"?-c:(ue(Ke(t.yaw,l))>.5?-on(Ke(t.yaw,l)):-1)||-1,f=l-A*(r==="curl"?.3:.16);return t.act={type:"strike",style:r,foot:A,pow:s,t:0,shot:{tx:e,ty:n,yaw:l,style:r,pow:s},face:f,hit:!1,h:Ln(n/2),goal:a},this.stats.shots+=t.team?0:1,this.say("windup",{p:t.id}),!0}path(t,e,n,s,r=22){let{style:o}=this.aimAt(t,e,n,s),a=this.ball,l=t.team?-N:N,c=l-a.z,A=e-a.x,f=Lt(A,c),u=on(e-t.x)||1,h=this.might(t).shot,d=(1+.18*h)*(o==="chip"?rt(8.5,11,s):o==="curl"?rt(12,16.5,s):rt(14,22,s)),g=f/d,m=o==="curl"?u*rt(5,8.5,s)*(1+.35*h)*Le(1,f/7):0,p=[];for(let w=0;w<=r;w++){let v=g*w/r;p.push([a.x+(A/g-m*g/2)*v+m*v*v/2,Xt(ct*.7,ct+((n-ct)/g+Sn*g/2)*v-Sn*v*v/2),a.z+c/g*v])}return{style:o,pts:p,foot:o==="curl"?-u:0}}pick(t,e,n){let s=null,r=-1e9,o=Lt(e,n)>.25,a=o?Ki(e,n):t.yaw;for(let l of this.p)if(l.team===t.team&&l!==t&&!l.gk){let c=l.x-t.x,A=l.z-t.z,f=Lt(c,A),h=-ue(Ke(a,Ki(c,A)))*(o?3:1.8)-ue(f-6)*.05;for(let d of this.p)d.team!==t.team&&!d.gk&&this.lane(t,l,d)<.7&&(h-=.35);h>r&&(r=h,s=l)}return s}pass(t,e,n){if(this.ball.owner!==t||this.busy(t))return!1;let s=this.pick(t,e,n);return s?this.passTo(t,s):!1}meet(t,e,n,s){let r=n.x,o=n.z,a=9,l=.5;for(let c=0;c<4;c++){let A=Lt(r-t,o-e);if(s)l=Xt(.55,A/10.5),a=A/l;else{let u=rt(5.2,7,Ln(A/12));a=cM(u*u+4*A),l=(a-u)/2+.02}let f=Le(.7,l)*.75;r=Xt(-ot+.7,Le(ot-.7,n.x+n.vx*f)),o=Xt(-N+.9,Le(N-.9,n.z+n.vz*f))}return{x:r,z:o,v:a,T:l}}lane(t,e,n){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r||1,a=Ln(((n.x-t.x)*s+(n.z-t.z)*r)/o);return Lt(n.x-t.x-s*a,n.z-t.z-r*a)}passTo(t,e){let{x:n,z:s}=this.meet(t.x,t.z,e),r=Lt(n-t.x,s-t.z),o=Ki(n-t.x,s-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Le(a,this.lane(t,{x:n,z:s},A)));let l=Ke(t.yaw,o),c=l>0?-1:1;return t.act={type:"strike",style:"pass",foot:c,pow:.4,t:0,pass:{q:e,x:n,z:s,loft:a<.95&&r>3},face:o-c*.35,hit:!1,h:0},t.team||this.stats.passes++,!0}fool(t,e){t&&!t.gk&&this.rand()<e&&(t.cool=Xt(t.cool,.55+.35*e),t.slow=.45+.3*e)}trick(t){return t.trick||t.pw||{}}energy(t,e,n){t.en===void 0&&(t.en=1);let s=Xt(0,this.might(t).speed),r=Lt(t.mx||0,t.mz||0)>.3,o=e&&r&&!t.tired&&!this.busy(t)&&!(t.act&&t.act.type==="stumble");return t.sprint=o,o?(t.en-=n/(3.6+2.2*s),t.en<=0&&(t.en=0,t.tired=!0,t.sprint=!1)):(t.en=Le(1,t.en+n/(7-2.5*Le(1,s))),t.en>.28&&(t.tired=!1)),o?this.ball.owner===t?1.24:1.32:1}past(t,e,n,s){let r=this.ball,o=e.x-t.x,a=e.z-t.z,l=Lt(o,a)||1,c=l+(n==="rain"?2.5:2),A=t.x+o/l*c,f=t.z+a/l*c;if(ue(A)>ot-.7||ue(f)>N-1.2)return!1;let u=this.rand()<(n==="rain"?.5:.54)+.46*s;return t.act={type:n,t:0,len:.46,C:.14,hit:!1,to:[A,f],o:e,ok:u,side:this.rand()<.5?1:-1},t.yaw+=Ke(t.yaw,Ki(o,a))*.8,!0}release(t,e){let n=this.ball,s=e.type==="rain"?.98:.42,r=e.to[0]-n.x,o=e.to[1]-n.z;if(n.owner=null,n.last=t,n.target=t,n.passT=0,n.shot=null,n.curl=0,n.free=e.type==="rain"?.42:.2,n.vx=r/s*.94,n.vz=o/s*.94,n.vy=e.type==="rain"?(ct-n.y)/s+Sn*s/2:0,n.mine=e.ok?t:null,n.mineT=e.type==="rain"?1.3:.8,e.ok)t.burst=Xt(t.burst||0,1+.3*(this.trick(t).mv||0));else{let a=e.type==="rain"?.45:.4;n.vx*=a,n.vz*=a,n.vy*=.55,n.target=null,n.free=.05,t.cool=.35}e.ok&&(e.o.cool=Xt(e.o.cool,.75),this.busy(e.o)||(e.o.act={type:"stumble",t:0,len:.55}),this.say("beat",{p:t.id,kind:e.type}))}skill(t){if(this.ball.owner!==t||this.busy(t)||t.skillCool>0)return!1;let e=this.trick(t),n=e.move,s=e.mv||0,r=null,o=1e9;for(let h of this.p)if(h.team!==t.team){let d=Lt(h.x-t.x,h.z-t.z);d<o&&(o=d,r=h)}let[a,l]=this.fwd(t),c=r&&on((r.x-t.x)*l-(r.z-t.z)*a)||1,A=r&&((r.x-t.x)*a+(r.z-t.z)*l)/(o||1);if((n==="meg"||n==="rain")&&r&&!r.gk&&o>.55&&o<(n==="rain"?3:2.6)&&A>.55&&this.past(t,r,n,s))return t.safe=.35,t.skillCool=3-1.3*s,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:n}),!0;if(n==="drag")return this.fool(r,.25+.72*s),t.act={type:"drag",t:0,side:r?-c:1,yaw0:t.yaw,len:.5},t.safe=.65+.6*s,t.skillCool=1.9-.9*s,t.burst=1+.35*s,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:n}),!0;this.fool(r,.15+.8*s);let f=n==="step"?!1:n==="spin"?!0:Lt(t.vx,t.vz)>2.2&&this.rand()<.55;t.act={type:f?"spin":"step",t:0,side:-c,yaw0:t.yaw,len:f?.52:.42};let u=(this.mine(t)?this.might(t).dribble:0)+.35*s;return t.safe=.6+.5*u,t.skillCool=Xt(.6,1.85-.7*u-.45*s),t.burst=.95+.35*u,t.team||this.stats.skills++,this.say("skill",{p:t.id,kind:t.act.type}),!0}tackle(t,e){if(this.ball.owner===t||this.busy(t)||t.cool>0)return!1;let n=this.ball,s=Lt(n.x-t.x,n.z-t.z),r=Ki(n.x-t.x,n.z-t.z);if(t.yaw+=Ke(t.yaw,r)*.8,s>1.25||e){t.act={type:"slide",t:0,foot:-1,len:.95,done:!1};let o=7.2;t.vx=Gn(r)*o,t.vz=Ui(r)*o,t.cool=1.15,this.say("slide",{p:t.id})}else t.act={type:"poke",t:0,foot:-1,len:.42,done:!1},t.cool=.55;return!0}switchTo(){let t=this.ball,e=this.p[this.ctl],n=this.nearest(0,t.x+t.vx*.25,t.z+t.vz*.25,e);n&&(this.ctl=n.id)}step(t,e){this.t+=t;let n=this.ball;if(this.phase==="ready")this.pt+=t,this.pt>.9&&(this.phase="play",this.say("whistle"));else if(this.phase==="play"){if(!this.golden){let r=this.clock;if(this.clock=Xt(0,this.clock-t),r>10&&this.clock<=10&&this.say("ten"),this.clock<=0){if(this.score[0]===this.score[1])this.golden=!0,this.say("golden");else if(!n.shot||n.owner)return this.finish()}}}else this.pt+=t;let s=this.phase==="play";for(let r of this.p)r.cool=Xt(0,r.cool-t),r.safe=Xt(0,(r.safe||0)-t),r.skillCool=Xt(0,(r.skillCool||0)-t),r.burst=Xt(0,(r.burst||0)-t),r.slow&&(r.slow=Xt(0,r.slow-t)),r.act&&(r.act.t+=t,this.action(r,t));if(s){this.user(e,t);for(let r of this.p)r.gk?this.keeper(r,t):(r.id!==this.ctl||e.auto)&&this.think(r,t)}else for(let r of this.p)(!r.act||r.act.type!=="cheer")&&(r.mx=r.mz=0);for(let r of this.p)this.move(r,t);this.apart(),this.moveBall(t),s&&this.contest(t)}finish(){this.phase="end",this.pt=0;let t=this.score[0]>this.score[1];this.say("end",{win:t});for(let e of this.p)e.act={type:"cheer",kind:e.team===0===t?e.i===1?"pump":"jump":"sad",t:0},e.vx=e.vz=0}user(t,e){let n=this.p[this.ctl],s=this.ball;if(!t.auto){let r=s.owner===n;n.mx=t.mx,n.mz=t.mz,n.top=(r?5:5.5)*(1+.15*this.might(n).speed)*(n.burst>0?1.22:1)*(t.aim?.55:1);{let o=this.energy(n,!!t.run&&!t.aim,e);n.top*=n.burst>0?Xt(1,o/1.12):o}if(s.target===n&&!s.owner){let o=Lt(s.vx,s.vz)||1,a=s.vx/o,l=s.vz/o,c=Xt(.2,(n.x-s.x)*a+(n.z-s.z)*l),A=s.x+a*c-n.x,f=s.z+l*c-n.z,u=Lt(A,f),h=Le(1,u/.5),d=A/(u||1)*h,g=f/(u||1)*h;(c<2.2||u<.35)&&(d+=t.mx*.35,g+=t.mz*.35),n.mx=d,n.mz=g;return}if(!r&&Lt(t.mx,t.mz)<.15&&!s.owner&&Lt(s.x-n.x,s.z-n.z)<5){let a=s.x+s.vx*.35,l=s.z+s.vz*.35,c=Lt(a-n.x,l-n.z);c>.25&&(n.mx=(a-n.x)/c,n.mz=(l-n.z)/c)}}if(s.owner&&s.owner.team===0&&!s.owner.gk&&s.owner.id!==this.ctl)this.ctl=s.owner.id;else if((!s.owner||s.owner.team===1)&&!(s.target&&s.target.team===0)){let r=this.nearest(0,s.x,s.z),o=this.p[this.ctl];this.swap=(this.swap||0)-e,r&&r!==o&&this.swap<0&&Lt(o.x-s.x,o.z-s.z)>Lt(r.x-s.x,r.z-s.z)+2.6&&(this.ctl=r.id,this.swap=.8)}else s.target&&s.target.team===0&&!s.owner&&(this.ctl=s.target.id)}think(t,e){let n=this.ai[t.team],s=this.ball,r=t.team?-1:1,o=s.owner,a=o&&o.team===t.team;t.think-=e,t.top=5.2*n.sp*(t.burst>0?1.2:1),t.en!==void 0&&this.energy(t,!1,e),t.team&&o&&o.sprint&&Lt(o.x-t.x,o.z-t.z)<6&&(t.top*=[1.04,1.12,1.19][this.level]??1.1);let l=(m,p,w=1,v=.25)=>{let y=m-t.x,M=p-t.z,S=Lt(y,M);if(S<v){t.mx=t.mz=0;return}let x=Le(1,S/.9)*w;t.mx=y/S*x,t.mz=M/S*x};if(o===t){let m=r*N,p=Lt(t.x,m-t.z),w=null,v=9;for(let T of this.p)if(T.team!==t.team&&!T.gk){let L=Lt(T.x-t.x,T.z-t.z);(T.z-t.z)*r>-.6&&L<v&&(v=L,w=T)}let y=(t.x>0?1:-1)*Le(1.6,ue(t.x)*.6)-t.x*.4,M=-t.x*.35+(t.i===1?.8:-.8)*r*.6,S=r*3;if(w&&v<2.6){let T=on(t.x-w.x)||(this.rand()<.5?1:-1),L=T>0?ot-t.x:ot+t.x;M+=(L<1.2?-T:T)*3.4*(2.8-v)/2}let x=Lt(M,S);if(t.mx=M/x,t.mz=S/x,t.top*=.9,t.think<0){t.think=n.think*(.6+this.rand()*.8);let T=w&&v<1.3,L=this.rand();if(p<8.6&&(L<.35+.4*(1-p/8.6)||p<4.2)){let P=this.p[(1-t.team)*Xe+Xe-1],B=on(-P.x||this.rand()-.5)||1,U=this.rand()<n.aim,O=U?B*rt(.9,1.72,this.rand()):(this.rand()-.5)*4.9,R=U?rt(.25,1.55,this.rand()):rt(.2,2.7,this.rand());this.shoot(t,O,R,rt(.5,.95,this.rand()));return}if(T&&L<.3+.3*n.press){if(this.rand()<.45&&this.skill(t)||this.pass(t,t.mx,t.mz))return}else if((L<.14||t.z*r>N-3&&ue(t.x)>4)&&this.pass(t,-t.x*.3,r))return}return}if(a||!o&&s.target&&s.target.team===t.team&&s.target!==t){let m=o||s.target,p=t.i,v=(t.i===0||t.i===3?0:(t.i===1?1:-1)*r)*3.9*ot/8+Gn(this.t*.7+t.id)*.8,y=m.z+r*(t.i===0?-3.6*N/14:t.i===3?-.6:2.9*N/14+Gn(this.t*.5+t.id*2)*1.1);y=Xt(-N+2,Le(N-2.6,y)),t.i===0&&m.i!==0&&m.z*r<-4&&(v=-on(m.x)*3),Lt(v-m.x,y-m.z)<2.6&&(v+=on(v-m.x||1)*2.4);for(let M of this.p)M.team!==t.team&&this.lane(m,{x:v,z:y},M)<.7&&(v+=(v>M.x?1:-1)*1.1);l(Xt(-ot+1,Le(ot-1,v)),y,.9);return}if(!o){let m=this.nearest(t.team,s.x,s.z),p=Le(.8,Lt(s.x-t.x,s.z-t.z)/7);if(s.target===t){let w=Lt(s.vx,s.vz)||1,v=Xt(.2,((t.x-s.x)*s.vx+(t.z-s.z)*s.vz)/w);l(s.x+s.vx/w*v,s.z+s.vz/w*v,1,.12);return}if(m===t||t.team===0&&m.id===this.ctl&&this.nearest(0,s.x,s.z,m)===t&&!1){l(s.x+s.vx*p,s.z+s.vz*p,1,.1);return}}let c=o||s,A=this.nearest(t.team,c.x,c.z),f=t.team===1?A===t:A===t&&A.id!==this.ctl,u=-r*N;if(f){let m=Lt(c.x-t.x,c.z-t.z),p=.45+Le(.8,m*.12);l(c.x+(o?o.vx*.22:0),c.z+(o?o.vz*.22:0)-r*(m>1.6?p:0),rt(.72,1,n.press),.3),o&&m<1.35&&t.think<0&&(t.think=n.think*(1+this.rand()),this.rand()<n.tackle*(o&&this.mine(o)?1-.4*this.might(o).dribble:1)&&this.tackle(t,m>1.05&&this.rand()<.35));return}let h=this.p.filter(m=>m.team!==t.team&&!m.gk&&m!==o),d=h[t.i%Xt(1,h.length)]||c,g=t.i===0?.42:.3;l(rt(d.x,0,g),rt(d.z,u,g*.8),.88,.35)}keeper(t,e){let n=this.ball,s=t.team?-1:1,r=-s*N,o=this.ai[t.team];if(t.top=3.4,t.act){t.act.type==="hold"&&(t.mx=t.mz=0);return}let a=(n.z-r)*s,l=Lt(n.x,n.z-r),c=rt(.55,1.7,Ln(1-l/12));n.owner&&n.owner.team!==t.team&&l<4.4&&(c=2);let A=Xt(-Jt+.35,Le(Jt-.35,n.x*c/Xt(1.2,a)*1.05)),f=r+s*c,u=A-t.x,h=f-t.z,d=Lt(u,h);if(t.mx=d>.06?u/Xt(d,.35):0,t.mz=d>.06?h/Xt(d,.35):0,t.face=Ki(n.x-t.x,n.z-t.z),!n.owner&&!n.shot&&!n.mine&&Lt(n.x-t.x,n.z-t.z)<2.4&&ue(n.x)<Jt+1.2&&a<2.6){let g=Lt(n.x-t.x,n.z-t.z)||1;t.top=4.6,t.mx=(n.x-t.x)/g,t.mz=(n.z-t.z)/g,g<.7&&n.y<1.3&&this.catchBall(t)}n.owner&&n.owner.team!==t.team&&!this.busy(n.owner)&&Lt(n.x-t.x,n.z-t.z)<.75&&t.cool<=0&&(t.cool=1,this.rand()<o.gk*.55&&!(n.owner.safe>0)&&this.catchBall(t))}catchBall(t){let e=this.ball;e.owner=t,e.shot=null,e.target=null,e.vx=e.vy=e.vz=0,t.act={type:"hold",t:0,len:.9},this.say("catch",{p:t.id})}action(t,e){let n=t.act,s=this.ball;if(n.type==="strike"){let r=Ji[n.style],o=no[n.style];if(t.yaw+=Ke(t.yaw,n.face)*(1-io(-e*(n.t<r?17:2))),!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=r&&(n.hit=!0,this.strikeBall(t,n)),n.t>=o&&(t.act=null)}else if(n.type==="poke"||n.type==="slide"){let r=n.type==="slide"?.95:.85;if(!n.done&&n.t<(n.type==="slide"?.5:.24)&&n.t>.05&&Lt(s.x-t.x-Gn(t.yaw)*.25,s.z-t.z-Ui(t.yaw)*.25)<r&&s.y<.8&&!(s.owner&&s.owner.gk)){let o=s.owner;if(!o||o.team!==t.team&&!(o.safe>0)){n.done=!0,o&&(o.cool=.7,o.act=o.act&&o.act.type==="strike"&&o.act.hit?o.act:{type:"stumble",t:0,len:.75},s.free=.12),s.owner=null,s.last=t,s.target=null,s.shot=null;let a=n.type==="slide"?5.2:2.6;s.vx=Gn(t.yaw)*a+t.vx*.25,s.vz=Ui(t.yaw)*a+t.vz*.25,s.vy=.5,!t.team&&o&&this.stats.steals++,this.say("tackle",{p:t.id,won:!!o})}}n.t>=n.len&&(t.act=null)}else if(n.type==="meg"||n.type==="rain"){if(!n.hit&&s.owner!==t){t.act=null;return}!n.hit&&n.t>=n.C&&(n.hit=!0,this.release(t,n)),n.t>=n.len&&(t.act=null)}else if(n.type==="spin"||n.type==="step"||n.type==="drag")(n.t>=n.len||s.owner!==t)&&(t.act=null);else if(n.type==="hold"){if(n.t>=n.len){let r=t.team?-1:1,o=null,a=-9;for(let l of this.p)if(l.team===t.team&&!l.gk){let c=9;for(let A of this.p)A.team!==t.team&&(c=Le(c,Lt(A.x-l.x,A.z-l.z)));c-=ue(Lt(l.x-t.x,l.z-t.z)-7)*.2,c>a&&(a=c,o=l)}t.act={type:"throw",t:0,len:.5,q:o},t.face=Ki(o.x-t.x,o.z-t.z)}}else if(n.type==="throw"){if(t.yaw+=Ke(t.yaw,t.face)*(1-io(-e*14)),!n.hit&&n.t>.3){n.hit=!0;let r=n.q,o=Lt(r.x-t.x,r.z-t.z),a=Xt(.45,o/11.5);s.owner=null,s.free=.05,s.last=t,t.cool=.8,s.target=r,s.passT=0;for(let l of this.p)l.reads=this.rand()<this.ai[l.team].cut;s.x=t.x+Gn(t.yaw)*.4,s.z=t.z+Ui(t.yaw)*.4,s.y=1.35,s.vx=(r.x+r.vx*a*.7-s.x)/a,s.vz=(r.z+r.vz*a*.7-s.z)/a,s.vy=(.2-s.y)/a+Sn*a/2,s.curl=0,this.say("throw")}n.t>=n.len&&(t.act=null)}else n.type==="dive"?n.t>=1.75?t.act=null:n.move&&n.t>.1&&n.t<.62&&(t.x+=n.mx*e):n.type==="stumble"&&n.t>=n.len&&(t.act=null)}spot(t,e){let n=e.foot,s=n*(e.style==="pass"?.13:.1),r=Xt(0,Ji[e.style]-e.t),o=(e.style==="pass"?.4:.38)+Le(.5,r*rt(e.style==="pass"?2.6:1.9,Le(4,t.v||0),.35)),a=Ui(t.yaw),l=Gn(t.yaw);return[t.x+s*a+o*l,t.z-s*l+o*a]}strikeBall(t,e){let n=this.ball;if(n.owner=null,n.last=t,t.cool=.35,n.free=.06,n.curl=0,n.shot=null,n.target=null,e.pass){let h=e.pass,d=this.meet(n.x,n.z,h.q,h.loft),g=d.x-n.x,m=d.z-n.z,p=Lt(g,m)||1;n.target=h.q,n.passT=0;let w=1-.6*this.might(t).pass;for(let v of this.p)v.reads=this.rand()<this.ai[v.team].cut*(v.team?w:1);h.q.cool=0,n.vx=g/p*d.v,n.vz=m/p*d.v,n.vy=h.loft?Sn*d.T/2:0,n.y=ct,this.say("pass",{p:t.id});return}let s=e.shot,r=e.goal,o=r-n.z,a=s.tx-n.x,l=Lt(a,o),c=s.style==="chip"?rt(8.5,11,s.pow):s.style==="curl"?rt(12,16.5,s.pow):rt(14,22,s.pow),A=this.might(t).shot,f=l/(c*(1+.18*A));n.y=ct,n.vz=o/f;let u=s.style==="curl"?-e.foot*(t.team?-1:1)*rt(5,8.5,s.pow)*(1+.35*A)*Le(1,l/7):0;n.curl=u,n.vx=a/f-u*f/2,n.vy=(s.ty-n.y)/f+Sn*f/2,n.shot={by:t.id,team:t.team,tx:s.tx,ty:s.ty,T:f,t:0,goal:r,style:s.style},this.say("shot",{p:t.id,style:s.style,pow:s.pow,kmh:Math.round(c*(1+.18*A)*4.2)}),this.plan(n.shot,l)}plan(t,e){let n=this.p[(1-t.team)*Xe+Xe-1],s=this.ai[n.team];if(n.act&&n.act.type==="dive")return;let r=ue(t.tx)<Jt&&t.ty<ne,o=t.T*(1-ue(n.z-t.goal)/Xt(1,e)*1),l=t.tx*.9-n.x,c=Xt(0,ue(l)-.35),A=rt(.2,.09,s.gk),f=A+.06+c/rt(4.4,7.4,s.gk)+(t.ty>1.45?.08:0),u=r?Dt(-.17,.09,o-f)*rt(.62,.98,s.gk):0;t.team===0&&this.score[0]<this.score[1]&&(u*=.85);let h=this.might(this.p[t.by]).shot;u*=1-.3*h,r&&(u=Xt(u,(1-Dt(.15,1,c))*rt(.6,.92,s.gk)*(1-.18*h))),t.saved=this.rand()<u;let d=Xt(-1,Le(1,l/1.5))*(n.team?-1:1),g=Xt(.02,o-wd);t.keeper=n,t.when=o,t.dive={at:t.saved?g:Xt(g,A*.8),dir:ue(d)<.28?0:d,high:Ln((t.ty-.35)/1.4),mx:Xt(0,ue(l)-1.15)*on(l)/.5*(t.saved?1:.55)}}reach(t,e){let n=this.ball,s=e.goal>0?-1:1,r=Lt(n.vx,n.vz)||1,o=Xt(.14,e.when-e.t-.28/r),a=n.x+n.vx*o+.5*n.curl*o*o,l=Xt(ct,n.y+n.vy*o-Sn/2*o*o),c=a-t.x,A=a,f=Le(ne-.1,l);return e.saved||(ue(c)>.85?A=t.x+on(c)*Xt(.75,ue(c)*.8-.12):f=f>1?f-.45:f+.4),{D:Xt(.24,o),G:[A,f,t.z+s*.28],x0:t.x,z0:t.z,saved:e.saved}}move(t,e){let n=t.act,s=t.mx||0,r=t.mz||0,o=(t.top||5)*(t.slow>0?.45:1),a=Lt(s,r);a>1&&(s/=a,r/=a);let l=13;if(n){if(n.type==="strike"){let v=Ji[n.style],y=n.style==="pass"?2.6:n.t<v?1.9:.9,M=[Gn(n.face),Ui(n.face)];s=M[0],r=M[1],o=y,l=n.style==="pass"?14:20}else if(["stumble"].includes(n.type))o=1.2;else if(["dive","hold","throw","cheer"].includes(n.type))o=0,l=16;else if(n.type==="slide"){let v=io(-e*2.6);t.vx*=v,t.vz*=v,l=0}else if(n.type==="poke")o*=.8;else if(n.type==="drag"){let v=n.yaw0+n.side*2.35*Dt(.3,.85,n.t/n.len),y=n.t/n.len;o=y<.35?.4:4.6,l=y<.35?30:22,s=Gn(v),r=Ui(v),t.yaw=v}else if((n.type==="meg"||n.type==="rain")&&n.o){let v=n.side*.9,y=n.to[0]-t.x,M=n.to[1]-t.z,S=Lt(y,M)||1,x=Lt(n.o.x-t.x,n.o.z-t.z)<1.5?1:0;s=y/S+M/S*v*x,r=M/S-y/S*v*x;let T=Lt(s,r)||1;s/=T,r/=T,o=5.6}else if(n.type==="spin"||n.type==="step"){o=n.type==="spin"?4.4:4;let v=Ui(t.yaw0||n.yaw0),y=Gn(n.yaw0);a<.2&&(s=y,r=v),s+=v*n.side*.55,r-=y*n.side*.55;let M=Lt(s,r);s/=M,r/=M}}let c=s*o,A=r*o,f=c-t.vx,u=A-t.vz,h=Lt(f,u),d=l*e,g=t.vx,m=t.vz;h>d&&h>0?(t.vx+=f/h*d,t.vz+=u/h*d):l&&(t.vx=c,t.vz=A),t.x+=t.vx*e,t.z+=t.vz*e;let p=.32;if(t.gk&&(t.x=Xt(-3.2,Le(3.2,t.x))),ue(t.x)>ot-p&&(t.x=on(t.x)*(ot-p),t.vx*=.2),ue(t.z)>N-p&&(t.z=on(t.z)*(N-p),t.vz*=.2),t.v=Lt(t.vx,t.vz),!n||n.type==="poke"||n.type==="stumble"||n.type==="meg"||n.type==="rain"){let v=t.yaw;t.gk?v=t.face??t.yaw:t.v>.5?v=Ki(t.vx,t.vz):this.ball.owner!==t&&(v=Ki(this.ball.x-t.x,this.ball.z-t.z));let y=Ke(t.yaw,v);t.yaw+=y*(1-io(-e*11))}else n.type==="spin"&&(t.yaw=n.yaw0+n.side*2*Jl*Dt(0,1,n.t/n.len));let w=((t.vx-g)*Ui(t.yaw)-(t.vz-m)*Gn(t.yaw))/Xt(e,.001);t.lean=rt(t.lean,Xt(-1,Le(1,w/13)),1-io(-e*8))}apart(){let t=this.p;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=r.x-s.x,a=r.z-s.z,l=Lt(o,a)||.01,c=.58-l;if(c>0){let A=s.act&&(s.act.type==="slide"||s.act.type==="dive")?.2:.5;s.x-=o/l*c*A,s.z-=a/l*c*A,r.x+=o/l*c*(1-A),r.z+=a/l*c*(1-A)}}}moveBall(t){let e=this.ball,n=e.owner;if(e.free=Xt(0,e.free-t),e.px=e.x,e.py=e.y,e.pz=e.z,n){let a,l,c=ct,A=n.act,[f,u]=this.fwd(n);if(A&&(A.type==="hold"||A.type==="throw")){if(a=n.x+f*.33,l=n.z+u*.33,c=1.02,A.type==="throw"){let w=A.t/.3;a=n.x+f*rt(.3,-.05,w)+-Ui(n.yaw)*.25*w,l=n.z+u*rt(.3,-.05,w)+Gn(n.yaw)*.25*w,c=rt(1.02,1.75,w)}}else if(A&&A.type==="strike")[a,l]=this.spot(n,A);else{let w=Ln(n.v/5),v=(n.ph*2+.15)%1,y=.4+.1*w+.3*w*Gn(Jl*v)+(n.sprint?.16+.16*Gn(Jl*v):0),M=-.09;a=n.x+f*y+Ui(n.yaw)*M,l=n.z+u*y-Gn(n.yaw)*M,A&&A.type==="spin"&&(a=n.x+f*.36,l=n.z+u*.36),A&&A.type==="step"&&(a=n.x+f*.38,l=n.z+u*.38)}let h=n.team?-1:1;if(!n.gk&&this.phase==="play"&&!(A&&A.type==="strike")&&l*h>N-ct*.5&&ue(e.x)<Jt-.2&&e.z*h>N-.6){e.owner=null,e.last=n,e.free=.5,e.shot=null,e.target=null,e.curl=0,e.y=ct,e.vx=(a-e.x)*2,e.vy=0,e.vz=h*5.5,this.say("pass",{p:n.id});return}let d=1-io(-t*(A&&A.type==="strike"?34:19)),g=rt(e.x,a,d),m=rt(e.z,l,d),p=rt(e.y,c,d);e.vx=(g-e.x)/t,e.vz=(m-e.z)/t,e.vy=0,e.x=Xt(-ot+ct,Le(ot-ct,g)),e.z=Xt(-N+ct,Le(N-ct,m)),e.y=p;return}if(e.target){e.passT=(e.passT||0)+t;let a=this.home??2.6,l=e.target,c=Lt(e.vx,e.vz),A=l.x+l.vx*.12-e.x,f=l.z+l.vz*.12-e.z,u=Lt(A,f);if(e.passT>2.2||c<.6)e.target=null;else if(c>1&&u>.3){let h=Ki(e.vx,e.vz),d=Xt(-a*t,Le(a*t,Ke(h,Ki(A,f))));e.vx=Gn(h+d)*c,e.vz=Ui(h+d)*c}}let s=Xt(1,Math.ceil(Lt(e.vx,e.vy,e.vz)*t/.07)),r=t/s;for(let a=0;a<s;a++)this.sub(r);let o=e.shot;if(o){o.t+=t;let a=o.keeper;if(a&&!o.dove&&o.t>=o.dive.at&&(o.dove=!0,a.act={type:"dive",t:0,dir:o.dive.dir,high:o.dive.high,mx:o.dive.mx,move:!0,...this.reach(a,o)},a.vx=a.vz=0,this.say("dive")),a&&o.saved&&!o.met&&o.t>=o.when-.01){o.met=!0;let l=Lt(e.vx,e.vz)<13.5&&this.rand()<.6;this.say("save",{p:a.id,soft:l});let c=o.goal;l&&ue(o.dive.dir)<.5?this.catchBall(a):(e.last=a,e.vx=(on(e.x-a.x||o.tx)||1)*rt(2,4.5,this.rand()),e.vz=-on(c)*rt(3,6,this.rand()),e.vy=rt(1.5,3.4,this.rand()),e.curl=0),e.shot=null,e.free=.12}else o.t>o.T+1.2&&(e.shot=null)}}sub(t){let e=this.ball;e.vy-=Sn*t,e.curl&&(e.vx+=e.curl*t);let n=e.z;if(e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.y<ct&&(e.y=ct,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=ct+.01){let s=Lt(e.vx,e.vz),r=Xt(0,s-2*t)/(s||1);e.vx*=r,e.vz*=r}if(this.inNet){let s=this.inNet*N;ue(e.z)>N+_i-ct&&(e.z=on(e.z)*(N+_i-ct),e.vz*=-.12,e.vx*=.5,e.vy*=.6),ue(e.x)>Jt-ct&&(e.x=on(e.x)*(Jt-ct),e.vx*=-.15),e.y>ne-.1&&(e.y=ne-.1,e.vy*=-.1),ue(e.z)<N+ct*1.5&&(e.z=this.inNet*(N+ct*1.5),e.vz*=-.2);let r=io(-t*2.2);e.vx*=r,e.vz*=r;return}if(ue(e.x)>ot-ct){e.x=on(e.x)*(ot-ct);let s=e.y<so;e.vx*=-(s?.72:.35),e.vz*=s?.94:.7,e.curl=0,this.say(s?"wall":"fence",{v:Lt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(e.shot=null)}if(e.mouth){let s=on(e.z);if(ue(e.z)<N-ct){e.mouth=!1;return}ue(e.x)>Jt-ct&&(e.x=on(e.x)*(Jt-ct),e.vx*=-.4),e.y>ne-ct&&(e.y=ne-ct,e.vy*=-.3),ue(e.z)>N+ct&&(e.mouth=!1,this.phase==="play"?this.goal(s>0?0:1):(e.z=s*(N-ct),e.vz*=-.5));return}if(ue(e.z)>N-ct){let s=on(e.z),r=ue(ue(e.x)-Jt)<ct+fg&&e.y<ne+ct,o=ue(e.y-ne)<ct+fg&&ue(e.x)<Jt;if(r||o){let l=Lt(e.vx,e.vy,e.vz);r?(e.vx=(ue(e.x)>Jt?1:-1)*on(e.x)*Xt(1.5,l*.4),e.vz=-s*ue(e.vz)*.6):(e.vy=(e.y>ne?1:-1)*Xt(1.5,l*.35),e.vz=-s*ue(e.vz)*.55),e.z=s*(N-ct),e.curl=0,e.shot=null,this.say("post",{v:l});return}if(ue(e.x)<Jt&&e.y<ne){e.mouth=!0;return}e.z=s*(N-ct);let a=e.y<so;e.vz*=-(a?.7:.35),e.vx*=a?.94:.7,e.curl=0,this.say(a?"wall":"fence",{v:Lt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.shot&&(this.say("miss",{team:e.shot.team}),e.shot=null)}}goal(t){let e=this.ball;this.score[t]++,this.inNet=t?-1:1,this.phase="goal",this.pt=0;let n=e.last;(!n||n.team!==t)&&(n=e.shot?this.p[e.shot.by]:this.nearest(t,e.x,e.z)),this.scorer=n;let s=e.shot;e.shot=null,this.say("goal",{team:t,by:n.id,style:s&&s.style,over:this.golden}),this.conceded=1-t}celebrate(){for(let t of this.p)t.team===this.scorer.team?t.act={type:"cheer",kind:t===this.scorer?["slide","jump","pump"][this.score[t.team]%3]:"jump",t:0}:t.gk||(t.act={type:"cheer",kind:"sad",t:0}),t.vx=t.vz=0}restart(){return this.inNet=0,this.golden||this.clock<=0||this.score[0]>=5||this.score[1]>=5?(this.finish(),this.ball.owner=null,!1):(this.kickoff(this.conceded),!0)}contest(t){let e=this.ball;if(e.owner){let l=e.owner;if(!l.gk&&!(l.safe>0)&&!(l.act&&l.act.type==="strike")){for(let c of this.p)if(c.team!==l.team&&!c.gk&&!this.busy(c)&&c.cool<=0){let A=Lt(e.x-c.x,e.z-c.z),f=c.id===this.ctl;if(A<.55){if(c.near+=t*(f?2:this.ai[c.team].tackle*1.1),c.near>.42){c.near=0,l.cool=.55,l.act={type:"stumble",t:0,len:.6},e.owner=c,e.last=c,f&&this.stats.steals++,this.say("steal",{p:c.id});return}}else c.near=Xt(0,c.near-t)}}return}if(e.mine&&((e.mineT-=t)<0||e.owner)&&(e.mine=null),e.free>0||e.y>1.35)return;let n=Lt(e.vx,e.vz),s=null,r=.62;for(let l of this.p){if(l.gk||l.cool>0||this.busy(l)||e.mine&&e.mine!==l||e.shot&&e.shot.team===l.team||e.target&&e.target.team!==l.team&&!l.reads)continue;let c=Lt(e.x-l.x,e.z-l.z)-(e.target===l?.45:0);c<r&&(r=c,s=l)}if(!s)return;let o=s,a=Lt(e.vx-o.vx,e.vz-o.vz);if(e.shot||a>12.5&&e.target!==o){(o.blocked!==e.shot||!e.shot)&&(o.blocked=e.shot,o.cool=.25,this.rand()<.55&&(e.vx=e.vx*-.25+(this.rand()-.5)*3,e.vz*=-.3,e.vy=1.4,e.curl=0,e.shot=null,e.target=null,e.free=.1,this.say("block")));return}e.owner=o,e.last=o,e.target=null,e.curl=0,e.shot=null,this.say("trap",{p:o.id}),o.team===0?this.ctl=o.id:o.think=this.ai[1].think*(.5+this.rand())}};var{sin:ui,cos:As,abs:ee,min:Fn,max:le,hypot:zt,atan2:En,PI:mg,sign:Ee,sqrt:uM,exp:Er}=Math,ge=(i,t,e)=>le(t,Fn(e,i)),fM=.3,Fh=.32,zh=5.3,gg=1.5,vg=2.1,dM=1.28,pM=2.12,mM=1.02,Uh=(i,t)=>{let e=Dt(0,t*.6,i)*(1-Dt(t*.62,t,i)),n=Dt(t*.62,t,i),s=Dt(t,t+.2,i);return[1.7-.05*e+.02*n-.62*s,.04-.2*e+.26*n+.1*s]},gM=1.15,Nh=[7.4,5.8];var vM=3.6,Bd=3.3,ro=[{line:0,x:.3},{line:2,x:0,run:0},{line:2,x:.86,run:1},{line:1,x:0},{line:2,x:-.86,run:1},{line:0,x:-.3},{line:0,x:.84},{line:0,x:-.84},{line:1,x:.48,run:2},{line:1,x:-.48,run:3}],Pd=class extends Lh{get cage(){return!1}constructor(...t){if(super(...t),!this.cage){let e=this.ai[1];e.sp*=1.025,e.think*=.88,e.aim=Fn(.97,e.aim*1.08)}this.home=.5,this.want=null,this.fid=0,this.aerial={headers:0,crosses:0,volleys:0,claims:0}}busy(t){return super.busy(t)||t.act&&(t.act.type==="header"||t.act.type==="claim"||t.act.type==="throwin"||t.act.type==="fall")}kickoff(t){if(super.kickoff(t),this.want=null,this.set=null,this.next=null,this.wall=null,!this.cage){for(let e of this.p)if(!e.gk&&!(e.team===t&&e.i===1)){let n=e.team?-1:1,s=ro[e.i],r=e.team===t;e.x=n*s.x*ot*(s.line===2?r?.72:.5:.7)+(e.i===1?n*1.2:0),e.z=-n*[N*.62,N*.32,r?1.2:4.2][s.line]-(e.i===3?n*1.6:0),r&&e.i===8&&(e.x=-n*2.6,e.z=-n*2.2)}}this.ball.air=!1;for(let e of this.p)e.go=null,e.run=0}might(t){return t.team&&t.pw?t.pw:super.might(t)}has(t,e){return!!t.pw&&(t.pw.power===e||!!t.pw.powers&&t.pw.powers.includes(e))}dir(t){return t.team?-1:1}toGoal(t){return zt(t.x,this.dir(t)*N-t.z)}wide(t,e=0){let n=this.dir(t),s=this.cage;return ee(t.x)>ot*(s?.58:.46)&&t.z*n>N*(s?.4:.42)&&e*n>-.45}pick(t,e,n){let s=null,r=-1e9,o=zt(e,n)>.25,a=o?En(e,n):t.yaw,l=this.dir(t);for(let c of this.p)if(c.team===t.team&&c!==t&&!c.gk){let A=c.x-t.x,f=c.z-t.z,u=zt(A,f),d=-ee(Ke(a,En(A,f)))*(o?3.2:1.6)-ee(u-7)*.04+(c.run>0?.35:0)+(o?0:f*l*.03);for(let g of this.p)g.team!==t.team&&!g.gk&&this.lane(t,c,g)<.7&&(d-=.3);d>r&&(r=d,s=c)}return s}meet(t,e,n,s){let r=zt(n.vx,n.vz),o=r>1.2?n.vx/r:0,a=r>1.2?n.vz/r:0,l=this.dir(n),c=a*l>.35,A=null,f=-1e9;for(let u=0;u<=(r>1.2?7:0);u+=.5){let h=n.x+o*u,d=n.z+a*u;if(u&&(ee(h)>ot-.7||ee(d)>N-1.6))break;let g=zt(h-t,d-e),m,p;if(s)p=le(1.02,g/11.5),m=g/p;else{let y=rt(7.2,10.2,Ln(g/13));m=uM(y*y+4*g),p=(m-y)/2+.01}let w=u/(zh*.96),v=-ee(w-p-(c?.12:0))*2.2+(c?u*.05:0);for(let y of this.p)if(y.team!==n.team){let M=le(0,zt(y.x-h,y.z-d)-.5)/(y.gk?3.6:5)+.18;M<p+.05&&(v-=(p+.05-M)*1.5)}v>f&&(f=v,A={x:h,z:d,v:m,T:p})}return A}passTo(t,e,n="auto"){let s=this.meet(t.x,t.z,e,n==="high"),r=zt(s.x-t.x,s.z-t.z),o=En(s.x-t.x,s.z-t.z),a=9;for(let A of this.p)A.team!==t.team&&(a=Fn(a,this.lane(t,s,A)));let l=Ke(t.yaw,o)>0?-1:1,c=n==="high"||n==="auto"&&a<.62&&r>4.5;return t.act={type:"strike",style:c?"chip":"pass",foot:l,pow:.4,t:0,pass:{q:e,x:s.x,z:s.z,loft:c},face:o-l*(c?.16:.35),hit:!1,h:0},t.team||this.stats.passes++,!0}pass(t,e,n,s){if(this.ball.owner!==t||this.busy(t))return!1;if(this.wide(t,n))return this.cross(t,s==="high");let r=this.pick(t,e,n);return r?this.passTo(t,r,s==="low"&&this.level===0?"auto":s):!1}spots(t,e){return[[t*1.3,e*(N-2.7)],[-t*1.7,e*(N-3.1)],[-t*.2,e*(N-6.2)],[t*.5,e*(N-4.4)]]}cross(t,e=!1){if(this.ball.owner!==t||this.busy(t))return!1;let n=this.dir(t),s=Ee(t.x),r=.28,o=null,a=-1e9;for(let A of this.p)if(A.team===t.team&&A!==t&&!A.gk&&A.z*n>1)for(let[f,u]of this.cage?this.spots(s,n).slice(0,3):A.i<8&&ro[A.i].run===void 0?[]:this.spots(s,n)){let h=zt(f-t.x,u-t.z),d=e?h/13:le(.62,h/10.8),g=zt(f-A.x,u-A.z)/zh,m=le(0,g-d-r),p=9;for(let v of this.p)v.team!==t.team&&!v.gk&&(p=Fn(p,zt(v.x-f,v.z-u)));let w=-m*5+Fn(p,2.5)*.22-ee(u*n-(N-3))*.06+this.rand()*.25;w>a&&(a=w,o={q:A,x:f,z:u,T:d})}if(!o){let A=this.pick(t,-t.x,n);return A?this.passTo(t,A):!1}let l=En(o.x-t.x,o.z-t.z),c=Ke(t.yaw,l)>0?-1:1;return t.act={type:"strike",style:e?"pass":"curl",foot:c,pow:.7,t:0,pass:{q:o.q,cross:!0,low:e,...o},face:l-c*(e?.35:.3),hit:!1,h:.5},t.team||(this.stats.passes++,this.aerial.crosses++,t.safe=le(t.safe||0,[.5,.35,.15][this.level])),!0}fly(t,e){let n=this.ball;n.air=!e,n.fid=++this.fid,n.target=t,n.passT=0;for(let s of this.p)s.go=null,s.mind=null}wobble(t,e,n){let s=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(s=Fn(s,zt(a.x-t.x,a.z-t.z)));let r=zt(e-t.x,this.dir(t)*N-t.z),o=ee(Ke(t.yaw,En(e-t.x,this.dir(t)*N-t.z)))/mg;return(.05+.02*le(0,r-5)+.3*Ln((1.7-s)/1.2)+.28*o+.55*le(0,n-.9))*(1-.6*le(0,this.might(t).shot))*(t.team?.8:[.55,.85,1.05][this.level])*(this.set&&this.set.direct?.6:1)}shoot(t,e,n,s){let r=this.wobble(t,e,s),o=()=>this.rand()+this.rand()-1;return super.shoot(t,e+o()*r*1.5,le(.12,n+o()*r*.9),s)}path1(){let t=this.ball,e=[],n=t.x,s=t.y,r=t.z,o=t.vx,a=t.vy,l=t.vz,c=1/45;for(let A=1;A<=62;A++){if(a-=Sn*c,o+=(t.curl||0)*c,n+=o*c,s+=a*c,r+=l*c,s<ct&&(s=ct,a<-1.1?(a*=-.6,o*=.88,l*=.88):a=0),s<=ct+.01){let f=zt(o,l),u=le(0,f-2*c)/(f||1);o*=u,l*=u}if(ee(n)>(this.cage?ot-ct:ot+.2)||ee(r)>N-(this.cage?ct:0))break;e.push([A*c,n,s,r])}return e}when(t,e,n){let s=this.ball;for(let[r,o,a,l]of e){let c=n.head&&a>=dM&&a<=pM?"header":n.foot&&a<=mM?"foot":null;if(!c)continue;let A=c==="header"?fM:Ji.volley;if(r<A*.45)continue;let f=c==="header"?.2:.36,u=this.look(t,o,l,n),h=o-ui(u)*f,d=l-As(u)*f;if(zt(h-t.x,d-t.z)<=.22+le(0,r-.05)*zh*(t.team?this.ai[1].sp:1))return{type:c,t:r,x:o,y:a,z:l,bx:h,bz:d,yaw:u,C:A}}return null}look(t,e,n,s){let r=this.dir(t);return s.kind==="clear"?En(Ee(e)*.5||.3,r):En(-e,r*N-n)}kindFor(t){let e=this.dir(t);return this.toGoal(t)<11.5?"shot":"clear"}hint(){let t=this.p[this.ctl],e=this.ball;if(this.phase!=="play"||e.owner||e.shot||this.busy(t)||!this.F||!(e.target===t||e.air||e.last&&e.last.team===0))return null;let s=this.when(t,this.F,{head:!0,foot:!0,kind:this.kindFor(t)});return!s||s.t>1.15?null:s.type==="header"?"HEADER":s.y>.38?"VOLLEY":"SHOOT"}first(t,e,n,s=1){let r={first:!0,kind:n,q:s,t:le(0,e.C-e.t),C:e.C,hit:!1,bx:e.x,by:e.y,bz:e.z,px:e.bx,pz:e.bz,face:e.yaw,fid:this.ball.fid};if(e.type==="header")t.act={...r,type:"header",len:e.C+.5,lift:ge(e.y-1.47,-.05,.62)};else{let o=(e.x-t.x)*As(e.yaw)-(e.z-t.z)*ui(e.yaw),a=o>0?1:-1;t.act={...r,type:"strike",style:"volley",foot:a,pow:.8,rise:le(0,e.y-ct),h:.4,shot:{yaw:e.yaw,pow:.8}}}t.go=null,this.say("windup",{p:t.id})}air(t){let e=this.ball;this.F=null;for(let r of this.p)r.go=null;if(e.owner||e.shot){e.owner&&(e.air=!1,this.want=null);return}this.want&&(this.want.t-=t)<0&&(this.want=null),e.air&&e.y<=ct+.02&&e.landed&&(e.air=!1);let n=this.F=this.path1(),s=this.p[this.ctl];for(let r of this.p){if(r.gk||this.busy(r)||r.cool>0&&e.last===r)continue;let o=this.dir(r),a=this.toGoal(r),l=zt(r.x,r.z+o*N),c=null,A=1;if(r===s&&!this.auto)this.want?c={head:!0,foot:!0,kind:this.want.kind==="shot"?this.kindFor(r):this.want.kind}:e.air&&e.target===r&&a<8.5&&(c={head:!0,kind:"shot",late:!0},A=.45);else if(e.air){if(r.mind===null||r.mind===void 0){let u=this.ai[r.team];r.mind=this.rand()<(r.team?(.1+.62*u.tackle)*[.6,.85,1.1][this.level]:.62)}r.mind&&(a<9&&(e.target===r||!e.target||e.target.team!==r.team)?c={head:!0,foot:r.team===1,kind:"shot"}:l<11&&e.last&&e.last.team!==r.team&&(c={head:!0,kind:"clear"}))}if(!c)continue;let f=this.when(r,n,c);f&&(r.go=f,f.t<=f.C+t&&this.first(r,f,c.kind,A))}}step(t,e){if(this.auto=!!e.auto,this.phase==="dead"?this.dead(t):this.set&&(this.waiting(t),this.clock+=t),this.drill&&this.phase==="play"&&(this.clock+=t),this.wall&&(this.wall.t-=this.set?0:t)<0&&(this.wall=null),this.phase==="play")this.air(t);else{this.F=null,this.want=null;for(let n of this.p)n.go=null}super.step(t,e)}ask(t){return this.phase!=="play"||this.ball.owner||(t==="shot"?!this.hint():this.ball.target!==this.p[this.ctl])?!1:(this.want={kind:t,t:1.3},!0)}user(t,e){super.user(t,e);let n=this.p[this.ctl];if(this.stick=[t.mx||0,t.mz||0],this.set&&this.set.direct){n.mx=n.mz=0;return}t.auto||this.chase(n,.2,t)}chase(t,e=0,n){let s=t.go;if(!s||this.busy(t))return;let r=s.bx-t.x,o=s.bz-t.z,a=zt(r,o),l=a/le(.05,s.t-.06);t.top=ge(l*1.15,1.5,6.2),t.mx=a>.08?r/a:0,t.mz=a>.08?o/a:0,e&&a<.6&&(t.mx+=n.mx*e,t.mz+=n.mz*e)}think(t,e){let n=this.ball,s=n.owner,r=this.dir(t);if(this.set&&this.set.p===t)return;if(this.drill&&!this.drill.has(t.id)){t.mx=t.mz=0;return}if(t.run=le(0,(t.run||0)-e),t.rest=le(0,(t.rest||0)-e),s===t&&t.team&&!this.busy(t)&&this.wide(t,r)&&(t.hope=(t.hope||0)-e)<0&&(t.hope=.5,this.rand()<.34&&this.cross(t,this.rand()<.3)))return;if(this.set&&this.set.direct){let c=t.hold;if(t.mx=t.mz=0,c){let A=c[0]-t.x,f=c[1]-t.z,u=zt(A,f);u>.15&&(t.mx=A/u*Fn(1,u),t.mz=f/u*Fn(1,u),t.top=3)}return}if(this.set&&this.set.team!==t.team){this.shape(t,!0);return}if(super.think(t,e),s===t||this.busy(t))return;if(t.go)return this.chase(t);if(n.target===t||this.cage&&!(s&&s.team===t.team))return;let o=s?s.team===t.team:n.target?n.target.team===t.team:!1;if(!o&&this.nearest(t.team,(s||n).x,(s||n).z)===t||(this.cage||this.shape(t,!o),!o))return;let a=s||(n.target&&n.target.team===t.team?n.target:null);if(!a||a.team!==t.team||a===t)return;let l=(c,A,f)=>{let u=c-t.x,h=A-t.z,d=zt(u,h),g=d<.25?0:Fn(1,d/.9);t.mx=u/(d||1)*g,t.mz=h/(d||1)*g,t.top=f};if(a.act&&a.act.pass&&a.act.pass.cross&&a.act.pass.q===t)return l(a.act.pass.x,a.act.pass.z,zh*1.06);if(n.target!==t){if(ee(a.x)>ot*.42&&a.z*r>N*(this.cage?.36:.4)&&(this.cage||ro[t.i].run!==void 0)&&(this.cage||ee(ro[t.i].x)<.6||t.x*a.x<0)){let c=this.spots(Ee(a.x),r),A=this.cage?(t.i+a.i)%3:ro[t.i].run,f=c[A],u=s&&!s.act?1.3:0;return l(f[0]+ui(this.t*1.1+t.id)*.4,f[1]-r*u,5.2*this.ai[t.team].sp)}s&&!s.gk&&(this.cage?t.i:ro[t.i].line&&t.i!==3)&&!t.run&&!t.rest&&t.z*r<N-6&&(t.z-a.z)*r>-3&&this.rand()<e*(this.cage?.9:.45)&&(t.run=1.7,t.rest=3+this.rand()*2.5,t.lane=ge(t.x+(this.rand()-.5)*3,-ot+1.5,ot-1.5)),t.run>0&&(t.z*r>N-3.4?t.run=0:l(t.lane,t.z+r*4,5.2*this.ai[t.team].sp*1.09))}}tackle(t,e){if(!this.cage&&(t.team||this.auto||t.id!==this.ctl)&&this.inBox(t.x,t.z,t.team)){let n=this.ball;if(zt(n.x-t.x,n.z-t.z)>1.25&&this.rand()<.85)return!1;e=!1}return super.tackle(t,e)}post(t,e){let n=this.ball,s=n.owner,r=this.dir(t),o=this.ai[t.team],a=ge(n.z*r,-N,N),l=ge(n.x*r,-ot,ot),c=ro[t.i],A=s||n.target,f,u;if(e){let h=-N+ge((a+N)*.52,5.2,N*.92),d=ge(h+7,h+3.2,le(h+3.2,a-1.5));if(f=c.x*ot*(c.line?.66:.62)+l*(c.line===2?.3:.42),u=c.line===0?h+(ee(c.x)>.6&&l*c.x<0?.5:0):c.line===1?d+(c.x?.6:-1.2):le(d+4,Fn(a-(t.i===1?-1.5:1.5),N*.45)),c.line<2){let g=null,m=c.line?3.6:4.8;for(let p of this.p)if(p.team!==t.team&&!p.gk&&p!==s){let w=p.x*r,v=p.z*r,y=zt(w-f,v-u);if(y<m&&v<a+9){let M=zt(t.x-p.x,t.z-p.z),S=!0;for(let x of this.p)if(x!==t&&x.team===t.team&&!x.gk&&zt(x.x-p.x,x.z-p.z)+.6<M){S=!1;break}S&&(m=y,g=p)}}if(g){let p=.5+.4*o.press;f=rt(f,g.x*r*.9,p),u=rt(u,(g.z*r+N)*.92-N,p)}}if(this.set){let g=f-n.x*r,m=u-a||-1,p=zt(g,m)||1;p<2.9&&(f=n.x*r+g/p*3,u=a+m/p*3)}}else{let h=ee(c.x)>.6,d=l*c.x>0,g=ee(l)>ot*.3;if(c.line===0?(f=h?c.x*ot*.92:c.x*ot*.9+l*.28,u=h?ge(a+(d||!g?-2.5:-6.5),-N+6,N-7):ge(a-11,-N+5.5,3)):c.line===1?(f=t.i===3?l*.45:c.x*ot*.8+l*.35,u=ge(a+(t.i===3?-5:d?1.5:-1),-N+8,N-6)):t.i===1?(f=l*.35+1.4*ui(this.t*.35),u=ge(a+8,-4,N-4.6)):(f=c.x*ot*(d||!g?1:.62),u=ge(a+(d?5.5:7),-6,N-(d?5.5:4))),A&&A!==t){let m=A.x*r,p=A.z*r,w=zt(f-m,u-p);if(w<4.2){let v=(4.2-w)/(w||1);f+=(f-m)*v,u+=(u-p)*v}for(let v of this.p)if(v.team!==t.team&&!v.gk&&this.lane(A,{x:f*r,z:u*r},v)<.8){f+=(f>v.x*r?1:-1)*1.3;break}}f+=ui(this.t*.8+t.id*2)*.5}return[ge(f,-ot+.8,ot-.8)*r,ge(u,-N+1.5,N-2.4)*r]}shape(t,e){let[n,s]=this.post(t,e),r=n-t.x,o=s-t.z,a=zt(r,o),l=a<.3?0:Fn(1,a/2.2),c=this.ball,A=a>7?1.04:1;t.mx=r/(a||1)*l,t.mz=o/(a||1)*l,t.top=5.2*this.ai[t.team].sp*(e?1.02:.98)*A}leave(t){if(this.cage||this.phase!=="play"||this.set)return;if(this.drill){this.lost||(this.lost=!0,this.say("lost"));return}let e=this.ball,n=e.last?e.last.team:0,s;if(!t)s={kind:"throw",team:1-n,x:Ee(e.x)*ot,z:ge(e.z,-N+1.2,N-1.2)};else{let r=e.z>0?1:0,o=Ee(e.z),a=Ee(e.x)||1;s=n===r?{kind:"corner",team:1-r,x:a*ot,z:o*N}:{kind:"goalkick",team:r,x:a*1.7,z:o*(N-1.8)}}e.shot&&this.say("miss",{team:e.shot.team}),e.shot=null,e.target=null,e.air=!1,e.curl=0,this.want=null,this.phase="dead",this.pt=0,this.next=s,this.count=this.count||{throw:0,corner:0,goalkick:0},this.count[s.kind]++;for(let r of this.p)r.go=null,r.run=0;this.say("out",{kind:s.kind,team:s.team})}inBox(t,e,n){let s=n?-1:1;return ee(t)<Nh[0]&&e*-s>N-Nh[1]}judge(t,e){let n=this.ball,s=n.owner;if(this.cage||this.drill||e.judged||e.done||this.set||this.phase!=="play"||!s||s.gk||s.team===t.team)return!1;let r=e.type==="slide",o=zt(n.x-t.x-ui(t.yaw)*.25,n.z-t.z-As(t.yaw)*.25);if(e.t<.05||e.t>(r?.5:.24)||o>(r?.95:.85))return!1;e.judged=!0;let a=As(Ke(t.yaw,s.yaw))>.35,l=s.safe>0&&zt(s.x-t.x,s.z-t.z)<.8,c=(l?r?.45:.05:r?a?.36:.04:a?.055:0)*(t.team?1.1:[.55,.8,1][this.level]);return this.rand()<c*(this.has(t,"lock")?.3:1)}foul(t,e){let n=this.ball,s=e.team,r=s?-1:1,o=this.inBox(e.x,e.z,t.team),a=o?0:ge(n.x,-ot+.6,ot-.6),l=o?r*(N-vM):ge(n.z,-N+2.4,N-2.4),c=zt(a,r*N-l),A=o||c<14.5&&l*r>2;n.owner=null,n.shot=null,n.target=null,n.air=!1,n.curl=0,n.vx*=.4,n.vz*=.4,this.want=null,e.act={type:"fall",t:0,len:1.45,side:this.rand()<.5?1:-1},e.near=0,this.phase="dead",this.pt=0,this.next={kind:o?"penalty":"freekick",team:s,x:a,z:l,direct:A,wait:1.55},this.count=this.count||{throw:0,corner:0,goalkick:0};let f=this.next.kind+(A&&!o?"!":"");this.count[f]=(this.count[f]||0)+1;for(let u of this.p)u.go=null,u.run=0;this.say("foul",{by:t.id,on:e.id,team:s,kind:this.next.kind,direct:A})}stage(t){let e=t.team?-1:1,n=e,s=this.ball,r=d=>g=>this.p[d*Xe+g],o=r(t.team),a=r(1-t.team),l=a(Xe-1),c=o(Xe-1),A=new Set([t.p,l,c]);s.x=t.x,s.z=t.z,s.y=ct,s.vx=s.vy=s.vz=0;let f=(d,g,m)=>{d.x=ge(g,-ot+.5,ot-.5),d.z=ge(m,-N+.4,N-.2),d.hold=[d.x,d.z],A.add(d)};c.x=0,c.z=-e*(N-3),c.hold=[c.x,c.z];let u=[2,4,8,9,3].map(o).filter(d=>d!==t.p),h=[0,5,3,6,7,8,9].map(a);if(t.kind==="penalty"){let d=N-Nh[1]-.7;u.forEach((g,m)=>f(g,[-4.4,4.6,-1.5,1.9,.2][m],n*(d-(m>2?.9:0)))),h.slice(0,5).forEach((g,m)=>f(g,[-2.9,3.2,.4,5.9,-5.8][m],n*(d-m%2*.5))),f(l,0,n*(N-.28)),this.wall=null}else{let d=Ee(t.x)||1,g=n*N,m=d*Jt*.62,p=En(m-t.x,g-t.z),w=zt(t.x,g-t.z)<9.5?3:2,v=t.x+ui(p)*Bd,y=t.z+As(p)*Bd,M=[2,3,4].slice(0,w).map(x=>h[x]);M.forEach((x,T)=>{let L=(T-(w-1)/2)*.56;f(x,v+As(p)*L,y-ui(p)*L)}),this.wall={men:M,t:.9,x:v,z:y};let S=[[-d*4.2,N-3],[d*4.6,N-4.4],[-d*6.4,N-6],[d*6.8,N-6.6]];u.slice(0,4).forEach((x,T)=>f(x,S[T][0],n*S[T][1])),h.filter(x=>!M.includes(x)).forEach((x,T)=>{let L=u[T];L&&T<4&&f(x,L.x+d*.6,L.z+n*.6)}),f(l,-d*.55,n*(N-.65))}for(let d of this.p)if(!A.has(d)){let[g,m]=this.post(d,d.team!==t.team),p=g-t.x,w=m-t.z,v=zt(p,w)||1,y=t.kind==="penalty"&&this.inBox(g,m,1-t.team);f(d,v<3.2?t.x+p/v*3.4:g,y?n*(N-Nh[1]-1.6):v<3.2?t.z+w/v*3.4:m)}for(let d of this.p)d.vx=d.vz=0,d.v=0,d.act=null,d.yaw=En(t.x-d.x,t.z-d.z)}line(t,e,n,s){let r=this.ball,o=this.dir(t)*N,a=this.wall,{style:l}=this.aimAt(t,e,n,s),c=zt(e-r.x,o-r.z),A=this.might(t).shot,f=(l==="chip"?rt(8.5,11,s):l==="curl"?rt(12,16.5,s):rt(14,22,s))*(1+.18*A),u=c/f;if(!a||l==="chip"||n<1)return null;let h=!1;for(let p of a.men)this.lane({x:r.x,z:r.z},{x:e,z:o},p)<.55&&(h=!0);if(!h)return null;let d=Bd/c,g=d*u,m=ge(2*(2.12-ct-(n-ct)*d)/(g*(u-g)),Sn,46);return{T:u,g:m,style:"laces"}}path(t,e,n,s,r=22){let o=this.set&&this.set.direct&&this.line(t,e,n,s);if(!o)return super.path(t,e,n,s,r);let a=this.ball,l=this.dir(t)*N,c=[];for(let A=0;A<=r;A++){let f=o.T*A/r;c.push([a.x+(e-a.x)*A/r,le(ct*.7,ct+((n-ct)/o.T+o.g*o.T/2)*f-o.g*f*f/2),a.z+(l-a.z)*A/r])}return{style:"dip",pts:c,foot:0}}reach(t,e){let n=super.reach(t,e),s=this.ball;if(s.dip&&e.saved){let r=zt(s.vx,s.vz)||1,o=le(.14,e.when-e.t-.28/r);n.G[1]=ge(s.y+s.vy*o-(Sn+s.dip)/2*o*o,ct,ne-.1)}return n}free(t,e,n){let s=this.ball,r=e.shot,o=n.kind==="freekick"?this.line(t,r.tx,r.ty,r.pow):null;super.strikeBall(t,e);let a=s.shot;if(a){if(s.last=t,o){let l=a.goal,c=o.T;s.curl=0,s.vx=(r.tx-s.x)/c,s.vz=(l-s.z)/c,s.dip=o.g-Sn,s.vy=(r.ty-s.y)/c+o.g*c/2,a.T=c}if(this.wall)for(let l of this.wall.men)l.cool=.7,l.act={type:"hop",t:-.06-this.rand()*.05,len:.62};if(n.kind==="freekick"&&a.saved&&this.rand()<.42*Ln((ee(r.tx)-1.1)/.8)*(1+.3*le(0,this.might(t).shot))*(t.team?.8:[1.3,1,.8][this.level])&&(a.saved=!1,a.dive.mx*=.55,a.dive.at+=.08),n.kind==="penalty"&&ee(r.tx)<Jt&&r.ty<ne){let l=a.keeper,c=this.ai[l.team].gk,A=ee(r.tx)<.5?0:Ee(r.tx),f=this.guess,u;l.team===0&&!this.auto?u=f?f===A||!A?.72:.06:.25+.15*c:u=(this.rand()<.5||!A?.25+.55*c:.03)*(1-.25*le(0,this.might(t).shot))*[.7,1,1.1][this.level],r.ty>1.45&&(u*=.55),ee(r.tx)>Jt-.55&&(u*=.7);let h=a.saved;if(a.saved=this.rand()<u,a.saved&&!h)a.dive.at=le(.02,a.when-.34),a.dive.mx/=.55;else if(!a.saved){let d=l.team===0&&f?f:this.rand()<.5?A||1:-(A||1);d!==A&&(a.dive.dir=d*(l.team?-1:1),a.dive.mx=d*2.2),a.dive.at=.05}}}}pickTaker(t){if(t.direct)return this.p[t.team*Xe+1];if(t.kind==="goalkick")return this.p[t.team*Xe+Xe-1];let e=null,n=1e9;for(let s of this.p)if(s.team===t.team&&!s.gk&&!(t.kind==="corner"&&s.i===0)){let r=zt(s.x-t.x,s.z-t.z);r<n&&(n=r,e=s)}return e}dead(t){let e=this.next,n=this.ball,s=e.team?-1:1,r=e.wait||.95;if(this.pt<r-.35)return;if(!e.p){let a=e.p=this.pickTaker(e),l=e.kind==="throw"?-Ee(e.x):e.kind==="corner"?-Ee(e.x)*.8:0,c=e.kind==="throw"?0:e.kind==="corner"?-Ee(e.z)*.35:s;e.face=e.direct?En(-e.x,s*N-e.z):En(l,c);let A=e.kind==="throw"?-.12:.38;e.px=e.x-ui(e.face)*(e.kind==="throw"?.12:A),e.pz=e.z-As(e.face)*(e.kind==="throw"?0:A);for(let f of this.p)f.act&&f.act.type!=="stumble"&&f.act.type!=="fall"&&(f.act=null),f.cool=0}let o=e.p;if(e.kind==="corner"&&this.pt>.95&&!e.cut){e.cut=!0,this.say("cut"),n.x=e.x,n.z=e.z,n.y=ct,n.vx=n.vz=n.vy=0;let a=Ee(e.z),l=Ee(e.x),c=[[l*1.7,N-4.6],[-l*2.4,N-5],[-l*.3,N-8.8],[l*.9,N-6.6],[-l*3.6,N-7.6]],A=[],f=new Set([o]);for(let h of[1,2,4,9,8,5]){let d=this.p[e.team*Xe+h];if(d!==o&&A.length<5){let g=c[A.length];d.x=g[0],d.z=a*g[1],A.push(d),f.add(d)}}let u=0;for(let h of[0,5,3,6,7,8,9]){let d=this.p[(1-e.team)*Xe+h];if(f.add(d),u<5){let g=A[u++];d.x=g.x*.85+.3,d.z=g.z+a*.9}else u++===5?(d.x=l*ot*.42,d.z=a*(N-3.4)):(d.x=l*2.3,d.z=a*(N-1.2))}for(let h of this.p)if(h.gk)h.x=h.team===e.team?0:l*.4,h.z=h.team===e.team?-a*(N-3):a*(N-.9);else if(!f.has(h)){let[d,g]=this.post(h,h.team!==e.team);h.x=d,h.z=g}for(let h of this.p)h.vx=h.vz=0,h.yaw=En(e.x-h.x,e.z-h.z);o.x=e.px,o.z=e.pz}e.direct&&this.pt>r&&!e.cut&&(e.cut=!0,this.say("cut"),this.stage(e),o.x=e.px,o.z=e.pz),this.pt>r&&!e.down&&(e.down=!0,Object.assign(n,{x:e.x,y:ct,z:e.z,vx:0,vy:0,vz:0})),this.pt>r&&(zt(o.x-e.px,o.z-e.pz)<.2||this.pt>r+2.5)&&(o.x=e.px,o.z=e.pz,o.vx=o.vz=0,o.yaw=e.face,o.act=e.kind==="throw"?{type:"throwin",wait:!0,t:0,h:Uh(0,.3)}:null,n.owner=o,n.last=o,n.free=0,n.y=ct,this.set={...e,t:0,due:o.team||this.auto?.7+this.rand()*.8:e.kind==="goalkick"?3.5:e.direct?9:6},this.guess=0,e.direct&&(o.team||this.auto)&&(this.set.due=e.kind==="penalty"?2.2:1.3),e.direct||(this.wall=null),this.next=null,this.phase="play",this.pt=0,!o.team&&!o.gk&&(this.ctl=o.id),this.say("set",{kind:e.kind,team:e.team}))}waiting(t){let e=this.set,n=e.p;if(e.t+=t,n.safe=.5,this.ball.owner!==n){this.set=null;return}e.kind==="penalty"&&n.team&&!this.auto&&this.stick&&ee(this.stick[0])>.35&&(this.guess=Ee(this.stick[0])),!e.gone&&e.t>e.due&&this.take(e.kind==="freekick"?this.rand()<.5?"short":"main":e.kind==="goalkick"?this.rand()<.6?"short":"main":e.kind==="corner"&&this.rand()<.15?"short":"main")}take(t,e=0,n=0){let s=this.set;if(!s||s.gone||s.t<.12)return!1;let r=s.p,o=this.dir(r),a;if(s.direct&&t==="main"||s.direct&&s.t>s.due){let l=this.ai[r.team],c=this.p[(1-r.team)*Xe+Xe-1],A=this.rand()<.35+.6*l.aim,f=s.kind==="penalty"?this.rand()<.5?1:-1:c.x>0?-1:1;return a=s.kind==="freekick"&&this.rand()<.5?this.shoot(r,-f*(A?rt(1.2,Jt-.4,this.rand()):this.rand()*Jt*1.2),A?rt(1.2,1.7,this.rand()):rt(1.1,2.8,this.rand()),rt(.55,.8,this.rand())):this.shoot(r,f*(A?rt(s.kind==="freekick"?1.6:1.1,Jt-.4,this.rand()):this.rand()*Jt*1.15),A?rt(.35,1.5,this.rand()):rt(.3,2.6,this.rand()),rt(.5,.85,this.rand())),a&&(s.gone=!0),a}if(s.kind==="corner"&&t==="main")a=this.cross(r,!1);else{let l=zt(e,n)>.25,c=l||t==="short"?null:this.freest(r,o);if(c||(c=l?this.pick(r,e,n):this.freest(r,0)),!c)return!1;s.kind==="throw"?(r.act={type:"throwin",t:0,C:.3,len:.72,q:c,long:t==="main",h:Uh(0,.3)},r.team||this.stats.passes++,a=!0):a=this.passTo(r,c,t==="main"?"high":"low")}return a&&(s.gone=!0),a}freest(t,e){let n=null,s=-1e9;for(let r of this.p)if(r.team===t.team&&r!==t&&!r.gk){let o=9;for(let c of this.p)c.team!==t.team&&(o=Fn(o,zt(c.x-r.x,c.z-r.z),this.lane(t,r,c)*1.6));let a=zt(r.x-t.x,r.z-t.z),l=Fn(o,4)+(e?ge((r.z-t.z)*e,-6,9)*.3:0)-(e?0:a*.12)-(a<2?2:0);l>s&&(s=l,n=r)}return n}letGo(t,e){let n=this.ball,s=e.q,r=e.h,[o,a]=this.fwd(t);n.owner=null,n.last=t,t.cool=.8,n.free=.12,n.x=t.x+o*r[1],n.z=t.z+a*r[1],n.y=r[0]+.05,n.curl=0,n.shot=null,n.landed=!1;let l=zt(s.x-n.x,s.z-n.z),c=ge(l/(e.long?9.5:8.2),.4,1.15),A=s.x+s.vx*c*.8,f=s.z+s.vz*c*.8,u=zt(A-n.x,f-n.z),h=Fn(1,10.5/u);A=n.x+(A-n.x)*h,f=n.z+(f-n.z)*h,n.vx=(ge(A,-ot+.6,ot-.6)-n.x)/c,n.vz=(ge(f,-N+1,N-1)-n.z)/c,n.vy=(.35-n.y)/c+Sn*c/2,n.target=s,n.passT=0,this.reads();for(let d of this.p)d.go=null,d.mind=null;n.air=!0,n.fid=++this.fid,this.set=null,this.say("throw")}keeper(t,e){if(this.set&&(this.set.p===t||this.set.direct)){let o=t.hold;if(t.mx=t.mz=0,t.face=En(this.ball.x-t.x,this.ball.z-t.z),o&&this.set.p!==t){let a=o[0]+ui(this.t*2.6)*.18-t.x;t.mx=ge(a*3,-1,1),t.top=1.6}return}let n=this.ball,s=this.dir(t),r=this.ai[t.team];if(n.air&&!n.owner&&!n.shot&&!t.act&&n.last&&n.last.team!==t.team&&this.F&&(t.come!==n.fid&&(t.come=n.fid,t.claim=this.rand()<.1+.52*r.gk),t.claim))for(let[o,a,l,c]of this.F){if(l<1.15||l>2.4||o<.2||ee(a)>3.1||ee(-s*N-c)>3.6)continue;let A=zt(a-t.x,c-t.z);if(A<=.3+le(0,o-.12)*4.6){o<=Fh+e?t.act={type:"claim",t:le(0,Fh-o),C:Fh,len:Fh+.55,bx:a,by:l,bz:c,px:a-ui(En(n.x-a,n.z-c))*.18,pz:c-As(En(n.x-a,n.z-c))*.18,face:En(n.x-a,n.z-c),lift:ge(l-1.75,0,.5),hit:!1}:(t.top=4.6,t.mx=(a-t.x)/(A||1),t.mz=(c-t.z)/(A||1),t.face=En(n.x-t.x,n.z-t.z));return}}super.keeper(t,e)}spot(t,e){return e.first?[e.bx,e.bz]:super.spot(t,e)}action(t,e){let n=t.act,s=this.ball;if(n.type==="fall"||n.type==="hop"){n.type==="hop"&&(t.hop=n.t>0?.3*le(0,ui(mg*Fn(1,n.t/n.len))):0),n.t>=n.len&&(t.act=null,t.hop=0);return}if((n.type==="poke"||n.type==="slide")&&this.judge(t,n)){n.done=!0,this.foul(t,s.owner);return}if(n.type==="throwin"){if(n.wait){n.h=Uh(0,.3);return}n.h=Uh(n.t,n.C),t.yaw+=Ke(t.yaw,En(n.q.x-t.x,n.q.z-t.z))*(1-Er(-e*12)),!n.hit&&n.t>=n.C&&(n.hit=!0,s.owner===t&&this.letGo(t,n)),n.t>=n.len&&(t.act=null);return}if(!n.first&&n.type!=="claim")return(n.type==="poke"||n.type==="slide")&&!s.owner&&s.free>0&&s.last&&s.last.team!==t.team&&n.t<n.len?void 0:super.action(t,e);if(n.face!==void 0&&(t.yaw+=Ke(t.yaw,n.face)*(1-Er(-e*(n.t<n.C?16:2)))),!n.hit&&n.t>=n.C){n.hit=!0;let r=zt(s.x-n.bx,s.y-n.by,s.z-n.bz);!s.owner&&!s.shot&&r<.55?n.type==="claim"?this.gather(t,n):this.duel(t,n):n.lost=!0}n.t>=(n.type==="strike"?no.volley:n.len)&&(t.act=null)}duel(t,e){let n=this.ball,s=a=>{let l=a.act&&a.act.q||1;return(.55+this.rand())*(a.team?.62+.62*this.ai[1].tackle:[1.5,1.25,1.05][this.level]*(1+.25*le(0,this.might(a).shot))*(this.has(a,"sky")?1.6:1))*(l<1?.75:1)},r=t,o=s(t);for(let a of this.p){let l=a.act;if(a.team!==t.team&&l&&l.first&&!l.hit&&l.C-l.t<.13&&zt(l.bx-e.bx,l.bz-e.bz)<1){let c=s(a);c>o&&(o=c,r=a)}}if(r!==t){e.lost=!0;return}for(let a of this.p)a!==t&&a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);this.play(t,e)}play(t,e){let n=this.ball,s=this.dir(t),r=e.type==="header",o=this.ai[t.team],a=le(0,this.might(t).shot);n.owner=null,n.last=t,n.curl=0,n.shot=null,n.target=null,n.air=!1,n.landed=!1,n.free=.1,t.cool=.4,this.want=null;let[l]=t===this.p[this.ctl]&&!this.auto?this.stick||[0]:[0];if(!t.team&&r&&this.aerial.headers++,!t.team&&!r&&e.rise>.27&&this.aerial.volleys++,e.kind==="shot"){let c=this.p[(1-t.team)*Xe+Xe-1],A=s*N,f=zt(n.x,A-n.z),u=ee(l)>.35?Ee(l):Ee(n.x-c.x)*-1||1,h=t.team?.35+.6*o.aim:(e.q<1?.45:[.92,.82,.74][this.level]+.12*a)+(this.has(t,"sky")&&r?.12:0),d=()=>this.rand()+this.rand()-1,g=(r?.62+.075*f:.46+.06*f)*(1.35-h),m=u*rt(.75,Jt-.42,h*(.6+.4*this.rand()))+d()*g*1.9,p=le(.14,(r?this.rand()<.6?.45:1.35:.65)+d()*g*1.15),w=(r?rt(11,14.5,h):rt(16,22,h))*(1+.12*a),v=le(.16,f/w);n.vx=(m-n.x)/v,n.vz=(A-n.z)/v,n.vy=(p-n.y)/v+Sn*v/2,n.shot={by:t.id,team:t.team,tx:m,ty:p,T:v,t:0,goal:A,style:r?"header":e.rise>.27?"volley":"laces"},t.team||this.stats.shots++,this.say("shot",{p:t.id,style:n.shot.style,pow:r?.45:.8,kmh:Math.round(w*4.2)}),this.plan(n.shot,f);let y=n.shot;ee(m)<Jt&&p<ne&&y.dive&&!y.saved&&this.rand()<(.1+.46*this.ai[1-t.team].gk)*(1-.35*(e.q<1?0:h))*(1-.25*a)*(t.team?1:[.6,1,1.1][this.level])&&(y.saved=!0,y.dive.at=le(.02,y.when-.34),y.dive.mx/=.55)}else if(e.kind==="pass"){let[c,A]=this.stick||[0,0],f=this.pick(t,c,A)||this.nearest(t.team,t.x,t.z,t),u=zt(f.x-n.x,f.z-n.z),h=ge(u/9.5,.3,1.1);n.vx=(f.x+f.vx*h*.8-n.x)/h,n.vz=(f.z+f.vz*h*.8-n.z)/h,n.vy=(ct-n.y)/h+Sn*h/2,n.target=f,n.passT=0,t.team||this.stats.passes++,this.reads(),this.say("pass",{p:t.id,head:r})}else{let c=e.face+(this.rand()-.5)*.7,A=rt(7,10,this.rand());n.vx=ui(c)*A,n.vz=As(c)*A,n.vy=rt(2.6,4.4,this.rand()),n.air=!0,n.fid=++this.fid;for(let f of this.p)f.mind=null;this.reads(),this.say("pass",{p:t.id,head:r,clear:!0})}}reads(){for(let t of this.p)t.reads=this.rand()<this.ai[t.team].cut}gather(t,e){let n=this.ball,s=this.ai[t.team],r=9;for(let a of this.p)a.team!==t.team&&!a.gk&&(r=Fn(r,zt(a.x-t.x,a.z-t.z)));for(let a of this.p)a.act&&a.act.first&&!a.act.hit&&(a.act.hit=a.act.lost=!0);if(this.aerial.claims++,n.air=!1,this.rand()<.35+.5*s.gk-(r<.8?.35:0)){this.catchBall(t),t.act.from=e.by;return}n.last=t,n.target=null;let o=t.yaw+(this.rand()-.5)*1.1;n.vx=ui(o)*8,n.vz=As(o)*8,n.vy=4.2,n.curl=0,n.free=.15,n.fid=++this.fid,this.say("save",{p:t.id,punch:!0})}strikeBall(t,e){let n=e.pass,s=this.ball,r=this.set;if(r&&r.p===t){this.set=null;for(let f of this.p)f.hold=null;if(r.direct&&e.shot)return this.free(t,e,r);this.wall=null}if(!n)return super.strikeBall(t,e);if(!n.cross){super.strikeBall(t,e),s.free=.12,n.loft&&this.fly(n.q,!1),s.landed=!1;return}s.owner=null,s.last=t,t.cool=.35,s.free=.2,s.shot=null,s.y=ct,s.landed=!1;let o=(1-.7*le(0,this.might(t).pass))*(t.team?1.1-this.ai[1].aim*.6:[.35,.6,.8][this.level]),a=n.x+(this.rand()-.5)*o*1.6,l=n.z+(this.rand()-.5)*o*1.6,c=zt(a-s.x,l-s.z),A=n.low?c/13:le(.62,c/10.8);s.curl=n.low?0:-Ee(s.x)*2.2*(c/9),s.vx=(a-s.x)/A-s.curl*A/2,s.vz=(l-s.z)/A,s.vy=n.low?.6:(1.66-ct)/A+Sn*A/2,this.fly(n.q,n.low),this.reads(),this.say("cross",{p:t.id,low:n.low})}move(t,e){let n=t.act,s=this.set,r=t.x,o=t.z;if(n&&n.type==="fall"){let h=Er(-e*3.2);t.vx*=h,t.vz*=h,t.x=ge(t.x+t.vx*e,-ot+.32,ot-.32),t.z=ge(t.z+t.vz*e,-N+.32,N-.32),t.v=0,t.lean*=.9;return}if(n&&n.type==="hop"){t.vx=t.vz=t.v=0;return}if(s&&s.p===t&&!(n&&n.type==="strike")){t.vx=t.vz=0,t.v=0,t.x=s.px,t.z=s.pz,(!n||n.wait)&&(t.yaw+=Ke(t.yaw,s.face)*(1-Er(-e*10))),t.lean*=.9;return}if(this.phase==="dead"&&this.next&&this.next.p&&this.next.direct&&!n)t.mx=t.mz=0;else if(this.phase==="dead"&&this.next&&this.next.p&&!n){let h=this.next;if(h.p===t){let d=h.px-t.x,g=h.pz-t.z,m=zt(d,g),p=Fn(6.6,m*4+.4),w=1-Er(-e*9);t.vx+=(d/(m||1)*p-t.vx)*w,t.vz+=(g/(m||1)*p-t.vz)*w,t.x+=t.vx*e,t.z+=t.vz*e,t.v=zt(t.vx,t.vz),t.yaw+=Ke(t.yaw,t.v>.8?En(t.vx,t.vz):h.face)*(1-Er(-e*11));return}if(!t.gk&&h.kind!=="corner")this.shape(t,t.team!==h.team);else if(t.gk){let d=this.dir(t),g=-t.x,m=-d*(N-1.2)-t.z,p=zt(g,m);t.top=3,t.mx=p>.2?g/p:0,t.mz=p>.2?m/p:0}}if(!n||!(n.first||n.type==="claim")){if(super.move(t,e),ee(r)>ot-.32&&(t.x=Ee(r)*le(ot-.32,ee(r)-3*e)),ee(o)>N-.32&&(t.z=Ee(o)*le(N-.32,ee(o)-3*e)),s&&t.team!==s.team){let h=t.x-s.x,d=t.z-s.z,g=zt(h,d)||1,m=2.4-g;if(m>0){let p=Fn(m,4*e);t.x=ge(t.x+h/g*p,-ot+.32,ot-.32),t.z=ge(t.z+d/g*p,-N+.32,N-.32)}}return}let a=n.t<n.C&&!n.hit,l=t.vx,c=t.vz,A,f;if(a){let h=le(.035,n.C-n.t);A=(n.px-t.x)/h,f=(n.pz-t.z)/h;let d=zt(A,f),g=6.4;d>g&&(A*=g/d,f*=g/d)}else{let h=n.type==="claim"?.2:1.1;A=ui(n.face)*h,f=As(n.face)*h}let u=1-Er(-e*(a?26:6));t.vx+=(A-t.vx)*u,t.vz+=(f-t.vz)*u,t.x=ge(t.x+t.vx*e,-ot+.32,ot-.32),t.z=ge(t.z+t.vz*e,-N+.32,N-.32),t.v=zt(t.vx,t.vz),t.lean*=Er(-e*6)}contest(t){if(this.set)return;{let a=this.ball.owner;if(a&&!a.gk&&!(a.safe>0))for(let l of this.p)l.team!==a.team&&this.has(l,"lock")&&zt(l.x-a.x,l.z-a.z)<.8&&!this.busy(l)&&(l.near+=t*.9)}let e=this.ball,n=e.owner,s=e.y,r=e.shot;if(super.contest(t),r&&!e.shot&&!e.owner)for(let a of this.p)a.blocked===r&&(e.last=a);let o=e.owner;if(!(!o||o===n)&&(s>.45&&!o.gk&&(e.drop={y:s,v:0}),e.air=!1,o===this.p[this.ctl]&&!this.auto&&this.want)){let a=this.want.kind;this.want=null;let[l,c]=this.stick||[0,0];if(a==="pass")this.pass(o,l,c,"low");else{let A=this.p[Xe+Xe-1],f=ee(l)>.35?Ee(l):-Ee(A.x-o.x*.25)||1;this.shoot(o,f*1.75,.35+this.rand()*.7,.8)}}}moveBall(t){let e=this.ball,n=this.set,s=e.shot,r=s&&s.met;if(n&&e.owner===n.p&&!(n.p.act&&n.p.act.type==="strike")){let a=n.p.act;if(e.px=e.x,e.py=e.y,e.pz=e.z,a&&a.type==="throwin"){let[l,c]=this.fwd(n.p);e.x=n.p.x+l*a.h[1],e.z=n.p.z+c*a.h[1],e.y=a.h[0]+.05}else e.x=n.x,e.z=n.z,e.y=ct;e.vx=e.vy=e.vz=0;return}if(e.owner||(e.drop=null),super.moveBall(t),s&&!r&&s.met&&!e.owner&&ee(e.x)>1.1&&this.rand()<.5){let a=Ee(s.goal),l=Ee(e.x);e.vx=l*rt(6,8.5,this.rand()),e.vz=a*rt(1.2,2.4,this.rand()),e.vy=rt(1.2,2.6,this.rand())}let o=e.drop;o&&(o.v-=Sn*t,o.y+=o.v*t,o.y<=ct?e.drop=null:e.y=o.y)}sub(t){let e=this.ball;{let o=zt(e.vx,e.vy,e.vz);if(!(o<48)){let a=o>0&&o<1e9?48/o:0;e.vx=e.vx*a||0,e.vy=e.vy*a||0,e.vz=e.vz*a||0}}if(this.inNet||this.cage)return super.sub(t);e.dip&&e.shot?e.vy-=e.dip*t:e.dip=0,e.vy-=Sn*t,e.curl&&(e.vx+=e.curl*t),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let n=ee(e.z),s=ee(e.x),r=Ee(e.z);if(this.wall&&e.shot)for(let o of this.wall.men){let a=o.hop||0;if(zt(e.x-o.x,e.z-o.z)<.34&&e.y<1.58+a&&e.y>a-.06){e.vx=e.vx*-.2+(this.rand()-.5)*4,e.vz*=-.28,e.vy=rt(1,3,this.rand()),e.curl=0,e.dip=0,e.shot=null,e.last=o,e.free=.1,this.wall=null,this.say("block",{wall:!0});break}}if(e.y<ct&&(e.y=ct,e.vy<-1.1?(this.say("bounce",{v:-e.vy}),e.vy*=-.6,e.vx*=.88,e.vz*=.88):e.vy=0,e.curl*=.4,e.landed=!0),e.y<=ct+.01){let o=zt(e.vx,e.vz),a=le(0,o-(this.phase==="dead"?3.2:2)*t)/(o||1);e.vx*=a,e.vz*=a}if(e.mouth){if(n<N-ct){e.mouth=!1;return}s>Jt-ct&&(e.x=Ee(e.x)*(Jt-ct),e.vx*=-.4),e.y>ne-ct&&(e.y=ne-ct,e.vy*=-.3),n>N+ct&&(e.mouth=!1,this.phase==="play"?this.goal(r>0?0:1):(e.z=r*(N-ct),e.vz*=-.5));return}if(n>N-ct&&n<N+ct&&e.vz*r>0){let o=ee(s-Jt)<ct+.05&&e.y<ne+ct,a=ee(e.y-ne)<ct+.05&&s<Jt;if(o||a){let l=zt(e.vx,e.vy,e.vz);o?(e.vx=(s>Jt?1:-1)*Ee(e.x)*le(1.5,l*.4),e.vz=-r*ee(e.vz)*.6):(e.vy=(e.y>ne?1:-1)*le(1.5,l*.35),e.vz=-r*ee(e.vz)*.55),e.z=r*(N-ct),e.curl=0,e.shot=null,this.say("post",{v:l});return}if(s<Jt&&e.y<ne){e.mouth=!0;return}}n>N&&n<N+gM+ct&&s<Jt+ct&&e.y<ne+ct&&(e.y>ne-.35?(e.y=ne+ct,e.vy=ee(e.vy)*.2,e.vz+=r*.6*t*20):s>Jt-.25&&(e.x=Ee(e.x)*(Jt+ct),e.vx=Ee(e.x)*ee(e.vx)*.3)),n>N+ct?this.leave(!0):s>ot+ct&&this.leave(!1),ee(e.x)>ot+gg-ct&&(e.x=Ee(e.x)*(ot+gg-ct),ee(e.vx)>2&&this.say(e.y<1.05?"wall":"fence",{v:zt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vx*=-.4,e.vz*=.7),ee(e.z)>N+vg-ct&&(e.z=Ee(e.z)*(N+vg-ct),ee(e.vz)>2&&this.say(e.y<1.05?"wall":"fence",{v:zt(e.vx,e.vz),x:e.x,y:e.y,z:e.z}),e.vz*=-.4,e.vx*=.7)}},kh=class extends Pd{get cage(){return!0}};var ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},xM=new Yr(-1,1,1,-1,0,1),Rd=class extends ke{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}},yM=new Rd,Tr=class{constructor(t){this._mesh=new Me(yM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Oh=class extends Ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=js.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Tr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zl=class extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gh=class extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Hh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new bt);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oh(ga),this.copyPass.material.blending=qs,this.timer=new Ml}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zl!==void 0&&(o instanceof Zl?n=!0:o instanceof Gh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vh=class extends Ni{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var xg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var va=class i extends Ni{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let f=new sn(r,o,{type:yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+A,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new sn(r,o,{type:yn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+A,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=xg;this.highPassUniforms=js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=js.clone(ga.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader,premultipliedAlpha:!0,blending:br,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new Tr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Oe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};va.BlurDirectionX=new bt(1,0);va.BlurDirectionY=new bt(0,1);var jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Qh=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=js.clone(jl.uniforms),this.material=new $o({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new Tr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===El?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Cs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=a;let c=0;for(let A=0;A<i.length;++A){let f=i[A],u=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,A),c+=d}}if(e){let A=0,f=[];for(let u=0;u<i.length;++u){let h=i[u].index;for(let d=0;d<h.count;++d)f.push(h.getX(d)+A);A+=i[u].attributes.position.count}l.setIndex(f)}for(let A in r){let f=yg(r[A]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,f)}for(let A in o){let f=o[A][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let u=0;u<f;++u){let h=[];for(let g=0;g<o[A].length;++g)h.push(o[A][g][u]);let d=yg(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(d)}}}return l}function yg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let A=i[c];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=A.gpuType),s!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let o=new t(r),a=new xe(o,e,n),l=0;for(let c=0;c<i.length;++c){let A=i[c];if(A.isInterleavedBufferAttribute){let f=l/e;for(let u=0,h=A.count;u<h;u++)for(let d=0;d<e;d++){let g=A.getComponent(u,d);a.setComponent(u+f,d,g)}}else o.set(A.array,l);l+=A.count*e}return s!==void 0&&(a.gpuType=s),a}var $l=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ws(s);return n&&(r.colorSpace=Rn),r.anisotropy=8,r};function Id(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var wM="Lilita One, Arial Black, sans-serif";function _M(){let t=ot*2*92+128,e=N*2*92+128;return $l(t,e,n=>{n.fillStyle="#1b2250",n.fillRect(0,0,t,e),n.save(),n.translate(t/2,e/2),n.scale(92,92),n.beginPath(),n.rect(-ot,-N,ot*2,N*2),n.clip();let s=n.createLinearGradient(0,-N,0,N);s.addColorStop(0,"#1c6fd6"),s.addColorStop(.5,"#2a56cf"),s.addColorStop(1,"#1c6fd6"),n.fillStyle=s,n.fillRect(-ot,-N,ot*2,N*2);let r=(l,c)=>{n.fillStyle=l,n.beginPath(),c(),n.closePath(),n.fill()};r("#13b6c9",()=>{n.moveTo(-ot,-N),n.lineTo(-1,-N),n.bezierCurveTo(-1,-8,-5,-7,-ot,-2.5)}),r("#13b6c9",()=>{n.moveTo(ot,N),n.lineTo(1,N),n.bezierCurveTo(1,8,5,7,ot,2.5)}),r("#ff5d73",()=>{n.moveTo(ot,-N),n.lineTo(3.2,-N),n.bezierCurveTo(3.4,-10,6,-9.4,ot,-6.4)}),r("#ff5d73",()=>{n.moveTo(-ot,N),n.lineTo(-3.2,N),n.bezierCurveTo(-3.4,10,-6,9.4,-ot,6.4)}),n.lineWidth=.5,n.strokeStyle="#ffc93c";for(let l of[1,-1])n.beginPath(),n.moveTo(-1.6*l,-N*l),n.bezierCurveTo(-1.6*l,-8.4*l,-5.4*l,-7.6*l,-ot*l,-3.2*l),n.stroke();n.fillStyle="#2146b8",n.beginPath(),n.arc(0,0,3,0,7),n.fill(),n.save(),n.rotate(-.35),n.fillStyle="#ffc93c",n.beginPath();for(let[l,c]of[[.75,-2.5],[-1.25,.3],[-.1,.3],[-.75,2.5],[1.3,-.5],[.15,-.5]])n.lineTo(l,c);n.closePath(),n.fill(),n.restore(),n.strokeStyle="#fff",n.lineWidth=.09;let o=(...l)=>{n.beginPath(),n.moveTo(l[0],l[1]);for(let c=2;c<l.length;c+=2)n.lineTo(l[c],l[c+1]);n.stroke()};n.strokeRect(-ot+.12,-N+.12,ot*2-.24,N*2-.24),o(-ot,0,ot,0),n.beginPath(),n.arc(0,0,3,0,7),n.stroke();for(let l of[1,-1])n.beginPath(),n.ellipse(0,N*l,4.4,4,0,l>0?Math.PI:0,l>0?Math.PI*2:Math.PI),n.fillStyle="rgba(12,22,70,.35)",n.fill(),n.stroke(),n.fillStyle="#fff",n.beginPath(),n.arc(0,(N-5.4)*l,.12,0,7),n.fill();let a=Id(5);for(let l=0;l<900;l++){n.globalAlpha=.02+a()*.05,n.strokeStyle=a()<.6?"#fff":"#0a1030",n.lineWidth=.01+a()*.03;let c=(a()-.5)*16,A=(a()-.5)*28,f=a()*7,u=.2+a()*.9;n.beginPath(),n.moveTo(c,A),n.quadraticCurveTo(c+Math.cos(f)*u*.5+.1,A+Math.sin(f)*u*.5,c+Math.cos(f)*u,A+Math.sin(f)*u),n.stroke()}for(let l=0;l<260;l++)n.globalAlpha=.03+a()*.03,n.fillStyle=a()<.5?"#071030":"#fff",n.beginPath(),n.ellipse((a()-.5)*16,(a()-.5)*28,.2+a()*1.3,.1+a()*.6,a()*3,0,7),n.fill();n.globalAlpha=1,n.restore()})}var bM=()=>$l(128,128,i=>{i.clearRect(0,0,128,128),i.strokeStyle="#dfe8f5",i.lineWidth=5,i.beginPath();for(let t of[-64,0,64,128])i.moveTo(t,0),i.lineTo(t+128,128),i.moveTo(t+128,0),i.lineTo(t,128);i.stroke()}),MM=()=>$l(64,64,i=>{i.clearRect(0,0,64,64),i.strokeStyle="#fff",i.lineWidth=6,i.strokeRect(0,0,64,64)});function SM(i,t){return $l(2048,128,(e,n,s)=>{let r=0;i.forEach((o,a)=>{let l=n/i.length;e.fillStyle=t[a%t.length][0],e.fillRect(r,0,l+1,s),e.fillStyle=t[a%t.length][1],e.font="400 84px "+wM,e.textAlign="center",e.textBaseline="middle",e.fillText(o,r+l/2,s/2+4,l-30),r+=l}),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(0,0,n,10)})}var Wh="vec3 sky(vec3 d){float y=max(d.y,-.02);vec3 top=vec3(.035,.055,.20),mid=vec3(.16,.13,.42),low=vec3(.98,.42,.34),hor=vec3(1.0,.70,.42);vec3 c=mix(hor,low,smoothstep(.0,.10,y));c=mix(c,mid,smoothstep(.05,.30,y));c=mix(c,top,smoothstep(.24,.75,y));float s=max(dot(d,normalize(vec3(-1.15,.05,1.))),0.);c+=vec3(1.,.55,.25)*pow(s,14.)*.55+vec3(1.,.8,.5)*pow(s,420.)*2.;return c;}";function EM(){let i=new Oe({side:xn,depthWrite:!1,fog:!1,uniforms:{k:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Wh+`varying vec3 d;uniform float k;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=sky(v);if(v.y>.01){vec2 u=v.xz/(v.y+.12)*vec2(1.,.55);float f=n(u*1.6)*.5+n(u*3.4+4.)*.3+n(u*7.+9.)*.2;float cl=smoothstep(.50,.80,f)*smoothstep(.02,.16,v.y)*smoothstep(.8,.3,v.y);c=mix(c,mix(vec3(1.,.52,.42),vec3(.38,.24,.52),smoothstep(.08,.4,v.y)),cl*.75);vec2 g=floor(v.xz/(v.y+.3)*90.);float st=step(.9965,h(g))*smoothstep(.25,.6,v.y);c+=st*.7;}gl_FragColor=vec4(c*k,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),t=new Me(new ys(1,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function TM(){let i=Id(11),t=[],e=90;for(let o=0;o<e;o++){let a=(i()*1.5-.75)*Math.PI,l=48+i()*60,c=6+Math.pow(i(),2)*34*(l/80),A=5+i()*8,f=new Wi(A,c,A*.8);f.deleteAttribute("uv");let u=Math.sin(a)*l,h=Math.cos(a)*l;f.rotateY(a+(i()-.5)*.5),f.translate(u,c/2-13,h);let d=f.attributes.position.count,g=new Float32Array(d).fill(i()*100);f.setAttribute("seed",new xe(g,1)),t.push(f)}let n=Cs(t),s=new Oe({fog:!1,vertexShader:"attribute float seed;varying vec3 p;varying vec3 n;varying float s;varying float dz;void main(){p=position;n=normal;s=seed;vec4 v=modelViewMatrix*vec4(position,1.);dz=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:Wh+`varying vec3 p;varying vec3 n;varying float s;varying float dz;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2))+s)*43758.5);}void main(){vec3 q=normalize(n);float u=abs(q.x)>abs(q.z)?p.z:p.x;vec2 c=vec2(u/1.15,p.y/1.45);vec2 f=fract(c),i=floor(c);float w=step(.22,f.x)*step(f.x,.78)*step(.28,f.y)*step(f.y,.80)*step(abs(q.y),.5);float on=step(.52+.2*sin(s),h(i));vec3 base=mix(vec3(.075,.07,.17),vec3(.30,.17,.27),smoothstep(-4.,26.,p.y)*.55+max(0.,dot(q,normalize(vec3(-.35,.1,1.))))*.35);vec3 lit=mix(vec3(1.,.72,.36),vec3(.65,.85,1.),step(.82,h(i+7.)))*(.55+.9*h(i+3.));vec3 col=mix(base,lit,w*on)+w*(1.-on)*vec3(.03,.035,.07);vec3 d=normalize(p-cameraPosition);col=mix(col,sky(vec3(d.x,.03,d.z)),smoothstep(35.,150.,dz)*.62);gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),r=new Me(n,s);return r.frustumCulled=!1,r}function CM(i){let t=lg("crowd"),e=t.attributes.position.count,n=Ph("C");Rh(n,i,"C");for(let d of n)d.updateMatrix();let s=On.names.map(d=>new D(...On.kinds.C.bones[d])),r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e),l=new D,c=new D,A=new D,f=new D,u=new D;for(let d=0;d<e;d++){l.fromBufferAttribute(t.attributes.position,d),f.fromBufferAttribute(t.attributes.normal,d),A.set(0,0,0),u.set(0,0,0);for(let g=0;g<4;g++){let m=t.attributes.skinWeight.getComponent(d,g);if(!m)continue;let p=t.attributes.skinIndex.getComponent(d,g);c.copy(l).sub(s[p]).applyMatrix4(n[p].matrix),A.addScaledVector(c,m),c.copy(f).applyQuaternion(n[p].quaternion),u.addScaledVector(c,m)}A.toArray(r,d*3),u.normalize().toArray(o,d*3),a[d]=t.attributes.za.getX(d)}let h=new ke;return h.setAttribute("position",new xe(r,3)),h.setAttribute("normal",new xe(o,3)),h.setAttribute("zone",new xe(a,1)),h.setIndex(t.index),h}function BM(i,t,e){let n=Id(3),s=new gi,r=e?e.slice():[];if(!e){let u=(h,d)=>{for(let g=0;g<h;g++)n()<.9&&r.push(d(g))};for(let h=0;h<3;h++)for(let d of[-1,1])u(26,g=>[d*(ot+1.5+h*.95),.35+h*.5,-N+1+g*1.07+(n()-.5)*.4,-d*Math.PI/2]);for(let h=0;h<3;h++)u(18,d=>[-ot+.5+d*.93+(n()-.5)*.3,.35+h*.5,N+2.6+h*.95,Math.PI])}for(let u=r.length-1;u>0;u--){let h=n()*(u+1)|0;[r[u],r[h]]=[r[h],r[u]]}r.length=Math.min(r.length,t);let o=[0,1,2].map(u=>{let h=We();return h[_.py]=-.02,u===0&&(h[_.AL]=h[_.AR]=2.7,h[_.AL+1]=h[_.AR+1]=.35,h[_.AL+3]=h[_.AR+3]=.4),u===1&&(h[_.AL]=h[_.AR]=1,h[_.AL+3]=h[_.AR+3]=1.2,h[_.AL+2]=h[_.AR+2]=.7),u===2&&(h[_.AL]=.2,h[_.AR]=2.6,h[_.AR+1]=.3,h[_.AR+3]=.5,h[_.AL+3]=1),CM(h)}),a=new xl;a.onBeforeCompile=u=>{u.uniforms.uT=i.time,u.uniforms.uH=i.hype,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float zone;attribute vec3 iA;attribute vec3 iB;attribute vec3 iC;attribute float iP;uniform float uT,uH;varying vec3 vC;`).replace("#include <begin_vertex>","vec3 transformed=position;float a=uT*(4.5+iP*2.2)+iP*40.;float hop=max(0.,sin(a))*(.02+.30*uH*(.5+iP*.5));transformed.y+=hop;transformed.x+=sin(a*.5)*.05*position.y;vC=zone<.5?iB:zone<1.5?iA:zone<2.5?iC*.6:zone<4.5?iC:iC*.35;"),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;")};let l=["#ffd23f","#ff5d73","#13b6c9","#f4f7fb","#7b4dff","#b6ff2e","#ff8a2b","#1557d6","#e2263c"],c=["#e8b48c","#7a4a2c","#f3c7a5","#c98d5e","#5b3521","#d9a066"],A=["#1a2140","#3a2f55","#20303c","#4a3030"],f=new It;for(let u=0;u<3;u++){let h=r.filter((w,v)=>v%3===u),d=new vr(o[u],a,h.length),g=[new Float32Array(h.length*3),new Float32Array(h.length*3),new Float32Array(h.length*3)],m=new Float32Array(h.length),p=new hn;h.forEach((w,v)=>{p.position.set(w[0],w[1],w[2]),p.rotation.y=w[3]+(n()-.5)*.6,p.scale.setScalar(.92+n()*.2),p.updateMatrix(),d.setMatrixAt(v,p.matrix),f.set(l[n()*l.length|0]).toArray(g[0],v*3),f.set(c[n()*c.length|0]).toArray(g[1],v*3),f.set(A[n()*A.length|0]).toArray(g[2],v*3),m[v]=n()}),d.geometry.setAttribute("iA",new vi(g[0],3)),d.geometry.setAttribute("iB",new vi(g[1],3)),d.geometry.setAttribute("iC",new vi(g[2],3)),d.geometry.setAttribute("iP",new vi(m,1)),d.frustumCulled=!1,s.add(d)}return s}function PM(i,t){let e=r=>new ws(r),n=[],s=MM();s.wrapS=s.wrapT=Vs;for(let r of[1,-1]){let o=[];for(let d of[-Jt,Jt]){let g=new xi(.06,.06,ne,14);g.translate(d,ne/2,0),o.push(g);let m=new xi(.03,.03,_i,8);m.rotateX(Math.PI/2),m.translate(d,.03,r*_i/2),o.push(m);let p=new xi(.03,.03,ne,8);p.translate(d,ne/2,r*_i),o.push(p)}let a=new xi(.06,.06,Jt*2+.12,14);a.rotateZ(Math.PI/2),a.translate(0,ne,0),o.push(a);let l=t(Cs(o),e({color:"#ffffff",roughness:.25,emissive:"#ffffff",emissiveIntensity:.12}),{cs:!0});l.position.z=r*N;let c={hit:{value:new D(0,1,0)},amp:{value:0},ht:{value:9}},A=(d,g,m,p)=>{let w=new ei(d,g,Math.ceil(d*6),Math.ceil(g*6)),v=w.attributes.uv;for(let y=0;y<v.count;y++)v.setXY(y,v.getX(y)*d/.13,v.getY(y)*g/.13);return w},f=Cs([A(Jt*2,ne).translate(0,ne/2,r*_i),A(_i,ne).rotateY(Math.PI/2).translate(Jt,ne/2,r*_i/2),A(_i,ne).rotateY(Math.PI/2).translate(-Jt,ne/2,r*_i/2),A(Jt*2,_i).rotateX(Math.PI/2).translate(0,ne,r*_i/2)]),u=new un({map:s,transparent:!0,side:Dn,opacity:.72,depthWrite:!1});u.onBeforeCompile=d=>{Object.assign(d.uniforms,c),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 hit;uniform float amp,ht;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float dd=distance(position,hit);float bg=amp*(exp(-dd*dd*2.2)*exp(-ht*2.4)*cos(ht*7.)+exp(-dd*dd*.5)*.35*exp(-ht*2.)*sin(ht*14.-dd*5.));transformed.z+=${r}.*bg;transformed.y+=bg*.12;transformed.z+=${r}.*.03*sin(position.x*2.+position.y*3.);`)};let h=new Me(f,u);h.position.z=r*N,h.renderOrder=4,i.add(h),n.push({k:r,u:c})}return n}function wg(i,t={}){let e={time:{value:0},hype:{value:.1}},n=k=>new ws(k),s=(k,tt,ut={})=>{let q=new Me(k,tt);return q.receiveShadow=ut.rs!==!1,q.castShadow=!!ut.cs,i.add(q),q};i.add(EM()),i.add(TM());let r=n({map:_M(),roughness:.5,metalness:0,envMapIntensity:.8});r.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>","float fd=smoothstep(26.,6.,vViewPosition.z);float gr=nn(vW.xz*150.);float wt=nn(vW.xz*.55)*.6+nn(vW.xz*1.7)*.4;diffuseColor.rgb*=1.+(gr-.5)*.16*fd;float roughnessFactor=mix(.56,.80,smoothstep(.30,.62,wt))+(gr-.5)*.16*fd;")};let o=s(new ei(ot*2+2,N*2+2).rotateX(-Math.PI/2).rotateY(0),r);o.geometry.attributes.uv.needsUpdate=!0,s(new ei(120,120).rotateX(-Math.PI/2).translate(0,-.02,0),n({color:"#23233a",roughness:.95}));let a=[["#ffd23f","#1b2250"],["#1b2250","#ffffff"],["#ff5d73","#ffffff"],["#13b6c9","#0e1536"]],l=SM(["KICKADEMY","STREET 3v3","PLAY FAIR","KICK IT","PASS & MOVE","KICKADEMY"],a),c=l.clone();c.repeat.set(.5,1),c.needsUpdate=!0;let A=k=>n({map:k,roughness:.42,emissive:"#ffffff",emissiveMap:k,emissiveIntensity:.32}),f=bM();f.wrapS=f.wrapT=Vs;let u=(k,tt)=>{let ut=f.clone();return ut.repeat.set(k,tt),ut.needsUpdate=!0,new ws({map:ut,transparent:!0,alphaTest:.02,opacity:.55,roughness:.5,metalness:.6,depthWrite:!1})},h=(k,tt,ut,q,at)=>{let dt=s(new ei(k,so),A(at));dt.position.set(tt,so/2,ut),dt.rotation.y=q;let Ct=s(new Wi(k,.07,.1),n({color:"#f4f7fb",roughness:.4}));Ct.position.set(tt,so+.02,ut),Ct.rotation.y=q;let At=s(new ei(k,3),u(k*2.6,3*2.6),{rs:!1});return At.position.set(tt,so+1.55,ut),At.rotation.y=q,At.renderOrder=3,[dt,Ct,At]},d=[h(N*2,ot,0,-Math.PI/2,l),h(N*2,-ot,0,Math.PI/2,l)],g=ot-Jt,m=[];for(let k of[1,-1])for(let tt of[1,-1]){let ut=h(g,tt*(Jt+g/2),k*N,k>0?Math.PI:0,c);k<0&&m.push(...ut)}for(let k of[1,-1]){let tt=s(new ei(Jt*2,4-ne+.05),u(Jt*2*2.6,5.2),{rs:!1});tt.position.set(0,ne+1.05,k*N),tt.rotation.y=k>0?Math.PI:0,k<0&&m.push(tt)}let p=[],w=[];for(let k of[-ot-.06,ot+.06])for(let tt=-N;tt<=N+.01;tt+=4){let ut=new xi(.055,.055,4.15,8);ut.translate(k,2.07,tt),(k<0?w:p).push(ut)}for(let k of[-ot,-ot/2-.9,ot/2+.9,ot]){let tt=new xi(.055,.055,4.15,8);tt.translate(k,2.07,N+.08),p.push(tt)}for(let k of[-ot-.06,ot+.06]){let tt=new xi(.05,.05,N*2,8);tt.rotateX(Math.PI/2),tt.translate(k,4.12,0),(k<0?w:p).push(tt)}let v=new xi(.05,.05,ot*2,8);v.rotateZ(Math.PI/2),v.translate(0,4.12,N+.06),p.push(v),s(Cs(p),n({color:"#39406b",roughness:.4,metalness:.7}),{cs:!0});let y=[...d[1],s(Cs(w),n({color:"#39406b",roughness:.4,metalness:.7}),{cs:!0})],M=PM(i,s),S=[];for(let k=0;k<3;k++){for(let ut of[-1,1]){let q=new Wi(.95,.35+k*.5,N*2+1);q.translate(ut*(ot+1.5+k*.95),(.35+k*.5)/2,0),S.push(q)}let tt=new Wi(ot*2+1.6,.35+k*.5,.95);tt.translate(0,(.35+k*.5)/2,N+2.6+k*.95),S.push(tt)}s(Cs(S),n({color:"#343a63",roughness:.8})),i.add(BM(e,t.crowd??150));let x=new un({color:new It(4.2,4,3.6),toneMapped:!0}),T=[],L=[];for(let[k,tt]of[[ot+5,N+3],[-ot-5,N+3],[ot+5,0],[-ot-5,0]]){let ut=new xi(.12,.18,9.5,10);ut.translate(k,4.75,tt),T.push(ut);let q=Math.atan2(-k,-tt*.6),at=new Wi(2.2,1.1,.25);at.rotateX(.45),at.rotateY(q),at.translate(k,9.8,tt),T.push(at);for(let dt=0;dt<4;dt++)for(let Ct=0;Ct<2;Ct++){let At=new Wr(.2,12);At.translate((dt-1.5)*.52,(Ct-.5)*.5,.14),At.rotateX(.45),At.rotateY(q),At.translate(k,9.8,tt),L.push(At)}}s(Cs(T),n({color:"#2a2f4f",roughness:.5,metalness:.6})),s(Cs(L),x,{rs:!1});let P=$l(128,128,k=>{let tt=k.createRadialGradient(64,64,0,64,64,64);tt.addColorStop(0,"rgba(255,244,214,.75)"),tt.addColorStop(.25,"rgba(255,226,180,.22)"),tt.addColorStop(1,"rgba(255,210,160,0)"),k.fillStyle=tt,k.fillRect(0,0,128,128)});for(let[k,tt]of[[ot+5,N+3],[-ot-5,N+3],[ot+5,0],[-ot-5,0]]){let ut=new ll(new qo({map:P,blending:br,depthWrite:!1,fog:!1}));ut.position.set(k*.985,9.75,tt*.985),ut.scale.setScalar(6.5),i.add(ut)}let B=[],U=[],O=["#ffd23f","#ff8a5d","#7fe3ff","#ffffff"];for(let k=0;k<3;k++){let tt=N+.5+k*1.6,ut=[];for(let q=0;q<=22;q++){let at=q/22,dt=R(-ot,ot,at),Ct=4.6+k*.45-1.9*at*(1-at);ut.push(new D(dt,Ct,tt+(k%2?1:-1)*(at-.5)*.8)),B.push([ut[q].x,ut[q].y-.09,ut[q].z,q])}U.push(new vl(new Zo(ut),22,.008,3))}function R(k,tt,ut){return k+(tt-k)*ut}s(Cs(U),new un({color:"#10132a"}),{rs:!1});let G=new vr(new ys(.055,8,6),new un({color:"#fff"}),B.length),X=new Ht,Q=new It;B.forEach((k,tt)=>{G.setMatrixAt(tt,X.makeTranslation(k[0],k[1],k[2])),G.setColorAt(tt,Q.set(O[k[3]%4]).multiplyScalar(2.6))}),G.frustumCulled=!1,i.add(G);let $=new Ys("#fff3e0",2.5);$.position.set(6,13,-7),$.castShadow=!0,$.shadow.mapSize.set(t.shadow||2048,t.shadow||2048),Object.assign($.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:2,far:36}),$.shadow.normalBias=.03,$.shadow.bias=-4e-4,$.shadow.radius=3,i.add($,$.target);let Y=new Ys("#ff9a5e",1.35);Y.position.set(-11,4,11),i.add(Y),i.add(new Xr("#8ea2ff","#3a3560",.75));let it=[];return i.traverse(k=>{k.isInstancedMesh&&k.geometry.attributes.iP&&it.push([k,k.count])}),{u:e,nets:M,key:$,near:m,left:y,crowdShare(k){for(let[tt,ut]of it)tt.count=Math.round(ut*k)},hitNet(k,tt,ut,q){let at=M.find(dt=>dt.k===k);at.u.hit.value.set(tt,ut,k*_i),at.u.amp.value=q,at.u.ht.value=0},update(k,tt){e.time.value+=k;for(let ut of M)ut.u.ht.value+=k;$.position.set(tt.x*.5+6,13,tt.z-7),$.target.position.set(tt.x*.5,0,tt.z),$.target.updateMatrixWorld()}}}function _g(i){let t=(1+Math.sqrt(5))/2,e=new ws({roughness:.32,envMapIntensity:1});e.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;const float P=1.61803399;void two(vec3 d,vec3 f,float r,int id,inout float a,inout float b,inout int k){float v=dot(d,normalize(f))/r;if(v>a){b=a;a=v;k=id;}else if(v>b)b=v;}`).replace("#include <color_fragment>",`vec3 o=normalize(vO);vec3 q=abs(o);float a=-9.,b=-9.;int k=0;
   two(q,vec3(0.,1.,P),2.3274,1,a,b,k);two(q,vec3(1.,P,0.),2.3274,1,a,b,k);two(q,vec3(P,0.,1.),2.3274,1,a,b,k);two(q,vec3(1.,1.,1.),2.2673,2,a,b,k);two(q,vec3(0.,1./P,P),2.2673,2,a,b,k);two(q,vec3(1./P,P,0.),2.2673,2,a,b,k);two(q,vec3(P,0.,1./P),2.2673,2,a,b,k);two(q,vec3(0.,-1./P,P),2.2673,3,a,b,k);two(q,vec3(-1./P,P,0.),2.2673,3,a,b,k);two(q,vec3(P,0.,-1./P),2.2673,3,a,b,k);
   float seam=smoothstep(.0,.006,a-b);vec3 col=k==1?vec3(.055,.07,.20):vec3(.97);if(k==1)col=mix(vec3(1.,.62,.05),col,smoothstep(.010,.016,a-b));col*=mix(.45,1.,seam);diffuseColor.rgb=col;`)};let n=new Me(new ys(i,32,22),e);return n.castShadow=!0,n}function bg(){let t=new ke,e=new Float32Array(156),n=new Float32Array(52),s=[];for(let f=0;f<25;f++)s.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);t.setIndex(s),t.setAttribute("position",new xe(e,3)),t.setAttribute("al",new xe(n,1)),t.setAttribute("sd",new xe(new Float32Array(52).map((f,u)=>u%2?1:-1),1));let r=new Oe({transparent:!0,depthWrite:!1,side:Dn,blending:br,uniforms:{c:{value:new It("#ffd23f")}},vertexShader:"attribute float al,sd;varying float v,e;void main(){v=al;e=sd;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v,e;uniform vec3 c;void main(){float k=v*pow(max(0.,1.-e*e),1.3);gl_FragColor=vec4(mix(c,vec3(1.),k*k*.5),k);}"}),o=new Me(t,r);o.frustumCulled=!1,o.renderOrder=5;let a=[],l=new D,c=new D,A=new D;return o.push=(f,u,h,d)=>{for(let g of a)g[3]*=.95;if(a.length&&Math.hypot(a[0][0]-f,a[0][1]-u,a[0][2]-h)<.06){a[0][3]=Math.max(a[0][3],d*.5);return}a.unshift([f,u,h,d]),a.length>26&&a.pop()},o.clear=()=>{a.length=0},o.draw=f=>{for(let u=0;u<26;u++){let h=a[Math.min(u,a.length-1)]||[0,-9,0,0],d=a[Math.min(u+1,a.length-1)]||h;l.set(h[0]-d[0],h[1]-d[1],h[2]-d[2]),A.set(h[0],h[1],h[2]).sub(f.position),A.cross(l),A.lengthSq()>1e-7&&l.lengthSq()>1e-5?(A.normalize(),u&&A.dot(c)<0&&A.negate(),c.copy(A)):u||c.set(1,0,0);let g=1-u/25,m=.115*Math.pow(g,.7);e.set([h[0]+c.x*m,h[1]+c.y*m,h[2]+c.z*m,h[0]-c.x*m,h[1]-c.y*m,h[2]-c.z*m],u*6),n[u*2]=n[u*2+1]=u<a.length?h[3]*g*.75:0}t.attributes.position.needsUpdate=!0,t.attributes.al.needsUpdate=!0},o}function Mg(i=420){let t=new bl,e=new ei(1,1);t.index=e.index,t.attributes.position=e.attributes.position;let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*3),o=Array.from({length:i},()=>({l:0})),a=0;t.setAttribute("iP",new vi(n,3)),t.setAttribute("iC",new vi(s,4)),t.setAttribute("iS",new vi(r,3));let l=new Oe({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iP;attribute vec4 iC;attribute vec3 iS;varying vec4 c;varying vec2 u;varying float k;void main(){c=iC;u=position.xy;k=iS.z;vec4 v=modelViewMatrix*vec4(iP,1.);float a=iS.y;vec2 q=position.xy*vec2(1.,k>.5?.55*abs(cos(a*1.7))+.1:1.);v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*q*iS.x;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec4 c;varying vec2 u;varying float k;void main(){float a=k>.5?1.:smoothstep(.5,.0,length(u));gl_FragColor=vec4(c.rgb,c.a*a);if(gl_FragColor.a<.01)discard;}"}),c=new Me(t,l);c.frustumCulled=!1,c.renderOrder=6;let A=new It;return c.emit=(f,u,h,d,g)=>{for(let m=0;m<d;m++){let p=o[a];Object.assign(p,{x:f,y:u,z:h,vx:0,vy:0,vz:0,g:0,d:1,l:1,L:1,s:.1,r:Math.random()*7,w:0,q:0,c:"#fff"},g(m)),p.L=p.l,A.set(p.c),p.cr=A.r,p.cg=A.g,p.cb=A.b,a=(a+1)%i}},c.update=f=>{for(let u=0;u<i;u++){let h=o[u];if(h.l<=0){s[u*4+3]=0;continue}h.l-=f;let d=Math.exp(-f*h.d);h.vx*=d,h.vz*=d,h.vy=h.vy*d-h.g*f,h.x+=h.vx*f,h.y=Math.max(.02,h.y+h.vy*f),h.z+=h.vz*f,h.r+=h.w*f,n[u*3]=h.x,n[u*3+1]=h.y,n[u*3+2]=h.z,s[u*4]=h.cr,s[u*4+1]=h.cg,s[u*4+2]=h.cb,s[u*4+3]=Math.min(1,h.l/h.L*2)*(h.a||1),r[u*3]=h.s*(h.grow?1+h.grow*(1-h.l/h.L):1),r[u*3+1]=h.r,r[u*3+2]=h.q}for(let u of["iP","iC","iS"])t.attributes[u].needsUpdate=!0},t.instanceCount=i,c}var{sin:rC,cos:oC,abs:aC,min:RM,max:IM,PI:Sg,exp:lC,sign:cC,hypot:AC,atan2:hC}=Math,uC=Sg*2,si=i=>RM(1,IM(0,i)),Nt=(i,t,e)=>(e=si((e-i)/(t-i)),e*e*(3-2*e)),Te=(i,t,e)=>i+(t-i)*e,fC=Sg/180;var Eg=(i,t,e,n)=>{for(let s=0;s<_.N;s++)i[s]=t[s]+(e[s]-t[s])*n;return i};var Tg={power:{q0:-1,n:142,d:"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"},wrap:{q0:-1,n:142,d:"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"},low:{q0:-1,n:142,d:"CgAv/xsA1/9cBHb+S/+wBXf/3AJsBWL/BQIR/Q8FAAfjAYgCyv1VA0f9sQgbBu0GAAA6AiYCCfq8CNf+3AEO/EMMAAAAAAAAAAAAAAAAAAAAAMULcuW28goAOf8fACsA6QSH/jX/ywVl/8YCnAVx/wsCH/3JBF8F2QBtAtz9SgN8/SYIJgUbBgAAkAJeAhb6nAjM/s4BEvw6DAAAAAAAAAAAAAAAAAAAAAC8C5jlyfIKAEv/HwAXAO0EiP4W//YFVv+rAqwFiv8fAh/9FAOyAPr9PALr/TwDrP21B9QEtwUAAOwCewIq+oQIy/7GARz8OgwAAAAAAAAAAAAAAAAAAAAArgvI5d7yCQBW/x8ACwD2BIv++f4OBkL/igLBBZf/NQIO/fYD9PzB+wAC/P0nA+P9FwctBA4FAQAyA5cCQPp0CLP+ugEr/EMMAAAAAAAAAAAAAAAAAAAAAJ0L++X28goAVv8fAOv/9gR0/t/+KQY3/10CxQWT/0IC8vxgBFX8T/vCARL+DAMm/nEGtQN4BAUAdQOoAlP6dAie/rkBPvw+DAAAAAAAAAAAAAAAAAAAAACMCyvmD/MJAFH/HwDQ/wMFdv6q/kkGHf8/AtYFhf9KAtH8nAQB/EX7iwEr/vECcP6kBSwD1QMOALYDvwJi+n4Ij/68AVX8LAwAAAAAAAAAAAAAAAAAAAAAewtb5irzCQBJ/yAArf8IBWz+WP5xBgX/FQLWBXL/UAKp/PQEi/vc+l8BP/7XAr7+2AQNA2gDIgD/A88CcfqFCI/+0gFs/BkMAAAAAAAAAAAAAAAAAAAAAGoLjuZG8wkAPf8gAJ3/EQV2/jr+kQbz/uQB9AVX/1UCd/zuBCj8I/s9AVT+uwIU/6gDiwFdAkMASQTpAoD6iAh9/tEBgvwXDAAAAAAAAAAAAAAAAAAAAABZC8LmZfMJAC//HwCC//IEd/4I/qoG3v6nAQMGPf9YAkT8SAW/+6/6IQFz/p0Cdf/zAiwCSQJvAIsEBgOO+o0IY/7bAZX8GQwAAAAAAAAAAAAAAAAAAAAARgv75oXzCQAf/x8AdP/1BHX+wf3NBr3+VwEkBif/XAIU/HUFrPux+ggBmf6BAuD/MwIbA0UCpADYBC8DmPqSCFf+4AGj/BkMAAAAAAAAAAAAAAAAAAAAADQLM+em8wkADf8gAHb/FAV8/of9/Aav/nsBgQYV/14C4vuXBZj7dvrxALv+aAJQAGsBHQPKAdoAOAVHA536lQha/u8BrPwUDAAAAAAAAAAAAAAAAAAAAAAiC2rnyfMIAPn+IABf//oEiv5B/SoHg/5cAYoGCP9hArP7yQVW+z/63wDW/lYCvACDAAkDXQEMAZsFgwOa+pYIW/7mAa/8GgwAAAAAAAAAAAAAAAAAAAAADwuh5+3zCADi/iIAr/9XBav+HP1aB2j+AQEQBv7+YwKB+/UFGvvs+dIA8P5GAi8Brf+/AtoAOQEJBrkDj/qICE3+3wGu/D4MAAAAAAAAAAAAAAAAAAAAAPwK1+cS9AgAy/4iANv/ZQXC/r78dwdR/sAAAwb3/mUCTfsnBrX6kfnMAAj/OgKgAf7+cQJlAFwBYgbpA3z6bggv/v0Bqfx5DAAAAAAAAAAAAAAAAAAAAADmCg/oN/QIALT+IgD0/30Fxf6L/JgHQf5/ANwF7/5pAhb7XQZa+jT5yQAb/zACCAJc/gQC+f91AcMGFQRh+lEIBv4KAp/8yAwAAAAAAAAAAAAAAAAAAAAAzQpN6Fz0CACe/iMAFQCPBdH+TPytBzL+ZADkBef+bQLb+psGDPrI+MgAKP8pAmICwf1uAZz/hAEUBz8EP/o3CNP9HgKS/CANAAAAAAAAAAAAAAAAAAAAALEKj+iB9AgAjP4kAGwA2AXe/hT8xAcd/isAzgXe/nMCmfriBqH5dfjIACz/JAKpAmf9UABk/4wBZAd0BBT6GAik/SECg/yFDQAAAAAAAAAAAAAAAAAAAACRCtfopvQJAHr+JABkALsFxf7R+8QHGP7i/8YF1f59AlP6UAco+Rb4xwAv/x4C1AJp/a3/Pf+PAZIHnwTi+fYHZf03AnT89A0AAAAAAAAAAAAAAAAAAAAAbQoo6cn0CgBl/iQAhgDCBbD+kfu9Bxv+wf/FBcj+igII+voHhvib98QANP8WAuMCuf1n/yb/jwGvB88EpfnQByf9UwJp/GYOAAAAAAAAAAAAAAAAAAAAAEUKf+nr9AoATv4kAI8AzgWR/kz7swcw/oP/xAW1/poCwfmeCKD4b/e/ADT/CwLNAn/+P/8U/4wBugf0BFz5qgfz/IECYfzUDgAAAAAAAAAAAAAAAAAAAAAcCtnpC/UMADz+JACyANEFbf4R+50HJf5L/8cFqf6tAoT5xAnz9jn2twAt/wECjQLC/zr/Jv+EAaoHPQUE+Y0Hv/yNAl38OQ8AAAAAAAAAAAAAAAAAAAAA8Ak96ir1DQAt/iQApgDSBTD+8/p7B1H+Kf/HBab+vAJf+UILkvRi9LAAJP/3AS8CTACB/0T/dQGBB1YFnvh2B4X8yAJe/JAPAAAAAAAAAAAAAAAAAAAAAMMJpOpG9Q0AHf4kAL8A5QU3/tr6Vgdl/vb+rgWn/sYCS/lFDUPxwPGyABn/6wHMAWUA4f+H/10BRAeXBSj4Zwdc/O4CY/zVDwAAAAAAAAAAAAAAAAAAAACYCQ3rYPUOAA3+JAC5AOcFA/7U+jAHnP7n/r8Fqf7SAkb5AA9Q7SzuygAN/+EBaQGRAEsA6v86Af4G1AWi91IHSfw6A2z8BBAAAAAAAAAAAAAAAAAAAAAAbwl363j1DwD//SQAgwDgBdn90/oaB8L+2v6NBbD+6AJT+TcQMudD6PwAAv/YAQUBgAAQAWoAEAG/BkYGDvcyB2X8hAN3/BwQAAAAAAAAAAAAAAAAAAAAAEgJ3uuO9RAA9P0kAEwAzwWZ/dD6IQfO/qv+dAW6/g4DcPn6EOTigeNKAfP+0wGeAHUAnAH1AOQAhQblBm72FgfE/MUDg/wcEAAAAAAAAAAAAAAAAAAAAAAhCUTso/USAOv9IwAyAL0FR/3++iIH+v6v/nMFxv5FA5v50RHE4YbhrgHZ/s4BNwBxAK0BfAG6ADoGZwfI9QkHPP0YBI38ARAAAAAAAAAAAAAAAAAAAAAA+wio7Lb1EwDo/SIAAACOBfH8JPsvBwX/k/5hBdT+hgPc+QMTVOM04iICuv7LAdD/jQDDAQMClwDgBRQIIfUCB+b9WASU/O8PAAAAAAAAAAAAAAAAAAAAANQIDe3I9RUA6/0hAAIAcQWe/Hz7Qgc4/5f+iQXp/sEDOfqXEz7mguSgApz+ywFq/6sAFwKUAn8AiwWqCH/09wab/qsElfwJEAAAAAAAAAAAAAAAAAAAAACuCHbt2fUXAPT9IAANAD0FW/wN/FwHYP+a/ooFBP/sA6/61xMF6czmJAN+/s0BAv/LAD4CAANwAEwFXwnk8+wGSP/cBJL8VxAAAAAAAAAAAAAAAAAAAAAAiQjh7er1GAD//SAAz/8+BSj8fvxHB5//if6UBSX/CAQ9+9QTnO3c6qsDX/7QAZn+9QBeAlUDaADXBPoJUvPVBsr/NwWM/N0QAAAAAAAAAAAAAAAAAAAAAGcIS+789RkADP4gAKz/IgXh+zL9XQfj/4P+twVI/xIE1vtkE4jzLfAxBD/+1gEz/iIBcAKcA2UAnwSmCsvyxQZPAHcFiPyaEQAAAAAAAAAAAAAAAAAAAABGCLPuD/YaAB3+IACw/z0FtvvJ/U4H6f+A/rIFb/8LBHX8NBIj+iT2sQQf/t4BzP1uAZwC5wNlAAoEXQtS8v0GqQCOBYr8ixIAAAAAAAAAAAAAAAAAAAAAJAgd7yL2HAAz/iAAdv8qBXj7UP41B/D/av7LBZn/9QMZ/Y8QXv7T+R8F/P3rAV39xwF9AuwDaAA9A+8L5/FmB/EAuwWU/JYTAAAAAAAAAAAAAAAAAAAAAAEIj+839h0AUf4fAGr//QQy++f+AwcZAEX+5AXF/9IDvf14DssA1ftzBdX9BALo/GMCXgLwA3AAcQJnDITxuAcVARgGo/ydFAAAAAAAAAAAAAAAAAAAAADbBwzwT/YfAHX+HgBq/8UE9fp7/9IGPQAP/hkG7v+jA2L+RAwxAu/8qQWm/SoCb/xwAzAC8QN+AMYB5wwl8dsHRAGABrH8dBUAAAAAAAAAAAAAAAAAAAAAtQeV8Gj2HwCd/hwAaf+CBNT6//+RBmMAzv0oBhgAbgML/84JNAO2/cQFcv1bAvz7+QQNAuwDlwAVAVQNxfDkB3AB+wa7/BkWAAAAAAAAAAAAAAAAAAAAAI8HJvGF9iEAx/4aAHn/OASL+k0ARwaEAKf9TwZDADYDuP9kB7cDG/7LBTr9lAKZ+yEHIwILBLkARwCvDWbw4weqAYgHxvyWFgAAAAAAAAAAAAAAAAAAAABoB8HxpPYjAO/+GAB9//MDPPq3AWkGgQBM/WkGbAD+AmgABwVJBHn+wgX5/M4CRfv6CaACggTfAJgAlw4O8NsHwwGxB9b8/BYAAAAAAAAAAAAAAAAAAAAAQQdj8sb2JQAS/xcAjf/CA/r5zgDbBdcA6/ywBpgAygIdAcgCqQSm/q0Fr/wHA/z66QyWBRAHAgG5/jUOyO/gBywC6wjt/EgXAAAAAAAAAAAAAAAAAAAAABsHCvPq9iYAMP8VAIz/YQPH+fMAaAURAaT8ogbFAJsC1QF8AAcFwf6MBWf8TwOq+k4OEAkpChcBv/1uDp/v5AcBAs8JBP3EFwAAAAAAAAAAAAAAAAAAAAD0BrXzEvcnAEb/EwD2/zsDr/nQAScFHQFZ/MUG9AB1AokCYv46Bbf+XAUo/KsDS/qoDiMLOwwXAZD9Mg+Z79wHogFNChL9GxgAAAAAAAAAAAAAAAAAAAAAzwZi9D33JwBX/xAAuv+VAp/5mwG4BGEBGPzuBiUBWAJAA4D8NAW7/hUF8vsaBNv5eA6lDYUO/QBv/FwPuO/bB7YBLgsP/S4YAAAAAAAAAAAAAAAAAAAAAKsGEfVq9ygAX/8NAML/FQJ4+U0BIgStAdT7LwdWAUYC5wPM+h8F1v6zBMT7lARx+SYOjg9nEMYAJvuKD/Xv6wfCAfIL9fwNGAAAAAAAAAAAAAAAAAAAAACIBr/1mvcpAGH/CgDc/5gBavlIAW0D4QGK+50HgwE7AnsEDPnrBBD/NQSY+xYFE/kWDkoRUhJyACv6DxBG8AMIhQFZDMH8uhcAAAAAAAAAAAAAAAAAAAAAaAZu9sz3KQBa/wcAuf8YAV75mwEYA8sBPvvLB6UBMwL2BHb3hwRu/6gDbvuZBcP4gQ5FFG4VAgDF+dkQofA4CDgBVQxz/FMXAAAAAAAAAAAAAAAAAAAAAEoGIPcA+CkASf8FAK3/qABb+XcBuALlAfX63Ae3ASkCUQXn9VQEtP8kA0j7HAaI+LQOhRfoGHv///g7EfrwkAjlAIsMDvwEFwAAAAAAAAAAAAAAAAAAAAAtBtP3N/gpAC7/AgCa/z8AWfllAS4C9QHJ+tYHuQEWAo0Fz/SIBLj/xAIr+5oGZfhtDsEaTxzo/lr4uBFK8fAIUwCQDJX7kRYAAAAAAAAAAAAAAAAAAAAAEgaD+G/4KQAH/wAAgP/X/2f5VwHkAf0BefrhB6sB9gGpBWD0iQSq/5sCFvsLB1/4iw1tHQcfWf7x9w0SifFTCeL/ZQwJ+/kVAAAAAAAAAAAAAAAAAAAAAPkFMPmo+CgA2P7+/3P/av+E+REBTgEfAjj63QeIAcgBpgUF9asEW/+rAgn7ZQd2+CQMIR+cIN79XPc9Eq3xxAlM/zIMavpEFQAAAAAAAAAAAAAAAAAAAADfBdv54/gpAJ/++/+l//z+X/nZANwAOQIF+toHUwGUAYgFcfaxBNj+3AIC+6MHqviYCskfGCF//RT3MxKp8UMKo/7cC7b5mxQAAAAAAAAAAAAAAAAAAAAAxwWD+h/5KgBi/vj/7f+Q/jH5owB5AFgCo/nKBxQBcgFgBUb5YARa/g4D+fq+B/j4EAlnH6YgRv0W99cRcfHJCtX9dwvt+A4UAAAAAAAAAAAAAAAAAAAAALUFJvtb+SkAJf71/1sARv5g+X4ADAB5AlX50AfOAG0BJwVE/g0D5v0hA+H6sQdn+ZQHfR7SHzn9ZvcsEQLxXAvl/PEKEPh3EwAAAAAAAAAAAAAAAAAAAACvBcL7mfklAOP98v+9ANn9BPofAM3/vgIU+eQHggB0AdIE2P76AWX9BwO5+nYH+vlqBqsdDB9g/cL33Q9v8AYMRfxlCin3xBIAAAAAAAAAAAAAAAAAAAAAtAVQ/Nb5HgCm/e7/HwFa/RL79f8nALsCxvj5BzIAegFsBCv/cwHi/MUCgfoKB7X6RgXdG1wdw/3A+FoO2++2DAj8SwlI9hcSAAAAAAAAAAAAAAAAAAAAAMIF0fwV+hkAef3q/9UAsvze+63/VQDTAjf4Cwjc/34BBwQ7/y0Bh/xuAj36bwaE+yQEThnpGmj+tPmvDHLvXg2i+0kIhvVuEQAAAAAAAAAAAAAAAAAAAADYBU39VPoTAFv95/83ABP84fxU/6kA4wIi+P4Hi/+AAaQDfP8IAWv8FwL3+acFcPwHAy8W6xdM/8H6BAtf780Ne/tHB/X0rBAAAAAAAAAAAAAAAAAAAAAA8AXB/ZT6EQBA/eb/d/+0+2/99f4AAfcC1vcmCEj/ggFMA6P/4wBU/MwBw/m3BI79UAKNE1cUXADK+4YJte/dDWj7Xgag9PAPAAAAAAAAAAAAAAAAAAAAAAMGKP7U+hAAJP3l/2j/kPuz/XL+KQEtA4n3NggR/4IB9wK9/80AJPyUAbT5uAP1/k4A6RBnEHkBhfwVCHLwpw0h+7wFhfRgDwAAAAAAAAAAAAAAAAAAAAASBoP+FvsOAAn95P9n/2z7Df7t/UQBZwNK9zkI4/6CAa4C1/+WAN77cwHX+dUCpQA5/bwOSAyCAiz9uAaB8VANwvotBZX09A4AAAAAAAAAAAAAAAAAAAAAHwbW/ln7DAD1/OX/pP+a+zT+Yv2KAYMDIPc3CLX+gQFjAt//TgB1+2wBLvo8AnkCDfvyDEUIXwPt/XIFyvIQDZH6hgS/9KAOAAAAAAAAAAAAAAAAAAAAADAGJv+d+wsA7vzm/5T/zvtu/vv83gGUA/H2OQiF/oEBFQLu/y0ADfuBAbX6AwIaBLr3Fg1ZBA0E3f42BDr0+Axw+s4D7/RhDgAAAAAAAAAAAAAAAAAAAABCBnf/4/sLAPL85/9V//P7a/51/AcCwQPk9koIV/6DAcsB+P8dAJT6qgFa+xMCTQWK8eIPQACRBK//3ALJ9e4MOvpNAxv1IA4AAAAAAAAAAAAAAAAAAAAAVAbF/yv8DAD7/Oj/UP8Q/FH+B/wlAugD5vZZCCf+hAGFAQ8AOAAU+t4B/ftKAisGV/hDDZr+8wSLAJUBcffbDBr6ywI99c8NAAAAAAAAAAAAAAAAAAAAAGUGEAB1/AwAA/3o/1n/IfxU/ob7PQL7A/b2ewjw/YYBPAEcADQAnPkNAoz8iwLIBuj6yQgu/jMFZgF1ADT5oQwN+loCVvVyDQAAAAAAAAAAAAAAAAAAAAB9Bl0AwfwDAAv95/+g/wb8lv8c+2YC+wMX91QIu/2JAfEALgBMAD75LQIa/bwCLAdW/JUK6vtIBWkCgv8S+zcMHPrsAWb1EA0AAAAAAAAAAAAAAAAAAAAAmQakAA/9BgAP/er/8P+I/Cb/lvpNAgcEUvclCJP9igGzADsALAD4+D0Cwf3VAlYHuPzCC2H6JwUrA5T+Ef24C9j5swFw9bsMAAAAAAAAAAAAAAAAAAAAAK8G4ABf/QUAEv3q/+v/jvw3/0j6dQLsA4f33Qd0/Y0BcQB4AC4A2PhBAm7+3AJMB6H9CwoT+s4EKwTQ/Tb/Qwvs+UcBc/VdDAAAAAAAAAAAAAAAAAAAAADCBhoBsv0HABr96/8sAK38zv7m+WIC8AOb95EHXP2VATMAtgDH/474RAIQ/9gCGQdv/hgHdfpHBNcEB/2EAe0K9PkGAXf1zAsAAAAAAAAAAAAAAAAAAAAA1AZPAQf+CgAl/ez////L/F/+f/liAtMDvvcwB0f9oAH7/yYBlv9m+EsCmv/NAsAGOf9eBbr6pgN/BZz88gPPCg/6wgCF9UELAAAAAAAAAAAAAAAAAAAAAOcGhgFf/g4AMv3u/8X/EP3Z/Qb5YQKzA8T31AYs/a0Buv+IAQL/HvhZAgUAvAJMBk8AvAMG+wADEwZw/G0GBwsf+qgAo/XKCgAAAAAAAAAAAAAAAAAAAAAFB8MBuP4IAEH97P+l/9P81/5R+GgCnwPK95EGDf2+AW3/DgIG/pv3cwJWAKgCywWJAXsBMPtmAqUGaPzdCIgLNPrVAM/1XAoAAAAAAAAAAAAAAAAAAAAAMAcFAhP/BwBP/e3/ff8G/fL+1PdgAtIDvfc7BvD8zgEt/7QCZ/0y950CngCQAkQFkQL1/xH74QEwBxX8MAsqDEr6OgEB9ggKAAAAAAAAAAAAAAAAAAAAAFoHQwJv/wgAZf3v/3P/U/3Q/nf3UALvA873zgXY/OEB9v5FA6H8p/bfAtoAcQLABNIDRv/k+nIBwgfE+18N0Axg+nsBLvbQCQAAAAAAAAAAAAAAAAAAAACFB3oCzf8HAH/98v/h/7n9/P7o9h0CFQRw95wFwPz1Abf+zQPj+yj2QQMCAUUCRwQbBbf+5PoVAT0IbPtpD18NQPrmAU32vwkAAAAAAAAAAAAAAAAAAAAAsgezAisABQCU/fL/Pv/C/U3/wvYIAjEETPdSBan8CQJ8/nAEOvt09cQDGQEOAsoDqwT8/NX6wwDYCNb6TxHJDTj6HQJT9tkJAAAAAAAAAAAAAAAAAAAAAOAH8QKJAAcAof32/3f/Yv4H/5P26AFbBBz3AAWa/BoCRv4fBZP6uPRhBCMB0gFqA+gBxP6N+3wAawko+hATJA4d+mYCOPYYCgAAAAAAAAAAAAAAAAAAAAAKCCgD5gAGAKz9+f+3/9b+F/+I9rcBiQT+9qwEk/wpAhj++QWw+b/zCAUWAZ0BIAMeAM3/W/xDAOAJZvmoFIYODvqRAvj1QAoAAAAAAAAAAAAAAAAAAAAANghaA0MBBQC6/fv/ZgAy/0b/u/aXAZsE2/ZMBJb8NQLq/R0Hkvih8qkF9QCCAe8Cn/+nABX9IgBDCqH4CxboDiv6dwKb9TUKAAAAAAAAAAAAAAAAAAAAAGYIiAOdAQUAy/39/6cAnP8n/+T2cAHCBKP28wOu/DkCy/1CCAX3f/EvBsoAgwHLAtn/BAHB/R0Aewrf9zUXQg8A+n8CLfWACgAAAAAAAAAAAAAAAAAAAACSCK0D9QEEAN39/f/0AJb/W/9A90cB2QR59sAD1/w6Aqv90Ajl9cLwkAaXAIgBpgLJ/ygBUP42AGwKKPclGIQPz/liArr0yQoAAAAAAAAAAAAAAAAAAAAAvAjRA0kCAgDt/f3/GwGV/6P/yvclAc8EVfaHAw39PgKK/bUIpvZJ8cgGaACIAYICx/+AAZX+ZAAwCpn24BimD9b5GwJM9McKAAAAAAAAAAAAAAAAAAAAAOYI9gOaAgIA/v39/1YBnv+4/5n4YQGfBHf2SgNP/UkCcP2qCJf39vHbBkAAiAFnAsT/5wHO/poAYgpB9mYZ7Q9m+rEB6vOLCgAAAAAAAAAAAAAAAAAAAAALCRUE5QIEABD+//9KAeb/Z/8k+SQBpQSE9iQDnv1cAl/9ZgmI+WLz1QYfAIgBSQLB/yYCAv/NAGAKcfawGYMQmPrAAaHz/QkAAAAAAAAAAAAAAAAAAAAAKQkwBCwDBAAm/v//YgHs/1z/6vkVAY4EgvYEA/P9dQJQ/SUJlvpX9L4GAQCIASsCw/9mAjf/9QBTCsz2sxkJESX7yAF/8yMJAAAAAAAAAAAAAAAAAAAAAEUJSgRsAwQAPv7//y0B1/9p/5X6DQF6BJT2CwNK/pECSP2CCfj8X/adBuX/iAEKAsb/pgJy/xABPgpj92gZdRGo+wMCjPNcCAAAAAAAAAAAAAAAAAAAAABiCWIEpgMEAFn+/v/uAM3/Tv8t+woBdwSc9v0CpP6rAkf93An1/mL4cwbK/4gB7QGp/9sCpP8gAR8KGPjOGMARBPxpAsTz6AcAAAAAAAAAAAAAAAAAAAAAfgl2BNkDBABz/v//9gDP/07/vvsCAV4Er/btAv/+vwJM/eMJ2QBu+jsGsP+IAdUBtv8JA9z/KQHtCQf56xf0EWb8vwIZ9JYHAAAAAAAAAAAAAAAAAAAAAJoJhwQFBAYAjP7//50Azv8Y/zL88wA8BM320wJd/8oCXv3vCaECkvzyBZr/hwG5AaD/LwMJAC8Bugkc+sgW9hHZ/A8DefRaBwAAAAAAAAAAAAAAAAAAAAC0CZcEKQQEAKP+///XAOT/Wf+d/MQAFwTd9sUCvP/KAnf9+QkhBUn/lQWE/4UBogGE/0wDPAA2AWgJOvtuFb4RLv1UA930UgcAAAAAAAAAAAAAAAAAAAAAzwmlBEYEBAC5/v//7wD1/1v/9fzZAP0D9/ajAhwAwQKZ/ZcIhQRg/yYFbf+EAY0Bd/9mA2cAQgFVCU785RNhEbn9oQNC9ZQHAAAAAAAAAAAAAAAAAAAAAOsJsARbBAQA0f7///UA9P9u/0H9zgDSAxP3aAKAALICsv3PB1AE/P+qBFb/hQF1AUP/ZQOVAFQBEglt/TAS2BAL/toDrPUsCAAAAAAAAAAAAAAAAAAAAAAHCr8EaAQDAOb+//8QAdX/gf+X/d4ArwNO92QC4ACaAtD92QbqA28AKAQ6/4QBXQFh/2IDwABnAeQIZP5PEB4Qbv4ZBBf2+ggAAAAAAAAAAAAAAAAAAAAAJwrMBG4EAQD4/gAAMwHz/8n/4f3YAJEDZfdVAkABegL+/doFoQP2AKADH/+CAUwBd/9lA98AdgGOCDr/Ow5AD7D+XAR+9vQJAAAAAAAAAAAAAAAAAAAAAEYK1ARtBAMACP8AAAUB/P+A/yH+0AB5A4/3OwKkAVMCN/7uBF8DlgERAwv/ggE6AXD/YQMDAXsBGQjp/+8LUQ7r/qoE3PYDCwAAAAAAAAAAAAAAAAAAAABhCt4EZQQDABf/AAAjAQ0Ah/9Y/tMAZAOz9y0CAwIoAm7+uAP4AiACeAL1/oIBKwFM/1gDKwF1Aa4HeQBnCUsNOv8ABS73CwwAAAAAAAAAAAAAAAAAAAAAfQrpBFcEAwAk/wAAAQEVAI3/kv7cAEoD2fcwAl8C/gGk/n4CXQKeAtAB3v6BARkBSf9TA0sBZgFWB/QAoAY5DJT/VAV09xANAAAAAAAAAAAAAAAAAAAAAJwK8wRCBAIAL/8BAO4AHgC1/8D+yQAuA/H3GwK1AtcB2v6WAc0BKAMZAcb+gQEJAUf/NQNxAVAB7AZjAZsDJQvH/6cFsvcrDgAAAAAAAAAAAAAAAAAAAAC7Cv0EKAQBADn/AQDdADYA4//5/roAHAM6+BACBAO1ARH/LAEJAZkDWgCt/oAB+gBO/xQDnAE4AawGwAFdAAUK8/8ABuv3Tg8AAAAAAAAAAAAAAAAAAAAA2woHBQkEAQA//wEAtAAyAN3/F/+wAAgDdvgUAkkDmgE8/wwBuv/TA5//lP5/AeoASP/yArcBIAGQBjIC+/zpCDcAXAYh+FQQAAAAAAAAAAAAAAAAAAAAAPsKEwXmAwEAQf8BAIMANwDg/yz/pQADA5f4BwKAA4gBUP/aAED+6gP7/nr+fgHdAFT/2QLMAQgBjgatApv56weJAMYGVvg+EQAAAAAAAAAAAAAAAAAAAAAcCx0FvwMBAEH/AgBDAD4A6v8x/50A9AK5+P0BogOAAUb/5gDK/LYDfv5g/n0B0QBW/7cC5wHxAG4GVQNv9koH5gAhB4r4GxIAAAAAAAAAAAAAAAAAAAAAPAsmBZUDAQBA/wEACgA7AOj/O//TAO0C/vgGArADfAEn//cAk/tKAzX+Rv59AcgAY/+aAv4B3wBOBhMEp/P7BoABfwe++OISAAAAAAAAAAAAAAAAAAAAAFwLLQVqAwEAP/8CAM3/QwDV/y//iwDgAjX5FAKoA3UBB//nAPT6+wIg/ir+fAHAAGr/cgIWAtIAiwXHBGLx1wadAckH8fiYEwAAAAAAAAAAAAAAAAAAAAB8CzMFPQMAAD3/AQCr/zcA/v8q/3QAzgJu+SECiQNsAen+gwAy+8cCNf4L/nsBuQB0/1UCKQLLANIEfwWp77AG1gEBCCD5RxQAAAAAAAAAAAAAAAAAAAAAoAs6BRAD//88/wIAdv9FADcANP+vAMoCYPkvAl0DYwHS/k8AsvucAmH+7v16AbYAdf8wAkcCxQA0BCAGdu6EBkUCPghM+fEUAAAAAAAAAAAAAAAAAAAAAMELPgXjAv7/Pf8CAGv/VgBSADT/kQC4Akv5SwIsA1wBvP4PAIv8lAKS/tL9egG2AG7/BQJsAr0AGgOhBrjtagZUAloIc/mKFQAAAAAAAAAAAAAAAAAAAADgC0AFtwL9/z7/AwBS/2wAegBJ/5oArAJG+XcC/gJYAaj+yf83/ZICv/61/XkBtQBw/9kBjgKuABsCAAdg7VMGcgJyCJj5EBYAAAAAAAAAAAAAAAAAAAAA/wtDBYwC/P9B/wMAUv94AJQAU/+gAJICs/gCA9gCVgGW/qX/bv2AAun+mf15AbMAe/+wAbUClgAOAUoHWO1CBn0CbAi8+YYWAAAAAAAAAAAAAAAAAAAAAB4MRgVjAvv/RP8DAGb/iACzAFz/tgCDAj/4agO7AlUBh/63/3n9VgIW/3/9eQGxAHn/igHgAnYADwBkB4vtSwaAAmEI3/nzFgAAAAAAAAAAAAAAAAAAAAA8DEkFPAL7/0f/BABu/5QAsgBs/8EAdQKn9+kDowJVAX3+q/91/RgCSf9p/XoBrgBu/2cBCwNSAAn/Vgfk7YMGYAJHCAP6UxcAAAAAAAAAAAAAAAAAAAAAVgxMBRgC+/9J/wQAjv+WAMkAhv/JAFcC8PZtBI0CVQFz/pv/pv3ZAXv/Vv16AawAZv9MATUDMgAV/j0HTu7WBi0CDwgp+qAXAAAAAAAAAAAAAAAAAAAAAG0MUAX1Afz/S/8EAJ7/nwChAJz/zAA7Av716gR2AlQBaf6W/8r9sAGh/0T9egGqAGD/OAFXAxkANv0MB7TuKwfnAcgHUPrcFwAAAAAAAAAAAAAAAAAAAACDDFQF1gH8/03/BAC4/5sAqgC8/9QAEgIS9UsFXQJUAVz+lf/z/ZcBs/8y/XoBqQBc/yABegMIAHP81gYJ74QHlQFlB3r6BxgAAAAAAAAAAAAAAAAAAAAAmgxYBbkB/P9O/wQAuf+lAKkA0v/6APkBLfTGBUMCVAFP/pb/Ef6SAbX/Hf16AacAX/8NAZYD+v/Y+3kGRe/YB2ABBQem+hYYAAAAAAAAAAAAAAAAAAAAALEMWwWfAfv/Tv8EAMb/rwDGAOf/BwHjARnz+wUoAlQBQ/6J/zP+ggGu/wf9eQGmAGf/AAGxA+v/SvsSBmPvDAgPAZsG0/oLGAAAAAAAAAAAAAAAAAAAAADKDF8FhwH6/0//BADE/7IA6QD5/yQBzQFf8osGEgJUATv+gP8//mMBqf/z/HkBpQBm/+0AzQPY/+X6ngVj7yQIzgAqBgD73xcAAAAAAAAAAAAAAAAAAAAA3wxiBXIB+/9O/wQAsP+4ALkABwAoAcUBlPF2BgACVAE3/oD/Rv5SAar/4/x4AaMAYP/bAOUDxP+B+hYFSO8sCHgAwAUq+4sXAAAAAAAAAAAAAAAAAAAAAPEMZAVeAfv/Tv8EAOL/nwC8ABQARAG8AePwmgbuAVMBMP6A/1f+KAG0/9T8dwGhAFT/ywAFBLL/TPqEBBPvHghFAFIFTfsQFwAAAAAAAAAAAAAAAAAAAAADDWgFTQH7/0z/BADv/44AwwAnAFABtAFQ8NMG2wFTASr+gv9a/gIBxf/C/HYBnQBO/7wAGwSm/yH69wPK7u8HAADbBGb7ehYAAAAAAAAAAAAAAAAAAAAAFg1rBT4B+v9L/wQA7/+NAN4AIwCRAa4Ble8KB8gBUwEn/of/Zv7lANn/sfx1AZwAU//KAD0EoP9B+lwDb+6WB/P/XwRx+8UVAAAAAAAAAAAAAAAAAAAAACgNbAUxAfr/Sv8DAOf/hQDrACgApgGsAULvLAe3AVQBJf6D/23+zQDt/6L8dQGcAGP/zwBPBJ3/SvrLAgfuLgfF/98DbPviFAAAAAAAAAAAAAAAAAAAAAA4DW4FJQH7/0n/AwDd/3gAwQAoANYBqQEN7y4HqgFUAST+fP9q/rAAAACW/HYBmwBm/80AWgSc/3X6PAKT7cYGwf9hA1T74hMAAAAAAAAAAAAAAAAAAAAARg1wBRsB+v9I/wMA4v9qAN8ALgC+AaUB8e5DB5sBVQEg/oD/bf6PABMAifx2AZgAgv/LAG8EnP97+sYBFu1JBnv/6AIo+9USAAAAAAAAAAAAAAAAAAAAAFUNcwURAfr/R/8CAND/XADlACcA3gGsAdzuSAeOAVUBHP6F/1n+cAAnAH78dgGVAJb/0gCABJz/0/pJAZPsvwV3/4IC5PqrEQAAAAAAAAAAAAAAAAAAAABkDXYFCgH6/0X/AgDM/1QA9wAeAN4BqwHE7kAHgwFUARb+bf9j/lkAPAB1/HUBkAB+/9wAjASc/xH73gAU7EkFXf8WAoX6chAAAAAAAAAAAAAAAAAAAAAAcQ15BQMB+v9D/wIAzf9VAPcACwC9Aa4B5+5BB3gBUwER/mf/af5KAE4Abfx1AYsAc//iAJsEnP8s+3AApev0BC7/sAEH+igPAAAAAAAAAAAAAAAAAAAAAH0NfAX9APr/Q/8CAMb/VQDqAAwA4QG9AfDuagduAVMBDf5q/2f+QABaAGb8dgGKAGv/5ACsBJz/ofsFAFbrrgRU/1oBZPnLDQAAAAAAAAAAAAAAAAAAAACIDX8F9wD6/0P/AgDH/1sA6QAGAL4BwgHq7poHZAFUAQf+cf9r/jgAYABg/HcBiQBz/+YAvQSc/9T7qf8164MENP8FAZ34cwwAAAAAAAAAAAAAAAAAAAAAkQ2EBfIA+v9D/wIA2v9LAPkA9P+0AdIBB+/QB1oBVQEB/nH/cv4mAGMAWfx4AYQAhf/qAM4EnP8l/Er/TOtmBDD/ygCt9yELAAAAAAAAAAAAAAAAAAAAAJsNiQXuAPr/Qv8CAPf/SwDuAAEAvQHTAUPvDAhTAVUB/f11/3L+EABkAFT8eAF/AHr/6QDdBJz/hPwM/6LrYARJ/40AlfbMCQAAAAAAAAAAAAAAAAAAAACiDY0F6gD6/0L/AgAWAFUA8AD7/6wB3wGA71wITQFUAfr9b/96/gIAZABS/HgBegB1/+sA6QSb/778xP407HIES/9vAFX1eQgAAAAAAAAAAAAAAAAAAAAAqQ2RBeUA+v9B/wIAJwBWAPoA/f+tAe0BvO+SCEgBVAH0/XX/df7z/2QAT/x3AXUAd//wAPYEmP8U/Y/+/Ox2BF3/YgD28zcHAAAAAAAAAAAAAAAAAAAAAK4NlQXhAPr/P/8CACgATADpAPD/wQHxAUTwiAhEAVQB7P1x/3j+7f9kAE38dwFtAF//7AD5BJL/fv1x/vjtdQR9/1cAi/IVBgAAAAAAAAAAAAAAAAAAAACzDZ0F3AD6/z//AgAjADsA4AD0/8UB+QGh8KMIQAFUAeL9a/98/uj/ZABL/HgBZgBe/+MA9wSG/9X9YP4m74YEfv9QADbxNgUAAAAAAAAAAAAAAAAAAAAAtg2mBdcA+/8+/wIAMABEAM8A7f+oAf4B0fC1CD4BVAHa/XH/ef7j/2MASvx4AWIAY//gAPwEdP8I/l7+h/CeBDj/QQAd8MEEAAAAAAAAAAAAAAAAAAAAALcNrAXQAPv/Pf8CAC0AVADIAO7/xAEDAv/w1QhAAVQB1f1y/3/+7P9gAE38eQFgAF7/0gD+BGD/ef5z/hHysAQM/ygAXu+kBAAAAAAAAAAAAAAAAAAAAAC1DbEFyQD7/zz/AgAzAFwAuQDy/wICBwIS8fIIRAFUAc/9cv+C/vX/WgBR/HkBXgBV/8IAAwVO/+H+jv6x8woF9v4KAATvsQQAAAAAAAAAAAAAAAAAAAAAsQ23BcEA/P88/wIAMgBbAJwA5P/6AQACVPEUCUcBVAHH/XT/i/4BAE4AVfx6AVkAWf++APsEQv/f/rH+SvW6BZP+5P8A79kEAAAAAAAAAAAAAAAAAAAAAK4NvgW3APz/Ov8CADwAXACcAML/7AEDAojxFwlIAVQBvv11/5f+CAA9AFj8egFUAFr/sAD2BDz/BP/Y/rX2IgYg/tL/Mu8cBQAAAAAAAAAAAAAAAAAAAACrDcYFrAD8/zn/AgBVAF0AswCU/+4BCQLY8QkJSgFUAbP9ef+b/gIALABc/HsBTwBl/6gA7wQ5/xf/BP/K98EGyP3T/3PvYwUAAAAAAAAAAAAAAAAAAAAAqA3PBaAA/P84/wMAWwBoAJQAaP/9AQsCF/IPCU8BVAGs/Xj/nv4SACEAZPx7AUwAZP+ZAOQEOP8i/zr/YPiMB5392v+f75sFAAAAAAAAAAAAAAAAAAAAAKEN1gWSAA=="},firm:{q0:-1,n:141,d:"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"}};var{sin:Rg,cos:LM,max:Ld,min:FM,PI:Ig}=Math,Dd=Ig/180,Fd={};for(let[i,t]of Object.entries(Tg)){let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);Fd[i]={q0:t.q0,n:t.n,d:new Int16Array(n.buffer)}}var Cg=44,zM={inside:{clip:"wrap",run:"firm",fwd:-.128,side:.05,h:.15,pitch:12,yaw:56,roll:-12,knee:.3,across:.05,rise:.06},outside:{clip:"power",fwd:-.145,side:-.056,h:.165,pitch:36,yaw:-44,roll:12,knee:-.46,hold:.12,across:.2,rise:-.12},laces:{clip:"power",fwd:-.15,side:.012,h:.18,pitch:44,yaw:10,roll:0,knee:0,across:0,rise:0},dip:{clip:"firm",fwd:-.15,side:.012,h:.18,pitch:40,yaw:12,roll:0,knee:0,across:0,rise:0},knuckle:{clip:"low",fwd:-.145,side:.02,h:.165,pitch:26,yaw:26,roll:0,knee:.05,across:-.04,rise:0},chip:{clip:"low",fwd:-.135,side:.012,h:.112,pitch:10,yaw:18,roll:0,knee:0,across:-.05,rise:.05},push:{clip:"low",fwd:-.12,side:.052,h:.13,pitch:4,yaw:66,roll:-10,knee:.34,across:-.06,rise:-.05}};function Xh(i,t,e,n){let s=Ld(0,FM(t.n-1.001,(e-t.q0)*60)),r=s|0,o=s-r,a=r*Cg,l=a+Cg,c=t.d,A=u=>(c[a+u]+(c[l+u]-c[a+u])*o)/4e3,f=n>0;for(let u=0;u<41;u++)i[u]=0;for(let u=0;u<11;u++)i[u]=A(u);for(let u=0;u<7;u++)i[(f?_.L:_.R)+u]=A(11+u),i[(f?_.R:_.L)+u]=A(18+u);for(let u=0;u<4;u++)i[(f?_.AL:_.AR)+u]=A(25+u),i[(f?_.AR:_.AL)+u]=A(29+u);if(!f)for(let u of[_.px,_.pyaw,_.proll,_.cyaw,_.croll,_.hyaw,_.L,_.R])i[u]=-i[u];return[A(41)*n,A(42),A(43)*n]}function Bg(i,t){let e=We(),n=Xh(e,i,0,t),s=t>0?_.R:_.L,r=LM(n[2]),o=Rg(n[2]);return[-(n[0]+r*e[s]+o*e[s+2]),-(n[1]-o*e[s]+r*e[s+2])]}var Pg=We();function Dg(i,t,e){let n=Xh(e,i.c,t,i.s);if(n[0]+=i.o[0],n[1]+=i.o[1],i.run&&t<-.12){let s=1-Nt(-.4,-.12,t),r=Xh(Pg,i.run,t,i.s);Eg(e,e,Pg,s),n[0]=Te(n[0],r[0]+i.ro[0],s),n[1]=Te(n[1],r[1]+i.ro[1],s),n[2]=Te(n[2],r[2],s)}return n}function Lg(i,t){let e=zM[i],n=Fd[e.clip],s={type:i,W:e,c:n,s:t,run:e.run&&Fd[e.run]},r=We(),o=Xh(r,n,0,t),a=t>0?_.R:_.L;return s.fix={y:e.h-r[a+1],pitch:e.pitch*Dd-r[a+3],yaw:e.yaw*Dd-(r[a+4]+(t>0?-1:1)*o[2]),roll:e.roll*Dd-r[a+5]*.6,knee:e.knee},s.o=Bg(n,t),s.run&&(s.ro=Bg(s.run,t)),s}function Fg(i,t,e){let{W:n,s}=i,r=i.fix,o=s>0?_.R:_.L,a=s>0?_.L:_.R,l=Nt(-.13,-.015,e)*(1-Nt(.05+(n.hold||0),.34+(n.hold||0),e)),c=Nt(-.075,-.005,e)*(1-Nt(0,.09,e)),A=Nt(-.13,-.015,e)*(1-Nt(.1,.46,e)),f=Nt(.01,.2,e)*(1-Nt(.34,.62,e));t[o+1]+=r.y*c+n.rise*f,t[o+3]+=r.pitch*A,t[o+4]+=r.yaw*l,t[o+5]=Te(t[o+5],n.roll*Ig/180,l),t[o+6]+=r.knee*Nt(-.16,-.02,e)*(1-Nt(.1,.36,e)),t[o]+=s*n.across*f,t[o+1]=Ld(t[o+1],Ve*.95+Ld(0,Rg(t[o+3]))*.105),i.type==="outside"&&(t[_.cyaw]+=s*.16*f,t[_.proll]+=0),i.type==="chip"&&(t[_.cpitch]-=.14*Nt(-.1,.02,e)*(1-Nt(.2,.5,e)),t[o+3]-=.5*Nt(0,.1,e)*(1-Nt(.3,.5,e)))}var{sin:Vn,cos:qh,abs:zd,min:bi,max:Qn,PI:Bs,atan2:UM,hypot:bC,sign:Nd}=Math,Cr=D,nc=nn,NM=new Cr(1,0,0),Ng=new Cr(0,1,0),kM=new Cr(0,0,1),zg=35*Bs/180,Hn=Wl("M").rest,ec=1.17,xa=Object.fromEntries(On.names.map((i,t)=>[i,t])),ya=Ve*ec,Jh=new Ht,Wn=i=>new nc().setFromAxisAngle(NM,i),oo=i=>new nc().setFromAxisAngle(Ng,i),hs=i=>new nc().setFromAxisAngle(kM,i),ce=(i,t,e)=>new Cr(i,t,e);function Yh(i,t){let e=i.clone().negate().normalize(),n=new Cr().crossVectors(e,t).normalize(),s=new Cr().crossVectors(n,e);return Jh.makeBasis(n,e,s),new nc().setFromRotationMatrix(Jh)}function tc(i,t){let e=i.length;if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=d=>(i[d+1][1]-i[d][1])/(i[d+1][0]-i[d][0]),r=d=>{if(d<=0)return 0;if(d>=e-1)return s(e-2);let g=s(d-1),m=s(d);return g*m<=0?0:2*g*m/(g+m)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,l=i[n][1],c=i[n+1][1],A=r(n)*o,f=r(n+1)*o,u=a*a,h=u*a;return l*(2*h-3*u+1)+A*(h-2*u+a)+c*(3*u-2*h)+f*(h-u)}function Ug(i,t,e,n,s,r){let o=t.clone().sub(i),a=o.length(),l=(n+s)*.998,c=1;a>l&&(r&&(c=bi(r,a/l)),a=bi(a,l*c)),n*=c,s*=c,o.normalize();let A=(a*a+n*n-s*s)/(2*a),f=Math.sqrt(Qn(0,n*n-A*A)),u=e.clone().addScaledVector(o,-e.dot(o));return u.lengthSq()<1e-4&&u.set(0,0,1).addScaledVector(o,-o.z),u.normalize(),{mid:i.clone().addScaledVector(o,A).addScaledVector(u,f),end:i.clone().addScaledVector(o,a),p:u}}function OM(i,t){let e=i.P,n=e.bones;Hn=Wl(e.kind||"M").rest,i.keeperSet||(e.set(We(),0,0,0),i.keeperSet=1),e.group.position.set(0,0,0),e.group.rotation.set(0,0,0),e.tilt.position.set(0,0,0),e.tilt.rotation.set(0,0,0);let{pq:s,cq:r}=t,o=s.clone().slerp(r,.5),a=(g,m,p,w)=>{n[g].position.copy(Hn[g]).sub(Hn[m]).applyQuaternion(p).add(n[m].position),n[g].quaternion.copy(w)};n[0].position.copy(t.hip).divideScalar(ec),n[0].quaternion.copy(s),a(1,0,s,o),a(2,1,o,r);let l=n[2].position.clone().add(ce(0,.36,0).applyQuaternion(r)),c=t.look.clone().divideScalar(ec).sub(l).normalize(),A=ce(0,1,0).applyQuaternion(r).lerp(Ng,.35).normalize(),f=new Cr().crossVectors(A,c).normalize(),u=new Cr().crossVectors(c,f);Jh.makeBasis(f,u,c);let h=new nc().setFromRotationMatrix(Jh),d=r.angleTo(h);d>1.05&&(h=r.clone().slerp(h,1.05/d)),t.nod&&h.multiply(Wn(t.nod)),a(3,2,r,r.clone().slerp(h,.45)),a(4,3,n[3].quaternion,h);for(let g of["L","R"]){let m=g==="L"?1:-1,p=xa["arm"+g],w=t.hands[g],v=Hn[p].clone().sub(Hn[2]).applyQuaternion(r).add(n[2].position),y=w.p.clone().divideScalar(ec),M=y.clone().sub(v).normalize(),S=Nt(.4,.52,y.distanceTo(v));v.addScaledVector(M,.045*S),y.addScaledVector(M,-.055);let x=Ug(v,y,w.pole,Hn[xa["fore"+g]].distanceTo(Hn[p]),Hn[xa["hand"+g]].distanceTo(Hn[xa["fore"+g]]),1.07),T=x.p.clone().negate(),L=hs(-m*zg);n[p].position.copy(v),n[p].quaternion.copy(Yh(x.mid.clone().sub(v),T)).multiply(L),n[p+1].position.copy(x.mid),n[p+1].quaternion.copy(Yh(x.end.clone().sub(x.mid),T)).multiply(L),n[p+2].position.copy(x.end),n[p+2].quaternion.copy(n[p+1].quaternion),n[p+2].scale.setScalar(1.26);let P=t.feet[g],B=xa["thigh"+g],U=Hn[B].clone().sub(Hn[0]).applyQuaternion(s).add(n[0].position),O=Ug(U,P.p.clone().divideScalar(ec),P.pole,Hn[B].distanceTo(Hn[B+1]),Hn[B+1].distanceTo(Hn[B+2]));O.mid.y<.075&&(O.mid.y=.075),O.end.y<.06&&(O.end.y=.06),n[B].position.copy(U),n[B].quaternion.copy(Yh(O.mid.clone().sub(U),O.p)),n[B+1].position.copy(O.mid);let R=Yh(O.end.clone().sub(O.mid),O.p);n[B+1].quaternion.copy(R);let G=P.q.clone().slerp(R.clone().multiply(Wn(P.toe??.55)),P.free||0);n[B+2].position.copy(O.end),n[B+2].quaternion.copy(G),a(B+3,B+2,G,G),!P.free&&P.heel>0&&n[B+3].quaternion.multiply(Wn(-bi(P.heel,.7)));let X=xa["clav"+g];n[X].position.copy(Hn[X]).sub(Hn[2]).applyQuaternion(r).add(n[2].position),n[X].quaternion.copy(r).slerp(n[p].quaternion.clone().multiply(hs(m*zg)),.12*S)}Ad(n,e.kind||"M",1)}function Zh(i){let{x:t,z:e,time:n,ball:s}=i,r=i.crouch||0,o=i.hop||0,a=Vn(Bs*si(o/.8)),l=Nt(.72,1,o),c=(1-Nt(0,.3,o))*(i.calm??1),A=n*4.4,f=Vn(A)*c,u={feet:{},hands:{}},h=.24+.07*l+.05*r,d=.8-.075*l-.1*r+.012*qh(A*2)*c;u.hip=ce(t+.045*f,d+.075*a,e-.1-.03*l);let g=.42+.1*l+.12*r;u.pq=hs(-.035*f).multiply(Wn(.34+.08*l+.1*r)),u.cq=hs(.03*f).multiply(Wn(g)),u.look=s||ce(t,1,e+9);for(let[m,p]of[["L",1],["R",-1]]){let w=Qn(0,-p*f-.25)*.05*c,v=.16+.18*l+w*5;u.feet[m]={p:ce(t+p*(h+0),ya+Vn(v)*.115+w+.06*a,e),q:oo(p*.26).multiply(Wn(v)),heel:v,pole:ce(p*.32,0,1),free:0},u.hands[m]={p:ce(t+.03*f+p*(.33+.05*l),.8+.02*Vn(A+p)*c-.03*l+.05*a,e+.42),pole:ce(p*.75,-.65,-.25)}}return u}var Ud=(i,t,e)=>({p:i.p.clone().lerp(t.p,e),q:i.q.clone().slerp(t.q,e),pole:i.pole.clone().lerp(t.pole,e),free:Te(i.free||0,t.free||0,e),heel:Te(i.heel||0,t.heel||0,e),toe:t.toe??i.toe});function GM(i){let{x:t,z:e,time:n,t:s,D:r,G:o,ball:a}=i,l=Nd(o.x-t)||1,c=s/r,A=Qn(0,s-r),f=zd(o.x-t),u=Qn(.16,bi(2.35,o.y)),h=l>0?"L":"R",d=l>0?"R":"L",g={feet:{},hands:{}},m=Zh({...i,hop:1,crouch:.25}),p=Qn(.32,bi(1.62,UM(f-.12,u-.52))),w=.99,v=ce(o.x-l*w*Vn(p),Qn(.24,u-w*qh(p)),o.z-.16),y=v.y,M=bi(.42,.1+.17*f),S=.72,x=zd(v.x-m.hip.x)*1.45/r,T=c<=0?0:c<S?1.0069*c*c:.522+1.707*(c-S),L=bi(.6,x*.17),P=Te(m.hip.x,v.x,bi(1,T))+l*L*(1-Math.exp(-A/.17)),B=m.hip.y,U=.185,O=c<1?tc([[0,B],[.3,bi(B,.66)-.03*(1-y)],[S,Te(.58,y,.6)],[1,y]],c):0,R=c<1?0:(y-Te(.58,y,.6))/(r*.28)*.16,G=y+R*A-4.9*A*A,X=(R+Math.sqrt(Qn(0,R*R+19.6*Qn(0,y-U))))/9.8;c>=1&&(O=A<X?Qn(U,G):U+.035*Vn(Bs*si((A-X)/.22))*si(y-.2)),g.hip=ce(P,O,Te(m.hip.z,v.z,Nt(.05,1,c))+.05*Nt(0,.4,A));let Q=Nt(0,X+.05,A),$=Nt(X+.05,X+.55,A),Y=1.5,it=p+(Y-p)*Q,k=tc([[0,0],[.18,.09],[.42,.36],[S,.73],[1,1]],c),tt=tc([[0,0],[.18,.2],[.42,.54],[S,.86],[1,1.03]],c),ut=l*(.42*Nt(.05,.5,c)*(1-.45*Nt(.6,1,c))+.3*Q),q=Vn(Bs*si(c))*0;g.pq=hs(-l*(c<1?p*k:Te(p,Y+.03,Q))).multiply(oo(ut*.8)).multiply(Wn(Te(.42,.1,Nt(.25,.9,c))+.1*Q+.1*$)),g.cq=hs(-l*(c<1?p*tt:Te(p*1.03,Y-.1,Q)-.16*$)).multiply(oo(ut)).multiply(Wn(Te(.52,-.04,Nt(.25,.95,c))+.12*Q+.16*$));let at=(gn,...z)=>ce(...z).applyQuaternion(gn).add(g.hip),dt=(gn,...z)=>ce(...z).applyQuaternion(gn),Ct=t+l*Te(.31,.31+M,Nt(0,.24,c)),At=tc([[0,.34],[.1,.25],[.24,.1],[.45,.16],[.62,.55],[.8,1.15]],c),Kt=Vn(Bs*si(c/.24))*.05,qe={p:ce(Ct+l*Vn(At)*.03,ya+Vn(bi(At,1.3))*.135+Kt,e+.04*Nt(0,.3,c)+(1-qh(At))*.1),q:oo(l*Te(.26,.72,Nt(0,.24,c))).multiply(Wn(At)),heel:At,pole:ce(l*.75,.1,1),free:0},Qt={p:at(g.pq,l*.07,-.86+.05*si(A/.3)+.1*$,-.13-.1*$),q:g.pq.clone(),pole:dt(g.pq,l*.15,0,1),free:1,toe:.85};g.feet[h]=Ud(qe,Qt,Nt(.76,1.02,c));let me=tc([[0,.34],[.2,.42],[.45,.95],[.6,1.25]],c),Ce={p:ce(t-l*.31+l*.03*Nt(.3,.6,c),ya+Vn(bi(me,1.3))*.135,e+(1-qh(me))*.1),q:oo(-l*.2+l*.35*Nt(.1,.5,c)).multiply(Wn(me)),heel:me,pole:ce(-l*.1+l*.35*Nt(.1,.5,c),.05,1),free:0},re=Nt(.62,1.05,c)*(1-.55*Nt(X*.4,X+.12,A)),mn={p:at(g.pq,-l*(.13+.1*re-.1*Q),-.8+.4*re+.12*$,-.1+.24*re+.16*Q),q:g.pq.clone(),pole:dt(g.pq,-l*(.55-.35*Q),.35,1),free:1,toe:.75};g.feet[d]=Ud(Ce,mn,Nt(.5,.86,c));let Je=Nt(.22,.97,c),Jn=Nt(.3,1,c),Fe=Vn(Bs*si(c/.42))*.1,Bi=dt(g.pq,1,0,0),en=at(g.cq,0,w,.16),Kn=c<1?o.clone().add(ce(g.hip.x-v.x,g.hip.y-v.y,g.hip.z-v.z).multiplyScalar(1-Nt(.75,1,c))):en.clone(),mi=Nt(0,.12,A);c>=1&&Kn.copy(o).add(ce(g.hip.x-v.x,g.hip.y-v.y,0)).lerp(en,mi);for(let[gn,z,ai]of[[h,l,Je],[d,-l,Jn]]){let Ie=m.hands[gn].p.clone().sub(m.hip).applyQuaternion(hs(-l*p*tt*.7)).add(g.hip);Ie.y-=Fe,Ie.z-=Fe*.4;let Se=Kn.clone().addScaledVector(Bi,z*.095).addScaledVector(dt(g.cq,0,1,0),z===l?.02:-.02);if(i.held)Se.copy(Kn).addScaledVector(Bi,z*.12).lerp(at(g.cq,z*.12,.34,.36),Nt(.03,.4,A));else{let xt=at(g.cq,z*.1,z===l?.88:.8,z===l?.2:.3);xt.y=Qn(z===l?.1:.13,xt.y),Se.lerp(xt,$)}Se.y=Qn(.105,Se.y),g.hands[gn]={p:Ie.lerp(Se,ai).addScaledVector(dt(g.cq,-z*.25*(z===l?0:1),.25,1),.24*Vn(Bs*ai)),pole:ce(z*.6,-.6,-.35).lerp(dt(g.cq,z*.55,-.2,-.75),Je)}}return g.look=c<1?o.clone().lerp(a||o,.6):i.held?o.clone().lerp(ce(g.hip.x,1,e+8),Nt(.3,.6,A)):(a||o).clone(),g.nod=i.sad?.35*$:0,c>=1&&g.look.distanceTo(g.hip)>12&&g.look.copy(o),g}function HM(i){let{x:t,z:e,t:n,D:s,G:r,time:o}=i,a=n/s,l=Zh({...i,hop:1,crouch:.1}),c=Nt(.15,1,a),A=Qn(.14,bi(2.6,r.y)),f=Qn(-.9,bi(.9,r.x-t)),u=Nd(f)||1,h=1-Nt(.35,.95,A),d=Nt(1.45,2,A),g={feet:{},hands:{}},m=Qn(0,r.z-e-.5)*.85*c,p=i.held?0:Nt(.35,.9,n-s),w=Nt(.05,.8,a)*f*.72,v=d*Qn(0,A-1.86)*Vn(Bs*si((n-s*.45)/(s*1.1+.12))),y=Vn(Bs*si(a/.55))*.07*d;g.hip=ce(l.hip.x+w,Te(Te(l.hip.y,.88,d*c),.47,h*c)-y+v,l.hip.z+.08*h*c+.06*d*c+m);let M=-f*.22*c;g.pq=hs(M*.6).multiply(Wn(Te(Te(.42,.12,d*c),.55,h*c))),g.cq=hs(M).multiply(Wn(Te(Te(.52,-.05,d*c),1.02,h*c)));for(let[S,x]of[["L",1],["R",-1]]){let T=x===u,L=T?Nt(.02,.34,a):Nt(.34,.72,a),P=Vn(Bs*si(T?a/.34:(a-.34)/.38))*.05,B=h*c*(T?0:1),U=Te(.34,.15,c)+.9*B+.8*d*si(v*6),O=d*si(v*5)*(T?1:0);g.feet[S]={p:ce(t+x*Te(.31,.23,c)+w*L,ya+Vn(bi(U,1.3))*.13+P+v+.22*O,e-.34*B+.08*O+m),q:oo(x*.24).multiply(Wn(U)),heel:U,pole:ce(x*Te(.32,.5,h*c),-.6*B,1),free:si(v*6)*.8,toe:.6};let R=(...Q)=>ce(...Q).applyQuaternion(g.cq).add(g.hip),G=g.hip.clone().add(ce(x*.31,.02,.5)),X=ce(r.x+x*(i.held?.12:.1),A,r.z-.02);X.y=Qn(.11,X.y),i.held&&X.lerp(R(x*.12,.34,.36),Nt(.03,.35,n-s)),g.hands[S]={p:l.hands[S].p.clone().add(ce(w,0,0)).lerp(X,c).lerp(G,p),pole:ce(x*Te(.7,.45,d),-.65,-.25)}}return g.look=i.held?ce(g.hip.x,1,e+8):i.ball?ce(i.ball.x,i.ball.y,Qn(i.ball.z,e+1.1)):r.clone(),g}function Kh(i,t,e){if(e<=0)return i;if(e>=1)return t;let n={hip:i.hip.clone().lerp(t.hip,e),pq:i.pq.clone().slerp(t.pq,e),cq:i.cq.clone().slerp(t.cq,e),look:i.look.clone().lerp(t.look,e),nod:Te(i.nod||0,t.nod||0,e),hands:{},feet:{}};for(let s of["L","R"])n.hands[s]={p:i.hands[s].p.clone().lerp(t.hands[s].p,e),pole:i.hands[s].pole.clone().lerp(t.hands[s].pole,e)},n.feet[s]=Ud(i.feet[s],t.feet[s],e);return n}function VM(i,t,e){let n=Nd(t.go?.G.x-t.x)||1,s=i.hip,r=Te(s.x,t.upX??s.x,.4),o=s.z+.05,a={hip:ce(r-n*.12,.45,o),pq:hs(-n*.42).multiply(Wn(.62)),cq:hs(-n*.34).multiply(Wn(.92)),look:i.look,nod:0,feet:{},hands:{}};for(let[l,c]of[["L",1],["R",-1]]){let A=c===n;a.hands[l]={p:ce(r+n*(A?.5:.12),.11,o+(A?.34:.46)),pole:ce(c*.6,.2,-.4)},a.feet[l]=A?{p:ce(r-n*.1,ya+.1,o-.42),q:Wn(1.2),heel:1.2,pole:ce(n*.4,-.5,1),free:0}:{p:ce(r-n*.42,ya,o+.02),q:oo(-n*.3).multiply(Wn(.1)),heel:.1,pole:ce(-n*.5,.2,1),free:0}}return Kh(Kh(i,a,Nt(0,.52,e)),Zh({...t,x:t.upX??s.x,z:t.upZ??t.z,hop:0}),Nt(.44,1,e))}function kg(i,t){let e=t.q===void 0?0:t.q<0?si((t.q+.3)/.3):1,n={...t,hop:e},s=Zh(n);if(t.go&&t.go.t>0){let a={...t,...t.go},l=zd(a.G.x-t.x),c=t.go.dive??l>(a.G.y<.6?.55:.72)?GM(a):HM(a);s=Kh(s,c,Nt(0,.07,a.t)),t.up>0&&(s=VM(s,t,t.up))}let r=i.last,o=r?t.time-r.time:9;if(o>0&&o<.06&&s.hip.distanceTo(r.hip)>.16&&(i.fade={from:i.pose,at:t.time}),i.last={time:t.time,hip:s.hip.clone()},i.fade){let a=Nt(0,.13,t.time-i.fade.at);a>=1||t.time<i.fade.at?i.fade=null:s=Kh(i.fade.from,s,a)}if(t.grab&&t.go&&!t.held)for(let[a,l]of[["L",1],["R",-1]])s.hands[a].p.lerp(t.grab.p.clone().addScaledVector(ce(1,0,0).applyQuaternion(s.cq),l*.1),t.grab.w);OM(i,s),i.pose=s,i.ballAt=s.hands.L.p.clone().add(s.hands.R.p).multiplyScalar(.5).add(ce(0,0,.05).applyQuaternion(s.cq))}var{ss:Vt,mix:fi,angle:Og}=pa,{sin:ao,cos:Gg,max:Zi,min:Mi,PI:ir,exp:QM,atan2:WM}=Math,Si={scene:null},Hg=new D(0,1,0),Br=class{constructor(t){this.pl=new fa(t),Si.scene.add(this.pl.group),this.pose=We(),this.t=We(),this.b=We(),this.slip=0,this.time=Math.random()*9,this.ry=0,this.at=[0,0,0],this.kw=0,this.H={P:this.pl}}update(t,e){this.time+=e;let n=this.t,s=t.act,r=t.v,o=Gg(t.yaw),a=ao(t.yaw),l=t.vx*a+t.vz*o,c=t.vx*o-t.vz*a,A=Zi(r,.01);t.ph=(t.ph+yd(r)*e*(r>.15?1:0))%1;let f=null,u=0,h=Vt(.25,1.1,r),d=t.gk?1:Si.sim&&Si.sim.ball.owner&&Si.sim.ball.owner.team!==t.team?.35:.08;fn(n,this.time,t.id,d*(t.gk?.9:.8)),h>0&&(xd(this.b,r,c/A,l/A,t.ph,{low:t.gk?.8:0}),Ts(n,n,this.b,h)),n[_.croll]-=t.lean*.2*h,n[_.proll]-=t.lean*.13*h,n[_.px]+=t.lean*.05*h;let g=30;if(this.sp=(this.sp||0)+((t.sprint?1:0)-(this.sp||0))*Mi(1,e*7),this.sp>.02&&(n[_.cpitch]+=.13*this.sp*h,n[_.ppitch]+=.05*this.sp*h,n[_.hpitch]-=.12*this.sp*h,n[_.AL+3]+=.25*this.sp*h,n[_.AR+3]+=.25*this.sp*h),!s&&Si.sim){let v=Si.sim.ball,y=Og(t.yaw,WM(v.x-t.x,v.z-t.z));n[_.hyaw]+=Zi(-1,Mi(1,y))*.7,v.owner===t&&(n[_.hpitch]+=.16*h)}if(s||(this.hands=0),s)switch(s.type){case"strike":{let v=Ji[s.style],y=no[s.style],M=s.t<v?(s.t-v)*1.25:s.t-v,S=s.shot?s.shot.yaw:s.face+s.foot*.35;this.kick!==s&&(this.kick=s,this.K=Lg({curl:"inside",chip:"chip",pass:"push"}[s.style]||"laces",-s.foot),this.hit=null),(!s.hit||!this.hit)&&(this.hit=Si.sim.spot(t,s));let x=this.K,T=Dg(x,M,this.b),L=T[0]-x.s*x.W.side,P=T[1]+x.W.fwd-.02,B=Gg(S),U=ao(S);if(Fg(x,this.b,M),s.rise>.06){let O=Vt(-.2,-.01,M)*(1-Vt(.05,.32,M)),R=x.s>0?_.R:_.L,G=this.b;G[R+1]+=Mi(.8,s.rise)*O,G[_.croll]+=(x.s>0?1:-1)*.42*Mi(1,s.rise/.6)*O,G[_.proll]+=(x.s>0?1:-1)*.3*Mi(1,s.rise/.6)*O,G[_.cpitch]-=.16*O,G[R+6]+=.35*O}u=Vt(0,Mi(.1,v*.55),s.t)*(1-Vt(y-.24,y,s.t)),Ts(n,n,this.b,u),f=[this.hit[0]+B*L+U*P,this.hit[1]-U*L+B*P,S+T[2]],g=90;break}case"header":{let v=s.C,y=s.t,M=Vt(v*.3,v,y)*(1-Vt(v+.04,v+.34,y)),S=Vt(v*.25,v*.8,y)*(1-Vt(v*.86,v*1.12,y)),x=Vt(v*.84,v*1.1,y)*(1-Vt(v+.12,v+.42,y)),T=Vt(0,v*.22,y)*(1-Vt(v*.28,v*.55,y))+Vt(v+.28,v+.36,y)*(1-Vt(v+.38,s.len,y)),L=Zi(0,s.lift),P=Mi(1,L/.25);u=Vt(0,.08,y)*(1-Vt(s.len-.14,s.len,y));let B=this.b;fn(B,this.time,t.id,.1),B[_.ry]=L*M,B[_.py]-=.13*T*(.4+.6*P)+Zi(0,-s.lift)*M,B[_.cpitch]+=-.42*S+.62*x,B[_.ppitch]+=.16*S-.18*x,B[_.hpitch]+=-.34*S+.34*x,B[_.pz]+=-.05*S+.05*x;let U=M*P;B[_.L+2]+=-.3*U*(1-.5*x),B[_.R+2]+=-.14*U+.26*x*P,B[_.L+1]+=.2*U,B[_.R+1]+=.1*U,B[_.L+3]=1.05*U,B[_.R+3]=.75*U;for(let[O,R]of[[_.AL,1],[_.AR,-1]])B[O]=fi(B[O],.95-1.5*x,Zi(S,x)*.9),B[O+1]=fi(B[O+1],.95,Zi(M,S)*.9),B[O+3]=fi(B[O+3],1.25,Zi(M,S));Ts(n,n,B,u),g=70;break}case"hop":{let v=s.t>0?ao(ir*Mi(1,s.t/s.len)):0;fn(n,this.time,t.id,.05),n[_.ry]=.3*v,n[_.L+3]=n[_.R+3]=.8*v,n[_.AL]=n[_.AR]=.75,n[_.AL+1]=n[_.AR+1]=-.12,n[_.AL+3]=n[_.AR+3]=1.1,n[_.hpitch]-=.12*v,g=45;break}case"fall":{let v=s.t,y=Vt(.04,.36,v),M=Vt(s.len-.52,s.len-.06,v),S=y*(1-M),x=Vt(.05,.24,v)*(1-Vt(.55,.9,v));fn(n,this.time,t.id,0),n[_.rpitch]=1.42*S,n[_.ry]=.14*S+.1*ao(ir*Mi(1,v/.36)),n[_.rroll]=s.side*.55*Vt(.4,.75,v)*(1-M),n[_.AL]=fi(n[_.AL],2.1,Zi(x,S*.6)),n[_.AR]=fi(n[_.AR],2.2,Zi(x,S*.6)),n[_.AL+1]=fi(n[_.AL+1],.55,S),n[_.AR+1]=fi(n[_.AR+1],.45,S),n[_.AL+3]=n[_.AR+3]=fi(.5,.9,S),n[_.L+2]-=.16*S,n[_.R+2]+=.1*S,n[_.L+1]+=.1*S,n[_.R+1]+=.05*S,n[_.L+3]=.9*S,n[_.R+3]=.7*S,n[_.hpitch]=-.45*S,n[_.py]-=.16*ao(ir*M),g=40;break}case"throwin":{let v=s.wait?0:s.t,y=s.C||.3,M=s.wait?0:Vt(0,y*.6,v)*(1-Vt(y*.66,y,v)),S=s.wait?0:Vt(y*.66,y+.06,v)*(1-Vt(y+.2,s.len||.72,v)),x=Vt(0,.2,this.hands=Mi(1,(this.hands||0)+e))*(s.wait?1:1-Vt(y+.15,s.len,v));fn(n,this.time,t.id,.05),n[_.hold]=x,n[_.hx]=0,n[_.hy]=s.h[0],n[_.hz]=s.h[1],n[_.spread]=.105,n[_.cpitch]+=-.36*M+.5*S,n[_.ppitch]+=.14*M-.1*S,n[_.hpitch]+=.2*M-.25*S,n[_.L+2]+=.2,n[_.R+2]-=.2,n[_.R+3]+=.55*Zi(M,S),n[_.R+1]+=.05*Zi(M,S),g=60;break}case"claim":{let v=s.C,y=s.t,M=Vt(v*.25,v,y)*(1-Vt(v+.06,v+.36,y)),S=Vt(v*.15,v*.85,y)*(1-Vt(s.len-.2,s.len,y)),x=Vt(0,v*.2,y)*(1-Vt(v*.25,v*.5,y));fn(n,this.time,t.id,.35*(1-S)),n[_.ry]=s.lift*M,n[_.py]-=.12*x,n[_.hold]=S,n[_.hx]=0,n[_.hy]=fi(1.25,s.by-s.lift*M,S),n[_.hz]=.24,n[_.spread]=.1,n[_.hpitch]=-.35*S,n[_.L+2]+=.2*M,n[_.L+1]+=.3*M,n[_.L+3]=.3*M,g=60;break}case"trap":ql(n,{foot:-1,bx:-.05,bz:.34},.15),n[_.hpitch]+=.18,g=40;break;case"head":{let v=Mi(1,s.t/s.len),y=Math.sin(ir*v);n[_.py]+=.34*y,n[_.cpitch]+=(v<.42?-.34*Vt(0,.4,v):-.34+.95*Vt(.42,.58,v))*(1-Vt(.75,1,v)),n[_.AL]+=.9*y,n[_.AR]+=.9*y,g=50;break}case"poke":ql(n,{foot:-1,bx:-.06,bz:.55},s.t),g=45;break;case"slide":Ts(n,n,Sd(this.b,s,s.t),1),g=40;break;case"stumble":Ed(n,s.t);break;case"dive":_d(n,{dir:s.dir,high:s.high},s.t),g=60;break;case"hold":bd(n,Vt(0,.12,s.t));break;case"throw":Ts(n,n,Md(this.b,s.t),Vt(0,.08,s.t)),g=45;break;case"step":Td(n,s.t,s.side),g=50;break;case"drag":{let v=s.t/s.len,y=Vt(.02,.18,v)*(1-Vt(.36,.55,v));n[_.R+1]+=.17*y,n[_.R+2]=fi(n[_.R+2],.34-.22*Vt(.12,.4,v),y),n[_.R+3]=fi(n[_.R+3],-.25,y),n[_.py]-=.07*y,n[_.cpitch]+=.16*y,n[_.hpitch]+=.22*y,n[_.AL+1]+=.7*y,n[_.AR+1]+=.7*y,g=45;break}case"meg":ql(n,{foot:-1,bx:-.04,bz:.5},s.t),g=50;break;case"rain":{let v=s.t/s.len,y=Vt(0,.22,v)*(1-Vt(.45,.9,v)),M=Vt(.18,.4,v)*(1-Vt(.5,.8,v));n[_.cpitch]+=.42*y,n[_.hpitch]-=.25*y,n[_.ry]=.12*M,n[_.R+1]+=.42*M,n[_.R+2]-=.34*M,n[_.R+3]+=1*M,n[_.L+2]+=.1*y,n[_.AL+1]+=.9*y,n[_.AR+1]+=.9*y,n[_.AL]-=.5*y,n[_.AR]-=.5*y,g=50;break}case"spin":n[_.cpitch]+=.12,n[_.py]-=.05,n[_.AL+1]+=.6,n[_.AR+1]+=.6;break;case"look":n[_.hyaw]+=1.05*ao(s.t/s.len*ir*2),n[_.cyaw!==void 0?_.cyaw:_.hyaw]+=.12*ao(s.t/s.len*ir*2);break;case"call":{let v=Vt(0,.18,s.t)*(1-Vt(s.len-.2,s.len,s.t));n[_.AR]=fi(n[_.AR],2.7,v),n[_.AR+3]=fi(n[_.AR+3],.25,v),g=45;break}case"cheer":Cd(n,s.kind,s.t,t.id),g=s.kind==="slide"?14:35;break}Ts(this.pose,this.pose,n,1-QM(-e*g));let m=this.pl.mat.userData.u,p=s&&s.type==="cheer"?s.kind==="sad"?0:1:s&&(s.type==="strike"||s.type==="header")?.1:.22;m.smile.value+=(p-m.smile.value)*Mi(1,e*8),m.brow.value+=((s&&["strike","slide","dive"].includes(s.type)?1:0)-m.brow.value)*Mi(1,e*10),this.pl.face(0,e);let w=this.at;w[0]=t.x,w[1]=t.z,w[2]=t.yaw,f&&(w[0]=fi(t.x,f[0],u),w[1]=fi(t.z,f[1],u),w[2]=t.yaw+Og(t.yaw,f[2])*u),this.pl.set(this.pose,w[0],w[1],w[2]),t.gk&&this.save(t,e)}save(t,e){let n=Si.sim.ball.shot,s=t.act&&t.act.type==="dive"?t.act:null,r=!s&&!t.act&&n&&n.keeper===t&&!n.met,o=s||r,a=this.pl.bones,l=1.17;if((o&&!this.on||s&&!this.was)&&(this.from=s&&this.on?this.from:null),this.was=s,this.on=o,this.kw=Zi(0,Mi(1,this.kw+e*(o?13:-7))),o){let c=t.team?-1:1,A=-c*N,f=(v,y,M)=>new D(v*c*l,y*l,(M-A)*c*l),u=Si.sim.ball,h={x:(s?s.x0:t.x)*c*l,z:((s?s.z0:t.z)-A)*c*l,time:this.time,q:s?1:n.t-n.dive.at,ball:f(u.x,u.y,u.z)};if(s){let v=f(...s.G);h.go={t:s.t,D:s.D,G:v},s.saved&&Si.sim.ball.shot&&(h.grab={p:h.ball.clone().setZ(v.z),w:Vt(s.D-.1,s.D,s.t)*(1-Vt(s.D+.02,s.D+.12,s.t))}),h.up=Vt(1.02,1.72,s.t),h.upX=t.x*c*l,h.upZ=h.z}let d=a.map(v=>[v.position.clone(),v.quaternion.clone()]),g=this.pl.group,m=this.pl.tilt;g.updateMatrix(),m.updateMatrix();let p=new Ht().makeRotationY(t.team?ir:0).setPosition(0,0,A).invert().multiply(g.matrix).multiply(m.matrix),w=new nn().setFromAxisAngle(Hg,-(t.team?ir:0)).multiply(g.quaternion).multiply(m.quaternion);kg(this.H,h),this.solved=a.map(v=>[v.position.clone(),v.quaternion.clone()]),this.frame=[0,A,t.team?ir:0],this.mixBones(d,p,w)}else if(this.kw>0&&this.solved){let c=a.map(m=>[m.position.clone(),m.quaternion.clone()]),A=this.pl.group,f=this.pl.tilt;A.updateMatrix(),f.updateMatrix();let[u,h,d]=this.frame,g=new Ht().makeRotationY(d).setPosition(u,0,h).invert().multiply(A.matrix).multiply(f.matrix);this.mixBones(c,g,new nn().setFromAxisAngle(Hg,-d).multiply(A.quaternion).multiply(f.quaternion))}}mixBones(t,e,n){let s=Vt(0,1,this.kw),[r,o,a]=this.frame,l=this.pl.group;l.position.set(r,0,o),l.rotation.set(0,a,0),this.pl.tilt.position.set(0,0,0),this.pl.tilt.rotation.set(0,0,0),this.pl.bones.forEach((c,A)=>{let f=t[A][1].premultiply(n);c.position.copy(t[A][0].applyMatrix4(e).multiplyScalar(1/l.scale.x)).lerp(this.solved[A][0],s),c.quaternion.copy(f).slerp(this.solved[A][1],s)})}dispose(){Si.scene.remove(this.pl.group),this.pl.mat.userData.u.kit.value.dispose(),this.pl.mat.dispose(),this.pl.skel.dispose()}};var Gd="../sound/",an=null,$h=null,_a=null,tu=null,us=null,kd=null,wa=new Map,ba=()=>an.currentTime,Pr=Math.random,XM=(i,t)=>{try{let e=localStorage.getItem(i);return e===null?t:e==="1"}catch{return t}},YM=(i,t)=>{try{localStorage.setItem(i,t?"1":"0")}catch{}},Ps=XM("kickademy.voice",!0),Hd=!0,Vd=!0;function Qg(i,t){if(an!==i){an=i,$h=t,_a=an.createGain(),_a.gain.value=0,_a.connect($h),tu=an.createGain(),tu.gain.value=1.05,tu.connect($h),KM(),ac(),Sa();for(let e of["pointerup","keydown"])addEventListener(e,lc,{passive:!0})}}var ac=()=>kd=kd||fetch(Gd+"voice.json?v=5").then(i=>i.ok?i.json():Promise.reject()).then(i=>us=i).catch(()=>{kd=null,us=null}),qM=["floodlights","cage","theblock","samba","glory","twelveyards","derbyday","victorylap"],Wg="floodlights",ic=[],Ze=null,Vg=null,sr="",Od=!1,Qd=.3,oc=1,nu=0,Xg=!1,Yg=i=>{Wg=i},JM="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";function KM(){Ze=new Audio,Ze.preload="auto",Ze.src=JM,Vg=an.createMediaElementSource(Ze),Vg.connect(_a),Ze.addEventListener("ended",()=>{sr&&(clearTimeout(nu),nu=setTimeout(Sa,1800))}),Ze.play().catch(()=>{})}var qg=()=>Hd&&!Xg&&!document.hidden,lc=()=>{qg()&&Ze&&sr&&Ze.paused&&!Ze.ended&&Ze.play().catch(()=>{})};async function Sa(){if(!(!an||Od||!qg())){Od=!0;try{eu||(ic=[Wg]),ic.length||(ic=qM.filter(n=>n!==eu).sort(()=>Pr()-.5));let i=ic[0],t=await fetch(Gd+i+".mp3?v=5");if(!t.ok)throw 0;let e=await t.blob();ic.shift(),eu=i,sr&&URL.revokeObjectURL(sr),sr=URL.createObjectURL(new Blob([e],{type:"audio/mpeg"})),Ze.src=sr,co(!0),lc()}catch{clearTimeout(nu),nu=setTimeout(Sa,2e4)}finally{Od=!1}}}var eu="";function co(i){_a&&_a.gain.setTargetAtTime(Hd?Qd*oc:0,ba(),i?.05:.4)}function Wd(i){Qd=i,co()}function Jg(i){Hd=i,co(!0),an&&(i?sr&&!Ze.ended?lc():Sa():Ze.pause())}function Kg(i){Vd=i,co(!0),i||ou()}function Zg(i){Xg=i,an&&(i?Ze.pause():sr&&!Ze.ended?lc():Sa())}document.addEventListener("visibilitychange",()=>{Ze&&(document.hidden?(Ze.pause(),ou()):sr&&!Ze.ended?lc():Sa())});function Xd(i){let t=us&&us[i];if(!t||!an)return null;let e=wa.get(t);return e||(e=fetch(Gd+"v/"+t+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>new Promise((s,r)=>an.decodeAudioData(n,s,r))),wa.set(t,e),e.catch(()=>wa.delete(t)),wa.size>90&&wa.delete(wa.keys().next().value)),e}var Ma=i=>!!(us&&us[i]);var jg=[],rc=null,lo=-1,sc=0,iu=0;function ou(){if(sc++,rc){try{rc.stop()}catch{}rc=null}lo=-1,oc=1,co()}async function su(i,t=2,e=1){if(!Ps||!Vd||!an||document.hidden)return!1;await ac(),i=[].concat(i);for(let s of i)Ma(s)||jg.push(s);if(i=i.filter(Ma),!i.length||lo>=0&&t<=lo&&t<3)return!1;ou();let n=sc;lo=t;try{for(let s of i){let r=await Xd(s);if(n!==sc)return!1;if(r&&(oc=.42,co(),await new Promise(o=>{let a=an.createBufferSource(),l=an.createGain();l.gain.value=e,a.buffer=r,a.connect(l),l.connect(tu),a.onended=o,setTimeout(o,r.duration*1e3+400),rc=a,a.start(),window.__snd&&window.__snd.said.push(s)}),n!==sc))return!1}}catch{}return n===sc&&(rc=null,lo=-1,oc=1,co(),iu=an?ba():0),!0}var ZM={kick:[2,1,0],kick3:[2,1,0],shot:[1,.55,.6],goal:[3,1,0],goalhead:[3,1,0],goalvolley:[3,1,0],goalpen:[3,1,0],goalfree:[3,1,0],them:[3,1,0],save:[2,.9,0],post:[2,1,0],miss:[2,.8,0],cross:[1,.6,.5],corner:[1,.8,.3],cornerthem:[1,.8,.3],throw:[0,.35,1],goalkick:[0,.4,1],foul:[2,1,0],penalty:[3,1,0],penaltythem:[3,1,0],free:[1,.9,.3],wall:[2,1,0],steal:[1,.5,1.6],skill:[1,.45,1.6],golden:[3,1,0],win:[3,1,0],lose:[3,1,0],draw:[3,1,0],last:[2,1,0],talk:[0,1,6],emma:[0,1,6],on:[0,.3,4]},jh={};function ru(i){if(!us)return null;let t=jh[i];if(!t||!t.length){t=[];for(let n=0;Ma((i.includes(".")?i:"c."+i)+"."+n);n++)t.push(n);t.sort(()=>Pr()-.5),t.length>1&&t[0]===jh[i+"!"]&&t.push(t.shift()),jh[i]=t}if(!t.length)return null;let e=t.shift();return jh[i+"!"]=e,(i.includes(".")?i:"c."+i)+"."+e}function Tn(i,t=[]){let e=ZM[i]||[2,1,0];if(!Ps||!an||!us){an&&ac();return}if(Pr()>e[1]||e[0]<3&&ba()-iu<e[2])return;let n=[ru(i),...[].concat(t).map(s=>s&&(Ma(s)?s:ru(s)))].filter(Boolean);return su(n,e[0])}var $g=i=>ac().then(()=>{if(!Ps)return;Object.keys(us||{}).filter(e=>i.some(n=>e.startsWith("c."+n+".")||e.startsWith(n+"."))).slice(0,70).forEach((e,n)=>setTimeout(()=>Xd(e),n*60))});function Yd(i,t,e,n){if(!i)return Tn("them",n&&n[0]===n[1]?[]:[]);let[s,r]=n||[1,0],o=[];return t&&Ma("n."+t+".0")&&Pr()<.75?o.push("n."+t):s===r?o.push("level"):s===r+1?o.push("lead"):s>2&&s-r>1&&Pr()<.6&&o.push("again"),Pr()<.45&&o.push("emmagoal"),Tn({header:"goalhead",volley:"goalvolley",penalty:"goalpen",free:"goalfree"}[e]||"goal",o)}function tv(i){if(!an||!Ps||lo>=0||ba()-iu<7.5)return;iu=ba()+Pr()*4;let t=Pr();if(i&&t<.3)return su(ru("on."+i),0);su(ru(t<.65?"talk":"emma"),0)}async function Ao(i,t=1,e={}){if(!an||!Vd)return null;await ac();try{let n=await Xd("x."+i);if(!n)return null;let s=an.createBufferSource(),r=an.createGain();return s.buffer=n,e.loop&&(s.loop=!0,s.loopStart=.2,s.loopEnd=11.2),s.playbackRate.value=e.rate||1,r.gain.value=t,s.connect(r),r.connect(e.out||$h),s.start(ba()+(e.at||0)),{n:s,g:r}}catch{return null}}var qd=i=>Ma("x."+i),ev=(i="")=>`<button type="button" data-a="vox" class="${i}" aria-pressed="${Ps}">Voices ${Ps?"on":"off"}</button>`;function jM(i){Ps=i,YM("kickademy.voice",i),i||ou()}document.addEventListener("click",i=>{let t=i.target.closest&&i.target.closest("[data-a=vox]");t&&(jM(!Ps),t.textContent="Voices "+(Ps?"on":"off"),t.setAttribute("aria-pressed",Ps))});var $M=()=>({song:eu,playing:!!Ze&&!Ze.paused,time:Ze?Ze.currentTime:0,prio:lo,lvl:Qd,duck:oc,map:us?Object.keys(us).length:0});location.hash.startsWith("#test")&&(window.__snd={state:$M,say:su,call:Tn,goalCall:Yd,said:[],get missing(){return[...new Set(jg)]}});var $d={};Ip($d,{crowd:()=>hu,music:()=>Ca,note:()=>tS,pause:()=>Zd,setMusic:()=>uu,setSound:()=>Au,sfx:()=>jd,unlock:()=>cu});var Ue=null,Ei,Ea,ho,iv=!0,au,lu,Jd=!1,Kd="menu",Ta=()=>Ue.currentTime;function cu(){if(!Ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{Ue=new i}catch{return}Ei=Ue.createGain(),Ei.gain.value=iv?.8:0;let t=Ue.createDynamicsCompressor();Ei.connect(t),t.connect(Ue.destination),au=Ue.createBuffer(1,Ue.sampleRate*3,Ue.sampleRate);let e=au.getChannelData(0),n=0;for(let r=0;r<e.length;r++){let o=Math.random()*2-1;n=.97*n+.03*o,e[r]=o*.35+n*3}let s=Ue.createBufferSource();s.buffer=au,s.loop=!0,ho=Ue.createBiquadFilter(),ho.type="bandpass",ho.frequency.value=620,ho.Q.value=.6,Ea=Ue.createGain(),Ea.gain.value=.05,s.connect(ho),ho.connect(Ea),Ea.connect(Ei),s.start(),Wd(sv[Kd]||.2),Qg(Ue,t),Ao("crowd",1,{loop:!0,out:lu=Ue.createGain()}).then(r=>{r&&(Jd=!0,lu.connect(Ei),lu.gain.value=.05)})}Ue.state==="suspended"&&Ue.resume().catch(()=>{})}function Au(i){iv=i,Kg(i),Ei&&Ei.gain.setTargetAtTime(i?.8:0,Ta(),.03)}function Zd(i){Zg(i),Ue&&(i?Ue.suspend():Ue.resume()).catch(()=>{})}function hu(i){Ea&&(Jd&&lu.gain.setTargetAtTime(.05+i*.55,Ta(),.3),Ea.gain.setTargetAtTime((.035+i*.26)*(Jd?.35:1),Ta(),.25),ho.frequency.setTargetAtTime(560+i*500,Ta(),.3))}function Xn(i,t,e,n=1,s="bandpass",r,o=0){if(!Ue)return;let a=Ue.createBufferSource(),l=Ue.createBiquadFilter(),c=Ue.createGain(),A=Ta()+o;a.buffer=au,l.type=s,l.frequency.setValueAtTime(e,A),r&&l.frequency.exponentialRampToValueAtTime(r,A+i),l.Q.value=n,c.gain.setValueAtTime(0,A),c.gain.linearRampToValueAtTime(t,A+.004),c.gain.exponentialRampToValueAtTime(8e-4,A+i),a.connect(l),l.connect(c),c.connect(Ei),a.start(A,Math.random()*2),a.stop(A+i+.02)}function ri(i,t,e,n="sine",s,r=0){if(!Ue)return;let o=Ue.createOscillator(),a=Ue.createGain(),l=Ta()+r;o.type=n,o.frequency.setValueAtTime(i,l),s&&o.frequency.exponentialRampToValueAtTime(s,l+t),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(e,l+.005),a.gain.exponentialRampToValueAtTime(8e-4,l+t),o.connect(a),a.connect(Ei),o.start(l),o.stop(l+t+.02)}var jd={step(i){Xn(.045,.035+.05*i,620,.9,"bandpass",300)},clap(){for(let i=0;i<3;i++)for(let t=0;t<5;t++)Xn(.05,.11,1500+t*170,1.4,"bandpass",900,[0,.29,.58][i]+t*.008)},chant(){for(let i=0;i<3;i++){for(let t of[0,.45,.9,1.125,1.35])Ao("claps",.5,{at:i*1.8+t,out:Ei});Ao("hey",.55,{at:i*1.8+1.35,out:Ei})}},call(){Math.random()<.22&&Ao("pal"+(Math.random()*8|0),.5,{out:Ei})},kick(i=.7){ri(150,.13,.75*i+.2,"sine",48),Xn(.06,.5*i+.15,1900,.8)},pass(){ri(170,.08,.4,"sine",70),Xn(.04,.25,1500)},tap(){ri(190,.05,.13,"sine",110)},bounce(i=4){ri(125,.09,Math.min(.4,i*.06),"sine",60),Xn(.03,Math.min(.2,i*.03),900)},wall(i=8){let t=Math.min(.6,i*.045);ri(92,.16,t,"triangle",58),Xn(.12,t*.7,380,.8)},fence(i=6){let t=Math.min(.35,i*.04);Xn(.5,t,3600,3),Xn(.35,t*.6,2300,5,"bandpass",1900,.03)},post(){ri(830,.7,.4,"triangle"),ri(1370,.5,.22),Xn(.05,.5,2500)},net(){Xn(.42,.5,2600,.7,"bandpass",900)},save(){Xn(.1,.6,700,.8),ri(210,.1,.4,"sine",90)},tackle(){Xn(.22,.32,1200,.6,"bandpass",500)},skill(){Xn(.18,.2,1800,1.2,"bandpass",4200)},dive(){Xn(.25,.2,900,.7,"bandpass",300)},whistle(i=1){for(let t=0;t<i;t++)ri(2350,t===i-1&&i>1?.55:.22,.16,"square",2290,t*.3),ri(2480,t===i-1&&i>1?.55:.22,.12,"square",2410,t*.3)},goal(){let i=qd("roar");i&&Ao("roar",1,{out:Ei}),Xn(2.8,i?.2:.75,760,.5,"bandpass",620),Xn(2.2,i?.1:.35,1500,.7,"bandpass",1100,.1)},ooh(){if(qd("ooh")){Ao("ooh",.6,{out:Ei});return}Xn(1.1,.38,520,.9,"bandpass",340)},win(){[523,659,784,1047,784,1047,1319].forEach((i,t)=>ri(i,.28,.22,"triangle",i,.12*t))},lose(){[440,392,330].forEach((i,t)=>ri(i,.35,.16,"triangle",i,.18*t))},ui(){ri(620,.06,.16,"triangle",900)},tick(){ri(1100,.05,.14,"square")}},sv={walk:.3,menu:.5,play:.15,hot:.2,goal:.42,end:.45};function Ca(i){i!==Kd&&(Kd=i,Wd(sv[i]||.2))}function uu(i){Jg(i)}var tS=i=>{let t=[392,494,587,784][i];ri(t,.32,.22,"triangle",t,0),ri(t*2,.2,.06,"sine",t*2,0)};Yp();Yg("cage");var{ss:XC,sat:uc,mix:qn,angle:eS}=pa,{sin:Ci,cos:Ir,abs:hc,min:Ti,max:ds,PI:Dr,hypot:Ls,atan2:mv,exp:vu}=Math,Yt=i=>document.querySelector(i),Bu=location.hash.includes("test"),fe=jd,gv="kickademy.street3v3."+(window.name||"me"),kt={open:1,stars:{},wins:0,skin:1,hair:0,hairColor:0,kit:0,number:10,name:"",sound:!0,music:!0,level:0};try{kt={...kt,...JSON.parse(localStorage.getItem(gv)||"{}")}}catch{}var po=()=>{try{localStorage.setItem(gv,JSON.stringify(kt))}catch{}},vo=null,_u="";window.addEventListener("message",i=>{i.source!==parent||i.data!=="kickademy-connect-v1"||!i.ports||!i.ports[0]||location.protocol!=="file:"&&i.origin!==location.origin||(vo=i.ports[0],vo.onmessage=t=>{let e=t.data;if(e&&e.type==="points"&&typeof e.text=="string"){_u=e.text;let n=Yt("#board");n&&(n.textContent=e.text)}},Pu(J?"Match":"Menu"))});var Pu=i=>{try{vo&&vo.postMessage({type:"where",place:i})}catch{}},nS=["#f6cfae","#e8b48c","#c98d5e","#a36a40","#7a4a2c","#553220"],iS=["short","side","curly","flat","tail","none"],sS=["#17100c","#3a2215","#7a4522","#c98a3a","#e8c56a","#b03a24","#2f6fe0"],fc=[{a:"#1557d6",b:"#ffd23f",shorts:"#0e2f7a",socks:"#1557d6",style:"stripes"},{a:"#e2263c",b:"#ffffff",shorts:"#ffffff",socks:"#e2263c",style:"bolt"},{a:"#0fae6a",b:"#ffffff",shorts:"#0b6b43",socks:"#ffffff",style:"sash"},{a:"#ff7a1a",b:"#1b1f3a",shorts:"#1b1f3a",socks:"#ff7a1a",style:"chev"},{a:"#ffffff",b:"#ff3d8b",shorts:"#ff3d8b",socks:"#ffffff",style:"hoops",ink:"#1b1f3a",outline:"#ffffff"},{a:"#16181d",b:"#b6ff2e",shorts:"#16181d",socks:"#b6ff2e",style:"fade"}],Ap=["#ff5a1f","#19e0c5","#ff2e88","#ffe600","#f4f7fb","#7b4dff","#b6ff2e","#ff3b3b"],hp=[{a:"#8a93a6",b:"#ffffff",shorts:"#3a4152",socks:"#8a93a6",style:"half"},{a:"#ff8a1f",b:"#2a1608",shorts:"#2a1608",socks:"#ff8a1f",style:"stripes"},{a:"#4a2bd0",b:"#c9b8ff",shorts:"#1d0f5c",socks:"#c9b8ff",style:"chev"},{a:"#ffe11a",b:"#101114",shorts:"#101114",socks:"#ffe11a",style:"bolt",ink:"#101114",outline:"#ffffff"},{a:"#15161c",b:"#e6b53c",shorts:"#15161c",socks:"#15161c",style:"sash",ink:"#ffe9a8"}],up=[["Zee","Mia","Omid","Sam"],["Kai","Rex","Lou","Bo"],["Tom","Milo","Sky","Jax"],["Luna","Ash","Nox","Ray"],["Volt","Dash","Zap","Amp"],["King","Ace","Duke","Rio"]],rS=[[4,"curly",0,0],[1,"tail",5,1],[2,"side",0,0],[3,"short",1,0]],oS=[[1,"short",3,0],[5,"flat",0,0],[3,"tail",0,1],[2,"curly",1,0]],Oi=iS[kt.hair]==="tail"?"ruby":"kian",Pa=()=>({...Ar(Oi).look,...fc[kt.kit],boots:Ap[kt.kit],number:kt.number,name:kt.name||Ar(Oi).name,band:aS(),scale:1}),aS=()=>Ar(Oi).look.hair==="tail"?fc[kt.kit].b:null;function lS(i,t,e){let n=t===3,s=i?hp[e]:fc[kt.kit];if(!i&&t===1)return Pa();let r=(i?oS:rS)[i?(t+e)%4:t],o=n?{a:i?"#c93a7b":"#22c7b8",b:"#10142e",shorts:"#10142e",socks:i?"#c93a7b":"#22c7b8",style:"plain"}:s;return{skin:nS[r[0]],hair:r[1],hairColor:sS[r[2]],girl:r[3],...o,boots:Ap[(t*3+e+i)%8],band:r[1]==="tail"?s.b:null,gloves:n?"#ffffff":null,sleeves:n,number:n?1:[4,10,7][t]+(i?1:0),name:up[i?e+1:0][t],scale:i?1+.012*e:.99+.02*(t%2)}}var cS=Yt("#c"),ps=new wh({canvas:cS,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Bu});ps.toneMapping=Kr;ps.toneMappingExposure=1;ps.shadowMap.enabled=!0;ps.shadowMap.type=qr;var Yn=new mr;Yn.fog=new rl("#8a4f78",45,140);var je=new Nn(50,1,.1,260),fp=[{pr:1.75,bloom:1},{pr:1.35,bloom:1},{pr:1.2,bloom:0},{pr:.95,bloom:0},{pr:.75,bloom:0}],Ds=Bu?0:(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4?2:0,or,rv,dn,Ye,pi,xo,pn=[],J=null,te=null,se="load",yo=!1,Ra,fs,Lr,ki,ji,bu;function AS(){let i=new mr,t=new Me(new ys(10,24,16),new Oe({side:xn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Wh+"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=v.y>0.?sky(v):mix(vec3(.35,.24,.34),vec3(.10,.16,.36),smoothstep(0.,-.3,v.y));gl_FragColor=vec4(c,1.);}"}));i.add(t);for(let[s,r]of[[6,6],[-6,6],[6,-3],[-6,-3]]){let o=new Me(new ei(2.4,1.1),new un({color:new It(14,13,11.5),side:Dn}));o.position.set(s,5.2,r),o.lookAt(0,0,0),i.add(o)}let e=new oa(ps),n=e.fromScene(i,.02).texture;return e.dispose(),n}function Mu(){let i=innerWidth,t=innerHeight,e=fp[Ds];ps.setPixelRatio(Ti(devicePixelRatio||1,e.pr)),ps.setSize(i,t,!1),or&&(or.setPixelRatio(Ti(devicePixelRatio||1,e.pr)),or.setSize(i,t)),je.aspect=i/t,je.updateProjectionMatrix(),dn&&dn.crowdShare(Ds<2?1:Ds<4?.6:.4);for(let s of pn)s.pl.detail(Ds<2);let n=Ds<3?2048:1024;dn&&dn.key.shadow.mapSize.x!==n&&(dn.key.shadow.mapSize.set(n,n),dn.key.shadow.map&&(dn.key.shadow.map.dispose(),dn.key.shadow.map=null))}var vv=ug(ps,()=>Yn.environment);function xv(){vv.step(),fp[Ds].bloom&&or?or.render():ps.render(Yn,je)}async function hS(){let[i]=await Promise.all([fetch("people.bin?v=1").then(r=>r.arrayBuffer()),document.fonts?document.fonts.load('400 40px "Lilita One"').catch(()=>0):0]);await ag(i),Yn.environment=AS(),Yn.environmentIntensity=.62,dn=wg(Yn,{crowd:150}),Ye=_g(ct),Yn.add(Ye),pi=bg(),Yn.add(pi),xo=Mg(),Yn.add(xo);let t=(r,o,a,l=1)=>{let c=new Me(new jo(r,o,40).rotateX(-Dr/2),new un({color:a,transparent:!0,opacity:l,depthWrite:!1}));return c.renderOrder=2,c.visible=!1,Yn.add(c),c};Ra=t(.36,.46,"#d6ff3a"),fs=t(.3,.36,"#ffffff",.55),Lr=new Me(new pl(.12,.2,4).rotateX(Dr),new un({color:"#d6ff3a"})),Lr.visible=!1,Yn.add(Lr),ki=new vr(new ys(.05,10,8),new un({color:"#fff",transparent:!0,opacity:.95}),23),ki.frustumCulled=!1,ki.visible=!1,Yn.add(ki),ji=new gi;let e=new un({color:"#ffd23f",side:Dn,transparent:!0,depthTest:!1});ji.add(new Me(new jo(.21,.27,32),e),new Me(new Wr(.055,16),e)),ji.visible=!1,ji.renderOrder=8,ji.children.forEach(r=>r.renderOrder=8),Yn.add(ji);let n=new Ws(Object.assign(document.createElement("canvas"),{width:64,height:64}));{let r=n.image.getContext("2d"),o=r.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(5,8,30,.75)"),o.addColorStop(1,"rgba(5,8,30,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),n.needsUpdate=!0}bu=Array.from({length:17},()=>{let r=new Me(new ei(1,1).rotateX(-Dr/2),new un({map:n,transparent:!0,depthWrite:!1}));return r.renderOrder=1,r.visible=!1,Yn.add(r),r});let s=new sn(4,4,{type:yn,samples:4});or=new Hh(ps,s),or.addPass(new Vh(Yn,je)),rv=new va(new bt(256,256),.34,.55,.92),or.addPass(rv),or.addPass(new Qh),Mu(),addEventListener("resize",Mu),Au(kt.sound),uu(kt.music),xp(),Yt("#load").remove(),Bu||requestAnimationFrame(Bv)}Si.scene=Yn;Object.defineProperty(Si,"sim",{get:()=>J});function yv(){for(let i of pn)i.dispose();pn=[],te&&(te.dispose(),te=null)}var He={p:new D(0,6,-14),t:new D,f:50,shake:0},$e=new D,oi=new D,dp=new D,ar=!0,fu=i=>isFinite(i.x+i.y+i.z);function mo(i,t){if(!fu(t.p)||!fu(t.t)||!isFinite(t.f))return;(!fu(He.p)||!fu(He.t)||!isFinite(He.f))&&(He.p.copy(t.p),He.t.copy(t.t),He.f=t.f,He.shake=0);let e=ar?1:1-vu(-i*(t.k||4.5));He.p.lerp(t.p,e),He.t.lerp(t.t,ar?1:1-vu(-i*(t.kt||t.k||6))),He.f+=(t.f-He.f)*e,ar=!1,He.shake*=vu(-i*7),je.position.copy(He.p),He.shake>.002&&je.position.add(dp.set((Math.random()-.5)*He.shake,(Math.random()-.5)*He.shake,0)),je.lookAt(He.t),hc(je.fov-He.f)>.01&&(je.fov=He.f,je.updateProjectionMatrix())}var $i=()=>innerWidth/innerHeight<.8;function ov(){let i=J.ball,t=J.p[J.ctl],e=qn(i.x,t.x,.35),n=qn(i.z,t.z,.35)+i.vz*.1;return $i()?($e.set(e*.82,7.3,ds(-N-5.4,n-6.9)),oi.set(e*.8,.3,n+2.3),{p:$e,t:oi,f:58,k:4.2}):uS()}var pp=()=>!$i();function uS(){let i=J.ball,t=J.p[J.ctl],e=N-5,n=ds(-e,Ti(e,qn(i.z,t.z,.3)+i.vz*.16)),s=qn(i.x,t.x,.3);return $e.set(-ot-6.2+s*.22,8.4,n*.97),oi.set(s*.42+.5,.2,n),{p:$e,t:oi,f:32,k:3.6}}function av(i,t){let e=mv(t*.5-i.x,N-i.z),n=Ci(e),s=Ir(e),r=Ls(i.x,N-i.z),o=$i(),a=Tt.sideX;return $e.set(i.x-n*(o?3.3:3)+s*a*.85,o?1.75:1.45,i.z-s*(o?3.3:3)-n*a*.85),oi.set(qn(i.x+n*2,t*.35,.6),o?.5:.75,qn(i.z,N,.6)),{p:$e,t:oi,f:o?56:44,k:9}}var tn={mx:0,mz:0,aim:!1},Tt={on:!1,t:0,dx:0,dy:0,tx:0,ty:.5,pow:.35,sideX:1},ln={},xu=1,Ba=null,wv=!1;function fS(){let i=J.p[J.ctl];if(J.phase!=="play"||J.ball.owner!==i||J.busy(i))return!1;let t=J.p[7];return Tt.on=!0,Tt.t=0,Tt.dx=Tt.dy=0,Tt.base=hc(tn.mx)>.35?Math.sign(tn.mx)*1.25:(t.x>i.x*.25?-1:1)*1.05,Tt.sideX=i.x>0?1:-1,!0}function _v(){Tt.tx=pg(Tt.base,Tt.dx),Tt.ty=ds(.14,Ti(2.7,.55-Tt.dy/62)),Tt.pow=Ti(1,.3+Tt.t*.95),hc(Tt.tx)>Jt-.22&&hc(Tt.tx)<Jt+.25&&(Tt.tx=Math.sign(Tt.tx)*(Jt-.24)),Tt.ty>ne-.24&&Tt.ty<ne+.22&&(Tt.ty=ne-.26)}function Su(i=!0){if(!Tt.on)return;let t=Tt.t<.16;_v(),Tt.on=!1;let e=J.p[J.ctl];i&&(t&&(Tt.tx=Math.sign(Tt.base)*1.62,Tt.ty=.35+Math.random()*.7,Tt.pow=.78),J.shoot(e,Tt.tx,Tt.ty,Tt.pow))}var Fr=()=>J&&J.ball.owner===J.p[J.ctl];function dS(){let i=Yt("#stick"),t=Yt("#knob");for(let c of["pointerdown","pointerup","touchend","keydown"])addEventListener(c,()=>cu(),{passive:!0});Yt("#pad").addEventListener("pointerdown",c=>{Ba===null&&(c.preventDefault(),Ba=c.pointerId,Yt("#pad").setPointerCapture(Ba),i.style.left=c.clientX+"px",i.style.top=c.clientY+"px",i.dataset.x=c.clientX,i.dataset.y=c.clientY,i.classList.add("on"))}),Yt("#pad").addEventListener("pointermove",c=>{if(c.pointerId!==Ba)return;let A=c.clientX-i.dataset.x,f=c.clientY-i.dataset.y,u=Ls(A,f),h=52;u>h&&(A*=h/u,f*=h/u),t.style.transform=`translate(${A}px,${f}px)`;let d=u<8?0:1;tn.jx=A/h*d,tn.jy=f/h*d});let e=c=>{c.pointerId===Ba&&(Ba=null,tn.jx=tn.jy=0,t.style.transform="",i.classList.remove("on"))};Yt("#pad").addEventListener("pointerup",e),Yt("#pad").addEventListener("pointercancel",e);let n=Yt("#shoot"),s=null,r,o;n.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),n.setPointerCapture(c.pointerId),s=c.pointerId,r=c.clientX,o=c.clientY,n.classList.add("dn"),ip()}),n.addEventListener("pointermove",c=>{c.pointerId===s&&Tt.on&&(Tt.dx=c.clientX-r,Tt.dy=c.clientY-o)});let a=c=>{c.pointerId===s&&(s=null,n.classList.remove("dn"),Su(c.type==="pointerup"))};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),op=qp(Yt("#sprint"),()=>{J&&se==="play"&&(fe.tap(),Ru())}),Yt("#skill").addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),rp()});let l=Yt("#pass");l.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),l.setPointerCapture(c.pointerId),l.classList.add("dn"),sp()});for(let c of["pointerup","pointercancel"])l.addEventListener(c,()=>{l.classList.remove("dn"),Eu(c==="pointerup")});Yt("#skip").addEventListener("click",()=>{se==="replay"?Ev():se==="goal"&&(rr=99)}),addEventListener("keydown",c=>{c.repeat||(ln[c.code]=1,se==="play"&&J?(["Space","KeyJ"].includes(c.code)&&(c.preventDefault(),ip()),c.code==="KeyK"&&sp(),c.code==="KeyL"&&rp(),(c.code==="Escape"||c.code==="KeyP")&&Ia(!yo)):c.code==="Space"&&Yt("#skip").click())}),addEventListener("keyup",c=>{ln[c.code]=0,c.code==="KeyK"&&Eu(),["Space","KeyJ"].includes(c.code)&&Su()}),document.addEventListener("visibilitychange",()=>{Zd(document.hidden),document.hidden&&se==="play"&&J&&Ia(!0)}),document.addEventListener("contextmenu",c=>c.preventDefault()),Yt("#pause").onclick=()=>Ia(!yo)}function ip(){!J||se!=="play"||J.phase!=="play"||(Fr()?fS():J.ask("shot")?(fe.tap(),Ru()):J.tackle(J.p[J.ctl],Ls(J.ball.x-J.p[J.ctl].x,J.ball.z-J.p[J.ctl].z)>1.4))}function sp(){!J||se!=="play"||J.phase!=="play"||(Tt.on&&(Tt.on=!1),Fr()?Rr={t:0}:J.ask("pass")?Ru():J.switchTo())}var Rr=null,pS=.22;function Eu(i=!0){let t=Rr;Rr=null,!(!t||!i||!J||se!=="play"||!Fr())&&J.pass(J.p[J.ctl],tn.mx,tn.mz,t.t>pS?"high":"low")}var Ru=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch{}};function rp(){!J||se!=="play"||J.phase!=="play"||(Fr()?J.skill(J.p[J.ctl]):J.tackle(J.p[J.ctl],!0)&&Ru())}var op={hold:!1,tap:0},mS=()=>se==="play"&&(op.hold||op.tap>0||!!ln.ShiftLeft||!!ln.ShiftRight),bv=()=>pp()?.24:.12,Mv=()=>Tt.on&&Tt.t>bv();function gS(){let i=tn.jx||0,t=tn.jy||0;(ln.ArrowLeft||ln.KeyA)&&(i-=1),(ln.ArrowRight||ln.KeyD)&&(i+=1),(ln.ArrowUp||ln.KeyW)&&(t-=1),(ln.ArrowDown||ln.KeyS)&&(t+=1),Tt.on&&(ln.ArrowLeft||ln.ArrowRight||ln.ArrowUp||ln.ArrowDown||ln.KeyA||ln.KeyD||ln.KeyW||ln.KeyS)&&(Tt.dx+=i*3,Tt.dy+=t*3);let e=Ls(i,t);e>1&&(i/=e,t/=e),pp()&&!Mv()?(tn.mx=-t,tn.mz=i):(tn.mx=-i,tn.mz=-t),tn.aim=Tt.on,tn.auto=wv,tn.run=mS()}var Tu=0,cc=null,zn=[],vS=230,Re=null,xS=19,mp=xS*7+4,go=8*(_.N+3)+7+2*mp,lv=new nn,du=new nn,tp=new D;function yS(i){let t=zn.length>=vS?zn.shift():new Float32Array(go+1),e=0;for(let n=0;n<8;n++)t.set(pn[n].pose,e),e+=_.N,t.set(pn[n].at,e),e+=3;t[e++]=Ye.position.x,t[e++]=Ye.position.y,t[e++]=Ye.position.z,t[e++]=Ye.quaternion.x,t[e++]=Ye.quaternion.y,t[e++]=Ye.quaternion.z,t[e++]=Ye.quaternion.w;for(let n of[3,7]){let s=pn[n].pl;t[e]=pn[n].kw>0?1:0,t[e]&&(t[e+1]=s.group.position.x,t[e+2]=s.group.position.z,t[e+3]=s.group.rotation.y,s.bones.forEach((r,o)=>{r.position.toArray(t,e+4+o*7),r.quaternion.toArray(t,e+7+o*7)})),e+=mp}t[go]=i,zn.push(t),Tu++}function Sv(){let i=0,t=zn.length-1,e=cc&&cc.by===J.scorer.id&&Tu-cc.n<zn.length-8?cc:null;e&&(t=zn.length-1-(Tu-e.n));let n=e?e.high?.75:1:2.35;for(;t>0&&i<n;)i+=zn[t][go],t--;let s=J.scorer.id,r=zn[Math.min(zn.length-1,t+Math.max(1,(zn.length-t)*.35|0))],o=s*(_.N+3)+_.N,a=e?e.x:r[o],l=e?e.z:r[o+1],c=J.scorer.team?-1:1;Re={i:t,u:0,hi:e&&e.high?.45:0,x:a,z:l,g:c,side:a>0?-1:1,t:0,by:s},se="replay",ar=!0;for(let A of pn)A.pl.mat.userData.u.blink.value=0,A.pl.mat.userData.u.smile.value=.2;pi.clear(),wo("replay"),dn.u.hype.value=.8}var cv=We();function wS(i){Re.t+=i;let t=1,e=Ye.position,n=Ls(e.x-Re.x,e.z-Re.z),s=Re.t<2.6?.38:.5;for(Re.u+=i*s;Re.i<zn.length-1&&Re.u>=zn[Re.i+1][go];)Re.u-=zn[Re.i+1][go],Re.i++;if(Re.i>=zn.length-1||Re.t>6.4)return Ev();let r=zn[Re.i],o=zn[Re.i+1],a=uc(Re.u/(o[go]||.016)),l=0;for(let d=0;d<8;d++){for(let g=0;g<_.N;g++)cv[g]=r[l+g]+(o[l+g]-r[l+g])*a;l+=_.N,pn[d].pose.set(cv),pn[d].pl.set(pn[d].pose,qn(r[l],o[l],a),qn(r[l+1],o[l+1],a),r[l+2]+eS(r[l+2],o[l+2])*a),l+=3}e.set(qn(r[l],o[l],a),qn(r[l+1],o[l+1],a),qn(r[l+2],o[l+2],a)),Ye.quaternion.set(r[l+3],r[l+4],r[l+5],r[l+6]).slerp(lv.set(o[l+3],o[l+4],o[l+5],o[l+6]),a);{let d=l+7;for(let g of[3,7]){if(r[d]&&o[d]){let m=pn[g].pl;m.group.position.set(r[d+1],0,r[d+2]),m.group.rotation.set(0,r[d+3],0),m.tilt.position.set(0,0,0),m.tilt.rotation.set(0,0,0),m.bones.forEach((p,w)=>{let v=d+4+w*7;p.position.fromArray(r,v).lerp(dp.fromArray(o,v),a),p.quaternion.fromArray(r,v+3).slerp(lv.fromArray(o,v+3),a)})}d+=mp}}let c=Re.x,A=Re.z,f=Re.g;(e.z-A)*f>2.2&&!Re.cut&&(N*f-e.z)*f<5.5&&(Re.cut=!0,ar=!0),Re.cut?($e.set(Re.side*3,1.5,f*(N-3.9)),oi.set(qn(0,e.x,.7),qn(.8,e.y,.6),f*N),mo(i,{p:$e,t:oi,f:$i()?62:44,k:7})):($e.set(c+Re.side*($i()?2.5:3.1),($i()?.62:.75)+Re.hi*1.3,A+f*1.5),oi.set(qn(c,e.x,.55),($i()?.62:.8)+Re.hi+(Re.hi?0:e.y*.2),qn(A,e.z,.55)),mo(i,{p:$e,t:oi,f:$i()?52:39,k:6}));let h=Ls(o[l]-r[l],o[l+1]-r[l+1],o[l+2]-r[l+2])/(o[go]||.016);pi.push(e.x,e.y,e.z,h>10?1:0)}function Ev(){se==="replay"&&(Re=null,pi.clear(),zn.length=0,_S())}function _S(){let i=J.restart();se="play",ar=!0,wo(i?"play":"");for(let t of pn)t.kw=0,t.on=null,t.H.fade=null,t.H.last=null}var rr=0,Is=.12,yu=0,Tv=["#ffd23f","#ff5d73","#13b6c9","#ffffff","#7b4dff","#b6ff2e"];function Av(i){xo.emit(0,0,0,130,()=>({x:(Math.random()-.5)*11,y:3.4+Math.random()*3,z:i+(Math.random()-.5)*4,vx:(Math.random()-.5)*3,vy:Math.random()*2.5,vz:(Math.random()-.5)*3,g:2.6,d:1.7,l:3+Math.random()*1.5,s:.13,w:(Math.random()-.5)*14,q:1,c:Tv[Math.random()*6|0]}))}var pu=(i,t,e,n="#cfd6ff")=>xo.emit(0,0,0,e,()=>({x:i+(Math.random()-.5)*.25,y:.05,z:t+(Math.random()-.5)*.25,vx:(Math.random()-.5)*1.6,vy:Math.random()*.9,vz:(Math.random()-.5)*1.6,g:.4,d:3,l:.45+Math.random()*.25,s:.16,grow:1.6,a:.35,c:n})),wu="",uo="",ap=!1,bS=()=>J.score[0]-J.score[1];function MS(i){let t=i.p!==void 0&&J.p[i.p]&&J.p[i.p].team===0;switch(i.type){case"shot":wu=i.style==="header"||i.style==="volley"?i.style:uo,uo="",t&&Tn("shot");break;case"pass":uo="";break;case"cross":uo="",t&&Tn("cross");break;case"out":Tn(i.kind==="corner"?i.team?"cornerthem":"corner":i.kind==="goalkick"?"goalkick":"throw");break;case"foul":Tn(i.kind==="penalty"?i.team?"penaltythem":"penalty":"foul");break;case"set":uo=i.kind==="penalty"?"penalty":J.set&&J.set.direct?"free":"",uo==="free"&&!i.team&&Tn("free");break;case"post":Tn("post");break;case"save":Tn("save");break;case"miss":Tn("miss");break;case"block":i.wall&&Tn("wall");break;case"tackle":case"steal":t&&i.won!==!1&&Tn("steal");break;case"skill":t&&Tn("skill");break;case"ten":ap||(ap=!0,Tn("last"));break;case"golden":Tn("golden");break;case"goal":Yd(!i.team,i.team?"":(e=>e===1?Ar(Oi).name:up[0][e])(i.by),wu,J.score),wu="";break;case"end":{let e=i.win?"win":bS()===0?"draw":"lose";setTimeout(()=>Tn(e,Math.random()<.5?["emma"]:[]),900);break}}}function SS(){for(let i of J.events){let t=J.ball;switch(MS(i),i.type){case"whistle":fe.whistle();break;case"shot":{let e=J.p[i.p];cc={by:i.p,x:e.x,z:e.z,n:Tu,high:i.style==="header"||i.style==="volley"}}fe.kick(i.pow),He.shake=.05+.12*i.pow,Is=ds(Is,.55),pu(t.x,t.z,8),pi.clear(),pi.material.uniforms.c.value.set(i.style==="curl"?"#19e0ff":i.style==="chip"?"#b6ff2e":"#ffb01f"),J.p[i.p].team===0&&fo({curl:"CURLER",chip:"CHIP",header:"HEADER!",volley:"VOLLEY!"}[i.style]||"POWER SHOT",i.kmh+" km/h");break;case"pass":fe.pass(),J.ball.target&&J.ball.target.team===0&&fe.call();break;case"throw":fe.pass();break;case"cross":fe.kick(.5),Is=ds(Is,.5),pi.clear(),pi.material.uniforms.c.value.set("#ffffff"),pu(t.x,t.z,6),J.p[i.p].team===0&&fo(i.low?"LOW CROSS":"CROSS","");break;case"trap":fe.tap();break;case"bounce":fe.bounce(i.v);break;case"wall":fe.wall(i.v);break;case"fence":fe.fence(i.v);break;case"post":fe.post(),fe.ooh(),He.shake=.12,fo("POST!","");break;case"dive":fe.dive();break;case"save":case"catch":fe.save(),i.type==="save"&&(fe.ooh(),pu(t.x,t.z,6),fo(i.punch?"PUNCHED!":"SAVED!",""));break;case"miss":fe.ooh();break;case"block":fe.bounce(6);break;case"slide":fe.tackle();{let e=J.p[i.p];pu(e.x,e.z,12)}break;case"tackle":case"steal":i.won!==!1&&(fe.tackle(),J.p[i.p].team===0&&i.won!==!1&&fo("STOLEN!",""));break;case"skill":fe.skill();{let e=J.p[i.p];xo.emit(0,0,0,14,()=>({x:e.x,y:.2+Math.random()*.5,z:e.z,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,g:3,d:2,l:.5,s:.09,c:Tv[Math.random()*6|0]}))}break;case"ten":fe.tick();break;case"golden":fe.whistle(2),fe.chant(),fo("GOLDEN GOAL","next goal wins");break;case"goal":{fe.net(),fe.goal(),Is=1,He.shake=.2,dn.hitNet(i.team?-1:1,t.x,t.y,.55),Av(i.team?-N+3:N-3),rr=0,se="goal",Ca("goal"),i.team||setTimeout(()=>fe.chant(),1500),Tt.on=!1,Yt("#pop").classList.remove("go"),Yt("#gt").textContent=i.team?J.rv.name.toUpperCase()+" SCORE":i.by===1?"YOU SCORED!":up[0][i.by].toUpperCase()+" SCORES",wo("goal"),vp();break}case"end":fe.whistle(3),Ca("end"),yu=0,se="end",wo(""),ar=!1,Pu("Menu"),i.win?(setTimeout(()=>fe.win(),700),Is=1,Av(0)):setTimeout(()=>fe.lose(),700);break}}J.events.length=0}function fo(i,t){let e=Yt("#pop");e.innerHTML=`<b>${i}</b>${t?`<span>${t}</span>`:""}`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}var ep=new D,ES=new Ht,TS=new D,CS=new nn;function BS(i){let t=J.ball;ep.copy(Ye.position),Ye.position.set(t.x,t.y,t.z);let e=t.x-ep.x,n=t.z-ep.z,s=Ls(e,n);s>1e-5&&s<2&&(tp.set(n/s,0,-e/s),du.setFromAxisAngle(tp,s/ct),Ye.quaternion.premultiply(du)),t.curl&&(du.setFromAxisAngle(tp.set(0,1,0),Math.sign(t.curl)*i*26),Ye.quaternion.premultiply(du));let r=Ls(t.vx,t.vy,t.vz);pi.push(t.x,t.y,t.z,!t.owner&&r>9.5?uc((r-9)/5):0)}function PS(i){let t=J.p[J.ctl],e=se==="play";Ra.visible=Lr.visible=e,e&&(Ra.position.set(t.x,.015,t.z),Ra.scale.setScalar(1+.06*Ci(performance.now()/160)),Lr.position.set(t.x,1.98+.05*Ci(performance.now()/200),t.z),Lr.visible=!Tt.on&&!(t.act&&t.act.type==="strike")),fs.visible=!1;let n=J.ball.target;if(e&&n&&n.team===0&&!J.ball.owner?(fs.visible=!0,fs.position.set(n.x,.014,n.z),fs.scale.setScalar(1.25+.15*Ci(performance.now()/70)),n.go&&J.ball.air&&fs.position.set(n.go.bx,.014,n.go.bz)):fs.scale.setScalar(1),e&&Fr()&&!Tt.on){let s=J.pick(t,tn.mx,tn.mz);s&&(fs.visible=!0,fs.position.set(s.x,.014,s.z))}if(ki.visible=ji.visible=Tt.on&&Tt.t>.1,ki.visible){let s=J.path(t,Tt.tx,Tt.ty,Tt.pow),r=s.style==="curl"?"#19e0ff":s.style==="chip"?"#b6ff2e":"#ffc02e";ki.material.color.set(r),ji.children[0].material.color.set(r),s.pts.forEach((l,c)=>{let A=.55+.75*(1-c/22)+.18*Ci(performance.now()/90-c*.7);ki.setMatrixAt(c,ES.compose(dp.set(l[0],l[1],l[2]),CS,TS.setScalar(c?A:.001)))}),ki.instanceMatrix.needsUpdate=!0,ji.position.set(Tt.tx,Tt.ty,N-.02),ji.children[0].scale.setScalar(1+J.wobble(t,Tt.tx,Tt.pow)*2.6);let o=Math.round(hc(mv(Tt.tx-t.x,N-t.z))*180/Dr),a=Math.round(Ls(Tt.tx-t.x,N-t.z));Yt("#how").innerHTML=`<b style="color:${r}">${s.style==="curl"?"INSIDE OF THE FOOT":s.style==="chip"?"UNDER THE BALL":"LACES"}</b><span>Shot angle ${o}\xB0 \xB7 ${a} m</span>`,Yt("#pw i").style.width=Tt.pow*100+"%"}Yt("#aim").hidden=!ki.visible,Yt("#btns").classList.toggle("aiming",ki.visible)}function Cv(){let i=0,t=(e,n,s,r)=>{let o=bu[i++];o.visible=!0,o.position.set(e,.009,n);let a=ds(0,1-s*1.6);o.scale.set(r,1,r),o.material.opacity=a};for(let e of pn){let n=e.pl.group.position,s=e.pl.group.rotation.y,r=e.pose;for(let o of[_.L,_.R]){let a=r[o],l=r[o+2]+.03;t(n.x+a*Ir(s)+l*Ci(s),n.z-a*Ci(s)+l*Ir(s),r[o+1]-.085+r[_.ry],.42)}}for(J&&t(Ye.position.x,Ye.position.z,(Ye.position.y-ct)*.35,.42);i<17;i++)bu[i].visible=!1}var hv=0,mu=0,gu=0;function Bv(i){requestAnimationFrame(Bv);let t=Ti(.5,(i-hv)/1e3||.016),e=Ti(.05,t);if(hv=i,!document.hidden&&(gp(e),xv(),mu+=t,gu++,gu>=70||mu>1.6)){let n=mu/gu;mu=gu=0,n>.0265&&Ds<fp.length-1&&se!=="load"&&(Ds++,Mu())}}var RS=()=>{let i=J.p[J.ctl];return i.act&&i.act.first&&!i.act.hit&&i.act.kind==="shot"||J.ball.air&&J.ball.last&&J.ball.last.team===0&&N-i.z<8&&!!J.hint()},Ac=0,uv=!1;function gp(i){if(se==="menu")return zS(i);if(!J||yo)return;gS(),Rr&&(Rr.t+=i,Fr()?Rr.t>.55&&Eu():Rr=null),Tt.on&&(uv=Mv()),Tt.on&&(Tt.t+=i,_v(),Fr()?Tt.t>2.6&&Su():Tt.on=!1);let t=J.p[J.ctl],e=J.p.find(l=>l.team===0&&l.act&&l.act.type==="strike"&&l.act.shot),n=se==="goal"?rr<.7?.45:1:Tt.on&&Tt.t>.12?.16:e&&e.act.t<Ji[e.act.style]+.05&&e.act.pow>.5?.55:se==="play"&&RS()?.62:1;xu+=(n-xu)*Ti(1,i*16);let s=i*xu;if(se!=="replay"){Ac+=s;let l=1/90,c=0;for(;Ac>=l&&c++<8;)J.step(l,tn),Ac-=l;c>8&&(Ac=0);for(let A of J.p)pn[A.id].update(A,s);BS(s),(se==="play"||se==="goal"&&rr<.75)&&yS(s),J.events.length&&SS()}if(se==="play")mo(i,Tt.on&&Tt.t>bv()?av(t,Tt.tx):e&&e.act&&e.act.shot&&!e.act.first&&e.act.t<.62&&(!pp()||uv)?av(e,e.act.shot.tx):ov());else if(se==="goal"){if(rr+=i,rr<.8)mo(i,{...ov(),k:3});else{J.cele||(J.cele=!0,J.celebrate());let l=J.scorer,c=.6+rr*.35,A=[Ci(l.yaw),Ir(l.yaw)];$e.set(l.x+Ci(l.yaw+c)*3.4,1.5,l.z+Ir(l.yaw+c)*3.4),$e.x=ds(-ot+.4,Ti(ot-.4,$e.x)),$e.z=ds(-N+.5,Ti(N-.5,$e.z)),oi.set(l.x,.95,l.z),mo(i,{p:$e,t:oi,f:$i()?56:40,k:rr<.86?60:5})}rr>2.9&&(J.cele=!1,Sv())}else if(se==="replay")wS(i);else if(se==="end"){yu+=i;let l=J.p[1],c=l.yaw+.4+yu*.18;$e.set(l.x+Ci(c)*3.6,1.45,l.z+Ir(c)*3.6),$e.x=ds(-ot+.4,Ti(ot-.4,$e.x)),oi.set(l.x,$i()?.75:.95,l.z),mo(i,{p:$e,t:oi,f:$i()?58:40,k:4}),yu>1.5&&!yp&&US()}se!=="replay"?PS(i):Ra.visible=fs.visible=Lr.visible=ki.visible=ji.visible=!1,Cv(),pi.draw(je),xo.update(se==="replay"?i*.4:s),Is=ds(.12+(J.ball.z>5?.12:0),Is-i*.22),dn.u.hype.value+=(Is-dn.u.hype.value)*Ti(1,i*6),hu(Is),se==="play"&&!yo&&tv(J.ball.owner===J.p[1]?Ar(Oi).name:""),se==="play"&&(Ca(J.golden||J.clock<=15?"hot":"play"),IS(s)),dn.update(s,He.t.lengthSq()?{x:J.ball.x,z:ds(-N,Ti(N,qn(He.t.z,J.ball.z,.5)))}:J.ball);let r=je.position.z>-N+.1;for(let l of dn.near)l.visible=r;let o=je.position.x>-ot+.1;for(let l of dn.left)l.visible=o;let a=o||je.position.y<6?.1:5.5;je.near!==a&&(je.near=a,je.updateProjectionMatrix());for(let l of pn){let c=l.pl.group;c.visible=se==="end"||Ls(c.position.x-je.position.x,c.position.z-je.position.z)>1.7||je.position.y>4}vp()}var fv=0,np=9;function IS(i){let t=J.p[J.ctl],e=Math.floor(t.ph*2);e!==fv&&(fv=e,t.v>1.5&&fe.step(uc(t.v/5.5))),np-=i,np<0&&(np=9+Math.random()*9,(Math.random()<.65?fe.clap:fe.chant)())}var DS=(i,t)=>{let e=t?(xc[i.pw&&i.pw.move]||["SKILL"])[0]:"SLIDE";Yt("#skill b").textContent=e,Yt("#skill").classList.toggle("long",e.length>5)},lp="",dv=null;function vp(){let i=Fr(),t=Math.ceil(J.clock),e=J.p[J.ctl],n=se==="play"&&!i?dv=J.hint()||(J.want&&J.want.kind==="shot"||e.act&&e.act.first?dv:null):null,s=i&&J.wide(e,tn.mz),r=!i&&J.ball.target===e,o=[J.score,t,i,n,s,r,J.golden,Math.ceil((J.p[J.ctl].skillCool||0)*4),Math.round((e.en??1)*24),!!e.sprint,!!e.tired,e.id].join();if(o===lp)return;lp=o,Yt("#s0").textContent=J.score[0],Yt("#s1").textContent=J.score[1],Yt("#clk").textContent=J.golden?"GOLD":(t/60|0)+":"+String(t%60).padStart(2,"0"),Yt("#clk").classList.toggle("hot",t<=10);let a=Yt("#btns");a.classList.toggle("def",!i&&!n),a.classList.toggle("hit",!!n),a.classList.toggle("wide",s),Yt("#shoot b").textContent=i?"SHOOT":n||"TACKLE",Yt("#pass b").textContent=s?"CROSS":i||r?"PASS":"SWITCH",DS(e,i),Yt("#skill").style.setProperty("--cd",uc(i?(e.skillCool||0)/2.4:(e.cool||0)/1.15));let l=Yt("#sprint");l.style.setProperty("--en",e.en??1),l.classList.toggle("on",!!e.sprint),l.classList.toggle("low",!!e.tired||(e.en??1)<.28)}function wo(i){document.body.dataset.ui=i,Yt("#hud").hidden=!i,Yt("#goal").hidden=i!=="goal",Yt("#skip").hidden=!(i==="goal"||i==="replay"),Yt("#rep").hidden=i!=="replay"}function Ia(i){se!=="play"&&i||(yo=i,Rr=null,i?(Tt.on=!1,Da(`<h2>Paused</h2><button class="big" data-a="go">Keep playing</button><button data-a="how">How to play</button><div class="row"><button data-a="mus">${kt.music?"Music: on":"Music: off"}</button><button data-a="snd">${kt.sound?"Sound: on":"Sound: off"}</button>${ev()}</div><button data-a="quit">Leave match</button>`)):Da(""))}var Da=i=>{let t=Yt("#sheet");t.innerHTML=i?`<div class="card">${i}</div>`:"",t.hidden=!i},LS=i=>'<i class="st">'+"\u2605".repeat(i)+"<u>"+"\u2605".repeat(5-i)+"</u></i>";function xp(){Ca("menu"),yv(),J=null,se="menu",wo(""),yo=!1,ar=!0,Da(""),pi.clear(),Ra.visible=fs.visible=Lr.visible=ki.visible=ji.visible=!1,Yt("#aim").hidden=!0,Yt("#pop").classList.remove("go"),te=new Br(Pa()),te.pl.group.rotation.y=Dr,Rs(),Pu("Menu")}var Cu="play",di=null,FS={id:1,x:0,z:2,vx:0,vz:0,v:0,yaw:Dr,ph:0,lean:0,act:null};function Rs(){di===null&&(di=Ti(kt.open,5)-1);let i=Yt("#menu");i.hidden=!1;let t=i.querySelector(".rs")?.scrollTop||0,e=i.querySelector(".rs .sw")?.scrollLeft||0;if(i.innerHTML=`<header><h1><small>KICKADEMY</small>STREET <em>3v3</em></h1><span class="ics"><button class="ic ${kt.music?"":"off"}" data-a="mus" aria-label="Music ${kt.music?"on":"off"}">\u266B</button><button class="ic" data-a="snd" aria-label="Sound ${kt.sound?"on":"off"}">${kt.sound?"\u{1F50A}":"\u{1F507}"}</button></span></header><div class="sp"></div>`+(Cu==="play"?`<section><div class="lv" role="group" aria-label="Level">${Kl.map((n,s)=>`<button data-l="${s}" class="${kt.level===s?"on":""}" aria-pressed="${kt.level===s}">${n.name}</button>`).join("")}</div><div class="rv">${ma.map((n,s)=>{let r=s>=kt.open,o=hp[s];return`<button data-r="${s}" class="${s===di?"on":""} ${r?"lock":""}" ${r?"disabled":""} style="--a:${o.a};--b:${o.b}"><span class="kit"></span><b>${n.name}</b>${r?'<i class="st">\u{1F512}</i>':LS(n.stars)}${kt.stars[n.id]?"<s>\u2714</s>":""}</button>`}).join("")}</div><div class="row"><button data-a="room" class="alt">${Ar(Oi).name} \xB7 Lv ${gc(Oi).level}</button><button data-a="play" class="big">PLAY</button></div></section>`:`<section class="room"><div class="rs"><label>Your player</label>${kp(Oi,"")}${Xp(kt.wins,Oi)}<label>Kit</label><div class="sw">${fc.map((n,s)=>`<button data-k="kit" data-v="${s}" class="${kt.kit===s?"on":""}" aria-label="Kit ${s+1}">${vv.img("k"+s+Ar(Oi).id+kt.number,{...Pa(),...n,boots:Ap[s],number:kt.number},{full:!0,bg:["#8fa6e8","#2b3676"]})}</button>`).join("")}</div></div><div class="row"><button data-a="num" class="alt">Number ${kt.number}</button><button data-a="done" class="big">DONE</button></div></section>`),t||e){let n=i.querySelector(".rs");if(n){n.scrollTop=t;let s=n.querySelector(".sw");s&&(s.scrollLeft=e)}}}function zS(i){if(!te)return;let t=FS;te.time+=i;let e=te.time,n=e%9;te.t.set(We()),fn(te.t,e,1,.05);let s=.62,r=e%s/s,o=Math.floor(e/s)%2?1:-1,a=o>0?_.L:_.R,l=Ci(Dr*uc((r+.22)%1/.44))*((r+.22)%1<.44?1:0);te.t[a+1]=.085+.26*l,te.t[a+2]=.03+.26*l,te.t[a+3]=-.12*l,te.t[a]*=1-.35*l,te.t[_.py]-=.02,te.t[_.px]-=o*.035*l,te.t[_.cpitch]=.14,te.t[_.hpitch]=.22-.2*r*(1-r)*4,te.t[_.AL+1]=te.t[_.AR+1]=.55+.1*l,te.t[_.AL+3]=te.t[_.AR+3]=.8,te.t[_.AL]=.15+.2*l*o,te.t[_.AR]=.15-.2*l*o,Ts(te.pose,te.pose,te.t,1-vu(-i*26)),te.pl.mat.userData.u.smile.value=.75,te.pl.face(0,i),te.pl.set(te.pose,t.x,t.z,Dr+.25+Ci(e*.4)*.3);let c=te.pl.group.rotation.y,A=.4,f=.34+.62*4*r*(1-r),u=qn(o,-o,r)*.06;Ye.position.set(t.x+Ci(c)*A+Ir(c)*u,f+.07,t.z+Ir(c)*A-Ci(c)*u),Ye.rotation.x+=i*5;let h=$i(),d=Cu==="room";$e.set(t.x+(h?0:.9),1.25,t.z-(h?d?6.2:4.9:4.6)),oi.set(t.x+(h?0:.9),h?d?-.62:.42:.75,t.z),mo(i,{p:$e,t:oi,f:h?50:34,k:4}),Cv();let g=bu[2];g.visible=!0,g.position.set(Ye.position.x,.009,Ye.position.z),g.scale.set(.35,1,.35),g.material.opacity=.6,pi.push(0,-9,0,0),pi.draw(je),xo.update(i),dn.u.hype.value=.12,dn.update(i,t);for(let m of dn.near)m.visible=!0;hu(.08)}function cp(){Yt("#menu").hidden=!0,yv(),Da(""),_u="",J=new kh(ma[di],Math.random,kt.level,gc(Oi)),J.p[1].pw=Wp(gc(Oi),kt.wins,Oi),J.rv=ma[di];for(let i of J.p)!i.gk&&i.id!==1&&(i.trick=i.team?{move:["step","drag","spin","meg"][(i.i+di)%4],mv:.04*di}:{move:i.i?"spin":"meg",mv:Math.min(.7,.1+.03*kt.wins)});pn=J.p.map(i=>new Br(lS(i.team,i.i,di)));for(let i of pn)i.pl.detail(Ds<2);for(let i of J.p)fn(pn[i.id].pose,0,i.id,.2);Ye.position.set(0,ct,0),zn.length=0,ar=!0,se="play",yp=!1,Ac=0,xu=1,lp="",ap=!1,uo=wu="",$g(["kick","shot","goal","them","save","post","miss","steal","skill","x"]),setTimeout(()=>{se==="play"&&Tn("kick3")},900),Yt("#n0").textContent=(kt.name||"YOU").toUpperCase().slice(0,8),Yt("#n1").textContent=J.rv.name.toUpperCase(),Yt("#hud").style.setProperty("--h",fc[kt.kit].a),Yt("#hud").style.setProperty("--r",hp[di].a),wo("play"),vp(),gp(1/60),Pu("Match: "+J.rv.name),kt.seen?fo(J.rv.name.toUpperCase(),Kl[kt.level].name+" \xB7 Kick off!"):(kt.seen=!0,po(),yo=!0,Pv(!0))}function Pv(i){Da(`<h2>How to play</h2><ul><li><b>Move</b> Put your thumb on the left side and slide it.</li><li><b>Shoot</b> Hold, slide to aim, let go. Time slows down while you aim.</li><li><b>Your foot</b> Aim at a corner to curl it with the inside of the foot. Hold longer for a laces power shot. Aim high with a short hold to chip.</li><li><b>Pass</b> Tap: along the ground, into your friend\u2019s run. Hold: a high ball over the defenders.</li><li><b>Cross</b> Out wide near their goal, Pass turns into Cross. Tap for a head, hold for a low one.</li><li><b>Header, volley</b> When the big button turns green, press it before the ball arrives.</li><li><b>Sprint</b> Hold SPRINT to run faster, or tap it for a short burst. The ring is your energy: let go and it fills up again.</li><li><b>Skill</b> Every player has a move: stepover, roulette, drag back, nutmeg or rainbow. Press it when a defender is close.</li><li><b>No ball?</b> The buttons turn into Tackle, Switch and Slide.</li></ul><button class="big" data-a="go">${i?"Let\u2019s play":"Back to the match"}</button>`)}var yp=!1;function US(){yp=!0;let i=J.score[0]>J.score[1],t=J.rv,e=!1;if(i&&(kt.wins++,kt.stars[t.id]=(kt.stars[t.id]||0)+1,di+1>=kt.open&&kt.open<ma.length&&(kt.open=di+2,e=!0),po(),vo)){_u="Saving board points\u2026";try{vo.postMessage({type:"award"})}catch{}}Da(`<h2 class="${i?"win":""}">${i?"You win!":"So close!"}</h2><div class="fin"><b>${J.score[0]}</b><i>\u2013</i><b>${J.score[1]}</b></div><p>${i?e?`${ma[di+1].name} are waiting for you now.`:"The court is yours.":"Shake hands and go again. Aim for the corners."}</p><div class="stat"><span><b>${J.stats.shots}</b>shots</span><span><b>${J.stats.passes}</b>passes</span><span><b>${J.stats.skills}</b>skills</span><span><b>${J.stats.steals}</b>steals</span></div>${i&&vo?`<p id="board" role="status">${_u}</p>`:""}<button class="big" data-a="${e?"next":"again"}">${e?"Next rival":"Play again"}</button><button data-a="quit">Menu</button>`)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.a;if(cu(),(e||t.dataset.r||t.dataset.k)&&fe.ui(),t.dataset.l&&(kt.level=+t.dataset.l,po(),fe.ui(),Rs()),t.dataset.move&&Qp(t.dataset.move,wc(kt.wins))&&Rs(),e==="mus"&&(kt.music=!kt.music,po(),uu(kt.music),se==="menu"?Rs():Ia(!0)),t.dataset.r&&(di=+t.dataset.r,Rs()),t.dataset.hero){zp(t.dataset.hero),fe.ui();let n=te.time;te.dispose(),te=new Br(Pa()),te.time=n,Rs()}if(t.dataset.k){kt[t.dataset.k]=+t.dataset.v,po();let n=te.time;te.dispose(),te=new Br(Pa()),te.time=n,Rs()}(e==="play"||e==="again")&&cp(),e==="next"&&(di++,cp()),e==="room"&&(Cu="room",Rs()),e==="done"&&(Cu="play",Rs()),e==="num"&&(kt.number=kt.number%99+1,po(),clearTimeout(pv),t.textContent="Number "+kt.number,pv=setTimeout(()=>{if(se==="menu"){let n=te.time;te.dispose(),te=new Br(Pa()),te.time=n}},250)),e==="snd"&&(kt.sound=!kt.sound,po(),Au(kt.sound),se==="menu"?Rs():Ia(!0)),e==="go"&&Ia(!1),e==="how"&&Pv(!1),e==="quit"&&xp()});var pv;dS();hS().catch(i=>{console.error(i),Yt("#load").innerHTML="<b>This phone can\u2019t start the 3D game.</b><span>Close it and try again, or play another game.</span>"});Bu&&(window.__g={scene:Yn,get trail(){return pi},get sim(){return J},get mode(){return se},au:$d,get aim(){return Tt},inp:tn,keys:ln,tick:gp,draw:xv,play:cp,shootDown:ip,endAim:Su,passDown:sp,passUp:Eu,skillDown:rp,setAuto(i){wv=i},setLv(i){Ds=i,Mu()},set pick(i){di=i},info:ps.info,S:kt,cam:je,world:dn,get players(){return pn},toMenu:xp,startReplay:Sv,C:He});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
