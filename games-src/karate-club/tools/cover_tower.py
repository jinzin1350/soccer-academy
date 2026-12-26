# The picture of the tower: a real moment of the game
from b import *; import os
with sync_playwright() as p:
    G=Game(p,'karate-tower',1320,912,8991)
    G.js("()=>{const S=__g.SV;for(let i=0;i<47;i++)S.stars[i]=3;S.t={c:0,up:{},m:['wave','bolt','meteor'],k:{dragon:3},d:['dragon'],own:[],w:'',owe:0};__g.lv0();__g.play(48-1)}");G.g.wait_for_timeout(2500);G.T(2.8,None,1/60)
    G.js("()=>{const p=__g.p,b=p.me,h=p.he;h.brain.q=0;h.mag=['fire'];h.max=h.hp=900;b.leg=400;b.x=-1.7;h.x=2.0;b.face=1;h.face=-1;b.set('idle');h.set('idle');p.w.press(b,'M0');document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden')}")
    G.T(.37,None,1/60)
    G.js("()=>{const p=__g.p,h=p.he;p.w.zone(p.me,{k:'bolt',x:3.4,delay:1,life:5,r:.1,tail:16,p:{d:0}});h.set('atk');}") if False else None
    G.js("()=>{const g=__g,c=g.cam;g.r.setPixelRatio(1.5);g.r.setSize(innerWidth,innerHeight,false);c.position.set(-.55,1.0,4.7);c.fov=44;c.aspect=innerWidth/innerHeight;c.lookAt(.12,1.32,0);c.updateProjectionMatrix();c.updateMatrixWorld();g.draw()}")
    G.g.screenshot(path='/tmp/kart/karate-tower.png'); print(G.er[:3])
