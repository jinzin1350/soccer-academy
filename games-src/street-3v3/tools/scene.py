import sys; sys.path.insert(0,'tools'); from shoot import *; from PIL import Image; import io
serve(8896); W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '430x860').split('x')); out=sys.argv[2] if len(sys.argv)>2 else 'scene'
SET="""()=>{__g.S.seen=true;__g.pick=3;__g.play();const s=__g.sim;s.phase='play';const p=s.p[1];p.x=2.2;p.z=6.5;p.yaw=-.2;s.p[5].x=.8;s.p[5].z=9;s.p[5].yaw=Math.PI;s.p[6].x=3.6;s.p[6].z=9.6;s.p[6].yaw=3.4;s.p[4].x=-3;s.p[4].z=10;s.p[2].x=-3.4;s.p[2].z=8;s.ball.x=2.2;s.ball.z=6.9;s.rand=()=>.99;__g.keys.ArrowUp=0;for(let i=0;i<14;i++)__g.tick(1/60)}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1.5); g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8896/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000); g.evaluate(SET); ims=[]
    def snap(): g.evaluate("__g.draw()"); ims.append(Image.open(io.BytesIO(g.screenshot())))
    T=lambda n:g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/60)}",n)
    g.evaluate("()=>{__g.sim.p[4].cool=__g.sim.p[5].cool=__g.sim.p[6].cool=5;__g.shootDown();__g.aim.dx=-34;__g.aim.dy=-46;}"); T(26); snap(); print(g.evaluate("[__g.mode,__g.aim.on,document.querySelector('#how').innerText]"))
    g.evaluate("__g.endAim()"); 
    for _ in range(60):
        T(1); t=g.evaluate("(()=>{const a=__g.sim.p[1].act;return a?a.t:-1})()")
        if t>.10 and len(ims)==1: snap()
        if t>.245 and len(ims)==2: snap()
        if t>.33 and len(ims)==3: snap(); break
    for _ in range(200):
        T(1)
        if g.evaluate("__g.mode")=='goal': break
    T(8); snap(); T(95); snap()
    for _ in range(200):
        T(1)
        if g.evaluate("__g.mode")=='replay': break
    for n in (45,40,60,75): T(n); snap(); print(g.evaluate("__g.mode"))
    b.close()
n=5; w,h=ims[0].size; sc=.62; w2,h2=int(w*sc),int(h*sc); rows=-(-len(ims)//n); c=Image.new('RGB',(w2*n,h2*rows)); [c.paste(i.resize((w2,h2)),((k%n)*w2,(k//n)*h2)) for k,i in enumerate(ims)]; c.save(f'shots/{out}.png'); [i.save(f'shots/{out}_{k}.png') for k,i in enumerate(ims)]
