import sys; sys.path.insert(0,'tools'); from shot import *
serve(8821)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8821); g.evaluate("()=>{__g.S.met=__g.S.free=true;for(const k in __g.GAME)__g.S.demo[k]=1;__g.setLv(1)}"); g.click('[data-a=play]'); ims=[]
    for i in sys.argv[1:] or ['hig','hig2','har2','nor','ita3','chi2','ken3']:
        g.evaluate("i=>{__g.ride(i.slice(0,3));const v=document.getElementById('ride');v&&v.remove();const f=__g.FOLK[i],h=__g.roam.hero;h.x=f.ring[0];h.z=f.ring[1];__g.roam.ball.x=h.x;__g.roam.ball.z=h.z}",i); snap(g,12)
        ims.append(snap(g,12)); g.evaluate("i=>{__g.startGame(i)}",i); snap(g,60); k=g.evaluate("__g.roam.game.kind")
        if k=='pins': g.evaluate("()=>{__g.shootDown();__g.aim.dx=6}"); snap(g,14); ims.append(snap(g,1)); g.evaluate("()=>__g.endAim()"); snap(g,29); ims.append(snap(g,1))
        elif k in('free','solo'):
            if k=='solo': g.evaluate('()=>{__g.inp.jy=-1}'); snap(g,40); ims.append(snap(g,1)); g.evaluate('()=>{__g.roam.skill()}'); snap(g,45); g.evaluate('()=>{__g.inp.jy=0}')
            g.evaluate('()=>{__g.shootDown();__g.aim.dx=-20;__g.aim.dy=-80}'); snap(g,14); ims.append(snap(g,1)); g.evaluate('()=>__g.endAim()'); ims.append(snap(g,34)); ims.append(snap(g,14))
        elif k=='cross':
            g.evaluate('()=>{for(let n=0;n<300&&!__g.roam.game.spot;n++)__g.tick(1/60)}'); snap(g,25); ims.append(snap(g,1)); g.evaluate('()=>{const q=__g.roam.game;while(q.off()<-.03){__g.roam.hero.x=q.spot.x;__g.roam.hero.z=q.spot.z;__g.tick(1/60)}__g.shootDown()}'); ims.append(snap(g,7)); ims.append(snap(g,22))
        elif k=='memory': ims.append(snap(g,40)); g.evaluate('()=>{const q=__g.roam.game;for(let n=0;n<600&&q.mode!=="play";n++)__g.tick(1/60);__g.roam.passTo(__g.roam.hero,q.mates[q.seq[0]])}'); ims.append(snap(g,22)); ims.append(snap(g,30))
        elif k=='light': g.evaluate('()=>{__g.inp.jy=-1;const q=__g.roam.game;for(let n=0;n<600&&q.state!=="red";n++)__g.tick(1/60);__g.shootDown();__g.inp.jy=0}'); ims.append(snap(g,25))
        elif k=='keepy': 
            for _ in range(2): g.evaluate("()=>{for(let n=0;n<200&&__g.roam.game.off()<-.12;n++)__g.tick(1/60)}"); ims.append(snap(g,1)); g.evaluate("()=>{while(__g.roam.game.off()<-.02)__g.tick(1/60);__g.shootDown()}"); snap(g,8)
        elif k=='saves': snap(g,30); g.evaluate("()=>{for(let n=0;n<400&&!(__g.roam.game.fly&&__g.roam.game.fly.t>.4);n++)__g.tick(1/60)}"); ims.append(snap(g,1)); g.evaluate("()=>__g.shootDown()"); ims.append(snap(g,8))
        else: g.evaluate("()=>{__g.inp.jy=-1;__g.inp.jx=.2}"); ims.append(snap(g,30)); ims.append(snap(g,40)); g.evaluate("()=>{__g.inp.jy=__g.inp.jx=0}")
        print(i,k,g.evaluate("document.querySelector('#info').textContent"),e[:3],flush=True); e.clear()
    for k in range(0,len(ims),15): sheet(ims[k:k+15],3,f'shots/more{k//15}.jpg')
