import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *; import subprocess
serve(8835); F=open('/home/claude/league/tools/fouls.py').read(); GO=F.split('GO="""')[1].split('"""')[0]
SEED="seed=>{let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647}}"
STEP="""([f,dx,dy])=>{const g=__g,s=g.sim;if(!f){window.__u=0;window.__e=0}if(s.set&&!window.__e){const u=window.__u++;if(u===20)g.shootDown();if(u>20&&u<=44){g.aim.dx=dx*(u-20)/24;g.aim.dy=dy*(u-20)/24}if(u===56){g.endAim();window.__e=1}}g.tick(1/30);return g.mode}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8835/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true")
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','21','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE); n=0
    for a,dx,dy in (([0,3,8],-3,-70),([0,1,14],-62,-25)):
        for seed in range(7,200,6):
            g.evaluate(SEED,seed); g.evaluate(GO,a); r=g.evaluate("([dx,dy])=>{const st="+STEP+";for(let f=0;f<220;f++)if(st([f,dx,dy])==='goal')return f;return -1}",[dx,dy])
            if r>0: break
        print(a,seed,r,flush=True); g.evaluate(SEED,seed); g.evaluate(GO,a); g.evaluate("document.querySelector('#pop').classList.remove('go')")
        for f in range(r+22):
            g.evaluate("a=>{("+STEP+")(a);__g.draw()}",[f,dx,dy]); q=g.screenshot(type='jpeg',quality=92); ff.stdin.write(q); n+=1
    ff.stdin.close(); ff.wait(); print(n/30,er)
