import sys,subprocess,time; sys.path.insert(0,'tools'); from shoot import *
serve(8893); t0=time.time()
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':396,'height':704},device_scale_factor=1.8); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://127.0.0.1:8893/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    DRY=[True]; SEED=[1]
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','shots/street.mp4'],stdin=subprocess.PIPE)
    def fr(n):
        if DRY[0]: g.evaluate('n=>{for(let i=0;i<n*2;i++)__g.tick(1/60)}',n); return
        for _ in range(n): g.evaluate("()=>{__g.tick(1/60);__g.tick(1/60);__g.draw()}"); ff.stdin.write(g.screenshot(type='jpeg',quality=90))
    def run():
        g.evaluate('__g.toMenu()')
        fr(45)
        g.evaluate("""()=>{__g.S.seen=true;__g.pick=0;__g.play();const s=__g.sim;s.phase='play';let k=SEED;s.rand=()=>{k=(k*16807)%2147483647;return k/2147483647};const P=(i,x,z)=>{s.p[i].x=x;s.p[i].z=z};P(1,1.6,-2);P(5,.9,3.2);P(6,-3,5);P(4,.5,9);P(2,-3.6,1);P(0,3,-6);s.ball.x=1.6;s.ball.z=-1.6;for(const i of [4,5,6])s.p[i].cool=4;}""".replace("SEED",str(SEED[0])))
        g.evaluate("()=>{__g.inp.jy=-1;__g.inp.jx=.05}"); fr(24); g.evaluate("__g.skillDown()"); fr(22)
        print(g.evaluate("[__g.sim.ball.owner&&__g.sim.ball.owner.id,__g.sim.p[1].z,__g.sim.p[1].x]"))
        fr(14); 
        bx=g.locator('#shoot').bounding_box(); x,y=bx['x']+50,bx['y']+50; g.mouse.move(x,y); g.mouse.down(); print('aim',g.evaluate("[__g.aim.on,__g.sim.p[1].z,__g.aim.base]"))
        for i in range(26): g.mouse.move(x-(1 if g.evaluate("__g.aim.base")>0 else -1)*i*1.3,y-i*1.6); fr(1)
        g.mouse.up(); 
        for _ in range(330):
            fr(1); m=g.evaluate("__g.mode"); 
            if m=='play' and g.evaluate("__g.sim.score[0]+__g.sim.score[1]>0"): break
        print(g.evaluate("[__g.mode,__g.sim.score]")); fr(20)
        return g.evaluate('__g.sim.score[0]')
    for sd in range(1,40):
        SEED[0]=sd*7919; ok=run()
        if ok: break
    print('seed',SEED,ok); DRY[0]=False; run(); ff.stdin.close(); ff.wait(); b.close(); print(errs,round(time.time()-t0))
