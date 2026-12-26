import sys; sys.path.insert(0,'tools'); from shot import *
serve(8801)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); 
    try: g,e=open_(b,8801)
    except Exception as x: g=b.new_page(); print(str(x)[:300]); m=[]; g.on('pageerror',lambda q:m.append(str(q))); g.on('console',lambda q:m.append(q.text)); g.goto('http://127.0.0.1:8801/index.html#test'); g.wait_for_timeout(9000); print(m[:4]); raise SystemExit
    ims=[snap(g,30)]; g.click('[data-a=play]'); ims.append(snap(g,40)); g.evaluate("()=>{__g.nextLine();__g.nextLine();__g.nextLine()}"); ims.append(snap(g,60))
    for x,z,y in [(0,-30,0),(-6,-30,-.7),(8,-33,.6),(2,-15,0),(9,-20,1.57)]:
        g.evaluate("([x,z,y])=>{const h=__g.roam.hero;h.x=x;h.z=z;h.yaw=y;__g.cy=y;__g.snap=true;const b=__g.roam.ball;b.x=x;b.z=z}",[x,z,y]); ims.append(snap(g,8))
    print(g.evaluate("[__g.info.render.calls,__g.info.render.triangles]"),e[:3]); sheet(ims,2,'shots/a.jpg')
