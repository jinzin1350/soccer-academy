import sys; sys.path.insert(0,'tools'); from shot import *
serve(8831); up='up' in sys.argv; V={'width':390,'height':794} if up else {'width':844,'height':390}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8831,V); ims=[]; g.evaluate("__g.setLv(1)"); A=lambda n=1:ims.append(snap(g,n))
    g.click('[data-a=play]'); A(12)
    print(g.evaluate("()=>{const T=[2.6,-28.4];let n=0;while(__g.tut&&__g.tut.step==='run'&&n++<900){const h=__g.roam.hero,a=__g.cy,dx=T[0]-h.x,dz=T[1]-h.z,l=Math.hypot(dx,dz),X=dx/l,Z=dz/l;__g.inp.jx=-Math.cos(a)*X+Math.sin(a)*Z;__g.inp.jy=-Math.sin(a)*X-Math.cos(a)*Z;__g.tick(1/60)}__g.inp.jx=__g.inp.jy=0;return [n,__g.tut.step]}")); A(25)
    g.evaluate("()=>{__g.shootDown();__g.tick(1/60);__g.endAim()}"); A(14); A(14); print(g.evaluate("__g.tut&&__g.tut.step")); A(20); snap(g,60); A(1); g.click('#say',force=True); snap(g,2); g.click('#say',force=True); A(20); print('met',g.evaluate("[__g.S.met,__g.S.xp,__g.mode,__g.nextUp()]"))
    g.click('#obj button'); g.wait_for_timeout(1200); A(20); A(25); print('demo',g.evaluate("!!__g.demo"),g.evaluate("__g.mode")); 
    g.evaluate("()=>{let n=0;while(__g.demo&&n++<400)__g.tick(1/60)}"); A(6); print('demo',g.evaluate("!!__g.demo"),g.evaluate("__g.S.demo"),e[:4]); sheet(ims,3 if not up else 5,'shots/start%s.jpg'%('_up' if up else ''))
