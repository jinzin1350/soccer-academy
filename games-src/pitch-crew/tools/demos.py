import sys; sys.path.insert(0,'tools'); from shot import *
serve(8832); up='up' in sys.argv; V={'width':390,'height':794} if up else {'width':844,'height':390}
ids=['aim','pass','ken','chi3','hig','nor','gre','har','blu','ken2','ken3','chi2','ita3','hig2','gre2','har2','bea']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8832,V); g.evaluate("()=>{__g.S.met=true;__g.S.free=true;__g.setLv(2)}"); g.click('[data-a=play]'); ims=[]
    for k in ids:
        g.evaluate("k=>{__g.go(({aim:'omid',pass:'lou'})[k]||k)}",k); g.evaluate("()=>{for(let i=0;i<50;i++)__g.tick(1/60)}"); ims.append(snap(g,1)); 
        n=g.evaluate("()=>{let n=0;const x=[];while(__g.demo&&n<500){if(n===60)x.push(1);__g.tick(1/60);n++;if(n===55)break}return n}"); ims.append(snap(g,1))
        q=g.evaluate("()=>{let n=0;const s=__g.S.stars,b=JSON.stringify(s);while(__g.demo&&n<500){__g.tick(1/60);n++}return [n,__g.mode,!!__g.demo,JSON.stringify(s)===b,__g.roam.game&&__g.roam.game.score,__g.roam.game&&__g.roam.game.balls]}"); print(k,q,e[:2],flush=True); g.evaluate("k=>__g.leave(k)",k); snap(g,2)
    sheet(ims,6,'shots/demos%s.jpg'%('_up' if up else ''))
