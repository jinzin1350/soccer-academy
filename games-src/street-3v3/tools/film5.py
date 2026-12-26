# close-ups at half speed, then a goal and its replay as the player sees it
import sys,subprocess; sys.path.insert(0,'tools'); from check import *
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':794,'height':390},device_scale_factor=1.5); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://127.0.0.1:8894/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','shots/moves.mp4'],stdin=subprocess.PIPE)
    st=g.add_style_tag(content='#hud,#hud *,#goal{visibility:hidden!important}')
    shot=lambda: ff.stdin.write(g.screenshot(type='jpeg',quality=88))
    for mode,c,n0,n in [('k',[-1,7,1.6,.4,.9,5,0],0,55),('k',[1,7,-1.7,.5,.4,5,0],0,50),('g',[-1,7,1.6,.4,.6,5,0],30,150),('g',[1,7,-1.4,1.5,.5,9,0],24,80),('g',[1,7,1.0,.3,.5,9,1],30,130)]:
        g.evaluate(SET,c)
        for i in range(n0+n):
            g.evaluate("__g.tick(1/60)")
            if i>=n0: g.evaluate(CAM,[mode]); g.evaluate("()=>{__g.cam.fov+=0;__g.cam.updateProjectionMatrix();__g.draw()}"); shot()
    st.evaluate("e=>e.remove()")
    seed=1500000000
    while True: # a shot that goes in
        g.evaluate("()=>{__g.toMenu();__g.play()}"); g.evaluate(SET,[1.2,7,-1.8,.45,.95,seed,0])
        r=g.evaluate("()=>{for(let i=0;i<90;i++){__g.tick(1/60);if(__g.mode=='goal')return true}return false}")
        if r: break
        seed+=77777777
    g.evaluate("()=>{__g.toMenu();__g.play()}"); g.evaluate(SET,[1.2,7,-1.8,.45,.95,seed,0]); i=0
    while i<420:
        m=g.evaluate("()=>{__g.tick(1/60);__g.tick(1/60);__g.draw();return __g.mode}"); shot(); i+=1
        if m=='play' and i>120: break
    ff.stdin.close(); ff.wait(); print(errs,seed,i)
