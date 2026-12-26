import sys,subprocess; sys.path.insert(0,'tools'); from shot import *
serve(8807)
BOT=open('tools/e2e.py').read().split('BOT="""')[1].split('"""')[0].replace("while(t<max&&__g.mode!=='end'){","{").replace("let t=0,hold=0;","let t=0,hold=window.__h||0;").replace("t+=1/60}","t+=1/60;window.__h=hold}").replace("(max)=>","()=>",1).replace("__g.inp.jx=__g.inp.jy=0;return [t,__g.mode]","")
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8807); g.evaluate("()=>{const S=__g.S;S.met=true;S.seen={gates:1,aim:1,pass:1,duel:1};S.stars={gates:1,aim:1,pass:1}}"); g.click('[data-a=play]'); snap(g,10)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','22','shots/pitch-crew-toronto.mp4'],stdin=subprocess.PIPE)
    def roll(n,js):
        for i in range(n): g.evaluate("()=>{(%s)();__g.draw()}"%js); ff.stdin.write(g.screenshot(type='jpeg',quality=88))
    g.evaluate("window.__k=0"); roll(120,"()=>{for(let i=0;i<2;i++){__k++;__g.inp.jy=-1;__g.inp.jx=__k<70?.55:__k<150?-.6:.1;if(__k==120)__g.skillDown();__g.tick(1/60)}}")
    two="()=>{for(let k=0;k<2;k++)(%s)()}"%BOT
    for who,k,skip,n in (('mia','gates',50,110),('omid','aim',30,130),('lou','pass',70,90),('juno','duel',40,190)):
        g.evaluate("([w,k])=>{__g.inp.jx=__g.inp.jy=0;window.__h=0;__g.leave(k);__g.go(w)}",[who,k]); g.evaluate("([n])=>{const f=%s;for(let i=0;i<n;i++)f()}"%BOT,[skip]); roll(n,two)
    ff.stdin.close(); ff.wait(); print('ok',e)
