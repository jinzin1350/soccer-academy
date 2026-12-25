# a robot child plays levels in the real page; pictures on the way
import sys; from look import *
f=sys.argv[1]; lv=int(sys.argv[2]); tall='t' in sys.argv; want=int(sys.argv[3]) if len(sys.argv)>3 and sys.argv[3].isdigit() else 12; serve(8875+tall)
import subprocess; subprocess.run("npx esbuild robot.mjs --bundle --format=iife --global-name=RB --platform=browser --outfile=/tmp/rb.js --log-level=error",shell=True)
with sync_playwright() as p:
    G=Game(p,390 if tall else 844,800 if tall else 390,8875+tall); g=G.g; g.add_script_tag(path='/tmp/rb.js')
    g.evaluate("""i=>{__g.start(i);document.querySelector('[data-a=kickoff]').click();window.n=0;window.bot=()=>{const g=__g.g;if(__g.mode!=='play'||g.state!=='play'||__g.rep)return;if(g.mine&&++window.n<9)return;window.n=0;const X=new Proxy(g,{get(t,k){if(k==='kick')return (l,o={})=>__g.go({k:'kick',line:l,c:o.goal?'#ff9d2e':'#ffd23f',...o},t.h);if(k==='carry')return l=>__g.go({k:'carry',line:l,c:'#7dff6a'},t.h);if(k==='run')return (q,l)=>__g.go({k:'run',line:l,c:'#35e0ff'},q);const v=t[k];return typeof v==='function'?v.bind(t):v}});RB.child(X,Math.random,.75)}}""",lv)
    seen={}; 
    for i in range(4000):
        g.evaluate("()=>{for(let i=0;i<4;i++){window.bot();__g.tick(1/30)}}"); 
        if i%2: continue
        s=G.st(); k='end' if s['mode']=='end' else s['state'] if s['state']!='play' else 'rep' if g.evaluate("!!(__g.rep&&__g.rep.on)") else ('it-'+s['it'][0] if s['it'] else 'theirs') if s['theirs'] else 'mine' if s['mine'] else 'fly'
        if len(G.ims)<want and seen.get(k,0)<(2 if k not in('fly','mine') else 3) and i-seen.get('at',-9)>9: seen[k]=seen.get(k,0)+1; seen['at']=i; G.snap()
        if s['mode']=='end': break
    G.T(40); G.snap(); print(i,G.st(),seen,G.er[:3]); G.sheet(6 if tall else 3,f)
