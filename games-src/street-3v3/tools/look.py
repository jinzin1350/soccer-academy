import sys,io; sys.path.insert(0,'/home/claude/street/tools'); import os; os.chdir('/home/claude/street'); import subprocess
subprocess.check_call("npx esbuild tools/view.js --bundle --minify --format=iife --loader:.json=json --outfile=public/view.js --log-level=error",shell=True)
import shoot; from shoot import *; from PIL import Image; serve(8843)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':900,'height':600}); g.on('pageerror',lambda e:print('ERR',str(e)[:400])); g.on('console',lambda m:print(m.text[:500]) if m.type=='error' else 0); g.goto('http://127.0.0.1:8843/view.html'); g.wait_for_function('window.ready',timeout=60000); I=[]
    def s(js): g.evaluate(js); I.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    st="(A,F,o)=>{o[F.AL+1]=.2;o[F.AR+1]=.2;o[F.AL+3]=.35;o[F.AR+3]=.35;o[F.L]=.12;o[F.R]=-.12;return o}"
    s("()=>shot({p:P.map((q,k)=>({x:(k-2.5)*.62,yaw:(2.5-k)*.1,smile:.7,f:%s})),c:[0,1.05,5.4],t:[0,.78,0],fov:26})"%st)
    s("()=>shot({p:P.map((q,k)=>({x:(k-2.5)*.62,yaw:3.1,smile:.7,f:%s})),c:[0,1.05,5.4],t:[0,.78,0],fov:26})"%st)
    s("()=>shot({p:P.map((q,k)=>({x:(k-2.5)*.95,yaw:1.2,smile:.3,f:(A,F,o)=>{A.run(o,5.5,0,1,k/6);return o}})),c:[0,1.05,6.4],t:[0,.78,0],fov:28})")
    s("()=>{P.forEach((q,i)=>q.detail([2,1,0][i%%3]&&i%%3!==2?i%%3===0:0));shot({p:P.map((q,k)=>({x:(k-2.5)*.62,yaw:(2.5-k)*.1,smile:.7,f:%s})),c:[0,1.05,5.4],t:[0,.78,0],fov:26})}"%st)
    W=Image.new('RGB',(1800,1200)); [W.paste(x,((i%2)*900,(i//2)*600)) for i,x in enumerate(I)]; W.save('/tmp/fv.jpg')
