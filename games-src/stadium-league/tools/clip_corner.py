import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *; import subprocess
serve(8830); src=open('/home/claude/league/tools/air.py').read(); SET=src[src.index('SET="""')+7:src.index('"""\nwith')]
PLAN="""seed=>{let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};window.__f=0;window.__st=0}"""
# the child runs down the side, crosses at a set frame, presses when the button turns green
STEP="""()=>{const g=__g,s=g.sim;const f=__f++;if(f===24)g.shootDown();if(__st===0&&f>28&&s.hint()&&s.ball.y>1.2){__st=1;g.shootDown()}g.tick(1/30);return [g.mode,s.score[0]]}"""
GO=open("/home/claude/league/tools/sets.py").read().split('GO="""')[1].split('"""')[0]
START=SET.replace("p.z=9.5","p.z=5.5").replace("s.p[5].z=9","s.p[5].z=8").replace("s.p[2].z=8","s.p[2].z=5").replace("s.p[3].z=6","s.p[3].z=3").replace("s.p[6].z=12.5","s.p[6].z=11")
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8830/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true")
    good=None
    for sd in (-1,1):
        for seed in range(11,120,4):
            g.evaluate(PLAN,seed); g.evaluate(GO,[7*sd,15,3*sd,8,7]); r=g.evaluate("()=>{const st="+STEP+";for(let i=0;i<130;i++){const q=st();if(q[0]==='goal')return i}return -1}")
            print(sd,seed,r,flush=True)
            if r>0 and g.evaluate("__g.sim.p[__g.sim.scorer.id].team===0&&__st===1"): good=(sd,seed,r); break
        if good: break
    sd,seed,r=good; g.evaluate(PLAN,seed); g.evaluate(GO,[7*sd,15,3*sd,8,7]); ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
    g.evaluate("document.querySelector('#pop').classList.remove('go')")
    for i in range(r+28+88):
        if i==r+28: g.evaluate("()=>{let k=0;while(__g.mode==='goal'&&k++<200)__g.tick(1/30)}")
        q=g.evaluate("()=>{const q=("+STEP+")();__g.draw();return q}"); ff.stdin.write(g.screenshot(type='jpeg',quality=92))
    ff.stdin.close(); ff.wait(); print(good,q,er)
