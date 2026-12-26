# a passing clip with the game's own sounds: every effect call is logged with its time, then rendered offline
import sys,subprocess,base64,json; sys.path.insert(0,'tools'); from shoot import *
serve(8894)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':360,'height':640},device_scale_factor=1.5); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://127.0.0.1:8894/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','/tmp/pass.mp4'],stdin=subprocess.PIPE); n=[0]; DRY=[True]
    def fr(k):
        if DRY[0]: g.evaluate('k=>{for(let i=0;i<k*2;i++)__g.tick(1/60)}',k); return
        for _ in range(k): g.evaluate("()=>{__g.tick(1/60);__g.tick(1/60);__g.draw()}"); ff.stdin.write(g.screenshot(type='jpeg',quality=88)); n[0]+=1
    def run(seed):
        g.evaluate("()=>__g.toMenu()"); fr(40)
        g.evaluate("sd=>{__g.S.seen=true;__g.S.level=0;__g.pick=0;__g.play();const s=__g.sim;s.phase='play';let k=sd;s.rand=()=>{k=(k*16807)%2147483647;return k/2147483647};const P=(i,x,z)=>{s.p[i].x=x;s.p[i].z=z};P(1,-2,3);P(2,3,-1);s.ball.x=-2;s.ball.z=2.6;s.ball.owner=s.p[1];s.ctl=1}",seed)
        for i in range(5):
            g.evaluate("()=>{const s=__g.sim,p=s.p[s.ctl],q=s.p.filter(q=>q.team===0&&!q.gk&&q!==p)[0],d=Math.hypot(q.x-p.x,q.z-p.z);__g.inp.jx=(q.x-p.x)/d;__g.inp.jy=(q.z-p.z)/d}")
            fr(9)
            if not g.evaluate("()=>{const s=__g.sim;return s.ball.owner===s.p[s.ctl]&&s.phase==='play'}"): return i
            g.locator('#pass').dispatch_event('pointerdown'); fr(30)
            if g.evaluate("()=>{const o=__g.sim.ball.owner;return !o||o.team!==0||o.gk}"): return i
        return 5
    best=max(((run(sd*7919),sd) for sd in range(1,40)),key=lambda x:x[0]); print(best); DRY[0]=False; ok=run(best[1]*7919)
    print('ours after pass',ok,errs); fr(20); ff.stdin.close(); ff.wait(); b.close(); print(n[0]/30,'s')
