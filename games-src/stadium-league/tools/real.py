import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
src=open('/home/claude/league/tools/air.py').read(); SET=src[src.index('SET="""')+7:src.index('"""\nwith')]; serve(8831); R=[]
def check(c,l): R.append(bool(c)); print(('PASS ' if c else 'FAIL ')+l)
MID="()=>{const g=__g;g.toMenu();g.play();const s=g.sim,p=s.p[1];s.phase='play';s.ctl=1;p.x=0;p.z=-3;p.yaw=0;s.ball.owner=p;for(const o of s.p)if(o.team&&!o.gk)o.z=16+o.i*.5;s.p[2].x=-3;s.p[2].z=4;s.p[3].x=2;s.p[3].z=5}"
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    for w,h in ((844,390),(390,800)):
        er=[]; g=b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8831/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(4);__g.S.seen=true")
        def press(sel,ticks):
            q=g.locator(sel).bounding_box(); g.mouse.move(q['x']+q['width']/2,q['y']+q['height']/2); g.mouse.down(); g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/60)}",ticks); g.mouse.up()
        def loft(): return g.evaluate("()=>{let m=0;for(let i=0;i<60;i++){__g.tick(1/60);m=Math.max(m,__g.sim.ball.y)}return m}")
        g.evaluate(MID); press('#pass',2); a=loft(); check(a<.5,f'{w}: a tap passes along the ground, top {a:.2f}')
        g.evaluate(MID); press('#pass',20); a=loft(); check(a>.8,f'{w}: holding lifts it, top {a:.2f}')
        g.evaluate(SET,[1,11]); g.evaluate('up=>{if(up){__g.inp.jx=0;__g.inp.jy=-.9}}',h>w); g.evaluate("()=>{for(let i=0;i<18;i++)__g.tick(1/30)}"); check(g.inner_text('#pass')=='CROSS',f'{w}: out wide the button says Cross'); press('#pass',2); g.evaluate("()=>{__g.inp.jx=__g.inp.jy=0;let k=0;while(!(__g.sim.hint()&&__g.sim.ball.y>1)&&k++<90)__g.tick(1/60)}"); check(g.inner_text('#shoot')=='HEADER',f'{w}: the big button says Header'); press('#shoot',2); r=g.evaluate("()=>{let k=0;while(k++<200){__g.tick(1/60);const s=__g.sim.ball.shot;if(s)return s.style}}"); check(r=='header',f'{w}: it is headed at goal'); g.screenshot(path=f'/tmp/real{w}.jpg',type='jpeg')
        GO=open('/home/claude/league/tools/sets.py').read().split('GO="""')[1].split('"""')[0]
        for a,k,big in (([-15.5,3,-9,1,12],'throw','THROW'),([9,24,3,8,13],'corner','CROSS'),([6,-24,1,-8,12],'goalkick','KICK'),([15.5,3,9,1,2],'throw',None)):
            r=g.evaluate(GO,a); check(r and r[0]==k and r[1]==(0 if big else 1),f'{w}: {k} for the right team {r}')
            if big:
                check(g.inner_text('#shoot')==big,f'{w}: the big button says {big}'); g.evaluate("()=>{for(let i=0;i<10;i++)__g.tick(1/30)}"); press('#pass' if k!='corner' else '#shoot',2); check(g.evaluate("()=>{let k=0;while(__g.sim.set&&k++<60)__g.tick(1/60);return !__g.sim.set&&!__g.sim.ball.owner}"),f'{w}: {k} is taken')
            else: check(g.evaluate("()=>{let k=0;while(__g.sim.set&&k++<200)__g.tick(1/60);return !__g.sim.set}"),f'{w}: they take theirs by themselves')
        r=g.evaluate(GO,[-15.5,3,-9,1,12]); check(g.evaluate("()=>{let k=0;while(__g.sim.set&&k++<500)__g.tick(1/60);return !__g.sim.set}"),f'{w}: a child who does nothing is not stuck')
        F=open('/home/claude/league/tools/fouls.py').read(); FO=F.split('GO="""')[1].split('"""')[0]; FS=F.split('SET="')[1].split('"\nwith')[0]
        for a,k in (([0,3,16],'freekick'),([0,1,23],'penalty')):
            g.evaluate(FO,a); r=g.evaluate(FS); check(r==[k,0,True] and g.inner_text('#shoot')=='SHOOT',f'{w}: {k} to shoot'); q=g.locator('#shoot').bounding_box(); x,y=q['x']+q['width']/2,q['y']+q['height']/2; g.mouse.move(x,y); g.mouse.down(); g.evaluate("()=>{for(let i=0;i<20;i++)__g.tick(1/60)}"); g.mouse.move(x-55,y-45,steps=3); g.evaluate("()=>{for(let i=0;i<20;i++)__g.tick(1/60)}"); on=g.evaluate("__g.aim.on"); g.screenshot(path=f'/tmp/{k}{w}.jpg',type='jpeg'); g.mouse.up(); check(on and g.evaluate("()=>{let k=0;while(!__g.sim.ball.shot&&k++<90)__g.tick(1/60);return !!__g.sim.ball.shot}"),f'{w}: {k} is struck')
        g.evaluate(FO,[0,-2,-5]); r=g.evaluate(FS); check(r[0]=='freekick' and not r[2] and g.inner_text('#shoot')=='KICK',f'{w}: a far free kick is played on {r}'); press('#pass',2); check(g.evaluate("()=>{let k=0;while(__g.sim.set&&k++<60)__g.tick(1/60);return !__g.sim.set}"),f'{w}: and taken')
        for a in ([1,-1,-23],[1,3,-16]):
            g.evaluate(FO,a); r=g.evaluate(FS); check(g.evaluate("()=>{let k=0;while(__g.sim.set&&k++<400)__g.tick(1/60);return !__g.sim.set}"),f'{w}: theirs {r}')
        g.evaluate("()=>{__g.toMenu();__g.play();__g.setAuto(true)}"); q=g.evaluate("()=>{let k=0,rep=0;while(__g.mode!=='end'&&k++<30000){if(__g.mode==='replay')rep++;__g.tick(1/30)}return [__g.mode,__g.sim.score,rep,k]}"); check(q[0]=='end',f'{w}: a whole match with replays {q}'); check(not er,f'{w}: no errors {er}'); g.close()
print(sum(R),'/',len(R))
