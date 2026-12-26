import sys; sys.path.insert(0,'/home/claude/crew/tools'); import shot; from shot import *; shot.root='/tmp/fs2'
serve(8832); I=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,er=open_(b,8832,{'width':1200,'height':800}); g.locator('button',has_text='PLAY').last.click(); snap(g,20)
    print(g.evaluate("()=>{const r=__g.roam;return [r.hero.x,r.hero.z,r.hero.yaw,r.p.map(p=>[p.id,p.x.toFixed(1),p.z.toFixed(1),p.look&&p.look.name].join(':')).join(' '),__g.cam.near]}"))
    g.add_style_tag(content='body>*:not(canvas){visibility:hidden!important}')
    g.evaluate("""()=>{const r=__g.roam,h=r.hero,j=r.p.find(p=>p.id===2);
     for(const [p,a] of __g.actors){a.pl.mat.userData.u.smile.value=.8;const G=a.pl.group;if(p===h){G.position.set(.55,0,-29.6);G.rotation.y=Math.PI+.12;a.pl.detail(true)}else if(p===j){G.position.set(-.85,0,-29.0);G.rotation.y=Math.PI-.25;a.pl.detail(true)}else if(Math.hypot(p.x,p.z+31)<6)G.visible=false}
     const bl=__g.scene.children.find(o=>o.isMesh&&Math.hypot(o.position.x-r.ball.x,o.position.z-r.ball.z)<.05&&o.position.y>.05&&o.position.y<.3);if(bl)bl.position.set(.95,.115,-30.1);
     const c=__g.cam;c.near=.1;c.clearViewOffset();c.fov=38;c.position.set(.15,.95,-33.6);c.lookAt(-.2,1.38,-27);c.updateProjectionMatrix();c.updateMatrixWorld();__g.draw()}""")
    im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); im.save('/home/claude/crew/public/cover.webp',quality=86); print(er[:2])
