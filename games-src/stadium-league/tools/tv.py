import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8830)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8830/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true"); ims=[]
    for pl in (0,1,2):
        g.evaluate("pl=>{__g.toMenu();__g.play();__g.setPlace(pl);__g.setAuto(true)}",pl)
        for n in (110,120): ims.append(snap(g,n))
    # the stick: right runs to their goal, up runs away from the camera
    g.evaluate("()=>{__g.setAuto(false);__g.toMenu();__g.play()}"); snap(g,20)
    for jx,jy in ((1,0),(0,-1)):
        print((jx,jy),g.evaluate("([x,y])=>{const s=__g.sim,p=s.p[s.ctl];p.x=p.z=0;s.ball.owner=p;__g.inp.jx=x;__g.inp.jy=y;s.phase='play';p.vx=p.vz=0;for(let i=0;i<40;i++)__g.tick(1/60);return [p.x.toFixed(2),p.z.toFixed(2)]}",[jx,jy]))
    g.evaluate("()=>{__g.inp.jx=__g.inp.jy=0;const s=__g.sim,p=s.p[s.ctl];p.x=-2;p.z=8;p.vx=p.vz=0;s.ball.owner=p;__g.shootDown()}"); snap(g,3); ims.append(snap(g,14)); g.evaluate("__g.endAim()"); snap(g,8); ims.append(snap(g,10)); print(er); sheet(ims,2,'/tmp/tv.jpg')
