import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8841); ims=[]; W,H=(390,800) if 't' in sys.argv else (844,390)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8841/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("()=>{__g.setLv(1);window.__over=0;__g.startDrill(()=>{window.__over=1;__g.toMenu()})}")
    T=lambda n:g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/60)}",n); I=lambda:g.evaluate("__g.drill?__g.drill.i:-1"); name=lambda:g.inner_text('#coach b')
    def press(sel,n,dx=0,dy=0):
        q=g.locator(sel).bounding_box(); x,y=q['x']+q['width']/2,q['y']+q['height']/2; g.mouse.move(x,y); g.mouse.down(); T(n)
        if dx: g.mouse.move(x+dx,y+dy,steps=3); T(18)
        g.mouse.up()
    seen=[]
    for turn in range(60):
        i=I()
        if i<0: break
        done=g.evaluate("__g.drill.done")
        if done: T(15); continue
        if i not in seen: seen.append(i); T(8); g.evaluate("__g.draw()"); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88)))); print(i,name(),'|',g.inner_text('#coach span'),'| glowing:',g.evaluate("[...document.querySelectorAll('.glow')].map(n=>n.id+':'+n.innerText)"))
        if i==0: g.evaluate("()=>{const up=innerHeight>innerWidth;__g.inp.jx=up?0:.95;__g.inp.jy=up?-.95:-.3}"); T(20)
        elif i==1: g.evaluate("__g.inp.jx=__g.inp.jy=0"); press('#pass',3); T(70)
        elif i==2: press('#pass',20); T(110)
        elif i==3: press('#shoot',12,-52,-22); T(90)
        elif i==4: press('#pass',3); T(20)
        elif i==5:
            if g.inner_text('#shoot') in ('HEADER','VOLLEY'): press('#shoot',2); T(80)
            else: T(4)
        elif i==7: g.evaluate("()=>{const up=innerHeight>innerWidth;__g.inp.jx=up?0:1;__g.inp.jy=up?-1:0}"); q=g.locator('#sprint').bounding_box(); g.mouse.move(q['x']+40,q['y']+40); g.mouse.down(); T(30); g.mouse.up()
        elif i==8: g.evaluate("()=>{const up=innerHeight>innerWidth;__g.inp.jx=up?0:1;__g.inp.jy=up?-1:0}"); T(25); q=g.locator('#skill').bounding_box(); g.mouse.click(q['x']+30,q['y']+30); T(20)
        elif i==6: g.evaluate("()=>{const s=__g.sim,p=s.p[s.ctl],b=s.ball,x=b.x-p.x,z=b.z-p.z,d=Math.hypot(x,z)||1,up=innerHeight>innerWidth;if(up){__g.inp.jx=-x/d;__g.inp.jy=-z/d}else{__g.inp.jx=z/d;__g.inp.jy=-x/d}}"); T(8); (press('#shoot',2) if g.evaluate("Math.hypot(__g.sim.ball.x-__g.sim.p[1].x,__g.sim.ball.z-__g.sim.p[1].z)<1.6") else None); T(10)
    print('steps seen',seen,'finished',g.evaluate("window.__over"),'turns',turn,er[:3]); sheet(ims,4,'/tmp/drill.jpg')
