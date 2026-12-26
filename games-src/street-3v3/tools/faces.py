import sys; sys.path.insert(0,'tools'); import shoot; from shoot import *; from PIL import Image; import io,subprocess
shoot.root=sys.argv[2] if len(sys.argv)>2 else 'public'; 
if len(sys.argv)<=2: subprocess.run('npx esbuild tools/view.js --bundle --minify --format=iife --loader:.json=json --outfile=public/view.js',shell=True,capture_output=True)
serve(8841)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':380,'height':420}); g.on('pageerror',lambda e:print(e)); g.goto('http://127.0.0.1:8841/view.html'); g.wait_for_function('window.ready',timeout=60000); ims=[]
    n=g.evaluate('P.length')
    for i in range(min(n,6)):
        for yaw,sm in ((0,.35),(.6,.9),(1.3,.3)):
            g.evaluate("([i,y,s])=>shot({p:P.map((q,k)=>k===i?{yaw:y,smile:s}:null),c:[0,1.44,1.35],t:[0,1.39,0],fov:18})",[i,yaw,sm]); ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
W=Image.new('RGB',(380*6,420*3))
for k,m in enumerate(ims): W.paste(m,((k%6)*380,(k//6)*420))
W.save(sys.argv[1],quality=90)
