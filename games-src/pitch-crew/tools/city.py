import sys,time; sys.path.insert(0,'tools'); from shot import *
serve(8811); which=sys.argv[1:] 
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); t=time.time(); g,e=open_(b,8811); print('boot',round(time.time()-t,1),e[:4])
    g.evaluate("()=>{__g.S.met=__g.S.free=true;for(const k in __g.GAME)__g.S.demo[k]=1;for(const k of ['gates','aim','pass'])__g.S.stars[k]=1;__g.setLv(1)}"); g.click('[data-a=play]'); snap(g,20)
    ids=which or ['ken','chi','ita','hig','nor','gre','dis','har','bea','blu','tow']; ims=[]
    for i in ids:
        g.evaluate("i=>{__g.ride(i);const v=document.getElementById('ride');v&&v.remove()}",i); snap(g,12)
        q=g.evaluate("i=>{const f=__g.FOLK[i]||__g.FOLK[i+'c'],r=__g.roam;return [f.ring,__g.FOLK[i+'c'].ring]}",i)
        for (x,z,cy) in ((None,None,1.57),(q[0][0]-3,q[0][1]-6,.35),(q[1][0]-4,q[1][1]-8,.35)):
            if x is not None: g.evaluate("([x,z,y])=>{const h=__g.roam.hero;h.x=x;h.z=z;h.yaw=y;h.vx=h.vz=0;__g.cy=y;__g.snap=true;__g.roam.ball.x=x;__g.roam.ball.z=z}",[x,z,cy])
            ims.append(snap(g,14))
        print(i,g.evaluate("[__g.info.render.calls,__g.info.render.triangles]"),e[:3],flush=True); e.clear()
    for k in range(0,len(ims),9): sheet(ims[k:k+9],3,f'shots/city{k//9}.jpg')
