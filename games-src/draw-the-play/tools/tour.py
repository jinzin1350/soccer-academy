# opens levels in the real page, plays a little, takes a picture; reports errors
import sys,subprocess; from look import *
PORT=8886+int(sys.argv[2].split(",")[0])
serve(PORT); subprocess.run("npx esbuild robot.mjs --bundle --format=iife --global-name=RB --platform=browser --outfile=/tmp/rb.js --log-level=error",shell=True)
lv=[int(x)-1 for x in sys.argv[2].split(',')]; full='full' in sys.argv; tall='t' in sys.argv
BOT="""()=>{window.n=0;window.bot=()=>{const g=__g.g;if(__g.mode!=='play'||g.state!=='play'||__g.rep)return;if(g.mine&&++window.n<9)return;window.n=0;const X=new Proxy(g,{get(t,k){if(k==='kick')return (l,o={})=>__g.go({k:'kick',line:l,c:'#ffd23f',...o},t.h);if(k==='carry')return l=>__g.go({k:'carry',line:l,c:'#7dff6a'},t.h);if(k==='run')return (q,l)=>__g.go({k:'run',line:l,c:'#35e0ff'},q);const v=t[k];return typeof v==='function'?v.bind(t):v},set(t,k,v){t[k]=v;return true}});RB.child(X,Math.random,.8)}}"""
with sync_playwright() as p:
    G=Game(p,390 if tall else 844,800 if tall else 390,PORT); g=G.g; g.add_script_tag(path='/tmp/rb.js'); g.evaluate(BOT); out=[]
    for i in lv:
        g.evaluate("i=>__g.start(i)",i); g.click('[data-a=kickoff]')
        if full:
            r=g.evaluate("()=>{let k=0;for(;k<9000&&__g.mode!=='end';k++){window.bot();if(__g.rep&&__g.rep.on)__g.replayStop();__g.tick(1/30)}return [k,__g.mode,__g.g.won,__g.g.score.join('-')]}"); out.append((i+1,*r)); print(out[-1],flush=True)
        else: G.T(60); G.snap()
    print('errors',G.er[:4]); 
    if G.ims: G.sheet(4,sys.argv[1])
