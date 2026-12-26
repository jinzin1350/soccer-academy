import sys; sys.path.insert(0,'tools'); from shot import *
serve(8823)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8823,{'width':1200,'height':800}); g.add_style_tag(content='#top,#ask,#cap,#pop{visibility:hidden!important}')
    g.evaluate("""()=>{__g.start(9);__g.setPlace(1);__g.put(36);__g.play('good');for(let i=0;i<38;i++)__g.tick(1/30);const y=__g.board.by.y,c=__g.cam;c.clearViewOffset();c.aspect=1.5;c.near=.1;c.fov=30;c.position.set(y.x+5.2,2.3,y.z-6.6);c.lookAt(y.x-1.3,1.0,y.z);c.updateProjectionMatrix();for(const e of document.querySelectorAll('#tags b')){const k={'YOU':'y','4':'a','9':'b'}[e.textContent],q=__g.board.by[k];const v=c.position.clone().set(q.x,1.75,q.z).project(c);e.style.transform=`translate(${(v.x+1)/2*1200}px,${(1-v.y)/2*800}px) translate(-50%,-100%) scale(1.7)`}__g.draw()}""")
    Image.open(io.BytesIO(g.screenshot())).convert('RGB').save('public/cover.webp',quality=86); Image.open('public/cover.webp').save('shots/cover.jpg')
