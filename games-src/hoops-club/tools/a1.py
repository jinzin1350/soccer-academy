from v import *
with sync_playwright() as p:
    v=View(p)
    v.js("""()=>{V.p=new V.Player(V.LOOK);V.s.add(V.p.group)}"""); v.g.wait_for_timeout(500)
    for cam in ("0,1.1,4.2,0,.85,0,26","2.6,1.2,3.2,0,.85,0,26","0,1.1,-4.2,0,.85,0,26"): v.js("()=>{const P=V.defaultPose();V.A.idle(P,.3);V.p.set(P,0,0,0);V.look(%s)}"%cam); v.snap()
    # arms up, a ball between the hands, dribble hand
    v.js("""()=>{const F=V.F,P=V.defaultPose();V.A.idle(P,.3);const b=V.ball=V.ballMesh();V.s.add(b);b.position.set(-.05,1.55,.30);for(const [h,s] of [[F.HL,1],[F.HR,-1]]){P[h]=1;P[h+14]=.3}
     P.set([1,-.09,1.47,.22, .1,.3,1, 0,.8,-.45, .0,.25,.2,.2,.35],F.HR);P.set([1,.10,1.50,.25, -1,-.1,.1, 0,.9,.2, .3,.2,.2,.1,.35],F.HL);V.p.set(P,0,0,0);V.look(0,1.3,4.2,0,1.0,0,26)}"""); v.snap()
    v.js("()=>V.look(-3.6,1.5,1.6,0,1.1,.1,24)"); v.snap(); v.js("()=>V.look(-1.2,1.6,1.0,0,1.45,.2,24)"); v.snap(); v.sheet(3,'/tmp/a1.jpg')
