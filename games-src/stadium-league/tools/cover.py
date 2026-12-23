src=open('/tmp/look.py').read().split("with sync_playwright()")[0]; exec(src); from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1320,'height':912}); g.goto('http://127.0.0.1:8860/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=90000)
    g.add_style_tag(content='#menu{visibility:hidden!important}'); g.evaluate("""()=>{__g.setPlace(1);for(let i=0;i<8;i++)__g.tick(.1);const c=__g.cam;c.fov=38;c.position.set(.9,.75,-4.6);c.lookAt(0,1.55,2);c.updateProjectionMatrix();for(const a of __g.players)a.pl.mat.userData.u.smile.value=.75;__g.draw()}"""); g.screenshot(path='/tmp/face/lc.png'); Image.open('/tmp/face/lc.png').convert('RGB').save('public/cover.webp',quality=86)
