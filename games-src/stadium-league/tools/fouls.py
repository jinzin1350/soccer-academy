import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8833); ims=[]; W,H=(390,800) if 't' in sys.argv else (844,390)
GO="""([team,x,z])=>{const g=__g;g.toMenu();g.play();const s=g.sim;for(let i=0;i<40;i++)g.tick(1/30);s.phase='play';s.set=null;s.next=null;const v=s.p[team*11+1],d=s.p[(1-team)*11+2];v.act=null;d.act=null;v.x=x;v.z=z;v.yaw=team?Math.PI:0;v.vz=team?-4:4;d.x=x+.2;d.z=z+(team?1.0:-1.0);d.yaw=v.yaw;s.ball.owner=v;s.ball.shot=null;s.ball.x=x;s.ball.z=z;d.act={type:'slide',t:.1,foot:-1,len:.95,done:true};d.vz=v.vz;s.foul(d,v)}"""
SET="()=>{let k=0;while(!__g.sim.set&&k++<200)__g.tick(1/30);for(let i=0;i<9;i++)__g.tick(1/30);return [__g.sim.set.kind,__g.sim.set.team,__g.sim.set.direct]}"
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8833/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true")
    if 'fall' in sys.argv:
        for at in (.12,.3,.6,1.0,1.2,1.38):
            g.evaluate(GO,[0,2,4]); g.evaluate("at=>{const q=__g.sim.p[1];let k=0;while(q.act&&q.act.t<at&&k++<200)__g.tick(1/60);__g.camAt([q.x-3.2,1.3,q.z+.6],[q.x,.6,q.z+.2],44)}",at); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))))
        print(er); sheet(ims,3,'/tmp/fall.jpg'); sys.exit()
    for a,dx,dy in (([0,3,16],-8,-75),([0,1,23],-60,-20),([1,-1,-23],0,0),([1,3,-16],0,0)):
        g.evaluate(GO,a); print(g.evaluate(SET),g.inner_text('#shoot'),g.evaluate("[__g.inp.mx,__g.sim.pt]")); ims.append(snap(g,1))
        if a[0]==0: g.evaluate("([x,y])=>{__g.shootDown();__g.aim.dx=x;__g.aim.dy=y}",[dx,dy]); ims.append(snap(g,26)); print(g.evaluate("[__g.aim.on,__g.aim.tx,__g.aim.ty,__g.aim.pow]")); g.evaluate("__g.endAim()")
        else: g.evaluate("()=>{__g.inp.jx=.9;let k=0;while(__g.sim.set&&k++<200)__g.tick(1/30)}"); ims.append(snap(g,0)); print('guess',g.evaluate("__g.sim.guess"))
        ims.append(snap(g,10)); ims.append(snap(g,12)); g.evaluate("__g.inp.jx=0")
    print(er); sheet(ims,4,'/tmp/fouls.jpg')
