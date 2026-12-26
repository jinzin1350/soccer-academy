import sys,io; sys.path.insert(0,'/home/claude/street/tools'); from shoot import *; from PIL import Image
serve(8894)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1320,'height':912}); g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8894/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    print(g.evaluate("""()=>{__g.S.seen=true;__g.pick=3;__g.play();const s=__g.sim;s.phase='play';const pl=(i,x,z,y)=>{const p=s.p[i];p.x=x;p.z=z;p.yaw=y;p.vx=p.vz=0};
     pl(1,-1.2,5.4,.15);pl(5,1.7,7.6,Math.PI+.75);pl(6,1.6,3.6,-1.9);pl(4,3.4,9.8,Math.PI);pl(2,3.0,6.0,.2);pl(0,-4.5,1,0);pl(7,.2,12.9,Math.PI);s.ball.x=-1.2;s.ball.z=5.8;for(const i of [4,5,6])s.p[i].cool=9;
     for(let i=0;i<8;i++)__g.tick(1/60);s.shoot(s.p[1],1.5,1.5,.95);let n=0;while(s.p[1].act&&s.p[1].act.t<.262&&n++<200)__g.tick(1/120);
     document.querySelector('#hud').hidden=true;for(const e of document.querySelectorAll('body>*:not(canvas):not(script)'))e.style.visibility='hidden';
     __g.scene.traverse(o=>{if(o.isMesh&&['RingGeometry','ConeGeometry'].includes(o.geometry.type))o.visible=false});for(const a of __g.players){a.pl.mat.userData.u.smile.value=.5;a.pl.detail(true)}
     const h=s.p[1],q=__g.cam;q.clearViewOffset();q.up.set(0,1,0);q.position.set(h.x-2.0,.60,h.z+2.35);q.near=.1;q.fov=44;q.updateProjectionMatrix();q.lookAt(h.x+.42,.80,h.z+.52);q.updateMatrixWorld();__g.draw();return [n,h.x,h.z,JSON.stringify(h.act),q.position.x,q.position.y,s.phase,__g.players[1].pl.group.position.x]}"""))
    print(g.evaluate('()=>__g.players.map(a=>[a.pl.group.visible,a.pl.group.position.x.toFixed(1),a.pl.group.position.z.toFixed(1),a.pl.group.scale.x,a.pl.group.parent&&a.pl.group.parent.type].join())'),g.evaluate('()=>[__g.cam.position.toArray(),__g.cam.rotation.toArray(),__g.cam.fov,__g.cam.near,__g.cam.parent&&__g.cam.parent.type]'))
    im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); im.save('/tmp/scv.jpg')
    if len(sys.argv)>1: im.save('/home/claude/street/shots/cover.png')
