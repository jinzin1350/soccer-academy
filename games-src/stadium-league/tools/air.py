import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8830); SET="""([sd,seed])=>{const g=__g;g.toMenu();g.play();const s=g.sim;let r=seed;s.rand=()=>{r=(r*16807)%2147483647;return r/2147483647};s.phase='play';const p=s.p[1];s.ctl=1;p.x=sd*7.6;p.z=9.5;p.yaw=0;s.ball.owner=p;s.ball.x=p.x;s.ball.z=p.z+.4;s.p[2].x=-sd*3;s.p[2].z=8;s.p[3].x=sd*.6;s.p[3].z=6;s.p[0].z=-3;s.p[5].x=sd*3.5;s.p[5].z=9;s.p[6].x=sd*1;s.p[6].z=12.5;s.p[7].x=-sd*2;s.p[7].z=11;s.p[8].z=7;g.inp.jx=.9;g.inp.jy=0}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8830/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true"); ims=[]
    for sd,seed in ((1,11),(-1,29)):
        g.evaluate(SET,[sd,seed]); ims.append(snap(g,18)); print(g.evaluate("[document.querySelector('#pass b').textContent,document.querySelector('#shoot b').textContent]"))
        g.evaluate("()=>{const r=document.querySelector('#pass');__g.passDown();__g.inp.jx=0;for(let i=0;i<2;i++)__g.tick(1/60);__g.passUp()}")
        g.evaluate("()=>{let k=0;while(!__g.sim.hint()&&k++<90)__g.tick(1/60)}"); ims.append(snap(g,1,1/60)); print(g.evaluate("[document.querySelector('#pass b').textContent,document.querySelector('#shoot b').textContent]"))
        g.evaluate("()=>{__g.shootDown();let k=0;while(!(__g.sim.p.some(p=>p.act&&p.act.type==='header'&&p.act.t>p.act.C*.75))&&k++<160)__g.tick(1/60)}"); ims.append(snap(g,0)); 
        g.evaluate("()=>{let k=0;while(__g.sim.p.some(p=>p.act&&p.act.type==='header'&&!p.act.hit)&&k++<60)__g.tick(1/120)}"); ims.append(snap(g,2,1/60)); print(g.evaluate("[__g.sim.ball.shot&&__g.sim.ball.shot.style,__g.sim.score,__g.sim.p.filter(p=>p.act).map(p=>p.id+p.act.type)]"))
        # close look at the header: put the camera beside him
    # poses, close: header, volley, claim at a few moments
    for sd,seed in ((1,11),(-1,29)):
        for at in (.45,.75,1.0,1.35):
            g.evaluate(SET,[sd,seed]); g.evaluate("()=>{for(let i=0;i<18;i++)__g.tick(1/30);__g.passDown();__g.inp.jx=0;for(let i=0;i<2;i++)__g.tick(1/60);__g.passUp();let k=0;while(!__g.sim.hint()&&k++<90)__g.tick(1/60);__g.shootDown()}")
            g.evaluate("at=>{let k=0,h;while(!(h=__g.sim.p.find(p=>p.team===0&&p.act&&p.act.type==='header'&&p.act.t>=p.act.C*at))&&k++<300)__g.tick(1/120);if(!h)return;const a=h.act.face+1.25;__g.camAt([h.x+Math.sin(a)*3.1,1.5,h.z+Math.cos(a)*3.1],[h.x,1.25,h.z],44)}",at); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))))
    print(er); sheet(ims,4,'/tmp/air.jpg')
