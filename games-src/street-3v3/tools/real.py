import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8834); R=[]; ims=[]
def check(c,l): R.append(bool(c)); print(('PASS ' if c else 'FAIL ')+l)
BASE="const g=__g;g.play();const s=g.sim;s.phase='play';const p=s.p[1];s.ctl=1;"
MID="()=>{"+BASE+"p.x=0;p.z=-3;p.yaw=0;s.ball.owner=p;s.p[2].x=-2;s.p[2].z=3;for(const o of s.p)if(o.team&&!o.gk)o.z=10+o.i*.5}"
WING="([sd,seed])=>{"+BASE+"let r=seed;s.rand=()=>{r=(r*16807)%2147483647;return r/2147483647};p.x=sd*6.4;p.z=8;p.yaw=0;s.ball.owner=p;s.ball.x=p.x;s.ball.z=p.z+.4;s.p[0].x=sd*.6;s.p[0].z=5.5;s.p[2].x=-sd*2;s.p[2].z=7;s.p[4].x=sd*3;s.p[4].z=6.6;s.p[5].x=-sd*.4;s.p[5].z=10;s.p[6].x=-sd*2;s.p[6].z=5}"
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    for w,h in ((844,390),(390,800)):
        er=[]; g=b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8834/game/street-3v3/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("()=>{__g.setLv(1);__g.S.seen=true}")
        def press(sel,ticks):
            q=g.locator(sel).bounding_box(); g.mouse.move(q['x']+q['width']/2,q['y']+q['height']/2); g.mouse.down(); g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/60)}",ticks); g.mouse.up()
        loft=lambda:g.evaluate("()=>{let m=0;for(let i=0;i<60;i++){__g.tick(1/60);m=Math.max(m,__g.sim.ball.y)}return m}")
        g.evaluate(MID); g.evaluate("()=>{const c=document.querySelector('#sheet button');if(c&&!document.querySelector('#sheet').hidden)c.click()}"); press('#pass',2); a=loft(); check(a<.5,f'{w}: tap {a:.2f}'); g.evaluate(MID); press('#pass',20); a=loft(); check(a>.7,f'{w}: hold {a:.2f}')
        g.evaluate(WING,[1,11]); g.evaluate("()=>{for(let i=0;i<4;i++)__g.tick(1/30)}"); check(g.inner_text('#pass')=='CROSS',f'{w}: Cross'); ims.append(snap(g,1)); press('#pass',2); g.evaluate("()=>{let k=0;while(!(__g.sim.hint()&&__g.sim.ball.y>1)&&k++<90)__g.tick(1/60)}"); check(g.inner_text('#shoot')=='HEADER',f'{w}: Header'); ims.append(snap(g,1)); press('#shoot',2); r=g.evaluate("()=>{let k=0;while(k++<200){__g.tick(1/60);const s=__g.sim.ball.shot;if(s)return s.style}}"); check(r=='header',f'{w}: headed at goal'); ims.append(snap(g,2,1/60))
        g.evaluate("()=>{__g.play();__g.setAuto(true);__g.setLv(4)}"); q=g.evaluate("()=>{let k=0,rep=0;while(__g.mode!=='end'&&k++<30000){if(__g.mode==='replay')rep++;__g.tick(1/30)}return [__g.mode,__g.sim.score,rep]}"); check(q[0]=='end',f'{w}: whole match {q}'); check(not er,f'{w}: errors {er}')
        if w==844: sheet(ims,3,'/tmp/street.jpg')
        g.close()
print(sum(R),'/',len(R))
