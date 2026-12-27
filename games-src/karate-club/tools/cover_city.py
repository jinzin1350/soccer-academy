# The picture of City Heroes: a real moment of the game
from b import *
PI,PX=(sys.argv+['5','20'])[1:3]
with sync_playwright() as p:
    G=Game(p,'karate-city',1320,912,8992)
    G.js("()=>{const S=__g.SV;for(let i=0;i<24;i++)S.stars[i]=3;S.t={c:0,up:{},a:{},w:'',m:[],own:[],o:'cape|#c5282d'};__g.lv0();__g.play(+PI)}".replace('+PI',PI));G.g.wait_for_timeout(3500);G.T(1.0,None,1/60)
    G.js("""()=>{const p=__g.p,w=p.w,me=p.me;me.x=me.ox=+PX;me.z=me.oz=.15;me.face=1;for(const o of p.things.l)o.m.visible=false;for(const b of w.bs)if(b.prop&&b.v)b.v.m.visible=false;const o=p.things.put('tv',me.x,me.z);p.things.take(me,o);
      const S=[['big',1.55,-.35],['punch',1.25,.65],['kick',2.45,.25]];for(const [k,dx,z] of S){const b=p.spawn(k,{x:me.x+dx,z,s:1});b.loose=0;b.brain.w=999;b.brain.q=0;b.face=-1}p.st='x'}""".replace("+PX",PX))
    G.T(.35,None,1/60)
    G.js("""()=>{const p=__g.p;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');p.things.coins(p.me.x+1.5,.3,40)}""".replace("+PX",PX));G.T(.16,None,1/60)
    G.js("""()=>{const g=__g,c=g.cam,x=g.p.me.x;g.r.setPixelRatio(1.5);g.r.setSize(innerWidth,innerHeight,false);c.position.set(x+.35,1.25,4.5);c.fov=42;c.aspect=innerWidth/innerHeight;c.lookAt(x+.95,1.22,0);c.updateProjectionMatrix();c.updateMatrixWorld();g.draw()}""".replace("+PX",PX))
    G.g.screenshot(path='/tmp/kart/karate-city.png'); print(G.er[:3])
