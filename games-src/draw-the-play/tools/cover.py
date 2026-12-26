import sys; sys.path.insert(0,'/home/claude/draw-the-play/tools'); from look import *
serve(8890)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':825,'height':570},device_scale_factor=2); g.goto('http://127.0.0.1:8890/game/draw-the-play/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000)
    g.evaluate("""()=>{__g.start(17);document.querySelector('[data-a=kickoff]').click();for(let i=0;i<90;i++)__g.tick(1/40);const s=__g.g,P=[[-1.2,3],[-6.5,9.5],[5.5,12]],F=[[1.6,7.2],[-3.6,12.5],[4.2,16]];s.team(0).forEach((q,i)=>{if(P[i]){q.x=P[i][0];q.z=P[i][1];q.vx=q.vz=0}});s.team(1).forEach((q,i)=>{if(F[i]){q.x=F[i][0];q.z=F[i][1];q.yaw=3.6}});s.give(s.p[0]);s.p[0].ready=0;s.p[0].yaw=.6;s.hold();for(let i=0;i<30;i++)__g.tick(1/60);
     document.querySelector('#hud').style.display='none'}""")
    g.evaluate("()=>{const c=__g.cam;c.position.set(-7.4,3.9,-3.2);c.lookAt(1.4,.6,12);c.near=.1;c.clearViewOffset();c.fov=46;c.updateProjectionMatrix();c.updateMatrixWorld();__g.poster();__g.G.draw()}")
    g.screenshot(path='/tmp/cover.png'); print(Image.open('/tmp/cover.png').size); Image.open('/tmp/cover.png').convert('RGB').save('/tmp/cover.jpg',quality=88)
