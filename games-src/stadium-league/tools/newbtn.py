import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8846); ims=[]; tall='t' in sys.argv; W,H=(390,800) if tall else (844,390); GM='street-3v3' if 'street' in sys.argv else 'stadium-league'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(f'http://127.0.0.1:8846/game/{GM}/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("()=>{__g.setLv(2);__g.S.seen=true;__g.S.won=30;__g.S.wins=30}")
    if 'room' in sys.argv:
        g.click('[data-a=room]' if GM=='street-3v3' else '[data-t=team]:not(section)'); g.wait_for_timeout(300)
        if GM!='street-3v3': g.click('[data-slot="1"]')
        g.wait_for_timeout(500); g.evaluate("()=>{const m=document.querySelector('.mine');if(m)m.scrollTop=170}"); g.wait_for_timeout(500); ims.append(snap(g,1)); g.click('[data-move=spin]'); g.wait_for_timeout(300); print(g.evaluate("[...document.querySelectorAll('[data-move]')].map(n=>n.innerText+(n.getAttribute('aria-pressed')))"))
        if GM!='street-3v3':
            g.evaluate("()=>{__g.S.own.push('aria');__g.S.coins=900;__g.cardSheet('aria')}"); g.wait_for_timeout(600); ims.append(snap(g,1)); g.evaluate("()=>__g.cardSheet(__g.S.own[0])"); g.wait_for_timeout(600); ims.append(snap(g,1))
    else:
        g.evaluate("__g.play()"); T=lambda n:g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/60)}",n); T(70)
        g.evaluate("()=>{const up=innerHeight>innerWidth;__g.inp.jx=up?0:1;__g.inp.jy=up?-1:0;const s=__g.sim;s.ball.owner=s.p[1];s.ctl=1;s.p[1].x=2;s.p[1].z=-3;for(const q of s.p)if(q.team)q.cool=9}")
        q=g.locator('#sprint').bounding_box(); g.mouse.move(q['x']+40,q['y']+40); g.mouse.down(); T(50); g.evaluate("__g.draw()"); ims.append(snap(g,0)); print('sprint',g.evaluate("[__g.sim.p[1].sprint,__g.sim.p[1].en,__g.sim.p[1].v]")); g.mouse.up()
        for mv in ['step','spin','drag','meg','rain']:
            for k in ([10,22,34] if 'moves' in sys.argv else [18]):
                g.evaluate("""([mv,k])=>{const s=__g.sim,p=s.p[1],q=s.p.find(q=>q.team&&!q.gk);s.phase='play';s.set=s.next=null;for(const o of s.p){o.act=null;o.vx=o.vz=0;if(o!==p&&o!==q&&!o.gk)o.x=o.x>0?W():-W();o.cool=0}function W(){return 9}
                 p.pw={...(p.pw||s.pw),move:mv,mv:1};p.x=0;p.z=0;p.yaw=0;p.vz=3;p.skillCool=0;p.cool=0;q.x=.1;q.z=1.7;q.yaw=Math.PI;q.cool=1;s.ctl=1;Object.assign(s.ball,{owner:p,last:p,x:0,z:.4,y:.11,vx:0,vy:0,vz:0,shot:null,mine:null,target:null});s.skill(p);const act=p.act&&p.act.type;for(let i=0;i<k;i++)__g.tick(1/60);window.__act=act;
                 const c=__g.cam,b=p.x;c.position.set(p.x+4.2,1.7,p.z+.6);c.lookAt(p.x,.8,p.z+.8);c.fov=40;c.updateProjectionMatrix();c.updateMatrixWorld()}""",[mv,k])
                print(mv,k,g.evaluate("window.__act")); g.evaluate("()=>{const r=__g.C;}"); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88)))) if False else None
                g.evaluate("__g.draw()"); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).crop((170,40,674,390)) if not tall else snap(g,0))
    print(er[:4]); sheet(ims,3 if W>500 else 4,sys.argv[1])
