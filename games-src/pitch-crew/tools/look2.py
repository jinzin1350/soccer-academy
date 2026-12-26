import sys; sys.path.insert(0,'tools'); from shot import *
serve(8803)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8803); ims=[snap(g,30)]; g.evaluate("()=>{const S=__g.S;S.met=true;S.seen={gates:1,aim:1,pass:1,duel:1};S.stars={gates:1,aim:1,pass:1}}"); g.click('[data-a=play]'); snap(g,5)
    g.evaluate("()=>{const h=__g.roam.hero;h.x=6.4;h.z=-34.1}"); ims.append(snap(g,20))
    g.evaluate("__g.go('mia')"); snap(g,40); g.evaluate("__g.inp.jy=-1"); ims.append(snap(g,30)); 
    g.evaluate("__g.leave('gates')"); g.evaluate("__g.inp.jy=0"); g.evaluate("__g.go('omid')"); ims.append(snap(g,20)); g.evaluate("()=>{__g.shootDown();__g.aim.dx=60;__g.aim.dy=-60}"); ims.append(snap(g,20)); g.evaluate("__g.endAim()"); 
    for n in (14,14,14): ims.append(snap(g,n))
    g.evaluate("__g.leave('aim')"); g.evaluate("__g.go('lou')"); ims.append(snap(g,50)); g.evaluate("__g.midDown(true)"); ims.append(snap(g,24)); ims.append(snap(g,30))
    g.evaluate("__g.leave('pass')"); g.evaluate("__g.go('juno')"); ims.append(snap(g,40)); g.evaluate("()=>{__g.shootDown();__g.aim.dy=-30}"); ims.append(snap(g,20)); g.evaluate("__g.endAim()"); ims.append(snap(g,20)); ims.append(snap(g,16))
    print(e[:3],g.evaluate("__g.mode")); sheet(ims,3,'shots/b.jpg')
