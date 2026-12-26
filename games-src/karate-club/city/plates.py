# The wide pictures behind the ten arenas: python3 plates.py [names] -> pub/ar_<name>.webp
import sys; sys.path.insert(0,'/home/claude/city/tools'); from lab import *; import glob,os
ns=sys.argv[1:] or 'castle jungle pirate cave ice arena lava moon sky throne'.split(); W,H=2280,1020
F={}
for d in glob.glob('/tmp/city3d/a/*'):
    k=os.path.basename(d); g=glob.glob(d+'/**/*.gltf',recursive=True)
    if g: F[k]=g[0].replace('/tmp/city3d','')
    for t,w in (('diff',('diff','_col')),('nor',('nor_gl',))):
        q=sorted(x for x in glob.glob(d+'/**/*1k*',recursive=True) if any(z in x.lower() for z in w))
        if q and not g: F[k+':'+t]=q[0].replace('/tmp/city3d','')
import json; os.path.islink('/tmp/city3d/pub') or os.symlink('/home/claude/city/pub','/tmp/city3d/pub'); os.system('cp /home/claude/city/src/scenes.js /tmp/city3d/scenes.js')
open('/tmp/city3d/plates.html','w').write('<!doctype html><body style="margin:0;background:#000"><canvas id=c></canvas><script src=lab.js></script><script>window.FILES='+json.dumps(F)+'</script><script src=scenes.js></script>')
os.makedirs('/tmp/plates',exist_ok=True)
with sync_playwright() as p:
    serve(9150)
    for n in ns:
        b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H}); g.set_default_timeout(560000); g.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else 0); g.on('pageerror',lambda e:print('E',str(e)[:400])); g.goto('http://127.0.0.1:9150/plates.html'); g.wait_for_function('()=>!!window.shoot')
        g.evaluate("([w,h])=>{const r=window.r3=new T.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(w,h);r.toneMapping=T.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}",[W,H])
        try: t=g.evaluate("([n,w,h])=>shoot(n,w,h)",[n,W,H]); g.wait_for_timeout(600); g.evaluate("()=>r3.render(sc,cc)"); g.screenshot(path=f'/tmp/plates/{n}.png'); Image.open(f'/tmp/plates/{n}.png').convert('RGB').resize((1900,850),Image.LANCZOS).save(f'/home/claude/city/pub/ar_{n}.webp',quality=80,method=6); print(n,t,os.path.getsize(f'/home/claude/city/pub/ar_{n}.webp')//1024,'KB',flush=True)
        except Exception as e: print(n,'FAIL',str(e)[:500],flush=True)
        b.close()
