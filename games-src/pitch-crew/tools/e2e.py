import sys; sys.path.insert(0,'tools'); from shot import *
serve(8804); ok=[]
def check(c,l): ok.append(bool(c)); print(("PASS " if c else "FAIL ")+l,flush=True)
BOT="""(max)=>{const {hypot,sin,cos,PI}=Math,G=[[3.5,-33.2,1.45],[9.6,-32.3,1.0],[14.2,-26.6,.2],[12.6,-18.6,-.35],[6.4,-14.6,-1.2],[-3.4,-13.6,-1.65],[-12.6,-11.6,-1.5],[-15.8,-19.6,PI-.1],[-13.6,-29.2,2.3],[-4.2,-31.0,1.75]];let t=0,hold=0;const drive=(x,z)=>{const h=__g.cur.p.find(p=>p.id===1),dx=x-h.x,dz=z-h.z,d=hypot(dx,dz)||1,a=__g.mode=='duel'?0:__g.cy,wx=dx/d,wz=dz/d;__g.inp.jx=-cos(a)*wx+sin(a)*wz;__g.inp.jy=-(sin(a)*wx+cos(a)*wz);if(d<.15)__g.inp.jx=__g.inp.jy=0};
 while(t<max&&__g.mode!=='end'){const r=__g.roam,g=r.game,h=r.hero,b=__g.cur.ball;if(__g.mode==='game'&&!g.over){if(g.kind==='gates'){const [x,z,a]=G[g.n],off=Math.abs((h.x-x)*cos(a)-(h.z-z)*sin(a)),al=(h.x-x)*sin(a)+(h.z-z)*cos(a),k=off>.7||al>0?-1.5:.9;b.owner===h?drive(x+sin(a)*k,z+cos(a)*k):drive(b.x,b.z);if(g.guards.some(q=>hypot(q.x-h.x,q.z-h.z)<1.5))__g.skillDown()}
  if(g.kind==='aim'&&b.owner===h&&!h.act&&g.live[0]&&!g.fired){const q=g.pos(g.live[0]);if(!__g.aim.on){__g.shootDown();hold=0}else{hold++;{const need=(-21-q.u)-h.z-__g.aim.base;let bd=9,bx=0;for(let x=-160;x<=58;x++){const v=x/44+Math.sign(x)*Math.max(0,Math.abs(x)-20)**2/1100;if(Math.abs(v-need)<bd){bd=Math.abs(v-need);bx=x}}__g.aim.dx=bx}__g.aim.dy=(.7-q.y)*42;if(hold>14)__g.endAim()}}
  if(g.kind==='pass'){hold=b.owner===h?hold+1:0;if(hold>12&&!h.act){const f=g.foes[0],q=g.mates.slice().sort((a,c)=>hypot(c.x-f.x,c.z-f.z)-hypot(a.x-f.x,a.z-f.z))[0];drive(q.x,q.z);__g.tick(1/60);__g.midDown(true)}else __g.inp.jx=__g.inp.jy=0}}
  if(__g.mode==='duel'){const p=__g.duel.p[1];if(b.owner===p&&!p.act){if(p.z<3.2)drive(p.x>0?1.5:-1.5,9);else{__g.aim.P=[0,1,9];__g.aim.yaw=Math.atan2(-p.x,9-p.z);__g.aim.sideX=p.x>0?1:-1;__g.duel.shoot(p,__g.duel.p[7].x>0?-1.6:1.6,1.2,.9)}const o=__g.duel.p[5];if(hypot(o.x-p.x,o.z-p.z)<1.4)__g.skillDown()}else if(b.owner!==p){drive(b.x,b.z);if(b.owner&&hypot(b.x-p.x,b.z-p.z)<1.1)__g.shootDown()}}
  __g.tick(1/60);t+=1/60} __g.inp.jx=__g.inp.jy=0;return [t,__g.mode]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8804)
    b1=g.locator('[data-a=play]').bounding_box(); g.mouse.click(b1['x']+90,b1['y']+30); snap(g,10); check(g.evaluate("__g.tut.step")=='run','a new player starts by running'); g.click('#skip0'); snap(g,3); check(g.locator('#say p').inner_text().startswith('Hey'),'coach greets a new player')
    for i in range(2): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,3)
    g.evaluate("()=>{for(const k of ['gates','aim','pass'])__g.S.demo[k]=1}")
    check(g.evaluate("__g.mode")=='roam' and g.evaluate("__g.S.met"),'then he is free on the block')
    x=g.evaluate("()=>{const h=__g.roam.hero,s=[h.x,h.z];__g.inp.jy=-1;for(let i=0;i<60;i++)__g.tick(1/60);__g.inp.jy=0;return [h.x-s[0],h.z-s[1],__g.roam.ball.owner===h]}"); check(abs(x[0])+abs(x[1])>2.5 and x[2],f'walks with the ball {x}')
    g.evaluate("()=>{const h=__g.roam.hero;h.x=2;h.z=-13;h.vx=h.vz=0}"); snap(g,2); g.evaluate("()=>{const h=__g.roam.hero;h.x=0;h.z=-10.9}"); snap(g,5); check('Win 3 more' in g.locator('#prompt').inner_text() and g.locator('#prompt button').count()==0,'cage is locked until three stars')
    for who,kind in (('mia','gates'),('omid','aim'),('lou','pass')):
        g.evaluate("w=>{const r=__g.roam.p[0],f={mia:[6.4,-34.1],omid:[10.4,-13.7],lou:[-9.4,-14.1]}[w];r.x=f[0];r.z=f[1];r.vx=r.vz=0}",who); snap(g,6); check(g.locator('#prompt button').count()==1,f'{who}: prompt'); g.locator('#prompt button').click(force=True)
        for i in range(2): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
        r=g.evaluate(BOT,100); snap(g,5); g.wait_for_timeout(1700); snap(g,5); st=g.evaluate("k=>[__g.S.stars[k],__g.S.best[k]]",kind); check(r[1]=='end' and st[0]>=1,f'{kind}: played to the end {r} stars/best {st}'); snap(g,1).save(f'shots/end_{kind}.jpg'); check(g.locator('.card [data-a=block]').count()==1,f'{kind}: result card'); g.click('.card [data-a=block]'); snap(g,5)
        if g.locator('#say:not([hidden])').count(): g.evaluate("()=>__g.talk&&__g.nextLine()")
    check(g.evaluate("__g.mode")=='roam' and not g.evaluate("__g.roam.p.some(p=>p.game)"),'helpers are gone afterwards')
    g.evaluate("()=>{const h=__g.roam.hero;h.x=0;h.z=-10.9;h.vx=h.vz=0}"); snap(g,5); check(g.locator('#prompt button').count()==1,'cage opens'); g.locator('#prompt button').click(force=True)
    for i in range(3): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
    for tr in range(6):
        r=g.evaluate(BOT,200); g.wait_for_timeout(2100); snap(g,3); print('  duel',r,g.evaluate("__g.duel.score"))
        if g.evaluate("__g.S.crew.length"): break
        g.click('.card [data-a=again]')
    snap(g,1).save('shots/end_duel.jpg'); check(g.evaluate("__g.S.crew[0]")=='juno','beating Juno brings her into the crew'); g.click('.card [data-a=block]'); snap(g,5)
    for i in range(3): g.click('#say',force=True) if g.locator('#say:not([hidden])').count() else 0; snap(g,2)
    d=g.evaluate("()=>{__g.inp.jy=-1;for(let i=0;i<240;i++)__g.tick(1/60);__g.inp.jy=0;for(let i=0;i<90;i++)__g.tick(1/60);const r=__g.roam,j=r.p.find(p=>p.friend),h=r.hero;return [Math.hypot(j.x-h.x,j.z-h.z),h.x,h.z]}"); check(d[0]<4,f'she follows {d}'); snap(g,1).save('shots/crew.jpg')
    q=g.evaluate("()=>{const r=__g.roam,s=[];__g.midDown(true);for(let i=0;i<240;i++){__g.tick(1/60);const o=r.ball.owner&&r.ball.owner.id;if(s[s.length-1]!==o)s.push(o)}return s}"); check(6 in q and q[-1]==1,f'one-two with Juno {q}')
    g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); check(g.evaluate("__g.S.crew[0]")=='juno' and g.locator('#menu .big').inner_text().startswith('Next:'),'progress is kept')
    print(sum(ok),'/',len(ok),e[:4])
