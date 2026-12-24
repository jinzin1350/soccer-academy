import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8832); ims=[]
GO="""([x,z,vx,vz,last])=>{const g=__g;g.toMenu();g.play();const s=g.sim,b=s.ball;for(let i=0;i<40;i++)g.tick(1/30);s.phase='play';s.set=null;s.next=null;b.owner=null;b.last=s.p[last];Object.assign(b,{x,z,y:.4,vx,vy:1,vz,target:null,shot:null});let k=0;while(s.phase==='play'&&k++<60)g.tick(1/30);k=0;while(!s.set&&k++<150)g.tick(1/30);return s.set&&[s.set.kind,s.set.team,k]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':844,'height':390}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8832/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(1);__g.S.seen=true")
    for a in ([-15.5,3,-9,1,12],[9,24,3,8,13],[6,-24,1,-8,12]):
        print(g.evaluate(GO,a),g.inner_text('#shoot'),g.inner_text('#pass')); ims.append(snap(g,8)); g.evaluate("()=>{__g.shootDown()}"); ims.append(snap(g,8)); ims.append(snap(g,14)); 
        if len(ims)==3:
            for at in (0,.15,.29,.42):
                g.evaluate(GO,a); g.evaluate("at=>{for(let i=0;i<12;i++)__g.tick(1/30);const s=__g.sim,q=s.p[s.ctl];if(at){__g.shootDown();let k=0;while(q.act&&q.act.t<at&&k++<60)__g.tick(1/120)}const a=q.yaw+1.1;__g.camAt([q.x+Math.sin(a)*3.2,1.4,q.z+Math.cos(a)*3.2],[q.x,1.0,q.z],42)}",at); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))))
            ims.append(ims[-1])
    g.set_viewport_size({'width':390,'height':390}); print(er); print({i.size for i in ims}); sheet(ims,4,'/tmp/sets.jpg')
