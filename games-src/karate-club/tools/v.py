import sys,io; sys.path.insert(0,'/home/claude/hoops/tools'); from b import serve,ARGS,sync_playwright,Image; import subprocess
def build(): subprocess.check_call('cd /home/claude/karate && npx esbuild src/view.js --bundle --minify --format=iife --loader:.json=json --outfile=public/view.js --log-level=error',shell=True)
class View:
    def __init__(s,p,port=9401): serve(port,'/home/claude/karate/public'); s.b=p.chromium.launch(args=ARGS); s.g=s.b.new_page(viewport={'width':1600,'height':1000}); s.er=[]; s.g.on('pageerror',lambda e:s.er.append(str(e)[:300])); s.g.on('console',lambda m:s.er.append(m.text[:300]) if m.type=='error' else 0); s.g.goto(f'http://127.0.0.1:{port}/view.html'); s.g.wait_for_function('window.ready',timeout=120000)
    def shot(s,L,cam,w=500,h=600): s.g.evaluate('([l,c,w,h])=>show(l,c,w,h)',[L,cam,w,h]); return Image.open(io.BytesIO(s.g.locator('canvas').screenshot())).convert('RGB')
