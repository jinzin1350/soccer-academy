import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *; import subprocess
serve(8846)
SEED="seed=>{let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};__g.play();__g.setAuto(true);document.querySelector('#pop').classList.remove('go')}"
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8846/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("()=>{__g.setLv(1);const S=__g.S;for(const p of __g.K.STARS)S.own.push(p.id);S.xi=['rex','nico','emi','maya','jabari','tara','sana','kenji','nova','omar']}")
    best=None
    for seed in range(5,260,7):
        g.evaluate(SEED,seed); r=g.evaluate("()=>{for(let i=0;i<620;i++){__g.tick(1/30);if(__g.mode==='goal')return [i,__g.sim.score,__g.sim.stats.passes]}return null}")
        if r and r[1][0]==1 and r[0]>200 and r[2]>=3: best=(seed,r); break
    print(best,flush=True); seed,r=best; g.evaluate(SEED,seed); st=max(0,r[0]-235); g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/30)}",st)
    buf=[]; left=None
    for i in range(700):
        m=g.evaluate("()=>{__g.tick(1/30);__g.draw();return __g.mode}"); buf.append(g.screenshot(type='jpeg',quality=90)); buf=buf[-270:]
        if m=='goal' and left is None: left=26
        if left is not None:
            left-=1
            if left<0: break
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE); [ff.stdin.write(q) for q in buf]; print('goal' if left is not None else 'no goal',i)
    ff.stdin.close(); ff.wait(); print(er)
