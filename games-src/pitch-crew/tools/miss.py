import sys,time; sys.path.insert(0,'tools'); from shot import *
serve(8812)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8812); g.evaluate("()=>{__g.S.met=true;for(const k of ['gates','aim','pass'])__g.S.stars[k]=1;__g.setLv(1)}"); ims=[snap(g,20)]
    g.click('[data-a=play]'); snap(g,10); g.click('#map'); g.wait_for_timeout(200); ims.append(snap(g,1)); g.evaluate("()=>document.querySelector('[data-a=go]').click()")
    for i in sys.argv[1:] or ['ken','chi','ita','hig','nor','gre','dis','har','bea','blu']:
        g.evaluate("i=>{__g.ride(i);const v=document.getElementById('ride');v&&v.remove();__g.startGame(i)}",i); snap(g,60)
        if i in('chi','har'): g.evaluate("()=>{__g.shootDown();__g.aim.dx=-20;__g.aim.dy=i=='har'?-30:-70}".replace("i==","'%s'=="%i)); 
        if i=='nor': snap(g,25)
        ims.append(snap(g,20)); g.evaluate("()=>{if(__g.aim.on)__g.endAim();__g.inp.jy=-1}"); ims.append(snap(g,22)); g.evaluate("()=>{__g.inp.jy=0}"); print(i,g.evaluate("[__g.roam.game&&__g.roam.game.kind,document.querySelector('#info').textContent]"),e[:3],flush=True); e.clear()
    g.evaluate("()=>{__g.roam.end();__g.startDuel('norc')}"); ims.append(snap(g,50)); g.evaluate("()=>__g.shootDown()"); ims.append(snap(g,40)); print(e[:3])
    g.evaluate("()=>__g.setLv(2)"); 
    for i in ['ken','hig','tow','six']:
        g.evaluate("i=>{__g.ride(i);const v=document.getElementById('ride');v&&v.remove()}",i); snap(g,8); print(i,g.evaluate("[__g.info.render.calls,__g.info.render.triangles]"))
    for k in range(0,len(ims),12): sheet(ims[k:k+12],3,f'shots/miss{k//12}.jpg')
