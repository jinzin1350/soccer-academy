import sys; sys.path.insert(0,'tools'); from shot import *
serve(8815)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8815,{'width':900,'height':440}); g.evaluate("()=>{__g.S.met=true;for(const k of ['gates','aim','pass'])__g.S.stars[k]=1}"); g.click('[data-a=play]'); ims=[]
    def go(i): g.evaluate("i=>{__g.ride(i);const v=document.getElementById('ride');v&&v.remove()}",i)
    g.click('#map'); g.wait_for_timeout(200); ims.append(snap(g,1)); g.evaluate("()=>document.querySelector('[data-a=go]').click()")
    for i,run in [('nor',55),('hig',75),('har',50),('dis',110),('ken',80),('blu',120)]:
        g.evaluate("i=>{__g.ride(i);const v=document.getElementById('ride');v&&v.remove();__g.startGame(i)}",i); g.evaluate("()=>document.querySelector('#pop').style.display='none'")
        snap(g,run)
        if i=='har': g.evaluate("()=>{__g.shootDown();__g.aim.dx=-25;__g.aim.dy=-40}"); snap(g,20)
        if i=='hig': g.evaluate("()=>{const c=__g.roam.game.coon,h=__g.roam.hero;h.x=c.x-1.6;h.z=c.z-3;h.yaw=.4;__g.cy=.5;__g.snap=true;__g.roam.ball.x=h.x;__g.roam.ball.z=h.z}"); snap(g,3)
        ims.append(snap(g,1)); g.evaluate("()=>{__g.aim.on=false;__g.roam.end()}")
    for i,x,z,cy in [('chi',9,17,2.9),('gre',12,20,2.3),('tow',4,-20,-.1)]:
        go(i); g.evaluate("([i,x,z,y])=>{const h=__g.roam.hero,m=__g.H[i];h.x=m.p[0]+x;h.z=m.p[1]+z;h.yaw=y;__g.cy=y;__g.snap=true;__g.roam.ball.x=h.x;__g.roam.ball.z=h.z}",[i,x,z,cy]); ims.append(snap(g,20))
    for i in ['chic','beac']:
        g.evaluate("i=>__g.startDuel(i)",i); ims.append(snap(g,60)); 
    sheet(ims,3,'shots/beauty.jpg'); print(e[:3])
