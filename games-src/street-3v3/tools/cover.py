import sys; sys.path.insert(0,'tools'); from shoot import *
serve(8894)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1320,'height':912},device_scale_factor=1.5); g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8894/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    g.evaluate("""()=>{__g.S.seen=true;__g.pick=3;__g.play();const s=__g.sim;s.phase='play';const pl=(i,x,z,y)=>{const p=s.p[i];p.x=x;p.z=z;p.yaw=y;p.vx=p.vz=0};
     pl(1,-1.2,5.4,.15);pl(5,1.7,7.6,Math.PI+.75);pl(6,1.6,3.6,-1.9);pl(4,3.4,9.8,Math.PI);pl(2,3.0,6.0,.2);pl(0,-4.5,1,0);pl(7,.2,12.9,Math.PI);s.ball.x=-1.2;s.ball.z=5.8;for(const i of [4,5,6])s.p[i].cool=9;
     __g.inp.jx=0;for(let i=0;i<8;i++)__g.tick(1/60);s.shoot(s.p[1],1.5,1.5,.95);let n=0;while(s.p[1].act&&s.p[1].act.t<.30&&n++<200)__g.tick(1/120);
     const h=s.p[1],q=__g.cam;document.querySelector('#hud').hidden=true;__g.scene.children.forEach(o=>{if(o.isMesh&&['RingGeometry','ConeGeometry'].includes(o.geometry.type))o.visible=false});__g.players[1].pl.mat.userData.u.smile.value=.55;
     q.position.set(h.x-2.0,.60,h.z+2.35);q.fov=44;q.updateProjectionMatrix();q.lookAt(h.x+.42,.80,h.z+.52);__g.trail.draw(q);__g.draw()}"""); g.screenshot(path='shots/cover.png'); b.close()
